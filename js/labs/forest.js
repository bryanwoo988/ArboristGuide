import { el, s, svg } from '../ui.js';
const T = (en, zh, ms) => ({ en, zh, ms });

const SP = [
  { id: 'rm', name: T('Red maple', '红花槭', 'Maple merah'), sci: 'Acer rubrum', genus: 'Acer', fam: 'Sapindaceae', c: '#d1495b' },
  { id: 'nm', name: T('Norway maple', '挪威槭', 'Maple Norway'), sci: 'Acer platanoides', genus: 'Acer', fam: 'Sapindaceae', c: '#e8828f' },
  { id: 'ga', name: T('Green ash', '洋白蜡', 'Ash hijau'), sci: 'Fraxinus pennsylvanica', genus: 'Fraxinus', fam: 'Oleaceae', c: '#3d7ea6' },
  { id: 'tl', name: T('Japanese tree lilac', '日本丁香', 'Lilak pokok Jepun'), sci: 'Syringa reticulata', genus: 'Syringa', fam: 'Oleaceae', c: '#8ab6d6' },
  { id: 'hl', name: T('Honeylocust', '美国皂荚', 'Honeylocust'), sci: 'Gleditsia triacanthos', genus: 'Gleditsia', fam: 'Fabaceae', c: '#e8b923' },
  { id: 'kc', name: T('Kentucky coffeetree', '北美肥皂荚', 'Kentucky coffeetree'), sci: 'Gymnocladus dioicus', genus: 'Gymnocladus', fam: 'Fabaceae', c: '#c9a227' },
  { id: 'po', name: T('Pin oak', '沼生栎', 'Oak pin'), sci: 'Quercus palustris', genus: 'Quercus', fam: 'Fagaceae', c: '#6a994e' },
  { id: 'wo', name: T('Swamp white oak', '二色栎', 'Oak putih paya'), sci: 'Quercus bicolor', genus: 'Quercus', fam: 'Fagaceae', c: '#a7c957' },
  { id: 'li', name: T('Littleleaf linden', '心叶椴', 'Linden daun kecil'), sci: 'Tilia cordata', genus: 'Tilia', fam: 'Malvaceae', c: '#9c6644' },
  { id: 'ze', name: T('Japanese zelkova', '光叶榉', 'Zelkova Jepun'), sci: 'Zelkova serrata', genus: 'Zelkova', fam: 'Ulmaceae', c: '#7f5539' },
  { id: 'el', name: T('Hybrid elm', '杂交榆', 'Elm hibrid'), sci: 'Ulmus hybrid', genus: 'Ulmus', fam: 'Ulmaceae', c: '#b08968' },
  { id: 'gi', name: T('Ginkgo', '银杏', 'Ginkgo'), sci: 'Ginkgo biloba', genus: 'Ginkgo', fam: 'Ginkgoaceae', c: '#f4d35e' },
  { id: 'hb', name: T('Hackberry', '西方朴', 'Hackberry'), sci: 'Celtis occidentalis', genus: 'Celtis', fam: 'Cannabaceae', c: '#588157' },
  { id: 'tt', name: T('Tuliptree', '北美鹅掌楸', 'Tuliptree'), sci: 'Liriodendron tulipifera', genus: 'Liriodendron', fam: 'Magnoliaceae', c: '#43aa8b' },
];
const START = { rm: 34, nm: 12, ga: 22, hl: 14, po: 8, li: 10 };
const PESTS = [
  [T('Emerald ash borer', '白蜡窄吉丁', 'Pengorek ash zamrud'), 'Fraxinus'],
  [T('Asian longhorned beetle (favors maples)', '光肩星天牛（偏好槭树）', 'Kumbang tanduk panjang Asia (gemar maple)'), 'Acer'],
  [T('Dutch elm disease', '荷兰榆树病', 'Penyakit elm Belanda'), 'Ulmus'],
];

