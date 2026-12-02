import { el, s, svg, seg, slider } from '../ui.js';
const T = (en, zh, ms) => ({ en, zh, ms });

const PARTS = [
  ['bark', T('Outer bark', '外树皮', 'Kulit luar'), T('Dead protective layer made by the cork cambium. It shields the living tissue inside from injury, drying out and pests.', '由木栓形成层产生的死组织保护层，保护内部活组织免受损伤、干燥和虫害。', 'Lapisan pelindung mati yang dihasilkan kambium gabus. Melindungi tisu hidup di dalam daripada kecederaan, kekeringan dan perosak.')],
  ['phloem', T('Phloem (inner bark)', '韧皮部（内树皮）', 'Floem (kulit dalam)'), T('Living tissue that carries sugars from leaves (sources) to where they are used or stored (sinks). Girdle it and the roots starve.', '活组织，把糖从叶片（源）运到使用或储存的部位（库）。环剥它，根就会饿死。', 'Tisu hidup yang membawa gula dari daun (sumber) ke tempat ia digunakan atau disimpan (sinki). Gelang ia dan akar akan kebuluran.')],
  ['cambium', T('Vascular cambium', '维管形成层', 'Kambium vaskular'), T('A sheet only a few cells thick. It divides to make xylem inward and phloem outward: the reason trunks get thicker every year.', '只有几层细胞厚的组织，向内分裂出木质部、向外分裂出韧皮部，这就是树干年年变粗的原因。', 'Lapisan setebal beberapa sel sahaja. Ia membahagi untuk menghasilkan xilem ke dalam dan floem ke luar: sebab batang menebal setiap tahun.')],
  ['sapwood', T('Sapwood (xylem)', '边材（木质部）', 'Gubal (xilem)'), T('The outer, still-conducting wood. It moves water and minerals up, stores starch and supports the tree.', '外层、仍在输导的木材。向上输送水和矿物质，储存淀粉，并支撑树体。', 'Kayu luar yang masih mengalir. Ia menggerakkan air dan mineral ke atas, menyimpan kanji dan menyokong pokok.')],
  ['heartwood', T('Heartwood', '心材', 'Teras'), T('Older central wood that no longer conducts water. It still holds the tree up and often contains protective chemicals.', '较老的中心木材，不再输水，但仍支撑树体，常含有保护性化学物质。', 'Kayu tengah yang lebih tua dan tidak lagi mengalirkan air. Masih menyokong pokok dan sering mengandungi bahan kimia pelindung.')],
  ['rays', T('Rays', '射线', 'Jejari'), T('Living ribbons of cells running from the center outward. They move materials sideways, store food, and form Wall 3 in CODIT.', '从中心向外延伸的活细胞带，负责横向运输、储存养分，也是 CODIT 的第三道墙。', 'Jaluran sel hidup dari tengah ke luar. Menggerakkan bahan ke sisi, menyimpan makanan, dan membentuk Dinding 3 dalam CODIT.')],
  ['pith', T('Pith', '髓', 'Empulur'), T('The small core of primary tissue left from when the stem first grew in length.', '茎最初伸长时留下的初生组织小核心。', 'Teras kecil tisu primer yang tinggal sejak batang mula memanjang.')],
];

