// Utilidades de interfaz: texto en inglés clicable, ventana de significado, avisos y sonidos.

import { tokenize, tokEntries, ENTRIES, lookup, spoken } from './dict.js';
export { spoken };
import { LESSONS } from './data/curriculum.js';
import * as S from './state.js';
import { speak } from './tts.js';
import { t, tx } from './uitext.js';

export const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
// Lo que escribió el alumno con lo que no calzó en rojo (de answerDiff), y qué detalle falló
export const diffHtml = d => d ? `Tu respuesta: <span lang="en">${d.segs.map(([s, bad]) => bad ? `<mark class="miss">${esc(s)}</mark>` : esc(s)).join(' ')}</span>. ${d.tips.map(esc).join(' ')}` : '';
export const $ = (sel, root = document) => root.querySelector(sel);
export const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
export const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
export const pick = (a, n) => shuffle(a).slice(0, n);

// Íconos de línea propios (24×24, trazo del color del texto). Solo para controles y estados.
const ICONS = {
  volume: '<path d="M11 5 6 9H3v6h3l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M18.5 5.5a9 9 0 0 1 0 13"/>',
  x: '<path d="M18 6 6 18M6 6l12 12"/>',
  check: '<path d="M20 6 9 17l-5-5"/>',
  lock: '<rect x="5" y="11" width="14" height="10" rx="2.5"/><path d="M8 11V7.5a4 4 0 0 1 8 0V11"/>',
  book: '<path d="M2.5 4.5H8a4 4 0 0 1 4 4V20a3 3 0 0 0-3-3H2.5z"/><path d="M21.5 4.5H16a4 4 0 0 0-4 4V20a3 3 0 0 1 3-3h6.5z"/>',
  route: '<circle cx="6" cy="19" r="2.5"/><circle cx="18" cy="5" r="2.5"/><path d="M8.5 19H16a3.5 3.5 0 0 0 0-7H8a3.5 3.5 0 0 1 0-7h7.5"/>',
  review: '<path d="M3 12a9 9 0 1 0 2.6-6.4L3 8"/><path d="M3 3v5h5"/>',
  cards: '<rect x="3" y="7" width="13" height="14" rx="2.5"/><path d="M8 3h10.5A2.5 2.5 0 0 1 21 5.5V16"/>',
  flame: '<path d="M12 3c.8 3.6 5 5.6 5 10.5a5 5 0 0 1-10 0c0-2.2 1-3.8 2.2-4.8.2 1.6.9 2.6 1.9 3.1-.2-3 .2-5.8.9-8.8z"/>',
  video: '<rect x="2.5" y="5" width="19" height="14" rx="3"/><path d="m10 9.5 5 2.5-5 2.5z" fill="currentColor"/>',
  play: '<path d="M7 4.5v15l12.5-7.5z" fill="currentColor"/>',
  pause: '<path d="M8 5v14M16 5v14"/>',
  stop: '<rect x="6" y="6" width="12" height="12" rx="2" fill="currentColor"/>',
  prev: '<path d="M18 19 9 12l9-7z"/><path d="M6 5v14"/>',
  next: '<path d="m6 5 9 7-9 7z"/><path d="M18 5v14"/>',
  repeat: '<path d="m17 2 4 4-4 4"/><path d="M3 11v-1a4 4 0 0 1 4-4h14"/><path d="m7 22-4-4 4-4"/><path d="M21 13v1a4 4 0 0 1-4 4H3"/>',
  alert: '<path d="M12 3.5 2.5 20h19z"/><path d="M12 10v4.5M12 17.5v.01"/>',
};
export const icon = name => `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${ICONS[name]}</svg>`;

export const POS = {
  n: 'sustantivo', pron: 'pronombre', v: 'verbo', adj: 'adjetivo', adv: 'adverbio', prep: 'preposición',
  det: 'artículo o determinante', conj: 'conector', q: 'interrogativo', exp: 'expresión', name: 'nombre propio',
};

// Lección donde se enseña cada palabra
export const WORD_LESSON = {};
LESSONS.forEach((l, i) => [...(l.words || []), ...(l.later || [])].forEach(w => { const e = lookup(w); if (e) WORD_LESSON[e.id] = { l, i }; }));

