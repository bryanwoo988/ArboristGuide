import { el, s, svg } from '../ui.js';
const T = (en, zh, ms) => ({ en, zh, ms });

const HAZ = [
  { id: 'wire', x: 300, y: 52, r: 26, name: T('Power line near the crown', '树冠旁的电线', 'Talian elektrik berhampiran silara'), why: T('Treat every conductor as energized; climb on the side away from it.', '把所有导线都视为带电；从远离电线的一侧上树。', 'Anggap setiap konduktor bertenaga; panjat di sisi yang jauh.') },
  { id: 'hanger', x: 112, y: 72, r: 20, name: T('Broken hanging branch', '断裂悬挂的枝条', 'Dahan patah tergantung'), why: T('Large dead or broken branches can fall on you or the crew.', '粗大的枯枝或断枝可能掉落砸到你或同伴。', 'Dahan mati atau patah yang besar boleh jatuh menimpa anda atau kru.') },
  { id: 'conk', x: 170, y: 214, r: 18, name: T('Fungal conk at the root crown', '根颈处的真菌子实体', 'Konk kulat di mahkota akar'), why: T('Check the root crown: decay there can mean the whole tree is unstable.', '检查根颈：那里有腐朽可能表示整棵树不稳。', 'Periksa mahkota akar: reput di situ boleh bermakna seluruh pokok tidak stabil.') },
  { id: 'wasp', x: 222, y: 128, r: 16, name: T('Wasp nest', '胡蜂窝', 'Sarang tebuan'), why: T('Stinging insects are a real hazard aloft; plan around them.', '螫人昆虫在树上是真正的危险，要事先规划避开。', 'Serangga penyengat bahaya sebenar di atas; rancang untuk mengelak.') },
  { id: 'crack', x: 172, y: 132, r: 16, name: T('Cracked codominant union', '开裂的等势茎连接', 'Sambungan kodominan retak'), why: T('A split union may fail under your weight; never tie in to it.', '开裂的连接可能承受不住你的体重；绝不可系挂在上面。', 'Sambungan terbelah boleh gagal di bawah berat anda; jangan ikat padanya.') },
];
const TIE = [
  { id: 'A', x: 150, y: 48, ok: true, note: T('High, sound crotch on the side away from the wires: good — the higher the tie-in, the farther out you can work.', '高处、健全、远离电线一侧的枝杈：很好，系挂点越高，能工作的范围越远。', 'Celah tinggi dan kukuh di sisi jauh dari wayar: baik — semakin tinggi ikatan, semakin jauh anda boleh bekerja.') },
  { id: 'B', x: 236, y: 60, ok: false, note: T('A slip here would swing you toward the power line.', '在这里一滑，就会荡向电线。', 'Tergelincir di sini akan menghayunkan anda ke arah talian elektrik.') },
  { id: 'C', x: 172, y: 150, ok: false, note: T('This is the cracked union, and it is below most of the work.', '这正是开裂的连接处，而且低于大部分作业位置。', 'Ini sambungan yang retak, dan ia di bawah kebanyakan kerja.') },
];

