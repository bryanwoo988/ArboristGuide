/* Preferences, progress, bookmarks and notes. Everything lives in one
   localStorage key; if storage is blocked (private mode) the app keeps
   working in memory and simply forgets on reload. Stored values are
   checked, not trusted. */

import { LANGS } from './i18n.js';

export const KEY = 'arbor.v1';
export const THEMES = ['auto', 'light', 'dark'];
export const LIGHT_THEMES = ['classic', 'paper', 'mint', 'lavender'];
export const DARK_THEMES = ['midnight', 'oled', 'slate', 'grape'];
export const SCALES = [1, 1.15, 1.3, 1.5];

const DEFAULTS = () => ({
  lang: 'en', chosen: false,
  theme: 'auto', lightTheme: 'classic', darkTheme: 'midnight', scale: 1,
  read: {}, stars: {}, quiz: {}, exams: [], wrong: [], cards: {},
  bookmarks: [], notes: {}, last: '',
});

const isObj = v => v && typeof v === 'object' && !Array.isArray(v);
const DAY = /^\d{4}-\d{2}-\d{2}$/;
let state = DEFAULTS();
let storage = null;
const listeners = new Set();

function sanitise(raw) {
  const d = DEFAULTS();
  if (!isObj(raw)) return d;
  return {
    lang: LANGS.includes(raw.lang) ? raw.lang : d.lang,
    chosen: raw.chosen === true,
    theme: THEMES.includes(raw.theme) ? raw.theme : d.theme,
    lightTheme: LIGHT_THEMES.includes(raw.lightTheme) ? raw.lightTheme : d.lightTheme,
    darkTheme: DARK_THEMES.includes(raw.darkTheme) ? raw.darkTheme : d.darkTheme,
    scale: SCALES.includes(raw.scale) ? raw.scale : d.scale,
    read: isObj(raw.read) ? Object.fromEntries(Object.entries(raw.read).filter(([, v]) => v === true)) : {},
    stars: isObj(raw.stars) ? Object.fromEntries(Object.entries(raw.stars).filter(([, v]) => v === true)) : {},
    quiz: isObj(raw.quiz) ? Object.fromEntries(Object.entries(raw.quiz).filter(([, v]) => Number.isFinite(v))) : {},
    exams: Array.isArray(raw.exams) ? raw.exams.filter(e => isObj(e) && DAY.test(e.date) && Number.isFinite(e.pct)).slice(-30) : [],
    wrong: Array.isArray(raw.wrong) ? [...new Set(raw.wrong.filter(x => typeof x === 'string'))].slice(-300) : [],
    cards: isObj(raw.cards) ? Object.fromEntries(Object.entries(raw.cards).filter(([, c]) => isObj(c) && Number.isInteger(c.box) && DAY.test(c.due))) : {},
    bookmarks: Array.isArray(raw.bookmarks) ? raw.bookmarks.filter(b => isObj(b) && typeof b.id === 'string' && typeof b.route === 'string') : [],
    notes: isObj(raw.notes) ? Object.fromEntries(Object.entries(raw.notes).filter(([, n]) => isObj(n) && typeof n.text === 'string' && typeof n.route === 'string')) : {},
    last: typeof raw.last === 'string' ? raw.last : '',
  };
}

function save() { try { storage?.setItem(KEY, JSON.stringify(state)); } catch { /* not persisted */ } }
function change(what) { save(); for (const fn of listeners) fn(what); }

export function init(s = globalThis.localStorage) {
  storage = s ?? null;
  let raw = {};
  try { raw = JSON.parse(storage?.getItem(KEY) || '{}'); } catch { raw = {}; }
  state = sanitise(raw);
  return state;
}
export const get = () => state;
export const subscribe = fn => (listeners.add(fn), () => listeners.delete(fn));

export function setLang(l) { if (LANGS.includes(l)) { state.lang = l; state.chosen = true; change('lang'); } }
export function setTheme(th) { if (THEMES.includes(th)) { state.theme = th; change('theme'); } }
/* Picking a look also shows it: if the screen is currently on the other
   side (fixed, or "auto" following the phone), switch to that side. */