// ¿El alumno conoce todas las palabras de este token? (una contracción tiene dos)
const tokKnown = t => tokEntries(t).every(e => S.isKnown(e.id));

// Texto en inglés → HTML con palabras clicables
//   plain: sin palabras clicables (opciones, fichas)
//   mark: 'known' marca las palabras que el alumno aún no conoce
//   blank: HTML para ＿, o función (n.º de hueco) → HTML
export function en(text, { cls = '', plain = false, mark = 'none', blank = '' } = {}) {
  let nb = 0;
  const out = tokenize(text).map(t => {
    const pre = esc(t.pre);
    if (t.blank) { const n = nb++; return pre + ((typeof blank === 'function' ? blank(n) : blank) || '<span class="blank">　</span>'); }
    if (t.punct) return pre + `<span class="pu">${esc(t.surface)}</span>`;
    if (plain) return pre + `<span class="wd">${esc(t.surface)}</span>`;
    const es = tokEntries(t);
    const st = mark !== 'none' && es.length && es.some(e => e.pos !== 'name') && !tokKnown(t) ? ' new' : '';
    return pre + `<span class="w${st}" tabindex="0" data-ids="${esc(es.map(e => e.id).join(' '))}" data-s="${esc(t.surface)}" data-l="${esc(t.label || '')}">${esc(t.surface)}</span>`;
  });
  return `<span class="en ${cls}" lang="en">${out.join('')}</span>`;
}

// Traducción de un enunciado: oculta hasta tocar «ES» (la pregunta se intenta entender primero)
export const esHint = html => `<button type="button" class="es-btn" aria-label="${tx('ui.showEs')}">ES</button><span class="es-tr" hidden>${html}</span>`;

// Marcado ligero para explicaciones: **negrita**, *cursiva*, {inglés}, saltos de línea
export function rich(s) {
  if (!s) return '';
  const parts = String(s).split(/(\{[^}]+\})/g);
  // ** se marca aparte para que la negrita pueda abarcar texto en inglés: **{I am}**
  const html = parts.map(p => p.startsWith('{') && p.endsWith('}') ? en(p.slice(1, -1)) :
    esc(p).replace(/\*\*/g, '\u0001').replace(/\*(.+?)\*/g, '<i>$1</i>').replace(/\n/g, '<br>')).join('');
  let open = false;
  return html.replace(/\u0001/g, () => (open = !open) ? '<b>' : '</b>') + (open ? '</b>' : '');
}

// Botón de audio para texto en inglés (voice: 'f' | 'm')
export const audioBtn = (text, label = '', voice = '') => sayBtn(spoken(text), label, voice);
// Botón de audio para un texto ya listo para pronunciar
export function sayBtn(say, label = '', voice = '') {
  return `<button class="audio" data-say="${esc(say)}"${voice ? ` data-voice="${voice}"` : ''} aria-label="${tx('r.listen')}">${icon('volume')}${label ? `<span>${esc(label)}</span>` : ''}</button>`;
}

