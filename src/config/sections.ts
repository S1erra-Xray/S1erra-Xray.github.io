export type SectionId = 'hub' | 'dev' | 'photo' | 'rent' | 'blog';
export interface NavItem { id: Exclude<SectionId, 'hub'>; href: string; label: string }
export interface SectionDef { id: SectionId; title: string; tagline: string; home: string; slogan?: string; lead?: string }

export const SITE_NAME = 'Sierra';

/** Единая навигация шапки (одинаковая на всех страницах). */
export const nav: NavItem[] = [
  { id: 'dev', href: '/dev', label: 'Разработчик' },
  { id: 'photo', href: '/photo', label: 'Фотограф' },
  { id: 'rent', href: '/rent', label: 'Менеджер недвижимости' },
  { id: 'blog', href: '/blog', label: 'Блог' },
];

export const sections: Record<SectionId, SectionDef> = {
  hub: { id: 'hub', title: SITE_NAME, tagline: 'Разработка, фотография, аренда', home: '/' },
  dev: { id: 'dev', title: 'Разработчик', tagline: 'Разработка интерфейсов и сервисов', home: '/dev', slogan: 'Код, который делает рутину за вас', lead: 'Python и TypeScript: десктопные приложения, парсеры, Telegram-боты и интеграции.' },
  photo: { id: 'photo', title: 'Фотограф', tagline: 'Фотография и референсы поз', home: '/photo', slogan: 'Снимаю людей такими, какие они есть', lead: 'Портреты и репортаж. Съёмки по договорённости.' },
  rent: { id: 'rent', title: 'Менеджер недвижимости', tagline: 'Управление посуточной арендой', home: '/rent' },
  blog: { id: 'blog', title: 'Блог', tagline: 'Заметки о коде, кадре и аренде', home: '/blog' },
};
