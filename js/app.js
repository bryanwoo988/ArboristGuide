/* App shell: routing, views, settings, citations, notes and bookmarks. */

import { t, L, setLang, lang, LANGS, LANG_NATIVE } from './i18n.js';
import * as store from './store.js';
import { el, icon, iconEl, sheet, closeSheet, toast, md, seg, shuffle } from './ui.js';
import { CHAPTERS, loadChapter, loadAll } from './content/index.js';
import { BOOK, bookRef, isGap, REFS, WEB, CHAPTER_REFS, CHAPTER_REFS_FROM_LIST, catalogUrl, BOOK_URL } from './sources.js';
import { DOMAINS, domainOf } from './exam.js';
import { LABS, mountLab } from './labs/index.js';
import { RELEASES } from './releases.js';
import { renderShare } from './share.js';
import { APP_URL } from './config.js';
import * as practice from './practice.js';

const main = document.getElementById('main');

/* ---------- citations ---------- */
/* A citation list mixes Guide page numbers and web-source keys (see
   WEB in sources.js). Pages open the full reference; web sources are
   links straight to the document. */
export function citeChip(cite, chapterN) {
  if (!cite || !cite.length) return null;
  const pages = cite.filter(x => typeof x === 'number');
  const webs = cite.filter(x => typeof x === 'string' && WEB[x]);
  const verified = webs.length > 0;
  const out = [];
  if (pages.length) {
    const label = pages.length === 1 ? t('page', { p: pages[0] }) : t('pages', { p: compact(pages) });
    const gap = pages.some(isGap) && !verified;
    out.push(el('button', { type: 'button', class: 'cite', title: t('citeTitle'), onclick: () => showCite(pages, chapterN, webs) }, label, gap ? ' ⚑' : ''));
  }
  for (const k of webs) out.push(webChip(k));
  return out.length === 1 ? out[0] : el('span', { class: 'citegroup' }, out);
}
export function webChip(k) {
  const w = WEB[k];
  return el('a', { class: 'cite web', href: w.url, target: '_blank', rel: 'noopener', title: w.text }, '↗ ', w.short);
}
function compact(pages) {
  const p = [...new Set(pages)].sort((a, b) => a - b);
  const out = []; let s = p[0], e = p[0];
  for (const x of p.slice(1).concat(Infinity)) { if (x === e + 1) e = x; else { out.push(s === e ? `${s}` : `${s}–${e}`); s = e = x; } }
  return out.join(', ');
}
function showCite(pages, chapterN, webs = []) {
  const ch = chapterN ? CHAPTERS[chapterN - 1] : CHAPTERS.find(c => pages[0] >= c.pages[0] && pages[0] <= c.pages[1]);
  const where = ch ? `${t('chapterN', { n: ch.n })}: ${L(ch.title)}, ` : '';
  const gap = pages.some(isGap);
  sheet(t('citeTitle'), el('div', { class: 'prose refcard' },
    el('p', {}, el('strong', {}, `${where}${pages.length === 1 ? t('page', { p: pages[0] }) : t('pages', { p: compact(pages) })}`)),
    el('p', {}, `${BOOK.author} ${BOOK.year}. `, el('a', { href: BOOK_URL, target: '_blank', rel: 'noopener' }, el('i', {}, BOOK.title), ' ↗'), `. ${BOOK.publisher}. ISBN ${BOOK.isbn}.`),
    gap ? el('p', { class: webs.length ? 'keypoint verified' : 'caution', 'data-label': webs.length ? t('alsoChecked') : t('verify') }, t(webs.length ? 'citeGapVerified' : 'citeGap')) : null,
    webs.length ? el('div', {}, el('strong', {}, t('alsoChecked')), el('ul', { class: 'source-list' }, webs.map(k => el('li', {}, WEB[k].text, ' ', el('a', { href: WEB[k].url, target: '_blank', rel: 'noopener' }, t('openSource'), ' ↗'))))) : null,
    el('p', { class: 'srcline' }, t('sourcesIntro'))),
    { actions: [el('a', { class: 'button quiet small', href: '#/sources', onclick: closeSheet }, t('sources'))] });
}