// ───── Ventana de significado ─────
let pop = null;
export function closePop() { if (pop) { pop.remove(); pop = null; } }
function entryHtml(e, surface, label) {
  const known = S.isKnown(e.id), wl = WORD_LESSON[e.id];
  const form = surface.toLowerCase() !== e.w.toLowerCase() ? `<div class="pop-form">Forma de <b lang="en">${esc(e.w)}</b>${label ? ` · ${esc(label)}` : ''}</div>` : '';
  let status;
  if (e.pos === 'name') status = '<span class="tag">nombre propio</span>';
  else if (known) status = `<span class="tag ok">${icon('check')} ya la aprendiste</span>`;
  else status = `<span class="tag new">${t('pop.new')}</span>${wl ? ` <span class="muted small">se enseña en «${esc(wl.l.title)}»</span>` : ''} <button class="btn sm" data-addword="${esc(e.id)}">${t('pop.add')}</button>`;
  return `<div class="pop-es">${esc(e.es)}</div>${form}
    <div class="pop-pos">${esc(POS[e.pos] || e.pos)}</div>
    ${e.note ? `<div class="pop-note">${rich(e.note)}</div>` : ''}
    <div class="pop-st">${status}</div>`;
}
function showWord(el) {
  closePop();
  const es = el.dataset.ids.split(' ').map(id => ENTRIES[id]).filter(Boolean);
  const surface = el.dataset.s, label = el.dataset.l;
  pop = document.createElement('div');
  pop.className = 'pop';
  pop.setAttribute('role', 'dialog');
  const head = `<div class="pop-head"><div class="pop-w" lang="en">${esc(surface)}</div>${sayBtn(surface, '', 'f')}</div>`;
  if (!es.length) pop.innerHTML = `${head}<p class="muted">Sin entrada en el diccionario.</p>`;
  // contracción: las dos palabras que la forman
  else if (es.length > 1) pop.innerHTML = `${head}<div class="pop-form">${esc(label)}</div>${es.map(e => `<div class="pop-part"><b lang="en">${esc(e.w)}</b>${entryHtml(e, e.w, '')}</div>`).join('')}`;
  else pop.innerHTML = head + entryHtml(es[0], surface, label);
  document.body.appendChild(pop);
  const r = el.getBoundingClientRect(), pw = pop.offsetWidth, ph = pop.offsetHeight;
  let x = r.left + r.width / 2 - pw / 2; x = Math.max(8, Math.min(x, innerWidth - pw - 8));
  let y = r.bottom + 8; if (y + ph > innerHeight - 8) y = Math.max(8, r.top - ph - 8);
  pop.style.left = x + 'px'; pop.style.top = y + 'px';
  if (S.settings().sound !== false) speak(surface, S.settings().rate, 'f');
}

document.addEventListener('click', ev => {
  const say = ev.target.closest('[data-say]');
  if (say) { ev.stopPropagation(); speak(say.dataset.say, S.settings().rate, say.dataset.voice); return; }
  const add = ev.target.closest('[data-addword]');
  if (add) { S.addWordToReview(add.dataset.addword); toast(tx('pop.added')); closePop(); document.dispatchEvent(new CustomEvent('words-changed')); return; }
  const es = ev.target.closest('.es-btn');
  if (es) { ev.stopPropagation(); es.nextElementSibling.hidden = !es.nextElementSibling.hidden; return; }
  const w = ev.target.closest('.w');
  if (w && !w.closest('.tile') && !w.closest('.opt')) { ev.stopPropagation(); showWord(w); return; }
  if (pop && !ev.target.closest('.pop')) closePop();
});
document.addEventListener('keydown', ev => {
  if (ev.key === 'Escape') closePop();
  if ((ev.key === 'Enter' || ev.key === ' ') && ev.target.classList?.contains('w')) { ev.preventDefault(); showWord(ev.target); }
});
addEventListener('scroll', closePop, true);
addEventListener('resize', closePop);

// ───── Avisos ─────
export function toast(msg) {
  const t = document.createElement('div');
  t.className = 'toast'; t.textContent = msg;
  document.body.appendChild(t);
  setTimeout(() => t.classList.add('out'), 1800);
  setTimeout(() => t.remove(), 2300);
}

// ───── Sonidos cortos (WebAudio, sin archivos) ─────
let ac = null;
export function sfx(kind) {
  if (S.settings().sound === false) return;
  try {
    ac = ac || new (window.AudioContext || window.webkitAudioContext)();
    const notes = { ok: [660, 880], bad: [220, 180], done: [523, 659, 784, 1047], tap: [440] }[kind] || [440];
    notes.forEach((f, i) => {
      const o = ac.createOscillator(), g = ac.createGain();
      o.type = kind === 'bad' ? 'triangle' : 'sine'; o.frequency.value = f;
      const t0 = ac.currentTime + i * 0.09;
      g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(0.12, t0 + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.22);
      o.connect(g).connect(ac.destination); o.start(t0); o.stop(t0 + 0.25);
    });
  } catch { /* sin audio */ }
}

export function confetti() {
  const box = document.createElement('div');
  box.className = 'confetti';
  for (let i = 0; i < 60; i++) {
    const s = document.createElement('i');
    s.style.left = Math.random() * 100 + '%';
    s.style.animationDelay = Math.random() * 0.6 + 's';
    s.style.transform = `rotate(${Math.random() * 360}deg)`;
    box.appendChild(s);
  }
  document.body.appendChild(box);
  setTimeout(() => box.remove(), 3200);
}

