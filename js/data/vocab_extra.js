// Palabras que aparecen solo en los videos (el camino no las enseña), en el WORDS de cada tanda.
// Mismo formato que vocab.js. Se marcan como nuevas en el guión hasta que el alumno las añade a su repaso.
import { WORDS as ej } from './clips/varios.js';
import { WORDS as pj } from './clips/patrick-jean.js';
import { WORDS as sl } from './clips/scishow-lucy.js';
import { WORDS as bbc } from './clips/bbc.js';
import { WORDS as ah } from './clips/aep-honey.js';
import { WORDS as ac } from './clips/aee-culips.js';

export const VOCAB_EXTRA = [...ej, ...pj, ...sl, ...bbc, ...ah, ...ac];
