import { el, s, svg, seg, slider } from '../ui.js';
const T = (en, zh, ms) => ({ en, zh, ms });

export default {
  id: 'cable', ch: 9,
  title: T('Install a static cable', '安装静态拉索', 'Pasang kabel statik'),
  kind: T('Installation check', '安装检查', 'Semakan pemasangan'),
  mission: T('Cable a weak codominant union so every check passes.', '为薄弱的等势茎连接安装拉索，并通过所有检查。', 'Pasang kabel pada sambungan kodominan lemah supaya semua semakan lulus.'),
  caption: T('Guide rules for cable height, lag size, alignment, termination and tension.', '原书关于拉索高度、方头螺钉尺寸、对齐、端接与张力的规则。', 'Peraturan Panduan untuk ketinggian kabel, saiz lag, penjajaran, penamatan dan ketegangan.'),
  cite: [137, 138, 139, 140],
  extra: ['purdueSupport'],
  build(ui) {
    const { L } = ui;
    let h = 0.4, dia = 12, hw = 'lag', align = 'off', term = 'splice', tension = 'slack';
    const host = svg(360, 250, L(this.title));
    ui.stage.append(host);
    const ux = 180, uy = 200, tipY = 30, spread = 120;
    const stem = (side, f) => [ux + side * spread * f * f * 0.9 + side * 6, uy - (uy - tipY) * f];
    function draw() {
      host.replaceChildren(s('rect', { width: 360, height: 250, fill: 'var(--sky)' }));
      host.append(s('rect', { y: 232, width: 360, height: 18, fill: 'var(--soil)' }));
      host.append(s('path', { d: `M${ux - 14} 232 L${ux - 10} ${uy} L${ux + 10} ${uy} L${ux + 14} 232 Z`, fill: 'var(--bark)' }));
      for (const side of [-1, 1]) {
        let d = `M${ux + side * 2} ${uy}`;
        for (let f = 0.05; f <= 1.001; f += 0.05) { const [x, y] = stem(side, f); d += ` L${x} ${y}`; }
        host.append(s('path', { d, stroke: 'var(--bark)', 'stroke-width': 16 - 10 * 0.5, 'stroke-linecap': 'round', fill: 'none' }));
        const [tx, ty] = stem(side, 1);
        host.append(s('circle', { cx: tx, cy: ty + 4, r: 34, fill: 'var(--leaf)', opacity: 0.75 }));
      }
      // included bark crack at union
      host.append(s('path', { d: `M${ux} ${uy - 2} l0 -16`, stroke: '#2b1d12', 'stroke-width': 3 }));
      // 2/3 guide
      const gy = uy - (uy - tipY) * (2 / 3);
      host.append(s('line', { x1: 40, x2: 320, y1: gy, y2: gy, stroke: 'var(--ok)', 'stroke-dasharray': '5 4', opacity: 0.8 }));
      host.append(s('text', { x: 322, y: gy + 4, 'font-size': 10, 'font-weight': 700 }, '⅔'));
      // cable
      const [lx, ly] = stem(-1, h), [rx, ry] = stem(1, h);
      const sag = tension === 'slack' ? 18 : tension === 'tight' ? -2 : 1;
      host.append(s('path', { d: `M${lx} ${ly} Q${(lx + rx) / 2} ${ly + sag} ${rx} ${ry}`, stroke: '#4a4a4a', 'stroke-width': 2.5, fill: 'none' }));
      for (const [x, y, sd] of [[lx, ly, -1], [rx, ry, 1]]) {
        host.append(s('circle', { cx: x, cy: y, r: 5, fill: hw === 'lag' ? '#b0b0b0' : '#707070', stroke: '#333' }));
        if (align === 'off') host.append(s('line', { x1: x, y1: y, x2: x + sd * 4, y2: y + 12, stroke: '#333', 'stroke-width': 3 }));
        else host.append(s('line', { x1: x, y1: y, x2: x - sd * 12, y2: y, stroke: '#333', 'stroke-width': 3 }));
      }
      if (tension === 'tight') host.append(s('text', { x: ux, y: ly - 10, 'text-anchor': 'middle', 'font-size': 11, fill: 'var(--bad)', 'font-weight': 700 }, '⟵ ⟶'));
    }
    function explain() {
      const lagOk = hw !== 'lag' || dia <= 9;
      const checks = [
        [h >= 2 / 3, T('Cable at least ⅔ of the way from union to limb ends', '拉索位于从连接处到枝端至少 ⅔ 处', 'Kabel sekurang-kurangnya ⅔ jarak dari sambungan ke hujung dahan'), T('Move the cable higher, to at least the ⅔ line.', '把拉索往上移，至少到 ⅔ 线。', 'Alihkan kabel lebih tinggi, sekurang-kurangnya ke garis ⅔.')],
        [lagOk, T('Hardware suits the limb size', '五金适合枝条大小', 'Perkakasan sesuai dengan saiz dahan'), T('No lags in limbs over 8–10 in: use an eye bolt.', '超过 8–10 英寸的枝条不用方头螺钉：改用吊环螺栓。', 'Tiada lag pada dahan melebihi 8–10 in: guna bolt mata.')],
        [align === 'in', T('Hardware in line with the pull of the cable', '五金与拉索受力方向一致', 'Perkakasan sejajar dengan tarikan kabel'), T('Align the hardware with the cable’s pull.', '让五金对准拉索的拉力方向。', 'Jajarkan perkakasan dengan tarikan kabel.')],
        [term === 'grip', T('EHS cable ended with dead-end grips and thimbles', 'EHS 钢索用预绞式终端与套环端接', 'Kabel EHS ditamatkan dengan genggaman hujung mati dan sarung tali'), T('EHS is too stiff to splice: use dead-end grips with thimbles.', 'EHS 太硬不能编结：用预绞式终端加套环。', 'EHS terlalu keras untuk disambat: guna genggaman hujung mati dengan sarung tali.')],
        [tension === 'taut', T('Cable just taut', '拉索刚好绷紧', 'Kabel cukup tegang'), tension === 'slack' ? T('Too slack: the limbs can swing and shock-load the cable.', '太松：枝条会摆动并对拉索造成冲击荷载。', 'Terlalu kendur: dahan boleh berayun dan menghentak kabel.') : T('Too tight: the cable should be just taut.', '太紧：拉索应刚好绷紧。', 'Terlalu ketat: kabel patut cukup tegang sahaja.')],
      ];
      ui.readout.replaceChildren(el('ul', { class: 'checklist' }, checks.map(([ok, good, fix]) => el('li', {}, el('span', { class: `badge ${ok ? 'ok' : 'bad'}` }, ok ? '✓' : '✗'), ' ', L(ok ? good : fix)))),
        el('p', { class: 'hint' }, L(T('Support systems reduce risk but do not make a defective tree safe; inspect them regularly.', '支撑系统能降低风险，但不能让有缺陷的树变得安全；要定期检查。', 'Sistem sokongan mengurangkan risiko tetapi tidak menjadikan pokok cacat selamat; periksa dengan kerap.'))));
      if (checks.every(c => c[0])) ui.done();
    }
    const up = () => { draw(); explain(); };
    ui.controls.append(
      slider({ label: L(T('Cable height (union → tips)', '拉索高度（连接处 → 枝端）', 'Ketinggian kabel (sambungan → hujung)')), min: 0.1, max: 0.95, step: 0.05, value: h, fmt: v => `${Math.round(v * 100)}%`, onInput: v => { h = v; up(); } }),
      slider({ label: L(T('Limb diameter at anchor', '锚点处枝条直径', 'Diameter dahan di sauh')), min: 4, max: 16, value: dia, fmt: v => `${v} in (${Math.round(v * 2.54)} cm)`, onInput: v => { dia = v; up(); } }),
      el('div', { class: 'ctl' }, el('label', {}, L(T('Anchor hardware', '锚点五金', 'Perkakasan sauh'))), seg([['lag', L(T('Lag', '方头螺钉', 'Lag'))], ['bolt', L(T('Eye bolt (through)', '吊环螺栓（贯穿）', 'Bolt mata (tembus)'))]], hw, v => { hw = v; up(); }, 'seg full')),
      el('div', { class: 'ctl' }, el('label', {}, L(T('Hardware alignment', '五金对齐', 'Penjajaran perkakasan'))), seg([['off', L(T('Angled off the pull', '偏离拉力方向', 'Menyimpang dari tarikan'))], ['in', L(T('In line with the pull', '与拉力一致', 'Sejajar dengan tarikan'))]], align, v => { align = v; up(); }, 'seg full')),
      el('div', { class: 'ctl' }, el('label', {}, L(T('EHS termination', 'EHS 端接', 'Penamatan EHS'))), seg([['splice', L(T('Eye splice', '编结环眼', 'Sambat mata'))], ['grip', L(T('Dead-end grip + thimble', '预绞式终端 + 套环', 'Genggaman hujung mati + sarung tali'))]], term, v => { term = v; up(); }, 'seg full')),
      el('div', { class: 'ctl' }, el('label', {}, L(T('Tension', '张力', 'Ketegangan'))), seg([['slack', L(T('Slack', '松', 'Kendur'))], ['taut', L(T('Just taut', '刚好绷紧', 'Cukup tegang'))], ['tight', L(T('Very tight', '很紧', 'Sangat ketat'))]], tension, v => { tension = v; up(); }, 'seg full')));
    up();
  },
};
