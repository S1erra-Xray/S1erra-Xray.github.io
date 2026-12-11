# Changelog

Формат — [Keep a Changelog](https://keepachangelog.com/ru/1.1.0/), версии — [SemVer](https://semver.org/lang/ru/).

## [Unreleased]

### Added
- Общая шапка «Sierra» с навигацией `Разработчик | Фотограф | Менеджер недвижимости` (`SiteHeader`), `SectionHeader` для заголовков секций.
- Правый sticky-сайдбар оглавления `TocSidebar` (статические h2/h3, подсветка через IntersectionObserver) на `/photo` и `/photo/poses`.
- Блок «Обо мне» на главной; текст-плейсхолдер в `src/config/about.ts`.

### Changed
- Все разделы на едином `BaseLayout` и общих токенах; отдельные темы и layout'ы разделов удалены.
- Контакты (Telegram, WhatsApp, e-mail) показываются только на главной.

## [0.1.0] - 2026-12-12

Первый релиз портфолио на https://s1erra-xray.github.io/.

### Added
- Сайт на Astro: хаб `/`, разделы `/dev`, `/photo`, `/photo/poses`, `/rent`, страница 404.
- Content Collections: проекты и кейсы аренды; конфиг категорий поз.
- Галерея `/photo` из Google Drive (`src/lib/drive.ts`) с подгрузкой порциями, альбомами и лайтбоксом; заглушка без ключей.
- Подборка поз из Pexels/Unsplash с fallback на Openverse и атрибуцией.
- OG-картинки и favicon, workflow деплоя на GitHub Pages, `docker-compose.demo.yml`.

[Unreleased]: https://github.com/S1erra-Xray/S1erra-Xray.github.io/compare/v0.1.0...develop
[0.1.0]: https://github.com/S1erra-Xray/S1erra-Xray.github.io/releases/tag/v0.1.0
