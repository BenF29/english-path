// Diccionario y texto en inglés. Sin DOM: también lo usan las pruebas y tools/validate.mjs.
//
// El texto se escribe normal ("She is a teacher."). Cada palabra puede llevar anotaciones,
// que no se muestran:
//   palabra[=lema][:etiqueta]   went=go:pasado · is=be
//   - =lema: id de la entrada del diccionario, si la palabra no la encuentra sola
//   - :etiqueta: explicación de la forma (los _ se muestran como espacios)
// ＿ es el hueco de los ejercicios de completar.

import { VOCAB } from './data/vocab.js';
import { VOCAB_EXTRA } from './data/vocab_extra.js';

export const ENTRIES = {};          // id -> entrada
const BY_W = {};                    // palabra en minúscula -> entrada

// las de VOCAB_EXTRA (solo en los videos) van después: con la misma escritura, gana la del camino
for (const [w, es, pos, note, id0] of [...VOCAB, ...VOCAB_EXTRA]) {
  const id = id0 || w;
  if (ENTRIES[id]) { ENTRIES[id].dup = true; continue; }
  ENTRIES[id] = { id, w, es, pos, note: note || '' };
  BY_W[w.toLowerCase()] ??= ENTRIES[id];
}

export const lookup = key => (key && (ENTRIES[key] || BY_W[key.toLowerCase()])) || null;

export const BLANK = '＿';
const LEAD = /^[("“¿¡]+/, TRAIL = /[.,!?;:"”)…]+$/;
const NUM = /^[$£€]?\d[\d.,:]*%?$/;   // 7, 7:30, $5, 1,500, 20 %: se leen tal cual, sin entrada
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

// -es solo tras s, x, z, ch, sh y o (watches, goes); si no, hates sería «hat» + es
const REGULAR = [['ies', 'y', /./], ['es', '', /(s|x|z|ch|sh|o)$/], ['s', '', /./]];
const FORM_LABEL = { n: 'plural', v: '3.ª persona (he, she, it)' };
// -ing, -ed, -er, -est: la base tal cual, con la e muda (making), sin la consonante doblada (stopped) o con y (studied)
const SUFFIXES = [['ing', 'v', 'forma -ing'], ['ed', 'v', 'pasado'], ['est', 'adj', 'superlativo'], ['er', 'adj', 'comparativo']];
const stems = b => [b, b + 'e', b.at(-1) === b.at(-2) && b.slice(0, -1), b.endsWith('i') && b.slice(0, -1) + 'y'].filter(Boolean);
function regularForm(word) {
  const w = word.toLowerCase();
  for (const [end, add, after] of REGULAR) {
    const b = w.slice(0, -end.length);
    if (!w.endsWith(end) || !after.test(b)) continue;
    const e = lookup(b + add);
    if (e && FORM_LABEL[e.pos]) return { entry: e, label: FORM_LABEL[e.pos] };
  }
  for (const [end, pos, label] of SUFFIXES) {
    const b = w.slice(0, -end.length);
    if (!w.endsWith(end) || b.length < 2) continue;
    const e = stems(b).map(lookup).find(x => x?.pos === pos);
    if (e) return { entry: e, label };
  }
  return null;
}

// palabra[=lema][:etiqueta] → partes (los _ de la etiqueta son espacios)
function annotations(raw) {
  const [main, label = ''] = raw.split(/:(.*)/s);
  const [surface, lemma = ''] = main.split(/=(.*)/s);
  return { surface, lemma, label: label.replace(/_/g, ' ') };
}

// Entrada de una palabra que no está tal cual en el diccionario: contracción, posesivo o forma regular
function formOf(word) {
  if (/^[^-]+(-[^-]+)+$/.test(word)) return { parts: word.split('-').map(lookup), label: '' };   // twenty-one
  const parts = splitContraction(word);
  if (parts) return { parts: parts.map(lookup), label: `contracción de ${parts.map(p => lookup(p)?.w || p).join(' ')}` };
  if (word.toLowerCase().endsWith("'s")) return { entry: lookup(word.slice(0, -2)), label: 'posesivo' };
  return regularForm(word) || { entry: null };
}

