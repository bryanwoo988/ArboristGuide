import { el, s, svg, slider } from '../ui.js';
const T = (en, zh, ms) => ({ en, zh, ms });

const WALLS = [
  [1, T('Wall 1 — vertical', '第一道墙：纵向', 'Dinding 1 — menegak'), T('Plugs the vessels above and below the wound. The weakest wall, so decay runs furthest up and down the trunk.', '堵塞伤口上下方的导管。这是最弱的一道墙，所以腐朽沿树干上下扩散得最远。', 'Menyumbat salur di atas dan di bawah luka. Dinding paling lemah, jadi reput merebak paling jauh ke atas dan ke bawah batang.'), '#e0a030'],
  [2, T('Wall 2 — inward', '第二道墙：向内', 'Dinding 2 — ke dalam'), T('Dense latewood cells, charged with chemicals, slow decay moving toward the center.', '含化学物质的致密晚材细胞，减缓腐朽向中心推进。', 'Sel kayu lewat yang padat dan berisi bahan kimia memperlahankan reput yang bergerak ke tengah.'), '#d9622b'],
  [3, T('Wall 3 — lateral', '第三道墙：横向', 'Dinding 3 — sisi'), T('Activated ray cells slow decay spreading sideways around the trunk.', '被激活的射线细胞减缓腐朽沿树干横向扩散。', 'Sel jejari yang diaktifkan memperlahankan reput yang merebak ke sisi batang.'), '#8a4fd1'],
  [4, T('Wall 4 — the barrier zone', '第四道墙：障壁区', 'Dinding 4 — zon halangan'), T('New wood the cambium forms after the injury. The strongest wall: it keeps decay out of the wood formed later, but it is structurally weak.', '形成层在受伤后新形成的木材。最强的一道墙，把腐朽挡在之后形成的木材之外，但结构上较弱。', 'Kayu baharu yang dibentuk kambium selepas kecederaan. Dinding paling kuat: menghalang reput daripada kayu yang terbentuk kemudian, tetapi lemah dari segi struktur.'), '#2f9e5a'],
];

