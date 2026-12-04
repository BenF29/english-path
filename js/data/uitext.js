// Catálogo de textos de la interfaz que pasan a inglés (ver js/uitext.js).
// en debe usar palabras del camino: cada texto se habilita cuando están todas aprendidas.

import { LESSONS, LESSON_INDEX, CONTRACTIONS_FROM } from './curriculum.js';
import { tokenize, tokEntries, lookup } from '../dict.js';

export const UI = {
  // navegación
  'nav.camino': { es: 'Camino', en: 'Path' },
  'nav.lecturas': { es: 'Lecturas', en: 'Reading' },
  'nav.repaso': { es: 'Repaso', en: 'Review' },
  'nav.palabras': { es: 'Palabras', en: 'Words' },
  // camino y vista previa
  'path.next': { es: 'Siguiente lección', en: 'Next lesson' },
  'path.go': { es: 'Continuar', en: 'Continue' },
  'path.start': { es: 'Empezar', en: 'Start' },
  'path.here': { es: '¡Aquí!', en: 'You are here!' },
  'path.reading': { es: 'Lectura', en: 'Reading' },
  'path.skip': { es: 'Ya lo sé', en: 'I know it' },
  'prev.words': { es: 'Palabras nuevas', en: 'New words' },
  'prev.again': { es: 'Repasar lección', en: 'Again' },
  'prev.continue': { es: 'Continuar', en: 'Continue' },
  // reproductor
  'p.check': { es: 'Comprobar', en: 'Check' },
  'p.next': { es: 'Continuar', en: 'Next' },
  'p.nextLine': { es: 'Siguiente', en: 'Next' },
  'p.ok': { es: 'Correcto', en: 'Yes!' },
  'p.bad': { es: 'No exactamente', en: 'No, not quite' },
  'p.partDone': { es: 'Tramo terminado', en: 'Part done' },
  'p.partNext': { es: 'Sigue', en: 'Next' },
  'p.exit': { es: 'Salir por ahora', en: 'Goodbye for today' },
  'p.reveal': { es: 'Ya lo pensé', en: 'Show me' },
  'p.canNow': { es: 'Ahora puedes', en: 'Now you can' },
  'p.toReview': { es: 'Para revisar', en: 'To review' },
  'p.reading': { es: 'Lectura recomendada', en: 'Reading' },
  // lecturas
  'r.listen': { es: 'Escuchar', en: 'Listen' },
  'r.questions': { es: 'Preguntas de comprensión', en: 'Questions' },
  'r.next': { es: 'Siguiente lectura', en: 'Next reading' },
  // instrucciones de las preguntas
  'q.meaning': { es: '¿Qué significa?', en: 'What does it mean?' },
  'q.say': { es: '¿Cómo se dice?', en: 'How do you say it?' },
  'q.listenMeaning': { es: 'Escucha y elige el significado', en: 'Listen. What does it mean?' },
  'q.write': { es: 'Escribe en inglés', en: 'Write it in English' },
  'q.sayWrite': { es: '¿Cómo se dice en inglés?', en: 'How do you say it in English?' },
  'q.dictation': { es: 'Dictado: escribe lo que escuchas', en: 'Listen and write' },
  'q.fill': { es: 'Completa la oración', en: 'Complete the sentence' },
  'q.answer': { es: 'Responde en inglés', en: 'Answer in English' },
  'q.error': { es: 'Esta oración tiene un error. Toca dónde está.', en: 'Where is the mistake?' },
  'q.build': { es: 'Traduce al inglés', en: 'Translate into English' },
  'q.listen': { es: 'Escucha y elige qué significa', en: 'Listen. What does it mean?' },
};

// Índice de la lección que habilita cada texto (-1 = no se puede habilitar: palabra fuera del camino)
const INTRO = {};
LESSONS.forEach((l, i) => [...(l.words || []), ...(l.later || [])].forEach(w => { const e = lookup(w); if (e && !(e.id in INTRO)) INTRO[e.id] = i; }));
export function unlockIndex(text) {
  let at = 0;
  for (const t of tokenize(text)) {
    if (t.punct || t.blank) continue;
    const es = tokEntries(t);
    if (!es.length) return -1;
    for (const e of es) {
      if (e.pos === 'name') continue;
      if (!(e.id in INTRO)) return -1;
      at = Math.max(at, INTRO[e.id]);
    }
    if (t.parts) at = Math.max(at, LESSON_INDEX[CONTRACTIONS_FROM]);
  }
  return at;
}
