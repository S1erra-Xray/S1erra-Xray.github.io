# Дизайн-концепция портфолио (W1-A)

Один сайт — четыре «лица»: хаб `/` и три самостоятельных раздела для разных аудиторий. Разделы не должны выглядеть как один сайт с разными картинками: у каждого свой характер (типографика, палитра, плотность), но общий каркас (токены, компоненты, a11y).

## 0. Общее

**Принципы:** mobile first (проверка 360/390 px, без горизонтального скролла); WCAG AA (текст ≥ 4.5:1, крупный ≥ 3:1); зоны нажатия ≥ 44 px (`--tap`); без JS-зависимостей (меню — CSS, лайтбокс — `<dialog>`); без внешних шрифтов/трекеров; `prefers-reduced-motion` уважается.

**Тема раздела:** `<body data-section="hub|dev|photo|rent">` (ставит `BaseLayout` по пропу `section`). Цвета — семантические переменные `--bg --surface --fg --muted --border --accent --accent-fg --warn-bg --warn-fg`. Светлая/тёмная: авто по `prefers-color-scheme`; принудительно — `<html data-theme="light|dark">` (переключатель — вне скоупа W1; dev по умолчанию тёмный).

**Шрифты (системные стеки, 0 запросов):** sans `system-ui…`, serif `Iowan Old Style/Palatino/Georgia`, mono `ui-monospace/SF Mono/Cascadia/Consolas`. Если позже понадобится self-host — подключать через `@font-face` в `global.css` (woff2 в `public/fonts`), токены `--font-*` менять в одном месте.

**Сетка/ритм:** шаг 4 px (`--space-1…9`), контейнер `--container` 72rem (photo — `--container-wide` 96rem), поля `--gutter` fluid 1–2rem. Типошкала fluid `--text-xs…3xl`.

**Состояния (везде):** `hover` (смена border/opacity), `focus-visible` (3px outline `--accent`, offset 2px), `disabled` (opacity .5, `aria-disabled`), data-состояния классами `.state` (empty, dashed), `.state--error`, `.skeleton` (loading). Skip-link «К содержимому» на всех страницах.

**Честность данных:** любые выдуманные кейсы/цифры/тексты — только с `<Badge kind="placeholder|example">`. Контакты — `src/config/contacts.ts` (флаг `isPlaceholder` показывает пометку).

**OG-мета:** `BaseLayout` принимает `title`, `description`, `ogImage` (по умолчанию `/og/<section>.png`, 1200×630), `ogImageAlt`, `noindex`; генерирует canonical, og:*, twitter:card=summary_large_image, theme-color по разделу. OG-картинки (4 шт.) — задача writer'а (простые SVG→PNG в тон палитры раздела).

## 1. Хаб `/` — «Выбор раздела»

**Роль:** развилка за 3 секунды. **Настроение:** нейтральное, тёплое, редакторское. **Layout:** `HubLayout`.
**Палитра:** фон `#f6f5f2`, текст `#1b1b1f`, акцент `#0f6b5c` (тёмная: `#131415` / `#ececea` / `#4fd1b5`). **Типографика:** заголовки serif 600, текст sans.

Секции:
1. Hero: имя, одна строка «Разработка · Фотография · Аренда» (h1).
2. Три крупные карточки-входа (`Card`, вся карточка кликабельна): Dev / Photo / Rent — заголовок, 1 строка для кого раздел, стрелка. Mobile: стопкой; ≥ 48rem: 3 колонки (`.grid`).
3. Контакты (`ContactButtons`) — компактно.
4. Footer.

OG: общий, «Sierra — разработчик, фотограф, менеджер недвижимости».

## 2. `/dev` — разработчик

**Аудитория:** работодатели/заказчики-технари. **Настроение:** технично, строго, плотно. **Layout:** `DevLayout`.
**Палитра (тёмная по умолчанию):** `#0d1117` фон, `#161b22` surface, `#e6edf3` текст, `#9aa7b4` muted, акцент `#3fb950`. Светлая: `#fff / #f6f8fa / #1f2328`, акцент `#0a7a2f`. **Типографика:** заголовки и бренд — mono (`~/dev`), текст sans, теги — mono. Скругления 4 px, тонкие рамки, без теней/градиентов.

Секции (якоря = меню):
1. `hero` — h1 «Имя — разработчик …» (моно), 1–2 строки специализации, кнопки: «Проекты» (primary), GitHub/Telegram (secondary).
2. `#projects` — сетка `Card`: название, описание, стек-теги (моно), ссылки «Код» / «Демо». Данные из Content Collection `projects`. Пустое состояние: `.state` «Проекты скоро появятся».
3. `#stack` — компактные группы (языки / фреймворки / инструменты) списками-тегами; без «шкал навыков в %».
4. `#about` — 2–3 абзаца, опыт списком (placeholder-бейдж, если текст не реальный).
5. `#contacts` — `ContactButtons`.

Сетка: mobile 1 кол., ≥ 40rem 2, ≥ 64rem 3 (`minmax(18rem,1fr)`). OG: тёмный фон, моно-заголовок.

## 3. `/photo` — фотограф

**Аудитория:** клиенты съёмок, модели. **Настроение:** минимализм, воздух, фото — единственный цвет. **Layout:** `PhotoLayout` (широкий контейнер 96rem).
**Палитра (ахроматическая):** светлая `#fafafa / #111 / #5c5c5c`, акцент `#111`; тёмная `#0a0a0a / #f2f2f2`, акцент `#fff`. **Типографика:** serif, вес 400, бренд — капс с трекингом; интерфейс sans. Скругления 0, никаких рамок у фото, зазор `--gallery-gap` 4–12 px.