/* ---------- bookmark & note buttons ---------- */
function bookmarkBtn(item) {
  const b = el('button', { type: 'button', class: 'iconbtn small-ic', 'aria-label': t('bookmark') });
  const draw = () => { const on = store.isBookmarked(item.id); b.innerHTML = icon(on ? 'bookmarkOn' : 'bookmark'); b.setAttribute('aria-pressed', String(on)); b.title = on ? t('bookmarked') : t('bookmark'); b.style.color = on ? 'var(--accent)' : ''; };
  b.addEventListener('click', () => { const on = store.toggleBookmark(item); draw(); toast(on ? t('bookmarked') : '✕'); });
  draw();
  return b;
}
function noteBtn(item) {
  const b = el('button', { type: 'button', class: 'chip notebtn' });
  const draw = () => { const n = store.getNote(item.id); b.replaceChildren(iconEl('pen', 'ic-sm'), ' ', n ? t('editNote') : t('addNote')); b.classList.toggle('on', !!n); };
  b.addEventListener('click', () => openNote(item, draw));
  draw();
  return b;
}
function openNote(item, after) {
  const cur = store.getNote(item.id);
  const ta = el('textarea', { class: 'field notearea', rows: 6, placeholder: t('notePlaceholder') });
  ta.value = cur?.text || '';
  sheet(`${t('addNote')} · ${item.title}`, ta, {
    actions: [
      el('button', { type: 'button', class: 'button', onclick: () => { store.setNote(item.id, { route: item.route, title: item.title, ch: item.ch, text: ta.value }); closeSheet(); toast(t('saved')); after?.(); } }, t('save')),
      cur ? el('button', { type: 'button', class: 'button quiet', onclick: () => { store.setNote(item.id, { text: '' }); closeSheet(); after?.(); } }, t('del')) : null,
      el('button', { type: 'button', class: 'button quiet', onclick: closeSheet }, t('cancel')),
    ],
  });
}

/* ---------- views ---------- */
function starsCount() { return Object.keys(store.get().stars).filter(k => LABS[k]).length; }
const LAB_TOTAL = () => Object.keys(LABS).length;

