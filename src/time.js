import { Temporal } from "@js-temporal/polyfill";

export function midnight(date, zone) {
  return date.toZonedDateTime(zone).epochMilliseconds;
}

export function daysAt(now, zone) {
  const today = Temporal.Instant.fromEpochMilliseconds(now)
    .toZonedDateTimeISO(zone)
    .toPlainDate();
  return [today, today.add({ days: 1 })].map((date) => ({
    date: date.toString(),
    start: midnight(date, zone),
    end: midnight(date.add({ days: 1 }), zone),
  }));
}

export function timeTicks(date, zone) {
  const day = Temporal.PlainDate.from(date);
  return ["06:00", "12:00", "18:00"].map((label) => ({
    label,
    at: day.toZonedDateTime({ timeZone: zone, plainTime: label })
      .epochMilliseconds,
  }));
}

export function eventBoundary(value, zone) {
  const raw =
    typeof value === "string" ? value : (value?.dateTime ?? value?.date);
  if (typeof raw !== "string") throw new TypeError();
  if (/^\d{4}-\d{2}-\d{2}$/.test(raw)) {
    return { ms: midnight(Temporal.PlainDate.from(raw), zone), allDay: true };
  }
  return { ms: Temporal.Instant.from(raw).epochMilliseconds, allDay: false };
}
