import { afterEach, expect, it, vi } from "vitest";
import { normalizeConfig } from "../src/config.js";
import { ScheduleController } from "../src/schedule-controller.js";

const calendar = "calendar.outages";
const config = normalizeConfig({
  calendar,
  grid_sensor: "binary_sensor.grid",
  publication_today_sensor: "sensor.today",
});
const now = Date.parse("2026-11-30T21:59:59Z");
const hass = {
  config: { time_zone: "Europe/Kyiv" },
  language: "en",
  states: {
    [calendar]: { state: "off" },
    "sensor.today": { state: "published" },
  },
};

afterEach(() => vi.useRealTimers());

it("coalesces changes during a request, ignores unrelated updates and cleans up", async () => {
  vi.useFakeTimers();
  const finish = [];
  const fetchEvents = vi.fn(
    () => new Promise((resolve) => finish.push(resolve)),
  );
  const controller = new ScheduleController(vi.fn(), () => now, fetchEvents);
  controller.setConfig(config);
  controller.setHass(hass);
  controller.connect();
  controller.setHass({
    ...hass,
    states: { ...hass.states, "sensor.unrelated": { state: "on" } },
  });
  expect(controller.pending).toBe(false);
  controller.setHass({
    ...hass,
    states: { ...hass.states, "sensor.today": { state: "unpublished" } },
  });
  controller.setHass({
    ...hass,
    states: { ...hass.states, "sensor.today": { state: "no_outages" } },
  });
  expect(fetchEvents).toHaveBeenCalledTimes(1);
  finish[0]([]);
  await Promise.resolve();
  expect(fetchEvents).toHaveBeenCalledTimes(2);
  controller.disconnect();
  finish[1]([]);
  await Promise.resolve();
  expect(controller.snapshot).toBeNull();
  expect(vi.getTimerCount()).toBe(0);
});

it("refreshes at midnight and reports fetch errors", async () => {
  vi.useFakeTimers({ now });
  const fetchEvents = vi
    .fn()
    .mockResolvedValueOnce([])
    .mockRejectedValueOnce(new Error());
  const controller = new ScheduleController(vi.fn(), Date.now, fetchEvents);
  controller.setConfig(config);
  controller.setHass(hass);
  controller.connect();
  await vi.advanceTimersByTimeAsync(1000);
  expect(fetchEvents).toHaveBeenCalledTimes(2);
  expect(controller.range.days[0].date).toBe("2026-12-01");
  expect(controller.status).toBe("error");
  controller.disconnect();
});
