export async function fetchCalendar(hass, calendar, start, end) {
  const query = new URLSearchParams({
    start: new Date(start).toISOString(),
    end: new Date(end).toISOString(),
  });
  return hass.callApi(
    "GET",
    `calendars/${encodeURIComponent(calendar)}?${query}`,
  );
}
