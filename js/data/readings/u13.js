// Lecturas de la unidad 13. Formato: docs/FORMATO.md.
export default [
  {
    id: 'r13a', level: 3, title: 'A message from Ana', es: 'Un mensaje de Ana', after: 'u13l3', topic: 'planes',
    paras: [
      [['Hi Tom!', '¡Hola, Tom!'],
        ["I passed my exam, so I'm going to study at the university next year!", 'Aprobé la prueba, ¡así que el próximo año voy a estudiar en la universidad!']],
      [['This weekend is going to be busy.', 'Este fin de semana va a ser movido.'],
        ["On Friday, I'm flying to Santiago because my cousin is getting married.", 'El viernes vuelo a Santiago porque mi prima se casa.'],
        ["I'm coming back on Sunday evening.", 'Vuelvo el domingo en la tarde.']],
      [['Are you free on Monday?', '¿Estás libre el lunes?'],
        ['My brother and I are going to a concert in the park, and we want to invite you.', 'Mi hermano y yo vamos a un concierto en el parque, y te queremos invitar.'],
        ['I think it will be warm, so we can have dinner in the park first.', 'Creo que va a estar agradable, así que podemos comer en el parque antes.']],
      [["I'll buy the tickets tonight, so please answer soon!", 'Compro las entradas esta noche, ¡así que contesta pronto, por favor!'],
        ['You can bring your sister too.', 'Puedes traer a tu hermana también.'],
        ['See you soon!', '¡Nos vemos pronto!']],
    ],
    questions: [
      { t: 'mc', q: '¿Por qué Ana viaja a Santiago?', opts: ['Porque su prima se casa', 'Porque va a estudiar allá', 'Porque va a un concierto'], a: 0, why: '{my cousin is getting married}', ev: 3 },
      { t: 'tf', q: 'Ana vuelve el domingo.', a: true, why: "{I'm coming back on Sunday evening.}", ev: 4 },
      { t: 'mc', qen: 'What is Ana going to do next year?', q: '¿Qué va a hacer Ana el próximo año?', optsEn: true,
        opts: ['She is going to study at the university.', 'She is going to fly to Santiago.', 'She is going to get married.'], a: 0, why: "{I'm going to study at the university next year!}", ev: 1 },
      { t: 'text', q: '¿Cómo dice Ana «compro las entradas esta noche»?', accept: ["I'll buy the tickets tonight", 'I will buy the tickets tonight'], why: "Con **will**, porque lo decide al escribir: {I'll buy the tickets tonight}", ev: 8 },
      { t: 'tf', q: 'El concierto es el sábado.', a: false, why: '{Are you free on Monday?} El concierto es el lunes.', ev: [5, 6] },
    ],
  },
];
