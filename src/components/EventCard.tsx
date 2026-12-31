"use client";

import Image from "next/image";
import {
  eventDescription,
  eventStatusLabel,
  eventTimeframe,
  eventTitle,
} from "@/lib/events";
import { useLanguage } from "@/lib/i18n/context";
import type { AlumniEvent } from "@/lib/types";

export function EventCard({ event }: { event: AlumniEvent }) {
  const { locale, tx } = useLanguage();
  const photo = event.photo || "/images/event-placeholder.svg";

  return (
    <article className="overflow-hidden rounded-2xl border border-zju-line bg-white shadow-sm">
      <div className="relative aspect-[16/9] bg-zju-sky">
        <Image
          src={photo}
          alt={tx("photoPending")}
          fill
          className="object-cover"
          unoptimized={photo.endsWith(".svg")}
        />
      </div>
      <div className="space-y-2 p-4">
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className="rounded-full bg-zju-sky px-2 py-0.5 font-medium text-zju-navy">
            {eventStatusLabel(event.status, locale)}
          </span>
          <span className="text-zju-muted">{eventTimeframe(event, locale)}</span>
        </div>
        <h3 className="text-lg font-semibold text-zju-navy">
          {eventTitle(event, locale)}
        </h3>
        {event.location ? (
          <p className="text-sm text-zju-muted">{event.location}</p>
        ) : null}
        {eventDescription(event, locale) ? (
          <p className="text-sm leading-6 text-zju-ink">
            {eventDescription(event, locale)}
          </p>
        ) : null}
        {event.partners.length > 0 ? (
          <p className="text-sm text-zju-muted">
            {tx("partnersLabel")}: {event.partners.join(" · ")}
          </p>
        ) : null}
      </div>
    </article>
  );
}
