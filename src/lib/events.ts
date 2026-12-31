import eventsFile from "../../content/events.json";
import type { AlumniEvent, EventsFile, Locale } from "./types";

const data = eventsFile as EventsFile;

export function getAllEvents(): AlumniEvent[] {
  return data.events;
}

export function isUpcomingStatus(status: AlumniEvent["status"]): boolean {
  return status === "proposed";
}

export function isPastStatus(status: AlumniEvent["status"]): boolean {
  return status !== "proposed";
}

function sortKey(event: AlumniEvent): string {
  if (event.date) return event.date;
  if (event.status === "proposed") return "2027-99";
  return "0000";
}

export function getUpcomingEvents(): AlumniEvent[] {
  return getAllEvents()
    .filter((event) => isUpcomingStatus(event.status))
    .sort((a, b) => sortKey(a).localeCompare(sortKey(b)));
}

export function getPastEvents(): AlumniEvent[] {
  return getAllEvents()
    .filter((event) => isPastStatus(event.status))
    .sort((a, b) => sortKey(b).localeCompare(sortKey(a)));
}

export function eventTitle(event: AlumniEvent, locale: Locale): string {
  return locale === "zh" ? event.title_zh : event.title_en;
}

export function eventDescription(event: AlumniEvent, locale: Locale): string {
  const text = locale === "zh" ? event.description_zh : event.description_en;
  return text || "";
}

export function eventTimeframe(event: AlumniEvent, locale: Locale): string {
  if (event.date && event.end_date && event.end_date !== event.date) {
    return `${event.date} – ${event.end_date}`;
  }
  if (event.date) return event.date;
  const timeframe = locale === "zh" ? event.timeframe_zh : event.timeframe_en;
  return timeframe || (locale === "zh" ? "日期待定" : "Date TBD");
}

export function eventStatusLabel(
  status: AlumniEvent["status"],
  locale: Locale,
): string {
  const labels = {
    zh: {
      past: "已举办",
      past_plan: "往期 · 细节待核实",
      needs_confirmation: "往期 · 待核实",
      proposed: "计划中 · 日期待定",
    },
    en: {
      past: "Past",
      past_plan: "Past · details pending",
      needs_confirmation: "Past · needs confirmation",
      proposed: "Planned · TBD",
    },
  } as const;
  return labels[locale][status];
}