export default {
  id: 'forest', ch: 14,
  title: T('Street tree diversity planner', '行道树多样性规划', 'Perancang kepelbagaian pokok jalan'),
  kind: T('100 street trees', '100 棵行道树', '100 pokok jalan'),
  mission: T('Rebalance 100 street trees to meet the 10–20–30 guideline.', '重新调配 100 棵行道树，符合 10–20–30 准则。', 'Imbangkan semula 100 pokok jalan untuk memenuhi garis panduan 10–20–30.'),
  caption: T('Guide guideline: ≤30% of a family, ≤20% of a genus, ≤10% of a species; Dutch elm disease lesson.', '原书准则：同科 ≤30%、同属 ≤20%、同种 ≤10%；荷兰榆树病的教训。', 'Garis panduan Panduan: ≤30% famili, ≤20% genus, ≤10% spesies; pengajaran penyakit elm Belanda.'),
  cite: [242],
  build(ui) {
    const { L } = ui;
    const n = Object.fromEntries(SP.map(x => [x.id, START[x.id] || 0]));
    const host = svg(360, 200, L(this.title));
    ui.stage.append(host);
    const list = el('div', { class: 'forestlist' });
    ui.controls.append(list);
    const total = () => SP.reduce((a, x) => a + n[x.id], 0);
    const share = key => { const m = {}; for (const x of SP) m[x[key]] = (m[x[key]] || 0) + n[x.id]; return m; };
    function draw() {
      host.replaceChildren(s('rect', { width: 360, height: 200, fill: 'var(--fig-bg)' }));
      host.append(s('rect', { y: 92, width: 360, height: 16, fill: '#9aa0a6' }), s('rect', { y: 99, width: 360, height: 2, fill: '#f4f4f4', 'stroke-dasharray': '8 6' }));
      const order = SP.flatMap(x => Array(n[x.id]).fill(x));
      order.forEach((x, i) => {
        const row = Math.floor(i / 25), col = i % 25;
        const y = row < 2 ? 20 + row * 34 : 126 + (row - 2) * 34;
        host.append(s('circle', { cx: 16 + col * 13.6, cy: y + 10, r: 6.2, fill: x.c }));
      });
      host.append(s('text', { x: 354, y: 196, 'text-anchor': 'end', 'font-size': 10 }, `${total()} / 100`));
    }
    function row(x) {
      const out = el('output', {}, String(n[x.id]));
      const b = (d, label) => el('button', { type: 'button', class: 'chip', 'aria-label': `${label} ${L(x.name)}`, onclick: () => { n[x.id] = Math.max(0, n[x.id] + d); out.textContent = String(n[x.id]); update(); } }, label);
      return el('div', { class: 'frow' }, el('i', { style: `background:${x.c}` }), el('span', {}, L(x.name), el('small', { class: 'muted' }, ` ${x.sci} · ${x.fam}`)), b(-1, '−'), out, b(1, '+'));
    }
    list.replaceChildren(...SP.map(row));
    function update() {
      draw();
      const tot = total();
      const sp = Object.fromEntries(SP.map(x => [x.id, n[x.id]]));
      const ge = share('genus'), fa = share('fam');
      const pct = v => tot ? Math.round((100 * v) / tot) : 0;
      const worst = (m, lim) => Object.entries(m).filter(([, v]) => pct(v) > lim).map(([k, v]) => `${k} ${pct(v)}%`);
      const badS = worst(Object.fromEntries(SP.map(x => [L(x.name), sp[x.id]])), 10), badG = worst(ge, 20), badF = worst(fa, 30);
      const checks = [
        [tot === 100, T('Exactly 100 trees', '刚好 100 棵', 'Tepat 100 pokok'), T(`Total is ${tot}; adjust to 100.`, `目前共 ${tot} 棵，请调整为 100。`, `Jumlah ${tot}; laraskan kepada 100.`)],
        [!badS.length, T('No species over 10%', '没有任何种超过 10%', 'Tiada spesies melebihi 10%'), T(`Species over 10%: ${badS.join(', ')}`, `超过 10% 的种：${badS.join('、')}`, `Spesies melebihi 10%: ${badS.join(', ')}`)],
        [!badG.length, T('No genus over 20%', '没有任何属超过 20%', 'Tiada genus melebihi 20%'), T(`Genus over 20%: ${badG.join(', ')}`, `超过 20% 的属：${badG.join('、')}`, `Genus melebihi 20%: ${badG.join(', ')}`)],
        [!badF.length, T('No family over 30%', '没有任何科超过 30%', 'Tiada famili melebihi 30%'), T(`Family over 30%: ${badF.join(', ')}`, `超过 30% 的科：${badF.join('、')}`, `Famili melebihi 30%: ${badF.join(', ')}`)],
      ];
      ui.readout.replaceChildren(
        el('ul', { class: 'checklist' }, checks.map(([ok, good, fix]) => el('li', {}, el('span', { class: `badge ${ok ? 'ok' : 'bad'}` }, ok ? '✓' : '✗'), ' ', L(ok ? good : fix)))),
        el('p', {}, el('b', {}, L(T('If a pest arrived:', '如果有害生物来袭：', 'Jika perosak tiba:'))), ' ', PESTS.map(([name, g]) => `${L(name)} −${pct(ge[g] || 0)}%`).join(' · ')),
        el('p', { class: 'hint' }, L(T('Species are real street trees, but the starting mix is invented for practice.', '树种都是真实的行道树，但起始组合是为练习而虚构的。', 'Spesies ialah pokok jalan sebenar, tetapi campuran permulaan direka untuk latihan.'))));
      if (checks.every(c => c[0])) ui.done();
    }
    update();
  },
};
