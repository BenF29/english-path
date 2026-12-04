// El contenido real pasa el validador, y el validador detecta los errores típicos (node --test).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { validate } from '../tools/validate.mjs';
import { STEPS } from '../js/data/lessons/index.js';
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
  const r = withSteps('u1l1', [{ t: 'dictation', en: 'I am a pilot.', es: 'Soy piloto.' }]);
  assert.ok(has(r, /u1l1.*«pilot».*diccionario/), r.errors.join('\n'));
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
