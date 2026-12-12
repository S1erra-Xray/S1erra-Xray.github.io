# Волна 3 — дизайн «Чертёж», аватар GitHub, блог, релиз 0.2.0

Статус: завершена · начата 2026-12-12

Branching: model=gitflow, base=develop, pr-target=develop, branch=feature/wave-3-blueprint-blog, sync=rebase на origin/develop. Release: advisor делает release/0.2.0 → main после merge PR.
Versioning: SemVer, package.json 0.1.0 → 0.2.0, CHANGELOG Keep a Changelog.

## Цели
1. Перенести макет A «Контактный лист + чертёж» (`projects/design-sierra/variants/a-blueprint/`) + аватар GitHub. 2. Раздел «Блог» (Content Collection, RSS, sitemap). 3. Подготовить версию 0.2.0.

## Глобальные ограничения (Global Constraints)
- Только TS/Astro; шрифты Fraunces/Instrument Sans/IBM Plex Mono через @fontsource (400/600/700, latin+cyrillic), без Google Fonts CDN.
- Светлая/тёмная тема через prefers-color-scheme. Контакты только на главной. Оглавление h2/h3 справа на всех страницах контента. Шапка: Sierra + Разработчик|Фотограф|Менеджер недвижимости|Блог. Реальные фото, не picsum.
- Не трогать src/lib/**, .github/workflows/deploy.yml, main. Страницу avatar.html не переносить.

## Фокус проверки (Review Focus)
Tester: нет — статический сайт, проверка grep по dist + Playwright-сверка раскладки.
- Контакты t.me/wa.me/mailto только в dist/index.html.
- Аватар: фоллбек-монограмма при onerror; img с width/height.
- Блог: draft не попадает в список/RSS; сортировка по дате.

## Не входит в скоуп волны
Варианты B–D, каталог аватаров, CMS, комментарии, поиск.

## Задачи волны
### W3-A — дизайн «Чертёж» + аватар + блог + 0.2.0 ✅
Исполнитель: writer · Файлы: src/styles/*, src/layouts/*, src/components/*, src/pages/**, src/config/{site,sections}.ts, src/content.config.ts, src/content/blog/*, README.md, CHANGELOG.md, package.json, tests/blog.test.ts
DoD: `pnpm astro check` 0 ошибок; `pnpm build` ок (/, /dev, /photo, /photo/poses, /rent, /blog, /blog/hello-world, /rss.xml, 404); `pnpm test` зелёный.

## Порядок выполнения
W3-A → регрессия coordinator → Playwright-сверка → push → demo.

## Итоги волны
- Коммиты: 9c76286 (дизайн, Avatar, sitemap), 8a0f190 (страницы), 2c17478 (блог, RSS, тесты), eae0f7d (релиз 0.2.0).
- Регрессия coordinator на финальном коде: `astro check` 0/0/0; `pnpm build` 10 страниц; `pnpm test` 23/23.
- grep dist: «Sierra»/«Блог»/аватар в шапке всех HTML; `<aside>` на всех, кроме 404; t.me/wa.me/mailto только в index.html; rss.xml содержит hello-world; Google Fonts/picsum нет.
- Playwright 1440/390 (/, /photo, /blog/hello-world): без горизонтального переполнения, раскладка по макету; скриншоты в artifacts/w3.
- Отклонения: у Fraunces и Instrument Sans в @fontsource нет кириллицы → кириллица на фоллбеке (Georgia/system-ui); у блога OG = hub.png; /photo/poses собрана без сетевых фото (в sandbox нет доступа к Openverse), на проде данные подтянутся.
- Релиз: версия 0.2.0 и CHANGELOG подготовлены; release/0.2.0 → main и тег — за advisor после merge PR.
