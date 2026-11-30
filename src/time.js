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

export function hourlySlots({ start, end }) {
  const hour = 3_600_000;
  const slots = [];
  for (let at = start; at < end; at += hour) {
    slots.push({ start: at, end: Math.min(at + hour, end) });
  }
  return slots;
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