const VIEWS = {
  async home() {
    const st = store.get();
    const read = CHAPTERS.filter(c => st.read[c.n]).length;
    const best = st.exams.length ? Math.max(...st.exams.map(e => e.pct)) : null;
    const nextCh = CHAPTERS.find(c => !st.read[c.n]) || CHAPTERS[0];
    const cont = st.last && st.last !== '#/' ? st.last : `#/ch/${nextCh.n}`;
    return el('div', { class: 'page' },
      el('section', { class: 'hero' },
        el('div', { class: 'eyebrow' }, 'ISA · Certified Arborist'),
        el('h1', {}, t('appName')),
        el('p', { class: 'lede' }, t('tagline')),
        el('div', { class: 'stats' },
          stat(`${read}/16`, t('chaptersRead')), stat(`${starsCount()}/${LAB_TOTAL()}`, t('starsEarned')), stat(best == null ? '—' : `${best}%`, t('bestExam'))),
        el('div', { class: 'btnrow' },
          el('a', { class: 'button', href: cont }, st.last ? t('continueReading') : t('startHere')),
          el('a', { class: 'button quiet', href: '#/labs' }, t('labs')),
          el('a', { class: 'button quiet', href: '#/practice' }, t('practice')),
          el('a', { class: 'button quiet', href: '#/blueprint' }, t('blueprint')))),
      installHint(),
      el('h2', {}, t('allChapters')),
      chapterList(),
      el('p', { class: 'srcline' }, t('primarySource'), ': ', bookRef(), ' ', el('a', { href: '#/sources' }, t('sources')), '. ', t('disclaimer')));
  },

  async chapters() {
    return el('div', { class: 'page' }, el('h1', {}, t('learn')), chapterList());
  },

  async chapter({ arg }) {
    const n = Number(arg);
    if (!(n >= 1 && n <= 16)) return VIEWS.home();
    const ch = await loadChapter(n);
    const st = store.get();
    const readBtn = el('button', { type: 'button', class: st.read[n] ? 'button quiet' : 'button' }, st.read[n] ? t('isRead') : t('markRead'));
    readBtn.addEventListener('click', () => { const on = !store.get().read[n]; store.markRead(n, on); readBtn.textContent = on ? t('isRead') : t('markRead'); readBtn.className = on ? 'button quiet' : 'button'; });
    const toc = el('nav', { class: 'toc', 'aria-label': t('inThisChapter') }, ch.sections.map(s => el('a', { href: `#/ch/${n}/${s.id}` }, L(s.h))), el('a', { href: `#/ch/${n}/terms` }, t('keyTerms')));
    const prev = CHAPTERS[n - 2], next = CHAPTERS[n];
    return el('div', { class: 'page' },
      el('header', { class: 'chapter-head' },
        el('div', { class: 'eyebrow' }, `${t('chapterN', { n })} · ${t('pagesRange', { a: ch.pages[0], b: ch.pages[1] })}`),
        el('h1', {}, L(ch.title)),
        el('p', { class: 'lede' }, L(ch.blurb))),
      toc,
      ch.objectives.length ? el('div', { class: 'card' }, el('h3', {}, t('objectives')), el('ul', { class: 'prose' }, ch.objectives.map(o => el('li', {}, L(o)))), el('div', { class: 'blockcite' }, citeChip([ch.pages[0] + 1], n))) : null,
      domainCard(n),
      ch.sections.map(s => renderSection(ch, s)),
      el('section', { class: 'section', id: 'terms' },
        el('h2', {}, t('keyTerms')),
        el('dl', { class: 'glossary' }, ch.terms.map(x => el('div', { class: 'gl' }, el('dt', {}, L(x.term), citeChip(x.cite, n)), el('dd', {}, L(x.def)))))),
      el('div', { class: 'btnrow' }, readBtn, el('a', { class: 'button quiet', href: `#/quiz/${n}` }, iconEl('quiz', 'ic-sm'), ' ', t('takeQuiz'))),
      el('section', { class: 'card' },
        el('h3', {}, t('sourcesForChapter')),
        el('ul', { class: 'source-list' },
          el('li', {}, `${BOOK.author} ${BOOK.year}. `, el('i', {}, BOOK.title), `, ${t('chapterN', { n })}: ${L(ch.title)}, ${t('pages', { p: `${ch.pages[0]}–${ch.pages[1]}` })}. ${BOOK.publisher}.`)),
        el('h3', { style: 'margin-top:12px' }, t('furtherReading')),
        el('ul', { class: 'source-list' }, (CHAPTER_REFS[n] || []).map(k => el('li', {}, REFS[k], ' ', el('a', { href: catalogUrl(REFS[k]), target: '_blank', rel: 'noopener' }, t('findCopy'), ' ↗')))),
        webSourcesFor(ch),
        CHAPTER_REFS_FROM_LIST.has(n) ? el('p', { class: 'srcline' }, t('citeGap')) : null),
      el('nav', { class: 'btnrow pager' },
        prev ? el('a', { class: 'button quiet', href: `#/ch/${prev.n}` }, '← ', L(prev.title)) : null,
        next ? el('a', { class: 'button quiet', href: `#/ch/${next.n}` }, L(next.title), ' →') : null));
  },

  async labs() {
    const st = store.get();
    return el('div', { class: 'page' },
      el('h1', {}, t('labs')),
      el('p', { class: 'lede' }, t('labsIntro'), ` (${starsCount()}/${LAB_TOTAL()} ★)`),
      el('div', { class: 'figgrid' }, Object.entries(LABS).map(([id, lab]) => {
        const c = CHAPTERS[lab.ch - 1];
        return el('a', { class: 'figtile', href: `#/lab/${id}` },
          el('span', { class: 'tag' }, `${t('chapterN', { n: c.n })} · ${L(c.title)}`),
          el('h3', {}, st.stars[id] ? '★ ' : '', L(lab.title)),
          el('p', {}, L(lab.mission)));
      })));
  },

  async lab({ arg }) {
    const lab = LABS[arg];
    if (!lab) return VIEWS.labs();
    const ch = CHAPTERS[lab.ch - 1];
    return el('div', { class: 'page' },
      el('div', { class: 'eyebrow' }, el('a', { href: `#/ch/${ch.n}` }, `${t('chapterN', { n: ch.n })} · ${L(ch.title)}`)),
      labCard(arg),
      el('div', { class: 'btnrow' }, el('a', { class: 'button quiet', href: '#/labs' }, '← ', t('labs')), el('a', { class: 'button quiet', href: `#/ch/${ch.n}` }, t('openSection'), ': ', L(ch.title))));
  },

  practice: () => practice.hub(ctx),
  quiz: ({ arg }) => practice.chapterQuiz(ctx, Number(arg)),
  exam: () => practice.exam(ctx),
  cards: ({ arg }) => practice.cards(ctx, arg),
  wrong: () => practice.wrong(ctx),

  async glossary() {
    const all = (await loadAll()).flatMap(c => c.terms).sort((a, b) => L(a.term).localeCompare(L(b.term), lang()));
    const input = el('input', { class: 'field', type: 'search', placeholder: t('search'), 'aria-label': t('search') });
    const list = el('dl', { class: 'glossary' });
    const draw = () => {
      const q = input.value.trim().toLowerCase();
      list.replaceChildren(...all.filter(x => !q || (L(x.term) + ' ' + L(x.def) + ' ' + x.term.en).toLowerCase().includes(q)).map(x =>
        el('div', { class: 'gl' }, el('dt', {}, L(x.term), lang() !== 'en' ? el('span', { class: 'muted' }, ` · ${x.term.en}`) : null, citeChip(x.cite, x.ch)),
          el('dd', {}, L(x.def), ' ', el('a', { href: `#/ch/${x.ch}/terms`, class: 'muted' }, `${t('chapterN', { n: x.ch })} →`)))));
    };
    input.addEventListener('input', draw);
    draw();
    return el('div', { class: 'page' }, el('h1', {}, t('glossary')), el('p', { class: 'lede' }, t('glossaryHint')), input, list);
  },

  async library({ arg }) {
    let kind = arg === 'notes' ? 'notes' : 'bookmarks';
    const host = el('div', { class: 'results-wrap' });
    const draw = () => {
      const st = store.get();
      if (kind === 'bookmarks') {
        host.replaceChildren(st.bookmarks.length ? el('ul', { class: 'results' }, st.bookmarks.map(b => el('li', {}, el('a', { href: b.route }, el('strong', {}, b.title), el('small', {}, b.kind === 'lab' ? t('lab') : t('section'), b.ch ? ` · ${t('chapterN', { n: b.ch })}` : ''))))) : el('p', { class: 'muted' }, t('noBookmarks')));
      } else {
        const notes = Object.entries(st.notes).sort((a, b) => (b[1].at || '').localeCompare(a[1].at || ''));
        host.replaceChildren(notes.length ? el('ul', { class: 'results' }, notes.map(([id, n]) => el('li', {}, el('div', { class: 'card notecard' },
          el('a', { href: n.route }, el('strong', {}, n.title)),
          el('p', { class: 'notetext' }, n.text),
          el('div', { class: 'btnrow' },
            el('small', { class: 'muted' }, new Date(n.at).toLocaleString()),
            el('button', { type: 'button', class: 'chip', onclick: () => openNote({ id, ...n }, draw) }, t('editNote'))))))) : el('p', { class: 'muted' }, t('noNotes')));
      }
    };
    draw();
    const file = el('input', { type: 'file', accept: 'application/json,.json', hidden: true });
    file.addEventListener('change', async () => {
      try { store.importJSON(await file.files[0].text()); toast(t('imported')); draw(); } catch { toast(t('badFile')); }
      file.value = '';
    });
    return el('div', { class: 'page' },
      el('h1', {}, t('library')),
      seg([['bookmarks', t('bookmarks')], ['notes', t('notes')]], kind, k => { kind = k; draw(); }, 'seg full'),
      host,
      el('section', { class: 'card' }, el('h3', {}, t('backup')), el('p', { class: 'muted' }, t('backupHint')),
        el('div', { class: 'btnrow', style: 'margin-top:10px' },
          el('button', { type: 'button', class: 'button quiet small', onclick: downloadBackup }, t('exportData')),
          el('button', { type: 'button', class: 'button quiet small', onclick: () => file.click() }, t('importData')), file)));
  },

  async search() {
    const all = await loadAll();
    const idx = [];
    for (const c of all) {
      for (const s of c.sections) idx.push({ route: `#/ch/${c.n}/${s.id}`, title: `${c.n}. ${L(s.h)}`, text: s.b.map(b => b.type === 'list' ? b.body.map(x => L(x)).join(' ') : b.type === 'fig' ? '' : L(b.body)).join(' ') });
      for (const x of c.terms) idx.push({ route: `#/ch/${c.n}/terms`, title: `${L(x.term)} — ${t('keyTerms')}`, text: L(x.def) + ' ' + x.term.en });
    }
    for (const [id, lab] of Object.entries(LABS)) idx.push({ route: `#/lab/${id}`, title: `${t('lab')}: ${L(lab.title)}`, text: L(lab.mission) });
    const input = el('input', { class: 'field', type: 'search', placeholder: t('searchHint'), 'aria-label': t('search'), autocomplete: 'off' });
    const results = el('ul', { class: 'results' });
    const run = () => {
      const q = input.value.trim().toLowerCase();
      if (!q) { results.replaceChildren(); return; }
      const hits = idx.filter(x => (x.title + ' ' + x.text).toLowerCase().includes(q)).slice(0, 40);
      results.replaceChildren(...(hits.length ? hits.map(h => {
        const i = h.text.toLowerCase().indexOf(q);
        const snip = i >= 0 ? (i > 40 ? '…' : '') + h.text.slice(Math.max(0, i - 40), i + 90).replace(/\*\*/g, '') + '…' : '';
        return el('li', {}, el('a', { href: h.route }, el('strong', {}, h.title), el('small', {}, snip)));
      }) : [el('li', { class: 'muted' }, t('noResults'))]));
      try { sessionStorage.setItem('arbor.q', input.value); } catch { /* ignore */ }
    };
    input.addEventListener('input', run);
    try { input.value = sessionStorage.getItem('arbor.q') || ''; } catch { /* ignore */ }
    run();
    setTimeout(() => input.focus(), 50);
    return el('div', { class: 'page' }, el('h1', {}, t('search')), input, results);
  },

  async settings() {
    const st = store.get();
    let themeSeg = null;
    const syncTheme = () => themeSeg?.querySelectorAll('button').forEach(b => { const on = b.dataset.v === store.get().theme; b.classList.toggle('on', on); b.setAttribute('aria-pressed', String(on)); });
    const row = (title, control) => el('div', { class: 'setrow' }, el('h3', {}, title), control);
    const status = el('span', {}, '…');
    offlineStatus().then(ok => { status.textContent = t(ok ? 'offlineReady' : 'offlineNotYet'); });
    const share = el('div');
    renderShare(share, APP_URL);
    const label = window.WhatsNew ? window.WhatsNew.label(RELEASES) : `v${RELEASES[0].v} · ${RELEASES[0].date}`;
    return el('div', { class: 'page' },
      el('h1', {}, t('settings')),
      el('div', { class: 'card setgroup' },
        row(t('language'), seg(LANGS.map(l => [l, LANG_NATIVE[l]]), st.lang, l => store.setLang(l), 'seg full')),
        row(t('theme'), el('div', {}, themeSeg = seg([['auto', t('themeAuto')], ['light', t('themeLight')], ['dark', t('themeDark')]], st.theme, th => store.setTheme(th), 'seg full'), el('p', { class: 'muted', style: 'font-size:.85rem;margin-top:6px' }, t('themeNote')))),
        row(t('lightLooks'), looks(store.LIGHT_THEMES, st.lightTheme, n => { store.setLightTheme(n); syncTheme(); })),
        row(t('darkLooks'), looks(store.DARK_THEMES, st.darkTheme, n => { store.setDarkTheme(n); syncTheme(); })),
        row(t('textSize'), el('div', {}, seg(store.SCALES.map(sc => [sc, `${Math.round(sc * 100)}%`]), st.scale, sc => store.setScale(sc), 'seg full'), el('p', { class: 'text-sample' }, t('textSample'))))),
      el('h2', {}, t('share')),
      el('div', { class: 'card' }, el('p', { class: 'muted' }, t('shareHint')), share),
      el('h2', {}, t('about')),
      el('div', { class: 'card about' },
        el('p', { class: 'lede' }, t('tagline')),
        el('dl', { class: 'keyval', style: 'margin-top:12px' },
          el('dt', {}, t('version')), el('dd', {}, label, ' · ', el('a', { href: '#', onclick: e => { e.preventDefault(); window.WhatsNew?.history(); } }, t('allUpdates'))),
          el('dt', {}, t('offline')), el('dd', {}, status),
          el('dt', {}, t('primarySource')), el('dd', {}, bookRef())),
        el('p', { class: 'muted', style: 'margin-top:12px' }, t('createdBy'), ' ', t('disclaimer')),
        el('div', { class: 'btnrow', style: 'margin-top:12px' },
          el('a', { class: 'button quiet small', href: '#/sources' }, t('sources')),
          el('a', { class: 'button quiet small', href: '#/glossary' }, t('glossary')),
          el('button', { type: 'button', class: 'button quiet small', onclick: () => { if (confirm(t('resetConfirm'))) { store.resetProgress(); toast(t('resetDone')); } } }, t('resetProgress')))));
  },

  async blueprint() {
    const max = Math.max(...DOMAINS.map(d => d.w));
    return el('div', { class: 'page' },
      el('div', { class: 'eyebrow' }, 'ISA · Job Task Analysis 2022'),
      el('h1', {}, t('blueprint')),
      el('p', { class: 'lede' }, t('blueprintIntro')),
      el('p', {}, webChip('outline')),
      el('div', { class: 'card' }, el('div', { class: 'domainbars' }, DOMAINS.map(d => el('a', { href: `#/blueprint/${d.id}`, class: 'dbar', onclick: e => { e.preventDefault(); document.getElementById(`d-${d.id}`)?.scrollIntoView({ behavior: 'smooth' }); } },
        el('span', { class: 'dname' }, L(d.name)), el('span', { class: 'dtrack' }, el('span', { style: `width:${(d.w / max) * 100}%` })), el('b', {}, `${d.w}%`))))),
      el('a', { class: 'button', href: '#/exam' }, iconEl('timer', 'ic-sm'), ' ', t('mockExam'), ' · ', t('weighted')),
      DOMAINS.map(d => el('section', { class: 'card domain', id: `d-${d.id}` },
        el('div', { class: 'sechead' }, el('h2', {}, L(d.name)), el('span', { class: 'badge ok' }, `${d.w}%`)),
        el('h3', { style: 'margin-top:8px' }, t('tasks')),
        el('ol', { class: 'prose' }, d.tasks.map(x => el('li', {}, L(x)))),
        el('h3', { style: 'margin-top:8px' }, t('studyIn')),
        el('div', { class: 'chips' }, d.ch.map(n => el('a', { class: 'chip', href: `#/ch/${n}` }, `${n}. ${L(CHAPTERS[n - 1].title)}`))),
        el('h3', { style: 'margin-top:8px' }, t('outlineAdds')),
        el('ul', { class: 'prose' }, d.extra.map(x => el('li', {}, L(x)))),
        el('p', { class: 'blockcite' }, webChip('outline'), el('span', { class: 'muted', style: 'font-size:.75rem;margin-left:6px' }, `p. ${d.page}`)))));
  },

  async sources() {
    const used = new Set(Object.values(CHAPTER_REFS).flat());
    return el('div', { class: 'page' },
      el('h1', {}, t('sources')),
      el('p', { class: 'lede' }, t('sourcesIntro')),
      el('section', { class: 'card' }, el('h2', {}, t('primarySource')),
        el('p', { class: 'refcard', style: 'margin-top:8px' }, `${BOOK.author} ${BOOK.year}. `, el('a', { href: BOOK_URL, target: '_blank', rel: 'noopener' }, el('i', {}, BOOK.title), ' ↗'), `. ${BOOK.publisher}. ISBN ${BOOK.isbn}.`),
        el('ul', { class: 'source-list', style: 'margin-top:10px' }, CHAPTERS.map(c => el('li', {}, el('a', { href: `#/ch/${c.n}` }, `${t('chapterN', { n: c.n })}: ${L(c.title)}`), `, ${t('pages', { p: `${c.pages[0]}–${c.pages[1]}` })}`))),
        el('p', { class: 'caution', 'data-label': t('verify'), style: 'margin-top:12px' }, t('citeGapSummary'))),
      el('section', { class: 'card' }, el('h2', {}, t('otherSources')),
        el('p', { class: 'muted', style: 'margin-top:6px' }, t('webSourcesIntro')),
        el('ul', { class: 'source-list', style: 'margin-top:8px' }, Object.values(WEB).map(x => el('li', {}, x.text, ' ', el('a', { href: x.url, target: '_blank', rel: 'noopener' }, t('openSource'), ' ↗'), el('br'), el('small', { class: 'muted' }, x.url, ` · ${t('accessed')} 2026-12-02`))))),
      el('section', { class: 'card' }, el('h2', {}, t('guideResources')),
        el('p', { class: 'muted', style: 'margin-top:6px' }, t('findCopyHint')),
        el('ul', { class: 'source-list', style: 'margin-top:8px' }, Object.entries(REFS).filter(([k]) => used.has(k)).map(([, v]) => el('li', {}, v, ' ', el('a', { href: catalogUrl(v), target: '_blank', rel: 'noopener' }, t('findCopy'), ' ↗'))))));
  },
};

