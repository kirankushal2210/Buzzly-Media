import { emailConfig } from "@/lib/server-env";
import { responsePromise, siteUrl } from "@/lib/site";
import { inquiryTitle, interestLabels, isApplication } from "@/lib/notify";

export type Inquiry = { name: string; email: string; company: string; interest: string; message: string };

export type SendResult =
  | { status: "sent"; id: string | null }
  | { status: "failed"; error: string }
  | { status: "skipped" };


export function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, ch => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[ch] || ch);
}

async function sendViaResend(payload: Record<string, unknown>): Promise<SendResult> {
  const config = emailConfig();
  if (!config) return { status: "skipped" };
  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${config.apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from: config.from, ...payload }),
      cache: "no-store",
    });
    if (!response.ok) {
      const detail = (await response.text()).slice(0, 500);
      console.error("Resend request failed", response.status, detail);
      return { status: "failed", error: `HTTP ${response.status}: ${detail}` };
    }
    const result = await response.json().catch(() => ({})) as { id?: string };
    return { status: "sent", id: result.id ?? null };
  } catch (error) {
    const detail = error instanceof Error ? error.message : String(error);
    console.error("Resend request failed", detail);
    return { status: "failed", error: detail };
  }
}

/** Internal notification to the Buzzly inbox (applications to the careers inbox when set), with reply-to set to the sender. */
export function sendInboxNotification(inquiry: Inquiry, reference: number | null) {
  const config = emailConfig();
  if (!config) return Promise.resolve<SendResult>({ status: "skipped" });
  const { name, email, company, interest, message } = inquiry;
  const application = isApplication(inquiry);
  const html = `<h1>${escapeHtml(inquiryTitle(inquiry, reference))}</h1><p><b>Name:</b> ${escapeHtml(name)}</p><p><b>Email:</b> ${escapeHtml(email)}</p><p><b>Company:</b> ${escapeHtml(company)}</p><p><b>Interest:</b> ${escapeHtml(interestLabels[interest] ?? interest)}</p><p><b>Message:</b><br>${escapeHtml(message).replace(/\n/g, "<br>")}</p>`;
  return sendViaResend({ to: [application ? config.careersTo : config.to], reply_to: email, subject: `${application ? "Job application" : "Buzzly inquiry"}: ${name}`, html });
}

/**
 * Confirmation sent to the person who filled in the form.
 *
 * Deliberately generic: it never repeats the submitted name, company or
 * message, so the form cannot be used to send arbitrary text to arbitrary
 * addresses. Replies go to the Buzzly inbox.
 */
export function sendAutoReply(inquiry: Inquiry, reference: number | null) {
  const config = emailConfig();
  if (!config) return Promise.resolve<SendResult>({ status: "skipped" });
  const topic = interestLabels[inquiry.interest] ?? "your project";
  const ref = reference ? `Your reference is #${reference}. ` : "";
  const text = [
    "Hi there,",
    "",
    `Thanks for getting in touch with Buzzly about ${topic.toLowerCase()}. We’ve received your message and someone from the team will reply personally within ${responsePromise}.`,
    "",
    `${ref}If you have anything to add, just reply to this email.`,
    "",
    "— Buzzly",
    "Building brands through content.",
    siteUrl,
    "",
    "You’re receiving this because this address was used on the Buzzly contact form. If that wasn’t you, you can ignore this email.",
  ].join("\n");
  const html = `<!doctype html><html><body style="margin:0;background:#151313;padding:32px 16px;font-family:Helvetica,Arial,sans-serif;color:#f5efdf">
<table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:560px;margin:0 auto">
<tr><td style="font-size:12px;letter-spacing:3px;color:#ef342d;font-weight:bold;padding-bottom:24px">BUZZLY</td></tr>
<tr><td style="font-family:Georgia,serif;font-size:40px;line-height:1.05;padding-bottom:20px">We got your message.<br><em style="color:#ef342d">Talk soon.</em></td></tr>
<tr><td style="font-size:16px;line-height:1.6;color:#d8d0c3;padding-bottom:16px">Thanks for getting in touch about ${escapeHtml(topic.toLowerCase())}. Someone from the Buzzly team will reply to you personally within ${escapeHtml(responsePromise)}.</td></tr>
<tr><td style="font-size:16px;line-height:1.6;color:#d8d0c3;padding-bottom:28px">${escapeHtml(ref)}If you have anything to add, just reply to this email.</td></tr>
<tr><td style="padding-bottom:32px"><a href="${siteUrl}/work" style="background:#ef342d;color:#111;text-decoration:none;font-weight:bold;padding:13px 20px;display:inline-block">See our work ↗︎</a></td></tr>
<tr><td style="border-top:1px solid #403b38;padding-top:18px;font-size:12px;line-height:1.5;color:#8a847b">Buzzly — building brands through content.<br>You’re receiving this because this address was used on the Buzzly contact form. If that wasn’t you, you can ignore this email.</td></tr>
</table></body></html>`;
  return sendViaResend({ to: [inquiry.email], reply_to: config.to, subject: "We got your message — Buzzly", text, html });
}
