"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { PageHero } from "@/components/PageHero";
import { useAuth } from "@/lib/auth-context";
import { listDirectory } from "@/lib/directory";
import { useLanguage } from "@/lib/i18n/context";
import type { AlumniProfile } from "@/lib/types";

export default function DirectoryPage() {
  const { tx } = useLanguage();
  const { user, loading } = useAuth();
  const [profiles, setProfiles] = useState<AlumniProfile[]>([]);
  const [ready, setReady] = useState(false);
  const [loadError, setLoadError] = useState(false);

  useEffect(() => {
    if (!user) {
      setProfiles([]);
      setLoadError(false);
      setReady(true);
      return;
    }
    setLoadError(false);
    void listDirectory()
      .then(setProfiles)
      .catch(() => {
        setProfiles([]);
        setLoadError(true);
      })
      .finally(() => setReady(true));
  }, [user]);

  return (
    <div>
      <PageHero title={tx("directoryTitle")} lead={tx("directoryLead")} />
      <div className="mx-auto max-w-6xl px-4 py-10">
        {loading || !ready ? (
          <p>{tx("loading")}</p>
        ) : !user ? (
          <div className="rounded-2xl border border-zju-line bg-white p-6">
            <p>{tx("directorySignIn")}</p>
            <Link
              href="/signin"
              className="mt-4 inline-flex rounded-full bg-zju-navy px-4 py-2 text-sm font-medium text-white"
            >
              {tx("navSignIn")}
            </Link>
          </div>
        ) : loadError ? (
          <p className="text-sm text-red-700">{tx("formError")}</p>
        ) : profiles.length === 0 ? (
          <p>{tx("directoryEmpty")}</p>
        ) : (
          <div className="grid gap-4 md:grid-cols-2">
            {profiles.map((profile) => (
              <article
                key={profile.uid}
                className="rounded-2xl border border-zju-line bg-white p-5"
              >
                <h2 className="text-lg font-semibold text-zju-navy">
                  {profile.displayName}
                </h2>
                <p className="mt-2 text-sm text-zju-muted">
                  {[profile.classYear, profile.college, profile.industry, profile.city]
                    .filter(Boolean)
                    .join(" · ")}
                </p>
                {profile.linkedin ? (
                  <a
                    href={profile.linkedin}
                    className="mt-2 inline-block text-sm text-zju-blue underline"
                    target="_blank"
                    rel="noreferrer"
                  >
                    LinkedIn
                  </a>
                ) : null}
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
