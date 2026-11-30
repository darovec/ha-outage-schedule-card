import { fetchCalendar } from "./calendar-api.js";
import { normalizeEvents, publicationState } from "./schedule.js";
import { daysAt } from "./time.js";

export class ScheduleController {
  active = false;
  pending = false;
  running = false;
  snapshot = null;
  status = "loading";

  constructor(changed, clock = Date.now, fetchEvents = fetchCalendar) {
    this.changed = changed;
    this.clock = clock;
    this.fetchEvents = fetchEvents;
  }

  setConfig(config) {
    this.config = config;
    this.range = null;
    this.snapshot = null;
    this.status = "loading";
    this.sync(true);
  }

  setHass(hass) {
    const previous = this.hass;
    this.hass = hass;
    if (!this.config) return;
    const {
      calendar,
      publication_today_sensor,
      publication_tomorrow_sensor,
      grid_sensor,
    } = this.config;
    const publicationChanged = [
      publication_today_sensor,
      publication_tomorrow_sensor,
    ].some(
      (id) => id && previous?.states[id]?.state !== hass.states[id]?.state,
    );
    if (
      publicationChanged ||
      (previous?.states[calendar]?.state !== hass.states[calendar]?.state &&
        !this.calendarAvailable(hass, calendar))
    ) {
      this.snapshot = null;
      this.status = "loading";
    }
    const relevant = [
      calendar,
      publication_today_sensor,
      publication_tomorrow_sensor,
    ].some((id) => id && previous?.states[id] !== hass.states[id]);
    if (
      relevant ||
      !this.range ||
      previous?.config?.time_zone !== hass.config?.time_zone ||
      this.clock() >= this.range.days[0].end
    ) {
      this.sync(relevant);
    } else if (
      previous?.language !== hass.language ||
      (grid_sensor &&
        previous?.states[grid_sensor]?.state !==
          hass.states[grid_sensor]?.state)
    ) {
      this.changed();
    }
  }

  connect() {
    this.active = true;
    this.sync(true);
  }

  disconnect() {
    this.active = false;
    this.range = null;
    this.snapshot = null;
    this.status = "loading";
    this.pending = false;
    clearTimeout(this.timer);
  }

  sync(refresh = false) {
    if (!this.active || !this.config || !this.hass?.config?.time_zone)
      return false;
    const now = this.clock();
    const zone = this.hass.config.time_zone;
    const days = daysAt(now, zone);
    const { calendar, publication_time_zone } = this.config;
    const publicationDays = publication_time_zone
      ? daysAt(now, publication_time_zone)
      : days;
    const key = JSON.stringify([calendar, zone, days[0].start, days[1].end]);
    const rangeChanged = this.range?.key !== key;
    if (rangeChanged) {
      this.range = { key, zone, days, calendar };
      this.snapshot = null;
      this.status = "loading";
    }
    if (rangeChanged || refresh || now >= this.refreshAt) {
      this.refreshAt = now + this.config.refresh_interval * 1000;
      this.pending = true;
      void this.load();
    }
    clearTimeout(this.timer);
    this.timer = setTimeout(
      () => this.sync(),
      Math.max(
        1,
        Math.min(days[0].end, publicationDays[0].end, this.refreshAt) - now,
      ),
    );
    this.changed();
    return true;
  }

  publication(day, now) {
    const { zone } = this.range;
    const days = daysAt(now, this.config.publication_time_zone ?? zone);
    const index = days.findIndex(({ date }) => date === day.date);
    if (index < 0) return "unknown";
    const sensor =
      index === 0
        ? this.config.publication_today_sensor
        : this.config.publication_tomorrow_sensor;
    const mapping =
      index === 0 ? this.config.todayMapping : this.config.tomorrowMapping;
    // A sensor from a different time zone only establishes publication for the
    // full displayed day if its coverage includes that entire day.
    if (!sensor || days[index].start > day.start || days[index].end < day.end)
      return "unknown";
    return publicationState(this.hass.states[sensor]?.state, mapping);
  }

  calendarAvailable(hass, calendar) {
    const state = hass.states[calendar]?.state;
    return Boolean(state && !["unavailable", "unknown"].includes(state));
  }

  async load() {
    if (this.running || !this.pending) return;
    this.pending = false;
    this.running = true;
    const { range, hass } = this;
    const { calendar, zone, days } = range;
    try {
      if (!this.calendarAvailable(hass, calendar)) throw new Error();
      const events = await this.fetchEvents(
        hass,
        calendar,
        days[0].start,
        days[1].end,
      );
      if (range === this.range && !this.pending) {
        this.snapshot = normalizeEvents(events, zone);
        this.status = this.snapshot.incomplete ? "incomplete" : "ready";
      }
    } catch {
      if (range === this.range && !this.pending) {
        this.snapshot = null;
        this.status = "error";
      }
    } finally {
      this.running = false;
      if (range === this.range) this.changed();
      if (this.active) void this.load();
    }
  }
}
