/* Chapter list: titles, printed page ranges in the Guide, and the lab
   that belongs to each chapter. Content loads lazily per chapter. */

const T = (en, zh, ms) => ({ en, zh, ms });

export const CHAPTERS = [
  { n: 1, pages: [1, 19], lab: 'trunk', title: T('Tree Biology', '树木生物学', 'Biologi Pokok'), blurb: T('Growth, wood, leaves, roots, water and sugar flow, CODIT.', '生长、木材、叶、根、水分与糖分运输、CODIT。', 'Tumbesaran, kayu, daun, akar, aliran air dan gula, CODIT.') },
  { n: 2, pages: [21, 33], lab: 'leaf', title: T('Tree Identification', '树木识别', 'Pengecaman Pokok'), blurb: T('Classification, scientific names, leaves, twigs, keys.', '分类、学名、叶片、枝条、检索表。', 'Pengelasan, nama saintifik, daun, ranting, kekunci.') },
  { n: 3, pages: [35, 51], lab: 'soil', title: T('Soil Science', '土壤学', 'Sains Tanah'), blurb: T('Texture, structure, pH, CEC, soil life, urban soils.', '质地、结构、pH、阳离子交换量、土壤生物、城市土壤。', 'Tekstur, struktur, pH, KPK, hidupan tanah, tanah bandar.') },
  { n: 4, pages: [53, 66], lab: 'water', title: T('Water Management', '水分管理', 'Pengurusan Air'), blurb: T('Soil water, irrigation, conservation, flooding, drainage.', '土壤水分、灌溉、节水、水淹与排水。', 'Air tanah, pengairan, pemuliharaan, banjir, saliran.') },
  { n: 5, pages: [67, 79], lab: 'fert', title: T('Tree Nutrition and Fertilization', '树木营养与施肥', 'Nutrien dan Pembajaan Pokok'), blurb: T('Essential elements, fertilizer analysis, rates and methods.', '必需元素、肥料成分、用量与施用方法。', 'Unsur perlu, analisis baja, kadar dan kaedah.') },
  { n: 6, pages: [81, 93], lab: 'select', title: T('Tree Selection', '树种选择', 'Pemilihan Pokok'), blurb: T('Right tree, right place; choosing quality nursery stock.', '适地适树；挑选优质苗木。', 'Pokok tepat di tempat tepat; memilih stok tapak semaian berkualiti.') },
  { n: 7, pages: [95, 113], lab: 'plant', title: T('Installation and Establishment', '种植与定植养护', 'Penanaman dan Penubuhan'), blurb: T('Nursery stock types, planting, transplanting, early care.', '苗木类型、种植、移植与早期养护。', 'Jenis stok semaian, penanaman, pemindahan, penjagaan awal.') },
  { n: 8, pages: [115, 132], lab: 'prune', title: T('Pruning', '修剪', 'Cantasan'), blurb: T('Cuts, structural pruning, pruning types, why not to top.', '修剪切口、结构修剪、修剪类型、为何不可截顶。', 'Potongan, cantasan struktur, jenis cantasan, mengapa tidak memangkas puncak.') },
  { n: 9, pages: [133, 149], lab: 'cable', title: T('Tree Support and Lightning Protection', '树木支撑与防雷', 'Sokongan Pokok dan Perlindungan Kilat'), blurb: T('Cabling, bracing, guying, propping, lightning systems.', '拉索、支撑杆、拉线、支柱、防雷系统。', 'Kabel, pendakap, tali sauh, tupang, sistem kilat.') },
  { n: 10, pages: [151, 175], lab: 'diag', title: T('Diagnosis and Plant Disorders', '诊断与植物病害', 'Diagnosis dan Gangguan Tumbuhan'), blurb: T('Systematic diagnosis, abiotic and biotic disorders.', '系统诊断、非生物与生物性病害。', 'Diagnosis sistematik, gangguan abiotik dan biotik.') },
  { n: 11, pages: [177, 195], lab: 'ipm', title: T('Plant Health Care', '植物健康管理', 'Penjagaan Kesihatan Tumbuhan'), blurb: T('PHC, IPM, monitoring, thresholds, management options.', 'PHC、IPM、监测、行动阈值与管理选项。', 'PHC, IPM, pemantauan, ambang, pilihan pengurusan.') },
  { n: 12, pages: [197, 213], lab: 'risk', title: T('Tree Assessment and Risk Management', '树木评估与风险管理', 'Penilaian Pokok dan Pengurusan Risiko'), blurb: T('Failure potential, targets, decay, mitigation, liability.', '失效可能性、目标、腐朽、风险缓解、法律责任。', 'Potensi kegagalan, sasaran, reput, mitigasi, liabiliti.') },
  { n: 13, pages: [215, 229], lab: 'build', title: T('Trees and Construction', '树木与工程建设', 'Pokok dan Pembinaan'), blurb: T('How construction kills trees and how to protect them.', '工程如何伤害树木，以及如何保护。', 'Cara pembinaan membunuh pokok dan cara melindunginya.') },
  { n: 14, pages: [231, 248], lab: 'forest', title: T('Urban Forestry', '城市林业', 'Perhutanan Bandar'), blurb: T('Benefits and costs, appraisal, inventories, diversity, policy.', '效益与成本、估价、清查、多样性、政策。', 'Faedah dan kos, penilaian, inventori, kepelbagaian, dasar.') },
  { n: 15, pages: [249, 269], lab: 'fell', title: T('Tree Worker Safety', '树木作业安全', 'Keselamatan Pekerja Pokok'), blurb: T('Standards, PPE, electrical hazards, chain saws, felling, first aid.', '标准、个人防护、电气危险、链锯、伐木、急救。', 'Piawaian, PPE, bahaya elektrik, gergaji rantai, tebangan, pertolongan cemas.') },
  { n: 16, pages: [271, 297], lab: 'climb', title: T('Climbing and Working in Trees', '攀树与树上作业', 'Memanjat dan Bekerja di Atas Pokok'), blurb: T('Gear, ropes, knots, pre-climb inspection, rigging, rescue.', '装备、绳索、绳结、攀爬前检查、吊放、救援。', 'Peralatan, tali, simpulan, pemeriksaan sebelum panjat, rigging, menyelamat.') },
];

const cache = new Map();
export async function loadChapter(n) {
  if (!cache.has(n)) cache.set(n, import(`./ch${String(n).padStart(2, '0')}.js`).then(m => normalise(m.default)));
  return cache.get(n);
}
export async function loadAll() { return Promise.all(CHAPTERS.map(c => loadChapter(c.n))); }

/* Content files use compact tuples; turn them into objects once. */
function normalise(ch) {
  const meta = CHAPTERS[ch.n - 1];
  return {
    ...meta,
    objectives: ch.objectives || [],
    sections: ch.sections.map(s => ({ ...s, b: s.b.map(([type, body, cite]) => ({ type, body, cite: cite || [] })) })),
    terms: (ch.terms || []).map(([term, def, cite], i) => ({ id: `t${ch.n}-${i}`, ch: ch.n, term, def, cite })),
    quiz: (ch.quiz || []).map(([q, opts, a, why, cite], i) => ({ id: `q${ch.n}-${i}`, ch: ch.n, q, opts, a, why, cite })),
  };
}
