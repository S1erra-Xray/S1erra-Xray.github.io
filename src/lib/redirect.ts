import { SITE_URL } from '../config/site';

/** Статическая страница-редирект (meta refresh + абсолютный canonical + ссылка) для старых адресов без языка. */
export function redirectPage(to: string): Response {
  const path = to.endsWith('/') ? to : `${to}/`;
  const abs = `${SITE_URL}${path}`;
  const html = `<!doctype html><html lang="ru"><head><meta charset="utf-8"><title>Redirecting…</title><link rel="canonical" href="${abs}"><meta name="robots" content="noindex"><meta http-equiv="refresh" content="0;url=${path}"></head><body><a href="${path}">${path}</a></body></html>`;
  return new Response(html, { headers: { 'Content-Type': 'text/html; charset=utf-8' } });
}
