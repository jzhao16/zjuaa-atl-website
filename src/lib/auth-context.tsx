"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { isSampleMode } from "./config";
import {
  signInWithGoogle,
  signOutFirebase,
  subscribeAuth,
} from "./firebase";
import {
  getSampleUser,
  signInSampleUser,
  signOutSampleUser,
} from "./sample-store";
import type { AuthUser } from "./types";

type AuthContextValue = {
  user: AuthUser | null;
  loading: boolean;
  signIn: () => Promise<void>;
  signOut: () => Promise<void>;
};

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (isSampleMode()) {
      setUser(getSampleUser());
      setLoading(false);
      return;
    }
    const unsubscribe = subscribeAuth((next) => {
      setUser(next);
      setLoading(false);
    });
    return unsubscribe;
  }, []);

  const signIn = useCallback(async () => {
    if (isSampleMode()) {
      setUser(signInSampleUser());
      return;
    }
    const next = await signInWithGoogle();
    setUser(next);
  }, []);

  const signOut = useCallback(async () => {
    if (isSampleMode()) {
      signOutSampleUser();
      setUser(null);
      return;
    }
    await signOutFirebase();
    setUser(null);
  }, []);

  const value = useMemo(
    () => ({ user, loading, signIn, signOut }),
    [user, loading, signIn, signOut],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return context;
}
