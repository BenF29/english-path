// Lecturas de la unidad 6. Formato: docs/FORMATO.md.
export default [
  {
    id: 'r06a', level: 2, title: 'Come on Saturday!', es: '¡Ven el sábado!', after: 'u6l3', topic: 'una invitación',
    paras: [
      [['Hi, Mia!', '¡Hola, Mia!'], ['Can you come to my house on Saturday?', '¿Puedes venir a mi casa el sábado?'], ["My parents aren't at home on Saturday.", 'Mis papás no están en casa el sábado.']],
      [['My house is near the bus station.', 'Mi casa está cerca de la estación de buses.'], ['From the station, go to the park and turn right.', 'Desde la estación, ve hasta el parque y dobla a la derecha.'], ['My house is on the left, between a store and a small restaurant.', 'Mi casa está a la izquierda, entre una tienda y un restaurante chico.']],
      [['Be here at seven, please.', 'Llega a las siete, por favor.'], ['And could you help me with dinner?', '¿Y me podrías ayudar con la comida?'], ['I can cook eggs, but not very well!', 'Sé cocinar huevos, ¡pero no muy bien!']],
      [["Let's eat in the kitchen and watch TV.", 'Comamos en la cocina y veamos tele.'], ['Can I borrow your English book? I need it for school.', '¿Me prestas tu libro de inglés? Lo necesito para el colegio.'], ['See you on Saturday!', '¡Nos vemos el sábado!'], ['Sofía', 'Sofía']],
    ],
    questions: [
      { t: 'mc', q: '¿Cuándo es la visita?', opts: ['El sábado', 'El domingo', 'El viernes'], a: 0, why: '{Can you come to my house on Saturday?}', ev: 1 },
      { t: 'text', q: '¿Cómo se dice «dobla a la derecha» en el texto?', accept: ['turn right'], why: '{From the station, go to the park and turn right.}', ev: 4 },
      { t: 'tf', q: 'La casa de Sofía está a la derecha.', a: false, why: '{My house is on the left.}', ev: 5 },
      { t: 'mc', qen: 'What can Sofía cook?', q: '¿Qué sabe cocinar Sofía?', optsEn: true, opts: ['Eggs.', 'Coffee.', 'Apples.'], a: 0, why: '{I can cook eggs, but not very well!}', ev: 8 },
      { t: 'tf', q: 'Sofía le quiere pedir prestado un libro a Mia.', a: true, why: '{Can I borrow your English book?}', ev: 10 },
    ],
  },
];
