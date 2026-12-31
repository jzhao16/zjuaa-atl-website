import { describe, expect, it } from "vitest";
import { messages } from "../src/lib/i18n/messages";
import { isValidLinkedIn, sanitizeProfile } from "../src/lib/profile";

describe("i18n", () => {
  it("keeps Chinese and English keys aligned", () => {
    expect(Object.keys(messages.zh).sort()).toEqual(
      Object.keys(messages.en).sort(),
    );
  });
});

describe("profile helpers", () => {
  it("sanitizes profile fields and keeps visibility opt-in", () => {
    const profile = sanitizeProfile("user-1", {
      displayName: "  陈明  ",
      visible: false,
      linkedin: " https://www.linkedin.com/in/example ",
    });
    expect(profile.uid).toBe("user-1");
    expect(profile.displayName).toBe("陈明");
    expect(profile.visible).toBe(false);
    expect(profile.linkedin).toBe("https://www.linkedin.com/in/example");
  });

  it("accepts empty or https LinkedIn URLs only", () => {
    expect(isValidLinkedIn("")).toBe(true);
    expect(isValidLinkedIn("https://www.linkedin.com/in/example")).toBe(true);
    expect(isValidLinkedIn("http://linkedin.com/in/example")).toBe(false);
    expect(isValidLinkedIn("https://example.com")).toBe(false);
  });
});
