/** Услуги на странице разработчика. Правьте тексты здесь. */
export interface Service { title: string; description: string; stack?: string[] }

export const services: Service[] = [
  { title: 'Telegram-боты и интеграции', description: 'Боты для заявок, уведомлений и автоматизации, связка с вашими сервисами и таблицами.', stack: ['Python', 'aiogram', 'TypeScript'] },
  { title: 'Парсеры и сбор данных', description: 'Сбор данных с сайтов и API, выгрузка в Excel, Google Sheets или базу, работа по расписанию.', stack: ['Python'] },
  { title: 'Десктоп-приложения', description: 'Программы с понятным интерфейсом для Windows: от утилиты до рабочего инструмента.', stack: ['Python', 'PyQt'] },
  { title: 'Веб-интерфейсы и прототипы', description: 'Быстрый прототип или аккуратный интерфейс на современном стеке.', stack: ['TypeScript', 'React', 'Astro'] },
  { title: 'Автоматизация рутины', description: 'Скрипты и интеграции, которые снимают ручную работу: отчёты, рассылки, обработка файлов.', stack: ['Python'] },
];
