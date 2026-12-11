/**
 * Shared contact-form rules, used by the browser (instant feedback) and the
 * API route (the source of truth). Values are trimmed and length-capped here;
 * HTML/markdown escaping happens at each output (email, Slack, Discord).
 */
export const LIMITS = { name: [2, 100], email: [3, 200], company: [0, 120], message: [20, 5000] } as const;
/**
 * The form topics. The first four are the enquiry form's "What do you need?" options
 * (lib/media.ts needOptions); "careers" is the job-application form; the rest are
 * older topics, still accepted so old links and prefills keep working.
 */
export const INTERESTS = ["ecosystem", "distribution", "founder", "unsure", "careers", "media", "social", "partnership", "other"] as const;
/** The enquiry form's industry options (lib/media.ts industryOptions). */
export const INDUSTRIES = { food: "Food and restaurants", "real-estate": "Real estate", healthcare: "Healthcare", other: "Something else" } as const;

export type InquiryField = "name" | "email" | "phone" | "company" | "industry" | "interest" | "message";
export type InquiryErrors = Partial<Record<InquiryField, string>>;
export type ValidInquiry = { name: string; email: string; company: string; interest: string; message: string };

const emailPattern = /^[^\s@<>()[\]\\,;:"]+@[^\s@<>()[\]\\,;:"]+\.[^\s@<>()[\]\\,;:"]{2,}$/;
// Strip control characters except newline/tab, which messages may contain.
const clean = (value: unknown) => (typeof value === "string" ? value.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "").trim() : "");

const phonePattern = /^\+?[0-9][0-9\s-]{6,18}[0-9]$/;

/**
 * Industry and phone are optional extras. They are folded into the start of the
 * message, so every delivery channel (Telegram, Slack, email, CRM) shows them with no
 * change of its own. A message is required (20+ characters) only for job applications.
 */
export function validateInquiry(input: Record<string, unknown>): { ok: true; value: ValidInquiry } | { ok: false; errors: InquiryErrors } {
  const name = clean(input.name).replace(/\s+/g, " ");
  const email = clean(input.email).toLowerCase();
  const company = clean(input.company).replace(/\s+/g, " ");
  const interest = clean(input.interest);
  const message = clean(input.message);
  const industry = clean(input.industry);
  const phone = clean(input.phone).replace(/\s+/g, " ");
  const errors: InquiryErrors = {};
  const application = interest === "careers";

  if (!name) errors.name = "Please tell us your name.";
  else if (name.length < LIMITS.name[0]) errors.name = "Your name needs at least 2 characters.";
  else if (name.length > LIMITS.name[1]) errors.name = "Please keep your name under 100 characters.";

  if (!email) errors.email = "Please add your email so we can reply.";
  else if (email.length > LIMITS.email[1] || !emailPattern.test(email)) errors.email = "That email doesn’t look right — please check it.";

  if (!company && !application) errors.company = "Please add your business name.";
  else if (company.length > LIMITS.company[1]) errors.company = "Please keep this under 120 characters.";

  if (!interest) errors.interest = "Please choose what you need.";
  else if (!(INTERESTS as readonly string[]).includes(interest)) errors.interest = "Please choose one of the options.";

  if (industry && !(industry in INDUSTRIES)) errors.industry = "Please choose one of the options.";
  if (phone && !phonePattern.test(phone)) errors.phone = "That number doesn’t look right. Please include the country code.";

  if (!message && application) errors.message = "Please tell us a little about yourself.";
  else if (message && application && message.length < LIMITS.message[0]) errors.message = `A few more words, please — at least ${LIMITS.message[0]} characters (${message.length} so far).`;
  else if (message.length > LIMITS.message[1]) errors.message = "Please keep your message under 5,000 characters.";

  if (Object.keys(errors).length) return { ok: false, errors };
  const extras = [
    industry && `Industry: ${INDUSTRIES[industry as keyof typeof INDUSTRIES]}`,
    phone && `Phone / WhatsApp: ${phone}`,
  ].filter(Boolean);
  const fullMessage = extras.length ? `${extras.join("\n")}${message ? `\n\n${message}` : ""}` : message;
  return { ok: true, value: { name, email, company, interest, message: fullMessage } };
}
