// Catálogo de textos de la interfaz que pasan a inglés (node --test).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { UI, unlockIndex } from '../js/data/uitext.js';

test('cada texto de la interfaz pasa a inglés en alguna lección del camino', () => {
  const never = Object.entries(UI).filter(([, v]) => unlockIndex(v.en) < 0).map(([k, v]) => `${k}: ${v.en}`);
  assert.deepEqual(never, []);
});

test('cada clave que usa el código existe en el catálogo', () => {
  const dir = new URL('../js/', import.meta.url);
  const used = readdirSync(dir).filter(f => f.endsWith('.js')).flatMap(f =>
    [...readFileSync(new URL(f, dir), 'utf8').matchAll(/\b(?:t|tx)\('([a-zA-Z]+\.[\w.]+)'/g)].map(m => m[1]));
  assert.ok(used.length > 20);
  assert.deepEqual([...new Set(used.filter(k => !UI[k]))], []);
});
