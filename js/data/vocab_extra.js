// Palabras que aparecen solo en los videos (el camino no las enseña), en el WORDS de cada tanda.
// Mismo formato que vocab.js. Se marcan como nuevas en el guión hasta que el alumno las añade a su repaso.
import { WORDS as a11 } from './clips/a1-1.js';
import { WORDS as a12 } from './clips/a1-2.js';
import { WORDS as a13 } from './clips/a1-3.js';
import { WORDS as a21 } from './clips/a2-1.js';
import { WORDS as a22 } from './clips/a2-2.js';
import { WORDS as a23 } from './clips/a2-3.js';

export const VOCAB_EXTRA = [...a11, ...a12, ...a13, ...a21, ...a22, ...a23];
