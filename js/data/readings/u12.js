// Lecturas de la unidad 12. Formato: docs/FORMATO.md.
export default [
  {
    id: 'r12a', level: 3, title: 'A noise in the kitchen', es: 'Un ruido en la cocina', after: 'u12l3', topic: 'historia',
    paras: [
      [["Last Friday, my family was at my grandmother's house, so I was at home with my cat, Max.", 'El viernes pasado, mi familia estaba donde mi abuela, así que yo estaba en la casa con mi gato, Max.'],
        ['It was a cold night and it was raining.', 'Era una noche fría y estaba lloviendo.']],
      [['At eleven, I was reading a book in my bedroom when=when-conj I heard a noise in the kitchen.', 'A las once, estaba leyendo un libro en mi pieza cuando oí un ruido en la cocina.'],
        ['First, I thought it was Max, but Max was sleeping on my bed!', 'Primero pensé que era Max, ¡pero Max estaba durmiendo en mi cama!'],
        ["I didn't move.", 'No me moví.']],
      [['Then I heard the noise again.', 'Después oí el ruido otra vez.'],
        ['While I was walking slowly to the kitchen, my phone rang.', 'Mientras caminaba despacio a la cocina, sonó mi celular.'],
        ['It was my brother, so I told him about the noise.', 'Era mi hermano, así que le conté del ruido.'],
        ['He shouted, "Call the police!"', 'Gritó: «¡Llama a la policía!»']],
      [['Finally, I opened the kitchen door.', 'Por fin abrí la puerta de la cocina.'],
        ['The window was open, and a big dog was eating my dinner!', 'La ventana estaba abierta, ¡y un perro grande se estaba comiendo mi comida!'],
        ['The dog left=left-past quickly, and after that I closed the window.', 'El perro se fue rápido, y después de eso cerré la ventana.'],
        ["I didn't call the police, but I didn't sleep very well that night.", 'No llamé a la policía, pero esa noche no dormí muy bien.']],
    ],
    questions: [
      { t: 'mc', q: '¿Dónde estaba la familia de la narradora?', opts: ['Donde la abuela', 'En la casa', 'En el parque'], a: 0, why: "{my family was at my grandmother's house}", ev: 0 },
      { t: 'mc', qen: 'What was she doing when=when-conj she heard the noise?', q: '¿Qué estaba haciendo cuando oyó el ruido?', optsEn: true,
        opts: ['She was reading a book.', 'She was sleeping.', 'She was eating dinner.'], a: 0, why: '{I was reading a book in my bedroom when=when-conj I heard a noise}', ev: 2 },
      { t: 'tf', q: 'El gato estaba durmiendo cuando ella oyó el ruido.', a: true, why: '{Max was sleeping on my bed!}', ev: 3 },
      { t: 'text', q: '¿Cómo se dice «mientras caminaba» en el texto?', accept: ['while I was walking', 'while I was walking slowly'], why: '{While I was walking slowly to the kitchen, my phone rang.}', ev: 6 },
      { t: 'tf', q: 'Ella llamó a la policía.', a: false, why: "{I didn't call the police}", ev: 12 },
    ],
  },
];
