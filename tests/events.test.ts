import { describe, expect, it } from "vitest";
import eventsFile from "../content/events.json";
import {
  getAllEvents,
  getPastEvents,
  getUpcomingEvents,
} from "../src/lib/events";

describe("public events data", () => {
  it("contains 24 events: 18 past and 6 proposed", () => {
    expect(getAllEvents()).toHaveLength(24);
    expect(getPastEvents()).toHaveLength(18);
    expect(getUpcomingEvents()).toHaveLength(6);
  });

  it("marks 2027 items as proposed with no confirmed dates", () => {
    for (const event of getUpcomingEvents()) {
      expect(event.status).toBe("proposed");
      expect(event.date).toBeNull();
    }
  });

  it("does not include private source fields or internal links", () => {
    const raw = JSON.stringify(eventsFile);
    expect(raw).not.toMatch(/"sources"/);
    expect(raw).not.toMatch(/drive\.google\.com/);
    expect(raw).not.toMatch(/mail\.google\.com/);
    expect(raw).not.toMatch(/docs\.google\.com/);
    for (const event of eventsFile.events) {
      expect(event).not.toHaveProperty("sources");
      expect(event).not.toHaveProperty("notes");
    }
  });
});
