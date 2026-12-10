// Valida el contenido: node tools/validate.mjs [-w]
// - todas las palabras existen en el diccionario
// - cada lección usa solo palabras ya introducidas (i+1) y no usa contracciones antes de enseñarlas
// - estructura de los pasos y de las preguntas de las lecturas
// - cobertura de vocabulario de cada lectura en el punto del camino indicado por `after`
// - forma de los videos y que todas sus palabras estén en el diccionario

import { ENTRIES, lookup, tokenize, tokEntries } from '../js/dict.js';
import { LESSONS as ALL_LESSONS, CONTRACTIONS_FROM } from '../js/data/curriculum.js';
import { STEPS as ALL_STEPS } from '../js/data/lessons/index.js';
import ALL_READINGS from '../js/data/readings.js';
import ALL_CLIPS from '../js/data/clips/index.js';

const curly = s => [...String(s).matchAll(/\{([^}]+)\}/g)].map(m => m[1]);
const firsts = list => (list || []).map(x => x[0]);

// Textos en inglés de un paso (todo lo que el alumno lee o escucha en inglés)
function englishOf(s) {
  const own = [s.en, s.qen, s.fix, ...(s.alt || []), ...(s.extra || []), ...[].concat(s.pat)];
  const answers = s.t === 'transform' ? [s.a] : s.t === 'answer' ? s.a : [];
  const opts = s.optsEn || s.t === 'fill' ? s.opts : [];
  const inline = [s.title, s.body, s.tip, s.why, s.q].flatMap(curly);
  return [...own, ...answers, ...opts, ...firsts(s.ex), ...(s.lines || []).map(l => l[1]), ...firsts(s.pairs), ...inline].filter(Boolean);
}

const introduced = lessons => lessons.flatMap(l => [...(l.words || []), ...(l.later || [])]);
const idSet = words => new Set(words.map(w => lookup(w)?.id));
// Palabras conocidas al hacer la lección i: todo lo de las anteriores y el núcleo de la actual
const knownIn = (lessons, i) => idSet([...introduced(lessons.slice(0, i)), ...(lessons[i].words || [])]);
// Palabras conocidas al terminar la lección i (también sus later)
const knownAfter = (lessons, i) => idSet(introduced(lessons.slice(0, i + 1)));

// Problemas de una palabra; devuelve sus entradas que el alumno aún no conoce, como [superficie, entrada]
function checkToken(ctx, where, t, known, contrOk) {
  const es = tokEntries(t);
  if (es.length < (t.parts ? t.parts.length : 1)) { ctx.err(where, `«${t.surface}» no está en el diccionario`); return []; }
  if (t.parts && !contrOk) ctx.err(where, `contracción antes de ${CONTRACTIONS_FROM}: ${t.surface}`);
  return es.filter(e => e.pos !== 'name' && !known.has(e.id)).map(e => [t.surface, e]);
}
const checkText = (ctx, where, text, known, contrOk) =>
  tokenize(text).filter(t => !t.punct && !t.blank && !t.num).flatMap(t => checkToken(ctx, where, t, known, contrOk));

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
const shapeOf = (table, x) => table[x.t] ? table[x.t](x) : `tipo desconocido: ${x.t}`;

function checkStep(ctx, lesson, s, where) {
  const shape = shapeOf(SHAPE, s);
  if (shape !== true) ctx.err(where, shape);
  for (const id of s.ids || []) if (!lesson.core.has(lookup(id)?.id)) ctx.err(where, `«${id}» no está en words de la lección`);
  for (const text of englishOf(s)) for (const [w] of checkText(ctx, where, text, lesson.known, lesson.contrOk)) ctx.err(where, `«${w}» no enseñada todavía`);
}

function checkLesson(ctx, l, i, steps) {
  const lesson = { known: knownIn(ctx.lessons, i), contrOk: i >= ctx.index[CONTRACTIONS_FROM], core: new Set((l.words || []).map(w => lookup(w)?.id)) };
  steps.forEach((s, k) => checkStep(ctx, lesson, s, `${l.id} #${k} (${s.t})`));
}

function checkCurriculum(ctx) {
  for (const e of Object.values(ENTRIES)) if (e.dup) ctx.err('vocab', `id duplicado: ${e.id}`);
  const seen = new Map();
  for (const l of ctx.lessons) for (const w of [...(l.words || []), ...(l.later || [])]) {
    const e = lookup(w);
    if (!e) ctx.err(l.id, `«${w}» no está en el diccionario`);
    else if (seen.has(e.id)) ctx.err(l.id, `«${w}» ya se introdujo en ${seen.get(e.id)}`);
    else seen.set(e.id, l.id);
  }
}

