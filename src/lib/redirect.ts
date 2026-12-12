/** Статическая страница-редирект (meta refresh + canonical + ссылка) для старых адресов без языка. */
export function redirectPage(to: string): Response {
  const html = `<!doctype html><html lang="ru"><head><meta charset="utf-8"><title>Redirecting…</title><link rel="canonical" href="${to}"><meta name="robots" content="noindex"><meta http-equiv="refresh" content="0;url=${to}"></head><body><a href="${to}">${to}</a></body></html>`;
  return new Response(html, { headers: { 'Content-Type': 'text/html; charset=utf-8' } });
}
