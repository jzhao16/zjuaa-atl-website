"use client";

import { association } from "@/lib/config";
import { useLanguage } from "@/lib/i18n/context";

export function Footer() {
  const { tx } = useLanguage();
  return (
    <footer className="mt-auto border-t border-zju-line bg-zju-navy text-white">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-8 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-semibold">{tx("siteName")}</p>
          <p className="text-sm text-blue-100">{tx("siteNameEn")}</p>
          <p className="mt-2 text-sm text-blue-100">
            {association.email} · {association.shortName}
          </p>
        </div>
        <p className="max-w-md text-sm text-blue-100">{tx("footerNote")}</p>
      </div>
    </footer>
  );
}
