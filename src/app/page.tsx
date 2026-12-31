"use client";

import Image from "next/image";
import Link from "next/link";
import { DraftBadge } from "@/components/DraftBadge";
import { EventCard } from "@/components/EventCard";
import { getUpcomingEvents } from "@/lib/events";
import { useLanguage } from "@/lib/i18n/context";

export default function HomePage() {
  const { tx } = useLanguage();
  const upcoming = getUpcomingEvents();

  return (
    <div>
      <section className="bg-gradient-to-b from-zju-navy to-zju-blue text-white">
        <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 py-12 md:grid-cols-[160px_1fr] md:py-16">
          <Image
            src="/images/zjuaa-atlanta-logo.jpg"
            alt={tx("siteName")}
            width={160}
            height={160}
            className="mx-auto h-36 w-36 rounded-full bg-white object-cover shadow-lg md:h-40 md:w-40"
            priority
          />
          <div>
            <p className="text-sm tracking-wide text-blue-100">{tx("heroKicker")}</p>
            <h1 className="mt-2 text-3xl font-semibold sm:text-4xl">
              {tx("siteName")}
            </h1>
            <p className="mt-1 text-blue-100">{tx("siteNameEn")}</p>
            <p className="mt-4 max-w-2xl text-base leading-7 text-blue-50">
              {tx("heroLead")}
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <Link
                href="/join"
                className="rounded-full bg-white px-4 py-2 text-sm font-medium text-zju-navy"
              >
                {tx("ctaJoin")}
              </Link>
              <Link
                href="/events"
                className="rounded-full border border-white/70 px-4 py-2 text-sm font-medium"
              >
                {tx("ctaEvents")}
              </Link>
              <Link
                href="/directory"
                className="rounded-full border border-white/70 px-4 py-2 text-sm font-medium"
              >
                {tx("ctaDirectory")}
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-10">
        <div className="rounded-2xl border border-zju-line bg-white p-6 shadow-sm">
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="text-xl font-semibold text-zju-navy">
              {tx("missionLabel")}
            </h2>
            <DraftBadge />
          </div>
          <p className="mt-3 text-2xl font-medium leading-10 text-zju-ink">
            {tx("mission")}
          </p>
          <p className="mt-2 text-sm text-zju-muted">{tx("missionEn")}</p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-10">
        <div className="mb-5 flex items-end justify-between gap-3">
          <div>
            <h2 className="text-2xl font-semibold text-zju-navy">
              {tx("upcomingTitle")}
            </h2>
            <p className="mt-1 text-sm text-zju-muted">{tx("upcomingLead")}</p>
          </div>
          <Link href="/events" className="text-sm font-medium text-zju-blue">
            {tx("viewAllEvents")}
          </Link>
        </div>
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {upcoming.map((event) => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl items-center gap-6 px-4 pb-14 md:grid-cols-2">
        <Image
          src="/images/welcome-zjuer-2020.jpg"
          alt={tx("welcomeTitle")}
          width={788}
          height={556}
          className="h-auto w-full rounded-2xl object-cover shadow-sm"
        />
        <div>
          <h2 className="text-2xl font-semibold text-zju-navy">
            {tx("welcomeTitle")}
          </h2>
          <p className="mt-3 leading-7 text-zju-ink">{tx("welcomeLead")}</p>
          <Link
            href="/join"
            className="mt-5 inline-flex rounded-full bg-zju-navy px-4 py-2 text-sm font-medium text-white"
          >
            {tx("ctaJoin")}
          </Link>
        </div>
      </section>
    </div>
  );
}
