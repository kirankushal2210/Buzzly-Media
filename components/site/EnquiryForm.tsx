"use client";

import { useEffect, useId, useRef, useState, type FocusEvent, type FormEvent } from "react";
import { INTERESTS, INDUSTRIES, validateInquiry, type InquiryErrors, type InquiryField } from "@/lib/inquiry-validation";
import { industryOptions, needOptions } from "@/lib/media";
import { responsePromise } from "@/lib/site";

const SUCCESS = `Thank you. Your enquiry has reached Buzzly. A person from our team will come back with a plan within ${responsePromise}.`;
const UNAVAILABLE = "We can’t receive enquiries through the site right now. Please try again in a little while.";
const SEND_FAILED = "We couldn’t send your enquiry just now. Please try again in a moment.";
const OFFLINE = "We couldn’t reach Buzzly. Please check your connection and try again.";
const ORDER: InquiryField[] = ["name", "email", "phone", "company", "industry", "interest", "message"];

type Status = "idle" | "sending" | "sent" | "error";

/**
 * The enquiry form (reference mockup: name, business, industry, need), plus the email
 * we need to reply and an optional WhatsApp number. Validation is shared with
 * /api/contact (lib/inquiry-validation.ts), which delivers to the lead channels.
 *
 * Prefill: props, or ?need=founder&industry=healthcare in the URL.
 */
