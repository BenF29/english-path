// Valida el contenido: node tools/validate.mjs [-w]
// - todas las palabras existen en el diccionario
// - cada lección usa solo palabras ya introducidas (i+1) y no usa contracciones antes de enseñarlas
// - estructura de los pasos y de las preguntas de las lecturas
// - cobertura de vocabulario de cada lectura en el punto del camino indicado por `after`

import { ENTRIES, lookup, tokenize, tokEntries } from '../js/dict.js';
import { LESSONS, LESSON_INDEX, CONTRACTIONS_FROM } from '../js/data/curriculum.js';
import { STEPS as ALL_STEPS } from '../js/data/lessons/index.js';
import ALL_READINGS from '../js/data/readings.js';

const curly = s => [...String(s || '').matchAll(/\{([^}]+)\}/g)].map(m => m[1]);
const firsts = list => (list || []).map(x => x[0]);

// Textos en inglés de un paso (todo lo que el alumno lee o escucha en inglés)
function englishOf(s) {
  const own = [s.en, s.qen, s.fix, ...(s.alt || []), ...(s.extra || []), ...[].concat(s.pat || [])];
  const answers = s.t === 'transform' ? [s.a] : s.t === 'answer' ? s.a : [];
  const opts = s.optsEn || s.t === 'fill' ? s.opts : [];
  const inline = [s.title, s.body, s.tip, s.why, s.q].flatMap(curly);
  return [...own, ...answers, ...opts, ...firsts(s.ex), ...(s.lines || []).map(l => l[1]), ...firsts(s.pairs), ...inline].filter(Boolean);
}

// Palabras conocidas al hacer la lección i: todo lo de las anteriores y el núcleo de la actual
function knownAt(i) {
  const ids = LESSONS.slice(0, i).flatMap(l => [...(l.words || []), ...(l.later || [])]).concat(LESSONS[i]?.words || []);
  return new Set(ids.map(w => lookup(w)?.id));
}

// Revisa un texto; devuelve las entradas que el alumno aún no conoce
function checkText(err, where, text, known, contrOk) {
  const unknown = [];
  for (const t of tokenize(text)) {
    if (t.punct || t.blank) continue;
    const es = tokEntries(t);
    if (!es.length || es.length < (t.parts?.length || 0)) { err(where, `«${t.surface}» no está en el diccionario`); continue; }
    if (t.parts && !contrOk) err(where, `contracción antes de ${CONTRACTIONS_FROM}: ${t.surface}`);
    unknown.push(...es.filter(e => e.pos !== 'name' && !known.has(e.id)).map(e => [t.surface, e]));
  }
  return unknown;
}

const inRange = s => (Number.isInteger(s.a) && s.a >= 0 && s.a < (s.opts || []).length) || `${s.t}: respuesta ${s.a} fuera de las opciones`;
const SHAPE = {
  part: s => !!s.title || 'part sin título',
  teach: s => !!(s.title && s.body) || 'teach sin título o texto',
  words: () => true,
  dialog: s => (s.lines || []).every(l => l.length === 3) || 'dialog: cada línea es [quién, inglés, español]',
  mc: inRange,
  listen: inRange,
  fill: s => String(s.en).split('＿').length === 2 ? inRange(s) : 'fill: debe tener un solo ＿',
  build: s => !!s.en || 'build sin en',
  write: s => !!s.en || 'write sin en',
  dictation: s => !!s.en || 'dictation sin en',
  match: s => (s.pairs || []).length >= 2 || 'match con menos de dos pares',
  transform: s => !!(s.q && s.en && s.a) || 'transform incompleto',
  error: s => tokenize(s.en || '').some(t => t.surface === s.bad) || `error: «${s.bad}» no está en la oración`,
  answer: s => (Array.isArray(s.a) && s.a.length > 0) || 'answer sin respuestas modelo',
};

