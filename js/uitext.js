// Textos de la interfaz que pasan a inglés a medida que se aprenden sus palabras.
// Cada texto se muestra en inglés cuando está hecha la lección que introduce la última de sus
// palabras (se calcula a partir del currículo, no se escribe a mano).
// Ajuste `uiEn: false` → todo en español. Tocar un texto en inglés muestra el español.

import { LESSONS } from './data/curriculum.js';
import { UI, unlockIndex } from './data/uitext.js';
import * as S from './state.js';
import { esc, en } from './ui.js';

const AT = Object.fromEntries(Object.entries(UI).map(([k, v]) => [k, unlockIndex(v.en)]));

export function isEn(key) {
  const at = AT[key];
  return at >= 0 && S.settings().uiEn !== false && S.lessonDone(LESSONS[at].id);
}
export { UI };
// HTML del texto, en inglés o en español
export function t(key) {
  const u = UI[key];
  if (!u) return esc(key);
  return isEn(key) ? `<span class="ui-en" title="${esc(u.es)}">${en(u.en, { plain: true })}</span>` : esc(u.es);
}
// Texto plano en español, para atributos (title, aria-label)
export const tEs = key => UI[key]?.es || key;

// Tocar un texto en inglés fuera de un botón o enlace muestra su traducción
document.addEventListener('click', ev => {
  const el = ev.target.closest?.('.ui-en');
  if (!el || el.closest('button, a, label')) return;
  ev.stopPropagation();
  el.classList.toggle('show-es');
});
