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
import {
  dataMode,
  firebaseConfig,
  firestoreDatabaseId,
  usesFirebase,
} from "./config";
import { sanitizeProfile } from "./profile";
import type { AlumniProfile, AuthUser, MembershipInquiry } from "./types";

export enum OperationType {
  CREATE = "create",
  UPDATE = "update",
  DELETE = "delete",
  LIST = "list",
  GET = "get",
  WRITE = "write",
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: { providerId?: string | null; email?: string | null }[];
  };
}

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
    db = firestoreDatabaseId
      ? getFirestore(app, firestoreDatabaseId)
      : getFirestore(app);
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

export function handleFirestoreError(
  error: unknown,
  operationType: OperationType,
  path: string | null,
): never {
  const u = auth?.currentUser;
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    operationType,
    path,
    authInfo: {
      userId: u?.uid,
      email: u?.email,
      emailVerified: u?.emailVerified,
      isAnonymous: u?.isAnonymous,
      tenantId: u?.tenantId,
      providerInfo:
        u?.providerData?.map((p) => ({
          providerId: p.providerId,
          email: p.email,
        })) || [],
    },
  };
  console.error("Firestore Error: ", JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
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
  if (typeof window !== "undefined" && window.location.hostname === "127.0.0.1") {
    const standaloneUrl = new URL(window.location.href);
    standaloneUrl.hostname = "localhost";
    window.location.replace(standaloneUrl.toString());
    return new Promise<AuthUser>(() => {});
  }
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
  const path = `profiles/${uid}`;
  try {
    const snapshot = await getDoc(doc(firestore, "profiles", uid));
    if (!snapshot.exists()) return null;
    return snapshot.data() as AlumniProfile;
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, path);
  }
}

export async function saveFirebaseProfile(
  uid: string,
  input: Partial<AlumniProfile>,
) {
  const { db: firestore } = ensureFirebase();
  const profile = sanitizeProfile(uid, input);
  const path = `profiles/${uid}`;
  try {
    await setDoc(doc(firestore, "profiles", uid), {
      ...profile,
      updatedAt: serverTimestamp(),
    });
    return profile;
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function listVisibleFirebaseProfiles(): Promise<AlumniProfile[]> {
  const { db: firestore } = ensureFirebase();
  try {
    const snapshot = await getDocs(
      query(collection(firestore, "profiles"), where("visible", "==", true)),
    );
    return snapshot.docs.map((item) => item.data() as AlumniProfile);
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, "profiles");
  }
}

export async function saveFirebaseInquiry(inquiry: MembershipInquiry) {
  const { db: firestore } = ensureFirebase();
  const sanitized: MembershipInquiry = {
    name: inquiry.name.trim().slice(0, 80),
    email: inquiry.email.trim().slice(0, 120),
    classYear: inquiry.classYear.trim().slice(0, 16),
    college: inquiry.college.trim().slice(0, 80),
    city: inquiry.city.trim().slice(0, 80),
    message: inquiry.message.trim().slice(0, 2000),
    locale: inquiry.locale,
  };
  try {
    await addDoc(collection(firestore, "membershipInquiries"), {
      ...sanitized,
      createdAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, "membershipInquiries");
  }
}
