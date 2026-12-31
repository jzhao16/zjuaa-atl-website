"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { PageHero } from "@/components/PageHero";
import { useAuth } from "@/lib/auth-context";
import { isSampleMode } from "@/lib/config";
import { useLanguage } from "@/lib/i18n/context";

export default function SignInPage() {
  const { tx } = useLanguage();
  const { user, signIn } = useAuth();
  const router = useRouter();
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function handleSignIn() {
    setBusy(true);
    setError("");
    try {
      await signIn();
      router.push("/directory");
    } catch {
      setError(tx("signInError"));
    } finally {
      setBusy(false);
    }
  }

  return (
    <div>
      <PageHero title={tx("signInTitle")} lead={tx("signInLead")} />
      <div className="mx-auto max-w-xl px-4 py-10">
        <div className="rounded-2xl border border-zju-line bg-white p-6">
          {user ? (
            <p>
              {user.displayName}
              {user.email ? ` · ${user.email}` : ""}
            </p>
          ) : (
            <button
              type="button"
              onClick={() => void handleSignIn()}
              disabled={busy}
              className="rounded-full bg-zju-navy px-4 py-2 text-sm font-medium text-white disabled:opacity-60"
            >
              {isSampleMode() ? tx("signInSample") : tx("signInGoogle")}
            </button>
          )}
          {error ? <p className="mt-3 text-sm text-red-700">{error}</p> : null}
        </div>
      </div>
    </div>
  );
}