function domainCard(n) {
  const ds = domainOf(n);
  if (!ds.length) return null;
  return el('section', { class: 'card domaincard' },
    el('div', { class: 'eyebrow' }, t('examDomain')),
    ds.map(d => el('div', { class: 'dline' }, el('a', { href: '#/blueprint' }, el('strong', {}, L(d.name))), el('span', { class: 'badge ok' }, `${d.w}%`))),
    el('details', {}, el('summary', {}, t('outlineAdds')),
      el('ul', { class: 'prose' }, ds.flatMap(d => d.extra).map(x => el('li', {}, L(x))))),
    el('div', { class: 'blockcite' }, webChip('outline')));
}

function webSourcesFor(ch) {
  const keys = new Set();
  for (const s of ch.sections) for (const b of s.b) for (const c of b.cite || []) if (typeof c === 'string' && WEB[c]) keys.add(c);
  const lab = LABS[ch.lab]; for (const k of lab?.extra || []) keys.add(k);
  if (!keys.size) return null;
  return el('div', {}, el('h3', { style: 'margin-top:12px' }, t('otherSources')),
    el('ul', { class: 'source-list' }, [...keys].map(k => el('li', {}, WEB[k].text, ' ', el('a', { href: WEB[k].url, target: '_blank', rel: 'noopener' }, t('openSource'), ' ↗')))));
}

