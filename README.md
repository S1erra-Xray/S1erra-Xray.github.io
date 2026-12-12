# S1erra-Xray.github.io

Портфолио на Astro (дизайн «Чертёж») на двух языках: `/ru/…` и `/en/…`. Разделы `/<lang>/dev`, `/<lang>/photo`, `/<lang>/manager` (менеджер недвижимости, посуточная аренда), блог `/<lang>/blog`, ленты `/ru/rss.xml`, `/en/rss.xml` (+ `/rss.xml` — русская лента, `/sitemap-index.xml`). Корень `/` — выбор языка: по `localStorage['lang']`, затем по `navigator.language` (`en*` → `/en/`, иначе `/ru/`); без JS — `meta refresh` на `/ru/`. Статический сайт для GitHub Pages: <https://s1erra-xray.github.io>.

Стек: Astro, TypeScript 6 (`astro check` пока не поддерживает TS 7), pnpm, Content Collections. Бэкенда и форм нет.

## Команды

```bash
pnpm install
pnpm dev          # локальный сервер
pnpm build        # сборка в dist/
pnpm check        # astro check (типы)
pnpm test         # vitest: drive.ts, выборка постов блога
node scripts/gen-og.mjs   # перегенерировать public/og/*.png (1200×630)
```

Сборка работает без ключей: галерея `/photo` показывает демо-заглушки. Сборка не требует сетевых ключей.

## Разработка в Docker

Если не хочется ставить Node и pnpm локально, можно запустить dev-сервер в контейнере. Нужен только Docker.

```bash
docker compose -f compose.dev.yml up --build
```

Сайт откроется на <http://localhost:4321>. Папка проекта подключена в контейнер напрямую, поэтому правки в `src/`, `public/` и конфигах сразу видны в браузере (горячая перезагрузка), пересобирать образ не нужно.

- Другой порт: `DEV_PORT=3000 docker compose -f compose.dev.yml up`.
- После изменения `package.json` или `pnpm-lock.yaml`: `docker compose -f compose.dev.yml up --build --renew-anon-volumes`.
- Опрос файлов (`ASTRO_DEV_POLLING`) включён по умолчанию — без него на Windows/WSL2 и macOS контейнер не замечает правки. На Linux можно выключить: `ASTRO_DEV_POLLING=false`.
- Галерея Google Drive: передайте `PUBLIC_DRIVE_FOLDER_ID` и `PUBLIC_DRIVE_API_KEY` через окружение или файл `.env` рядом с `compose.dev.yml`.

Этот образ только для разработки. Сайт публикуется на GitHub Pages через Actions (см. ниже).

## Языки (i18n)

Встроенный i18n Astro: `ru` (по умолчанию) и `en`, оба с префиксом (`/ru/`, `/en/`). Страницы лежат в `src/pages/[lang]/…` — одна разметка на оба языка (`getStaticPaths`). Переключатель «RU | EN» в шапке ведёт на ту же страницу на другом языке (пост — на перевод с тем же slug; нет перевода — на индекс блога).

- Строки интерфейса: `src/i18n/ru.ts` (эталон) и `src/i18n/en.ts` — у `en` обязан быть тот же набор ключей (иначе `pnpm check` падает). В коде: `t(lang)`.
- Контент: локализуемые поля проектов и кейсов — `{ "ru": "…", "en": "…" }` в тех же JSON (обычная строка допустима, если текст одинаков).
- Посты — отдельные файлы на язык: `src/content/blog/ru/<slug>.md` и `src/content/blog/en/<slug>.md`.
- Старые адреса без языка (`/dev`, `/photo`, `/rent`, `/blog`, `/blog/<slug>`, `/blog/tags/<tag>`) отдают редиректы на `/ru/…`; `/rent` → `/ru/manager`.
  Редиректы `/blog/<slug>` и `/blog/tags/<tag>` генерируются из RU-коллекции: при переименовании или удалении поста (или тега) добавьте редирект старого адреса вручную.

## Как добавить проект (`/dev`)

Создайте файл `src/content/projects/<slug>.json`:

```json
{
  "title": "my-project",
  "description": { "ru": "Что делает проект", "en": "What the project does" },
  "stack": ["Python", "FastAPI"],
  "repo": "https://github.com/S1erra-Xray/my-project",
  "demo": "https://example.com/",
  "order": 40
}
```

`title` и `description` можно задать как строку или как `{ ru, en }`. `demo` и `order` необязательны (меньший `order` — выше в списке). Схема — `src/content.config.ts`.

## Как добавить пост в блог (`/blog`)

