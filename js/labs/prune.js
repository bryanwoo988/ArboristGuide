import { el, s, svg, slider } from '../ui.js';
const T = (en, zh, ms) => ({ en, zh, ms });

export default {
  id: 'prune', ch: 8,
  title: T('Pruning cut lab', '修剪切口实验', 'Makmal potongan cantasan'),
  kind: T('Three-cut method', '三刀法', 'Kaedah tiga potongan'),
  mission: T('Remove the heavy limb in the right 3-cut order, then place the final cut just outside the branch collar.', '按正确的三刀顺序移除重枝，最后把切口放在枝领外侧。', 'Buang dahan berat mengikut susunan 3 potongan yang betul, kemudian letakkan potongan akhir di luar kolar dahan.'),
  caption: T('Guide on the branch collar, protection zone, flush cuts and the drop-cut method.', '原书关于枝领、保护区、平切与落枝切的说明。', 'Panduan tentang kolar dahan, zon perlindungan, potongan rata dan kaedah potongan jatuh.'),
  cite: [118, 119, 121, 291],
  build(ui) {
    const { L } = ui;
    let pos = 60, steps = [], torn = false;
    const host = svg(360, 240, L(this.title));
    ui.stage.append(host);
    // branch axis: from (110,160) at -32° (up-right)
    const ox = 110, oy = 160, ang = -32 * Math.PI / 180, ux = Math.cos(ang), uy = Math.sin(ang), nx = -uy, ny = ux;
    const P = (d, o = 0) => [ox + ux * d + nx * o, oy + uy * d + ny * o];
    const COLLAR = [0, 22]; // collar extends 0–22 px along axis
    function zone() { return pos < COLLAR[1] - 4 ? 'flush' : pos <= COLLAR[1] + 8 ? 'good' : 'stub'; }
    function draw() {
      host.replaceChildren(s('rect', { width: 360, height: 240, fill: 'var(--fig-bg)' }));
      // trunk
      host.append(s('rect', { x: 60, y: 0, width: 54, height: 240, fill: 'var(--bark-2)' }));
      for (let y = 10; y < 240; y += 22) host.append(s('path', { d: `M66 ${y} q8 6 0 12 M100 ${y + 8} q-6 6 0 12`, stroke: 'var(--bark)', fill: 'none', opacity: 0.6 }));
      const limbGone = steps.includes('top') && steps.indexOf('under') === 0;
      const stubLen = limbGone ? 70 : 230;
      // branch (with collar swelling)
      const r0 = 20, r1 = 13;
      const tip = steps.includes('final') ? Math.min(pos, stubLen) : stubLen;
      const pts = [];
      for (let d = 0; d <= tip; d += 4) { const swell = d < COLLAR[1] ? (COLLAR[1] - d) * 0.45 : 0; const r = Math.max(r1, r0 - d * 0.03) + swell; pts.push([d, r]); }
      const top = pts.map(([d, r]) => P(d, -r).join(' ')), bot = pts.slice().reverse().map(([d, r]) => P(d, r).join(' '));
      host.append(s('path', { d: `M${top.join(' L')} L${bot.join(' L')} Z`, fill: 'var(--bark-2)', stroke: 'var(--bark)', 'stroke-width': 1.2 }));
      // collar shading + bark ridge
      const c1 = P(0, -30), c2 = P(COLLAR[1], -r1 - 2), c3 = P(COLLAR[1], r1 + 2), c4 = P(0, 32);
      host.append(s('path', { d: `M${c1.join(' ')} Q${P(COLLAR[1] * 0.6, -r1 - 10).join(' ')} ${c2.join(' ')} L${c3.join(' ')} Q${P(COLLAR[1] * 0.6, r1 + 12).join(' ')} ${c4.join(' ')} Z`, fill: 'var(--phloem)', opacity: 0.45 }));
      const br = P(2, -24);
      host.append(s('path', { d: `M${br[0] - 16} ${br[1] - 16} Q${br[0] - 4} ${br[1] - 2} ${br[0] + 8} ${br[1] - 10}`, stroke: 'var(--bark)', 'stroke-width': 3, fill: 'none' }));
      host.append(s('text', { x: br[0] - 44, y: br[1] - 22, 'font-size': 10, 'font-weight': 700 }, L(T('branch bark ridge', '枝皮脊', 'rabung kulit dahan'))));
      const cl = P(COLLAR[1] / 2, 34);
      host.append(s('text', { x: cl[0] - 10, y: cl[1] + 12, 'font-size': 10, 'font-weight': 700 }, L(T('branch collar', '枝领', 'kolar dahan'))));
      // undercut / top cut marks
      if (steps.includes('under')) { const a = P(90, 14), b = P(90, 2); host.append(s('line', { x1: a[0], y1: a[1], x2: b[0], y2: b[1], stroke: 'var(--hot)', 'stroke-width': 3 })); }
      if (torn) {
        const t0 = P(COLLAR[1] + 10, 14);
        host.append(s('path', { d: `M${t0[0]} ${t0[1]} L${t0[0] - 20} ${t0[1] + 30} L${t0[0] - 34} ${t0[1] + 70} L${t0[0] - 28} ${t0[1] + 72} L${t0[0] - 12} ${t0[1] + 32} Z`, fill: 'var(--sapwood)', stroke: 'var(--bad)', 'stroke-width': 1.5 }));
      }
      if (!limbGone && steps.includes('top')) { const a = P(110, -18), b = P(110, 16); host.append(s('line', { x1: a[0], y1: a[1], x2: b[0], y2: b[1], stroke: 'var(--hot)', 'stroke-width': 3 })); }
      // cut guide (final cut position)
      const g1 = P(pos, -30), g2 = P(pos, 30);
      host.append(s('line', { x1: g1[0], y1: g1[1], x2: g2[0], y2: g2[1], stroke: { flush: 'var(--bad)', good: 'var(--ok)', stub: 'var(--warn)' }[zone()], 'stroke-width': 2.5, 'stroke-dasharray': '6 4' }));
      host.append(s('text', { x: g1[0] + 4, y: g1[1] - 4, 'font-size': 10, 'font-weight': 700 }, '✂'));
    }
    const btn = (id, label) => el('button', { type: 'button', class: 'button quiet small', onclick: () => act(id) }, label);
    const btns = el('div', { class: 'btnrow' },
      btn('under', `1 · ${L(T('Undercut', '下切', 'Potongan bawah'))}`),
      btn('top', `2 · ${L(T('Top cut (drops limb)', '上切（落枝）', 'Potongan atas (jatuhkan dahan)'))}`),
      btn('final', `3 · ${L(T('Final cut', '最后修切', 'Potongan akhir'))}`),
      el('button', { type: 'button', class: 'chip', onclick: () => { steps = []; torn = false; draw(); explain(); } }, '↺'));
    const sl = slider({ label: L(T('Final cut position', '最后切口位置', 'Kedudukan potongan akhir')), min: 2, max: 80, value: pos, fmt: v => ({ flush: L(T('Flush — into the collar', '平切：切进枝领', 'Rata — ke dalam kolar')), good: L(T('Just outside the collar', '枝领外侧', 'Betul-betul di luar kolar')), stub: L(T('Leaves a stub', '留下残桩', 'Tinggal tunggul')) }[v < COLLAR[1] - 4 ? 'flush' : v <= COLLAR[1] + 8 ? 'good' : 'stub']), onInput: v => { pos = v; draw(); explain(); } });
    ui.controls.append(btns, sl);
    let note = null;
    function act(id) {
      if (steps.includes(id) || torn) return;
      if (id === 'top' && !steps.includes('under')) { torn = true; note = T('Without the undercut, the falling limb tore the bark down the trunk.', '没有先下切，掉落的枝条把树皮沿树干撕裂了。', 'Tanpa potongan bawah, dahan yang jatuh mengoyakkan kulit ke bawah batang.'); }
      else if (id === 'final' && !steps.includes('top')) { torn = true; note = T('Cutting at the collar while the heavy limb is still attached tears the bark.', '重枝还连着时就在枝领处下刀，会撕裂树皮。', 'Memotong di kolar ketika dahan berat masih melekat mengoyakkan kulit.'); }
      else note = { under: T('Undercut made about a foot out: it stops bark tearing when the limb falls.', '在约一英尺外先下切：枝条掉落时树皮不会撕裂。', 'Potongan bawah kira-kira sekaki ke luar: menghalang kulit terkoyak apabila dahan jatuh.'), top: T('Top cut just outside the undercut: the limb dropped cleanly, leaving a short stub.', '在下切口外侧上切：枝条干净落下，留下短残桩。', 'Potongan atas di luar potongan bawah: dahan jatuh dengan bersih, meninggalkan tunggul pendek.'), final: null }[id];
      steps.push(id);
      draw(); explain();
    }
    function explain() {
      const z = zone();
      const zMsg = { flush: T('Flush cut: removes the branch collar and its protection zone, making a larger wound that is harder to close and lets decay in.', '平切：切掉了枝领和其中的保护区，伤口更大、更难闭合，腐朽容易侵入。', 'Potongan rata: membuang kolar dahan dan zon perlindungannya, menghasilkan luka lebih besar yang sukar ditutup dan membenarkan reput.'), good: T('Correct: just outside the branch collar, where branches are shed naturally. The protection zone can compartmentalize the wound.', '正确：在枝领外侧，也就是枝条自然脱落的位置。保护区能把伤口隔离起来。', 'Betul: di luar kolar dahan, tempat dahan gugur secara semula jadi. Zon perlindungan dapat mengasingkan luka.'), stub: T('Stub: the leftover piece dies back and decays; the tree cannot close over it well.', '残桩：剩下的部分会枯死腐朽，树难以把它包覆。', 'Tunggul: baki akan mati dan reput; pokok sukar menutupinya.') }[z];
      const done = steps.length === 3 && !torn && steps.join() === 'under,top,final';
      ui.readout.replaceChildren(
        note ? el('p', {}, L(note)) : el('p', {}, L(T('Press the three cuts in the order you would make them.', '按你实际下刀的顺序按三个按钮。', 'Tekan tiga potongan mengikut susunan yang anda akan buat.'))),
        el('p', {}, el('b', {}, L(T('Final cut: ', '最后切口：', 'Potongan akhir: '))), L(zMsg)),
        torn ? el('p', {}, el('span', { class: 'badge bad' }, L(T('Bark torn — press ↺ to try again', '树皮撕裂，按 ↺ 重试', 'Kulit terkoyak — tekan ↺ untuk cuba lagi')))) : null);
      if (done && z === 'good') ui.done();
    }
    draw(); explain();
  },
};
