# Changelog

Формат — [Keep a Changelog](https://keepachangelog.com/ru/1.1.0/), версии — [SemVer](https://semver.org/lang/ru/).

## [Unreleased]

### Added
- Сайт на Astro: хаб `/`, разделы `/dev`, `/photo`, `/photo/poses`, `/rent`, страница 404.
- Content Collections: проекты и кейсы аренды; конфиг категорий поз.
- Галерея `/photo` из Google Drive (`src/lib/drive.ts`) с подгрузкой порциями, альбомами и лайтбоксом; заглушка без ключей.
- Подборка поз из Pexels/Unsplash с fallback на Openverse и атрибуцией.
- OG-картинки и favicon, workflow деплоя на GitHub Pages, `docker-compose.demo.yml`.

## [0.1.0] - стартовая версия
- Версия в `package.json`; первый релиз будет оформлен слиянием в `main`.
