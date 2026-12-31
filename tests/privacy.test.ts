import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const publicFiles = [
  "README.md",
  "docs/DEPLOY_GCP.md",
  "content/events.json",
  "src/lib/i18n/messages.ts",
  "src/lib/config.ts",
];

describe("public repository hygiene", () => {
  it("does not commit private Drive citations or credential-like strings", () => {
    for (const file of publicFiles) {
      const text = readFileSync(file, "utf8");
      expect(text, file).not.toMatch(/drive\.google\.com/);
      expect(text, file).not.toMatch(/mail\.google\.com/);
      expect(text, file).not.toMatch(/BEGIN PRIVATE KEY/);
    }
  });

  it("keeps directory reads behind sign-in in Firestore rules", () => {
    const rules = readFileSync("firestore.rules", "utf8");
    expect(rules).toMatch(/allow read: if signedIn\(\)/);
    expect(rules).toMatch(/isOwner\(userId\)/);
    expect(rules).toMatch(/resource\.data\.visible == true/);
  });
});
