// Genera los audios de pronunciación con Kokoro (voz neural local; ver tools/kokoro.py).
//
//   node tools/gen-audio.mjs           # genera los que falten y actualiza audio/index.json
//   node tools/gen-audio.mjs --list    # solo cuenta los textos
//
// Requiere un entorno de Python con kokoro-onnx, soundfile, misaki[en] y en_core_web_sm ($KOKORO_PY, por defecto
// ~/.cache/kokoro/venv/bin/python) y el modelo en $KOKORO_DIR. Cada texto se guarda como
// audio/<audioKey>.mp3; la app consulta audio/index.json y, si falta un archivo, usa la voz del navegador.

import { mkdirSync, existsSync, writeFileSync, readdirSync, unlinkSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { homedir, tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { ENTRIES, tokenize, spoken, sayWord, audioKey, voiceOf, autoVoice, readingVoice } from '../js/dict.js';
import { STEPS } from '../js/data/lessons/index.js';
import READINGS from '../js/data/readings.js';

const OUT = fileURLToPath(new URL('../audio/', import.meta.url));
const PY = process.env.KOKORO_PY || join(homedir(), '.cache/kokoro/venv/bin/python');

// ───── Reunir todos los textos que la app puede pronunciar ─────
const items = new Map();   // key -> { key, text, voice }
function add(text, voice = null) {
  if (!text || !/[\p{L}\p{N}]/u.test(text)) return;
  voice = voice || autoVoice(text);
  const key = audioKey(text, voice);
  if (!items.has(key)) items.set(key, { key, text, voice });
}
// Una oración, y cada palabra suelta como se ve y en minúscula (al tocarla o en las fichas de ordenar)
function addEn(text, voice = null) {
  add(spoken(text), voice);
  for (const t of tokenize(text)) if (!t.punct && !t.blank) { add(t.surface, 'f'); add(t.surface.toLowerCase(), 'f'); }
}
const curly = s => [...String(s || '').matchAll(/\{([^}]+)\}/g)].map(m => m[1]);

for (const e of Object.values(ENTRIES)) add(sayWord(e), 'f');
for (const steps of Object.values(STEPS)) for (const s of steps) {
  if (s.en) addEn(s.en);
  if (s.en && s.t === 'fill') addEn(s.en.replace('＿', s.opts[s.a]));
  if (s.qen) addEn(s.qen);
  for (const [j] of s.ex || []) addEn(j);
  for (const [who, j] of s.lines || []) addEn(j, voiceOf(who));
  for (const x of [s.body, s.tip, s.title, s.why, s.q].flatMap(curly)) addEn(x);
  if (s.opts && (s.optsEn || s.t === 'fill')) s.opts.forEach(o => addEn(o));
  for (const x of [...(s.extra || []), ...(s.alt || []), ...(s.t === 'transform' || s.t === 'answer' ? [].concat(s.a) : []), ...(s.fix ? [s.fix] : [])]) addEn(x);
  for (const [a] of s.pairs || []) addEn(a);
}
for (const r of READINGS) {
  addEn(r.title);
  for (const [j] of r.paras.flat()) addEn(j, readingVoice(r.id));
  for (const q of r.questions) {
    if (q.qen) addEn(q.qen);
    if (q.optsEn) q.opts.forEach(o => addEn(o));
  }
}

const all = [...items.values()];
console.log(`${all.length} textos (${all.filter(i => i.voice === 'm').length} con voz masculina)`);
if (process.argv.includes('--list')) process.exit(0);

// ───── Síntesis (lo que ya existe no se vuelve a generar) ─────
mkdirSync(OUT, { recursive: true });
const todo = all.filter(i => !existsSync(join(OUT, i.key + '.mp3')));
console.log(`${todo.length} por generar`);
if (todo.length) {
  const list = join(tmpdir(), 'path-audio-todo.json');
  writeFileSync(list, JSON.stringify(todo));
  execFileSync(PY, [fileURLToPath(new URL('kokoro.py', import.meta.url)), list, OUT], { stdio: 'inherit' });
  unlinkSync(list);
}

// Índice y limpieza de archivos que ya no se usan
const keys = new Set(all.map(i => i.key));
for (const f of readdirSync(OUT)) if (f.endsWith('.mp3') && !keys.has(f.slice(0, -4))) unlinkSync(join(OUT, f));
const present = all.filter(i => existsSync(join(OUT, i.key + '.mp3'))).map(i => i.key).sort();
writeFileSync(join(OUT, 'index.json'), JSON.stringify(present));
console.log(`✓ ${present.length} de ${all.length} audios en audio/`);
