import { el, s, svg, seg, slider } from '../ui.js';
const T = (en, zh, ms) => ({ en, zh, ms });

/* Share of a disc lying beyond a chord at distance d from its center. */
function beyond(d, R) {
  if (d >= R) return 0;
  const th = 2 * Math.acos(d / R);
  return ((R * R / 2) * (th - Math.sin(th))) / (Math.PI * R * R);
}

export default {
  id: 'build', ch: 13,
  title: T('Construction site planner', '工地规划', 'Perancang tapak pembinaan'),
  kind: T('Plan view', '俯视规划', 'Pandangan pelan'),
  mission: T('Fence the tree at least to its drip line, keep materials out, and get the utility line in with less than 10% of the roots cut.', '围栏至少围到滴水线、材料不进保护区，并在切断根系少于 10% 的情况下完成管线施工。', 'Pagar pokok sekurang-kurangnya hingga garis titisan, jauhkan bahan, dan pasang talian utiliti dengan kurang 10% akar dipotong.'),
  caption: T('Guide on root spread (1–3 × crown), root loss from severing, TPZ enforcement and tunneling.', '原书关于根系范围（树冠的 1–3 倍）、切根损失、TPZ 执行与隧道施工的说明。', 'Panduan tentang sebaran akar (1–3 × silara), kehilangan akar akibat dipotong, penguatkuasaan TPZ dan terowong.'),
  cite: [218, 219, 221, 222, 227],
  build(ui) {
    const { L } = ui;
    let fence = 0.6, trench = 0.5, method = 'open', pile = 'in';
    const host = svg(360, 240, L(this.title));
    ui.stage.append(host);
    const cx = 150, cy = 120, R = 52, ROOT = 2 * R; // roots ≈ 2 × crown radius
    function draw() {
      host.replaceChildren(s('rect', { width: 360, height: 240, fill: '#e9e4d8' }));
      host.append(s('rect', { x: 250, y: 30, width: 100, height: 180, fill: '#b9b4aa' }), s('text', { x: 300, y: 125, 'text-anchor': 'middle', 'font-size': 11, 'font-weight': 700 }, L(T('new building', '新建筑', 'bangunan baharu'))));
      host.append(s('circle', { cx, cy, r: ROOT, fill: 'var(--soil-2)', opacity: 0.35 }));
      for (let k = 0; k < 16; k++) { const a = (k / 16) * Math.PI * 2; host.append(s('path', { d: `M${cx} ${cy} q${Math.cos(a + 0.3) * ROOT * 0.5} ${Math.sin(a + 0.3) * ROOT * 0.5} ${Math.cos(a) * ROOT * 0.97} ${Math.sin(a) * ROOT * 0.97}`, stroke: '#8a6a46', 'stroke-width': 1.4, fill: 'none', opacity: 0.6 })); }
      host.append(s('circle', { cx, cy, r: R, fill: 'var(--leaf)', opacity: 0.45, stroke: 'var(--leaf)', 'stroke-dasharray': '4 3' }));
      host.append(s('circle', { cx, cy, r: 8, fill: 'var(--bark)' }));
      const fR = fence * ROOT;
      host.append(s('circle', { cx, cy, r: fR, fill: 'none', stroke: '#e07a2b', 'stroke-width': 3, 'stroke-dasharray': '2 5' }));
      // trench runs vertically on the building side at distance trench*ROOT
      const tx = cx + trench * ROOT;
      host.append(s('line', { x1: tx, y1: 6, x2: tx, y2: 234, stroke: method === 'open' ? '#5b3b20' : '#3b82c4', 'stroke-width': method === 'open' ? 7 : 3, 'stroke-dasharray': method === 'open' ? null : '8 5' }));
      host.append(s('text', { x: tx + 6, y: 16, 'font-size': 10, 'font-weight': 700 }, method === 'open' ? L(T('open trench', '明挖沟', 'parit terbuka')) : L(T('bored under', '下方钻孔', 'digerek di bawah'))));
      const px = pile === 'in' ? cx - 30 : 30, py = pile === 'in' ? cy + 30 : 205;
      host.append(s('rect', { x: px - 18, y: py - 10, width: 36, height: 20, fill: '#7d7d7d' }), s('text', { x: px, y: py + 4, 'text-anchor': 'middle', 'font-size': 9, fill: '#fff', style: 'fill:#fff' }, L(T('materials', '材料', 'bahan'))));
      host.append(s('text', { x: 8, y: 232, 'font-size': 9.5 }, L(T('green dashed = drip line · brown = root zone (~2× crown) · orange = fence', '绿色虚线＝滴水线 · 棕色＝根区（约 2 倍树冠）· 橙色＝围栏', 'hijau putus = garis titisan · perang = zon akar (~2× silara) · jingga = pagar'))));
    }
    function explain() {
      const fR = fence * ROOT, d = trench * ROOT;
      const loss = method === 'open' ? beyond(d, ROOT) : 0;
      const trenchInFence = method === 'open' && d < fR;
      const checks = [
        [fR >= R, T('Fence at or beyond the drip line', '围栏在滴水线或以外', 'Pagar pada atau melepasi garis titisan'), T('Move the fence out: roots extend well past the drip line.', '把围栏外移：根远远超出滴水线。', 'Alihkan pagar ke luar: akar menjangkau jauh melepasi garis titisan.')],
        [pile === 'out', T('Materials stored outside the TPZ', '材料堆放在保护区外', 'Bahan disimpan di luar TPZ'), T('Stockpiles compact soil: keep them out of the TPZ.', '堆料会压实土壤：别放进保护区。', 'Longgokan memadatkan tanah: jauhkan dari TPZ.')],
        [!trenchInFence, T('No open trench inside the TPZ', '保护区内没有明挖沟', 'Tiada parit terbuka dalam TPZ'), T('Route the trench outside the fence, or bore under the roots.', '让沟渠绕到围栏外，或在根下钻孔通过。', 'Halakan parit ke luar pagar, atau gerek di bawah akar.')],
        [loss < 0.1, T('Root loss under 10%', '根损失少于 10%', 'Kehilangan akar kurang 10%'), T(`About ${Math.round(loss * 100)}% of the root zone is cut off.`, `约 ${Math.round(loss * 100)}% 的根区被切断。`, `Kira-kira ${Math.round(loss * 100)}% zon akar terputus.`)],
      ];
      ui.readout.replaceChildren(
        el('p', {}, L(T('Roots cut by the trench', '被沟渠切断的根', 'Akar dipotong parit')), ': ', el('b', {}, `${Math.round(loss * 100)}%`), ' ', L(T('(one major root alone can be 15–25%)', '（单一条主根就可能占 15–25%）', '(satu akar utama sahaja boleh 15–25%)'))),
        el('ul', { class: 'checklist' }, checks.map(([ok, good, fix]) => el('li', {}, el('span', { class: `badge ${ok ? 'ok' : 'bad'}` }, ok ? '✓' : '✗'), ' ', L(ok ? good : fix)))),
        el('p', { class: 'hint' }, L(T('Illustrative geometry: roots spread evenly to about twice the crown radius. TPZ sizing methods are on Guide pp. 221–224 (blank in our scan).', '示意几何：根均匀分布到约树冠半径的两倍。TPZ 的尺寸计算方法见原书第 221–224 页（本扫描档为空白）。', 'Geometri ilustrasi: akar tersebar sekata hingga kira-kira dua kali jejari silara. Kaedah saiz TPZ di Panduan ms. 221–224 (kosong dalam imbasan kami).'))));
      if (checks.every(c => c[0])) ui.done();
    }
    const up = () => { draw(); explain(); };
    ui.controls.append(
      slider({ label: L(T('Fence radius', '围栏半径', 'Jejari pagar')), min: 0.2, max: 1, step: 0.05, value: fence, fmt: v => `${(v * 2).toFixed(1)} × ${L(T('crown radius', '树冠半径', 'jejari silara'))}`, onInput: v => { fence = v; up(); } }),
      slider({ label: L(T('Trench distance from trunk', '沟渠距树干', 'Jarak parit dari batang')), min: 0.15, max: 1.1, step: 0.05, value: trench, fmt: v => `${(v * 2).toFixed(1)} × ${L(T('crown radius', '树冠半径', 'jejari silara'))}`, onInput: v => { trench = v; up(); } }),
      el('div', { class: 'ctl' }, el('label', {}, L(T('Utility installation', '管线施工方式', 'Pemasangan utiliti'))), seg([['open', L(T('Open trench', '明挖沟', 'Parit terbuka'))], ['bore', L(T('Tunnel / bore', '隧道／钻孔', 'Terowong / gerek'))]], method, v => { method = v; up(); }, 'seg full')),
      el('div', { class: 'ctl' }, el('label', {}, L(T('Material stockpile', '材料堆放', 'Longgokan bahan'))), seg([['in', L(T('Under the tree', '树下', 'Di bawah pokok'))], ['out', L(T('Outside the fence', '围栏外', 'Di luar pagar'))]], pile, v => { pile = v; up(); }, 'seg full')));
    up();
  },
};
