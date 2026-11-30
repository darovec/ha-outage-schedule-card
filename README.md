# Home Assistant Outage Schedule Card

Локальна картка Lovelace із прогнозом відключень на сьогодні й завтра.
Картка читає календар через REST API поточного сеансу Home Assistant.
Сенсори публікації визначають, чи можна вважати проміжки між подіями
періодами без планових відключень. Бінарний сенсор електромережі показує
фактичну наявність живлення окремо від прогнозу.

Цільова версія першої збірки — Home Assistant Core 2026.11.3
(Home Assistant OS 18.4, Supervisor 2026.11.0, Frontend 20261028.8).

## Встановлення через Marketplace

У Home Assistant відкрийте **Налаштування → Marketplace → Додати за посиланням**.
Вкажіть `https://github.com/darovec/ha-outage-schedule-card` та виберіть тип
**Панель**. Після встановлення оновіть сторінку та додайте картку за прикладом
YAML нижче.

Marketplace встановлює готовий файл `dist/outage-schedule-card.js` із гілки
`main`. Після змін у вихідному коді додайте до того самого коміту оновлений файл,
зібраний у Docker.

## Ручне встановлення

1. Зберіть `dist/outage-schedule-card.js` за допомогою команд нижче або
   завантажте файл з артефакту після виконання CI.
2. Скопіюйте файл до `/config/www/outage-schedule-card.js` у Home Assistant.
   Якщо каталог `www` щойно створено, перезапустіть Home Assistant.
3. У налаштуваннях ресурсів панелі додайте `/local/outage-schedule-card.js`
   як модуль JavaScript. Якщо пункт «Ресурси» приховано, увімкніть розширений
   режим у профілі. Якщо налаштовуєте ресурси через YAML, додайте модуль до
   `lovelace.resources` з параметром `type: module`.
4. Додайте картку, вручну відредагувавши YAML у поданні Masonry або Sections.

```yaml
type: custom:outage-schedule-card
title: Графік відключень
calendar: calendar.common_yasno_outage_schedule
grid_sensor: binary_sensor.prikhozhaia_deye_grid
grid_on_state: "on"
publication_today_sensor: sensor.example_today
publication_tomorrow_sensor: sensor.example_tomorrow
publication_time_zone: Europe/Kyiv
show_today: true
show_tomorrow: true
show_totals: true
show_intervals: true
show_current_time: true
show_countdown: true
show_grid_status: true
refresh_interval: 300
language: auto
```

Єдиний обов’язковий параметр — `calendar`. Підставте фактичні ідентифікатори
сенсорів публікації з розділу «Інструменти розробника → Стани». Ідентифікатори
залежать від назви екземпляра інтеграції та налаштувань реєстру сутностей.
Установіть `grid_on_state: "off"`, якщо вимкнений стан бінарного сенсора
означає наявність живлення в мережі. Усі параметри `show_*` за замовчуванням
увімкнено. Параметр `show_countdown` керує відліком, а час найближчої
відомої зміни залишається в заголовку. Для `language` доступні
`auto`, `en`, `uk` і `ru`.

За замовчуванням `published` і `no_outages` підтверджують публікацію.
Стан `unpublished` означає, що графік іще не опубліковано. Ці значення
відповідають станам інтеграції `ha-dtek-schedule`. Для іншої інтеграції
задайте її значення станів. За потреби змініть зіставлення для одного дня
через `publication_today_states` або `publication_tomorrow_states`.

```yaml
publication_states:
  published: ["ready", "all_clear"]
  unpublished: ["pending"]
```

Межі доби визначаються за часовим поясом Home Assistant. Сенсори
`ha-dtek-schedule` визначають дні за київським часом, тому в прикладі
вказано `publication_time_zone: Europe/Kyiv`. Якщо доба за часовим поясом
сенсора не охоплює весь показаний день, проміжки залишаються сірими.
Якщо сенсори використовують часовий пояс Home Assistant, цей параметр
можна пропустити.

Червоний сегмент відповідає події календаря. Використовуйте окремий календар,
у якому всі події позначають періоди відключень. Календар `ha-dtek-schedule`
надає дані про планові й можливі відключення. Обидва види позначаються
червоним і враховуються в підсумках. Зелений сегмент відображається,
якщо публікацію підтверджено й дані коректні, сірий — якщо графік невідомий.
Якщо публікацію підтверджено й календар успішно повернув порожній список
подій, картка показує день без планових відключень. Стани `emergency`,
`unknown` і `unavailable` за замовчуванням не підтверджують публікацію.

## Розробка в Docker

Потрібні Docker і Docker Compose. Залежності Node.js і кеш npm зберігаються
в іменованих томах Docker. Вихідний код і зібраний файл доступні з робочого
каталогу.

```sh
docker compose run --rm dev npm ci
docker compose run --rm dev npm test
docker compose run --rm dev npm run lint
docker compose run --rm dev npm run format:check
docker compose run --rm dev npm run build
```

CI виконує ті самі перевірки в Docker і зберігає зібраний файл JavaScript.
Для майбутнього випуску в HACS додайте `outage-schedule-card.js` до
GitHub Release із тегом версії. Маніфест `hacs.json` містить назву цього файлу.

## Ліцензія

Проєкт поширюється за [ліцензією MIT](LICENSE).
