"use client";

import { dataMode } from "@/lib/config";
import { useLanguage } from "@/lib/i18n/context";

export function ModeBanner() {
  const { tx } = useLanguage();
  if (dataMode === "firebase") return null;
  return (
    <div className="bg-zju-navy px-4 py-2 text-center text-sm text-white">
      {dataMode === "sample" ? tx("sampleBanner") : tx("emulatorBanner")}
    </div>
  );
}