function wordToken(raw, pre) {
  const { surface, lemma, label } = annotations(raw);
  const entry = lookup(lemma || surface);
  if (entry) return { raw, pre, surface, lemma, label, entry };
  const form = formOf(surface);
  return { raw, pre, surface, lemma, entry: null, ...form, label: label || form.label || '' };
}

function splitPunct(chunk) {
  const lead = chunk.match(LEAD)?.[0] || '';
  const trail = chunk.slice(lead.length).match(TRAIL)?.[0] || '';
  return { lead, core: chunk.slice(lead.length, chunk.length - trail.length), trail };
}

// Un trozo sin espacios → sus tokens: puntuación de apertura, la palabra (o el hueco) y la de cierre
function chunkTokens(pre, chunk) {
  if (isPunct(chunk)) return [{ raw: chunk, pre, surface: chunk, punct: true }];
  const { lead, core, trail } = splitPunct(chunk), corePre = lead ? '' : pre;
  return [
    ...(lead ? [{ raw: lead, pre, surface: lead, punct: true }] : []),
    core === BLANK ? { raw: core, pre: corePre, surface: core, blank: true }
      : NUM.test(core) ? { raw: core, pre: corePre, surface: core, num: true, entry: null } : wordToken(core, corePre),
    ...(trail ? [{ raw: trail, pre: '', surface: trail, punct: true }] : []),
  ];
}

// Texto → tokens. Cada token lleva en `pre` el espacio que lo precede, para mostrarlo tal cual.
export const tokenize = text => [...String(text).matchAll(/(\s*)(\S+)/g)].flatMap(([, pre, chunk]) => chunkTokens(pre, chunk));

// Entradas del diccionario de un token (una contracción tiene dos)
export const tokEntries = t => (t.entry ? [t.entry] : (t.parts || []).filter(Boolean));

// Texto sin anotaciones, como se muestra y como se pronuncia
export const plain = text => tokenize(text).map(t => t.pre + t.surface).join('').trim();
export const spoken = text => plain(text).replace(/＿/g, '…');
export const sayWord = e => e.w;

// Hash estable (cyrb53) para nombrar los archivos de audio: audio/<audioKey>.mp3
export function audioKey(text, voice = 'f') {
  const str = voice + '|' + text;
  let h1 = 0xdeadbeef, h2 = 0x41c6ce57;
  for (let i = 0; i < str.length; i++) {
    const ch = str.charCodeAt(i);
    h1 = Math.imul(h1 ^ ch, 2654435761); h2 = Math.imul(h2 ^ ch, 1597334677);
  }
  h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
  h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
  return (4294967296 * (2097151 & h2) + (h1 >>> 0)).toString(36);
}

// ───── Voces ─────
// Personajes con voz masculina en los diálogos
export const MALE = new Set(['Tom', 'Diego', 'Sam', 'Mr. Brown', 'Luis', 'Pedro', 'Max', 'Jack', 'Ben', 'Mateo', 'Daniel']);
export const voiceOf = who => MALE.has(who) ? 'm' : 'f';
// Las palabras sueltas usan siempre la voz principal; las oraciones se reparten entre las dos
// (escuchar a varios hablantes entrena mejor el oído). Cada lectura tiene un solo narrador.
const parity = s => [...s].reduce((sum, c) => sum + c.charCodeAt(0), 0) % 2 ? 'm' : 'f';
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

