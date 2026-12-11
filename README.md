# S1erra-Xray.github.io

Портфолио на Astro: хаб `/` и разделы `/dev`, `/photo` (+ `/photo/poses`), `/rent`. Статический сайт для GitHub Pages: <https://s1erra-xray.github.io>.

Стек: Astro, TypeScript 6 (`astro check` пока не поддерживает TS 7), pnpm, Content Collections. Бэкенда и форм нет.

## Команды

```bash
pnpm install
pnpm dev          # локальный сервер
pnpm build        # сборка в dist/
pnpm check        # astro check (типы)
pnpm test         # vitest: drive.ts и атрибуция поз
node scripts/gen-og.mjs   # перегенерировать public/og/*.png (1200×630)
```

Сборка работает без ключей: галерея `/photo` показывает демо-заглушки, `/photo/poses` берёт фото из Openverse. Сбой сети или лимит API (429) не роняет сборку — категория остаётся пустой.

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

## Позы (`/photo/poses`)

Только официальные API фотостоков, на этапе сборки. Категории и англоязычные запросы — `src/config/poses.ts`.

- `PEXELS_API_KEY` — ключ Pexels API;
- `UNSPLASH_ACCESS_KEY` — Access Key Unsplash (demo-лимит 50 запросов/час: сборка делает не более одного запроса на категорию-источник);
- без ключей (или при ошибке) — Openverse (CC), ключ не нужен.

Задайте их в Settings → Secrets and variables → Actions → **Secrets**. Ключи читаются только в сборке и не попадают в `dist/` (проверка: `grep -rE "PEXELS_API_KEY|UNSPLASH_ACCESS_KEY" dist` — пусто). Фото подключаются ссылками на CDN источников, в репозиторий ничего не скачивается; у каждого фото видна атрибуция (Unsplash — со ссылками `utm_source/utm_medium=referral`). Unsplash `download_location` не вызывается осознанно: фото только показываются по hotlink-ссылкам, не скачиваются.

## Контакты

Редактируйте `src/config/contacts.ts` (Telegram, WhatsApp, e-mail) и поставьте `isPlaceholder: false` — пометка «заглушки» исчезнет.

## Публикация на GitHub Pages

1. Settings → Pages → **Source: GitHub Actions**.
2. Workflow `.github/workflows/deploy.yml` запускается при push в `main`, вручную и раз в сутки (обновление подборки поз).

## Версионирование

SemVer, версия в `package.json`, история — `CHANGELOG.md` (Keep a Changelog). Коммиты — Conventional Commits. Релиз и тег делаются слиянием в `main`.