export default {
  id: 'codit', ch: 1,
  title: T('CODIT: walling off decay', 'CODIT：把腐朽隔离起来', 'CODIT: mengasingkan reput'),
  kind: T('Animated model', '动态模型', 'Model animasi'),
  mission: T('Run the decay, then tap the four walls from weakest to strongest.', '让腐朽扩散，再按从弱到强的顺序点出四道墙。', 'Jalankan reput, kemudian ketik empat dinding dari paling lemah ke paling kuat.'),
  caption: T('Shigo’s CODIT model as described in the Guide (Figure 1.22).', '原书所述 Shigo 的 CODIT 模型（图 1.22）。', 'Model CODIT Shigo seperti dalam Panduan (Rajah 1.22).'),
  cite: [14],
  build(ui) {
    const { L } = ui;
    let time = 0, vigor = 0.6, sel = null, playing = null;
    const order = [];
    const host = svg(360, 240, L(this.title));
    ui.stage.append(host);
    const play = el('button', { type: 'button', class: 'button small' }, '▶ ', L(T('Run decay', '让腐朽扩散', 'Jalankan reput')));
    play.addEventListener('click', () => {
      if (playing) return;
      time = 0;
      playing = setInterval(() => { time = Math.min(1, time + 0.02); draw(); if (time >= 1) { clearInterval(playing); playing = null; explain(); } }, 40);
    });
    const vig = slider({ label: L(T('Tree vitality', '树势', 'Kecergasan pokok')), min: 0.1, max: 1, step: 0.1, value: vigor, fmt: v => v >= 0.7 ? L(T('High', '强', 'Tinggi')) : v >= 0.4 ? L(T('Medium', '中', 'Sederhana')) : L(T('Low', '弱', 'Rendah')), onInput: v => { vigor = v; draw(); explain(); } });
    ui.controls.append(el('div', { class: 'btnrow' }, play), vig);

    function rates() {
      const k = 1.25 - vigor; // weaker tree → faster spread
      return { up: 95 * k, in: 30 * k, side: 0.55 * k };
    }
    function draw() {
      host.replaceChildren(s('rect', { width: 360, height: 240, fill: 'var(--fig-bg)' }));
      const r = rates();
      // --- longitudinal section (left)
      const lx = 20, lw = 120, top = 18, h = 200, wy = top + h / 2;
      host.append(s('rect', { x: lx, y: top, width: lw, height: h, rx: 6, fill: 'var(--sapwood)', stroke: 'var(--bark)', 'stroke-width': 6 }));
      const colH = r.up * time, depth = Math.min(lw * 0.8, r.in * time * 1.6 + 8);
      if (time > 0) {
        host.append(s('rect', { x: lx + lw - depth, y: wy - colH / 2 - 6, width: depth, height: colH + 12, rx: 8, fill: 'var(--decay)', opacity: 0.85 }));
        wall(1, s('g', {}, s('line', { x1: lx + lw - depth - 4, x2: lx + lw, y1: wy - colH / 2 - 8, y2: wy - colH / 2 - 8 }), s('line', { x1: lx + lw - depth - 4, x2: lx + lw, y1: wy + colH / 2 + 8, y2: wy + colH / 2 + 8 })));
        wall(2, s('line', { x1: lx + lw - depth - 4, x2: lx + lw - depth - 4, y1: wy - colH / 2 - 8, y2: wy + colH / 2 + 8 }));
        if (time > 0.15) wall(4, s('line', { x1: lx + lw + 4, x2: lx + lw + 4, y1: wy - colH / 2 - 14, y2: wy + colH / 2 + 14 }));
      }
      host.append(s('path', { d: `M${lx + lw + 3} ${wy - 9} l-14 9 l14 9 z`, fill: 'var(--bad)' }));
      host.append(s('text', { x: lx + lw / 2, y: top + h + 16, 'text-anchor': 'middle', 'font-size': 11 }, L(T('Lengthwise', '纵切面', 'Keratan memanjang'))));
      // --- cross-section (right)
      const cx = 262, cy = 112, R = 80;
      host.append(s('circle', { cx, cy, r: R, fill: 'var(--sapwood)', stroke: 'var(--bark)', 'stroke-width': 7 }));
      for (let i = 1; i < 6; i++) host.append(s('circle', { cx, cy, r: (R * i) / 6, fill: 'none', stroke: 'var(--bark-2)', opacity: 0.35 }));
      if (time > 0) {
        const half = Math.min(1.4, r.side * time + 0.12), d = Math.min(R - 10, r.in * time * 1.6 + 8);
        const a0 = -Math.PI / 2 - half, a1 = -Math.PI / 2 + half, ro = R - 4, ri = ro - d;
        const P = (rad, a) => `${cx + rad * Math.cos(a)} ${cy + rad * Math.sin(a)}`;
        host.append(s('path', { d: `M${P(ro, a0)} A${ro} ${ro} 0 0 1 ${P(ro, a1)} L${P(ri, a1)} A${ri} ${ri} 0 0 0 ${P(ri, a0)} Z`, fill: 'var(--decay)', opacity: 0.85 }));
        wall(2, s('path', { d: `M${P(ri - 3, a0)} A${ri - 3} ${ri - 3} 0 0 1 ${P(ri - 3, a1)}`, fill: 'none' }));
        wall(3, s('g', {}, s('line', { x1: cx + (ri - 3) * Math.cos(a0 - 0.05), y1: cy + (ri - 3) * Math.sin(a0 - 0.05), x2: cx + ro * Math.cos(a0 - 0.05), y2: cy + ro * Math.sin(a0 - 0.05) }), s('line', { x1: cx + (ri - 3) * Math.cos(a1 + 0.05), y1: cy + (ri - 3) * Math.sin(a1 + 0.05), x2: cx + ro * Math.cos(a1 + 0.05), y2: cy + ro * Math.sin(a1 + 0.05) })));
        if (time > 0.15) wall(4, s('circle', { cx, cy, r: R + 1, fill: 'none' }));
      }
      host.append(s('path', { d: `M${cx - 9} ${cy - R - 4} l9 16 l9 -16 z`, fill: 'var(--bad)' }));
      host.append(s('text', { x: cx, y: top + h + 16, 'text-anchor': 'middle', 'font-size': 11 }, L(T('Cross-section', '横切面', 'Keratan rentas'))));
    }
    function wall(n, node) {
      const W = WALLS[n - 1];
      const on = sel === n;
      node.setAttribute('stroke', W[3]);
      node.setAttribute('stroke-width', on ? 6 : 4);
      node.setAttribute('stroke-linecap', 'round');
      node.querySelectorAll?.('line,path,circle').forEach(c => { c.setAttribute('stroke', W[3]); c.setAttribute('stroke-width', on ? 6 : 4); c.setAttribute('fill', 'none'); });
      node.classList.add('hot');
      node.style.cursor = 'pointer';
      const hit = node.cloneNode(true);
      hit.setAttribute('stroke', 'transparent'); hit.setAttribute('stroke-width', 16);
      hit.querySelectorAll?.('line,path,circle').forEach(c => { c.setAttribute('stroke', 'transparent'); c.setAttribute('stroke-width', 16); });
      const g = s('g', { class: 'hot' }, node, hit);
      g.addEventListener('click', () => tap(n));
      host.append(g);
    }
    function tap(n) {
      sel = n;
      if (n === order.length + 1) order.push(n);
      else if (!order.includes(n)) { order.length = 0; if (n === 1) order.push(1); }
      draw(); explain();
      if (order.length === 4) ui.done();
    }
    function explain() {
      const W = sel ? WALLS[sel - 1] : null;
      ui.readout.replaceChildren(
        W ? el('div', {}, el('b', { style: `color:${W[3]}` }, L(W[1])), el('p', {}, L(W[2]))) : el('p', {}, L(time ? T('Decay has spread. Tap a colored wall to learn what stops it.', '腐朽已经扩散。点彩色的墙，看看是什么挡住了它。', 'Reput telah merebak. Ketik dinding berwarna untuk melihat apa yang menghalangnya.') : T('A branch was torn off (red arrow). Press “Run decay”.', '一根树枝被撕裂（红色箭头）。按「让腐朽扩散」。', 'Sebatang dahan tercabut (anak panah merah). Tekan “Jalankan reput”.'))),
        el('p', { class: 'hint' }, L(T('Your order', '你的顺序', 'Susunan anda')), ': ', order.length ? order.map(n => `W${n}`).join(' → ') : '—',
          ' · ', L(T('A weaker tree walls off decay more slowly.', '树势越弱，隔离腐朽越慢。', 'Pokok yang lemah mengasingkan reput dengan lebih perlahan.'))));
    }
    draw(); explain();
    return () => { order.length = 0; sel = null; time = 0; draw(); explain(); };
  },
};