// Respuesta libre (paso 'answer'): contiene pat y el sí/no no contradice el resto.
// No exige palabras del diccionario: el vocabulario del alumno es más amplio que el del camino.
const NEGW = w => w === 'not' || w === 'never';
const AUX = new Set(['am', 'is', 'are', 'was', 'were', 'do', 'does', 'did', 'can', 'will', 'would', 'have', 'has', 'should']);
export function checkFree(input, pats, question = '') {
  if (!containsPattern(input, pats)) return { ok: false };
  const q = normWords(plain(question));
  if (q.some(NEGW)) return { ok: true };   // pregunta negativa: el sí/no es ambiguo
  const [first, ...rest] = normWords(input), neg = rest.some(NEGW);
  if (['yes', 'yeah', 'sure'].includes(first) && neg) return { ok: false, note: 'Empiezas diciendo que sí (Yes), pero lo que sigue está en negativo.' };
  const tail = ` ${q.slice(-2).join(' ')} `;
  if (first === 'no' && !neg && ((rest.length <= 3 && AUX.has(rest.at(-1))) || ` ${rest.join(' ')} `.includes(tail)))
    return { ok: false, note: 'Empiezas diciendo que no (No), pero lo que sigue está en afirmativo.' };
  return { ok: true };
}

const levWords = (a, b) => {
  // la fila y la columna 0 valen i + j; el resto se sobrescribe abajo
  const m = Array.from({ length: a.length + 1 }, (_, i) => Array.from({ length: b.length + 1 }, (_, j) => i + j));
  for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++)
    m[i][j] = Math.min(m[i - 1][j] + 1, m[i][j - 1] + 1, m[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
  return m;
};
const charDist = (a, b) => levWords([...a], [...b])[a.length][b.length];
const subTip = (a, b) => charDist(a, b) <= 2 && b.length >= 4
  ? `Revisa la ortografía: «${a}» debería ser «${b}».` : `«${a}» debería ser «${b}».`;

// Palabras tal como las escribió el alumno (con sus mayúsculas); las contracciones, expandidas como al comparar
const shownWords = input => String(input).replace(/[^\p{L}\p{N}'’\s-]/gu, ' ').split(/\s+/).filter(Boolean)
  .flatMap(w => { const parts = normWords(w); return parts.length > 1 ? parts : [w]; });

// El texto modelo más cercano a la respuesta, con su tabla de distancias
function closest(u, texts) {
  let best = null;
  for (const f of targetsOf(texts).map(t => normWords(t))) {
    if (Math.abs(f.length - u.length) > 3) continue;
    const m = levWords(u, f), d = m[u.length][f.length];
    if (!best || d < best.d) best = { d, m, f };
  }
  return best;
}

// Paso hacia atrás por la tabla de distancias: qué pasó con la palabra i del alumno y la j del modelo
function backOp({ m, u, f }, i, j) {
  const diag = i && j ? m[i - 1][j - 1] : NaN;
  if (m[i][j] === diag && u[i - 1] === f[j - 1]) return 'same';
  if (m[i][j] === diag + 1) return 'sub';
  return i && m[i][j] === m[i - 1][j] + 1 ? 'extra' : 'missing';
}
const OPS = {
  same: (d, i, j) => ({ i: i - 1, j: j - 1, seg: [d.shown[i - 1], false] }),
  sub: (d, i, j) => ({ i: i - 1, j: j - 1, seg: [d.shown[i - 1], true], tip: subTip(d.u[i - 1], d.f[j - 1]) }),
  extra: (d, i, j) => ({ i: i - 1, j, seg: [d.shown[i - 1], true], tip: `Sobra «${d.u[i - 1]}».` }),
  missing: (d, i, j) => ({ i, j: j - 1, seg: [BLANK, true], tip: `Te faltó «${d.f[j - 1]}».` }),
};

// Lo que escribió el alumno, con las palabras que no calzaron marcadas, y qué falló.
// null si la respuesta es correcta o está demasiado lejos para que el detalle ayude.
export function answerDiff(input, texts) {
  const u = normWords(input), best = closest(u, texts);
  if (!best || !best.d || best.d > Math.max(1, Math.min(3, best.f.length / 3 | 0))) return null;
  const d = { ...best, u, shown: shownWords(input) }, segs = [], tips = [];
  for (let i = u.length, j = best.f.length; i || j;) {
    const r = OPS[backOp(d, i, j)](d, i, j);
    segs.unshift(r.seg);
    if (r.tip) tips.unshift(r.tip);
    ({ i, j } = r);
  }
  return { segs, tips };
}