function checkLesson(err, l, i, steps) {
  const known = knownAt(i), contrOk = i >= LESSON_INDEX[CONTRACTIONS_FROM];
  const core = new Set((l.words || []).map(w => lookup(w)?.id));
  steps.forEach((s, k) => {
    const where = `${l.id} #${k} (${s.t})`;
    const shape = SHAPE[s.t] ? SHAPE[s.t](s) : `tipo de paso desconocido: ${s.t}`;
    if (shape !== true) err(where, shape);
    for (const id of s.ids || []) if (!core.has(lookup(id)?.id)) err(where, `«${id}» no está en words de la lección`);
    for (const text of englishOf(s)) for (const [w] of checkText(err, where, text, known, contrOk)) err(where, `«${w}» no enseñada todavía`);
  });
}

function checkCurriculum(err) {
  for (const e of Object.values(ENTRIES)) if (e.dup) err('vocab', `id duplicado: ${e.id}`);
  const seen = new Map();
  for (const l of LESSONS) for (const w of [...(l.words || []), ...(l.later || [])]) {
    const e = lookup(w);
    if (!e) err(l.id, `«${w}» no está en el diccionario`);
    else if (seen.has(e.id)) err(l.id, `«${w}» ya se introdujo en ${seen.get(e.id)}`);
    else seen.set(e.id, l.id);
  }
}

const SENT = { mc: inRange, tf: q => typeof q.a === 'boolean' || 'tf: a debe ser true o false', text: q => (q.accept || []).length > 0 || 'text sin respuestas aceptadas' };
function checkReading(err, warn, r) {
  const sents = r.paras.flat(), i = LESSON_INDEX[r.after];
  if (i === undefined) return err(r.id, `after desconocido: ${r.after}`);
  const known = knownAt(i + 1), texts = [...firsts(sents), ...r.questions.flatMap(q => [q.qen, ...(q.optsEn ? q.opts : []), ...(q.accept || []), ...curly(q.why)])];
  const unknown = texts.filter(Boolean).flatMap(t => checkText(err, r.id, t, known, i >= LESSON_INDEX[CONTRACTIONS_FROM]));
  const total = firsts(sents).flatMap(t => tokenize(t).filter(x => !x.punct)).length;
  if (unknown.length / total > 0.1) warn(r.id, `solo ${Math.round(100 - 100 * unknown.length / total)} % de palabras conocidas tras ${r.after}: ${unknown.map(u => u[0]).join(', ')}`);
  r.questions.forEach((q, k) => {
    const shape = SENT[q.t] ? SENT[q.t](q) : `tipo de pregunta desconocido: ${q.t}`;
    if (shape !== true) err(`${r.id} pregunta ${k}`, shape);
    for (const g of [].concat(q.ev ?? [])) if (!(g >= 0 && g < sents.length)) err(`${r.id} pregunta ${k}`, `ev ${g} fuera del texto (${sents.length} oraciones)`);
  });
}

export function validate({ STEPS = ALL_STEPS, READINGS = ALL_READINGS } = {}) {
  const errors = [], warns = [];
  const err = (where, msg) => errors.push(`✗ ${where}: ${msg}`);
  const warn = (where, msg) => warns.push(`! ${where}: ${msg}`);
  checkCurriculum(err);
  LESSONS.forEach((l, i) => STEPS[l.id] ? checkLesson(err, l, i, STEPS[l.id]) : warn(l.id, 'sin pasos escritos'));
  const ids = new Set();
  for (const r of READINGS) {
    if (ids.has(r.id)) err(r.id, 'id de lectura duplicado');
    ids.add(r.id);
    checkReading(err, warn, r);
  }
  return { errors, warns };
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const { errors, warns } = validate();
  console.log([...errors, ...(process.argv.includes('-w') ? warns : [])].join('\n') || '');
  console.log(`${errors.length} errores, ${warns.length} advertencias`);
  process.exit(errors.length ? 1 : 0);
}