function stat(big, small) { return el('div', { class: 'stat' }, el('b', {}, big), el('span', {}, small)); }

function chapterList() {
  const st = store.get();
  return el('ul', { class: 'chlist' }, CHAPTERS.map(c => el('li', {}, el('a', { href: `#/ch/${c.n}` },
    el('span', { class: 'chnum' }, String(c.n)),
    el('span', {}, el('span', { class: 'chtitle' }, L(c.title)), el('br'), el('span', { class: 'chmeta' }, L(c.blurb)),
      st.quiz[c.n] != null ? el('span', { class: 'chmeta' }, ` · ${t('best', { s: st.quiz[c.n] })}`) : null),
    el('span', { class: 'chmeta' }, st.read[c.n] ? el('span', { class: 'check' }, '✓') : '', st.stars[c.lab] ? el('span', { style: 'color:var(--accent)' }, ' ★') : '')))));
}

function renderSection(ch, s) {
  const route = `#/ch/${ch.n}/${s.id}`;
  const item = { id: `s:${ch.n}:${s.id}`, route, title: `${ch.n}. ${L(s.h)}`, ch: ch.n, kind: 'section' };
  return el('section', { class: 'section', id: s.id },
    el('div', { class: 'sechead' }, el('h2', {}, L(s.h)), el('div', { class: 'btnrow' }, noteBtn(item), bookmarkBtn(item))),
    el('div', { class: 'prose' }, s.b.map(b => renderBlock(ch, b))));
}