const QUESTION = { mc: inRange, tf: q => typeof q.a === 'boolean' || 'tf: a debe ser true o false', text: q => (q.accept || []).length > 0 || 'text sin respuestas aceptadas' };
function checkQuestion(ctx, where, q, n) {
  const shape = shapeOf(QUESTION, q);
  if (shape !== true) ctx.err(where, shape);
  for (const g of q.ev === undefined ? [] : [].concat(q.ev)) if (!(g >= 0 && g < n)) ctx.err(where, `ev ${g} fuera del texto (${n} oraciones)`);
}

// Palabras de la lectura que el alumno no conoce en el punto `after` (si son más del 10 %, avisa)
function checkCoverage(ctx, r, i) {
  const sents = firsts(r.paras.flat());
  const texts = [...sents, ...r.questions.flatMap(q => [q.qen, ...(q.optsEn ? q.opts : []), ...(q.accept || []), ...curly(q.why)])];
  const unknown = texts.filter(Boolean).flatMap(t => checkText(ctx, r.id, t, knownAfter(ctx.lessons, i), i >= ctx.index[CONTRACTIONS_FROM]));
  const total = sents.flatMap(t => tokenize(t).filter(x => !x.punct)).length;
  if (unknown.length / total > 0.1) ctx.warn(r.id, `solo ${Math.round(100 - 100 * unknown.length / total)} % de palabras conocidas tras ${r.after}: ${unknown.map(u => u[0]).join(', ')}`);
}

function checkReading(ctx, r) {
  const i = ctx.index[r.after];
  if (i === undefined) return ctx.err(r.id, `after desconocido: ${r.after}`);
  checkCoverage(ctx, r, i);
  const n = r.paras.flat().length;
  r.questions.forEach((q, k) => checkQuestion(ctx, `${r.id} pregunta ${k}`, q, n));
}

// Videos: audio real, así que no se exige cobertura; sí que cada palabra esté en el diccionario (vocab o vocab_extra)
function checkClip(ctx, c) {
  if (!/^v-[a-z0-9-]+$/.test(c.id)) ctx.err(c.id, 'el id de un video es «v-» + minúsculas, números y guiones');
  if (!/^[\w-]{11}$/.test(c.yt || '')) ctx.err(c.id, `yt no es un id de video de YouTube: ${c.yt}`);
  if (!(c.from >= 0 && c.from < c.to)) ctx.err(c.id, 'from y to deben ser segundos, con from < to');
  if (!['A1', 'A2', 'B1'].includes(c.level)) ctx.err(c.id, `level debe ser A1, A2 o B1: ${c.level}`);
  if (!c.title || !c.es || !c.topic) ctx.err(c.id, 'faltan title, es o topic');
  if (ctx.index[c.after] === undefined) ctx.err(c.id, `after desconocido: ${c.after}`);
  const sents = c.paras.flat();
  for (const s of sents) if (!s[1]) ctx.err(c.id, `oración sin traducción: ${s[0]}`);
  const texts = [c.title, ...firsts(sents), ...c.questions.flatMap(q => [q.qen, ...(q.optsEn ? q.opts : []), ...curly(q.why)]), ...curly(c.note)];
  for (const text of texts.filter(Boolean)) checkText(ctx, c.id, text, new Set(), true);
  c.questions.forEach((q, k) => {
    if (q.t !== 'mc') ctx.err(`${c.id} pregunta ${k}`, 'los videos solo admiten preguntas mc');
    checkQuestion(ctx, `${c.id} pregunta ${k}`, q, sents.length);
  });
}

export function validate({ STEPS = ALL_STEPS, READINGS = ALL_READINGS, LESSONS = ALL_LESSONS, CLIPS = ALL_CLIPS } = {}) {
  const errors = [], warns = [];
  const ctx = {
    lessons: LESSONS, index: Object.fromEntries(LESSONS.map((l, i) => [l.id, i])),
    err: (where, msg) => errors.push(`✗ ${where}: ${msg}`), warn: (where, msg) => warns.push(`! ${where}: ${msg}`),
  };
  checkCurriculum(ctx);
  LESSONS.forEach((l, i) => STEPS[l.id] ? checkLesson(ctx, l, i, STEPS[l.id]) : ctx.warn(l.id, 'sin pasos escritos'));
  const ids = new Set();
  for (const r of READINGS) {
    if (ids.has(r.id)) ctx.err(r.id, 'id de lectura duplicado');
    ids.add(r.id);
    checkReading(ctx, r);
  }
  for (const c of CLIPS) {
    if (ids.has(c.id)) ctx.err(c.id, 'id de video duplicado');
    ids.add(c.id);
    checkClip(ctx, c);
  }
  return { errors, warns };
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const { errors, warns } = validate();
  console.log([...errors, ...(process.argv.includes('-w') ? warns : [])].join('\n') || '');
  console.log(`${errors.length} errores, ${warns.length} advertencias`);
  process.exit(errors.length ? 1 : 0);
}
