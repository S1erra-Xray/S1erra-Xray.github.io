# Волна 4 — RU/EN локализация, /rent → /manager

Статус: завершена · начата 2026-12-12

Branching: model=gitflow, base=develop, pr-target=develop, branch=feature/wave-4-i18n, sync=merge с develop. Релиз в main не делается (решает пользователь после превью). Версия package.json не меняется.

## Цели
Весь сайт на двух языках по адресам `/ru/...` и `/en/...`; переключатель в шапке (та же страница на другом языке); посты блога в двух переводах; раздел `/rent` → `/manager`; старые адреса не дают 404.

## Контекст и текущее состояние
Astro 7.4, pnpm, статика на GitHub Pages, trailingSlash 'ignore', format directory. Страницы без языка: index, dev, photo, rent, blog/*, rss.xml, 404. Тексты в src/config/*.ts, компонентах, коллекциях.

## Глобальные ограничения (Global Constraints)
- Только TS/Astro, без новых тяжёлых зависимостей. Дизайн «Чертёж» не менять, кроме переключателя. Тема и меню работают как раньше.
- Встроенный i18n Astro (locales ru/en, defaultLocale ru, prefixDefaultLocale: true), хелперы `astro:i18n`.
- Одна разметка на оба языка: `src/pages/[lang]/...` + getStaticPaths; без дублирования страниц.
- Словари `src/i18n/ru.ts`, `en.ts` (en типом обязан иметь все ключи ru) + `t(lang)`.
- Не коммитить секреты; PUBLIC_DRIVE_* не трогать. OG-скрипт не трогать, если пути не ломаются.
- Плейсхолдеры («заглушки») остаются плейсхолдерами на обоих языках.

## Фокус проверки (Review Focus)
Tester: нет — статический сайт; проверка grep по dist + скриншоты (десктоп/мобайл).
- Старые URL (/dev, /photo, /rent, /blog, /blog/<slug>, /blog/tags/<tag>) → редиректы, не 404; /rent → /ru/manager.
- Переключатель: тот же путь; пост — перевод с тем же slug, нет перевода → индекс блога языка.
- /ru и /ru/ оба открываются; корень `/` — JS-редирект (localStorage 'lang' → navigator.language) + meta refresh fallback.
- В dist/en нет русского интерфейса; в dist нет ссылок на /rent (кроме редиректа).
- hreflang/x-default, og:locale, `<html lang>`, sitemap обе версии, RSS /ru, /en, /rss.xml (ru).
- Кириллические теги блога в URL.

## Не входит в скоуп волны
Релиз в main, смена версии, новые языки, переименование коллекции cases, OG-картинки.

## Задачи волны
### W4-A — i18n-ядро, страницы, переключатель, редиректы, SEO, /manager, переводы, README/CHANGELOG ✅
Исполнитель: writer · Зависит от: — · Файлы: astro.config.mjs, src/i18n/*, src/pages/**, src/layouts/*, src/components/*, src/config/*, src/content/**, src/content.config.ts, src/lib/blog.ts, tests/*, README.md, CHANGELOG.md
Контракт: см. Глобальные ограничения.
DoD: `pnpm check`, `pnpm test`, `pnpm build` без ошибок; dist содержит ru/ en/ index, dev, photo, manager, blog/hello-world, rss.xml (ru, en, корневой), редиректы /rent /dev /blog/hello-world.

### W4-B — favicon в тёмном квадрате ✅
Исполнитель: writer · Файлы: public/favicon.svg (коммит 735c383, слит).

### W4-C — слеш в шапке в тёмном квадрате ✅
Исполнитель: writer · Файлы: src/components/SiteHeader.astro, CHANGELOG.md (d5925dd).

### W4-D — ревью code-reviewer и правки ✅
Вердикт: approve, блокеров нет. Исправлено (2f50521): цели редиректов со слэшем и абсолютный canonical, channel link RSS по языку, x-default/canonical корня, запись localStorage 'lang' на любой языковой странице, заметка в README о редиректах блога. Принято без правок: переименование og/rent.png → manager.png.

## Порядок выполнения
W4-A → code-reviewer → правки → регрессия coordinator → PR → merge в develop → demo-превью.

## Итоги волны
- Коммиты: bed13b0, 35dbb12, 1ad294e, 2cb6d05 (i18n), 735c383 (favicon), d5925dd (слеш), 2f50521 (правки ревью).
- Регрессия coordinator на 2f50521: `pnpm check` 0/0/0; `pnpm test` 18/18; `pnpm build` 18 страниц, exit 0.
- dist: ru|en/{index,dev,photo,manager,blog/hello-world}, ru/rss.xml, en/rss.xml, rss.xml; редиректы /rent→/ru/manager/, /dev, /photo, /blog, /blog/hello-world, /blog/tags/*; /rent встречается только в dist/rent/index.html; кириллицы в dist/en нет (0 файлов).
- Отклонения: /404 — одна страница на оба языка; `astro preview` в sandbox не стартует — /ru и /ru/ проверены через http.server (301 → /ru/, 200); en-цитата в «Обо мне» переведена.
- Не проверено на живом GitHub Pages: редирект /rent. Релиз в main и версия не тронуты.