Секции:
1. `hero` — одно крупное фото (full-bleed, 70–80vh) + бренд; без декоративных элементов. Если фото нет — `.state`/заглушка.
2. `#gallery` — `GalleryGrid layout="masonry"`: 1 кол. на mobile (крупно), 2 ≥ 40rem, 3 ≥ 64rem, 4 ≥ 100rem. Клик → `Lightbox` (`<dialog>`, ←/→/Esc, подпись, возврат фокуса). Первые 4 `eager`, остальные `lazy`; width/height задавать для отсутствия CLS. Состояния: loading (`.skeleton` с aspect-ratio), empty (демо-заглушки без ключа Drive — `Badge placeholder`), error (`.state--error` + «Повторить»).
3. `#about` — короткий текст + CTA на `/photo/poses`.
4. `#contacts` — `ContactButtons` (secondary).

**`/photo/poses` — агрегатор поз** (тот же `PhotoLayout`):
- Заголовок + пояснение «подборка референсов из Pexels/Unsplash/Openverse».
- Фильтр категорий: горизонтальная полоса чипов (`Button variant="ghost"`/aria-pressed) — «Все, Портрет, Пара, Группа, Сидя, Движение…»; на mobile — скролл по X внутри полосы, не страницы; работает как прогрессивное улучшение (без JS — якоря/секции по категориям).
- Сетка `GalleryGrid layout="uniform"`, у каждого фото — `Attribution compact` (автор, источник, лицензия) под миниатюрой и в подписи лайтбокса. Атрибуция обязательна и всегда видима.
- Блок «Источники и лицензии» внизу. Hotlink с CDN, в репо ничего не скачивается.
- Состояния: empty категории (`.state`), ошибка API на сборке → Openverse fallback → статичное сообщение.

OG: светлый, минимальный, одно фото/монограмма.

## 4. `/rent` — менеджер посуточной аренды

**Аудитория:** собственники жилья. **Настроение:** доверие, деловой стиль, ясность. **Layout:** `RentLayout`.
**Палитра:** светлая `#f7f9fb / #fff / #12263a`, muted `#4f5f75`, акцент глубокий синий `#1d4f91`; тёмная `#0e1722 / #162331 / #e8eef5`, акцент `#7ab2f0`. **Типографика:** sans, заголовки 700, скругления 14 px, мягкие рамки.

Секции:
1. `hero` — h1 «Управляю посуточной арендой: …» + 1 фраза-выгода, кнопки: «Написать в Telegram» (primary), «Услуги» (secondary). Рядом — 3 пункта доверия (без выдуманных цифр).
2. `#services` — сетка `Card` (5–6 услуг: размещение и оформление объявлений, ценообразование, коммуникация с гостями, заселение/уборка, отчётность).
3. `#platforms` — Airbnb / Booking / Суточно: карточки с текстовым названием (без чужих логотипов, только текст/нейтральные иконки), что делаю на площадке.
4. `#cases` — карточки кейсов с метриками. **Все числа — `Badge placeholder`/«Пример»**; формат: «до → после», период, площадка. Вид метрики: крупное число (`--text-2xl`) + подпись.
5. `#process` — «Как я работаю»: нумерованные шаги (5), вертикальный таймлайн на mobile, горизонтальный ≥ 64rem.
6. `#contacts` — `ContactButtons` крупно + строка «Отвечаю в течение … (placeholder)».

OG: синий акцент, светлый фон, заголовок раздела.

## 5. Компоненты (каркасы в `src/components/`)

| Компонент | Назначение / пропсы |
|---|---|
| `SectionHeader` | sticky-шапка раздела; меню из `config/sections.ts`; CSS-бургер на mobile; ссылка «← Все разделы»; `aria-current` |
| `Footer` | ссылки на разделы, ©, `showContacts`, слот |
| `ContactButtons` | Telegram/WhatsApp/e-mail из `config/contacts.ts`; `keys`, `variant`; плейсхолдер-пометка |
| `Button` | `href?`, `variant` primary/secondary/ghost, `external` |
| `Card` | `title, href?, image?, tags?, placeholder?, external?` + слоты default/`footer` |
| `Badge` | `kind` placeholder/example/info |
| `GalleryGrid` | `items[{src,full,alt,width,height,caption}]`, `layout` masonry/uniform, empty-state |
| `Lightbox` | `<dialog>` + ~30 строк скрипта; подхватывает `[data-lightbox-item]` |
| `Attribution` | `author, authorUrl, source, sourceUrl, license, compact` |

Layouts: `BaseLayout` (head/OG, skip-link, Header, Footer; слоты `head`, `footer`) и `HubLayout/DevLayout/PhotoLayout/RentLayout` — тонкие обёртки, ставящие `section`. Страницы сами оборачивают секции в `.container` (hero может быть full-bleed).

## 6. A11y-чек-лист для реализации
- Один `h1` на страницу; иерархия без пропусков; `lang="ru"`.
- Меню — `<nav aria-label>`; активный пункт `aria-current`.
- У всех `<img>` осмысленный `alt` (декор — `alt=""`); у фото из стоков alt = описание из API или «Фото: автор».
- Внешние ссылки: `rel="noopener noreferrer"`, текст ссылки самодостаточен.
- Контраст палитр проверен расчётом на пары `fg/bg`, `accent/bg`, `accent-fg/accent`; `muted` ≥ 4.5:1 на `bg`.
- Лайтбокс: фокус внутрь/обратно, Esc, стрелки, подписи `aria-live`.
- Не передавать смысл только цветом (бейджи имеют текст).
