/* Lab framework. Every lab is a live picture you play with, a mission
   that earns a star, a running explanation, and the source it rests on.
   A lab module exports { id, ch, title, kind, mission, cite, caption, build }.
   build(ui) draws into ui.stage / ui.controls / ui.readout and calls
   ui.done() when the mission is met; it may return a reset function. */

import { t, L } from '../i18n.js';
import { el, icon, toast, confetti } from '../ui.js';
import { EXTRA } from '../sources.js';
import trunk from './trunk.js';
import codit from './codit.js';
import leaf from './leaf.js';
import soil from './soil.js';
import water from './water.js';
import fert from './fert.js';
import select from './select.js';
import plant from './plant.js';
import prune from './prune.js';
import cable from './cable.js';
import diag from './diag.js';
import ipm from './ipm.js';
import risk from './risk.js';
import build from './build.js';
import forest from './forest.js';
import fell from './fell.js';
import climb from './climb.js';

export const LABS = Object.fromEntries([trunk, codit, leaf, soil, water, fert, select, plant, prune, cable, diag, ipm, risk, build, forest, fell, climb].map(l => [l.id, l]));

export function mountLab(id, host) {
  const lab = LABS[id];
  const stage = el('div', { class: 'stage' });
  const controls = el('div', { class: 'controls' });
  const readout = el('div', { class: 'readout', role: 'status', 'aria-live': 'polite' });
  const missionBox = el('div', { class: 'mission' });
  const paint = () => {
    const done = host.isStarred();
    missionBox.className = done ? 'mission done' : 'mission';
    missionBox.replaceChildren(
      el('span', { class: 'mi', html: icon(done ? 'star' : 'target') }),
      el('span', {}, el('strong', {}, done ? t('missionDone') : t('mission')), L(lab.mission)),
      ...(done ? [el('button', { type: 'button', class: 'chip', onclick: () => { host.unstar(); rebuild(); paint(); } }, t('replay'))] : []));
  };
  const ui = {
    stage, controls, readout, L, t,
    done() { if (host.onStar()) { paint(); toast(t('starToast')); confetti(); } },
  };
  const rebuild = () => { stage.replaceChildren(); controls.replaceChildren(); readout.replaceChildren(); lab.build(ui); };
  paint();
  lab.build(ui);
  const extra = (lab.extra || []).map(k => EXTRA[k]).filter(Boolean);
  return el('figure', { class: 'figure', id: `lab-${id}` },
    el('header', {}, el('div', {}, el('h3', {}, L(lab.title)), el('span', { class: 'tag' }, L(lab.kind) || t('illustrative'))), host.bookmarkBtn()),
    missionBox, stage, controls, readout,
    el('figcaption', {}, el('span', {}, `${t('basedOn')}: `, L(lab.caption)), host.citeChip(lab.cite, lab.ch),
      extra.map(x => el('span', {}, ' · ', el('a', { href: x.url, target: '_blank', rel: 'noopener' }, x.text.split('.')[0] + ' ↗')))));
}
