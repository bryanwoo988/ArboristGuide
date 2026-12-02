import { el, s, svg } from '../ui.js';
const T = (en, zh, ms) => ({ en, zh, ms });

/* Generic tree profiles (not real species) so the lab tests the reasoning. */
const TREES = {
  A: { h: 20, w: 20, zones: [5, 9], soil: ['compacted', 'dry', 'normal'], salt: false, name: T('Small flowering tree', '小型开花树', 'Pokok berbunga kecil'), note: T('Matures at 20 ft; tolerates compacted soil.', '成熟高 20 英尺；耐压实土壤。', 'Matang 20 kaki; tahan tanah padat.') },
  B: { h: 70, w: 55, zones: [4, 8], soil: ['wet', 'normal'], salt: false, name: T('Large, long-lived shade tree', '大型长寿遮荫树', 'Pokok teduhan besar berumur panjang'), note: T('Matures at 70 ft wide-spreading; tolerates wet soil.', '成熟高 70 英尺、树冠开展；耐湿。', 'Matang 70 kaki, merebak luas; tahan tanah basah.') },
  C: { h: 40, w: 10, zones: [4, 8], soil: ['compacted', 'dry', 'normal'], salt: false, name: T('Columnar cultivar', '柱状栽培品种', 'Kultivar berbentuk tiang'), note: T('40 ft tall but only 10 ft wide; tough in poor soil.', '高 40 英尺但只宽 10 英尺；耐贫瘠土壤。', 'Tinggi 40 kaki tetapi lebar 10 kaki sahaja; tahan tanah lemah.') },
  D: { h: 30, w: 25, zones: [10, 12], soil: ['dry', 'normal', 'compacted'], salt: true, name: T('Salt-tolerant tropical evergreen', '耐盐热带常绿树', 'Pokok malar hijau tropika tahan garam'), note: T('Zones 10–12; tolerates salt spray.', '10–12 区；耐盐雾。', 'Zon 10–12; tahan semburan garam.') },
  E: { h: 60, w: 35, zones: [3, 9], soil: ['wet', 'normal', 'compacted'], salt: false, fast: true, name: T('Very fast-growing tree', '极速生长的树', 'Pokok sangat cepat tumbuh'), note: T('Grows quickly and tolerates almost anything, but is short-lived.', '长得很快、几乎什么都耐，但寿命短。', 'Tumbuh cepat dan tahan hampir semua, tetapi hayat pendek.') },
};
const SITES = [
  { id: 1, zone: 6, soil: 'compacted', maxH: 25, maxW: 30, wires: true, salt: false, long: false, ans: 'A', name: T('Street strip under power lines', '电线下的行道树带', 'Jalur tepi jalan di bawah talian elektrik'), desc: T('Zone 6 · overhead wires at 25 ft · compacted soil', '6 区 · 25 英尺高处有架空电线 · 土壤压实', 'Zon 6 · wayar atas pada 25 kaki · tanah padat') },
  { id: 2, zone: 5, soil: 'compacted', maxH: 60, maxW: 12, wires: false, salt: false, long: false, ans: 'C', name: T('Narrow gap between two buildings', '两栋建筑之间的窄缝', 'Ruang sempit antara dua bangunan'), desc: T('Zone 5 · only 12 ft of width · compacted soil', '5 区 · 宽度只有 12 英尺 · 土壤压实', 'Zon 5 · lebar 12 kaki sahaja · tanah padat') },
  { id: 3, zone: 6, soil: 'wet', maxH: 120, maxW: 120, wires: false, salt: false, long: true, ans: 'B', name: T('Open park lawn, wet soil', '开阔公园草地，土壤潮湿', 'Padang taman terbuka, tanah basah'), desc: T('Zone 6 · lots of room · wet soil · owner wants shade for generations', '6 区 · 空间大 · 土壤潮湿 · 业主希望世代遮荫', 'Zon 6 · banyak ruang · tanah basah · pemilik mahu teduhan untuk generasi') },
  { id: 4, zone: 11, soil: 'dry', maxH: 40, maxW: 30, wires: false, salt: true, long: false, ans: 'D', name: T('Tropical seafront promenade', '热带海滨步道', 'Persiaran tepi laut tropika'), desc: T('Zone 11 · salt spray · dry, sandy soil · 40 ft height limit', '11 区 · 盐雾 · 干燥砂土 · 限高 40 英尺', 'Zon 11 · semburan garam · tanah berpasir kering · had tinggi 40 kaki') },
];

function why(site, t) {
  const out = [];
  if (t.h > site.maxH) out.push(site.wires ? T('Too tall: it will grow into the wires.', '太高：会长进电线。', 'Terlalu tinggi: akan tumbuh ke dalam wayar.') : T('Too tall for the site.', '对场地来说太高。', 'Terlalu tinggi untuk tapak.'));
  if (t.w > site.maxW) out.push(T('Too wide: its mature spread does not fit.', '太宽：成熟冠幅放不下。', 'Terlalu lebar: lebar matang tidak muat.'));
  if (site.zone < t.zones[0] || site.zone > t.zones[1]) out.push(T('Wrong hardiness zone.', '耐寒区不符。', 'Zon ketahanan salah.'));
  if (!t.soil.includes(site.soil)) out.push(T('Not suited to this soil.', '不适合这种土壤。', 'Tidak sesuai dengan tanah ini.'));
  if (site.salt && !t.salt) out.push(T('Not salt tolerant.', '不耐盐。', 'Tidak tahan garam.'));
  if (site.long && t.fast) out.push(T('Fast growers are usually short-lived.', '速生树通常寿命较短。', 'Pokok cepat tumbuh biasanya berumur pendek.'));
  if (site.long && t.h < 50) out.push(T('Will not give the large shade wanted.', '无法提供期望的大片树荫。', 'Tidak akan memberi teduhan besar yang dikehendaki.'));
  return out;
}

