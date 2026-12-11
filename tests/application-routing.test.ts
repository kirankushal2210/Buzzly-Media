import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { INTERESTS, validateInquiry } from "../lib/inquiry-validation.ts";
import { inquiryTitle, interestLabels, isApplication } from "../lib/notify.ts";

describe("form topics and job applications", () => {
  it("offers the two verticals first, and every topic has a label", () => {
    assert.deepEqual(INTERESTS.slice(0, 4), ["ecosystem", "distribution", "founder", "unsure"]);
    for (const interest of INTERESTS) assert.ok(interestLabels[interest], `missing label for ${interest}`);
  });

  it("no longer accepts the old topics from the form", () => {
    for (const interest of ["content", "brand", "distribution"]) {
      const result = validateInquiry({ name: "Asha", email: "asha@example.com", interest, message: "Hello there, a real message." });
      assert.equal(result.ok, false);
    }
  });

  it("marks applications from /careers as applications, never as leads", () => {
    assert.equal(isApplication({ interest: "careers" }), true);
    assert.equal(isApplication({ interest: "social" }), false);
    assert.equal(inquiryTitle({ interest: "careers" }, 7), "New job application #7");
    assert.equal(inquiryTitle({ interest: "media" }, null), "New Buzzly inquiry");
  });
});
