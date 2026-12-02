import { el, s, svg, seg, slider } from '../ui.js';
const T = (en, zh, ms) => ({ en, zh, ms });

export default {
  id: 'fell', ch: 15,
  title: T('Felling notch builder', '伐木缺口设计', 'Pembina takuk tebangan'),
  kind: T('Side and top views', '侧视与俯视', 'Pandangan sisi dan atas'),
  mission: T('Build an open-face notch with the right depth and hinge, and pick a safe retreat path.', '做出深度与铰链都正确的开口式缺口，并选出安全的撤退路线。', 'Bina takuk muka terbuka dengan kedalaman dan engsel yang betul, dan pilih laluan berundur yang selamat.'),
  caption: T('Guide rules of thumb for notch angle, notch depth, hinge length and thickness, and retreat paths.', '原书关于缺口角度、深度、铰链长度与厚度及撤退路线的经验法则。', 'Peraturan umum Panduan untuk sudut takuk, kedalaman takuk, panjang dan ketebalan engsel, dan laluan berundur.'),
  cite: [258, 259],
  build(ui) {
    const { L } = ui;
    let angle = 45, depth = 45, hinge = 15, path = 'back';
    const host = svg(360, 230, L(this.title));
    ui.stage.append(host);
    function draw() {
      host.replaceChildren(s('rect', { width: 360, height: 230, fill: 'var(--fig-bg)' }));
      // side view: trunk of diameter D, fall direction to the right
      const x0 = 30, D = 150, gy = 205, cutY = 150;
      host.append(s('rect', { x: x0, y: 20, width: D, height: gy - 20, fill: 'var(--sapwood)', stroke: 'var(--bark)', 'stroke-width': 4 }));
      host.append(s('rect', { y: gy, width: 210, height: 25, fill: 'var(--soil)' }));
      const nd = (depth / 100) * D; // notch depth from the face (right side)
      const face = x0 + D, apexX = face - nd;
      const half = angle * Math.PI / 180;
      const topRise = nd * Math.tan(half * 0.75), botDrop = nd * Math.tan(half * 0.25);
      host.append(s('path', { d: `M${face} ${cutY - topRise} L${apexX} ${cutY} L${face} ${cutY + botDrop} Z`, fill: 'var(--fig-bg)', stroke: 'var(--hot)', 'stroke-width': 2 }));
      const hw = (hinge / 100) * D;
      host.append(s('rect', { x: apexX - hw, y: cutY - 3, width: hw, height: 6, fill: 'var(--ok)' }));
      host.append(s('line', { x1: x0, y1: cutY, x2: apexX - hw, y2: cutY, stroke: 'var(--hot)', 'stroke-width': 2.5 }));
      host.append(s('text', { x: apexX - hw / 2, y: cutY + 20, 'text-anchor': 'middle', 'font-size': 10, 'font-weight': 700 }, L(T('hinge', '铰链', 'engsel'))));
      host.append(s('text', { x: face - nd / 2, y: cutY - topRise - 6, 'text-anchor': 'middle', 'font-size': 11, 'font-weight': 700 }, `${angle}°`));
      host.append(s('text', { x: x0 + D / 2, y: 14, 'text-anchor': 'middle', 'font-size': 10.5, 'font-weight': 700 }, `${L(T('Side view', '侧视', 'Pandangan sisi'))} → ${L(T('fall', '倒向', 'tumbang'))}`));
      // top view with retreat paths
      const cx = 285, cy = 110, r = 22;
      host.append(s('circle', { cx, cy, r, fill: 'var(--sapwood)', stroke: 'var(--bark)', 'stroke-width': 3 }));
      host.append(s('path', { d: `M${cx + r + 4} ${cy} l40 0 m-8 -6 l8 6 l-8 6`, stroke: 'var(--leaf)', 'stroke-width': 3, fill: 'none' }));
      const P = { back: 180, side: 90, diag: 135, fwd: 0 };
      for (const [k, deg] of Object.entries(P)) {
        const a = deg * Math.PI / 180, on = k === path;
        const x2 = cx + Math.cos(a) * 62, y2 = cy + Math.sin(a) * 62;
        host.append(s('line', { x1: cx + Math.cos(a) * (r + 4), y1: cy + Math.sin(a) * (r + 4), x2, y2, stroke: on ? 'var(--accent)' : 'var(--fig-ink)', 'stroke-width': on ? 3.5 : 1.2, opacity: on ? 1 : 0.35, 'stroke-dasharray': '5 4' }));
        if (on) host.append(s('circle', { cx: x2, cy: y2, r: 5, fill: 'var(--accent)' }));
      }
      host.append(s('text', { x: cx, y: 14, 'text-anchor': 'middle', 'font-size': 10.5, 'font-weight': 700 }, L(T('Top view: your retreat', '俯视：撤退路线', 'Pandangan atas: laluan berundur'))));
    }
    function explain() {
      const checks = [
        [angle >= 70, T('Open-face notch (70° or more)', '开口式缺口（70° 以上）', 'Takuk muka terbuka (70° atau lebih)'), T('A 45° conventional notch closes early; open it to 70° or more so the hinge steers longer.', '45° 的传统缺口太早闭合；开到 70° 以上，铰链才能更久控制倒向。', 'Takuk konvensional 45° tertutup awal; buka hingga 70° atau lebih supaya engsel mengemudi lebih lama.')],
        [depth <= 34 && depth >= 20, T('Notch depth one-third of the diameter or less', '缺口深度为直径的三分之一或以下', 'Kedalaman takuk satu pertiga diameter atau kurang'), depth > 34 ? T('Too deep: keep the notch to one-third of the diameter or less.', '太深：缺口深度应不超过直径的三分之一。', 'Terlalu dalam: hadkan takuk kepada satu pertiga diameter atau kurang.') : T('Very shallow: the hinge will be too long to break predictably.', '太浅：铰链会过长，难以按预期折断。', 'Terlalu cetek: engsel terlalu panjang untuk patah dengan teratur.')],
        [hinge >= 5 && hinge <= 10, T('Hinge 5–10% of the diameter', '铰链厚度为直径的 5–10%', 'Engsel 5–10% diameter'), hinge > 10 ? T('Hinge too thick: it will not bend and break as the notch closes.', '铰链太厚：缺口闭合时无法弯折断开。', 'Engsel terlalu tebal: ia tidak akan lentur dan patah apabila takuk tertutup.') : T('Hinge too thin: you lose control of the fall.', '铰链太薄：会失去对倒向的控制。', 'Engsel terlalu nipis: anda hilang kawalan tumbangan.')],
        [path === 'diag', T('Retreat 45° off the line opposite the fall', '向倒向反方向偏 45° 撤退', 'Berundur 45° dari garis bertentangan arah tumbang'), path === 'back' ? T('Straight back is where the butt can kick back.', '正后方是树干基部可能回弹的位置。', 'Lurus ke belakang ialah tempat pangkal boleh tersentak.') : path === 'fwd' ? T('Never retreat in the direction of fall.', '绝不能往倒向方向撤退。', 'Jangan berundur ke arah tumbang.') : T('Straight sideways keeps you too close to the stump.', '正侧方离树桩太近。', 'Terus ke sisi terlalu dekat dengan tunggul.')],
      ];
      ui.readout.replaceChildren(el('ul', { class: 'checklist' }, checks.map(([ok, good, fix]) => el('li', {}, el('span', { class: `badge ${ok ? 'ok' : 'bad'}` }, ok ? '✓' : '✗'), ' ', L(ok ? good : fix)))),
        el('p', { class: 'hint' }, L(T('Hinge length should be about 80% of the diameter. Very large trees may need a hinge of 5% or less.', '铰链长度应约为直径的 80%。很粗的树铰链厚度可能要 5% 或更少。', 'Panjang engsel patut kira-kira 80% diameter. Pokok sangat besar mungkin memerlukan engsel 5% atau kurang.'))));
      if (checks.every(c => c[0])) ui.done();
    }
    const up = () => { draw(); explain(); };
    ui.controls.append(
      slider({ label: L(T('Notch opening angle', '缺口开口角度', 'Sudut bukaan takuk')), min: 30, max: 90, step: 5, value: angle, fmt: v => `${v}°`, onInput: v => { angle = v; up(); } }),
      slider({ label: L(T('Notch depth (% of diameter)', '缺口深度（直径 %）', 'Kedalaman takuk (% diameter)')), min: 10, max: 60, value: depth, fmt: v => `${v}%`, onInput: v => { depth = v; up(); } }),
      slider({ label: L(T('Hinge thickness (% of diameter)', '铰链厚度（直径 %）', 'Ketebalan engsel (% diameter)')), min: 1, max: 25, value: hinge, fmt: v => `${v}%`, onInput: v => { hinge = v; up(); } }),
      el('div', { class: 'ctl' }, el('label', {}, L(T('Retreat path', '撤退路线', 'Laluan berundur'))), seg([['back', L(T('Straight back', '正后方', 'Lurus belakang'))], ['diag', L(T('45° back-side', '后侧 45°', '45° belakang-sisi'))], ['side', L(T('Sideways', '正侧方', 'Ke sisi'))], ['fwd', L(T('Toward fall', '朝倒向', 'Ke arah tumbang'))]], path, v => { path = v; up(); }, 'seg full')));
    up();
  },
};
