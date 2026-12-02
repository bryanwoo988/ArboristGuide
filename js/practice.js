/* Practice: chapter quizzes, mock exam, flashcards and mistake review.
   Questions are original to this app; each cites the Guide's page. */

import { t, L } from './i18n.js';
import * as store from './store.js';
import { el, iconEl, shuffle, toast, confetti } from './ui.js';
import { CHAPTERS, loadChapter, loadAll } from './content/index.js';
import { DOMAINS } from './exam.js';

export async function hub() {
  const st = store.get();
  const all = await loadAll();
  const total = all.reduce((a, c) => a + c.quiz.length, 0);
  const best = st.exams.length ? Math.max(...st.exams.map(e => e.pct)) : null;
  return el('div', { class: 'page' },
    el('h1', {}, t('practice')),
    el('p', { class: 'lede' }, t('practiceIntro')),
    el('div', { class: 'grid2' },
      tile('#/exam', 'timer', t('mockExam'), t('mockExamHint') + (best != null ? ` ${t('best', { s: best })}` : '')),
      tile('#/blueprint', 'target', t('blueprint'), t('blueprintHint')),
      tile('#/cards', 'cards', t('flashcards'), t('flashcardsHint')),
      tile('#/wrong', 'quiz', `${t('wrongAnswers')} (${st.wrong.length})`, t('wrongHint')),
      tile('#/glossary', 'book', t('glossary'), t('glossaryHint'))),
    el('h2', {}, t('chapterQuizzes'), el('span', { class: 'muted', style: 'font-size:.9rem;font-weight:500' }, ` · ${t('questionsCount', { n: total })}`)),
    el('ul', { class: 'chlist' }, all.map(c => el('li', {}, el('a', { href: `#/quiz/${c.n}` },
      el('span', { class: 'chnum' }, String(c.n)),
      el('span', {}, el('span', { class: 'chtitle' }, L(c.title)), el('br'), el('span', { class: 'chmeta' }, t('questionsCount', { n: c.quiz.length }))),
      el('span', { class: 'chmeta' }, st.quiz[c.n] != null ? t('best', { s: st.quiz[c.n] }) : '›'))))));
}
function tile(href, ic, title, text) {
  return el('a', { class: 'figtile', href }, el('span', { class: 'tag' }, iconEl(ic, 'ic-sm')), el('h3', {}, title), el('p', {}, text));
}