export default {
  id: 'select', ch: 6,
  title: T('Right tree, right place', '适地适树', 'Pokok tepat, tempat tepat'),
  kind: T('Match game', '配对游戏', 'Permainan padanan'),
  mission: T('Pick a tree that fits every constraint at all 4 sites.', '为 4 个场地各挑一棵符合所有条件的树。', 'Pilih pokok yang memenuhi semua kekangan di kesemua 4 tapak.'),
  caption: T('Guide site and tree factors: space, utilities, climate, hardiness zones, soil, growth rate.', '原书的场地与树木因素：空间、公共设施、气候、耐寒区、土壤、生长速度。', 'Faktor tapak dan pokok Panduan: ruang, utiliti, iklim, zon ketahanan, tanah, kadar tumbesaran.'),
  cite: [84, 85, 86, 88, 89],
  build(ui) {
    const { L } = ui;
    let si = 0, pick = null;
    const solved = new Set();
    const host = svg(360, 200, L(this.title));
    ui.stage.append(host);
    const cards = el('div', { class: 'chips' });
    const siteBtns = el('div', { class: 'seg full' });
    ui.controls.append(siteBtns, cards);
    function draw() {
      const site = SITES[si];
      host.replaceChildren(s('rect', { width: 360, height: 200, fill: site.salt ? '#cfe8f3' : 'var(--sky)' }));
      const gy = 176, ftpx = 2; // 2 px per foot
      host.append(s('rect', { y: gy, width: 360, height: 24, fill: site.soil === 'wet' ? '#5d6b4a' : 'var(--soil)' }));
      if (site.salt) for (let k = 0; k < 5; k++) host.append(s('path', { d: `M${k * 80} 190 q20 -8 40 0 t40 0`, stroke: '#3b82c4', fill: 'none', 'stroke-width': 2 }));
      if (site.wires) {
        const wy = gy - site.maxH * ftpx;
        host.append(s('line', { x1: 0, x2: 360, y1: wy, y2: wy, stroke: '#333', 'stroke-width': 2 }), s('rect', { x: 330, y: wy - 6, width: 6, height: gy - wy + 6, fill: '#7a5c3a' }));
      }
      if (site.maxW < 30) {
        const half = (site.maxW / 2) * ftpx * 1.6;
        host.append(s('rect', { x: 0, y: 20, width: 180 - half, height: gy - 20, fill: '#9aa5b1' }), s('rect', { x: 180 + half, y: 20, width: 180 - half, height: gy - 20, fill: '#9aa5b1' }));
      }
      if (pick) {
        const t = TREES[pick];
        const h = t.h * ftpx, w = t.w * ftpx * 1.6, trunkH = Math.max(18, h * 0.35);
        const bad = why(site, t).length > 0;
        host.append(s('rect', { x: 177, y: gy - trunkH, width: 6, height: trunkH, fill: 'var(--bark)' }));
        host.append(s('ellipse', { cx: 180, cy: gy - trunkH - (h - trunkH) / 2, rx: w / 2, ry: (h - trunkH) / 2 + 4, fill: bad ? '#c9a24a' : 'var(--leaf)', opacity: 0.88, stroke: bad ? 'var(--bad)' : 'none', 'stroke-width': 2, 'stroke-dasharray': '5 4' }));
        host.append(s('text', { x: 180, y: 14, 'text-anchor': 'middle', 'font-size': 11, 'font-weight': 700 }, `${L(T('At maturity', '成熟时', 'Ketika matang'))}: ${t.h} ft × ${t.w} ft`));
      }
      siteBtns.replaceChildren(...SITES.map((x, i) => el('button', { type: 'button', class: i === si ? 'on' : null, onclick: () => { si = i; pick = null; draw(); explain(); } }, `${solved.has(x.id) ? '✓ ' : ''}${L(T('Site', '场地', 'Tapak'))} ${x.id}`)));
      cards.replaceChildren(...Object.entries(TREES).map(([k, t]) => el('button', { type: 'button', class: pick === k ? 'chip on' : 'chip', onclick: () => { pick = k; draw(); explain(); } }, `${k}. ${L(t.name)}`)));
    }
    function explain() {
      const site = SITES[si];
      const t = pick && TREES[pick];
      const problems = t ? why(site, t) : [];
      if (t && !problems.length) solved.add(site.id);
      ui.readout.replaceChildren(
        el('p', {}, el('b', {}, L(site.name)), ' — ', L(site.desc)),
        t ? el('p', {}, L(t.note)) : el('p', {}, L(T('Choose a tree below to see it at mature size.', '在下方选一棵树，看看它成熟时的大小。', 'Pilih pokok di bawah untuk melihat saiz matangnya.'))),
        t ? (problems.length ? el('ul', {}, problems.map(p => el('li', {}, L(p)))) : el('p', {}, el('span', { class: 'badge ok' }, L(T('Good match for this site', '与此场地匹配', 'Padanan baik untuk tapak ini'))))) : null,
        el('p', { class: 'hint' }, `${L(T('Sites solved', '已完成场地', 'Tapak selesai'))}: ${solved.size}/4`));
      if (solved.size === 4) ui.done();
      siteBtns.querySelectorAll('button').forEach((b, i) => { b.textContent = `${solved.has(SITES[i].id) ? '✓ ' : ''}${L(T('Site', '场地', 'Tapak'))} ${SITES[i].id}`; });
    }
    draw(); explain();
  },
};
