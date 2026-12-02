import { el, s, svg, slider, clamp, svgPoint } from '../ui.js';
const T = (en, zh, ms) => ({ en, zh, ms });

/* USDA texture classes (Soil Survey Manual boundaries). */
export function textureClass(sand, silt, clay) {
  if (silt + 1.5 * clay < 15) return 'sand';
  if (silt + 2 * clay < 30) return 'loamySand';
  if ((clay >= 7 && clay < 20 && sand > 52) || (clay < 7 && silt < 50)) return 'sandyLoam';
  if (clay >= 7 && clay < 27 && silt >= 28 && silt < 50 && sand <= 52) return 'loam';
  if (silt >= 80 && clay < 12) return 'silt';
  if ((silt >= 50 && clay >= 12 && clay < 27) || (silt >= 50 && silt < 80 && clay < 12)) return 'siltLoam';
  if (clay >= 20 && clay < 35 && silt < 28 && sand > 45) return 'sandyClayLoam';
  if (clay >= 27 && clay < 40 && sand > 20 && sand <= 45) return 'clayLoam';
  if (clay >= 27 && clay < 40 && sand <= 20) return 'siltyClayLoam';
  if (clay >= 35 && sand > 45) return 'sandyClay';
  if (clay >= 40 && silt >= 40) return 'siltyClay';
  return 'clay';
}
const NAMES = {
  sand: T('Sand', '砂土', 'Pasir'), loamySand: T('Loamy sand', '壤质砂土', 'Pasir berlom'), sandyLoam: T('Sandy loam', '砂壤土', 'Lom berpasir'),
  loam: T('Loam', '壤土', 'Lom'), siltLoam: T('Silt loam', '粉砂壤土', 'Lom berkelodak'), silt: T('Silt', '粉砂土', 'Kelodak'),
  sandyClayLoam: T('Sandy clay loam', '砂质黏壤土', 'Lom liat berpasir'), clayLoam: T('Clay loam', '黏壤土', 'Lom liat'), siltyClayLoam: T('Silty clay loam', '粉砂质黏壤土', 'Lom liat berkelodak'),
  sandyClay: T('Sandy clay', '砂质黏土', 'Liat berpasir'), siltyClay: T('Silty clay', '粉砂质黏土', 'Liat berkelodak'), clay: T('Clay', '黏土', 'Liat'),
};
const COLORS = { sand: '#f3e2a9', loamySand: '#ecd28c', sandyLoam: '#e2c07a', loam: '#c9a66b', siltLoam: '#d8c3a0', silt: '#e7dcc8', sandyClayLoam: '#c08e5a', clayLoam: '#a97848', siltyClayLoam: '#b89b7a', sandyClay: '#a3683d', siltyClay: '#94785e', clay: '#7f5536' };

