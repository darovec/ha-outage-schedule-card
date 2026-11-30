const flags = [
  "show_today",
  "show_tomorrow",
  "show_totals",
  "show_intervals",
  "show_current_time",
  "show_countdown",
  "show_grid_status",
];

export function normalizeConfig(config) {
  if (
    !/^calendar\.[a-z0-9_]+$/.test(config?.calendar) ||
    typeof config.calendar !== "string"
  ) {
    throw new Error("calendar: expected a calendar entity ID");
  }
  const normalized = {
    ...Object.fromEntries(flags.map((flag) => [flag, true])),
    refresh_interval: 300,
    language: "auto",
    grid_on_state: "on",
    ...config,
  };
  for (const flag of flags) {
    if (typeof normalized[flag] !== "boolean")
      throw new Error(`${flag}: expected a boolean`);
  }
  if (normalized.title !== undefined && typeof normalized.title !== "string") {
    throw new Error("title: expected a string");
  }
  for (const [key, pattern] of [
    ["grid_sensor", /^binary_sensor\.[a-z0-9_]+$/],
    ["publication_today_sensor", /^(sensor|binary_sensor)\.[a-z0-9_]+$/],
    ["publication_tomorrow_sensor", /^(sensor|binary_sensor)\.[a-z0-9_]+$/],
  ]) {
    const value = normalized[key];
    if (
      value !== undefined &&
      (typeof value !== "string" || !pattern.test(value))
    ) {
      throw new Error(`${key}: expected an entity ID`);
    }
  }
  if (!["on", "off"].includes(normalized.grid_on_state))
    throw new Error("grid_on_state: expected on or off");
  if (!["auto", "en", "uk", "ru"].includes(normalized.language))
    throw new Error("language: expected auto, en, uk or ru");
  if (
    !Number.isSafeInteger(normalized.refresh_interval) ||
    normalized.refresh_interval < 1 ||
    normalized.refresh_interval > 2147483
  ) {
    throw new Error(
      "refresh_interval: expected a positive number of whole seconds within the browser timer range",
    );
  }
  if (normalized.publication_time_zone !== undefined) {
    if (typeof normalized.publication_time_zone !== "string")
      throw new Error("publication_time_zone: expected a time zone");
    new Intl.DateTimeFormat("en", {
      timeZone: normalized.publication_time_zone,
    });
  }
  const shared = mapping(config.publication_states);
  normalized.todayMapping = mapping(config.publication_today_states, shared);
  normalized.tomorrowMapping = mapping(
    config.publication_tomorrow_states,
    shared,
  );
  return normalized;
}

function mapping(
  input,
  fallback = {
    published: ["published", "no_outages"],
    unpublished: ["unpublished"],
  },
) {
  if (
    input !== undefined &&
    (!input || typeof input !== "object" || Array.isArray(input))
  ) {
    throw new Error("publication states: expected a mapping");
  }
  const result = {};
  for (const key of ["published", "unpublished"]) {
    const values = input?.[key] ?? fallback[key];
    if (
      !Array.isArray(values) ||
      values.some((value) => typeof value !== "string" || !value)
    ) {
      throw new Error(`publication states.${key}: expected a list of states`);
    }
    result[key] = [...values];
  }
  if (result.published.some((state) => result.unpublished.includes(state))) {
    throw new Error("publication states: overlapping mappings");
  }
  return result;
}
