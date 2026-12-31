"use client";

import { DraftBadge } from "@/components/DraftBadge";
import { PageHero } from "@/components/PageHero";
import { useLanguage } from "@/lib/i18n/context";

export default function BoardPage() {
  const { tx } = useLanguage();
  const placeholders = [
    tx("rolePresident"),
    tx("roleVicePresident"),
    tx("roleSecretary"),
    tx("roleBoard"),
  ];

  return (
    <div>
      <PageHero title={tx("boardTitle")} lead={tx("boardLead")} />
      <div className="mx-auto max-w-6xl space-y-8 px-4 py-10">
        <section>
          <h2 className="mb-4 text-2xl font-semibold text-zju-navy">
            {tx("currentBoard")}
          </h2>
          <div className="grid gap-4 md:grid-cols-2">
            {placeholders.map((role) => (
              <div
                key={role}
                className="rounded-2xl border border-dashed border-zju-line bg-white p-5"
              >
                <p className="text-sm text-zju-muted">{role}</p>
                <p className="mt-2 text-lg font-medium text-zju-navy">
                  {tx("placeholderRole")}
                </p>
              </div>
            ))}
            <div className="rounded-2xl border border-zju-line bg-white p-5 md:col-span-2">
              <p className="text-sm text-zju-muted">
                {tx("jingRole")} · {tx("publishedProfile")}
              </p>
              <h3 className="mt-2 text-xl font-semibold text-zju-navy">
                {tx("jingName")}
              </h3>
              <p className="mt-3 leading-7">{tx("jingBio")}</p>
            </div>
          </div>
        </section>

        <section className="rounded-2xl border border-zju-line bg-white p-6">
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="text-xl font-semibold text-zju-navy">
              {tx("proposedStructure")}
            </h2>
            <DraftBadge />
          </div>
          <p className="mt-2 text-sm text-zju-muted">
            {tx("proposedStructureLead")}
          </p>
          <dl className="mt-4 grid gap-4 md:grid-cols-2">
            <div>
              <dt className="font-medium text-zju-navy">{tx("rolePresident")}</dt>
              <dd className="mt-1 text-sm leading-6">{tx("presidentDuty")}</dd>
            </div>
            <div>
              <dt className="font-medium text-zju-navy">
                {tx("roleVicePresident")}
              </dt>
              <dd className="mt-1 text-sm leading-6">{tx("vpDuty")}</dd>
            </div>
            <div>
              <dt className="font-medium text-zju-navy">{tx("roleSecretary")}</dt>
              <dd className="mt-1 text-sm leading-6">{tx("secretaryDuty")}</dd>
            </div>
            <div>
              <dt className="font-medium text-zju-navy">{tx("roleBoard")}</dt>
              <dd className="mt-1 text-sm leading-6">{tx("boardDuty")}</dd>
            </div>
          </dl>
        </section>

        <section className="rounded-2xl border border-zju-line bg-white p-6">
          <h2 className="text-xl font-semibold text-zju-navy">
            {tx("historicalTitle")}
          </h2>
          <p className="mt-3 leading-7">{tx("historical2018")}</p>
          <p className="mt-3 leading-7">{tx("historical2020")}</p>
        </section>
      </div>
    </div>
  );
}
