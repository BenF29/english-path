// Lecturas de la unidad 16. Formato: docs/FORMATO.md.
// En el present perfect se escribe «she has» completo: el diccionario lee «she's» siempre como «she is».
export default [
  {
    id: 'r16a', level: 3, title: "My grandmother's life", es: 'La vida de mi abuela', after: 'u16l3', topic: 'experiencias',
    paras: [
      [['My grandmother is seventy-five, and she has had a very interesting life.', 'Mi abuela tiene setenta y cinco años, y ha tenido una vida muy interesante.'],
        ['She has been to twenty countries, and she has lived in three of them.', 'Ha ido a veinte países, y ha vivido en tres de ellos.']],
      [['She has flown to Japan twice.', 'Ha volado a Japón dos veces.'],
        ['She went there for the first time in 1985, when she was a young engineer.', 'Fue por primera vez en 1985, cuando era una ingeniera joven.'],
        ['She has seen the biggest cities in the world.', 'Ha visto las ciudades más grandes del mundo.']],
      [['Last year she won a prize for her photos.', 'El año pasado ganó un premio por sus fotos.'],
        ['She felt very happy, and we had a big party.', 'Se sintió muy feliz, e hicimos una gran fiesta.']],
      [['I have never been abroad, but my grandmother says I should travel when I am young.', 'Yo nunca he ido al extranjero, pero mi abuela dice que debería viajar mientras soy joven.'],
        ['She has just given me a book about her trips.', 'Acaba de regalarme un libro sobre sus viajes.'],
        ["I haven't read=read-past it yet, but I'm going to read it tonight.", 'Todavía no lo leo, pero lo voy a leer esta noche.']],
    ],
    questions: [
      { t: 'mc', q: '¿A cuántos países ha ido la abuela?', opts: ['A veinte', 'A tres', 'A dos'], a: 0, why: '{She has been to twenty countries.}', ev: 1 },
      { t: 'tf', q: 'La abuela fue a Japón por primera vez en 1985.', a: true, why: '{She went there for the first time in 1985.} Con fecha, pasado simple.', ev: 3 },
      { t: 'mc', qen: 'What did she win last year?', q: '¿Qué ganó el año pasado?', optsEn: true, opts: ['A prize for her photos.', 'A trip to Japan.', 'A book.'], a: 0, why: '{Last year she won a prize for her photos.}', ev: 5 },
      { t: 'tf', q: 'La narradora ha viajado mucho al extranjero.', a: false, why: '{I have never been abroad.}', ev: 7 },
      { t: 'text', q: '¿Cómo se dice «acaba de regalarme» en el texto?', accept: ['she has just given me', 'has just given me'], why: '{She has just given me a book about her trips.}', ev: 8 },
    ],
  },
];
