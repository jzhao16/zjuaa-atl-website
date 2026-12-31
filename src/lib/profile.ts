import type { AlumniProfile } from "./types";

export function emptyProfile(uid: string, displayName = ""): AlumniProfile {
  return {
    uid,
    displayName,
    classYear: "",
    college: "",
    industry: "",
    city: "",
    linkedin: "",
    visible: false,
    updatedAt: new Date().toISOString(),
  };
}

export function sanitizeProfile(
  uid: string,
  input: Partial<AlumniProfile>,
): AlumniProfile {
  const linkedin = (input.linkedin || "").trim();
  return {
    uid,
    displayName: (input.displayName || "").trim().slice(0, 80),
    classYear: (input.classYear || "").trim().slice(0, 16),
    college: (input.college || "").trim().slice(0, 80),
    industry: (input.industry || "").trim().slice(0, 80),
    city: (input.city || "").trim().slice(0, 80),
    linkedin: linkedin.slice(0, 200),
    visible: Boolean(input.visible),
    updatedAt: new Date().toISOString(),
  };
}

export function isValidLinkedIn(url: string): boolean {
  if (!url) return true;
  try {
    const parsed = new URL(url);
    return (
      parsed.protocol === "https:" &&
      (parsed.hostname === "linkedin.com" ||
        parsed.hostname === "www.linkedin.com")
    );
  } catch {
    return false;
  }
}
