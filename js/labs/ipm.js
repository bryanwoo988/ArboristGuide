import { el, s, svg } from '../ui.js';
const T = (en, zh, ms) => ({ en, zh, ms });

const WEEKS = 16, INJURY = 40, ACTION = 20;
const TEMPS = [52, 55, 58, 61, 64, 66, 68, 70, 72, 73, 74, 74, 73, 71, 68, 65]; // weekly mean °F (illustrative)

/* Pest (P) and its natural enemies (E); spider mites (M) held down by
   predatory mites (Pm). A broad-spectrum spray kills the predators too. */
function step(st, act) {
  let { P, E, M, Pm, r } = st;
  if (act === 'cultural') r = 0.42;
  if (act === 'release') E += 2.5;
  if (act === 'soap') { P *= 0.35; E *= 0.85; }
  if (act === 'broad') { P *= 0.05; E *= 0.1; Pm *= 0.05; M *= 0.3; }
  const nP = P + r * P * (1 - P / 100) - 0.09 * P * E;
  const nE = E + 0.012 * P * E - 0.12 * E;
  const nM = M + 0.55 * M * (1 - M / 100) - 0.3 * M * Pm;
  const nPm = Pm + 0.03 * M * Pm - 0.06 * Pm;
  return { P: Math.max(0.1, nP), E: Math.max(0.05, nE), M: Math.max(0.1, nM), Pm: Math.max(0.02, nPm), r };
}

const ACTS = {
  cultural: [T('Cultural: sanitation, no excess nitrogen', '栽培：清园、避免过量施氮', 'Kultur: sanitasi, tiada nitrogen berlebihan'), T('Lowers how fast the pest can build up for the rest of the season.', '降低害虫在本季剩余时间的增长速度。', 'Mengurangkan kadar perosak membiak sepanjang musim.')],
  release: [T('Biological: conserve/release natural enemies', '生物：保护／释放天敌', 'Biologi: pulihara/lepas musuh semula jadi'), T('Slower to act, but enemies multiply as they feed.', '见效较慢，但天敌取食后会繁殖增多。', 'Lebih perlahan, tetapi musuh membiak semasa makan.')],
  soap: [T('Narrow-spectrum: insecticidal soap', '窄谱：杀虫皂', 'Spektrum sempit: sabun racun serangga'), T('Kills many soft-bodied pests on contact; spares most natural enemies.', '接触即杀死大量软体害虫；大部分天敌得以保留。', 'Membunuh banyak perosak bertubuh lembut secara sentuhan; menyelamatkan kebanyakan musuh semula jadi.')],
  broad: [T('Broad-spectrum spray', '广谱农药喷洒', 'Semburan spektrum luas'), T('Knocks everything down — including the predators.', '把所有虫都打掉，包括天敌。', 'Menjatuhkan semuanya — termasuk pemangsa.')],
};

