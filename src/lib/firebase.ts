import { initializeApp, getApps, type FirebaseApp } from "firebase/app";
import {
  GoogleAuthProvider,
  connectAuthEmulator,
  getAuth,
  onAuthStateChanged,
  signInWithPopup,
  signOut,
  type Auth,
  type User,
} from "firebase/auth";
import {
  addDoc,
  collection,
  connectFirestoreEmulator,
  doc,
  getDoc,
  getDocs,
  getFirestore,
  query,
  serverTimestamp,
  setDoc,
  where,
  type Firestore,
} from "firebase/firestore";
import { dataMode, firebaseConfig, usesFirebase } from "./config";
import { sanitizeProfile } from "./profile";
import type { AlumniProfile, AuthUser, MembershipInquiry } from "./types";

let app: FirebaseApp | null = null;
let auth: Auth | null = null;
let db: Firestore | null = null;
let emulatorsConnected = false;

function ensureFirebase() {
  if (!usesFirebase()) {
    throw new Error("Firebase is not enabled in the current data mode.");
  }
  if (!app) {
    app = getApps()[0] ?? initializeApp(firebaseConfig);
    auth = getAuth(app);
    db = getFirestore(app);
    if (dataMode === "emulator" && !emulatorsConnected && typeof window !== "undefined") {
      connectAuthEmulator(auth, "http://127.0.0.1:9099", {
        disableWarnings: true,
      });
      connectFirestoreEmulator(db, "127.0.0.1", 8080);
      emulatorsConnected = true;
    }
  }
  return { auth: auth!, db: db! };
}

function toAuthUser(user: User): AuthUser {
  return {
    uid: user.uid,
    displayName: user.displayName || "Alumni member",
    email: user.email,
    photoURL: user.photoURL,
  };
}

export function subscribeAuth(callback: (user: AuthUser | null) => void) {
  const { auth: firebaseAuth } = ensureFirebase();
  return onAuthStateChanged(firebaseAuth, (user) => {
    callback(user ? toAuthUser(user) : null);
  });
}

export async function signInWithGoogle() {
  const { auth: firebaseAuth } = ensureFirebase();
  const provider = new GoogleAuthProvider();
  provider.setCustomParameters({ prompt: "select_account" });
  const result = await signInWithPopup(firebaseAuth, provider);
  return toAuthUser(result.user);
}

export async function signOutFirebase() {
  const { auth: firebaseAuth } = ensureFirebase();
  await signOut(firebaseAuth);
}

export async function loadFirebaseProfile(
  uid: string,
): Promise<AlumniProfile | null> {
  const { db: firestore } = ensureFirebase();
  const snapshot = await getDoc(doc(firestore, "profiles", uid));
  if (!snapshot.exists()) return null;
  return snapshot.data() as AlumniProfile;
}

export async function saveFirebaseProfile(
  uid: string,
  input: Partial<AlumniProfile>,
) {
  const { db: firestore } = ensureFirebase();
  const profile = sanitizeProfile(uid, input);
  await setDoc(doc(firestore, "profiles", uid), {
    ...profile,
    updatedAt: serverTimestamp(),
  });
  return profile;
}

export async function listVisibleFirebaseProfiles(): Promise<AlumniProfile[]> {
  const { db: firestore } = ensureFirebase();
  const snapshot = await getDocs(
    query(collection(firestore, "profiles"), where("visible", "==", true)),
  );
  return snapshot.docs.map((item) => item.data() as AlumniProfile);
}

export async function saveFirebaseInquiry(inquiry: MembershipInquiry) {
  const { db: firestore } = ensureFirebase();
  await addDoc(collection(firestore, "membershipInquiries"), {
    ...inquiry,
    createdAt: serverTimestamp(),
  });
}