export default {
  id: 'soil', ch: 3,
  title: T('Soil texture triangle & pH', '土壤质地三角图与 pH', 'Segi tiga tekstur tanah & pH'),
  kind: T('Drag the dot', '拖动圆点', 'Seret titik'),
  mission: T('Mix a loam, then set the pH where most trees do best.', '调出壤土，再把 pH 调到最适合大多数树木的范围。', 'Campurkan lom, kemudian tetapkan pH yang paling sesuai untuk kebanyakan pokok.'),
  caption: T('Guide text on texture, compaction and pH (pp. 39–41); class boundaries from the USDA Soil Survey Manual.', '原书关于质地、压实与 pH 的说明（第 39–41 页）；类别边界依 USDA《土壤调查手册》。', 'Teks Panduan tentang tekstur, pemadatan dan pH (ms. 39–41); sempadan kelas daripada Manual Tinjauan Tanah USDA.'),
  cite: [39, 40, 41],
  extra: ['usdaTexture'],
  build(ui) {
    const { L } = ui;
    let sand = 70, clay = 10, ph = 7.5;
    const host = svg(360, 236, L(this.title));
    ui.stage.append(host);
    const X0 = 20, YB = 214, W = 230, H = 199;
    const pos = (sa, cl) => { const si = 100 - sa - cl; return [X0 + (si / 100) * W + (cl / 100) * W / 2, YB - (cl / 100) * H]; };
    const base = s('g', {});
    const STEP = 2.5;
    for (let cl = 0; cl < 100; cl += STEP) for (let si = 0; si + cl < 100; si += STEP) {
      // (clay, silt) corners; sand is the remainder
      const tris = [[[cl, si], [cl, si + STEP], [cl + STEP, si]]];
      if (cl + si + 2 * STEP <= 100) tris.push([[cl, si + STEP], [cl + STEP, si + STEP], [cl + STEP, si]]);
      for (const tri of tris) {
        const cc = tri.reduce((a, [c2, s2]) => [a[0] + c2 / 3, a[1] + s2 / 3], [0, 0]);
        const k = textureClass(100 - cc[0] - cc[1], cc[1], cc[0]);
        base.append(s('polygon', { points: tri.map(([c2, s2]) => pos(100 - c2 - s2, c2).join(',')).join(' '), fill: COLORS[k], stroke: COLORS[k], 'stroke-width': 0.5 }));
      }
    }
    host.append(s('rect', { width: 360, height: 236, fill: 'var(--fig-bg)' }), base);
    host.append(s('polygon', { points: [pos(100, 0), pos(0, 0), pos(0, 100)].map(p => p.join(',')).join(' '), fill: 'none', stroke: 'var(--fig-ink)', 'stroke-width': 1.5 }));
    const lbl = (x, y, txt, a = 'middle') => host.append(s('text', { x, y, 'text-anchor': a, 'font-size': 11, 'font-weight': 700 }, txt));
    lbl(X0 - 2, YB + 16, L(T('Sand', '砂', 'Pasir')), 'start'); lbl(X0 + W, YB + 16, L(T('Silt', '粉砂', 'Kelodak')), 'end'); lbl(X0 + W / 2, YB - H - 4, L(T('Clay', '黏土', 'Liat')));
    const dot = s('circle', { r: 8, fill: 'var(--accent)', stroke: '#fff', 'stroke-width': 3, class: 'drag' });
    const ring = s('circle', { r: 14, fill: 'none', stroke: 'var(--accent)', 'stroke-width': 1.5, opacity: 0.6 });
    host.append(ring, dot);
    // pH bar (right)
    const PX = 282, PW = 24, PT = 18, PH = 196;
    const phY = v => PT + ((9 - v) / 5) * PH;
    host.append(s('text', { x: PX + PW / 2, y: PT - 6, 'text-anchor': 'middle', 'font-size': 11, 'font-weight': 700 }, 'pH'));
    const grad = s('linearGradient', { id: 'phg', x1: 0, y1: 1, x2: 0, y2: 0 }, s('stop', { offset: '0', 'stop-color': '#e5533d' }), s('stop', { offset: '0.5', 'stop-color': '#6fcf97' }), s('stop', { offset: '1', 'stop-color': '#3b82c4' }));
    host.append(s('defs', {}, grad), s('rect', { x: PX, y: PT, width: PW, height: PH, rx: 6, fill: 'url(#phg)' }));
    host.append(s('rect', { x: PX - 3, y: phY(6.5), width: PW + 6, height: phY(6) - phY(6.5), fill: 'none', stroke: 'var(--fig-ink)', 'stroke-width': 1.5, 'stroke-dasharray': '3 2' }));
    for (const v of [4, 5, 6, 7, 8, 9]) host.append(s('text', { x: PX + PW + 6, y: phY(v) + 4, 'font-size': 10 }, v));
    const phMark = s('path', { fill: 'var(--fig-ink)' });
    host.append(phMark);

    const sandS = slider({ label: L(T('Sand', '砂', 'Pasir')), min: 0, max: 100, value: sand, fmt: v => `${v}%`, onInput: v => { sand = v; clay = Math.min(clay, 100 - sand); claS.set(clay); update(); } });
    const claS = slider({ label: L(T('Clay', '黏土', 'Liat')), min: 0, max: 100, value: clay, fmt: v => `${v}%`, onInput: v => { clay = v; sand = Math.min(sand, 100 - clay); sandS.set(sand); update(); } });
    const phS = slider({ label: L(T('Soil pH', '土壤 pH', 'pH tanah')), min: 4, max: 9, step: 0.1, value: ph, fmt: v => v.toFixed(1), onInput: v => { ph = v; update(); } });
    ui.controls.append(sandS, claS, phS);

    let dragging = false;
    const move = e => {
      const p = svgPoint(host, e);
      let cl = clamp(Math.round(((YB - p.y) / H) * 100), 0, 100);
      let si = clamp(Math.round(((p.x - X0 - (cl / 100) * W / 2) / W) * 100), 0, 100 - cl);
      sand = 100 - cl - si; clay = cl; sandS.set(sand); claS.set(clay); update();
    };
    host.addEventListener('pointerdown', e => { const p = svgPoint(host, e); if (p.x < X0 + W + 6) { dragging = true; host.setPointerCapture(e.pointerId); move(e); } });
    host.addEventListener('pointermove', e => { if (dragging) move(e); });
    host.addEventListener('pointerup', () => { dragging = false; });
    host.style.touchAction = 'none';

    function bar(label, v, color) {
      return el('div', { class: 'ctl' }, el('label', {}, el('span', {}, label), el('output', {}, v >= 0.66 ? L(T('High', '高', 'Tinggi')) : v >= 0.33 ? L(T('Medium', '中', 'Sederhana')) : L(T('Low', '低', 'Rendah')))), el('div', { class: 'meter' }, el('span', { style: `width:${Math.round(v * 100)}%;background:${color}` })));
    }
    function update() {
      const silt = 100 - sand - clay;
      const [x, y] = pos(sand, clay);
      dot.setAttribute('cx', x); dot.setAttribute('cy', y); ring.setAttribute('cx', x); ring.setAttribute('cy', y);
      const py = phY(ph);
      phMark.setAttribute('d', `M${PX - 2} ${py} l-9 -6 v12 z`);
      const k = textureClass(sand, silt, clay);
      // Illustrative indices from particle mix (sand = macropores, clay = micropores).
      const hold = clamp((clay * 0.9 + silt * 0.6) / 70, 0, 1);
      const drain = clamp((sand * 1.0 + silt * 0.25) / 90, 0, 1);
      const compact = clamp((clay * 1.2 + silt * 0.4) / 70, 0, 1);
      const phMsg = ph <= 5.5 ? T('Strongly acidic: phosphorus may be unavailable; manganese and copper can become toxic.', '强酸性：磷可能无法吸收；锰和铜可能产生毒害。', 'Sangat berasid: fosforus mungkin tidak tersedia; mangan dan kuprum boleh menjadi toksik.')
        : ph < 6 ? T('Slightly too acidic for most trees.', '对大多数树木来说略偏酸。', 'Sedikit terlalu berasid untuk kebanyakan pokok.')
          : ph <= 6.5 ? T('6.0–6.5: favorable for most trees.', '6.0–6.5：适合大多数树木。', '6.0–6.5: sesuai untuk kebanyakan pokok.')
            : ph <= 7 ? T('Near neutral: fine for many trees.', '接近中性：适合许多树木。', 'Hampir neutral: sesuai untuk banyak pokok.')
              : T('Alkaline: iron and manganese get “tied up”, a common cause of chlorosis.', '碱性：铁和锰被「固定」，是叶片黄化的常见原因。', 'Beralkali: besi dan mangan “terikat”, punca biasa klorosis.');
      ui.readout.replaceChildren(
        el('p', {}, el('b', {}, L(NAMES[k])), ` — ${L(T('sand', '砂', 'pasir'))} ${sand}% · ${L(T('silt', '粉砂', 'kelodak'))} ${silt}% · ${L(T('clay', '黏土', 'liat'))} ${clay}%`),
        bar(L(T('Water-holding capacity', '保水力', 'Keupayaan menakung air')), hold, 'var(--water)'),
        bar(L(T('Drainage & aeration', '排水与通气', 'Saliran & pengudaraan')), drain, 'var(--leaf)'),
        bar(L(T('Ease of compaction', '易压实程度', 'Mudah dipadatkan')), compact, 'var(--hot)'),
        el('p', {}, el('b', {}, `pH ${ph.toFixed(1)}: `), L(phMsg)),
        el('p', { class: 'hint' }, L(T('Bars are an illustrative reading of the Guide’s rules: sands = macropores, clays = micropores and easy compaction.', '这些长条是依原书规则的示意：砂土多大孔隙，黏土多微孔隙且易压实。', 'Bar ialah bacaan ilustrasi peraturan Panduan: pasir = makroliang, liat = mikroliang dan mudah padat.'))));
      if (k === 'loam' && ph >= 6 && ph <= 6.5) ui.done();
    }
    update();
    return () => { sand = 70; clay = 10; ph = 7.5; sandS.set(sand); claS.set(clay); phS.set(ph); update(); };
  },
};