function renderBlock(ch, b) {
  const cite = citeChip(b.cite, ch.n);
  switch (b.type) {
    case 'p': return el('p', {}, el('span', { html: md(L(b.body)) }), cite);
    case 'key': return el('div', { class: 'keypoint', 'data-label': t('examFocus') }, el('span', { html: md(L(b.body)) }), cite);
    case 'safe': return el('div', { class: 'caution', 'data-label': t('safetyLabel') }, el('span', { html: md(L(b.body)) }), cite);
    case 'list': return el('div', {}, el('ul', {}, b.body.map(x => el('li', { html: md(L(x)) }))), el('div', { class: 'blockcite' }, cite));
    case 'table': return el('div', {}, el('div', { class: 'tablewrap' }, el('table', {},
      el('thead', {}, el('tr', {}, b.body.head.map(h => el('th', {}, L(h))))),
      el('tbody', {}, b.body.rows.map(r => el('tr', {}, r.map(c => el('td', { html: md(L(c)) }))))))), el('div', { class: 'blockcite' }, cite));
    case 'fig': return labCard(b.body);
    default: return null;
  }
}

function labCard(id) {
  const lab = LABS[id];
  if (!lab) return null;
  const item = { id: `lab:${id}`, route: `#/lab/${id}`, title: L(lab.title), ch: lab.ch, kind: 'lab' };
  return mountLab(id, { citeChip, bookmarkBtn: () => bookmarkBtn(item), onStar: () => { if (store.star(id)) return true; return false; }, isStarred: () => !!store.get().stars[id], unstar: () => store.unstar(id) });
}

