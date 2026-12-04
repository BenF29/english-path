// El camino de aprendizaje. Cada lección declara exactamente qué introduce:
//   words: ids de vocabulario nuevo que la lección usa (ver vocab.js)
//   later: palabras que no se ven en la lección; al terminarla entran al repaso
//   grammar: puntos gramaticales (texto breve, se muestra en la vista previa)
// Los pasos de cada lección están en lessons/uN.js.

export const UNITS = [
  {
    id: 'u1', title: 'El verbo to be', icon: '👋', color: '#1971c2',
    sub: 'Ser y estar en una sola palabra: preséntate, describe y pregunta.',
    lessons: [
      { id: 'u1l1', title: 'I am, you are', icon: '🙋',
        words: ['I', 'you', 'am', 'are', 'a', 'hello', 'student', 'teacher', 'doctor'],
        later: ['goodbye', 'yes', 'no'],
        grammar: ['**I am** = yo soy / estoy · **you are** = tú eres / estás', 'El sujeto nunca se omite: {I am a student.}, no «Am a student».', 'Las profesiones llevan **a**: {You are a doctor.}'],
        goal: 'Di quién eres y qué haces, con el verbo que en inglés es ser y estar a la vez.' },
      { id: 'u1l2', title: 'He, she, it, we, they', icon: '👥',
        words: ['he', 'she', 'it', 'we', 'they', 'is', 'from', 'friend', 'cat'],
        later: ['dog', 'book', 'and'],
        grammar: ['**he / she / it is** · **we / they are**', '**it** para cosas y animales: {It is a book.}', '**from** para el origen: {She is from Chile.}'],
        goal: 'Habla de otras personas y de las cosas, y di de dónde son.' },
      { id: 'u1l3', title: 'Contracciones y negativo', icon: '🚫',
        words: ['not', 'happy', 'tired', 'busy', 'sad'],
        later: ['very', 'here', 'today'],
        grammar: ["**I'm, you're, he's, she's, it's, we're, they're**", '**not** después del verbo: {I am not tired.}', "**isn't** = is not · **aren't** = are not (pero I'm not)"],
        goal: 'Habla como se habla de verdad, con contracciones, y di lo que no eres.' },
      { id: 'u1l4', title: 'Preguntas con to be', icon: '❓',
        words: ['where', 'what', 'how', 'fine', 'too'],
        grammar: ['Pregunta = verbo antes del sujeto: {Are you tired?}', 'Respuestas cortas: {Yes, I am.} · {No, I am not.}', '{Where are you from?} · {How are you?} · {What is it?}'],
        goal: 'Pregunta y responde: de dónde eres, cómo estás, qué es algo.' },
    ],
  },
];

export const LESSONS = UNITS.flatMap(u => u.lessons.map(l => ({ ...l, unit: u.id })));
export const LESSON_INDEX = Object.fromEntries(LESSONS.map((l, i) => [l.id, i]));

// Lección que enseña las contracciones: antes no pueden aparecer en el contenido (lo revisa el validador)
export const CONTRACTIONS_FROM = 'u1l3';