export default {
  id: 'ipm', ch: 11,
  title: T('IPM season simulator', 'IPM 季节模拟', 'Simulator musim IPM'),
  kind: T('Week by week', '逐周推进', 'Minggu demi minggu'),
  mission: T('Get through 16 weeks with the pest and spider mites both below the injury level — without a broad-spectrum spray.', '撑过 16 周，让害虫与叶螨都低于危害水平，且不使用广谱农药。', 'Lalui 16 minggu dengan perosak dan hama labah-labah di bawah tahap kecederaan — tanpa semburan spektrum luas.'),
  caption: T('Guide on monitoring, action thresholds, degree days, biological controls and secondary pest outbreaks.', '原书关于监测、行动阈值、度日、生物防治与次生害虫爆发的说明。', 'Panduan tentang pemantauan, ambang tindakan, darjah hari, kawalan biologi dan wabak perosak sekunder.'),
  cite: [185, 186, 188, 189, 190, 191, 192],
  build(ui) {
    const { L } = ui;
    let hist, used, last;
    const reset = () => { hist = [{ P: 2, E: 0.6, M: 2, Pm: 1.5, r: 0.6 }]; used = []; last = null; };
    reset();
    const host = svg(360, 220, L(this.title));
    ui.stage.append(host);
    const X = w => 36 + (w / WEEKS) * 310, Y = v => 190 - (Math.min(v, 100) / 100) * 170;
    function draw() {
      host.replaceChildren(s('rect', { width: 360, height: 220, fill: 'var(--fig-bg)' }));
      host.append(s('rect', { x: 36, y: Y(100), width: 310, height: Y(INJURY) - Y(100), fill: 'var(--bad)', opacity: 0.08 }));
      host.append(s('line', { x1: 36, x2: 346, y1: Y(INJURY), y2: Y(INJURY), stroke: 'var(--bad)', 'stroke-dasharray': '6 4' }));
      host.append(s('line', { x1: 36, x2: 346, y1: Y(ACTION), y2: Y(ACTION), stroke: 'var(--warn)', 'stroke-dasharray': '3 4' }));
      host.append(s('text', { x: 344, y: Y(INJURY) - 4, 'text-anchor': 'end', 'font-size': 10, fill: 'var(--bad)' }, L(T('injury level', '危害水平', 'tahap kecederaan'))));
      host.append(s('text', { x: 344, y: Y(ACTION) - 4, 'text-anchor': 'end', 'font-size': 10 }, L(T('action threshold', '行动阈值', 'ambang tindakan'))));
      host.append(s('line', { x1: 36, x2: 36, y1: 20, y2: 190, stroke: 'var(--fig-ink)', opacity: 0.4 }), s('line', { x1: 36, x2: 346, y1: 190, y2: 190, stroke: 'var(--fig-ink)', opacity: 0.4 }));
      for (let w = 0; w <= WEEKS; w += 4) host.append(s('text', { x: X(w), y: 204, 'text-anchor': 'middle', 'font-size': 10 }, w));
      host.append(s('text', { x: 191, y: 216, 'text-anchor': 'middle', 'font-size': 10 }, L(T('week', '周', 'minggu'))));
      const line = (key, color, dash, k = 1) => host.append(s('path', { d: hist.map((h, i) => `${i ? 'L' : 'M'}${X(i)} ${Y(h[key] * k)}`).join(' '), stroke: color, 'stroke-width': 2.5, fill: 'none', 'stroke-dasharray': dash || null, 'stroke-linejoin': 'round' }));
      line('P', 'var(--hot)');
      line('M', '#b23a8f', '5 3');
      line('E', 'var(--leaf)', '1 4', 6);
      used.forEach(([w, a]) => host.append(s('text', { x: X(w), y: 30, 'text-anchor': 'middle', 'font-size': 12 }, { cultural: '🌱', release: '🐞', soap: '🧴', broad: '☠' }[a])));
      host.append(s('text', { x: 42, y: 16, 'font-size': 10 }, `— ${L(T('pest', '害虫', 'perosak'))}   - - ${L(T('spider mites', '叶螨', 'hama labah-labah'))}   ··· ${L(T('natural enemies', '天敌', 'musuh semula jadi'))}`));
    }
    function explain() {
      const w = hist.length - 1, cur = hist[w];
      const dd = TEMPS.slice(0, w).reduce((a, t) => a + 7 * Math.max(0, t - 50), 0);
      const peakP = Math.max(...hist.map(h => h.P)), peakM = Math.max(...hist.map(h => h.M));
      const broad = used.some(u => u[1] === 'broad');
      const over = w >= WEEKS;
      const win = over && peakP < INJURY && peakM < INJURY && !broad;
      ui.readout.replaceChildren(
        el('p', {}, el('b', {}, `${L(T('Week', '第', 'Minggu'))} ${w}/${WEEKS}`), ` · ${L(T('degree days (base 50°F)', '度日（基准 50°F）', 'darjah hari (asas 50°F)'))}: ${Math.round(dd)} · ${L(T('pest', '害虫', 'perosak'))} ${cur.P.toFixed(0)} · ${L(T('mites', '叶螨', 'hama'))} ${cur.M.toFixed(0)}`),
        last ? el('p', {}, el('b', {}, L(ACTS[last][0])), ' — ', L(ACTS[last][1])) : el('p', {}, L(T('Scout each week. Act when the pest nears the action threshold, choosing the least toxic option that will work.', '每周巡查。当害虫接近行动阈值时采取行动，选择有效且毒性最低的方法。', 'Tinjau setiap minggu. Bertindak apabila perosak menghampiri ambang tindakan, pilih pilihan paling kurang toksik yang berkesan.'))),
        broad && peakM > 15 ? el('p', {}, el('span', { class: 'badge bad' }, L(T('Secondary outbreak: the spray killed the predatory mites.', '次生爆发：农药杀死了捕食螨。', 'Wabak sekunder: semburan membunuh hama pemangsa.')))) : null,
        over ? el('p', {}, el('span', { class: `badge ${win ? 'ok' : 'bad'}` }, win ? L(T('Season over: damage kept below the injury level.', '本季结束：危害维持在危害水平以下。', 'Musim tamat: kerosakan kekal di bawah tahap kecederaan.')) : L(T('Season over — try again with earlier, gentler tactics.', '本季结束，试试更早、更温和的手段。', 'Musim tamat — cuba lagi dengan taktik lebih awal dan lembut.')))) : null,
        el('p', { class: 'hint' }, L(T('Illustrative population model; thresholds are examples, not values from the Guide.', '示意族群模型；阈值仅为示例，并非原书数值。', 'Model populasi ilustrasi; ambang ialah contoh, bukan nilai daripada Panduan.'))));
      if (win) ui.done();
      next.disabled = over;
      actBtns.querySelectorAll('button').forEach(b => { b.disabled = over || (b.dataset.a === 'cultural' && used.some(u => u[1] === 'cultural')); });
    }
    function advance(act) {
      if (hist.length - 1 >= WEEKS) return;
      if (act) { used.push([hist.length - 1, act]); last = act; } else last = null;
      hist.push(step(hist[hist.length - 1], act));
      draw(); explain();
    }
    const actBtns = el('div', { class: 'btnrow' }, Object.entries(ACTS).map(([k, [label]]) => el('button', { type: 'button', class: k === 'broad' ? 'button quiet small danger' : 'button quiet small', 'data-a': k, onclick: () => advance(k) }, { cultural: '🌱 ', release: '🐞 ', soap: '🧴 ', broad: '☠ ' }[k], L(label))));
    const next = el('button', { type: 'button', class: 'button small' }, L(T('Scout & wait a week ▶', '巡查并等一周 ▶', 'Tinjau & tunggu seminggu ▶')));
    next.addEventListener('click', () => advance(null));
    const again = el('button', { type: 'button', class: 'chip', onclick: () => { reset(); draw(); explain(); } }, '↺');
    ui.controls.append(el('div', { class: 'btnrow' }, next, again), actBtns);
    draw(); explain();
  },
};
