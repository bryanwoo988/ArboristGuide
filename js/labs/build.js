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
  mission: T('Fence a 16-in tree at least to NC State’s “good” TPZ (1.25 ft per inch), keep materials out, and install the utility line cutting under 10% of the roots.', '为直径 16 英寸的树围栏，至少达到北卡州立大学「良好」级 TPZ（每英寸 1.25 英尺），材料不进保护区，并在切根少于 10% 的情况下完成管线。', 'Pagar pokok 16 in sekurang-kurangnya pada TPZ “baik” NC State (1.25 kaki setiap inci), jauhkan bahan, dan pasang talian utiliti dengan kurang 10% akar dipotong.'),
  caption: T('Guide on root spread, root loss, TPZ enforcement and tunneling; TPZ sizes from NC State Extension.', '原书关于根系范围、切根损失、TPZ 执行与隧道施工的说明；TPZ 尺寸依北卡州立大学推广处。', 'Panduan tentang sebaran akar, kehilangan akar, penguatkuasaan TPZ dan terowong; saiz TPZ daripada NC State Extension.'),
  cite: [218, 219, 221, 222, 227],
  extra: ['ncsuTPZ', 'tagConstruction'],
  build(ui) {
    const { L } = ui;
    const DBH = 16, CROWN = 25, ROOT_FT = 50; // feet
    let fence = 12, trench = 22, method = 'open', pile = 'in';
    const host = svg(360, 240, L(this.title));
    ui.stage.append(host);
    const cx = 132, cy = 120, PX = 104 / ROOT_FT; // px per foot
    const R = CROWN * PX, ROOT = ROOT_FT * PX;
    const LEVELS = [[1.25, T('good', '良好', 'baik')], [1.5, T('better', '较好', 'lebih baik')], [2.5, T('best', '最佳', 'terbaik')]];
    function draw() {
      host.replaceChildren(s('rect', { width: 360, height: 240, fill: '#e9e4d8' }));
      host.append(s('rect', { x: 262, y: 30, width: 98, height: 180, fill: '#b9b4aa' }), s('text', { x: 311, y: 125, 'text-anchor': 'middle', 'font-size': 11, 'font-weight': 700 }, L(T('new building', '新建筑', 'bangunan baharu'))));
      host.append(s('circle', { cx, cy, r: ROOT, fill: 'var(--soil-2)', opacity: 0.35 }));
      for (let k = 0; k < 16; k++) { const a = (k / 16) * Math.PI * 2; host.append(s('path', { d: `M${cx} ${cy} q${Math.cos(a + 0.3) * ROOT * 0.5} ${Math.sin(a + 0.3) * ROOT * 0.5} ${Math.cos(a) * ROOT * 0.97} ${Math.sin(a) * ROOT * 0.97}`, stroke: '#8a6a46', 'stroke-width': 1.4, fill: 'none', opacity: 0.6 })); }
      host.append(s('circle', { cx, cy, r: R, fill: 'var(--leaf)', opacity: 0.4 }));
      LEVELS.forEach(([k, name]) => { const r = k * DBH * PX; host.append(s('circle', { cx, cy, r, fill: 'none', stroke: 'var(--fig-ink)', 'stroke-dasharray': '2 4', opacity: 0.55 }), s('text', { x: cx, y: cy - r - 2, 'text-anchor': 'middle', 'font-size': 8.5, opacity: 0.8 }, `${L(name)} ${Math.round(k * DBH)} ft`)); });
      host.append(s('circle', { cx, cy, r: 6, fill: 'var(--bark)' }));
      host.append(s('circle', { cx, cy, r: fence * PX, fill: 'none', stroke: '#e07a2b', 'stroke-width': 3, 'stroke-dasharray': '3 4' }));
      const tx = cx + trench * PX;
      host.append(s('line', { x1: tx, y1: 6, x2: tx, y2: 234, stroke: method === 'open' ? '#5b3b20' : '#3b82c4', 'stroke-width': method === 'open' ? 7 : 3, 'stroke-dasharray': method === 'open' ? null : '8 5' }));
      host.append(s('text', { x: tx + 6, y: 16, 'font-size': 10, 'font-weight': 700 }, method === 'open' ? L(T('open trench', '明挖沟', 'parit terbuka')) : L(T('bored under', '下方钻孔', 'digerek di bawah'))));
      const px = pile === 'in' ? cx - 26 : 30, py = pile === 'in' ? cy + 26 : 210;
      host.append(s('rect', { x: px - 18, y: py - 10, width: 36, height: 20, fill: '#7d7d7d' }), s('text', { x: px, y: py + 4, 'text-anchor': 'middle', 'font-size': 9, style: 'fill:#fff' }, L(T('materials', '材料', 'bahan'))));
      host.append(s('text', { x: 8, y: 232, 'font-size': 9.5 }, `DBH ${DBH} in · ${L(T('crown radius', '树冠半径', 'jejari silara'))} ${CROWN} ft · ${L(T('orange = fence', '橙色＝围栏', 'jingga = pagar'))}`));
    }
    function explain() {
      const loss = method === 'open' ? beyond(trench, ROOT_FT) : 0;
      const min = 1.25 * DBH;
      const trenchInFence = method === 'open' && trench < fence;
      const checks = [
        [fence >= min, T(`Fence at or beyond ${min} ft (1.25 ft × ${DBH} in)`, `围栏达到或超过 ${min} 英尺（1.25 英尺 × ${DBH} 英寸）`, `Pagar pada atau melepasi ${min} kaki (1.25 kaki × ${DBH} in)`), T(`Fence radius ${fence} ft is under NC State’s minimum of ${min} ft.`, `围栏半径 ${fence} 英尺，小于北卡州立大学的最低 ${min} 英尺。`, `Jejari pagar ${fence} kaki di bawah minimum NC State ${min} kaki.`)],
        [pile === 'out', T('Materials stored outside the TPZ', '材料堆放在保护区外', 'Bahan disimpan di luar TPZ'), T('Stockpiles compact soil: keep them out of the TPZ.', '堆料会压实土壤：别放进保护区。', 'Longgokan memadatkan tanah: jauhkan dari TPZ.')],
        [!trenchInFence, T('No open trench inside the TPZ', '保护区内没有明挖沟', 'Tiada parit terbuka dalam TPZ'), T('Route the trench outside the fence, or bore under the roots.', '让沟渠绕到围栏外，或在根下钻孔通过。', 'Halakan parit ke luar pagar, atau gerek di bawah akar.')],
        [loss < 0.1, T('Root loss under 10%', '根损失少于 10%', 'Kehilangan akar kurang 10%'), T(`About ${Math.round(loss * 100)}% of the root zone is cut off.`, `约 ${Math.round(loss * 100)}% 的根区被切断。`, `Kira-kira ${Math.round(loss * 100)}% zon akar terputus.`)],
      ];
      ui.readout.replaceChildren(
        el('p', {}, L(T('Roots cut by the trench', '被沟渠切断的根', 'Akar dipotong parit')), ': ', el('b', {}, `${Math.round(loss * 100)}%`), ' ', L(T('(one major root alone can be 15–25%)', '（单一条主根就可能占 15–25%）', '(satu akar utama sahaja boleh 15–25%)'))),
        el('ul', { class: 'checklist' }, checks.map(([ok, good, fix]) => el('li', {}, el('span', { class: `badge ${ok ? 'ok' : 'bad'}` }, ok ? '✓' : '✗'), ' ', L(ok ? good : fix)))),
        el('p', { class: 'hint' }, L(T('Dotted rings: NC State “good / better / best” TPZ radii. Root geometry is illustrative: roots spread evenly to about twice the crown radius.', '虚线圈：北卡州立大学「良好／较好／最佳」TPZ 半径。根系几何为示意：根均匀分布到约树冠半径的两倍。', 'Gelang bertitik: jejari TPZ “baik / lebih baik / terbaik” NC State. Geometri akar ilustrasi: akar tersebar sekata hingga kira-kira dua kali jejari silara.'))));
      if (checks.every(c => c[0])) ui.done();
    }
    const up = () => { draw(); explain(); };
    ui.controls.append(
      slider({ label: L(T('Fence radius', '围栏半径', 'Jejari pagar')), min: 5, max: 45, value: fence, fmt: v => `${v} ft (${(v * 0.3048).toFixed(1)} m)`, onInput: v => { fence = v; up(); } }),
      slider({ label: L(T('Trench distance from trunk', '沟渠距树干', 'Jarak parit dari batang')), min: 5, max: 60, value: trench, fmt: v => `${v} ft (${(v * 0.3048).toFixed(1)} m)`, onInput: v => { trench = v; up(); } }),
      el('div', { class: 'ctl' }, el('label', {}, L(T('Utility installation', '管线施工方式', 'Pemasangan utiliti'))), seg([['open', L(T('Open trench', '明挖沟', 'Parit terbuka'))], ['bore', L(T('Tunnel / bore', '隧道／钻孔', 'Terowong / gerek'))]], method, v => { method = v; up(); }, 'seg full')),
      el('div', { class: 'ctl' }, el('label', {}, L(T('Material stockpile', '材料堆放', 'Longgokan bahan'))), seg([['in', L(T('Under the tree', '树下', 'Di bawah pokok'))], ['out', L(T('Outside the fence', '围栏外', 'Di luar pagar'))]], pile, v => { pile = v; up(); }, 'seg full')));
    up();
  },
};