function looks(names, cur, onPick) {
  const C = {
    classic: ['#f8fafd', '#ffffff', '#2f7d4f'], paper: ['#f6f1e7', '#fffdf8', '#a8571a'],
    mint: ['#eef7f3', '#ffffff', '#0b7f62'], lavender: ['#f5f3fc', '#ffffff', '#5b45c4'],
    midnight: ['#0e141e', '#151d2a', '#6fcf97'], oled: ['#000000', '#0d0d0d', '#6fcf97'],
    slate: ['#23272f', '#2c313b', '#8cbcea'], grape: ['#17121f', '#221a2e', '#b89dff'],
  };
  const wrap = el('div', { class: 'looks' });
  const draw = v => wrap.querySelectorAll('.look').forEach(b => { b.classList.toggle('on', b.dataset.v === v); b.setAttribute('aria-pressed', String(b.dataset.v === v)); });
  for (const n of names) {
    const [bg, surface, accent] = C[n];
    wrap.append(el('button', { type: 'button', class: 'look', 'data-v': n, onclick: () => { draw(n); onPick(n); } },
      el('span', { class: 'look-prev', style: `background:${bg}` }, el('span', { class: 'look-card', style: `background:${surface}` }, el('i', { style: `background:${accent}` }), el('b'))),
      el('span', { class: 'look-name' }, t(`look_${n}`))));
  }
  draw(cur);
  return wrap;
}

function downloadBackup() {
  const blob = new Blob([store.exportJSON()], { type: 'application/json' });
  const a = el('a', { href: URL.createObjectURL(blob), download: `arborist-notes-${store.today()}.json` });
  document.body.append(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 2000);
}

async function offlineStatus() {
  try { const keys = await caches.keys(); return keys.some(k => k.startsWith('arbor-')); } catch { return false; }
}

let deferredInstall = null;
addEventListener('beforeinstallprompt', e => { e.preventDefault(); deferredInstall = e; if (location.hash === '' || location.hash === '#/') render(); });
function installHint() {
  const standalone = matchMedia('(display-mode: standalone)').matches || navigator.standalone;
  if (standalone) return null;
  if (deferredInstall) return el('div', { class: 'card installcard' }, el('button', { type: 'button', class: 'button', onclick: async () => { deferredInstall.prompt(); await deferredInstall.userChoice; deferredInstall = null; render(); } }, iconEl('leaf', 'ic-sm'), ' ', t('install')));
  if (/iphone|ipad|ipod/i.test(navigator.userAgent)) return el('div', { class: 'card installcard muted' }, t('iosInstall'));
  return null;
}

/* ---------- language picker (first launch) ---------- */
function languagePicker(first) {
  let pick = store.get().lang;
  const opts = el('div', { class: 'langopts' }, LANGS.map(l => el('button', { type: 'button', class: `langopt${l === pick ? ' on' : ''}`, lang: l === 'zh' ? 'zh-Hans' : l, 'data-l': l,
    onclick: () => { pick = l; opts.querySelectorAll('.langopt').forEach(b => b.classList.toggle('on', b.dataset.l === l)); setLang(l); box.querySelector('h2').textContent = t('chooseLang'); hint.textContent = t('chooseLangHint'); go.textContent = t('continue'); } },
  el('strong', {}, LANG_NATIVE[l]), el('small', {}, { en: 'English', zh: 'Chinese · 简体中文', ms: 'Malay' }[l]))));
  const hint = el('p', { class: 'muted' }, t('chooseLangHint'));
  const go = el('button', { type: 'button', class: 'button', onclick: () => { closeSheet(); store.setLang(pick); } }, t('continue'));
  const box = sheet(t('chooseLang'), el('div', { class: 'langpick' }, first ? el('img', { src: 'icons/icon-192.png', alt: '', width: 72, height: 72, class: 'langlogo' }) : null, opts, hint), { actions: [go] });
  return box;
}

