// Textos de la interfaz que pasan a inglés a medida que se aprenden sus palabras.
// Cada texto se muestra en inglés cuando está hecha la lección que introduce la última de sus
// palabras (se calcula a partir del currículo, no se escribe a mano).
// Ajuste `uiEn: false` → todo en español. Tocar un texto en inglés muestra el español.

import { LESSONS } from './data/curriculum.js';
import { UI, unlockIndex } from './data/uitext.js';
import * as S from './state.js';
import { esc, en } from './ui.js';
import { plain } from './dict.js';

const AT = Object.fromEntries(Object.entries(UI).map(([k, v]) => [k, unlockIndex(v.en)]));

export function isEn(key) {
  const at = AT[key];
  return at >= 0 && S.settings().uiEn !== false && S.lessonDone(LESSONS[at].id);
}
export { UI };
// Reemplaza cada {nombre} por vars.nombre (ya en HTML) y pasa el resto del texto por render
// (los espacios de los bordes se conservan: en() los recorta)
const fill = (text, vars, render) => text.split(/(\{\w+\})/).map(s => /^\{\w+\}$/.test(s) ? String(vars[s.slice(1, -1)] ?? '')
  : s.replace(/^(\s*)([\s\S]*?)(\s*)$/, (_, a, b, c) => a + (b && render(b)) + c)).join('');

// HTML del texto, en inglés o en español. vars: valores para los {nombre} del texto
export function t(key, vars = {}) {
  const u = UI[key];
  if (!u) return esc(key);
  if (!isEn(key)) return fill(u.es, vars, esc);
  const title = fill(u.es, vars, s => s).replace(/<[^>]*>/g, '');
  return `<span class="ui-en" title="${esc(title)}">${fill(u.en, vars, s => en(s, { plain: true }))}</span>`;
}
// Texto plano en el idioma que toca, para atributos, opciones de un select y avisos
export function tx(key, vars = {}) {
  const u = UI[key];
  if (!u) return key;
  return fill(isEn(key) ? plain(u.en) : u.es, vars, s => s).replace(/<[^>]*>/g, '');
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
