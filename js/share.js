/* Share card: an offline QR code for the app's address, the system share
   sheet where there is one, and copy-link everywhere (APP-STANDARDS §3). */

import { toSVG } from './qrcode.js';
import { t } from './i18n.js';
import { el, toast } from './ui.js';

export function renderShare(host, url) {
  const qr = el('div', { class: 'qr', role: 'img', 'aria-label': url }, toSVG(url, { quiet: 4, dark: '#111827', light: '#ffffff' }));
  const copy = el('button', { type: 'button', class: 'button quiet' }, t('copyLink'));
  copy.addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(url); toast(t('copied')); }
    catch { const r = document.createRange(); r.selectNodeContents(urlText); getSelection().removeAllRanges(); getSelection().addRange(r); }
  });
  const native = el('button', { type: 'button', class: 'button' }, t('shareButton'));
  native.addEventListener('click', () => {
    if (navigator.share) navigator.share({ title: t('appName'), text: t('tagline'), url }).catch(() => {});
    else copy.click();
  });
  const urlText = el('p', { class: 'share-url' }, url);
  host.replaceChildren(el('div', { class: 'sharebox' }, qr, el('div', { class: 'sharecol' }, urlText, el('div', { class: 'btnrow' }, native, copy))));
}
