import { normalizeConfig } from "./config.js";
import { buildDay, nextChange } from "./schedule.js";
import { ScheduleController } from "./schedule-controller.js";
import { styles } from "./styles.js";
import { timeTicks } from "./time.js";
import { formatDuration, localization } from "./translations.js";

const SVG = "http://www.w3.org/2000/svg";

function element(tag, text, className) {
  const node = document.createElement(tag);
  if (text !== undefined) node.textContent = text;
  if (className) node.className = className;
  return node;
}

function svg(tag, attributes) {
  const node = document.createElementNS(SVG, tag);
  for (const [key, value] of Object.entries(attributes))
    node.setAttribute(key, value);
  return node;
}

class OutageScheduleCard extends HTMLElement {
  constructor() {
    super();
    this.controller = new ScheduleController(() => this.render());
    this.attachShadow({ mode: "open" });
    this.card = element("ha-card");
    this.shadowRoot.append(element("style", styles), this.card);
  }

  setConfig(config) {
    this.controller.setConfig(normalizeConfig(config));
    this.render();
  }

  set hass(hass) {
    this.controller.setHass(hass);
  }

  getCardSize() {
    const config = this.controller.config;
    const count =
      Number(config?.show_today ?? true) +
      Number(config?.show_tomorrow ?? true);
    return 2 + count * 3;
  }

  getGridOptions() {
    return { columns: 12, min_columns: 6, rows: "auto" };
  }

  connectedCallback() {
    this.controller.connect();
    this.render();
    this.ticker = setInterval(() => this.tick(), 1000);
    document.addEventListener("visibilitychange", this.onVisibility);
  }

  disconnectedCallback() {
    this.controller.disconnect();
    clearInterval(this.ticker);
    document.removeEventListener("visibilitychange", this.onVisibility);
  }

  onVisibility = () => {
    if (document.visibilityState === "visible") this.controller.sync();
  };

  render() {
    const { config, hass, status, range, snapshot } = this.controller;
    if (!config) return;
    const { language, labels } = localization(config, hass);
    this.labels = labels;
    this.marker = null;
    this.days = [];

    const header = element("header");
    if (config.title !== "")
      header.append(element("h2", config.title ?? labels.title));
    if (config.show_grid_status && config.grid_sensor) {
      const state = hass?.states[config.grid_sensor]?.state;
      const label =
        state === config.grid_on_state
          ? labels.gridOn
          : ["on", "off"].includes(state)
            ? labels.gridOff
            : labels.gridUnknown;
      header.append(element("p", `${labels.grid}: ${label}`));
    }
    this.next = element("p", undefined, "muted");
    header.append(this.next);
    this.card.replaceChildren(header);

    if (!range) {
      this.card.append(element("p", labels.loading, "muted"));
      this.next.hidden = true;
      return;
    }

    const { zone, days } = range;
    this.date = new Intl.DateTimeFormat(language, {
      timeZone: zone,
      dateStyle: "medium",
    });
    this.time = new Intl.DateTimeFormat(language, {
      timeZone: zone,
      hour: "2-digit",
      minute: "2-digit",
      hourCycle: "h23",
    });
    this.timeWithOffset = new Intl.DateTimeFormat(language, {
      timeZone: zone,
      hour: "2-digit",
      minute: "2-digit",
      hourCycle: "h23",
      timeZoneName: "shortOffset",
    });

    const now = Date.now();
    this.days = days.map((day) =>
      buildDay(day, this.controller.publication(day, now), snapshot),
    );
    this.days.forEach((day, index) => {
      if (!(index === 0 ? config.show_today : config.show_tomorrow)) return;
      this.card.append(this.renderDay(day, index, status));
    });
    this.tick(now);
  }

  renderDay(day, index, status) {
    const { config } = this.controller;
    const { labels } = this;
    const section = element("section");
    const heading = element("div", undefined, "heading");
    const date = element("time", this.date.format(day.start), "muted");
    date.dateTime = day.date;
    heading.append(
      element("h3", index === 0 ? labels.today : labels.tomorrow),
      date,
    );
    section.append(heading);

    if (day.publication === "unpublished") {
      section.append(element("p", labels.unpublished, "muted"));
      if (index === 1) return section;
    } else if (status !== "ready" || day.publication === "unknown") {
      section.append(
        element("p", labels[status === "ready" ? "unknown" : status], "muted"),
      );
    }
    section.append(
      this.renderTimeline(day, index === 0 && config.show_current_time),
    );

    if (config.show_totals && day.totals) {
      const totals = element("dl");
      for (const type of ["on", "off"]) {
        const row = element("div");
        row.append(
          element("dt", labels[`${type}Total`]),
          element("dd", formatDuration(day.totals[type], labels)),
        );
        totals.append(row);
      }
      section.append(totals);
    }

    if (config.show_intervals && day.outages.length) {
      const list = element("ul", undefined, "intervals");
      list.setAttribute("aria-label", labels.intervals);
      for (const outage of day.outages)
        list.append(element("li", this.intervalText(day, outage)));
      section.append(list);
    } else if (config.show_intervals && day.totals) {
      section.append(element("p", labels.noOutages, "muted"));
    }
    return section;
  }

