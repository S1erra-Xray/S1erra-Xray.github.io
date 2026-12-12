/** Единый конфиг контактов. Подписи кнопок — в src/i18n (contacts.labels). */
export const contacts = {
  telegram: { handle: 'sierra_xray' }, // https://t.me/<handle>
  email: { address: 'hello@example.com' },
} as const;

export type ContactKey = 'telegram' | 'email';

export function contactHref(key: ContactKey): string {
  switch (key) {
    case 'telegram': return `https://t.me/${contacts.telegram.handle}`;
    case 'email': return `mailto:${contacts.email.address}`;
  }
}