export default {
  id: 'climb', ch: 16,
  title: T('Pre-climb inspection', '攀爬前检查', 'Pemeriksaan sebelum panjat'),
  kind: T('Spot the hazards', '找出危险', 'Cari bahaya'),
  mission: T('Find all 5 hazards, then choose a safe tie-in point.', '找出全部 5 个危险，再选出安全的系挂点。', 'Cari kesemua 5 bahaya, kemudian pilih titik ikatan yang selamat.'),
  caption: T('Guide pre-climb inspection and tie-in guidance.', '原书关于攀爬前检查与系挂点的指引。', 'Panduan pemeriksaan sebelum panjat dan titik ikatan.'),
  cite: [280, 283, 286],
  build(ui) {
    const { L } = ui;
    const found = new Set();
    let tie = null, msg = null;
    const host = svg(360, 240, L(this.title));
    ui.stage.append(host);
    function draw() {
      host.replaceChildren(s('rect', { width: 360, height: 240, fill: 'var(--sky)' }));
      host.append(s('rect', { y: 222, width: 360, height: 18, fill: '#7fb069' }));
      // utility pole and wire
      host.append(s('rect', { x: 336, y: 30, width: 6, height: 192, fill: '#7a5c3a' }), s('path', { d: 'M260 40 Q300 52 342 36', stroke: '#333', 'stroke-width': 2, fill: 'none' }), s('line', { x1: 0, y1: 44, x2: 120, y2: 30, stroke: 'transparent' }));
      host.append(s('path', { d: 'M180 46 Q 230 40 262 40', stroke: '#333', 'stroke-width': 2, fill: 'none' }));
      // tree
      host.append(s('path', { d: 'M160 222 L164 140 L176 140 L182 222 Z', fill: 'var(--bark)' }));
      host.append(s('path', { d: 'M166 142 Q150 100 146 48 M174 142 Q200 100 232 60', stroke: 'var(--bark)', 'stroke-width': 10, fill: 'none', 'stroke-linecap': 'round' }));
      host.append(s('ellipse', { cx: 140, cy: 56, rx: 52, ry: 36, fill: 'var(--leaf)', opacity: 0.82 }), s('ellipse', { cx: 236, cy: 64, rx: 46, ry: 32, fill: 'var(--leaf)', opacity: 0.82 }));
      // hazards drawn
      host.append(s('path', { d: 'M150 80 L104 70 M112 72 L100 96', stroke: '#8b7d6b', 'stroke-width': 5, 'stroke-linecap': 'round' }));
      host.append(s('path', { d: 'M162 214 q8 -14 20 0 z', fill: '#c8a24a', stroke: '#6e4f33' }));
      host.append(s('ellipse', { cx: 222, cy: 128, rx: 8, ry: 10, fill: '#b9a37a', stroke: '#6e5a3a' }), s('path', { d: 'M222 118 v-8', stroke: '#6e5a3a', 'stroke-width': 1.5 }));
      host.append(s('path', { d: 'M170 142 l2 -8 l-3 -6 l3 -6', stroke: '#1d140d', 'stroke-width': 2.2, fill: 'none' }));
      // found markers
      for (const h of HAZ) if (found.has(h.id)) host.append(s('circle', { cx: h.x, cy: h.y, r: h.r, fill: 'none', stroke: 'var(--bad)', 'stroke-width': 3 }));
      // tie-in candidates (only after hazards found)
      if (found.size === HAZ.length) for (const t of TIE) {
        const g = s('g', { class: 'hot' });
        g.append(s('circle', { cx: t.x, cy: t.y, r: 11, fill: tie === t.id ? 'var(--accent)' : '#fff', stroke: 'var(--accent)', 'stroke-width': 2.5 }));
        g.append(s('text', { x: t.x, y: t.y + 4, 'text-anchor': 'middle', 'font-size': 11, 'font-weight': 800, style: `fill:${tie === t.id ? '#fff' : 'var(--accent)'}` }, t.id));
        g.addEventListener('click', e => { e.stopPropagation(); tie = t.id; msg = t; draw(); explain(); });
        host.append(g);
      }
    }
    host.addEventListener('click', e => {
      const pt = host.createSVGPoint(); pt.x = e.clientX; pt.y = e.clientY;
      const p = pt.matrixTransform(host.getScreenCTM().inverse());
      const h = HAZ.find(z => (p.x - z.x) ** 2 + (p.y - z.y) ** 2 < (z.r + 6) ** 2);
      if (h) { found.add(h.id); msg = h; draw(); explain(); }
    });
    function explain() {
      ui.readout.replaceChildren(
        msg ? el('p', {}, el('b', {}, msg.name ? L(msg.name) : `${L(T('Tie-in', '系挂点', 'Ikatan'))} ${msg.id}`), ' — ', L(msg.why || msg.note)) : el('p', {}, L(T('Tap each hazard you can see in the tree and around it.', '点出树上与周围你看到的每一个危险。', 'Ketik setiap bahaya yang anda lihat pada pokok dan sekelilingnya.'))),
        el('p', { class: 'hint' }, `${L(T('Hazards found', '已找到危险', 'Bahaya dijumpai'))}: ${found.size}/${HAZ.length}`, found.size === HAZ.length ? ` · ${L(T('Now tap a tie-in point: A, B or C.', '现在点一个系挂点：A、B 或 C。', 'Sekarang ketik titik ikatan: A, B atau C.'))}` : ''));
      const t = TIE.find(x => x.id === tie);
      if (found.size === HAZ.length && t && t.ok) ui.done();
    }
    draw(); explain();
  },
};
