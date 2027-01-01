import type { DataMode } from "./types";

function readMode(): DataMode {
  const raw = (process.env.NEXT_PUBLIC_DATA_MODE || "sample").toLowerCase();
  if (raw === "emulator" || raw === "firebase" || raw === "sample") {
    return raw;
  }
  return "sample";
}

export const dataMode: DataMode = readMode();

export const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY || "",
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN || "",
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID || "demo-zjuaa-atl",
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET || "",
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID || "",
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID || "",
};

export const firestoreDatabaseId =
  process.env.NEXT_PUBLIC_FIREBASE_DATABASE_ID || "";

export const association = {
  nameZh: "佐治亚浙大校友会",
  nameEn: "Zhejiang University Alumni Association of Georgia",
  shortName: "ZJUAA-ATL",
  alsoKnownZh: "亚特兰大浙江大学校友会",
  alsoKnownEn: "ZJUAA Atlanta",
  email: "zjuaa.atlanta@gmail.com",
  wechatOfficialAccount: "ZJUAA-ATL",
  founded: "2018-02-24",
};

export function isSampleMode(): boolean {
  return dataMode === "sample";
}

export function usesFirebase(): boolean {
  return dataMode === "emulator" || dataMode === "firebase";
}
