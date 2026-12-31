"use client";

import { EventCard } from "@/components/EventCard";
import { PageHero } from "@/components/PageHero";
import { getPastEvents, getUpcomingEvents } from "@/lib/events";
import { useLanguage } from "@/lib/i18n/context";

export default function EventsPage() {
  const { tx } = useLanguage();
  const upcoming = getUpcomingEvents();
  const past = getPastEvents();

  return (
    <div>
      <PageHero title={tx("eventsTitle")} lead={tx("eventsLead")} />
      <div className="mx-auto max-w-6xl space-y-10 px-4 py-10">
        <section>
          <h2 className="mb-4 text-2xl font-semibold text-zju-navy">
            {tx("eventsUpcoming")}
          </h2>
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {upcoming.map((event) => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
        </section>
        <section>
          <h2 className="mb-4 text-2xl font-semibold text-zju-navy">
            {tx("eventsPast")}
          </h2>
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {past.map((event) => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