/* ---------- router ---------- */
const ctx = { citeChip, labCard, bookmarkBtn };
const TABS = [['home', '#/', 'home'], ['book', '#/chapters', 'learn'], ['lab', '#/labs', 'labs'], ['quiz', '#/practice', 'practice'], ['note', '#/library', 'library']];

function parse() {
  const h = location.hash.replace(/^#\/?/, '');
  const [view, arg, anchor] = h.split('/');
  const map = { '': 'home', ch: 'chapter' };
  return { view: map[view] ?? view, arg, anchor };
}

let renderSeq = 0;
async function render() {
  const seq = ++renderSeq;
  const r = parse();
  const fn = VIEWS[r.view] || VIEWS.home;
  let node;
  try { node = await fn(r); } catch (e) { console.error(e); node = el('div', { class: 'page' }, el('p', {}, String(e))); }
  if (seq !== renderSeq) return;
  main.replaceChildren(node);
  drawChrome(r.view);
  if (r.anchor) { const a = document.getElementById(r.anchor); if (a) a.scrollIntoView({ block: 'start' }); }
  else scrollTo(0, 0);
  if (['chapter', 'lab'].includes(r.view)) store.setLast(location.hash);
  document.title = `${t('appName')}`;
}

function drawChrome(view) {
  const active = { home: 'home', chapters: 'learn', chapter: 'learn', labs: 'labs', lab: 'labs', practice: 'practice', blueprint: 'practice', quiz: 'practice', exam: 'practice', cards: 'practice', wrong: 'practice', library: 'library' }[view];
  const bar = document.getElementById('tabbar');
  bar.replaceChildren(...TABS.map(([ic, href, key]) => el('a', { href, class: key === active ? 'on' : null, 'aria-current': key === active ? 'page' : null, html: `${icon(ic)}<span>${t(key)}</span>` })));
  document.getElementById('brandText').textContent = t('appName');
  document.getElementById('starPill').textContent = `★ ${starsCount()}/${LAB_TOTAL()}`;
  for (const [id, key] of [['searchBtn', 'search'], ['langBtn', 'language'], ['setBtn', 'settings']]) document.getElementById(id).setAttribute('aria-label', t(key));
}

function boot() {
  const st = store.init();
  setLang(st.lang);
  store.applyToDocument();
  matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => store.applyToDocument());
  store.subscribe(what => {
    if (what === 'lang') { setLang(store.get().lang); store.applyToDocument(); render(); }
    else if (['theme', 'scale', 'import'].includes(what)) { store.applyToDocument(); if (what === 'import') { setLang(store.get().lang); } }
    else if (what === 'stars') drawChrome(parse().view);
    else if (what === 'reset') render();
  });
  document.getElementById('searchBtn').innerHTML = icon('search');
  document.getElementById('langBtn').innerHTML = icon('globe');
  document.getElementById('setBtn').innerHTML = icon('gear');
  document.getElementById('searchBtn').addEventListener('click', () => { location.hash = '#/search'; });
  document.getElementById('setBtn').addEventListener('click', () => { location.hash = '#/settings'; });
  document.getElementById('langBtn').addEventListener('click', () => languagePicker(false));
  addEventListener('hashchange', render);
  render().then(() => {
    if (!st.chosen) languagePicker(true);
    const isNew = !st.chosen && !Object.keys(st.read).length;
    if (window.WhatsNew) {
      window.WhatsNew.init({ version: RELEASES[0].v, releases: RELEASES, key: 'arbor.seenVersion', lang: () => lang(), isNewUser: () => isNew });
    }
  });
  registerSW();
}

function registerSW() {
  if (!('serviceWorker' in navigator) || location.protocol === 'file:') return;
  navigator.serviceWorker.register('sw.js').then(reg => {
    const offer = w => window.WhatsNew ? window.WhatsNew.offerUpdate(() => w.postMessage('skipWaiting')) : w.postMessage('skipWaiting');
    if (reg.waiting && navigator.serviceWorker.controller) offer(reg.waiting);
    reg.addEventListener('updatefound', () => {
      const w = reg.installing;
      w?.addEventListener('statechange', () => { if (w.state === 'installed' && navigator.serviceWorker.controller) offer(w); });
    });
    const check = () => reg.update().catch(() => {});
    document.addEventListener('visibilitychange', () => { if (!document.hidden) check(); });
    setInterval(check, 15 * 60 * 1000);
  }).catch(() => {});
  let reloaded = false;
  navigator.serviceWorker.addEventListener('controllerchange', () => { if (!reloaded) { reloaded = true; location.reload(); } });
}

boot();
