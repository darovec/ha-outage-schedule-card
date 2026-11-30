const messages = {
  en: {
    title: "Outage schedule",
    today: "Today",
    tomorrow: "Tomorrow",
    restoresAt: "Power scheduled back at",
    outageStartsAt: "Scheduled outage starts at",
    outageEndsAt: "Scheduled outage ends at",
    grid: "Power grid",
    gridOn: "Available",
    gridOff: "Down",
    gridUnknown: "Unknown",
    next: "Next scheduled change",
    nextUnknown: "No known upcoming change",
    remaining: "In",
    on: "No scheduled outage",
    off: "Scheduled outage",
    unknown: "Unknown schedule",
    onTotal: "With power (scheduled)",
    offTotal: "Without power (scheduled)",
    unpublished: "Schedule not published",
    loading: "Loading schedule…",
    error: "Schedule unavailable",
    incomplete: "Schedule data is incomplete",
    noOutages: "No scheduled outages",
    now: "Current time",
    intervals: "Outage intervals",
    hour: "h",
    minute: "min",
    second: "s",
  },
  uk: {
    title: "Графік відключень",
    today: "Сьогодні",
    tomorrow: "Завтра",
    restoresAt: "Живлення за графіком відновиться о",
    outageStartsAt: "Планове відключення починається о",
    outageEndsAt: "Планове відключення закінчується о",
    grid: "Електромережа",
    gridOn: "Є живлення",
    gridOff: "Немає живлення",
    gridUnknown: "Невідомо",
    next: "Найближча зміна за графіком",
    nextUnknown: "Найближча зміна невідома",
    remaining: "Через",
    on: "Відключення не заплановано",
    off: "Планове відключення",
    unknown: "Графік невідомий",
    onTotal: "Зі світлом за графіком",
    offTotal: "Без світла за графіком",
    unpublished: "Графік ще не опубліковано",
    loading: "Завантаження графіка…",
    error: "Графік недоступний",
    incomplete: "Дані графіка неповні",
    noOutages: "Планових відключень немає",
    now: "Поточний час",
    intervals: "Інтервали відключень",
    hour: "год",
    minute: "хв",
    second: "с",
  },
  ru: {
    title: "График отключений",
    today: "Сегодня",
    tomorrow: "Завтра",
    restoresAt: "Питание по графику вернётся в",
    outageStartsAt: "Плановое отключение начнётся в",
    outageEndsAt: "Плановое отключение закончится в",
    grid: "Электросеть",
    gridOn: "Есть питание",
    gridOff: "Нет питания",
    gridUnknown: "Неизвестно",
    next: "Ближайшее изменение по графику",
    nextUnknown: "Ближайшее изменение неизвестно",
    remaining: "Через",
    on: "Отключение не запланировано",
    off: "Плановое отключение",
    unknown: "График неизвестен",
    onTotal: "Со светом по графику",
    offTotal: "Без света по графику",
    unpublished: "График ещё не опубликован",
    loading: "Загрузка графика…",
    error: "График недоступен",
    incomplete: "Данные графика неполные",
    noOutages: "Плановых отключений нет",
    now: "Текущее время",
    intervals: "Интервалы отключений",
    hour: "ч",
    minute: "мин",
    second: "с",
  },
};

export function localization(config, hass) {
  const requested =
    config.language === "auto" ? hass?.language : config.language;
  const language = requested?.toLowerCase().split(/[-_]/)[0];
  return Object.hasOwn(messages, language)
    ? { language, labels: messages[language] }
    : { language: "en", labels: messages.en };
}

export function formatDuration(ms, labels, countdown = false) {
  const seconds = Math.ceil(ms / 1000);
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const remainder = seconds % 60;
  const parts = [];
  if (hours) parts.push(`${hours} ${labels.hour}`);
  if (minutes) parts.push(`${minutes} ${labels.minute}`);
  if (remainder && (!countdown || hours === 0))
    parts.push(`${remainder} ${labels.second}`);
  return parts.join(" ") || `0 ${labels.minute}`;
}
