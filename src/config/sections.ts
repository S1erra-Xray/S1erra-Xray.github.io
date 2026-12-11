export type SectionId = 'hub' | 'dev' | 'photo' | 'rent';
export interface NavItem { href: string; label: string }
export interface SectionDef { id: SectionId; title: string; tagline: string; home: string; nav: NavItem[] }

/** Меню и подписи на раздел. Якоря (#...) соответствуют секциям из docs/design/concept.md. */
export const sections: Record<SectionId, SectionDef> = {
  hub: {
    id: 'hub', title: 'S1erra Xray', tagline: 'Разработка, фотография, аренда', home: '/',
    nav: [
      { href: '/dev', label: 'Разработчик' },
      { href: '/photo', label: 'Фотограф' },
      { href: '/rent', label: 'Аренда' },
    ],
  },
  dev: {
    id: 'dev', title: 'Dev', tagline: 'Разработка интерфейсов и сервисов', home: '/dev',
    nav: [
      { href: '/dev#projects', label: 'Проекты' },
      { href: '/dev#stack', label: 'Стек' },
      { href: '/dev#about', label: 'Обо мне' },
      { href: '/dev#contacts', label: 'Контакты' },
    ],
  },
  photo: {
    id: 'photo', title: 'Photo', tagline: 'Фотография', home: '/photo',
    nav: [
      { href: '/photo#gallery', label: 'Работы' },
      { href: '/photo/poses', label: 'Позы' },
      { href: '/photo#about', label: 'Обо мне' },
      { href: '/photo#contacts', label: 'Контакты' },
    ],
  },
  rent: {
    id: 'rent', title: 'Rent', tagline: 'Управление посуточной арендой', home: '/rent',
    nav: [
      { href: '/rent#services', label: 'Услуги' },
      { href: '/rent#platforms', label: 'Площадки' },
      { href: '/rent#cases', label: 'Кейсы' },
      { href: '/rent#process', label: 'Как я работаю' },
      { href: '/rent#contacts', label: 'Контакты' },
    ],
  },
};
