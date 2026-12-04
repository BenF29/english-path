// Lecturas de la unidad 9. Formato: docs/FORMATO.md.
export default [
  {
    id: 'r09a', level: 2, title: 'A message from Kate', es: 'Un mensaje de Kate', after: 'u9l3', topic: 'gustos',
    paras: [
      [['Hi, Diego! How are you?', '¡Hola, Diego! ¿Cómo estás?'], ["I'm in Santiago now, and I really like it here.", 'Ahora estoy en Santiago, y me gusta mucho.']],
      [['I love walking in the city, and I enjoy meeting new people.', 'Me encanta caminar por la ciudad, y disfruto conociendo gente nueva.'], ["I don't like getting up early, but I study Spanish every morning.", 'No me gusta levantarme temprano, pero estudio español todas las mañanas.'], ['My teacher, Carmen, is very nice. She helps me a lot.', 'Mi profesora, Carmen, es muy simpática. Me ayuda mucho.']],
      [["On Saturday I'd like to visit the mountains.", 'El sábado me gustaría ir a la cordillera.'], ['Would you like to come with me?', '¿Te gustaría venir conmigo?'], ['Maybe Ana can come too.', 'Quizás Ana también puede venir.'], ['I think she loves the mountains.', 'Creo que le encanta la cordillera.']],
      [['Call me this week!', '¡Llámame esta semana!'], ['Love, Kate', 'Cariños, Kate']],
    ],
    questions: [
      { t: 'mc', q: '¿Dónde está Kate ahora?', opts: ['En Santiago', 'En Londres', 'En la cordillera'], a: 0, why: "{I'm in Santiago now}", ev: 1 },
      { t: 'tf', q: 'A Kate le gusta levantarse temprano.', a: false, why: "{I don't like getting up early}", ev: 3 },
      { t: 'mc', qen: 'What does Kate enjoy?', q: '¿Qué disfruta Kate?', optsEn: true, opts: ['She enjoys meeting new people.', 'She enjoys getting up early.', 'She enjoys going shopping.'], a: 0, why: '{I enjoy meeting new people.}', ev: 2 },
      { t: 'text', q: '¿Cómo se dice «¿Te gustaría venir conmigo?» en el texto?', accept: ['Would you like to come with me?'], why: '{Would you like to come with me?}: **would like to** + verbo para invitar.', ev: 6 },
      { t: 'tf', q: 'Carmen es la profesora de Kate.', a: true, why: '{My teacher, Carmen, is very nice.}', ev: 4 },
    ],
  },
];
