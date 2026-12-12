# Волна 4 — RU/EN локализация, /rent → /manager

Статус: в работе · начата 2026-12-12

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
### W4-A — i18n-ядро, страницы, переключатель, редиректы, SEO, /manager, переводы, README/CHANGELOG ⏳
Исполнитель: writer · Зависит от: — · Файлы: astro.config.mjs, src/i18n/*, src/pages/**, src/layouts/*, src/components/*, src/config/*, src/content/**, src/content.config.ts, src/lib/blog.ts, tests/*, README.md, CHANGELOG.md
Контракт: см. Глобальные ограничения.
DoD: `pnpm check`, `pnpm test`, `pnpm build` без ошибок; dist содержит ru/ en/ index, dev, photo, manager, blog/hello-world, rss.xml (ru, en, корневой), редиректы /rent /dev /blog/hello-world.

### W4-B — ревью code-reviewer ⏳
Зависит от: W4-A.

## Порядок выполнения
W4-A → code-reviewer → правки → регрессия coordinator → PR → merge в develop → demo-превью.

## Итоги волны
(заполняется по завершении)
