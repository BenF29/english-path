// Diccionario y texto en inglés. Sin DOM: también lo usan las pruebas y tools/validate.mjs.
//
// El texto se escribe normal ("She is a teacher."). Cada palabra puede llevar anotaciones,
// que no se muestran:
//   palabra[=lema][:etiqueta]   went=go:pasado · is=be
//   - =lema: id de la entrada del diccionario, si la palabra no la encuentra sola
//   - :etiqueta: explicación de la forma (los _ se muestran como espacios)
// ＿ es el hueco de los ejercicios de completar.

import { VOCAB } from './data/vocab.js';

export const ENTRIES = {};          // id -> entrada
const BY_W = {};                    // palabra en minúscula -> entrada

for (const [w, es, pos, note, id0] of VOCAB) {
  const id = id0 || w;
  if (ENTRIES[id]) { ENTRIES[id].dup = true; continue; }
  ENTRIES[id] = { id, w, es, pos, note: note || '' };
  BY_W[w.toLowerCase()] ??= ENTRIES[id];
}

export const lookup = key => (key && (ENTRIES[key] || BY_W[key.toLowerCase()])) || null;

export const BLANK = '＿';
const LEAD = /^[("“¿¡]+/, TRAIL = /[.,!?;:"”)…]+$/;
export const isPunct = s => /^[^\p{L}\p{N}＿]+$/u.test(s);

// ───── Contracciones y formas regulares ─────
const APOS = /[’‘]/g;
const TAIL = { "n't": 'not', "'m": 'am', "'re": 'are', "'s": 'is', "'ve": 'have', "'ll": 'will', "'d": 'would' };
const NEG_BASE = { ca: 'can', wo: 'will' };              // can't, won't
// 's es «is» solo después de estas palabras; si no, es posesivo (Ana's book)
const S_IS = new Set(['he', 'she', 'it', 'that', 'what', 'where', 'who', 'there', 'here', 'how']);

