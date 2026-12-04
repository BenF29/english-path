// Lecturas graduadas. Formato: docs/FORMATO.md.
export default [
  {
    id: 'r01', level: 1, title: 'Ana and Tom', es: 'Ana y Tom', after: 'u1l4', topic: 'presentación',
    paras: [
      [['Hello! I am Ana.', '¡Hola! Soy Ana.'], ['I am from Chile.', 'Soy de Chile.'], ["I'm a student.", 'Soy estudiante.']],
      [['Tom is a friend.', 'Tom es un amigo.'], ['He is from England.', 'Es de Inglaterra.'], ["He isn't a student. He is a teacher.", 'No es estudiante. Es profesor.']],
      [['Today we are busy.', 'Hoy estamos ocupados.'], ['We are very tired.', 'Estamos muy cansados.'], ["We aren't sad. We are happy!", 'No estamos tristes. ¡Estamos felices!']],
    ],
    questions: [
      { t: 'mc', q: '¿De dónde es Ana?', opts: ['De Chile', 'De Inglaterra', 'De México'], a: 0, why: 'Ana dice {I am from Chile.}', ev: 1 },
      { t: 'tf', q: 'Tom es estudiante.', a: false, why: "{He isn't a student. He is a teacher.}", ev: 5 },
      { t: 'mc', qen: 'Where is Tom from?', q: '¿De dónde es Tom?', optsEn: true, opts: ['He is from England.', 'He is from Chile.', 'He is from Spain.'], a: 0, why: '{He is from England.}', ev: 4 },
      { t: 'text', q: '¿Cómo se dice «muy cansados» en el texto?', accept: ['very tired'], why: '{We are very tired.}', ev: 7 },
      { t: 'tf', q: 'Ana y Tom están felices.', a: true, why: '{We are happy!}', ev: 8 },
    ],
  },
];
