import { el, s, svg, seg, slider } from '../ui.js';
const T = (en, zh, ms) => ({ en, zh, ms });

export default {
  id: 'fert', ch: 5,
  title: T('Fertilizer prescription planner', '处方施肥规划', 'Perancang preskripsi baja'),
  kind: T('Calculator', '计算器', 'Kalkulator'),
  mission: T('Feed a tree with 2,000 ft² of root area using slow-release fertilizer by drill holes — staying inside every Guide limit.', '用缓释肥以钻孔法为根区 2,000 平方英尺的树施肥，且符合原书所有限制。', 'Baja pokok dengan kawasan akar 2,000 kp² menggunakan baja pelepasan perlahan melalui lubang gerudi — dalam semua had Panduan.'),
  caption: T('Guide rates for slow- and quick-release N and drill-hole specifications.', '原书缓释与速效氮用量及钻孔规格。', 'Kadar N pelepasan perlahan dan cepat serta spesifikasi lubang gerudi Panduan.'),
  cite: [70, 71, 72, 73],
  build(ui) {
    const { L } = ui;
    let kind = 'quick', N = 20, rate = 5, spacing = 48, depth = 10, area = 2000;
    const host = svg(360, 220, L(this.title));
    ui.stage.append(host);
    function draw() {
      host.replaceChildren(s('rect', { width: 360, height: 220, fill: 'var(--fig-bg)' }));
      // plan view of root area: a square representing `area` ft²
      const side = 190, ox = 12, oy = 14;
      host.append(s('rect', { x: ox, y: oy, width: side, height: side, rx: 10, fill: 'var(--soil-2)', opacity: 0.45 }));
      const ft = Math.sqrt(area), px = side / ft; // pixels per foot
      const step = (spacing / 12) * px;
      const tx = ox + side / 2, ty = oy + side / 2, keep = 3 * px; // keep holes ~3 ft from trunk
      let holes = 0;
      for (let x = ox + step / 2; x < ox + side; x += step) for (let y = oy + step / 2; y < oy + side; y += step) {
        if ((x - tx) ** 2 + (y - ty) ** 2 < keep * keep) continue;
        holes++;
        host.append(s('circle', { cx: x, cy: y, r: Math.max(1.4, Math.min(3, step / 5)), fill: 'var(--fig-ink)', opacity: 0.75 }));
      }
      host.append(s('circle', { cx: tx, cy: ty, r: keep, fill: 'none', stroke: 'var(--bad)', 'stroke-dasharray': '4 3' }));
      host.append(s('circle', { cx: tx, cy: ty, r: 7, fill: 'var(--bark)' }));
      host.append(s('text', { x: ox + side / 2, y: oy + side + 14, 'text-anchor': 'middle', 'font-size': 10.5 }, `${area.toLocaleString()} ft² · ${holes} ${L(T('holes', '个孔', 'lubang'))}`));
      // hole cross-section
      const hx = 250, gy = 40, hw = 22, hd = depth * 12; // 12 px per inch
      host.append(s('rect', { x: 215, y: gy, width: 135, height: 150, fill: 'var(--soil)', opacity: 0.85 }));
      host.append(s('rect', { x: hx, y: gy, width: hw, height: hd, fill: 'var(--fig-bg)' }));
      const fillTop = gy + 2 * 12;
      if (hd > 24) host.append(s('rect', { x: hx, y: fillTop, width: hw, height: hd - 24, fill: '#7fb0e0' }));
      host.append(s('line', { x1: 215, x2: 350, y1: gy + 48, y2: gy + 48, stroke: '#fff', 'stroke-dasharray': '3 3', opacity: 0.7 }));
      host.append(s('line', { x1: 215, x2: 350, y1: gy + 96, y2: gy + 96, stroke: '#fff', 'stroke-dasharray': '3 3', opacity: 0.7 }));
      host.append(s('text', { x: 300, y: gy + 44, 'font-size': 9.5, fill: '#fff' }, '4 in'));
      host.append(s('text', { x: 300, y: gy + 92, 'font-size': 9.5, fill: '#fff' }, '8 in'));
      host.append(s('text', { x: hx + hw / 2, y: gy - 6, 'text-anchor': 'middle', 'font-size': 10.5, 'font-weight': 700 }, `${depth} in`));
      return holes;
    }
    function check(holes) {
      const lbN = (rate * area) / 1000;
      const product = lbN / (N / 100);
      const perHole = holes ? (product * 16) / holes : 0;
      const issues = [];
      const okRate = kind === 'slow' ? rate >= 2 && rate <= 4 : rate >= 1 && rate <= 3;
      if (kind === 'quick') issues.push(L(T('Quick-release: only when slow-release cannot meet the objective.', '速效肥：只在缓释肥无法达到目的时使用。', 'Pelepasan cepat: hanya apabila baja perlahan tidak mencapai objektif.')));
      if (!okRate) issues.push(kind === 'slow' ? L(T('Slow-release rate should be 2–4 lb N per 1,000 ft².', '缓释肥用量应为每 1,000 平方英尺 2–4 磅氮。', 'Kadar perlahan patut 2–4 paun N setiap 1,000 kp².')) : L(T('Quick-release: 1–3 lb N per 1,000 ft² per application.', '速效肥：每次每 1,000 平方英尺 1–3 磅氮。', 'Pelepasan cepat: 1–3 paun N setiap 1,000 kp² setiap aplikasi.')));
      if (rate > 6) issues.push(L(T('Over 6 lb per 1,000 ft² per year is above the Guide’s maximum.', '超过每年每 1,000 平方英尺 6 磅，已高于原书上限。', 'Melebihi 6 paun setiap 1,000 kp² setahun melepasi maksimum Panduan.')));
      if (spacing < 12 || spacing > 36) issues.push(L(T('Space holes 12–36 in apart.', '孔距应为 12–36 英寸。', 'Jarakkan lubang 12–36 in.')));
      if (depth < 4 || depth > 8) issues.push(L(T('Drill 4–8 in deep.', '钻孔深 4–8 英寸。', 'Gerudi 4–8 in dalam.')));
      ui.readout.replaceChildren(
        el('p', {}, L(T('Actual N needed', '所需纯氮', 'N sebenar diperlukan')), ': ', el('b', {}, `${lbN.toFixed(1)} lb`), ` · ${L(T('product', '肥料用量', 'produk'))} (${N}% N): `, el('b', {}, `${product.toFixed(1)} lb`), holes ? ` · ≈${perHole.toFixed(1)} oz ${L(T('per hole', '每孔', 'setiap lubang'))}` : ''),
        issues.length ? el('ul', {}, issues.map(x => el('li', {}, x))) : el('p', {}, el('span', { class: 'badge ok' }, L(T('Within every Guide limit', '符合原书全部限制', 'Dalam semua had Panduan')))),
        el('p', { class: 'hint' }, L(T('Leave the top 2 in of each hole empty, and start several feet from the trunk (red circle).', '每个孔顶部 2 英寸留空，并从距树干数英尺处开始（红圈）。', 'Biarkan 2 in atas setiap lubang kosong, dan mula beberapa kaki dari batang (bulatan merah).'))));
      if (!issues.length && kind === 'slow' && area === 2000) ui.done();
    }
    const update = () => check(draw());
    ui.controls.append(
      el('div', { class: 'ctl' }, el('label', {}, L(T('Fertilizer', '肥料类型', 'Baja'))), seg([['slow', L(T('Slow-release (≥50% WIN)', '缓释（≥50% WIN）', 'Perlahan (≥50% WIN)'))], ['quick', L(T('Quick-release', '速效', 'Cepat'))]], kind, v => { kind = v; update(); }, 'seg full')),
      slider({ label: L(T('Analysis: % nitrogen', '成分：氮含量 %', 'Analisis: % nitrogen')), min: 5, max: 40, value: N, fmt: v => `${v}-…-…`, onInput: v => { N = v; update(); } }),
      slider({ label: L(T('Rate (lb N per 1,000 ft²)', '用量（每 1,000 平方英尺磅氮）', 'Kadar (paun N setiap 1,000 kp²)')), min: 0.5, max: 8, step: 0.5, value: rate, fmt: v => `${v} lb · ${(v / 2).toFixed(2)} kg/100 m²`, onInput: v => { rate = v; update(); } }),
      slider({ label: L(T('Hole spacing', '孔距', 'Jarak lubang')), min: 6, max: 60, step: 6, value: spacing, fmt: v => `${v} in (${Math.round(v * 2.54)} cm)`, onInput: v => { spacing = v; update(); } }),
      slider({ label: L(T('Hole depth', '孔深', 'Kedalaman lubang')), min: 2, max: 12, value: depth, fmt: v => `${v} in (${Math.round(v * 2.54)} cm)`, onInput: v => { depth = v; update(); } }));
    update();
  },
};
