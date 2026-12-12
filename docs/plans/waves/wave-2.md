# Волна 2 — единый стиль, общая шапка, правый сайдбар, «Обо мне»

Статус: завершена · начата 2026-12-12

Branching: model=gitflow, base=develop, pr-target=develop, branch=feature/wave-2-unified-layout, sync=merge develop. В main не мержить, релиз не делать.

## Цели
Все разделы (/, /dev, /photo, /photo/poses, /rent, 404) в одном стиле (BaseLayout, общие токены), общая шапка «Sierra» + `Разработчик | Фотограф | Менеджер недвижимости`, правый sticky-сайдбар оглавления (h2/h3, IntersectionObserver), контакты только на главной, блок «Обо мне» (плейсхолдер в одном месте) на главной.

## Глобальные ограничения (Global Constraints)
- Astro + существующие токены, без новых UI-библиотек. Стек: TS/Astro.
- Не трогать src/lib/** (Drive, позы), тексты проектов/кейсов, workflow деплоя.
- Провал: разные темы у разделов; контакты вне главной; шапка различается; оглавление слева/поверх контента на десктопе.

## Фокус проверки (Review Focus)
Tester: нет — статический сайт, проверка grep по dist + живой запрос превью.
- grep dist: ссылки tg/wa/mailto только в dist/index.html (W2-A).
- Оглавление только из статических h2/h3 на /photo и /photo/poses (W2-A).

## Не входит в скоуп волны
Релиз, merge в main, правка текстов кейсов, логика Drive/поз.

## Задачи волны
### W2-A — единый layout, шапка, сайдбар, About ✅
Исполнитель: writer · Зависит от: — · Файлы: src/layouts/*, src/components/{SiteHeader,TocSidebar,Footer,SectionHeader,ContactButtons}.astro, src/config/{sections,about}.ts, src/pages/**, src/styles/*, CHANGELOG.md
DoD: `pnpm install && pnpm astro check` 0 ошибок; `pnpm build` ок; `pnpm test` зелёный; см. требования в брифе.

## Порядок выполнения
W2-A → регрессия coordinator → PR → demo.

## Итоги волны
- W2-A ✅ коммит `ee71595`. Проверки на финальном коммите: `astro check` 0 errors, `build` 6 страниц, `test` 16/16.
- Открыто: якорные пункты меню разделов убраны; TOC скрыт <64rem; OG-картинки по разделам не менялись; Openverse недоступен из sandbox.
