/* Renders icons, splash screens and the share thumbnail from tools/icon.svg
   with the pre-installed Chromium. Run: node tools/make-icons.cjs */
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..');
const svg = fs.readFileSync(path.join(__dirname, 'icon.svg'), 'utf8');
const dataUrl = 'data:image/svg+xml;base64,' + Buffer.from(svg).toString('base64');
const SPLASH = [[1290, 2796], [1179, 2556], [1284, 2778], [1170, 2532], [1125, 2436], [1242, 2688], [828, 1792], [750, 1334], [1536, 2048], [1668, 2388], [2048, 2732]];
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage();
  async function shot(html, w, h, out) {
    await p.setViewportSize({ width: w, height: h });
    await p.setContent(`<html><body style="margin:0">${html}</body></html>`);
    await p.waitForTimeout(60);
    await p.screenshot({ path: path.join(root, out), omitBackground: false });
  }
  const img = (size, pad = 0, bg = 'transparent', radius = 0) => `<div style="width:${size}px;height:${size}px;display:grid;place-items:center;background:${bg};border-radius:${radius}px"><img src="${dataUrl}" style="width:${size - 2 * pad}px;height:${size - 2 * pad}px"></div>`;
  for (const n of [192, 512]) await shot(img(n), n, n, `icons/icon-${n}.png`);
  // Maskable: full-bleed green with the artwork inside the 80% safe zone.
  for (const n of [192, 512]) await shot(img(n, n * 0.1, 'linear-gradient(135deg,#3a9a62,#1d5a37)'), n, n, `icons/icon-maskable-${n}.png`);
  await shot(img(180, 0, '#2a7a4c'), 180, 180, 'icons/apple-touch-icon-180.png');
  await shot(img(32), 32, 32, 'icons/favicon-32.png');
  await shot(img(16), 16, 16, 'icons/favicon-16.png');
  // Splash screens: light and dark.
  for (const [w, h] of SPLASH) for (const mode of ['light', 'dark']) {
    const bg = mode === 'light' ? '#f8fafd' : '#0e141e', ink = mode === 'light' ? '#111827' : '#e6ebf2', sub = mode === 'light' ? '#2f7d4f' : '#6fcf97';
    const s = Math.round(Math.min(w, h) * 0.28);
    await shot(`<div style="width:${w}px;height:${h}px;background:${bg};display:flex;flex-direction:column;align-items:center;justify-content:center;gap:${Math.round(s * 0.18)}px;font-family:system-ui,-apple-system,Segoe UI,Roboto,sans-serif">
      <img src="${dataUrl}" style="width:${s}px;height:${s}px;filter:drop-shadow(0 ${s * 0.05}px ${s * 0.12}px rgba(0,0,0,.25))">
      <div style="font-size:${Math.round(s * 0.2)}px;font-weight:800;color:${ink};letter-spacing:-.01em">Arborist Study Guide</div>
      <div style="font-size:${Math.round(s * 0.11)}px;font-weight:600;color:${sub}">树艺师学习指南 · Panduan Arboris</div></div>`, w, h, `icons/splash/${w}x${h}-${mode}.png`);
  }
  // Share thumbnail (Open Graph), 1200×630.
  await shot(`<div style="width:1200px;height:630px;box-sizing:border-box;padding:70px 80px;display:flex;gap:60px;align-items:center;font-family:system-ui,-apple-system,Segoe UI,Roboto,sans-serif;background:radial-gradient(120% 140% at 100% 0%,#d7efe0 0%,#f8fafd 55%)">
    <img src="${dataUrl}" style="width:330px;height:330px;filter:drop-shadow(0 20px 40px rgba(29,90,55,.35))">
    <div style="display:grid;gap:18px">
      <div style="font-size:24px;font-weight:800;letter-spacing:.12em;color:#2f7d4f">ISA CERTIFIED ARBORIST · STUDY COMPANION</div>
      <div style="font-size:72px;font-weight:850;line-height:1.02;color:#111827;letter-spacing:-.02em">Arborist Study Guide</div>
      <div style="font-size:36px;font-weight:700;color:#374151">树艺师学习指南 · Panduan Arboris</div>
      <div style="font-size:26px;color:#4b5563;line-height:1.4">16 chapters · 17 interactive labs · quizzes &amp; flashcards<br>Every fact cited to the page · Works offline</div>
    </div></div>`, 1200, 630, 'icons/og-image.png');
  await b.close();
})();
