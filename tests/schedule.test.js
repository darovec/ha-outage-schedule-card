import { describe, expect, it } from "vitest";
import {
  buildDay,
  nextChange,
  normalizeEvents,
  publicationState,
} from "../src/schedule.js";
import { daysAt, hourlySlots } from "../src/time.js";

const hour = 3600000;
const zone = "Europe/Kyiv";
const [today, tomorrow] = daysAt(Date.parse("2026-01-10T10:00:00Z"), zone);

function event(start, end) {
  return {
    start: { dateTime: new Date(today.start + start * hour).toISOString() },
    end: { dateTime: new Date(today.start + end * hour).toISOString() },
  };
}

describe("schedule", () => {
  it("merges overlaps, duplicates and adjacent events without double counting", () => {
    const snapshot = normalizeEvents(
      [
        event(8, 10),
        event(9, 12.5),
        event(12.5, 13),
        event(18, 22),
        event(18, 22),
      ],
      zone,
    );
    const day = buildDay(today, "published", snapshot);
    expect(day.totals).toEqual({ on: 15 * hour, off: 9 * hour });
    expect(day.segments.map(({ type }) => type)).toEqual([
      "on",
      "off",
      "on",
      "off",
      "on",
    ]);
  });

  it("clips across midnight and skips a boundary with no scheduled change", () => {
    const snapshot = normalizeEvents([event(23.5, 25)], zone);
    const first = buildDay(today, "published", snapshot);
    const second = buildDay(tomorrow, "published", snapshot);
    expect(first.totals.off).toBe(0.5 * hour);
    expect(second.totals.off).toBe(hour);
    expect(nextChange([first, second], today.end - 0.25 * hour)).toEqual({
      at: tomorrow.start + hour,
      type: "on",
    });
  });

  it("distinguishes a published empty calendar, an unpublished day and a failed fetch", () => {
    const empty = normalizeEvents([], zone);
    expect(buildDay(today, "published", empty).totals).toEqual({
      on: 24 * hour,
      off: 0,
    });
    expect(buildDay(today, "unpublished", empty).segments[0].type).toBe(
      "unknown",
    );
    expect(buildDay(today, "published", null).totals).toBeNull();
  });

  it("retains valid outages with unknown publication and invalid events", () => {
    const snapshot = normalizeEvents(
      [
        event(8, 9),
        event(1, 0),
        { start: "not-a-date", end: "2026-01-11" },
        { start: "2026-02-30", end: "2026-03-01" },
      ],
      zone,
    );
    expect(snapshot.incomplete).toBe(true);
    for (const publication of ["unknown", "published"]) {
      const day = buildDay(today, publication, snapshot);
      expect(day.segments.map(({ type }) => type)).toEqual([
        "unknown",
        "off",
        "unknown",
      ]);
      expect(day.totals).toBeNull();
      expect(nextChange([day], today.start + 8.5 * hour)).toBeNull();
    }
    expect(() => normalizeEvents({}, zone)).toThrow();
  });

  it.each([
    ["2026-03-29", 23],
    ["2026-10-25", 25],
  ])(
    "counts actual hours on %s in the Home Assistant time zone",
    (date, length) => {
      const [day, next] = daysAt(Date.parse(`${date}T12:00:00Z`), zone);
      const empty = normalizeEvents([], zone);
      const allDay = normalizeEvents(
        [{ start: { date }, end: { date: next.date } }],
        zone,
      );
      expect(day.date).toBe(date);
      expect(buildDay(day, "published", empty).totals).toEqual({
        on: length * hour,
        off: 0,
      });
      expect(buildDay(day, "published", allDay).totals).toEqual({
        on: 0,
        off: length * hour,
      });
    },
  );

  it("uses offsets to distinguish two occurrences of a repeated clock time", () => {
    const snapshot = normalizeEvents(
      [
        {
          start: "2026-10-25T03:30:00+03:00",
          end: "2026-10-25T03:30:00+02:00",
        },
      ],
      zone,
    );
    expect(snapshot.outages[0].end - snapshot.outages[0].start).toBe(hour);
  });

  it("maps raw publication values explicitly", () => {
    const mapping = { published: ["ready"], unpublished: ["waiting"] };
    expect(publicationState("ready", mapping)).toBe("published");
    expect(publicationState("waiting", mapping)).toBe("unpublished");
    expect(publicationState("emergency", mapping)).toBe("unknown");
  });
});

it("lays out each elapsed hour on regular and DST days", () => {
  for (const [date, count] of [
    ["2026-01-10", 24],
    ["2026-03-29", 23],
    ["2026-10-25", 25],
  ]) {
    const [day] = daysAt(Date.parse(`${date}T12:00:00Z`), zone);
    const slots = hourlySlots(day);
    expect(slots).toHaveLength(count);
    expect(slots[0].start).toBe(day.start);
    expect(slots.at(-1).end).toBe(day.end);
    expect(slots.every((slot) => slot.end - slot.start === hour)).toBe(true);
  }
});
