# Changelog

Формат — [Keep a Changelog](https://keepachangelog.com/ru/1.1.0/), версии — [SemVer](https://semver.org/lang/ru/).

## [Unreleased]

### Added
- Раздел «Дизайнер» (`/ru/design/`, `/en/design/`): логотипы, баннеры, обложки; галерея из отдельной папки Google Drive (`PUBLIC_DRIVE_DESIGN_FOLDER_ID`, подпапки = категории), карточка на главной, пункт навигации, OG-картинка, редирект `/design`.
- Английская версия сайта (`/en/…`), переключатель «RU | EN» в шапке (та же страница на другом языке), корневая страница выбора языка (`localStorage`, `navigator.language`).
- Словари интерфейса `src/i18n/ru.ts` и `en.ts`; локализуемые поля проектов и кейсов (`{ ru, en }`); переводы постов блога по языкам.
- SEO: `hreflang`/`x-default`, `og:locale`, sitemap с обеими версиями, RSS `/ru/rss.xml` и `/en/rss.xml`.
- Docker-окружение для разработки (`Dockerfile.dev`, `compose.dev.yml`): `astro dev` с горячей перезагрузкой, без локальных Node и pnpm.

### Changed
- «Обо мне»: цитата перенесена в конец блока.
- Раздел `/rent` переименован в `/manager` (менеджер недвижимости); старый адрес перенаправляет на `/ru/manager`.
- Все адреса получили префикс языка (`/ru/…`, `/en/…`); старые `/dev`, `/photo`, `/blog`, `/blog/<slug>`, `/blog/tags/<tag>` перенаправляют на русскую версию. `/rss.xml` остаётся русской лентой.
- Посты блога перенесены в `src/content/blog/<lang>/`.
- Favicon: слеш в квадрате цвета акцента (контрастный в светлой и тёмной теме, не сливается с панелью вкладок).

## [0.5.0] - 2026-12-12

### Added
- Раздел «Услуги» на странице разработчика.

### Changed
- Цитата перенесена из подвала в раздел «Обо мне».
- Навигация подвала расположена справа от копирайта.

## [0.4.1] - 2026-12-12

### Changed
- Превью ссылок: единый стиль «Чертёж», заголовок «Sierra», отдельная картинка блога.
- Ник «Sierra» вместо «S1erra Xray» в подписях и метаданных.
- Подписи кадров в «Фотограф» — геометрические фигуры вместо номеров.
- Цитата в подвале каждой страницы.

## [0.4.0] - 2026-12-12

### Changed
- Нумерация заголовков разделов заменена геометрическими фигурами.
- Иконка вкладки — оранжевый слеш.
- Название вкладки — Sierra.

### Removed
- Подборка поз `/photo/poses` и интеграции с фотостоками (Pexels, Unsplash, Openverse); ежедневная пересборка по расписанию.

## [0.3.1] - 2026-12-12

### Changed
- В шапке вместо мини-аватара — акцентный знак «/» перед названием; аватар GitHub грузится только на главной.
- Название вкладки браузера на всех страницах — «/// Sierra» (`og:title`/`twitter:title` не менялись).

### Fixed
- Портрет на главной больше не обрезается: кадр квадратный, изображение показывается целиком.
- Отступы слева и справа от разделителя «|» в навигации одинаковые.

## [0.3.0] - 2026-12-12

### Added
- Переключатель светлой/тёмной темы в шапке (по умолчанию — системная, выбор хранится в `localStorage`, без мигания при загрузке).

### Changed
- Шапка без нумерации разделов, пункты разделены «|».
- Слоганы в шапках разделов Разработчик и Фотограф.

### Fixed
- Лаги при прокрутке: миллиметровка вынесена в композитный слой без `background-attachment: fixed` и полупрозрачного оверлея, `content-visibility` для карточек галереи, плавный скролл только без `prefers-reduced-motion`.

## [0.2.0] - 2026-12-12

### Added
- Единый layout и шапка «Sierra» с навигацией `Разработчик | Фотограф | Менеджер недвижимости | Блог` (волна 2): `BaseLayout`, `SiteHeader`, `SectionHeader`.
- Дизайн «Чертёж»: токены и стили из макета A, светлая/тёмная темы, шрифты Fraunces / Instrument Sans / IBM Plex Mono через `@fontsource` (self-host).
- Аватар из GitHub (`Avatar.astro`, `githubLogin` в `src/config/site.ts`): мини-аватар в шапке и портрет-кадр на главной, фоллбек-монограмма «S».
- Правый sticky-сайдбар оглавления (h2/h3) на всех страницах контента, сворачиваемый на мобильных.
- Блок «Обо мне» с подзаголовком на главной (`src/config/about.ts`).
- Блог: Content Collection `blog`, страницы `/blog`, `/blog/<slug>`, `/blog/tags/<tag>`, пример `hello-world`, RSS (`/rss.xml`) и sitemap (`@astrojs/sitemap`).

### Changed
- Все разделы на едином `BaseLayout` и общих токенах; отдельные темы и layout'ы разделов удалены.
- Карточки, галереи (паспарту с номерами кадров), кнопки и страницы переверстаны под «Чертёж».

### Removed
- Контакты (Telegram, WhatsApp, e-mail) со всех страниц, кроме главной.

## [0.1.0] - 2026-12-12

Первый релиз портфолио на https://s1erra-xray.github.io/.

### Added
- Сайт на Astro: хаб `/`, разделы `/dev`, `/photo`, `/photo/poses`, `/rent`, страница 404.
- Content Collections: проекты и кейсы аренды; конфиг категорий поз.
- Галерея `/photo` из Google Drive (`src/lib/drive.ts`) с подгрузкой порциями, альбомами и лайтбоксом; заглушка без ключей.
- Подборка поз из Pexels/Unsplash с fallback на Openverse и атрибуцией.
- OG-картинки и favicon, workflow деплоя на GitHub Pages, `docker-compose.demo.yml`.

[Unreleased]: https://github.com/S1erra-Xray/S1erra-Xray.github.io/compare/v0.5.0...HEAD
[0.5.0]: https://github.com/S1erra-Xray/S1erra-Xray.github.io/compare/v0.4.1...v0.5.0
[0.4.1]: https://github.com/S1erra-Xray/S1erra-Xray.github.io/compare/v0.4.0...v0.4.1
[0.4.0]: https://github.com/S1erra-Xray/S1erra-Xray.github.io/compare/v0.3.1...v0.4.0
[0.3.1]: https://github.com/S1erra-Xray/S1erra-Xray.github.io/compare/v0.3.0...v0.3.1
[0.3.0]: https://github.com/S1erra-Xray/S1erra-Xray.github.io/compare/v0.2.0...v0.3.0
[0.2.0]: https://github.com/S1erra-Xray/S1erra-Xray.github.io/compare/v0.1.0...v0.2.0
[0.1.0]: https://github.com/S1erra-Xray/S1erra-Xray.github.io/releases/tag/v0.1.0