const sideNow = () => state.theme === 'auto' ? (globalThis.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light') : state.theme;
export function setLightTheme(n) { if (LIGHT_THEMES.includes(n)) { state.lightTheme = n; if (sideNow() !== 'light') state.theme = 'light'; change('theme'); } }
export function setDarkTheme(n) { if (DARK_THEMES.includes(n)) { state.darkTheme = n; if (sideNow() !== 'dark') state.theme = 'dark'; change('theme'); } }
export function setScale(sc) { if (SCALES.includes(sc)) { state.scale = sc; change('scale'); } }

export function markRead(ch, on) { if (on) state.read[ch] = true; else delete state.read[ch]; change('read'); }
export function star(id) { if (state.stars[id]) return false; state.stars[id] = true; change('stars'); return true; }
export function unstar(id) { delete state.stars[id]; change('stars'); }
export function setQuizBest(ch, pct) { if (!(state.quiz[ch] >= pct)) { state.quiz[ch] = pct; change('quiz'); } }
export function addExam(pct, seconds) { state.exams.push({ date: today(), pct, seconds }); state.exams = state.exams.slice(-30); change('exams'); }
export function addWrong(id) { state.wrong = [...state.wrong.filter(x => x !== id), id].slice(-300); change('wrong'); }
export function removeWrong(id) { state.wrong = state.wrong.filter(x => x !== id); change('wrong'); }
export function setCard(id, card) { state.cards[id] = card; change('cards'); }
export function setLast(route) { state.last = route; save(); }

export function isBookmarked(id) { return state.bookmarks.some(b => b.id === id); }
export function toggleBookmark(b) {
  if (isBookmarked(b.id)) state.bookmarks = state.bookmarks.filter(x => x.id !== b.id);
  else state.bookmarks.unshift({ ...b, at: new Date().toISOString() });
  change('bookmarks');
  return isBookmarked(b.id);
}
export function getNote(id) { return state.notes[id]; }
export function setNote(id, data) {
  const text = (data.text || '').trim();
  if (!text) delete state.notes[id];
  else state.notes[id] = { ...data, text, at: new Date().toISOString() };
  change('notes');
}

export function resetProgress() {
  Object.assign(state, { read: {}, stars: {}, quiz: {}, exams: [], wrong: [], cards: {} });
  change('reset');
}

export function exportJSON() { return JSON.stringify({ app: 'arborist-study-guide', v: 1, data: state }, null, 1); }
export function importJSON(text) {
  const obj = JSON.parse(text);
  if (!isObj(obj) || obj.app !== 'arborist-study-guide' || !isObj(obj.data)) throw new Error('bad file');
  const incoming = sanitise(obj.data);
  // Merge notes and bookmarks so a restore never loses what is already here.
  const bm = new Map([...state.bookmarks, ...incoming.bookmarks].map(b => [b.id, b]));
  state = { ...incoming, notes: { ...state.notes, ...incoming.notes }, bookmarks: [...bm.values()], lang: state.lang, chosen: true };
  change('import');
}

export function today() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

/* The stylesheet reads these attributes; `auto` follows the phone. */
export function applyToDocument(doc = document) {
  const r = doc.documentElement;
  const dark = globalThis.matchMedia?.('(prefers-color-scheme: dark)').matches;
  const side = state.theme === 'auto' ? (dark ? 'dark' : 'light') : state.theme;
  r.dataset.theme = side;
  r.dataset.palette = side === 'dark' ? state.darkTheme : state.lightTheme;
  r.lang = state.lang === 'zh' ? 'zh-Hans' : state.lang;
  r.style.setProperty('--font-scale', String(state.scale));
  const bg = getComputedStyle(r).getPropertyValue('--bg').trim();
  if (bg) doc.querySelectorAll('meta[name="theme-color"]').forEach(m => m.setAttribute('content', bg));
}
