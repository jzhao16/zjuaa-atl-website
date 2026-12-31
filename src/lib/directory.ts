import { isSampleMode } from "./config";
import {
  listVisibleFirebaseProfiles,
  loadFirebaseProfile,
  saveFirebaseInquiry,
  saveFirebaseProfile,
} from "./firebase";
import { emptyProfile } from "./profile";
import {
  getSampleProfile,
  listVisibleSampleProfiles,
  saveSampleInquiry,
  saveSampleProfile,
} from "./sample-store";
import type { AlumniProfile, MembershipInquiry } from "./types";

export async function loadProfile(
  uid: string,
  displayName = "",
): Promise<AlumniProfile> {
  if (isSampleMode()) {
    return getSampleProfile(uid) || emptyProfile(uid, displayName);
  }
  return (await loadFirebaseProfile(uid)) || emptyProfile(uid, displayName);
}

export async function saveProfile(
  uid: string,
  input: Partial<AlumniProfile>,
): Promise<AlumniProfile> {
  if (isSampleMode()) {
    return saveSampleProfile(uid, input);
  }
  return saveFirebaseProfile(uid, input);
}

export async function listDirectory(): Promise<AlumniProfile[]> {
  if (isSampleMode()) {
    return listVisibleSampleProfiles();
  }
  return listVisibleFirebaseProfiles();
}

export async function submitInquiry(inquiry: MembershipInquiry) {
  if (isSampleMode()) {
    saveSampleInquiry(inquiry);
    return;
  }
  await saveFirebaseInquiry(inquiry);
}
