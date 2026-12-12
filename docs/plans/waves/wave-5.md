# Волна 5 — раздел «Дизайнер»

Статус: завершена · начата 2026-12-12

Branching: model=gitflow, base=develop, pr-target=develop, branch=feature/wave-5-designer, sync=merge с develop. Релиз в main не делается.

## Цели
Новый раздел `/ru/design/`, `/en/design/` — логотипы, баннеры, обложки; работы из папки Google Drive (как /photo).

## Контекст и текущее состояние
Astro 7, pnpm, i18n ru/en (`src/pages/[lang]/...`), галерея `src/components/DriveGallery.astro` + `src/lib/drive.ts` + Lightbox, конфиг `src/config/photo.ts`. Открыт PR #27 (about-markdown) правит `[lang]/index.astro` и `src/i18n/*` — конфликт минимизировать.

## Глобальные ограничения (Global Constraints)
- Без новых зависимостей; существующие компоненты/токены (Card/Button/Badge/Shape, .rows, .hero).
- Не дублировать код галереи; не ломать /photo; не трогать «Обо мне»; без прайса, цен, сроков, клиентов.
- Никаких секретов в репозитории.

## Фокус проверки (Review Focus)
Tester: нет — статический сайт; проверка grep по dist.
- Ссылка на design во всех навигациях и карточка на главной; порядок dev, photo, design, manager, blog.
- Без PUBLIC_DRIVE_DESIGN_FOLDER_ID — демо-плейсхолдер; /photo работает как раньше.
- Редирект /design → /ru/design/; sitemap; og/design.png.

## Не входит в скоуп волны
Релиз, версия, прайс, designer-агент.

## Задачи волны
### W5-A — раздел «Дизайнер» ✅
Исполнитель: writer · Зависит от: — · Файлы: src/config/{sections,design}.ts, src/pages/[lang]/{design,index}.astro, src/components/DriveGallery.astro, src/i18n/{ru,en}.ts, astro.config.mjs, scripts/gen-og.mjs, public/og/design.png, deploy.yml, compose.dev.yml, README.md, CHANGELOG.md, tests
DoD: `pnpm check` 0 ошибок, `pnpm test` зелёный, `pnpm build` ок; dist/{ru,en}/design/index.html.

## Порядок выполнения
W5-A → регрессия coordinator → PR в develop.

## Итоги волны
- Коммиты: c846e03 (раздел), коммит «Обо мне» (цитата в конец блока — дополнение пользователя; Markdown не вводится, PR #27 закрывается без слияния).
- Регрессия coordinator: `pnpm check` 0/0/0; `pnpm test` 20/20; `pnpm build` 20 страниц, exit 0.
- dist: ru|en/design/index.html, design/ (редирект), ссылки на /design во всех страницах, карточка на главной; public/og/design.png; в dist/ru/index.html порядок #about: h2, sub, абзацы, figure.quote последним.
- DriveGallery переиспользован (props `fallback`, `shown`), не скопирован. Без PUBLIC_DRIVE_DESIGN_FOLDER_ID — демо-плейсхолдер.
- Не проверено: живая папка Drive (нужна переменная PUBLIC_DRIVE_DESIGN_FOLDER_ID в Actions vars). Релиз/версия не тронуты.
