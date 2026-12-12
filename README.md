# S1erra-Xray.github.io

Портфолио на Astro (дизайн «Чертёж»): хаб `/`, разделы `/dev`, `/photo`, `/rent` и блог `/blog` (+ `/rss.xml`, `/sitemap-index.xml`). Статический сайт для GitHub Pages: <https://s1erra-xray.github.io>.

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

## Как добавить проект (`/dev`)

Создайте файл `src/content/projects/<slug>.json`:

```json
{
  "title": "my-project",
  "description": "Что делает проект",
  "stack": ["Python", "FastAPI"],
  "repo": "https://github.com/S1erra-Xray/my-project",
  "demo": "https://example.com/",
  "order": 40
}
```

`demo` и `order` необязательны (меньший `order` — выше в списке). Схема — `src/content.config.ts`.

## Как добавить пост в блог (`/blog`)

1. Создайте файл `src/content/blog/<slug>.md` (`<slug>` станет URL: `/blog/<slug>`):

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

2. Проверьте локально: `pnpm dev` → `/blog`.
3. Закоммитьте и запушьте в `develop` — пост появится на сайте после следующего релиза (`release/*` → `main` → деплой). Лента: `/rss.xml`. Выборка и сортировка — `src/lib/blog.ts`.

## Аватар

`src/components/Avatar.astro` берёт картинку с `https://github.com/<login>.png` (логин — `githubLogin` в `src/config/site.ts`). При ошибке загрузки остаётся монограмма «S».

## Как добавить кейс (`/rent`)

Файл `src/content/cases/<slug>.json` (см. существующие). Пока цифры не реальные, оставляйте `"placeholder": true` — на странице будет бейдж «Пример». Для реальных данных поставьте `false` и заполните `metrics` (`label`, `before`, `after`).

## Фото: папка Google Drive (`/photo`)

1. Сделайте папку с фото доступной «Всем, у кого есть ссылка» (просмотр). Подпапки станут альбомами.
2. Возьмите ID папки из URL: `https://drive.google.com/drive/folders/<FOLDER_ID>`.
3. В Google Cloud Console включите **Google Drive API** и создайте API-ключ. Ограничьте его: **Application restrictions → HTTP referrers** (`https://s1erra-xray.github.io/*`, для локальной проверки — `http://localhost:4321/*`) и **API restrictions → только Drive API**. Ключ попадает в браузер — это нормально только при таких ограничениях.
4. В репозитории: Settings → Secrets and variables → Actions → **Variables**: `PUBLIC_DRIVE_FOLDER_ID` и `PUBLIC_DRIVE_API_KEY`. Локально — в `.env` (не коммитить):
   ```
   PUBLIC_DRIVE_FOLDER_ID=...
   PUBLIC_DRIVE_API_KEY=...
   ```

Вся логика URL Drive — в `src/lib/drive.ts`, параметры (размер порции, альбомы) — в `src/config/photo.ts`. Фото грузятся порциями (кнопка «Показать ещё» + IntersectionObserver), миниатюры `loading=lazy`.

## Контакты

Редактируйте `src/config/contacts.ts` (Telegram, WhatsApp, e-mail) и поставьте `isPlaceholder: false` — пометка «заглушки» исчезнет.

## Публикация на GitHub Pages

1. Settings → Pages → **Source: GitHub Actions**.
2. Workflow `.github/workflows/deploy.yml` запускается при push в `main` и вручную.

## Версионирование

SemVer, версия в `package.json`, история — `CHANGELOG.md` (Keep a Changelog). Коммиты — Conventional Commits. Релиз и тег делаются слиянием в `main`.
