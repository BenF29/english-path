// El contenido real pasa el validador, y el validador detecta los errores típicos (node --test).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { validate } from '../tools/validate.mjs';
import { STEPS } from '../js/data/lessons/index.js';
import { LESSONS } from '../js/data/curriculum.js';
import READINGS from '../js/data/readings.js';

const withSteps = (id, extra) => validate({ STEPS: { ...STEPS, [id]: [...STEPS[id], ...extra] } });
const has = (r, re) => r.errors.some(e => re.test(e));

test('el contenido del camino no tiene errores', () => {
  const r = validate();
  assert.deepEqual(r.errors, []);
});

test('detecta una palabra que la lección todavía no enseñó', () => {
  const r = withSteps('u1l1', [{ t: 'write', es: 'Ella es médica.', en: 'She is a doctor.' }]);
  assert.ok(has(r, /u1l1.*«She».*no enseñada/), r.errors.join('\n'));
});

test('detecta una palabra que no está en el diccionario', () => {
  const r = withSteps('u1l1', [{ t: 'dictation', en: 'I am a zeppelin.', es: 'Soy piloto.' }]);
  assert.ok(has(r, /u1l1.*«zeppelin».*diccionario/), r.errors.join('\n'));
});

test('detecta una contracción antes de la lección que las enseña', () => {
  const r = withSteps('u1l2', [{ t: 'dictation', en: "She's a doctor.", es: 'Es médica.' }]);
  assert.ok(has(r, /u1l2.*contracción.*She's/), r.errors.join('\n'));
});

test('detecta respuestas fuera de rango y pasos mal formados', () => {
  const r = withSteps('u1l1', [
    { t: 'mc', q: '¿?', opts: ['a', 'b'], a: 2 },
    { t: 'fill', en: 'I am a student.', opts: ['am', 'are'], a: 0 },
    { t: 'error', en: 'You am a teacher.', bad: 'is', fix: 'You are a teacher.' },
  ]);
  assert.ok(has(r, /mc.*respuesta/), r.errors.join('\n'));
  assert.ok(has(r, /fill.*＿/), r.errors.join('\n'));
  assert.ok(has(r, /error.*«is»/), r.errors.join('\n'));
});

test('detecta evidencias de lectura que no existen', () => {
  const bad = { ...READINGS[0], questions: [{ t: 'tf', q: 'x', a: true, ev: 99 }] };
  const r = validate({ READINGS: [bad] });
  assert.ok(has(r, /r01.*ev 99/), r.errors.join('\n'));
});

test('detecta tipos de paso desconocidos y palabras de words ajenas a la lección', () => {
  const r = withSteps('u1l1', [{ t: 'quiz' }, { t: 'words', ids: ['she', 'zzz'] }]);
  assert.ok(has(r, /desconocido: quiz/), r.errors.join('\n'));
  assert.ok(has(r, /«she» no está en words/), r.errors.join('\n'));
  assert.ok(has(r, /«zzz» no está en words/), r.errors.join('\n'));
});

test('revisa también las opciones en inglés, los diálogos y las contracciones con palabras desconocidas', () => {
  const r = withSteps('u1l1', [
    { t: 'mc', q: '¿?', optsEn: true, opts: ['I am a student.', 'She is a student.'], a: 0 },
    { t: 'dialog', lines: [['Ana', 'I am Ana. We are friends.', 'Soy Ana.']] },
  ]);
  assert.ok(has(r, /#\d+ \(mc\).*«She» no enseñada/), r.errors.join('\n'));
  assert.ok(has(r, /#\d+ \(dialog\).*«We» no enseñada/), r.errors.join('\n'));
  const c = withSteps('u1l3', [{ t: 'dictation', en: "Zed'll be a cat.", es: '…' }]);
  assert.ok(has(c, /«Zed'll» no está en el diccionario/), c.errors.join('\n'));
});

// Las lecciones aún sin pasos también avisan; aquí solo importan los avisos de las lecturas
const readingWarns = r => r.warns.filter(w => !/sin pasos escritos/.test(w));
const reading = (after, sents, questions = [], id = 'rx') => ({ id, level: 1, title: 'x', es: 'x', after, paras: [sents.map(s => [s, '…'])], questions });

test('una lectura conoce lo enseñado hasta after (también las later), no lo de la lección siguiente', () => {
  const ok = validate({ READINGS: [reading('u1l2', ['A dog and a book.']), reading('u1l3', ["I'm busy."], [], 'ry')] });
  assert.deepEqual([ok.errors, readingWarns(ok)], [[], []]);
  const hard = validate({ READINGS: [reading('u1l1', ['She is a doctor.'])] });
  assert.deepEqual(readingWarns(hard), ['! rx: solo 50 % de palabras conocidas tras u1l1: She, is']);
  const edge = validate({ READINGS: [reading('u1l2', ['Ana is a teacher and Tom is a doctor. Sad!'])] });
  assert.deepEqual(readingWarns(edge), []);
});

test('las evidencias van de 0 a la última oración', () => {
  const r = validate({ READINGS: [reading('u1l1', ['I am Ana.', 'I am a student.'], [{ t: 'tf', q: 'x', a: true, ev: [0, 1] }, { t: 'tf', q: 'y', a: true, ev: 2 }])] });
  assert.deepEqual(r.errors, ['✗ rx pregunta 1: ev 2 fuera del texto (2 oraciones)']);
});

test('detecta palabras del currículo repetidas o fuera del diccionario', () => {
  const lessons = LESSONS.map((l, i) => i === 1 ? { ...l, words: [...l.words, 'zeppelin'], later: [...l.later, 'student'] } : l);
  const r = validate({ LESSONS: lessons });
  assert.ok(has(r, /u1l2.*«student» ya se introdujo en u1l1/), r.errors.join('\n'));
  assert.ok(has(r, /u1l2.*«zeppelin» no está en el diccionario/), r.errors.join('\n'));
});

test('detecta lecturas mal ubicadas o con preguntas desconocidas, y avisa si son difíciles', () => {
  const lost = { ...READINGS[0], after: 'u9l9' };
  const odd = { ...READINGS[0], id: 'r02', questions: [{ t: 'essay', q: 'x' }] };
  const hard = { ...READINGS[0], id: 'r03', after: 'u1l1', questions: [] };
  const r = validate({ READINGS: [lost, odd, hard] });
  assert.ok(has(r, /r01.*after desconocido/), r.errors.join('\n'));
  assert.ok(has(r, /r02.*desconocido: essay/), r.errors.join('\n'));
  assert.ok(r.warns.some(w => /r03.*% de palabras conocidas/.test(w)), r.warns.join('\n'));
});

test('cada pregunta abierta dice qué responder y el corrector acepta sus respuestas modelo', async () => {
  const { checkFree, checkAnswer } = await import('../js/dict.js');
  const bad = [];
  for (const [id, steps] of Object.entries(STEPS)) for (const s of steps) if (s.t === 'answer') {
    if (!s.q) bad.push(`${id}: sin q («${s.en}»)`);
    if (s.pat) for (const a of s.a) if (!checkAnswer(a, s.a) && !checkFree(a, s.pat, s.en).ok) bad.push(`${id}: rechaza «${a}»`);
  }
  assert.deepEqual(bad, []);
});
