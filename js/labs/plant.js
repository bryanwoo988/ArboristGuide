import { el, s, svg, seg, slider } from '../ui.js';
const T = (en, zh, ms) => ({ en, zh, ms });

export default {
  id: 'plant', ch: 7,
  title: T('Plant it right', '把树种对', 'Tanam dengan betul'),
  kind: T('Planting simulator', '种植模拟', 'Simulasi penanaman'),
  mission: T('Get every check green: hole, depth, root flare, mulch, wrapping and staking.', '让每一项检查都变绿：种植穴、深度、根颈、覆盖、包装和立桩。', 'Jadikan semua semakan hijau: lubang, kedalaman, pangkal akar, sungkupan, balutan dan pancang.'),
  caption: T('Guide guidance on hole depth, trunk flare, mulch and staking; values on blank scan pages are flagged.', '原书关于种植深度、根颈、覆盖物和立桩的指引；扫描档空白页上的数值已标注。', 'Panduan tentang kedalaman lubang, pangkal akar, sungkupan dan pancang; nilai pada halaman kosong imbasan ditandakan.'),
  cite: [60, 97, 98, 100, 101, 107, 108],
  extra: ['tagPlanting'],
  build(ui) {
    const { L } = ui;
    let width = 1, flare = -4, mulch = 7, gap = 0, wrap = 'on', stake = 'tight';
    const host = svg(360, 230, L(this.title));
    ui.stage.append(host);
    function draw() {
      host.replaceChildren(s('rect', { width: 360, height: 230, fill: 'var(--sky)' }));
      const gy = 140, cx = 180, ballW = 64, ballH = 46, px = 3; // 3 px per inch of flare
      const holeW = ballW * width, holeD = ballH + Math.max(0, -flare) * px;
      host.append(s('rect', { y: gy, width: 360, height: 90, fill: 'var(--soil)' }));
      host.append(s('path', { d: `M${cx - holeW / 2} ${gy} L${cx - ballW / 2} ${gy + holeD} L${cx + ballW / 2} ${gy + holeD} L${cx + holeW / 2} ${gy} Z`, fill: 'var(--soil-2)' }));
      const ballTop = gy - flare * px;
      host.append(s('path', { d: `M${cx - ballW / 2} ${ballTop} q0 ${ballH} ${ballW / 2} ${ballH} q${ballW / 2} 0 ${ballW / 2} ${-ballH} Z`, fill: '#6e4f33' }));
      if (wrap === 'on') {
        host.append(s('path', { d: `M${cx - ballW / 2} ${ballTop} q0 ${ballH} ${ballW / 2} ${ballH} q${ballW / 2} 0 ${ballW / 2} ${-ballH}`, fill: 'none', stroke: '#c9a46a', 'stroke-width': 4, 'stroke-dasharray': '6 3' }));
        host.append(s('path', { d: `M${cx - 6} ${ballTop - 2} h12`, stroke: '#9a9a9a', 'stroke-width': 3 }));
      }
      // trunk with flare
      host.append(s('path', { d: `M${cx - 6} ${ballTop - 110} L${cx - 6} ${ballTop - 8} Q${cx - 8} ${ballTop} ${cx - 16} ${ballTop + 2} L${cx + 16} ${ballTop + 2} Q${cx + 8} ${ballTop} ${cx + 6} ${ballTop - 8} L${cx + 6} ${ballTop - 110} Z`, fill: 'var(--bark)' }));
      host.append(s('circle', { cx, cy: ballTop - 120, r: 34, fill: 'var(--leaf)', opacity: 0.9 }));
      // flare marker
      host.append(s('circle', { cx: cx + 18, cy: ballTop, r: 3.5, fill: 'var(--hot)' }));
      host.append(s('text', { x: cx + 24, y: ballTop + 4, 'font-size': 10, 'font-weight': 700 }, L(T('trunk flare', '根颈', 'pangkal akar'))));
      // mulch
      if (mulch > 0) {
        const mh = mulch * 3;
        const inner = gap * 3 + 7;
        host.append(s('rect', { x: cx - 120, y: gy - mh, width: 120 - inner, height: mh, rx: 3, fill: '#a0703e', opacity: 0.9 }));
        host.append(s('rect', { x: cx + inner, y: gy - mh, width: 120 - inner, height: mh, rx: 3, fill: '#a0703e', opacity: 0.9 }));
        if (gap === 0) host.append(s('path', { d: `M${cx - 14} ${gy - mh} q14 ${-mh * 0.8} 28 0 z`, fill: '#a0703e' }));
      }
      // stakes
      if (stake !== 'none') {
        for (const sx of [cx - 46, cx + 46]) host.append(s('rect', { x: sx - 2, y: gy - 80, width: 4, height: 110, fill: '#b08b5e' }));
        const ty = stake === 'tight' ? ballTop - 100 : ballTop - 40;
        host.append(s('path', { d: `M${cx - 44} ${ty} L${cx - 6} ${ty + 2} M${cx + 6} ${ty + 2} L${cx + 44} ${ty}`, stroke: stake === 'tight' ? '#555' : '#3fae5a', 'stroke-width': stake === 'tight' ? 1.6 : 4, fill: 'none' }));
      }
      host.append(s('line', { x1: 0, x2: 360, y1: gy, y2: gy, stroke: 'var(--fig-ink)', 'stroke-dasharray': '4 3', opacity: 0.5 }));
      host.append(s('text', { x: 8, y: gy - 4, 'font-size': 10 }, L(T('grade', '地面', 'paras tanah'))));
    }
    function explain() {
      const checks = [
        [width >= 2 && width <= 3, T('Hole about 2–3 × the root-ball width', '种植穴约为土球宽的 2–3 倍', 'Lubang kira-kira 2–3 × lebar bola akar'), T('Widen the hole: roots grow out into loosened soil.', '把种植穴挖宽：根会往松土里长。', 'Lebarkan lubang: akar tumbuh ke tanah yang digemburkan.'), [100]],
        [flare >= 0 && flare <= 2, T('Trunk flare at or just above grade', '根颈与地面齐平或略高', 'Pangkal akar pada atau sedikit di atas paras tanah'), flare < 0 ? T('Too deep: buried flares lead to girdling roots and decline.', '太深：根颈被埋会导致环勒根与衰退。', 'Terlalu dalam: pangkal tertanam membawa akar menjerut dan kemerosotan.') : T('Too high: the root ball will dry out.', '太高：土球会干掉。', 'Terlalu tinggi: bola akar akan kering.'), [97, 98, 164]],
        [mulch >= 2 && mulch <= 4, T('Mulch 2–4 in deep', '覆盖物 2–4 英寸厚', 'Sungkupan 2–4 in dalam'), T('ISA: 2–3 in for new trees (2–4 in for established ones). Wider is better, deeper is not.', 'ISA：新植树 2–3 英寸（已定植 2–4 英寸）。铺宽较好，铺厚不好。', 'ISA: 2–3 in untuk pokok baharu (2–4 in untuk pokok mantap). Lebih lebar lebih baik, lebih dalam tidak.'), [60, 107]],
        [gap >= 1, T('Mulch-free ring of 1–2 in at the trunk', '树干周围留 1–2 英寸不铺', 'Gelang bebas sungkupan 1–2 in di batang'), T('No “mulch volcano”: keep mulch back from the trunk.', '不要堆成「覆盖物火山」：让覆盖物离开树干。', 'Tiada “gunung berapi sungkupan”: jauhkan sungkupan dari batang.'), [107, 165]],
        [wrap === 'off', T('Top of burlap, twine and wire removed', '已移除麻布、绳子和铁丝笼上部', 'Bahagian atas guni, tali dan dawai dibuang'), T('Remove materials that could girdle roots or trunk.', '移除可能环勒根或树干的材料。', 'Buang bahan yang boleh menjerut akar atau batang.'), [109]],
        [stake !== 'tight', T('No rigid, high staking', '没有僵硬的高位立桩', 'Tiada pancang tegar dan tinggi'), T('Stake only if needed (bare root, windy sites), low and loose with broad flexible ties; remove after the first year.', '只在需要时立桩（裸根苗、多风场地），位置低、绑得松，用宽而有弹性的绑带；一年后拆除。', 'Pancang hanya jika perlu (akar terdedah, tapak berangin), rendah dan longgar dengan pengikat lebar fleksibel; tanggalkan selepas tahun pertama.'), [108, 112]],
      ];
      ui.readout.replaceChildren(el('ul', { class: 'checklist' }, checks.map(([ok, good, fix, pages]) => el('li', {}, el('span', { class: `badge ${ok ? 'ok' : 'bad'}` }, ok ? '✓' : '✗'), ' ', L(ok ? good : fix), ' ', el('small', { class: 'muted' }, `(p. ${pages.join(', ')})`)))));
      if (checks.every(c => c[0])) ui.done();
    }
    const up = () => { draw(); explain(); };
    ui.controls.append(
      slider({ label: L(T('Hole width (× root ball)', '种植穴宽度（× 土球）', 'Lebar lubang (× bola akar)')), min: 1, max: 4, step: 0.5, value: width, fmt: v => `${v}×`, onInput: v => { width = v; up(); } }),
      slider({ label: L(T('Trunk flare vs. grade', '根颈相对地面高度', 'Pangkal akar berbanding paras tanah')), min: -6, max: 4, value: flare, fmt: v => `${v > 0 ? '+' : ''}${v} in`, onInput: v => { flare = v; up(); } }),
      slider({ label: L(T('Mulch depth', '覆盖物厚度', 'Kedalaman sungkupan')), min: 0, max: 10, value: mulch, fmt: v => `${v} in`, onInput: v => { mulch = v; up(); } }),
      slider({ label: L(T('Mulch gap from trunk', '覆盖物与树干距离', 'Jarak sungkupan dari batang')), min: 0, max: 6, value: gap, fmt: v => `${v} in`, onInput: v => { gap = v; up(); } }),
      el('div', { class: 'ctl' }, el('label', {}, L(T('Burlap & wire basket', '麻布与铁丝笼', 'Guni & bakul dawai'))), seg([['on', L(T('Left on', '保留', 'Dibiarkan'))], ['off', L(T('Top removed', '移除上部', 'Bahagian atas dibuang'))]], wrap, v => { wrap = v; up(); }, 'seg full')),
      el('div', { class: 'ctl' }, el('label', {}, L(T('Staking', '立桩', 'Pancang'))), seg([['tight', L(T('High & tight', '高而紧', 'Tinggi & ketat'))], ['loose', L(T('Low & loose', '低而松', 'Rendah & longgar'))], ['none', L(T('None', '不立桩', 'Tiada'))]], stake, v => { stake = v; up(); }, 'seg full')));
    up();
  },
};
