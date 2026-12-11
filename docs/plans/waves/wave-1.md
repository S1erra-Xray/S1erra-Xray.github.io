# Волна 1 — Портфолио-сайт (dev / photo / rent)

Статус: завершена · начата 2026-12-11

Branching: model=gitflow, base=develop, pr-target=develop, wave-branch=feature/wave-1-portfolio, sync=merge from develop, merge=PR в develop
Versioning: SemVer, старт 0.1.0, CHANGELOG.md (Keep a Changelog), релиз в main НЕ делается в этой волне

## Цели
Статический сайт https://s1erra-xray.github.io/ на Astro: хаб `/` и разделы `/dev`, `/photo` (+`/photo/poses`), `/rent` — у каждого своё меню, стиль и OG-мета. Превью через docker-compose.demo.yml.

## Контекст и текущее состояние
Репозиторий создан (main: README, develop от main). Кода нет.

## Глобальные ограничения (Global Constraints)
- Astro (latest stable), TypeScript, pnpm; контент — Content Collections в `src/content/`. Без бэкенда/форм/Next.js.
- site `https://s1erra-xray.github.io`, base `/`.
- Фото: прямые ссылки Google Диска (Drive API v3 files.list в браузере, публичный ключ с referrer-ограничением); URL-логика изолирована в одном модуле; без FOLDER_ID/ключа — заглушка с демо-картинками, сборка не падает.
- Позы: ТОЛЬКО Pexels/Unsplash API на build-time (секреты `PEXELS_API_KEY`, `UNSPLASH_ACCESS_KEY` в GitHub Secrets, не в клиентском бандле); fallback Openverse (без ключа). Не Google Картинки/Pinterest, без скрапинга, без скачивания фото в репо; hotlink с CDN; обязательная атрибуция. Ограниченное число запросов на сборку.
- Контакты — Telegram/WhatsApp/e-mail из одного конфига (плейсхолдеры), без форм.
- Тексты на русском, mobile first. Никаких выдуманных цифр/отзывов: только помеченные плейсхолдеры.
- Релиз в main не делать.

## Фокус проверки (Review Focus)
Tester: нет — статический сайт, достаточно сборки, `astro check` и ревью
1. Секреты стоков не попадают в `dist/` (grep) — W1-B.
2. Сборка без ключей: Openverse fallback, Drive-заглушка — W1-B.
3. Сбой сети/API при сборке не роняет build — W1-B.
4. Workflow deploy.yml: триггеры push main/dispatch/schedule, permissions, secrets — W1-B.
5. Атрибуция и ссылки на источники в /photo/poses — W1-B.

## Не входит в скоуп волны
Релиз в main, CMS, бэкенд, формы, Google Картинки/Pinterest.

## Задачи волны
### W1-A — Дизайн-основа (токены, компоненты, концепция) ✅
Исполнитель: designer · Зависит от: — · Файлы: `docs/design/`, `src/styles/`, `src/components/` (основа) · Контракт: концепция главной и 3 разделов, токены, базовые компоненты в репо · DoD: коммит в ветку волны.
### W1-B — Реализация сайта, workflow, README, CHANGELOG, demo compose ✅
Исполнитель: writer · Зависит от: W1-A · Файлы: весь проект · DoD: `pnpm build` и `pnpm astro check` без ключей; страницы /, /dev, /photo, /photo/poses, /rent, 404; в dist нет секретов; deploy.yml; CHANGELOG Unreleased; README.
### W1-C — Ревью ✅
Исполнитель: code-reviewer · Зависит от: W1-B.
### W1-D — Превью и PR ✅
Исполнитель: coordinator · Зависит от: W1-C.

## Порядок выполнения
W1-A → W1-B → W1-C → (правки) → W1-D (регрессия, demo, push, PR в develop).

## Итоги волны
Ветка `feature/wave-1-portfolio`, PR в `develop` (релиз в main не делался).
Регрессия на коммите 7d58d2c (без ключей): `pnpm astro check` — 0/0/0; `pnpm build` — 6 страниц; `vitest run` — 16/16; `grep PEXELS_API_KEY|UNSPLASH_ACCESS_KEY dist` — пусто.
Ревью W1-C: 0 блокеров; major (версии actions) и minor (safeHttpUrl, лицензии Openverse, inline-стиль) исправлены в 7d58d2c.
Не проверено (нет сети в sandbox): реальные данные стоков и Drive-галерея с ключом; деплой в Pages.
Ручные шаги: включить Pages (Source: GitHub Actions), Secrets `PEXELS_API_KEY`/`UNSPLASH_ACCESS_KEY`, Variables `PUBLIC_DRIVE_FOLDER_ID`/`PUBLIC_DRIVE_API_KEY`, реальные контакты; deploy сработает после релиза в main.