  intervalText(day, segment) {
    const dayDuration = day.end - day.start;
    const formatter =
      dayDuration === 86400000 ? this.time : this.timeWithOffset;
    const start = formatter.format(segment.start);
    const end =
      segment.end === day.end ? "24:00" : formatter.format(segment.end);
    return `${start}–${end} · ${formatDuration(segment.end - segment.start, this.labels)}`;
  }

  renderTimeline(day, current) {
    const content = element("div");
    const track = svg("svg", {
      class: "track",
      viewBox: "0 0 1000 28",
      preserveAspectRatio: "none",
      role: "group",
      "aria-label": `${this.date.format(day.start)} · 00:00–24:00`,
    });
    const detail = element("p", undefined, "detail");
    detail.hidden = true;
    let selected = null;
    function show(text) {
      detail.textContent = text ?? "";
      detail.hidden = !text;
    }
    for (const segment of day.segments) {
      const rect = svg("rect", {
        x: this.position(day, segment.start),
        y: 0,
        height: 28,
        width:
          this.position(day, segment.end) - this.position(day, segment.start),
        class: `segment ${segment.type}`,
        tabindex: 0,
        role: "button",
        "aria-pressed": "false",
      });
      const text = `${this.labels[segment.type]} · ${this.intervalText(day, segment)}`;
      rect.setAttribute("aria-label", text);
      const toggle = () => {
        const wasSelected = selected?.rect === rect;
        selected?.rect.setAttribute("aria-pressed", "false");
        selected = wasSelected ? null : { rect, text };
        rect.setAttribute("aria-pressed", String(!wasSelected));
        show(selected?.text);
      };
      rect.addEventListener("pointerenter", () => show(text));
      rect.addEventListener("pointerleave", () => show(selected?.text));
      rect.addEventListener("focus", () => show(text));
      rect.addEventListener("blur", () => show(selected?.text));
      rect.addEventListener("click", toggle);
      rect.addEventListener("keydown", (event) => {
        if (event.key === " " || event.key === "Enter") {
          event.preventDefault();
          toggle();
        }
        if (event.key === "Escape" && selected) {
          selected.rect.setAttribute("aria-pressed", "false");
          selected = null;
          show();
        }
      });
      track.append(rect);
    }
    const transitions = element("div", undefined, "transitions");
    const laneEnds = [];
    for (const [index, segment] of day.segments.entries()) {
      const previous = day.segments[index - 1];
      if (!previous || (previous.type === "off") === (segment.type === "off")) {
        continue;
      }
      const description =
        segment.type === "off"
          ? this.labels.outageStartsAt
          : segment.type === "on"
            ? this.labels.restoresAt
            : this.labels.outageEndsAt;
      const position = this.position(day, segment.start);
      const available = laneEnds.findIndex((end) => position - end >= 180);
      const lane = available < 0 ? laneEnds.length : available;
      laneEnds[lane] = position;
      const time = this.time.format(segment.start);
      const label = element("span", time, "transition-time");
      label.setAttribute("role", "img");
      label.setAttribute(
        "aria-label",
        `${description} ${this.timeWithOffset.format(segment.start)}`,
      );
      label.title = label.getAttribute("aria-label");
      label.style.setProperty("--position", `${position / 10}%`);
      label.style.gridRow = String(lane + 1);
      transitions.append(label);
      track.append(
        svg("line", {
          x1: position,
          x2: position,
          y1: 0,
          y2: 28,
          class: "transition-marker",
          "aria-hidden": "true",
        }),
      );
    }
    if (current) {
      const marker = svg("g", { "aria-hidden": "true" });
      for (const className of ["marker-halo", "marker"]) {
        marker.append(
          svg("line", { x1: 0, x2: 0, y1: 0, y2: 28, class: className }),
        );
      }
      track.append(marker);
      this.marker = marker;
    }
    const axis = element("div", undefined, "axis");
    axis.append(element("span", "00:00"));
    for (const { label, at } of timeTicks(
      day.date,
      this.controller.range.zone,
    )) {
      if (at <= day.start || at >= day.end) continue;
      const tick = element("span", label, "tick");
      tick.style.left = `${this.position(day, at) / 10}%`;
      axis.append(tick);
    }
    axis.append(element("span", "24:00"));
    if (transitions.childElementCount) content.append(transitions);
    content.append(track, axis, detail);
    return content;
  }

  position(day, instant) {
    return (1000 * (instant - day.start)) / (day.end - day.start);
  }

  tick(now = Date.now()) {
    if (!this.days?.length) return;
    if (now < this.days[0].start || now >= this.days[0].end) {
      this.controller.sync();
      return;
    }
    if (this.marker)
      this.marker.setAttribute(
        "transform",
        `translate(${this.position(this.days[0], now)} 0)`,
      );
    const change = nextChange(this.days, now);
    const remaining =
      this.controller.config.show_countdown && change
        ? ` · ${this.labels.remaining} ${formatDuration(change.at - now, this.labels, true)}`
        : "";
    const text = change
      ? `${this.labels.next}: ${this.date.format(change.at)}, ${this.timeWithOffset.format(change.at)} · ${this.labels[change.type]}${remaining}`
      : this.labels.nextUnknown;
    if (this.next.textContent !== text) this.next.textContent = text;
  }
}

if (!customElements.get("outage-schedule-card")) {
  customElements.define("outage-schedule-card", OutageScheduleCard);
  window.customCards ??= [];
  window.customCards.push({
    type: "outage-schedule-card",
    name: "Outage Schedule Card",
  });
}