// Una contracción como dos palabras ("isn't" → ['is', 'not']), o null si no lo es
function splitContraction(word) {
  const w = word.toLowerCase().replace(APOS, "'");
  const m = w.match(/^(.+?)(n't|'m|'re|'s|'ve|'ll|'d)$/);
  if (!m) return null;
  const [, base, tail] = m;
  if (tail === "'s" && !S_IS.has(base)) return null;
  return [tail === "n't" ? NEG_BASE[base] || base : base, TAIL[tail]];
}

const REGULAR = [['ies', 'y'], ['es', ''], ['s', '']];
const FORM_LABEL = { n: 'plural', v: '3.ª persona (he, she, it)' };
function regularForm(word) {
  for (const [end, add] of REGULAR) {
    if (!word.toLowerCase().endsWith(end)) continue;
    const e = lookup(word.slice(0, -end.length) + add);
    if (e && FORM_LABEL[e.pos]) return { entry: e, label: FORM_LABEL[e.pos] };
  }
  return null;
}

function wordToken(raw, pre) {
  let rest = raw, label = '', lemma = '';
  const ci = rest.indexOf(':');
  if (ci > 0) { label = rest.slice(ci + 1).replace(/_/g, ' '); rest = rest.slice(0, ci); }
  const ei = rest.indexOf('=');
  if (ei > 0) { lemma = rest.slice(ei + 1); rest = rest.slice(0, ei); }
  const tok = { raw, pre, surface: rest, lemma, label, entry: lookup(lemma || rest) };
  if (tok.entry) return tok;
  const parts = splitContraction(rest);
  if (parts) return { ...tok, parts: parts.map(lookup), label: label || `contracción de ${parts.map(p => lookup(p)?.w || p).join(' ')}` };
  if (rest.toLowerCase().endsWith("'s")) return { ...tok, entry: lookup(rest.slice(0, -2)), label: label || 'posesivo' };
  const reg = regularForm(rest);
  return reg ? { ...tok, entry: reg.entry, label: label || reg.label } : tok;
}

// Texto → tokens. Cada token lleva en `pre` el espacio que lo precede, para mostrarlo tal cual.
export function tokenize(text) {
  const out = [];
  for (const [, pre, chunk] of String(text).matchAll(/(\s*)(\S+)/g)) {
    if (chunk === BLANK) { out.push({ raw: chunk, pre, surface: chunk, blank: true }); continue; }
    if (isPunct(chunk)) { out.push({ raw: chunk, pre, surface: chunk, punct: true }); continue; }
    const lead = chunk.match(LEAD)?.[0] || '', trail = chunk.slice(lead.length).match(TRAIL)?.[0] || '';
    const core = chunk.slice(lead.length, chunk.length - trail.length);
    if (lead) out.push({ raw: lead, pre, surface: lead, punct: true });
    out.push(wordToken(core, lead ? '' : pre));
    if (trail) out.push({ raw: trail, pre: '', surface: trail, punct: true });
  }
  return out;
}

// Entradas del diccionario de un token (una contracción tiene dos)
export const tokEntries = t => (t.entry ? [t.entry] : (t.parts || []).filter(Boolean));

// Texto sin anotaciones, como se muestra y como se pronuncia
export const plain = text => tokenize(text).map(t => t.pre + t.surface).join('').trim();
export const spoken = text => plain(text).replace(/＿/g, '…');
export const sayWord = e => e.w;

// ───── Voces ─────
// Personajes con voz masculina en los diálogos
export const MALE = new Set(['Tom', 'Diego', 'Sam', 'Mr. Brown']);
export const voiceOf = who => MALE.has(who) ? 'm' : 'f';
// Las palabras sueltas usan siempre la voz principal; las oraciones se reparten entre las dos
// (escuchar a varios hablantes entrena mejor el oído). Cada lectura tiene un solo narrador.
const parity = s => [...s].reduce((h, c) => (h * 31 + c.charCodeAt(0)) | 0, 0) & 1 ? 'm' : 'f';
export const autoVoice = say => /\s/.test(say.trim()) ? parity(say) : 'f';
export const readingVoice = id => parity(id);

// ───── Corrector de respuestas escritas ─────
// Palabras normalizadas: minúscula, sin puntuación; sin exact, las contracciones se expanden
// (I'm = I am), porque las dos formas son correctas.
function normWords(s, exact) {
  const ws = String(s).toLowerCase().replace(APOS, "'").replace(/[^\p{L}\p{N}'\s-]/gu, ' ').split(/\s+/).filter(Boolean)
    .map(w => w === 'cannot' ? 'can not' : w);
  return (exact ? ws : ws.flatMap(w => splitContraction(w) || w.split(' '))).join(' ').split(' ').filter(Boolean);
}
const targetsOf = texts => [].concat(texts).map(plain);

// 'exact' si la respuesta calza con alguno de los textos, si no null
export function checkAnswer(input, texts, { exact = false } = {}) {
  const v = normWords(input, exact).join(' ');
  return v && targetsOf(texts).some(t => normWords(t, exact).join(' ') === v) ? 'exact' : null;
}

// ¿La respuesta contiene esta secuencia de palabras (y algo más)? Para preguntas de respuesta libre.
export function containsPattern(input, pats) {
  const v = ` ${normWords(input).join(' ')} `;
  return [].concat(pats).some(p => { const w = normWords(plain(p)); return v.trim().split(' ').length > w.length && v.includes(` ${w.join(' ')} `); });
}

const levWords = (a, b) => {
  const m = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array(b.length).fill(0)]);
  for (let j = 1; j <= b.length; j++) m[0][j] = j;
  for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++)
    m[i][j] = Math.min(m[i - 1][j] + 1, m[i][j - 1] + 1, m[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
  return m;
};
const charDist = (a, b) => levWords([...a], [...b])[a.length][b.length];
const subTip = (a, b) => charDist(a, b) <= 2 && b.length >= 4
  ? `Revisa la ortografía: «${a}» debería ser «${b}».` : `«${a}» debería ser «${b}».`;

// Lo que escribió el alumno, con las palabras que no calzaron marcadas, y qué falló.
// null si la respuesta es correcta o está demasiado lejos para que el detalle ayude.
export function answerDiff(input, texts) {
  // se muestra lo escrito (con sus mayúsculas) salvo en las contracciones, que se comparan expandidas
  const shown = normWords(input, true).flatMap((w, k) => {
    const orig = String(input).replace(/[^\p{L}\p{N}'’\s-]/gu, ' ').split(/\s+/).filter(Boolean)[k] || w;
    const parts = normWords(w);
    return parts.length > 1 ? parts : [orig];
  });
  const u = normWords(input);
  let best = null;
  for (const t of targetsOf(texts)) {
    const f = normWords(t);
    if (Math.abs(f.length - u.length) > 3) continue;
    const m = levWords(u, f), d = m[u.length][f.length];
    if (!best || d < best.d) best = { d, m, f };
  }
  if (!best || !best.d || best.d > Math.max(1, Math.min(3, best.f.length / 3 | 0))) return null;
  const { m, f } = best, segs = [], tips = [];
  for (let i = u.length, j = f.length; i || j;) {
    if (i && j && u[i - 1] === f[j - 1] && m[i][j] === m[i - 1][j - 1]) { segs.unshift([shown[--i], false]); j--; }
    else if (i && j && m[i][j] === m[i - 1][j - 1] + 1) { i--; j--; segs.unshift([shown[i], true]); tips.unshift(subTip(u[i], f[j])); }
    else if (i && m[i][j] === m[i - 1][j] + 1) { i--; segs.unshift([shown[i], true]); tips.unshift(`Sobra «${u[i]}».`); }
    else { j--; segs.unshift([BLANK, true]); tips.unshift(`Te faltó «${f[j]}».`); }
  }
  return { segs, tips };
}
