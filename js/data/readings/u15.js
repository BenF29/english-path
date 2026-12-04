// Lecturas de la unidad 15. Formato: docs/FORMATO.md.
export default [
  {
    id: 'r15a', level: 3, title: 'My first day at work', es: 'Mi primer día de trabajo', after: 'u15l3', topic: 'reglas del trabajo',
    paras: [
      [['Hi Mom! Today was my first day at the new restaurant.', '¡Hola, mamá! Hoy fue mi primer día en el restaurante nuevo.'],
        ['My boss, Mrs. Smith, is nice, but she has a lot of rules.', 'Mi jefa, la señora Smith, es simpática, pero tiene muchas reglas.']],
      [['I have to wear a uniform, and I have to be at work at seven every morning.', 'Tengo que usar uniforme y tengo que estar en el trabajo a las siete todas las mañanas.'],
        ['We must wash our hands all the time.', 'Tenemos que lavarnos las manos todo el rato.'],
        ["We mustn't use our phones in the kitchen, and we aren't allowed to smoke.", 'Está prohibido usar el celular en la cocina, y no se permite fumar.']],
      [["The good thing is that I don't have to work on Sundays.", 'Lo bueno es que no tengo que trabajar los domingos.'],
        ["And I don't have to pay for my lunch: it's free!", 'Y no tengo que pagar el almuerzo: ¡es gratis!']],
      [['Today I had to wash a lot of dishes, and now I am very tired.', 'Hoy tuve que lavar mucha loza, y ahora estoy muy cansado.'],
        ['What should I do? Should I look for a different job?', '¿Qué debería hacer? ¿Debería buscar otro trabajo?'],
        ['I think I should rest tonight and try again tomorrow.', 'Creo que debería descansar esta noche e intentarlo de nuevo mañana.'],
        ['Love, Diego', 'Cariños, Diego']],
    ],
    questions: [
      { t: 'mc', q: '¿A qué hora tiene que llegar Diego al trabajo?', opts: ['A las siete', 'A las ocho', 'A las seis'], a: 0, why: '{I have to be at work at seven every morning.}', ev: 2 },
      { t: 'tf', q: 'Diego puede usar el celular en la cocina.', a: false, why: "{We mustn't use our phones in the kitchen}: está prohibido.", ev: 4 },
      { t: 'mc', qen: 'Does Diego have to work on Sundays?', q: '¿Diego tiene que trabajar los domingos?', optsEn: true, opts: ["No, he doesn't.", "No, he mustn't.", 'Yes, he does.'], a: 0, why: "{I don't have to work on Sundays}: no es necesario, no es que esté prohibido.", ev: 5 },
      { t: 'text', q: '¿Cómo se dice «tuve que lavar» en el texto?', accept: ['I had to wash', 'had to wash'], why: '{Today I had to wash a lot of dishes.}', ev: 7 },
      { t: 'tf', q: 'Diego cree que debería descansar esta noche.', a: true, why: '{I think I should rest tonight.}', ev: 9 },
    ],
  },
];
