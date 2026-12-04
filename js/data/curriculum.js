// El camino de aprendizaje. Cada lección declara exactamente qué introduce:
//   words: ids de vocabulario nuevo que la lección usa (ver vocab.js)
//   later: palabras que no se ven en la lección; al terminarla entran al repaso
//   grammar: puntos gramaticales (texto breve, se muestra en la vista previa)
// Los pasos de cada lección están en lessons/uN.js.

export const UNITS = [
  {
    id: 'u1', title: 'El verbo to be',
    sub: 'Ser y estar en una sola palabra: preséntate, describe y pregunta.',
    lessons: [
      { id: 'u1l1', title: 'I am, you are',
        words: ['I', 'you', 'am', 'are', 'a', 'hello', 'student', 'teacher', 'doctor'],
        later: ['goodbye', 'yes', 'no'],
        grammar: ['**I am** = yo soy / estoy · **you are** = tú eres / estás', 'El sujeto nunca se omite: {I am a student.}, no «Am a student».', 'Las profesiones llevan **a**: {You are a doctor.}'],
        goal: 'Di quién eres y qué haces, con el verbo que en inglés es ser y estar a la vez.' },
      { id: 'u1l2', title: 'He, she, it, we, they',
        words: ['he', 'she', 'it', 'we', 'they', 'is', 'from', 'friend', 'cat'],
        later: ['dog', 'book', 'and'],
        grammar: ['**he / she / it is** · **we / they are**', '**it** para cosas y animales: {It is a book.}', '**from** para el origen: {She is from Chile.}'],
        goal: 'Habla de otras personas y de las cosas, y di de dónde son.' },
      { id: 'u1l3', title: 'Contracciones y negativo',
        words: ['not', 'happy', 'tired', 'busy', 'sad'],
        later: ['very', 'here', 'today'],
        grammar: ["**I'm, you're, he's, she's, it's, we're, they're**", '**not** después del verbo: {I am not tired.}', "**isn't** = is not · **aren't** = are not (pero I'm not)"],
        goal: 'Habla como se habla de verdad, con contracciones, y di lo que no eres.' },
      { id: 'u1l4', title: 'Preguntas con to be',
        words: ['where', 'what', 'how', 'fine', 'too'],
        grammar: ['Pregunta = verbo antes del sujeto: {Are you tired?}', 'Respuestas cortas: {Yes, I am.} · {No, I am not.}', '{Where are you from?} · {How are you?} · {What is it?}'],
        goal: 'Pregunta y responde: de dónde eres, cómo estás, qué es algo.' },
    ],
  },
  {
    id: 'u2', title: 'Personas y cosas',
    sub: 'Nombra personas y cosas, señala lo que está cerca o lejos, y di de quién es.',
    lessons: [
      { id: 'u2l1', title: 'A, an y el plural',
        words: ['an', 'engineer', 'apple', 'boy', 'baby', 'man', 'woman', 'child'],
        later: ['girl', 'egg', 'people'],
        grammar: ['**an** antes de sonido de vocal: {an apple}, {an engineer}', 'Plural con **-s**, **-es** o **-ies**: {books}, {babies}', 'Irregulares: {men=man:plural}, {women=woman:plural}, {children=child:plural}', 'En plural no va **a**: {They are students.}'],
        goal: 'Di qué es algo o alguien, en singular y en plural.' },
      { id: 'u2l2', title: 'This, that, these, those',
        words: ['this', 'that', 'these', 'those', 'the', 'pen', 'bag', 'phone'],
        later: ['table', 'chair', 'door'],
        grammar: ['**this** / **these**: cerca · **that** / **those**: lejos', '{This is} en singular, {These are} en plural', '**the** = el, la, los, las: no cambia nunca'],
        goal: 'Señala cosas cercanas y lejanas, y pregunta qué son.' },
      { id: 'u2l3', title: 'Mi, tu, su',
        words: ['my', 'your', 'his', 'her', 'our', 'their', 'name'],
        later: ['its', 'house', 'car'],
        grammar: ['I → **my** · you → **your** · he → **his** · she → **her** · we → **our** · they → **their**', '**his** (de él) y **her** (de ella): en inglés se nota de quién es', '{My name is Ana.} · {What is your name?}'],
        goal: 'Di cómo te llamas y de quién son las cosas.' },
      { id: 'u2l4', title: "El 's y la familia",
        words: ['mother', 'father', 'brother', 'sister', 'family'],
        later: ['son', 'daughter', 'parents'],
        grammar: ["Dueño + **'s** + cosa: {Ana's book} = el libro de Ana", "Sin **the** delante: {Tom's dog}, no «the Tom's dog»", "{He's} = he is · {Ana's book} = de Ana: lo distingue lo que viene después"],
        goal: 'Presenta a tu familia y di de quién es cada cosa.' },
    ],
  },
];

export const LESSONS = UNITS.flatMap(u => u.lessons.map(l => ({ ...l, unit: u.id })));
export const LESSON_INDEX = Object.fromEntries(LESSONS.map((l, i) => [l.id, i]));

// Lección que enseña las contracciones: antes no pueden aparecer en el contenido (lo revisa el validador)
export const CONTRACTIONS_FROM = 'u1l3';
