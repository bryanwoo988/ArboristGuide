import { el, s, svg, seg } from '../ui.js';
const T = (en, zh, ms) => ({ en, zh, ms });

/* Candidate emitter spots on three rings around the trunk (plan view). */
const RINGS = [[0.12, 4], [0.55, 6], [0.95, 8], [1.35, 8]];
const SPOTS = RINGS.flatMap(([r, n], i) => Array.from({ length: n }, (_, k) => ({ r, a: (k / n) * Math.PI * 2 + i * 0.3 })));

export default {
  id: 'water', ch: 4,
  title: T('Drip irrigation planner', '滴灌规划', 'Perancang pengairan titis'),
  kind: T('Tap to place emitters', '点击放置滴头', 'Ketik untuk letak pemancar'),
  mission: T('Wet at least 60% of the root zone, keep the root collar dry, and water deeply.', '湿润至少 60% 的根区、保持根颈干燥，并深层浇水。', 'Basahkan sekurang-kurangnya 60% zon akar, pastikan kolar akar kering, dan siram dalam.'),
  caption: T('Guide guidance on irrigation uniformity, root collar, emitters and shallow watering.', '原书关于灌溉均匀度、根颈、滴头与浅层浇水的指引。', 'Panduan tentang keseragaman pengairan, kolar akar, pemancar dan penyiraman cetek.'),
  cite: [57, 58],
  build(ui) {
    const { L } = ui;
    const on = new Set([0, 1]);
    let sched = 'shallow';
    const host = svg(360, 250, L(this.title));
    ui.stage.append(host);
    const cx = 120, cy = 125, R = 62, WET = 30, ZONE = 1.55 * R;
    function coverage() {
      let hit = 0, tot = 0;
      for (let x = -ZONE; x <= ZONE; x += 6) for (let y = -ZONE; y <= ZONE; y += 6) {
        if (x * x + y * y > ZONE * ZONE) continue;
        tot++;
        if ([...on].some(i => { const p = SPOTS[i]; const ex = Math.cos(p.a) * p.r * R, ey = Math.sin(p.a) * p.r * R; return (x - ex) ** 2 + (y - ey) ** 2 < WET * WET; })) hit++;
      }
      return hit / tot;
    }
    function draw() {
      host.replaceChildren(s('rect', { width: 360, height: 250, fill: 'var(--fig-bg)' }));
      host.append(s('circle', { cx, cy, r: ZONE, fill: 'var(--soil-2)', opacity: 0.35 }));
      host.append(s('circle', { cx, cy, r: R, fill: 'var(--leaf-2)', opacity: 0.35, stroke: 'var(--leaf)', 'stroke-dasharray': '5 4' }));
      for (const i of on) { const p = SPOTS[i]; host.append(s('circle', { cx: cx + Math.cos(p.a) * p.r * R, cy: cy + Math.sin(p.a) * p.r * R, r: WET, fill: 'var(--water)', opacity: 0.28 })); }
      host.append(s('circle', { cx, cy, r: 9, fill: 'var(--bark)' }));
      SPOTS.forEach((p, i) => {
        const x = cx + Math.cos(p.a) * p.r * R, y = cy + Math.sin(p.a) * p.r * R;
        const g = s('g', { class: 'hot' });
        g.append(s('circle', { cx: x, cy: y, r: 11, fill: 'transparent' }));
        g.append(s('circle', { cx: x, cy: y, r: on.has(i) ? 5.5 : 3.5, fill: on.has(i) ? 'var(--water)' : 'var(--fig-bg)', stroke: 'var(--water)', 'stroke-width': 1.6 }));
        g.addEventListener('click', () => { on.has(i) ? on.delete(i) : on.add(i); draw(); explain(); });
        host.append(g);
      });
      host.append(s('text', { x: cx, y: 244, 'text-anchor': 'middle', 'font-size': 10.5 }, L(T('Plan view · dashed = drip line · brown = root zone', '俯视图 · 虚线＝滴水线 · 棕色＝根区', 'Pandangan pelan · putus-putus = garis titisan · perang = zon akar'))));
      // side section showing root depth
      const sx = 250, top = 40, gy = 90;
      host.append(s('rect', { x: sx - 20, y: gy, width: 125, height: 150, fill: 'var(--soil)', opacity: 0.85 }));
      host.append(s('rect', { x: sx + 38, y: gy - 60, width: 8, height: 60, fill: 'var(--bark)' }));
      host.append(s('circle', { cx: sx + 42, cy: gy - 70, r: 28, fill: 'var(--leaf)', opacity: 0.85 }));
      const depth = sched === 'deep' ? 120 : 38;
      host.append(s('rect', { x: sx - 20, y: gy, width: 125, height: depth, fill: 'var(--water)', opacity: 0.35 }));
      for (let k = 0; k < 7; k++) {
        const ang = (k - 3) * 0.32;
        host.append(s('path', { d: `M${sx + 42} ${gy} q ${Math.sin(ang) * 40} ${depth * 0.5} ${Math.sin(ang) * 55} ${depth * 0.92}`, stroke: '#f2e6d0', 'stroke-width': 2, fill: 'none' }));
      }
      host.append(s('text', { x: sx + 42, y: top - 22, 'text-anchor': 'middle', 'font-size': 10.5, 'font-weight': 700 }, L(T('Side view', '侧视图', 'Pandangan sisi'))));
    }
    function explain() {
      const c = coverage();
      const collarWet = [...on].some(i => SPOTS[i].r < 0.3);
      const ok = c >= 0.6 && !collarWet && sched === 'deep';
      ui.readout.replaceChildren(
        el('p', {}, el('b', {}, `${Math.round(c * 100)}% `), L(T('of the root zone is wetted.', '的根区被湿润。', 'zon akar dibasahkan.')), ' ', c < 0.6 ? L(T('Spread emitters across more of the root zone.', '把滴头分散到更多根区。', 'Sebarkan pemancar ke lebih banyak zon akar.')) : ''),
        el('p', {}, collarWet ? el('span', { class: 'badge bad' }, L(T('Root collar wet: risk of soilborne pathogens', '根颈潮湿：有土传病原风险', 'Kolar akar basah: risiko patogen bawaan tanah'))) : el('span', { class: 'badge ok' }, L(T('Root collar dry', '根颈干燥', 'Kolar akar kering')))),
        el('p', {}, sched === 'deep' ? L(T('Deep, less frequent watering: roots can grow deeper.', '深层而不频繁的浇水：根可以长得更深。', 'Penyiraman dalam dan jarang: akar boleh tumbuh lebih dalam.')) : L(T('Frequent, shallow watering keeps roots near the surface, where they dry out in drought.', '频繁而浅的浇水让根留在表层，干旱时容易干死。', 'Penyiraman kerap dan cetek mengekalkan akar dekat permukaan, yang kering semasa kemarau.'))),
        el('p', { class: 'hint' }, L(T('Illustrative model of the Guide’s rules; real wetting patterns depend on soil and emitter flow.', '依原书规则的示意模型；实际湿润范围取决于土壤与滴头流量。', 'Model ilustrasi peraturan Panduan; corak pembasahan sebenar bergantung pada tanah dan aliran pemancar.'))));
      if (ok) ui.done();
    }
    ui.controls.append(el('div', { class: 'ctl' }, el('label', {}, L(T('Schedule', '浇水方式', 'Jadual'))),
      seg([['shallow', L(T('Daily, shallow', '每天浅浇', 'Harian, cetek'))], ['deep', L(T('Weekly, deep', '每周深浇', 'Mingguan, dalam'))]], sched, v => { sched = v; draw(); explain(); }, 'seg full')));
    draw(); explain();
    return () => { on.clear(); on.add(0); on.add(1); sched = 'shallow'; draw(); explain(); };
  },
};
