import { SAMPLE_PROFILES, SAMPLE_SIGN_IN_USER } from "./sample-data";
import { emptyProfile, sanitizeProfile } from "./profile";
import type { AlumniProfile, AuthUser, MembershipInquiry } from "./types";

const USER_KEY = "zjuaa-sample-user";
const PROFILES_KEY = "zjuaa-sample-profiles";
const INQUIRIES_KEY = "zjuaa-sample-inquiries";

function readJson<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function writeJson(key: string, value: unknown) {
  window.localStorage.setItem(key, JSON.stringify(value));
}

export function getSampleUser(): AuthUser | null {
  return readJson<AuthUser | null>(USER_KEY, null);
}

export function signInSampleUser(): AuthUser {
  writeJson(USER_KEY, SAMPLE_SIGN_IN_USER);
  const profiles = getStoredProfiles();
  if (!profiles[SAMPLE_SIGN_IN_USER.uid]) {
    profiles[SAMPLE_SIGN_IN_USER.uid] = emptyProfile(
      SAMPLE_SIGN_IN_USER.uid,
      SAMPLE_SIGN_IN_USER.displayName,
    );
    writeJson(PROFILES_KEY, profiles);
  }
  return SAMPLE_SIGN_IN_USER;
}

export function signOutSampleUser() {
  window.localStorage.removeItem(USER_KEY);
}

function getStoredProfiles(): Record<string, AlumniProfile> {
  return readJson<Record<string, AlumniProfile>>(PROFILES_KEY, {});
}

export function getSampleProfile(uid: string): AlumniProfile | null {
  const stored = getStoredProfiles()[uid];
  if (stored) return stored;
  return SAMPLE_PROFILES.find((profile) => profile.uid === uid) || null;
}

export function saveSampleProfile(
  uid: string,
  input: Partial<AlumniProfile>,
): AlumniProfile {
  const profile = sanitizeProfile(uid, input);
  const profiles = getStoredProfiles();
  profiles[uid] = profile;
  writeJson(PROFILES_KEY, profiles);
  return profile;
}

export function listVisibleSampleProfiles(): AlumniProfile[] {
  const stored = Object.values(getStoredProfiles()).filter(
    (profile) => profile.visible,
  );
  const seeded = SAMPLE_PROFILES.filter((profile) => profile.visible);
  const byId = new Map<string, AlumniProfile>();
  for (const profile of [...seeded, ...stored]) {
    byId.set(profile.uid, profile);
  }
  return Array.from(byId.values()).sort((a, b) =>
    a.displayName.localeCompare(b.displayName, "zh"),
  );
}

export function saveSampleInquiry(inquiry: MembershipInquiry) {
  const existing = readJson<MembershipInquiry[]>(INQUIRIES_KEY, []);
  existing.push(inquiry);
  writeJson(INQUIRIES_KEY, existing);
}
