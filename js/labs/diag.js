import { el, s, svg, shuffle } from '../ui.js';
const T = (en, zh, ms) => ({ en, zh, ms });

/* Each case is a little landscape: a grid of plants of three species
   (round = maple, triangle = conifer, square = elm), some damaged. */
const CASES = [
  { kind: 'abiotic', pattern: 'band', clue: T('Leaves browned on every kind of plant, in a strip right along the road edge. It snowed a lot this winter.', '路边一整条带上，各种植物的叶都变褐。今年冬天雪下得很多。', 'Daun menjadi perang pada semua jenis tumbuhan, dalam jalur di tepi jalan. Musim sejuk ini banyak salji.'),
    causes: [T('Deicing salt', '融雪盐', 'Garam penyah-ais'), T('Dutch elm disease', '荷兰榆树病', 'Penyakit elm Belanda'), T('Aphids', '蚜虫', 'Afid')], ans: 0 },
  { kind: 'biotic', pattern: 'elms', clue: T('Only the elms are wilting, a few more each month, scattered through the park. Other species look fine.', '只有榆树在萎蔫，每个月多几棵，零星分布在公园各处。其他树种都正常。', 'Hanya pokok elm yang layu, bertambah setiap bulan, bertaburan di taman. Spesies lain kelihatan baik.'),
    causes: [T('Vascular wilt (Dutch elm disease)', '维管束萎蔫病（荷兰榆树病）', 'Layu vaskular (penyakit elm Belanda)'), T('Drought', '干旱', 'Kemarau'), T('Herbicide drift', '除草剂飘移', 'Hanyutan racun rumpai')], ans: 0 },
  { kind: 'abiotic', pattern: 'side', clue: T('Cupped, twisted new leaves on all broadleaf plants on the downwind side of a lawn that was sprayed for weeds; conifers unaffected.', '草坪喷过除草剂后，下风处所有阔叶植物的新叶卷曲扭曲；针叶树没事。', 'Daun baharu berkerut dan berpintal pada semua tumbuhan berdaun lebar di sebelah bawah angin rumput yang disembur racun rumpai; konifer tidak terjejas.'),
    causes: [T('Growth-regulator herbicide (e.g., 2,4-D)', '生长调节型除草剂（如 2,4-D）', 'Racun rumpai pengawal atur (cth. 2,4-D)'), T('Leaf spot fungus', '叶斑病菌', 'Kulat bintik daun'), T('Borers', '蛀干害虫', 'Pengorek')], ans: 0 },
  { kind: 'biotic', pattern: 'maples', clue: T('Only the maples have sticky leaves covered with black, sooty film; the cars below are sticky too.', '只有枫树的叶片黏黏的，覆盖一层黑色煤灰状物；树下的车也黏黏的。', 'Hanya pokok maple yang daunnya melekit dan dilitupi lapisan hitam berjelaga; kereta di bawah juga melekit.'),
    causes: [T('Honeydew from sucking insects + sooty mold', '吸汁昆虫的蜜露 + 煤污病', 'Embun madu serangga penghisap + kulapuk jelaga'), T('Air pollution', '空气污染', 'Pencemaran udara'), T('Iron deficiency', '缺铁', 'Kekurangan besi')], ans: 0 },
  { kind: 'abiotic', pattern: 'one', clue: T('One tree planted last spring is thin and scorched; the others planted the same day are fine. No trunk flare is visible at the soil line.', '去年春天种的一棵树叶片稀疏焦枯；同一天种的其他树都正常。土面看不到根颈扩展部。', 'Satu pokok yang ditanam musim bunga lalu jarang dan hangus; yang lain ditanam hari yang sama baik. Tiada pangkal akar kelihatan di paras tanah.'),
    causes: [T('Planted too deep / water problem', '种太深／水分问题', 'Ditanam terlalu dalam / masalah air'), T('Cedar-apple rust', '雪松－苹果锈病', 'Karat cedar-epal'), T('Nematodes', '线虫', 'Nematod')], ans: 0 },
  { kind: 'abiotic', pattern: 'sw', clue: T('Long vertical bark cracks on the southwest side of several young, thin-barked trees after a cold, sunny winter.', '经过一个寒冷晴朗的冬天，几棵树皮薄的幼树西南面出现长条纵向树皮裂缝。', 'Rekahan kulit menegak panjang di sisi barat daya beberapa pokok muda berkulit nipis selepas musim sejuk yang dingin dan cerah.'),
    causes: [T('Sunscald / frost cracks', '日灼／冻裂', 'Selaran matahari / rekahan fros'), T('Woodpeckers', '啄木鸟', 'Burung belatuk'), T('Canker fungus spread by beetles', '甲虫传播的溃疡病菌', 'Kulat kanker disebar kumbang')], ans: 0 },
];

function grid(pattern) {
  const out = [];
  const sp = ['maple', 'conifer', 'elm'];
  for (let r = 0; r < 4; r++) for (let c = 0; c < 7; c++) {
    const kind = sp[(r * 7 + c * 2 + r) % 3];
    let bad = false;
    if (pattern === 'band') bad = r === 3;
    if (pattern === 'elms') bad = kind === 'elm' && (r * 3 + c) % 2 === 0;
    if (pattern === 'side') bad = c >= 4 && kind !== 'conifer';
    if (pattern === 'maples') bad = kind === 'maple';
    if (pattern === 'one') bad = r === 1 && c === 3;
    if (pattern === 'sw') bad = c >= 2 && c <= 4 && r === 1;
    out.push({ x: 30 + c * 44, y: 34 + r * 44, kind, bad });
  }
  return out;
}

