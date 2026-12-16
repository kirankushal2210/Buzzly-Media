"use client";

import { useEffect, useId, useRef, useState, type FocusEvent, type FormEvent } from "react";
import { decodeAudit, scoreContentEngine } from "@/lib/audit-engine";
import { tierBySlug } from "@/lib/engagements";
import { INTERESTS, validateInquiry, type InquiryErrors, type InquiryField } from "@/lib/inquiry-validation";

const SUCCESS_MESSAGE = "Thanks! Your message has reached Buzzly. Our team will review your project and get back to you shortly.";
const UNAVAILABLE_MESSAGE = "We can’t receive messages right now. Please try again in a little while.";
const SEND_FAILED_MESSAGE = "We couldn’t send your message just now. Please try again in a moment.";
const OFFLINE_MESSAGE = "We couldn’t reach Buzzly. Please check your connection and try again.";
const FIELD_ORDER: InquiryField[] = ["name", "phone", "email", "company", "industry", "message"];

type Status = "idle" | "sending" | "sent" | "error";

/** Window event other components fire to pre-fill this form (e.g. a client story's "I want results like…" button). */
export const PREFILL_EVENT = "buzzly:prefill-contact";
export type PrefillDetail = { interest?: string; message?: string };

export function ContactForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const statusRef = useRef<HTMLParagraphElement>(null);
  const inFlight = useRef(false);
  const [status, setStatus] = useState<Status>("idle");
  const [notice, setNotice] = useState("");
  const [errors, setErrors] = useState<InquiryErrors>({});
  const [touched, setTouched] = useState<Partial<Record<InquiryField, boolean>>>({});
  const [deliveryReady, setDeliveryReady] = useState<boolean | null>(null);
  const uid = useId();
  const errorId = (field: InquiryField) => `${uid}-${field}-error`;

  useEffect(() => {
    const controller = new AbortController();
    fetch("/api/contact", { cache: "no-store", signal: controller.signal })
      .then(response => response.ok ? response.json() as Promise<{ ready: boolean }> : null)
      .then(result => setDeliveryReady(Boolean(result?.ready)))
      .catch(() => { if (!controller.signal.aborted) setDeliveryReady(false); });
    return () => controller.abort();
  }, []);

  // Prefill from the URL: ?email= (footer quick-inquiry), ?interest= (e.g. /careers → "Joining the team"),
  // ?scope= (a tier's "Select This Scope") and ?audit= (the Content Engine Score diagnostic).
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const industry = formRef.current?.elements.namedItem("industry") as HTMLSelectElement | null;
    if(industry) industry.value=params.get("industry")??"";
    const email = params.get("email");
    const input = formRef.current?.elements.namedItem("email") as HTMLInputElement | null;
    if (email && input && !input.value) input.value = email.slice(0, 200);
    const interest = params.get("interest");
    const select = formRef.current?.elements.namedItem("interest") as HTMLSelectElement | null;
    if (interest && select && !select.value && (INTERESTS as readonly string[]).includes(interest)) select.value = interest;
    const tier = tierBySlug(params.get("scope"));
    const answers = decodeAudit(params.get("audit"));
    const lines = [
      tier && `Scope I’m interested in: ${tier.name}`,
      answers && `My Content Engine Score: ${scoreContentEngine(answers).score}/100 (diagnostic ${params.get("audit")})`,
    ].filter(Boolean);
    const textarea = formRef.current?.elements.namedItem("message") as HTMLTextAreaElement | null;
    if (lines.length && textarea && !textarea.value) textarea.value = `${lines.join("\n")}\n\n`;
  }, []);

  // Pre-fill on request from elsewhere on the page, then put the cursor in the first empty field.
  useEffect(() => {
    const onPrefill = (event: Event) => {
      const { interest, message } = (event as CustomEvent<PrefillDetail>).detail ?? {};
      const form = formRef.current;
      if (!form) return;
      const select = form.elements.namedItem("interest") as HTMLSelectElement | null;
      if (interest && select && (INTERESTS as readonly string[]).includes(interest)) select.value = interest;
      const textarea = form.elements.namedItem("message") as HTMLTextAreaElement | null;
      if (message && textarea) textarea.value = message.slice(0, 5000);
      const firstEmpty = (["name", "email"] as const).map(name => form.elements.namedItem(name) as HTMLInputElement | null).find(input => input && !input.value);
      window.setTimeout(() => (firstEmpty ?? textarea)?.focus({ preventScroll: true }), 450);
    };
    window.addEventListener(PREFILL_EVENT, onPrefill);
    return () => window.removeEventListener(PREFILL_EVENT, onPrefill);
  }, []);

  const readForm = () => Object.fromEntries(new FormData(formRef.current!).entries()) as Record<string, string>;

  /** Re-validate after blur, and live once a field has been touched. */
  const revalidate = (nextTouched = touched) => {
    const result = validateInquiry(readForm());
    const all: InquiryErrors = result.ok ? {} : result.errors;
    setErrors(Object.fromEntries(Object.entries(all).filter(([key]) => nextTouched[key as InquiryField])) as InquiryErrors);
  };

  const onBlur = (event: FocusEvent<HTMLFormElement>) => {
    const field = ((event.target as unknown) as HTMLInputElement).name as InquiryField;
    if (!FIELD_ORDER.includes(field)) return;
    const nextTouched = { ...touched, [field]: true };
    setTouched(nextTouched);
    revalidate(nextTouched);
  };

  const onChange = (event: FormEvent<HTMLFormElement>) => {
    const field = ((event.target as unknown) as HTMLInputElement).name as InquiryField;
    if (touched[field]) revalidate();
    if (status === "sent" || status === "error") { setStatus("idle"); setNotice(""); }
  };

  const focusFirstError = (found: InquiryErrors) => {
    const first = FIELD_ORDER.find(field => found[field]);
    if (first) (formRef.current?.elements.namedItem(first) as HTMLElement | null)?.focus();
  };

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (inFlight.current) return; // double-submit guard (Enter key, double click)
    const data = readForm();
    const result = validateInquiry(data);
    if (!result.ok) {
      setTouched(Object.fromEntries(FIELD_ORDER.map(field => [field, true])));
      setErrors(result.errors);
      setStatus("error");
      setNotice("Please check the highlighted fields.");
      focusFirstError(result.errors);
      return;
    }
    if (deliveryReady === false) {
      setStatus("error");
      setNotice(UNAVAILABLE_MESSAGE);
      return;
    }

    inFlight.current = true;
    setStatus("sending");
    setNotice("");
    let response: Response;
    try {
      response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, website: data.website ?? "" }),
      });
    } catch {
      // The request never reached the server (offline, blocked): never show the browser's raw error.
      setStatus("error");
      setNotice(OFFLINE_MESSAGE);
      inFlight.current = false;
      return;
    }
    try {
      // Any reply that isn't a JSON object (an error page, "null") counts as no details.
      const parsed: unknown = await response.json().catch(() => null);
      const body = (parsed && typeof parsed === "object" ? parsed : {}) as { error?: unknown; fields?: InquiryErrors };
      if (!response.ok) {
        if (body.fields && typeof body.fields === "object") { setErrors(body.fields); focusFirstError(body.fields); }
        throw new Error(typeof body.error === "string" && body.error ? body.error : SEND_FAILED_MESSAGE);
      }
      formRef.current?.reset();
      setErrors({});
      setTouched({});
      setStatus("sent");
      setNotice(SUCCESS_MESSAGE);
      requestAnimationFrame(() => statusRef.current?.focus());
    } catch (error) {
      setStatus("error");
      setNotice(error instanceof Error && error.message ? error.message : SEND_FAILED_MESSAGE);
    } finally {
      inFlight.current = false;
    }
  }

  const sending = status === "sending";
  const fieldProps = (field: InquiryField) => ({
    name: field,
    "aria-invalid": errors[field] ? true : undefined,
    "aria-describedby": errors[field] ? errorId(field) : undefined,
    disabled: sending,
  });
  const fieldError = (field: InquiryField) => errors[field]
    ? <span className="field-error" id={errorId(field)}>{errors[field]}</span>
    : null;

  return (
    <form method="post" action="/api/contact" ref={formRef} className="contact-form" onSubmit={submit} onBlur={onBlur} onChange={onChange} noValidate aria-busy={sending}>
      <label><span className="field-label">Full name <span className="field-required" aria-hidden="true">*</span></span>
        <input {...fieldProps("name")} autoComplete="name" required maxLength={100} />
        {fieldError("name")}
      </label>
      <label><span className="field-label">Email <span className="field-required" aria-hidden="true">*</span></span>
        <input {...fieldProps("email")} type="email" inputMode="email" autoComplete="email" required maxLength={200} />
        {fieldError("email")}
      </label>
      <label><span className="field-label">Business name *</span>
        <input {...fieldProps("company")} required autoComplete="organization" maxLength={120} />
        {fieldError("company")}
      </label>
      <label><span className="field-label">Phone number *</span>
        <input {...fieldProps("phone")} required type="tel" autoComplete="tel" maxLength={24}/>
        {fieldError("phone")}
      </label>
      <label><span className="field-label">Industry *</span>
        <select {...fieldProps("industry")} required defaultValue="">
          <option value="" disabled>Select industry</option>
          <option value="food">Food</option><option value="health">Healthcare</option>
          <option value="properties">Real estate</option><option value="other">Other</option>
        </select>
        {fieldError("industry")}
      </label>
      <input type="hidden" name="interest" value="other"/>
      <label><span className="field-label">What would you like to create? <span className="field-required" aria-hidden="true">*</span></span>
        <textarea {...fieldProps("message")} required maxLength={5000} />
        {fieldError("message")}
      </label>
      {/* Honeypot: hidden from people and assistive tech; bots fill it in. */}
      <label className="honeypot" aria-hidden="true">Leave this blank<input name="website" autoComplete="off" tabIndex={-1} /></label>
      <button type="submit" disabled={sending} aria-disabled={sending}>{sending ? "Sending…" : "Send enquiry ↗︎"}</button>
      {deliveryReady === false && <p className="contact-preview-note">{UNAVAILABLE_MESSAGE}</p>}
      <p ref={statusRef} tabIndex={-1} className={`contact-status${status === "sent" ? " is-success" : status === "error" ? " is-error" : ""}`} role="status" aria-live="polite">{notice}</p>
    </form>
  );
}
