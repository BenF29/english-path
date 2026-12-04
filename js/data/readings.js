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
  {
    id: 'r02', level: 1, title: "Diego's family", es: 'La familia de Diego', after: 'u2l4', topic: 'familia',
    paras: [
      [['Hello! My name is Diego.', '¡Hola! Me llamo Diego.'], ['I am from Santiago, Chile.', 'Soy de Santiago, Chile.'], ['This is my family.', 'Esta es mi familia.']],
      [['My mother is Carmen. She is a teacher.', 'Mi mamá es Carmen. Es profesora.'], ['My father is Pedro. He is an engineer.', 'Mi papá es Pedro. Es ingeniero.'], ['They are very busy.', 'Están muy ocupados.']],
      [['Sofía is my sister. She is a student.', 'Sofía es mi hermana. Es estudiante.'], ["Her cat's name is Max.", 'Su gato se llama Max.'], ["Max isn't a baby. He is very tired today!", 'Max no es un bebé. ¡Hoy está muy cansado!']],
      [['And that is our house.', 'Y esa es nuestra casa.'], ['We are very happy here.', 'Aquí somos muy felices.']],
    ],
    questions: [
      { t: 'mc', q: '¿Qué es el papá de Diego?', opts: ['Ingeniero', 'Profesor', 'Médico'], a: 0, why: '{My father is Pedro. He is an engineer.}', ev: 4 },
      { t: 'tf', q: 'Carmen es profesora.', a: true, why: '{My mother is Carmen. She is a teacher.}', ev: 3 },
      { t: 'mc', q: '¿Quién es Max?', optsEn: true, opts: ["Sofía's cat", "Diego's brother", "Pedro's dog"], a: 0, why: "{Her cat's name is Max.}", ev: 7 },
      { t: 'tf', q: 'Sofía es la mamá de Diego.', a: false, why: '{Sofía is my sister.}', ev: 6 },
      { t: 'text', q: '¿Cómo se dice «nuestra casa» en el texto?', accept: ['our house'], why: '{And that is our house.}', ev: 9 },
    ],
  },
];
