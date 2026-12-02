import { el, s, svg } from '../ui.js';
const T = (en, zh, ms) => ({ en, zh, ms });

const LIKE = [T('Low', '低', 'Rendah'), T('Moderate', '中', 'Sederhana'), T('High', '高', 'Tinggi')];
const RISK = [T('Low', '低', 'Rendah'), T('Moderate', '中等', 'Sederhana'), T('High', '高', 'Tinggi'), T('Extreme', '极高', 'Melampau')];
const RCOL = ['#3fae5a', '#e8b923', '#e07a2b', '#c0392b'];

const OPTIONS = {
  prune: [T('Prune out the dead limb', '剪除枯枝', 'Cantas dahan mati'), T('Removes the part most likely to fail. Usually the primary recommendation.', '去除最可能失效的部分，通常是首选建议。', 'Membuang bahagian paling mungkin gagal. Biasanya syor utama.')],
  cable: [T('Install a cable on the dead limb', '在枯枝上装拉索', 'Pasang kabel pada dahan mati'), T('Support systems sustain weak but living branches; a dead limb keeps decaying.', '支撑系统用于支撑薄弱但存活的枝条；枯枝会继续腐朽。', 'Sistem sokongan menyokong dahan lemah tetapi hidup; dahan mati terus reput.')],
  move: [T('Move the bench out from under the tree', '把长椅移出树下', 'Alihkan bangku dari bawah pokok'), T('Lowering how often people are under the tree lowers the chance of impact.', '减少人们在树下的频率，就降低了被击中的可能。', 'Mengurangkan kekerapan orang di bawah pokok mengurangkan peluang hentaman.')],
  fill: [T('Fill the trunk cavity with concrete', '用混凝土填补树洞', 'Isi rongga batang dengan konkrit'), T('Fillers may do more harm than good and do not make the tree stronger.', '填充物可能弊大于利，也不会让树更强壮。', 'Pengisi mungkin lebih banyak mudarat daripada manfaat dan tidak menguatkan pokok.')],
  remove: [T('Remove the whole tree', '移除整棵树', 'Tebang seluruh pokok'), T('Eliminates the risk, but also every benefit the tree gives. Keep it for when risk cannot otherwise be made acceptable.', '能消除风险，但也失去树带来的所有效益。应留到其他方法都无法把风险降到可接受时才用。', 'Menghapuskan risiko, tetapi juga semua faedah pokok. Simpan untuk apabila risiko tidak dapat diterima dengan cara lain.')],
};