1. Создайте файл на каждом языке: `src/content/blog/ru/<slug>.md` и `src/content/blog/en/<slug>.md` (`<slug>` станет URL: `/<lang>/blog/<slug>`; одинаковый slug связывает перевод). Если перевода нет, пост виден только на своём языке, а переключатель ведёт на индекс блога. Теги пишите на языке поста:

   ```md
   ---
   title: "Заголовок поста"
   description: "Короткое описание для списка, RSS и соцсетей"
   pubDate: 2026-12-20
   updatedDate: 2026-12-25   # необязательно
   tags: ["код", "заметки"]  # необязательно, по умолчанию []
   draft: false              # true — не попадёт в список, теги, RSS и sitemap
   cover: "https://example.com/cover.jpg"  # необязательно, URL
   ---

   Текст в Markdown. Заголовки `##` и `###` попадают в оглавление справа.
   ```

2. Проверьте локально: `pnpm dev` → `/ru/blog`, `/en/blog`.
3. Закоммитьте и запушьте в `develop` — пост появится на сайте после следующего релиза (`release/*` → `main` → деплой). Ленты: `/ru/rss.xml`, `/en/rss.xml`. Выборка и сортировка — `src/lib/blog.ts`.

## Аватар

`src/components/Avatar.astro` берёт картинку с `https://github.com/<login>.png` (логин — `githubLogin` в `src/config/site.ts`). При ошибке загрузки остаётся монограмма «S».

## Как добавить кейс (`/manager`)

Раздел «Менеджер недвижимости» (посуточная аренда) живёт на `/<lang>/manager` (раньше `/rent`; старый адрес перенаправляет). Тексты страницы — `src/i18n/*.ts` (ключ `manager`). Кейс — файл `src/content/cases/<slug>.json` (см. существующие; `title`, `summary`, `period`, `metrics[].label` — `{ ru, en }`). Пока цифры не реальные, оставляйте `"placeholder": true` — на странице будет бейдж «Пример». Для реальных данных поставьте `false` и заполните `metrics` (`label`, `before`, `after`).

## Фото: папка Google Drive (`/photo`, `/<lang>/photo`)

1. Сделайте папку с фото доступной «Всем, у кого есть ссылка» (просмотр). Подпапки станут альбомами.
2. Возьмите ID папки из URL: `https://drive.google.com/drive/folders/<FOLDER_ID>`.
3. В Google Cloud Console включите **Google Drive API** и создайте API-ключ. Ограничьте его: **Application restrictions → HTTP referrers** (`https://s1erra-xray.github.io/*`, для локальной проверки — `http://localhost:4321/*`) и **API restrictions → только Drive API**. Ключ попадает в браузер — это нормально только при таких ограничениях.
4. В репозитории: Settings → Secrets and variables → Actions → **Variables**: `PUBLIC_DRIVE_FOLDER_ID` и `PUBLIC_DRIVE_API_KEY`. Локально — в `.env` (не коммитить):
   ```
   PUBLIC_DRIVE_FOLDER_ID=...
   PUBLIC_DRIVE_API_KEY=...
   ```

### Дизайн: отдельная папка (`/<lang>/design`)

Раздел «Дизайнер» берёт работы из **отдельной** папки Google Drive: ID — в `PUBLIC_DRIVE_DESIGN_FOLDER_ID` (GitHub Variables и `.env`, рядом с остальными), **тот же** API-ключ `PUBLIC_DRIVE_API_KEY`. Подпапки = категории («Логотипы», «Баннеры», «Обложки»), папка должна быть доступна «Всем, у кого есть ссылка». Параметры — `src/config/design.ts`. Без `PUBLIC_DRIVE_DESIGN_FOLDER_ID` страница показывает демо-заглушки с бейджем.

Вся логика URL Drive — в `src/lib/drive.ts`, параметры (размер порции, альбомы) — в `src/config/photo.ts`. Фото грузятся порциями (кнопка «Показать ещё» + IntersectionObserver), миниатюры `loading=lazy`.

## Контакты

Редактируйте `src/config/contacts.ts` (Telegram, WhatsApp, e-mail; подписи кнопок — в `src/i18n`) и поставьте `isPlaceholder: false` — пометка «заглушки» исчезнет.

## Публикация на GitHub Pages

1. Settings → Pages → **Source: GitHub Actions**.
2. Workflow `.github/workflows/deploy.yml` запускается при push в `main` и вручную.

## Версионирование

SemVer, версия в `package.json`, история — `CHANGELOG.md` (Keep a Changelog). Коммиты — Conventional Commits. Релиз и тег делаются слиянием в `main`.
