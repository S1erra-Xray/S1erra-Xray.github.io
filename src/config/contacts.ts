/** Единый конфиг контактов. Значения — ПЛЕЙСХОЛДЕРЫ; заменить перед публикацией. */
export const contacts = {
  telegram: { handle: 'your_username', label: 'Telegram' }, // https://t.me/<handle>
  whatsapp: { phone: '70000000000', label: 'WhatsApp' },    // цифры без +, https://wa.me/<phone>
  email: { address: 'hello@example.com', label: 'E-mail' },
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