export function EnquiryForm({ industry = "", need = "", submitLabel = "Send enquiry" }: { industry?: string; need?: string; submitLabel?: string }) {
  const formRef = useRef<HTMLFormElement>(null);
  const statusRef = useRef<HTMLParagraphElement>(null);
  const inFlight = useRef(false);
  const [status, setStatus] = useState<Status>("idle");
  const [notice, setNotice] = useState("");
  const [errors, setErrors] = useState<InquiryErrors>({});
  const [touched, setTouched] = useState<Partial<Record<InquiryField, boolean>>>({});
  const [ready, setReady] = useState<boolean | null>(null);
  const uid = useId();

  useEffect(() => {
    const controller = new AbortController();
    fetch("/api/contact", { cache: "no-store", signal: controller.signal })
      .then(response => (response.ok ? (response.json() as Promise<{ ready: boolean }>) : null))
      .then(result => setReady(Boolean(result?.ready)))
      .catch(() => { if (!controller.signal.aborted) setReady(false); });
    return () => controller.abort();
  }, []);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const form = formRef.current;
    if (!form) return;
    const set = (name: string, value: string | null, allowed: readonly string[]) => {
      const select = form.elements.namedItem(name) as HTMLSelectElement | null;
      if (select && value && allowed.includes(value)) select.value = value;
    };
    set("interest", params.get("need"), INTERESTS);
    set("industry", params.get("industry"), Object.keys(INDUSTRIES));
  }, []);

  const read = () => Object.fromEntries(new FormData(formRef.current!).entries()) as Record<string, string>;

  const revalidate = (nextTouched = touched) => {
    const result = validateInquiry(read());
    const all: InquiryErrors = result.ok ? {} : result.errors;
    setErrors(Object.fromEntries(Object.entries(all).filter(([key]) => nextTouched[key as InquiryField])) as InquiryErrors);
  };

  const onBlur = (event: FocusEvent<HTMLFormElement>) => {
    const field = (event.target as unknown as HTMLInputElement).name as InquiryField;
    if (!ORDER.includes(field)) return;
    const next = { ...touched, [field]: true };
    setTouched(next);
    revalidate(next);
  };

  const onChange = (event: FormEvent<HTMLFormElement>) => {
    const field = (event.target as unknown as HTMLInputElement).name as InquiryField;
    if (touched[field]) revalidate();
    if (status === "sent" || status === "error") { setStatus("idle"); setNotice(""); }
  };

  const focusFirst = (found: InquiryErrors) => {
    const first = ORDER.find(field => found[field]);
    if (first) (formRef.current?.elements.namedItem(first) as HTMLElement | null)?.focus();
  };

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (inFlight.current) return;
    const data = read();
    const result = validateInquiry(data);
    if (!result.ok) {
      setTouched(Object.fromEntries(ORDER.map(field => [field, true])));
      setErrors(result.errors);
      setStatus("error");
      setNotice("Please check the highlighted fields.");
      focusFirst(result.errors);
      return;
    }
    if (ready === false) { setStatus("error"); setNotice(UNAVAILABLE); return; }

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
      setStatus("error"); setNotice(OFFLINE); inFlight.current = false;
      return;
    }
    try {
      const parsed: unknown = await response.json().catch(() => null);
      const body = (parsed && typeof parsed === "object" ? parsed : {}) as { error?: unknown; fields?: InquiryErrors };
      if (!response.ok) {
        if (body.fields && typeof body.fields === "object") { setErrors(body.fields); focusFirst(body.fields); }
        throw new Error(typeof body.error === "string" && body.error ? body.error : SEND_FAILED);
      }
      formRef.current?.reset();
      setErrors({}); setTouched({});
      setStatus("sent"); setNotice(SUCCESS);
      requestAnimationFrame(() => statusRef.current?.focus());
    } catch (error) {
      setStatus("error");
      setNotice(error instanceof Error && error.message ? error.message : SEND_FAILED);
    } finally {
      inFlight.current = false;
    }
  }

  const sending = status === "sending";
  const errorId = (field: InquiryField) => `${uid}-${field}-error`;
  const props = (field: InquiryField) => ({
    name: field,
    className: "bm-input",
    "aria-invalid": errors[field] ? true : undefined,
    "aria-describedby": errors[field] ? errorId(field) : undefined,
    disabled: sending,
  });
  const error = (field: InquiryField) => errors[field] ? <span className="bm-field-error" id={errorId(field)}>{errors[field]}</span> : null;

  return (
    <form ref={formRef} className="bm-form" onSubmit={submit} onBlur={onBlur} onChange={onChange} noValidate aria-busy={sending}>
      <div className="bm-row">
        <label className="bm-field"><span>Your name</span>
          <input {...props("name")} autoComplete="name" required maxLength={100} />
          {error("name")}
        </label>
        <label className="bm-field"><span>Business name</span>
          <input {...props("company")} autoComplete="organization" required maxLength={120} />
          {error("company")}
        </label>
      </div>
      <div className="bm-row">
        <label className="bm-field"><span>Email</span>
          <input {...props("email")} type="email" inputMode="email" autoComplete="email" required maxLength={200} />
          {error("email")}
        </label>
        <label className="bm-field"><span>WhatsApp <span className="bm-opt">(optional)</span></span>
          <input {...props("phone")} type="tel" inputMode="tel" autoComplete="tel" maxLength={24} placeholder="+91" />
          {error("phone")}
        </label>
      </div>
      <label className="bm-field"><span>Industry</span>
        <select {...props("industry")} defaultValue={industry}>
          <option value="">Choose one</option>
          {industryOptions.map(option => <option key={option.value} value={option.value}>{option.label}</option>)}
        </select>
        {error("industry")}
      </label>
      <label className="bm-field"><span>What do you need?</span>
        <select {...props("interest")} required defaultValue={need}>
          <option value="" disabled>Choose one</option>
          {needOptions.map(option => <option key={option.value} value={option.value}>{option.label}</option>)}
        </select>
        {error("interest")}
      </label>
      <label className="bm-field"><span>Anything else? <span className="bm-opt">(optional)</span></span>
        <textarea {...props("message")} maxLength={5000} rows={3} placeholder="Your channels today, what you want to change, any timing." />
        {error("message")}
      </label>
      {/* Honeypot: hidden from people and assistive tech; bots fill it in. */}
      <label className="bm-honeypot" aria-hidden="true">Leave this blank<input name="website" autoComplete="off" tabIndex={-1} /></label>
      <button className="bm-btn is-block" type="submit" disabled={sending}>{sending ? "Sending…" : submitLabel}</button>
      {ready === false && <p className="bm-form-note">{UNAVAILABLE}</p>}
      <p ref={statusRef} tabIndex={-1} role="status" aria-live="polite" className={`bm-form-status${status === "sent" ? " is-success" : status === "error" ? " is-error" : ""}`}>{notice}</p>
    </form>
  );
}
