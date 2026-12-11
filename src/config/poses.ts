/**
 * Категории поз для /photo/poses. Чтобы добавить категорию — допишите объект в массив:
 * id (латиница, уникально), label (подпись на сайте), query (поисковый запрос на английском для API стоков).
 */
export interface PoseCategory {
  id: string;
  label: string;
  query: string;
}

export const poseCategories: PoseCategory[] = [
  { id: 'standing', label: 'Стоя', query: 'standing pose portrait' },
  { id: 'sitting', label: 'Сидя', query: 'sitting pose portrait' },
  { id: 'lying', label: 'Лёжа', query: 'lying down pose portrait' },
  { id: 'closeup', label: 'Портрет крупно', query: 'close up portrait face' },
  { id: 'window', label: 'У окна', query: 'portrait by the window light' },
  { id: 'city', label: 'На улице / в городе', query: 'street portrait city pose' },
  { id: 'nature', label: 'В природе', query: 'portrait in nature outdoor pose' },
  { id: 'props', label: 'С реквизитом', query: 'portrait with props pose' },
  { id: 'motion', label: 'В движении', query: 'motion walking dynamic pose portrait' },
  { id: 'studio', label: 'Студия', query: 'studio portrait pose' },
];

/** Сколько фото брать из одного источника на категорию (один запрос на категорию-источник). */
export const POSES_PER_SOURCE = 8;
export const APP_NAME = 's1erra-xray-portfolio';
