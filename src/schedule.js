import { eventBoundary } from "./time.js";

export function normalizeEvents(events, zone) {
  if (!Array.isArray(events)) throw new TypeError();
  let incomplete = false;
  const intervals = [];
  for (const event of events) {
    try {
      const start = eventBoundary(event?.start, zone);
      const end = eventBoundary(event?.end, zone);
      if (start.allDay !== end.allDay || start.ms >= end.ms) {
        incomplete = true;
        continue;
      }
      intervals.push({ start: start.ms, end: end.ms });
    } catch {
      incomplete = true;
    }
  }
  return { outages: mergeIntervals(intervals), incomplete };
}

export function mergeIntervals(intervals) {
  const merged = [];
  for (const interval of [...intervals].sort((a, b) => a.start - b.start)) {
    const last = merged.at(-1);
    if (last && interval.start <= last.end) {
      last.end = Math.max(last.end, interval.end);
    } else {
      merged.push({ ...interval });
    }
  }
  return merged;
}

export function publicationState(state, mapping) {
  if (!state || state === "unknown" || state === "unavailable")
    return "unknown";
  if (mapping.published.includes(state)) return "published";
  if (mapping.unpublished.includes(state)) return "unpublished";
  return "unknown";
}

export function buildDay(day, publication, snapshot) {
  const { start, end } = day;
  const complete =
    publication === "published" && snapshot && !snapshot.incomplete;
  const gap = complete ? "on" : "unknown";
  const outages =
    publication === "unpublished"
      ? []
      : (snapshot?.outages ?? [])
          .map((interval) => ({
            start: Math.max(start, interval.start),
            end: Math.min(end, interval.end),
            type: "off",
          }))
          .filter((interval) => interval.start < interval.end);
  const segments = [];
  let cursor = start;
  for (const outage of outages) {
    if (cursor < outage.start)
      segments.push({ start: cursor, end: outage.start, type: gap });
    segments.push(outage);
    cursor = outage.end;
  }
  if (cursor < end) segments.push({ start: cursor, end, type: gap });

  let totals = null;
  if (complete) {
    const off = outages.reduce(
      (sum, interval) => sum + interval.end - interval.start,
      0,
    );
    totals = { off, on: end - start - off };
  }
  return { ...day, publication, segments, outages, totals };
}

export function nextChange(days, now) {
  const segments = days.flatMap((day) => day.segments);
  const index = segments.findIndex(
    ({ start, end }) => start <= now && now < end,
  );
  if (index < 0 || segments[index].type === "unknown") return null;
  let previous = segments[index];
  for (const segment of segments.slice(index + 1)) {
    if (segment.start !== previous.end || segment.type === "unknown")
      return null;
    if (segment.type !== previous.type)
      return { at: segment.start, type: segment.type };
    previous = segment;
  }
  return null;
}