export default {
  id: 'risk', ch: 12,
  title: T('Tree risk triage', '树木风险分级', 'Triaj risiko pokok'),
  kind: T('Illustrative risk matrix', '示意风险矩阵', 'Matriks risiko ilustrasi'),
  mission: T('Bring the risk down to Low without removing the tree or using a treatment the Guide advises against.', '在不移除树、也不采用原书反对之做法的前提下，把风险降到「低」。', 'Turunkan risiko ke Rendah tanpa menebang pokok atau menggunakan rawatan yang tidak disyorkan Panduan.'),
  caption: T('Guide concepts: likelihood of failure, targets and occupancy, consequences, mitigation options.', '原书概念：失效可能性、目标与使用频率、后果、缓解选项。', 'Konsep Panduan: kemungkinan kegagalan, sasaran dan penghunian, akibat, pilihan mitigasi.'),
  cite: [199, 200, 204, 208, 209],
  build(ui) {
    const { L } = ui;
    const done = new Set();
    const host = svg(360, 220, L(this.title));
    ui.stage.append(host);
    function factors() {
      const failure = done.has('remove') ? 0 : done.has('prune') ? 0 : 2; // dead limb = high
      const occupancy = done.has('remove') ? 0 : done.has('move') ? 0 : 2;  // daily bench use
      const consequence = 2; // large limb onto people
      const score = failure + occupancy + consequence;
      const risk = failure === 0 || occupancy === 0 ? 0 : score >= 6 ? 3 : score >= 5 ? 2 : score >= 4 ? 1 : 0;
      return { failure, occupancy, consequence, risk };
    }
    function draw() {
      const f = factors();
      host.replaceChildren(s('rect', { width: 360, height: 220, fill: 'var(--sky)' }));
      host.append(s('rect', { y: 186, width: 360, height: 34, fill: '#7fb069' }));
      if (!done.has('remove')) {
        host.append(s('path', { d: 'M88 186 L96 70 L112 70 L120 186 Z', fill: 'var(--bark)' }));
        host.append(s('ellipse', { cx: 104, cy: 140, rx: 5, ry: 14, fill: '#2b1d12' })); // cavity
        if (done.has('fill')) host.append(s('ellipse', { cx: 104, cy: 140, rx: 5, ry: 14, fill: '#9a9a9a' }));
        host.append(s('ellipse', { cx: 92, cy: 56, rx: 60, ry: 40, fill: 'var(--leaf)', opacity: 0.9 }));
        if (!done.has('prune')) {
          host.append(s('path', { d: 'M112 86 L230 56 L236 64 L116 96 Z', fill: '#8b7d6b' }));
          for (const x of [160, 190, 215]) host.append(s('path', { d: `M${x} ${70 - (x - 160) * 0.2} l6 -12 M${x + 4} ${68 - (x - 160) * 0.2} l10 -4`, stroke: '#8b7d6b', 'stroke-width': 2 }));
          host.append(s('text', { x: 240, y: 52, 'font-size': 10, 'font-weight': 700 }, L(T('dead limb', '枯枝', 'dahan mati'))));
          if (done.has('cable')) host.append(s('line', { x1: 200, y1: 66, x2: 108, y2: 30, stroke: '#444', 'stroke-width': 1.8 }));
        }
      } else host.append(s('ellipse', { cx: 104, cy: 186, rx: 20, ry: 5, fill: '#6e4f33' }));
      const bx = done.has('move') ? 300 : 196;
      host.append(s('rect', { x: bx, y: 168, width: 46, height: 6, rx: 2, fill: '#a0703e' }), s('rect', { x: bx + 4, y: 174, width: 4, height: 12, fill: '#a0703e' }), s('rect', { x: bx + 38, y: 174, width: 4, height: 12, fill: '#a0703e' }));
      host.append(s('circle', { cx: bx + 23, cy: 150, r: 7, fill: '#f2c9a0' }), s('rect', { x: bx + 17, y: 157, width: 12, height: 13, rx: 3, fill: '#3b82c4' }));
      // risk gauge
      host.append(s('rect', { x: 250, y: 12, width: 100, height: 26, rx: 13, fill: RCOL[f.risk] }));
      host.append(s('text', { x: 300, y: 30, 'text-anchor': 'middle', 'font-size': 13, 'font-weight': 800, fill: '#fff', style: 'fill:#fff' }, L(RISK[f.risk])));
    }
    function explain(last) {
      const f = factors();
      const bad = done.has('remove') || done.has('fill') || done.has('cable');
      ui.readout.replaceChildren(
        el('div', { class: 'tablewrap' }, el('table', {}, el('tbody', {},
          el('tr', {}, el('th', {}, L(T('Likelihood of failure', '失效可能性', 'Kemungkinan gagal'))), el('td', {}, L(LIKE[f.failure]))),
          el('tr', {}, el('th', {}, L(T('Target occupancy', '目标使用频率', 'Penghunian sasaran'))), el('td', {}, f.occupancy ? L(T('Daily (bench)', '每天（长椅）', 'Harian (bangku)')) : L(T('None / rare', '无／极少', 'Tiada / jarang')))),
          el('tr', {}, el('th', {}, L(T('Consequences', '后果', 'Akibat'))), el('td', {}, L(T('Severe: large limb onto people', '严重：大枝砸到人', 'Teruk: dahan besar menimpa orang')))),
          el('tr', {}, el('th', {}, L(T('Risk', '风险', 'Risiko'))), el('td', {}, el('b', { style: `color:${RCOL[f.risk]}` }, L(RISK[f.risk]))))))),
        last ? el('p', {}, el('b', {}, L(OPTIONS[last][0])), ' — ', L(OPTIONS[last][1])) : el('p', {}, L(T('A dead limb hangs over a bench used every day. Choose mitigation options.', '一根枯枝悬在每天有人坐的长椅上方。请选择缓解措施。', 'Dahan mati tergantung di atas bangku yang digunakan setiap hari. Pilih pilihan mitigasi.'))),
        bad ? el('p', {}, el('span', { class: 'badge bad' }, L(T('Not the least drastic or not recommended — press ↺ and try another route.', '不是最温和的做法或不被推荐，按 ↺ 换一种方法。', 'Bukan pilihan paling ringan atau tidak disyorkan — tekan ↺ dan cuba cara lain.')))) : null,
        el('p', { class: 'hint' }, L(T('No target, no risk. Simplified matrix for learning; real assessments use a full method and the owner sets acceptable risk.', '没有目标，就没有风险。这是教学用的简化矩阵；实际评估要用完整方法，并由业主决定可接受的风险。', 'Tiada sasaran, tiada risiko. Matriks ringkas untuk pembelajaran; penilaian sebenar menggunakan kaedah penuh dan pemilik menetapkan risiko boleh diterima.'))));
      if (f.risk === 0 && !bad) ui.done();
    }
    const btns = el('div', { class: 'chips' }, Object.entries(OPTIONS).map(([k, [label]]) => el('button', { type: 'button', class: 'chip', 'data-k': k, onclick: e => { if (done.has(k)) return; done.add(k); e.currentTarget.classList.add('on'); draw(); explain(k); } }, L(label))));
    const again = el('button', { type: 'button', class: 'chip', onclick: () => { done.clear(); btns.querySelectorAll('.chip').forEach(b => b.classList.remove('on')); draw(); explain(); } }, '↺');
    ui.controls.append(btns, el('div', { class: 'btnrow' }, again));
    draw(); explain();
  },
};