export default {
  id: 'trunk', ch: 1,
  title: T('Inside a trunk', '树干里面有什么', 'Di dalam batang pokok'),
  kind: T('Tap to explore', '点击探索', 'Ketik untuk meneroka'),
  mission: T('Find all 7 parts of the trunk, then grow the tree to 30 years.', '找出树干的全部 7 个部分，再把树养到 30 岁。', 'Cari kesemua 7 bahagian batang, kemudian besarkan pokok hingga 30 tahun.'),
  caption: T('Guide Figures 1.2–1.6 and text on xylem, phloem, cambium and porosity.', '原书图 1.2–1.6 及木质部、韧皮部、形成层与孔性的说明。', 'Rajah 1.2–1.6 Panduan serta teks tentang xilem, floem, kambium dan keliangan.'),
  cite: [3, 4, 5],
  build(ui) {
    const { L } = ui;
    let age = 12, wood = 'ring', sel = null;
    const found = new Set();
    const host = svg(360, 250, L(this.title));
    ui.stage.append(host);
    const cx = 130, cy = 125;
    function draw() {
      host.replaceChildren();
      const R = 70 + age * 1.2; // outer radius grows with age
      const bark = 9, phl = 6, cam = 2.2;
      const wR = R - bark - phl - cam;
      const heartR = wR * (age > 8 ? 0.55 : 0.15);
      const hot = (id, node) => { node.classList.add('hot'); node.dataset.part = id; if (sel && sel !== id) node.classList.add('dim'); node.addEventListener('click', () => pick(id)); return node; };
      host.append(s('rect', { width: 360, height: 250, fill: 'var(--fig-bg)' }));
      host.append(hot('bark', s('circle', { cx, cy, r: R, fill: 'var(--bark)' })));
      host.append(hot('phloem', s('circle', { cx, cy, r: R - bark, fill: 'var(--phloem)' })));
      host.append(hot('cambium', s('circle', { cx, cy, r: R - bark - phl, fill: 'var(--cambium)' })));
      host.append(hot('sapwood', s('circle', { cx, cy, r: wR, fill: 'var(--sapwood)' })));
      host.append(hot('heartwood', s('circle', { cx, cy, r: heartR, fill: 'var(--heartwood)' })));
      // annual rings (one per year), with vessels showing porosity
      const g = s('g', { 'pointer-events': 'none' });
      for (let y = 1; y <= age; y++) {
        const r = (wR * y) / age;
        g.append(s('circle', { cx, cy, r, fill: 'none', stroke: 'var(--bark-2)', 'stroke-width': 0.8, opacity: 0.55 }));
        if (wood !== 'conifer') {
          const inner = (wR * (y - 1)) / age;
          const n = Math.max(6, Math.round(r / 3));
          for (let k = 0; k < n; k++) {
            const a = (k / n) * Math.PI * 2 + y;
            const rr = wood === 'ring' ? inner + 1.2 : inner + ((k % 3) + 1) * (r - inner) / 4;
            const size = wood === 'ring' ? 1.4 : 0.7;
            g.append(s('circle', { cx: cx + rr * Math.cos(a), cy: cy + rr * Math.sin(a), r: size, fill: 'var(--bark)', opacity: 0.7 }));
          }
        }
      }
      host.append(g);
      const rays = s('g', {});
      for (let k = 0; k < 14; k++) {
        const a = (k / 14) * Math.PI * 2;
        rays.append(s('line', { x1: cx + 4 * Math.cos(a), y1: cy + 4 * Math.sin(a), x2: cx + (R - bark) * Math.cos(a), y2: cy + (R - bark) * Math.sin(a), stroke: 'var(--bark-2)', 'stroke-width': 1.2, opacity: 0.8 }));
      }
      // wide invisible hit area for rays
      for (let k = 0; k < 14; k++) {
        const a = (k / 14) * Math.PI * 2;
        rays.append(s('line', { x1: cx + 10 * Math.cos(a), y1: cy + 10 * Math.sin(a), x2: cx + wR * Math.cos(a), y2: cy + wR * Math.sin(a), stroke: 'transparent', 'stroke-width': 7 }));
      }
      host.append(hot('rays', rays));
      host.append(hot('pith', s('circle', { cx, cy, r: 4, fill: 'var(--pith)' })));
      // legend
      PARTS.forEach(([id, name], i) => {
        const y = 22 + i * 30;
        const row = s('g', { class: 'hot', transform: `translate(250 ${y})` });
        row.addEventListener('click', () => pick(id));
        row.append(s('rect', { x: -6, y: -14, width: 112, height: 24, rx: 8, fill: sel === id ? 'var(--surface-2)' : 'transparent', stroke: sel === id ? 'var(--accent)' : 'none' }));
        row.append(s('text', { x: 0, y: 3, 'font-size': 11.5, 'font-weight': found.has(id) ? 700 : 400 }, (found.has(id) ? '✓ ' : '○ ') + L(name).replace(/ \(.+\)/, '').replace(/（.+）/, '')));
        host.append(row);
      });
      host.append(s('text', { x: cx, y: 244, 'text-anchor': 'middle', 'font-size': 11, opacity: 0.75 }, `${age} ${L(T('years', '年', 'tahun'))} · ${L(T('one ring per year', '一年一圈', 'satu gelang setahun'))}`));
    }
    function pick(id) {
      sel = sel === id ? null : id;
      if (sel) found.add(sel);
      draw();
      explain();
    }
    function explain() {
      const p = PARTS.find(x => x[0] === sel);
      const prog = `${found.size}/7`;
      ui.readout.replaceChildren(p ? el('div', {}, el('b', {}, L(p[1])), el('p', {}, L(p[2]))) : el('p', {}, L(T('Tap any layer of the trunk, or a name on the right.', '点树干的任意一层，或右侧的名称。', 'Ketik mana-mana lapisan batang, atau nama di sebelah kanan.'))),
        el('p', { class: 'hint' }, `${L(T('Found', '已找到', 'Dijumpai'))}: ${prog}`, wood !== 'ring' ? '' : '', ' · ', L(WOOD[wood])));
      if (found.size === 7 && age >= 30) ui.done();
    }
    const WOOD = {
      ring: T('Ring-porous (e.g., oak): big vessels in early wood, small ones later.', '环孔材（如栎树）：早材导管大，晚材导管小。', 'Berliang gelang (cth. oak): salur besar dalam kayu awal, kecil kemudian.'),
      diffuse: T('Diffuse-porous (e.g., beech): vessels of even size all season.', '散孔材（如山毛榉）：整季导管大小均匀。', 'Berliang resap (cth. beech): salur sama saiz sepanjang musim.'),
      conifer: T('Conifer: no vessels at all (nonporous); tracheids carry water.', '针叶树：完全没有导管（无孔材），由管胞输水。', 'Konifer: tiada salur langsung (tak berliang); trakeid membawa air.'),
    };
    ui.controls.append(
      seg([['ring', L(T('Ring-porous', '环孔材', 'Berliang gelang'))], ['diffuse', L(T('Diffuse-porous', '散孔材', 'Berliang resap'))], ['conifer', L(T('Conifer', '针叶树', 'Konifer'))]], wood, v => { wood = v; draw(); explain(); }, 'seg full'),
      slider({ label: L(T('Tree age', '树龄', 'Umur pokok')), min: 3, max: 40, value: age, fmt: v => `${v} ${L(T('years', '年', 'tahun'))}`, onInput: v => { age = v; draw(); explain(); } }));
    draw(); explain();
    return () => { found.clear(); sel = null; age = 12; draw(); explain(); };
  },
};
