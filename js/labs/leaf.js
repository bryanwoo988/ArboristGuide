import { el, s, svg, seg } from '../ui.js';
const T = (en, zh, ms) => ({ en, zh, ms });

/* Leaf outline pointing along +y from the origin. */
function blade(len, wid, margin) {
  const pts = [];
  const N = 48;
  for (let i = 0; i <= N; i++) {
    const tt = i / N, y = tt * len;
    let w = Math.sin(Math.PI * Math.pow(tt, 0.8)) * wid;
    if (margin === 'lobed') w *= 0.62 + 0.38 * Math.abs(Math.sin(tt * Math.PI * 3.5));
    if (margin === 'serrate' && i % 2 === 1) w *= 0.86;
    pts.push([w, y]);
  }
  const right = pts.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`);
  const left = pts.slice().reverse().map(([x, y]) => `${(-x).toFixed(1)} ${y.toFixed(1)}`);
  return `M0 0 L${right.join(' L')} L${left.join(' L')} Z`;
}
function palmLobed(r) { // maple-like
  let d = '';
  for (let i = 0; i <= 60; i++) {
    const a = Math.PI * (0.05 + 0.9 * i / 60) + Math.PI / 2 - Math.PI / 2;
    const k = 0.55 + 0.45 * Math.pow(Math.abs(Math.cos(2.5 * (a - Math.PI / 2))), 2);
    const x = Math.cos(a - Math.PI) * r * k * -1, y = Math.sin(a) * r * k;
    d += (i ? ' L' : 'M') + `${x.toFixed(1)} ${y.toFixed(1)}`;
  }
  return d + ' L0 0 Z';
}

function leafNode(type, margin, scale) {
  const g = s('g', {});
  const L = 46 * scale, W = 13 * scale;
  const green = { fill: 'var(--leaf)', stroke: 'var(--leaf-2)', 'stroke-width': 0.8 };
  const stalk = (len) => g.append(s('line', { x1: 0, y1: 0, x2: 0, y2: len, stroke: 'var(--leaf)', 'stroke-width': 1.6 }));
  if (type === 'simple') {
    stalk(8 * scale);
    if (margin === 'lobed' && scale > 0) g.append(s('path', { d: palmLobed(L * 0.62), transform: `translate(0 ${8 * scale})`, ...green }));
    else g.append(s('path', { d: blade(L, W, margin), transform: `translate(0 ${8 * scale})`, ...green }));
  } else if (type === 'pinnate' || type === 'bipinnate') {
    const R = 62 * scale; stalk(R);
    const n = 4;
    for (let i = 0; i < n; i++) {
      const y = 12 * scale + i * (R - 14 * scale) / (n - 1);
      for (const side of [-1, 1]) {
        if (type === 'pinnate') g.append(s('path', { d: blade(18 * scale, 6 * scale, margin === 'lobed' ? 'entire' : margin), transform: `translate(0 ${y}) rotate(${side * 70})`, ...green }));
        else {
          const sub = s('g', { transform: `translate(0 ${y}) rotate(${side * 70})` });
          sub.append(s('line', { x1: 0, y1: 0, x2: 0, y2: 22 * scale, stroke: 'var(--leaf)', 'stroke-width': 1 }));
          for (let j = 0; j < 3; j++) for (const sd of [-1, 1]) sub.append(s('ellipse', { cx: sd * 3.4 * scale, cy: (5 + j * 7) * scale, rx: 2.6 * scale, ry: 1.6 * scale, fill: 'var(--leaf)' }));
          g.append(sub);
        }
      }
    }
    g.append(s('path', { d: blade(16 * scale, 6 * scale, margin === 'lobed' ? 'entire' : margin), transform: `translate(0 ${R})`, ...green }));
  } else if (type === 'palmate') {
    stalk(22 * scale);
    for (let i = 0; i < 5; i++) g.append(s('path', { d: blade(34 * scale, 7 * scale, margin === 'lobed' ? 'entire' : margin), transform: `translate(0 ${22 * scale}) rotate(${(i - 2) * 32})`, ...green }));
  }
  return g;
}

function twig(arr, type, margin, x0, w, h) {
  const g = s('g', {});
  g.append(s('line', { x1: x0, y1: 14, x2: x0, y2: h - 8, stroke: 'var(--bark)', 'stroke-width': 4, 'stroke-linecap': 'round' }));
  g.append(s('ellipse', { cx: x0, cy: 12, rx: 3.5, ry: 6, fill: 'var(--bark-2)' }));
  const nodes = 3, compound = type !== 'simple';
  const sc = compound ? 0.62 : 0.8;
  for (let i = 0; i < nodes; i++) {
    const y = 40 + i * (h - 60) / nodes;
    const angles = arr === 'opposite' ? [-62, 62] : arr === 'whorled' ? [-62, 62, 0] : [i % 2 ? 62 : -62];
    for (const a of angles) {
      const node = leafNode(type, margin, a === 0 ? sc * 0.7 : sc);
      node.setAttribute('transform', `translate(${x0} ${y}) rotate(${a === 0 ? 180 : a > 0 ? -118 : 118})`);
      if (a === 0) node.setAttribute('opacity', 0.55);
      g.append(node);
    }
  }
  return g;
}

const CASES = [
  { arr: 'opposite', type: 'simple', margin: 'lobed', name: T('Maple (Acer) — the “M” in MAD Horse', '枫（Acer）：MAD Horse 的「M」', 'Maple (Acer) — “M” dalam MAD Horse') },
  { arr: 'alternate', type: 'simple', margin: 'lobed', name: T('Oak (Quercus) — lobed but alternate, so not MAD Horse', '栎（Quercus）：有裂片但互生，所以不属 MAD Horse', 'Oak (Quercus) — berlobus tetapi berselang, jadi bukan MAD Horse') },
  { arr: 'opposite', type: 'pinnate', margin: 'serrate', name: T('Ash (Fraxinus) — opposite, pinnately compound: the “A”', '白蜡（Fraxinus）：对生羽状复叶，即「A」', 'Ash (Fraxinus) — bertentangan, majmuk pinat: “A”') },
  { arr: 'opposite', type: 'palmate', margin: 'serrate', name: T('Horsechestnut (Aesculus) — opposite, palmately compound: the “Horse”', '七叶树（Aesculus）：对生掌状复叶，即「Horse」', 'Horsechestnut (Aesculus) — bertentangan, majmuk palmat: “Horse”') },
  { arr: 'alternate', type: 'bipinnate', margin: 'entire', name: T('Honeylocust (Gleditsia) — alternate, bipinnately compound', '美国皂荚（Gleditsia）：互生二回羽状复叶', 'Honeylocust (Gleditsia) — berselang, majmuk bipinat') },
  { arr: 'alternate', type: 'simple', margin: 'serrate', name: T('Elm (Ulmus) — alternate, simple, toothed', '榆（Ulmus）：互生单叶，有锯齿', 'Elm (Ulmus) — berselang, ringkas, bergerigi') },
];

export default {
  id: 'leaf', ch: 2,
  title: T('Twig detective', '枝叶侦探', 'Detektif ranting'),
  kind: T('Build to match', '照样拼出来', 'Bina untuk padankan'),
  mission: T('Rebuild 4 mystery twigs exactly: arrangement, leaf type and margin.', '准确拼出 4 根神秘枝条：叶序、叶型和叶缘。', 'Bina semula 4 ranting misteri dengan tepat: susunan, jenis daun dan jidar.'),
  caption: T('Guide Figures 2.2–2.8 and the “MAD Horse” rule.', '原书图 2.2–2.8 及「MAD Horse」口诀。', 'Rajah 2.2–2.8 Panduan dan peraturan “MAD Horse”.'),
  cite: [25, 26, 27],
  build(ui) {
    const { L } = ui;
    let me = { arr: 'alternate', type: 'simple', margin: 'entire' };
    let k = 0, solved = 0;
    const host = svg(360, 250, L(this.title));
    ui.stage.append(host);
    function draw() {
      const c = CASES[k % CASES.length];
      host.replaceChildren(s('rect', { width: 360, height: 250, fill: 'var(--fig-bg)' }));
      host.append(s('rect', { x: 8, y: 8, width: 166, height: 234, rx: 12, fill: 'none', stroke: 'var(--line)', 'stroke-dasharray': '5 5' }));
      host.append(s('text', { x: 91, y: 238, 'text-anchor': 'middle', 'font-size': 11, 'font-weight': 700 }, `${L(T('Mystery twig', '神秘枝条', 'Ranting misteri'))} #${(k % CASES.length) + 1}`));
      host.append(twig(c.arr, c.type, c.margin, 91, 166, 226));
      host.append(s('text', { x: 271, y: 238, 'text-anchor': 'middle', 'font-size': 11, 'font-weight': 700 }, L(T('Your twig', '你的枝条', 'Ranting anda'))));
      host.append(twig(me.arr, me.type, me.margin, 271, 166, 226));
    }
    let msg = null;
    function explain() {
      ui.readout.replaceChildren(
        msg || el('p', {}, L(T('Set the three choices so your twig matches the mystery twig, then press Check.', '调整三个选项让你的枝条与神秘枝条一样，然后按「检查」。', 'Tetapkan tiga pilihan supaya ranting anda sepadan, kemudian tekan Semak.'))),
        el('p', { class: 'hint' }, `${L(T('Solved', '已解出', 'Diselesaikan'))}: ${solved}/4`));
    }
    const arrSeg = seg([['alternate', L(T('Alternate', '互生', 'Berselang'))], ['opposite', L(T('Opposite', '对生', 'Bertentangan'))], ['whorled', L(T('Whorled', '轮生', 'Berlingkar'))]], me.arr, v => { me.arr = v; draw(); }, 'seg full');
    const typeSeg = seg([['simple', L(T('Simple', '单叶', 'Ringkas'))], ['pinnate', L(T('Pinnate', '羽状', 'Pinat'))], ['bipinnate', L(T('Bipinnate', '二回羽状', 'Bipinat'))], ['palmate', L(T('Palmate', '掌状', 'Palmat'))]], me.type, v => { me.type = v; draw(); }, 'seg full');
    const marSeg = seg([['entire', L(T('Entire', '全缘', 'Rata'))], ['serrate', L(T('Serrate', '锯齿', 'Bergerigi'))], ['lobed', L(T('Lobed', '裂片', 'Berlobus'))]], me.margin, v => { me.margin = v; draw(); }, 'seg full');
    const check = el('button', { type: 'button', class: 'button' }, L(T('Check', '检查', 'Semak')));
    check.addEventListener('click', () => {
      const c = CASES[k % CASES.length];
      const ok = c.arr === me.arr && c.type === me.type && c.margin === me.margin;
      if (ok) {
        solved++;
        msg = el('p', {}, el('b', {}, '✓ '), L(c.name));
        k++;
        if (solved >= 4) ui.done();
      } else {
        const wrong = [c.arr !== me.arr && L(T('arrangement', '叶序', 'susunan')), c.type !== me.type && L(T('leaf type', '叶型', 'jenis daun')), c.type === me.type && c.margin !== me.margin && L(T('margin', '叶缘', 'jidar'))].filter(Boolean);
        msg = el('p', {}, el('b', { style: 'color:var(--bad)' }, '✗ '), L(T('Look again at: ', '再看看：', 'Lihat semula: ')), wrong.join(', '), '. ', L(T('Tip: for compound leaves, judge arrangement by the whole leaf.', '提示：复叶要看整片叶的叶序。', 'Petua: bagi daun majmuk, nilai susunan pada seluruh daun.')));
      }
      draw(); explain();
    });
    const skip = el('button', { type: 'button', class: 'button quiet' }, L(T('Next twig', '换一根', 'Ranting lain')));
    skip.addEventListener('click', () => { k++; msg = null; draw(); explain(); });
    ui.controls.append(el('div', { class: 'ctl' }, el('label', {}, L(T('Arrangement', '叶序', 'Susunan'))), arrSeg), el('div', { class: 'ctl' }, el('label', {}, L(T('Leaf type', '叶型', 'Jenis daun'))), typeSeg), el('div', { class: 'ctl' }, el('label', {}, L(T('Margin', '叶缘', 'Jidar'))), marSeg), el('div', { class: 'btnrow' }, check, skip));
    draw(); explain();
    return () => { solved = 0; k = 0; msg = null; draw(); explain(); };
  },
};
