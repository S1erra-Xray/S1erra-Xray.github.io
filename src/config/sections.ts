export type SectionId = 'hub' | 'dev' | 'photo' | 'rent';
export interface NavItem { id: Exclude<SectionId, 'hub'>; href: string; label: string }
export interface SectionDef { id: SectionId; title: string; tagline: string; home: string }

export const SITE_NAME = 'Sierra';

/** Единая навигация шапки (одинаковая на всех страницах). */
export const nav: NavItem[] = [
  { id: 'dev', href: '/dev', label: 'Разработчик' },
  { id: 'photo', href: '/photo', label: 'Фотограф' },
  { id: 'rent', href: '/rent', label: 'Менеджер недвижимости' },
];

export const sections: Record<SectionId, SectionDef> = {
  hub: { id: 'hub', title: SITE_NAME, tagline: 'Разработка, фотография, аренда', home: '/' },
  dev: { id: 'dev', title: 'Разработчик', tagline: 'Разработка интерфейсов и сервисов', home: '/dev' },
  photo: { id: 'photo', title: 'Фотограф', tagline: 'Фотография и референсы поз', home: '/photo' },
  rent: { id: 'rent', title: 'Менеджер недвижимости', tagline: 'Управление посуточной арендой', home: '/rent' },
};