/* One runner for every question set. */
function runner(ctx, { title, items, onDone, back }) {
  let i = 0, right = 0;
  const per = {};
  const host = el('div', { class: 'quiz card' });
  const start = Date.now();
  const timer = el('span', { class: 'timer' });
  const tick = setInterval(() => { if (!host.isConnected) return clearInterval(tick); const s = Math.round((Date.now() - start) / 1000); timer.textContent = `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; }, 1000);

  function draw() {
    const q = items[i];
    const order = q._order || (q._order = shuffle(q.opts.map((_, k) => k)));
    let answered = false;
    const explain = el('div', { class: 'explain', hidden: true });
    const next = el('button', { type: 'button', class: 'button', hidden: true, onclick: () => { i++; if (i < items.length) draw(); else finish(); } }, i + 1 < items.length ? t('nextQ') : t('finish'));
    const opts = el('div', { class: 'opts' }, order.map((k, j) => {
      const b = el('button', { type: 'button', class: 'opt' }, el('span', { class: 'letter' }, 'ABCD'[j]), el('span', {}, L(q.opts[k])));
      b.addEventListener('click', () => {
        if (answered) return;
        answered = true;
        const ok = k === q.a;
        per[q.ch] = per[q.ch] || [0, 0]; per[q.ch][1]++;
        if (ok) { right++; per[q.ch][0]++; store.removeWrong(q.id); } else store.addWrong(q.id);
        opts.querySelectorAll('.opt').forEach((x, jj) => { x.disabled = true; if (order[jj] === q.a) x.classList.add('right'); });
        if (!ok) b.classList.add('wrong');
        explain.hidden = false;
        explain.replaceChildren(el('strong', { style: `color:var(--${ok ? 'ok' : 'bad'})` }, ok ? t('correct') : t('incorrect')), el('p', {}, L(q.why), ctx.citeChip(q.cite, q.ch)));
        next.hidden = false;
        next.focus();
      });
      return b;
    }));
    host.replaceChildren(
      el('div', { class: 'qmeta' }, el('span', {}, t('question', { i: i + 1, n: items.length })), el('span', {}, `${t('chapterN', { n: q.ch })} · `, timer)),
      el('div', { class: 'progress' }, el('span', { style: `width:${(i / items.length) * 100}%` })),
      el('p', { class: 'qtext' }, L(q.q)), opts, explain, el('div', { class: 'btnrow' }, next));
  }
  function finish() {
    clearInterval(tick);
    const pct = Math.round((100 * right) / items.length);
    const secs = Math.round((Date.now() - start) / 1000);
    onDone?.(pct, secs);
    if (pct >= 80) confetti();
    host.replaceChildren(
      el('p', { class: 'muted' }, t('yourScore')),
      el('div', { class: 'scorebig' }, `${pct}%`),
      el('p', {}, `${right} / ${items.length} · ${t('examTime')} ${Math.floor(secs / 60)}:${String(secs % 60).padStart(2, '0')}`),
      Object.keys(per).length > 1 ? domainResults(items, per) : null,
      el('p', { class: 'muted' }, t('passMark')),
      el('div', { class: 'btnrow' }, el('button', { type: 'button', class: 'button', onclick: () => { items.forEach(q => delete q._order); i = 0; right = 0; for (const k in per) delete per[k]; draw(); } }, t('tryAgain')), back));
  }
  draw();
  return el('div', { class: 'page' }, el('h1', {}, title), host);
}

export async function chapterQuiz(ctx, n) {
  if (!(n >= 1 && n <= 16)) return hub(ctx);
  const ch = await loadChapter(n);
  return runner(ctx, {
    title: `${t('takeQuiz')}: ${L(ch.title)}`, items: shuffle(ch.quiz),
    onDone: pct => store.setQuizBest(n, pct),
    back: el('a', { class: 'button quiet', href: `#/ch/${n}` }, '← ', L(ch.title)),
  });
}

/* 40 questions shared out by the ISA exam-outline domain weights
   (Job Task Analysis 2022), drawn from the chapters mapped to each domain. */
export function weightedPick(all, total = 40) {
  const quotas = DOMAINS.map(d => ({ d, n: Math.max(1, Math.round((total * d.w) / 100)) }));
  let diff = total - quotas.reduce((a, q) => a + q.n, 0);
  quotas.sort((a, b) => b.d.w - a.d.w);
  for (let i = 0; diff !== 0; i = (i + 1) % quotas.length) { quotas[i].n += Math.sign(diff); diff -= Math.sign(diff); }
  const out = [];
  for (const { d, n } of quotas) out.push(...shuffle(all.filter(q => d.ch.includes(q.ch))).slice(0, n));
  return shuffle(out);
}

function domainResults(items, per) {
  const byDom = DOMAINS.map(d => { const [a, b] = d.ch.reduce((s, c) => { const v = per[c] || [0, 0]; return [s[0] + v[0], s[1] + v[1]]; }, [0, 0]); return { d, a, b }; }).filter(x => x.b);
  return el('div', {}, el('h3', {}, t('domainScores')), el('ul', { class: 'source-list' }, byDom.map(({ d, a, b }) => el('li', {}, `${L(d.name)} (${d.w}%): ${a}/${b}`))));
}

export async function exam(ctx) {
  const all = (await loadAll()).flatMap(c => c.quiz);
  return runner(ctx, {
    title: t('mockExam'), items: weightedPick(all),
    onDone: (pct, secs) => store.addExam(pct, secs),
    back: el('a', { class: 'button quiet', href: '#/practice' }, '← ', t('practice')),
  });
}