export default {
  id: 'diag', ch: 10,
  title: T('Diagnosis detective', '诊断侦探', 'Detektif diagnosis'),
  kind: T('Read the pattern', '读懂分布模式', 'Baca corak'),
  mission: T('Solve 5 cases: abiotic or biotic, then the most likely cause.', '破解 5 个案例：先判断非生物或生物性，再选最可能的原因。', 'Selesaikan 5 kes: abiotik atau biotik, kemudian punca paling mungkin.'),
  caption: T('Guide on patterns of abnormality, abiotic and biotic disorders.', '原书关于异常分布模式、非生物与生物性病害的说明。', 'Panduan tentang corak keabnormalan, gangguan abiotik dan biotik.'),
  cite: [155, 156, 159, 160, 162, 163, 166, 168, 169],
  build(ui) {
    const { L } = ui;
    let k = 0, step = 0, solved = 0, msg = null;
    const host = svg(360, 220, L(this.title));
    ui.stage.append(host);
    const btns = el('div', { class: 'opts' });
    ui.controls.append(btns);
    function draw() {
      const c = CASES[k % CASES.length];
      host.replaceChildren(s('rect', { width: 360, height: 220, fill: '#dfeedd' }));
      if (c.pattern === 'band') host.append(s('rect', { y: 186, width: 360, height: 34, fill: '#8a8f96' }), s('text', { x: 10, y: 207, 'font-size': 10, fill: '#fff', style: 'fill:#fff' }, L(T('road', '道路', 'jalan'))));
      if (c.pattern === 'side') host.append(s('text', { x: 330, y: 20, 'font-size': 18, 'text-anchor': 'end' }, '💨 →'));
      if (c.pattern === 'sw') host.append(s('text', { x: 20, y: 212, 'font-size': 11, 'font-weight': 700 }, '☀ SW'));
      for (const p of grid(c.pattern)) {
        const fill = p.bad ? '#b8863b' : 'var(--leaf)';
        if (p.kind === 'maple') host.append(s('circle', { cx: p.x, cy: p.y, r: 14, fill }));
        if (p.kind === 'conifer') host.append(s('path', { d: `M${p.x} ${p.y - 16} L${p.x + 12} ${p.y + 12} L${p.x - 12} ${p.y + 12} Z`, fill }));
        if (p.kind === 'elm') host.append(s('rect', { x: p.x - 12, y: p.y - 12, width: 24, height: 24, rx: 6, fill }));
        if (p.bad && c.pattern === 'sw') host.append(s('line', { x1: p.x - 6, y1: p.y - 8, x2: p.x - 8, y2: p.y + 8, stroke: '#5a3a1a', 'stroke-width': 2 }));
      }
      host.append(s('text', { x: 350, y: 12, 'font-size': 9.5, 'text-anchor': 'end' }, `● ${L(T('maple', '枫', 'maple'))}  ▲ ${L(T('conifer', '针叶树', 'konifer'))}  ■ ${L(T('elm', '榆', 'elm'))}`));
    }
    function render() {
      const c = CASES[k % CASES.length];
      draw();
      c._ord = c._ord || shuffle([0, 1, 2]);
      const opts = step === 0 ? [['abiotic', T('Abiotic (non-living cause)', '非生物性（非生物原因）', 'Abiotik (punca bukan hidup)')], ['biotic', T('Biotic (living cause)', '生物性（生物原因）', 'Biotik (punca hidup)')]] : c._ord.map(i => [i, c.causes[i]]);
      btns.replaceChildren(...opts.map(([v, label], j) => el('button', { type: 'button', class: 'opt', onclick: () => answer(v) }, el('span', { class: 'letter' }, step === 0 ? '?' : 'ABC'[j]), el('span', {}, L(label)))));
      ui.readout.replaceChildren(el('p', {}, el('b', {}, `${L(T('Case', '案例', 'Kes'))} ${(k % CASES.length) + 1}: `), L(c.clue)), msg ? el('p', {}, msg) : null,
        el('p', { class: 'hint' }, `${step === 0 ? L(T('Step 1: what kind of cause?', '第一步：哪一类原因？', 'Langkah 1: jenis punca apa?')) : L(T('Step 2: most likely cause?', '第二步：最可能的原因？', 'Langkah 2: punca paling mungkin?'))} · ${L(T('Solved', '已破解', 'Selesai'))} ${solved}/5`));
    }
    function answer(v) {
      const c = CASES[k % CASES.length];
      if (step === 0) {
        if (v === c.kind) { step = 1; msg = el('span', { class: 'badge ok' }, v === 'abiotic' ? L(T('Yes — many species or a uniform/one-sided pattern points to a non-living cause.', '对，多物种或均匀／单侧的模式指向非生物原因。', 'Ya — banyak spesies atau corak seragam/sebelah menunjukkan punca bukan hidup.')) : L(T('Yes — one species, scattered and spreading, points to a living cause.', '对，单一物种、零星且扩散，指向生物原因。', 'Ya — satu spesies, bertaburan dan merebak, menunjukkan punca hidup.'))); }
        else msg = el('span', { class: 'badge bad' }, L(T('Look again at which species are hit and how the damage is laid out.', '再看看哪些树种受害、受害如何分布。', 'Lihat semula spesies yang terjejas dan susunan kerosakan.')));
      } else if (v === c.ans) {
        solved++; step = 0; k++;
        msg = el('span', { class: 'badge ok' }, `✓ ${L(c.causes[c.ans])}`);
        if (solved >= 5) ui.done();
      } else msg = el('span', { class: 'badge bad' }, L(T('Not the best fit for these clues.', '与线索不太吻合。', 'Bukan padanan terbaik untuk petunjuk ini.')));
      render();
    }
    render();
  },
};
