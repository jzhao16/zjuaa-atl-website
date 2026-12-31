"use client";

import Image from "next/image";
import { DraftBadge } from "@/components/DraftBadge";
import { PageHero } from "@/components/PageHero";
import { useLanguage } from "@/lib/i18n/context";

export default function AboutPage() {
  const { tx } = useLanguage();

  return (
    <div>
      <PageHero title={tx("aboutTitle")} lead={tx("aboutLead")} />
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10">
        <section className="rounded-2xl border border-zju-line bg-white p-6">
          <h2 className="text-xl font-semibold text-zju-navy">{tx("namesTitle")}</h2>
          <p className="mt-3 leading-7">{tx("namesBody")}</p>
        </section>

        <section className="rounded-2xl border border-zju-line bg-white p-6">
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="text-xl font-semibold text-zju-navy">
              {tx("missionLabel")}
            </h2>
            <DraftBadge />
          </div>
          <p className="mt-3 text-lg">{tx("mission")}</p>
          <p className="mt-1 text-sm text-zju-muted">{tx("missionEn")}</p>
        </section>

        <section className="rounded-2xl border border-zju-line bg-white p-6">
          <h2 className="text-xl font-semibold text-zju-navy">
            {tx("communityTitle")}
          </h2>
          <p className="mt-3 leading-7">{tx("communityBody")}</p>
        </section>

        <section className="rounded-2xl border border-zju-line bg-white p-6">
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="text-xl font-semibold text-zju-navy">
              {tx("directionsTitle")}
            </h2>
            <DraftBadge />
          </div>
          <div className="mt-4 grid gap-4 md:grid-cols-3">
            <div>
              <h3 className="font-medium text-zju-navy">
                {tx("directionCommunity")}
              </h3>
              <p className="mt-2 text-sm leading-6">{tx("directionCommunityBody")}</p>
            </div>
            <div>
              <h3 className="font-medium text-zju-navy">{tx("directionHelp")}</h3>
              <p className="mt-2 text-sm leading-6">{tx("directionHelpBody")}</p>
            </div>
            <div>
              <h3 className="font-medium text-zju-navy">
                {tx("directionSustain")}
              </h3>
              <p className="mt-2 text-sm leading-6">{tx("directionSustainBody")}</p>
            </div>
          </div>
        </section>

        <section className="rounded-2xl border border-zju-line bg-white p-6">
          <h2 className="text-xl font-semibold text-zju-navy">
            {tx("historyTitle")}
          </h2>
          <ol className="mt-4 space-y-3 border-l-2 border-zju-sky pl-4 leading-7">
            <li>{tx("history2018")}</li>
            <li>{tx("history2019")}</li>
            <li>{tx("history2020")}</li>
            <li>{tx("historyTraditions")}</li>
            <li>{tx("history2026")}</li>
          </ol>
        </section>

        <section className="overflow-hidden rounded-2xl border border-zju-line bg-white">
          <Image
            src="/images/zju-123rd-anniversary-2020.png"
            alt={tx("anniversaryCaption")}
            width={2755}
            height={1517}
            className="h-auto w-full"
          />
          <p className="px-6 py-3 text-sm text-zju-muted">
            {tx("anniversaryCaption")}
          </p>
        </section>

        <section className="rounded-2xl border border-zju-line bg-white p-6">
          <h2 className="text-xl font-semibold text-zju-navy">
            {tx("partnersTitle")}
          </h2>
          <p className="mt-3 leading-7">{tx("partnersLead")}</p>
          <ul className="mt-4 list-disc space-y-2 pl-5">
            <li>{tx("partnerZju")}</li>
            <li>{tx("partnerZjuaa")}</li>
            <li>{tx("partnerLocal")}</li>
          </ul>
        </section>
      </div>
    </div>
  );
}
