"use client";

import Link from "next/link";
import { FormEvent, useEffect, useState } from "react";
import { PageHero } from "@/components/PageHero";
import { useAuth } from "@/lib/auth-context";
import { loadProfile, saveProfile } from "@/lib/directory";
import { useLanguage } from "@/lib/i18n/context";
import { isValidLinkedIn } from "@/lib/profile";
import type { AlumniProfile } from "@/lib/types";

export default function ProfilePage() {
  const { tx } = useLanguage();
  const { user, loading } = useAuth();
  const [profile, setProfile] = useState<AlumniProfile | null>(null);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loadError, setLoadError] = useState(false);

  useEffect(() => {
    if (!user) {
      setProfile(null);
      setLoadError(false);
      return;
    }
    setLoadError(false);
    void loadProfile(user.uid, user.displayName)
      .then(setProfile)
      .catch(() => {
        setLoadError(true);
      });
  }, [user]);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!user || !profile) return;
    setMessage("");
    setError("");
    if (!profile.displayName.trim() || !isValidLinkedIn(profile.linkedin)) {
      setError(tx("profileError"));
      return;
    }
    try {
      const saved = await saveProfile(user.uid, profile);
      setProfile(saved);
      setMessage(tx("profileSaved"));
    } catch {
      setError(tx("profileError"));
    }
  }

  return (
    <div>
      <PageHero title={tx("profileTitle")} lead={tx("profileLead")} />
      <div className="mx-auto max-w-xl px-4 py-10">
        {loading ? (
          <p>{tx("loading")}</p>
        ) : !user ? (
          <div className="rounded-2xl border border-zju-line bg-white p-6">
            <p>{tx("signInRequired")}</p>
            <Link
              href="/signin"
              className="mt-4 inline-flex rounded-full bg-zju-navy px-4 py-2 text-sm font-medium text-white"
            >
              {tx("navSignIn")}
            </Link>
          </div>
        ) : loadError ? (
          <p className="text-sm text-red-700">{tx("profileError")}</p>
        ) : !profile ? (
          <p>{tx("loading")}</p>
        ) : (
          <form
            className="space-y-3 rounded-2xl border border-zju-line bg-white p-6"
            onSubmit={(event) => void onSubmit(event)}
          >
            {(
              [
                ["displayName", "fieldName"],
                ["classYear", "fieldClassYear"],
                ["college", "fieldCollege"],
                ["industry", "fieldIndustry"],
                ["city", "fieldCity"],
                ["linkedin", "fieldLinkedin"],
              ] as const
            ).map(([field, label]) => (
              <label key={field} className="block text-sm">
                {tx(label)}
                <input
                  value={profile[field]}
                  onChange={(event) =>
                    setProfile({ ...profile, [field]: event.target.value })
                  }
                  className="mt-1 w-full rounded-lg border border-zju-line px-3 py-2"
                />
              </label>
            ))}
            <label className="flex items-start gap-2 text-sm">
              <input
                type="checkbox"
                checked={profile.visible}
                onChange={(event) =>
                  setProfile({ ...profile, visible: event.target.checked })
                }
                className="mt-1"
              />
              <span>{tx("fieldVisible")}</span>
            </label>
            <button
              type="submit"
              className="rounded-full bg-zju-navy px-4 py-2 text-sm font-medium text-white"
            >
              {tx("save")}
            </button>
            {message ? <p className="text-sm text-green-800">{message}</p> : null}
            {error ? <p className="text-sm text-red-700">{error}</p> : null}
          </form>
        )}
      </div>
    </div>
  );
}
