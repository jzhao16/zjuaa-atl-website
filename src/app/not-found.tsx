"use client";

import Link from "next/link";
import { useLanguage } from "@/lib/i18n/context";

export default function NotFound() {
  const { tx } = useLanguage();
  return (
    <div className="mx-auto max-w-xl px-4 py-16 text-center">
      <h1 className="text-2xl font-semibold text-zju-navy">{tx("notFound")}</h1>
      <Link href="/" className="mt-4 inline-block text-zju-blue underline">
        {tx("backHome")}
      </Link>
    </div>
  );
}