export async function wrong(ctx) {
  const ids = new Set(store.get().wrong);
  const items = (await loadAll()).flatMap(c => c.quiz).filter(q => ids.has(q.id));
  if (!items.length) return el('div', { class: 'page' }, el('h1', {}, t('wrongAnswers')), el('p', { class: 'lede' }, t('noWrong')), el('a', { class: 'button quiet', href: '#/practice' }, '← ', t('practice')));
  return runner(ctx, { title: t('wrongAnswers'), items: shuffle(items), back: el('a', { class: 'button quiet', href: '#/practice' }, '← ', t('practice')) });
}

/* Leitner boxes: right moves a card up a box (seen again after 1, 2, 4, 8,
   16 days); wrong sends it back to box 1. */
const GAP_DAYS = [0, 1, 2, 4, 8, 16];
function addDays(n) { const d = new Date(); d.setDate(d.getDate() + n); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; }

export async function cards(ctx, arg) {
  const chN = Number(arg) || 0;
  const all = (await loadAll()).flatMap(c => c.terms).filter(x => !chN || x.ch === chN);
  const today = store.today();
  const due = () => shuffle(all.filter(x => { const c = store.get().cards[x.id]; return !c || c.due <= today; }));
  let queue = due();
  const host = el('div', { class: 'quiz' });
  const picker = el('select', { class: 'field', 'aria-label': t('learn') },
    el('option', { value: '0' }, t('allChaptersOpt')), CHAPTERS.map(c => el('option', { value: String(c.n), selected: c.n === chN ? true : null }, `${c.n}. ${L(c.title)}`)));
  picker.addEventListener('change', () => { location.hash = `#/cards/${picker.value}`; });
  function draw() {
    if (!queue.length) { host.replaceChildren(el('div', { class: 'card' }, el('p', { class: 'lede' }, t('cardsDone')), el('a', { class: 'button quiet', href: '#/practice', style: 'margin-top:10px' }, '← ', t('practice')))); return; }
    const x = queue[0];
    const card = el('div', { class: 'flash' }, el('div', { class: 'flash-inner', role: 'button', tabindex: 0, 'aria-label': t('flip') },
      el('div', { class: 'flash-face' }, el('div', {}, el('h2', {}, L(x.term)), el('p', { class: 'muted' }, `${t('chapterN', { n: x.ch })} · ${t('flip')}`))),
      el('div', { class: 'flash-face back' }, el('div', {}, el('p', { class: 'lede' }, L(x.def)), el('p', {}, ctx.citeChip(x.cite, x.ch))))));
    const flip = () => card.classList.toggle('flipped');
    card.firstChild.addEventListener('click', e => { if (!e.target.closest('.cite')) flip(); });
    card.firstChild.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); flip(); } });
    const grade = ok => {
      const c = store.get().cards[x.id] || { box: 1, due: today };
      const box = ok ? Math.min(5, c.box + 1) : 1;
      store.setCard(x.id, { box, due: addDays(ok ? GAP_DAYS[box] : 0) });
      queue.shift();
      if (!ok) queue.push(x);
      draw();
    };
    host.replaceChildren(
      el('div', { class: 'qmeta' }, el('span', {}, `${queue.length} ${t('flashcards').toLowerCase()}`), el('span', {}, `Box ${(store.get().cards[x.id] || { box: 1 }).box}/5`)),
      card,
      el('div', { class: 'btnrow', style: 'justify-content:center' },
        el('button', { type: 'button', class: 'button quiet', onclick: () => grade(false) }, t('again')),
        el('button', { type: 'button', class: 'button', onclick: () => grade(true) }, t('gotIt'))));
  }
  draw();
  return el('div', { class: 'page' }, el('h1', {}, t('flashcards')), el('p', { class: 'lede' }, t('flashcardsHint')), picker, host);
}
