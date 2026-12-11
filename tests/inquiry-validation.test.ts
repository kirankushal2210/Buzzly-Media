import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { INTERESTS, LIMITS, validateInquiry } from "../lib/inquiry-validation.ts";

const valid = {
  name: "  Asha   Rao ",
  email: "Asha@Brand.COM",
  company: "Brand Co",
  interest: "social",
  message: "We want a content engine for our restaurant launch next quarter.",
};

describe("validateInquiry", () => {
  it("accepts a valid inquiry and normalises it", () => {
    const result = validateInquiry(valid);
    assert.equal(result.ok, true);
    if (!result.ok) return;
    assert.equal(result.value.name, "Asha Rao");
    assert.equal(result.value.email, "asha@brand.com");
    assert.equal(result.value.company, "Brand Co");
  });

  it("reports every missing required field at once", () => {
    const result = validateInquiry({});
    assert.equal(result.ok, false);
    if (result.ok) return;
    assert.deepEqual(Object.keys(result.errors).sort(), ["company", "email", "interest", "name"]);
  });

  it("rejects bad emails and unknown interests", () => {
    const result = validateInquiry({ ...valid, email: "not-an-email", interest: "spam" });
    assert.equal(result.ok, false);
    if (result.ok) return;
    assert.ok(result.errors.email);
    assert.ok(result.errors.interest);
    assert.equal(result.errors.name, undefined);
  });

  it("enforces message length limits for job applications", () => {
    const application = { ...valid, interest: "careers" };
    assert.equal(validateInquiry({ ...application, message: "" }).ok, false);
    assert.equal(validateInquiry({ ...application, message: "too short" }).ok, false);
    assert.equal(validateInquiry({ ...application, message: "x".repeat(LIMITS.message[1] + 1) }).ok, false);
    assert.equal(validateInquiry({ ...application, message: "x".repeat(LIMITS.message[0]) }).ok, true);
  });

  it("makes the message optional for enquiries, but caps its length", () => {
    assert.equal(validateInquiry({ ...valid, interest: "ecosystem", message: "" }).ok, true);
    assert.equal(validateInquiry({ ...valid, message: "x".repeat(LIMITS.message[1] + 1) }).ok, false);
  });

  it("requires a business name for enquiries but not for applications", () => {
    assert.equal(validateInquiry({ ...valid, company: "" }).ok, false);
    assert.equal(validateInquiry({ ...valid, company: "", interest: "careers" }).ok, true);
  });

  it("folds industry and phone into the start of the message", () => {
    const result = validateInquiry({ ...valid, industry: "healthcare", phone: "+91 98765 43210", message: "Two clinics." });
    assert.equal(result.ok, true);
    if (!result.ok) return;
    assert.equal(result.value.message, "Industry: Healthcare\nPhone / WhatsApp: +91 98765 43210\n\nTwo clinics.");
  });

  it("rejects unknown industries and malformed phone numbers", () => {
    const result = validateInquiry({ ...valid, industry: "casino", phone: "call me" });
    assert.equal(result.ok, false);
    if (result.ok) return;
    assert.ok(result.errors.industry);
    assert.ok(result.errors.phone);
  });

  it("strips control characters but keeps newlines", () => {
    const result = validateInquiry({ ...valid, message: "line one\u0000\u0007\nline two, with enough length here." });
    assert.equal(result.ok, true);
    if (!result.ok) return;
    assert.equal(result.value.message, "line one\nline two, with enough length here.");
  });

  it("accepts every declared interest", () => {
    for (const interest of INTERESTS) assert.equal(validateInquiry({ ...valid, interest }).ok, true, interest);
  });

  it("ignores non-string input safely", () => {
    const result = validateInquiry({ name: 42, email: null, interest: ["content"], message: { a: 1 } });
    assert.equal(result.ok, false);
  });
});
