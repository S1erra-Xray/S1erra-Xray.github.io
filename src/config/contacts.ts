/** Единый конфиг контактов. Значения — ПЛЕЙСХОЛДЕРЫ; заменить перед публикацией. Подписи кнопок — в src/i18n (contacts.labels). */
export const contacts = {
  telegram: { handle: 'your_username' }, // https://t.me/<handle>
  whatsapp: { phone: '70000000000' },    // цифры без +, https://wa.me/<phone>
  email: { address: 'hello@example.com' },
  isPlaceholder: true,
} as const;

export type ContactKey = 'telegram' | 'whatsapp' | 'email';

export function contactHref(key: ContactKey): string {
  switch (key) {
    case 'telegram': return `https://t.me/${contacts.telegram.handle}`;
    case 'whatsapp': return `https://wa.me/${contacts.whatsapp.phone}`;
    case 'email': return `mailto:${contacts.email.address}`;
  }
}
