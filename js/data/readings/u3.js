// Lecturas de la unidad 3. Formato: docs/FORMATO.md.
export default [
  {
    id: 'r03a', level: 1, title: 'Emma in Santiago', es: 'Emma en Santiago', after: 'u3l2', topic: 'familia y rutina',
    paras: [
      [['Hello! My name is Emma.', '¡Hola! Me llamo Emma.'], ["I'm from London.", 'Soy de Londres.'], ['I live in Santiago with my family.', 'Vivo en Santiago con mi familia.'], ['I study Spanish every day.', 'Estudio español todos los días.']],
      [['My father is an engineer.', 'Mi papá es ingeniero.'], ['He speaks English and Spanish.', 'Habla inglés y español.'], ['My mother is a teacher.', 'Mi mamá es profesora.'], ['She teaches English.', 'Enseña inglés.']],
      [['My brother Ben goes to school.', 'Mi hermano Ben va al colegio.'], ['He plays soccer every day.', 'Juega fútbol todos los días.'], ['He has a dog, Max.', 'Tiene un perro, Max.'], ['Max watches TV with Ben!', '¡Max ve tele con Ben!']],
      [['We like Santiago.', 'Nos gusta Santiago.'], ['We are very happy here.', 'Aquí estamos muy felices.']],
    ],
    questions: [
      { t: 'mc', q: '¿Dónde vive Emma?', opts: ['En Santiago', 'En Londres', 'En Lima'], a: 0, why: '{I live in Santiago with my family.}', ev: 2 },
      { t: 'tf', q: 'El papá de Emma habla inglés y español.', a: true, why: '{He speaks English and Spanish.}', ev: 5 },
      { t: 'mc', q: '¿Qué enseña la mamá de Emma?', opts: ['Inglés', 'Español', 'Música'], a: 0, why: '{She teaches English.}', ev: 7 },
      { t: 'mc', q: '¿Quién es Max?', optsEn: true, opts: ["Ben's dog", "Emma's brother", "Emma's father"], a: 0, why: '{He has a dog, Max.}', ev: 10 },
      { t: 'text', q: '¿Cómo se dice «juega fútbol» en el texto?', accept: ['plays soccer'], why: '{He plays soccer every day.}', ev: 9 },
    ],
  },
  {
    id: 'r03b', level: 1, title: 'Kate, from London', es: 'Kate, de Londres', after: 'u3l4', topic: 'entrevista',
    paras: [
      [['Kate is from London, but she lives in Santiago.', 'Kate es de Londres, pero vive en Santiago.'], ['She works in an office in the city.', 'Trabaja en una oficina en la ciudad.']],
      [['Do you like your job, Kate?', '¿Te gusta tu trabajo, Kate?'], ["Yes, I do. It's a good job.", 'Sí. Es una buena pega.']],
      [['Do you speak Spanish?', '¿Hablas español?'], ['Yes, I do. I study Spanish every day.', 'Sí. Estudio español todos los días.'], ["I speak Spanish with my friends, but I don't understand Spanish TV!", 'Hablo español con mis amigos, ¡pero no entiendo la tele en español!']],
      [['What do you drink, coffee or tea?', '¿Qué tomas, café o té?'], ["I don't drink coffee. I drink tea every day.", 'No tomo café. Tomo té todos los días.']],
      [['Does your family live in Chile?', '¿Tu familia vive en Chile?'], ["No, it doesn't. My parents live in London.", 'No. Mis papás viven en Londres.'], ['But my brother Jack lives in Santiago too. He teaches English.', 'Pero mi hermano Jack también vive en Santiago. Enseña inglés.']],
    ],
    questions: [
      { t: 'mc', qen: 'Does Kate like her job?', q: '¿A Kate le gusta su trabajo?', optsEn: true, opts: ['Yes, she does.', "No, she doesn't.", 'Yes, she is.'], a: 0, why: "{Yes, I do. It's a good job.}", ev: 3 },
      { t: 'tf', q: 'Kate entiende la tele en español.', a: false, why: "{I speak Spanish with my friends, but I don't understand Spanish TV!}", ev: 6 },
      { t: 'text', q: '¿Cómo se dice «no tomo café» en el texto?', accept: ["I don't drink coffee"], why: "{I don't drink coffee.}", ev: 8 },
      { t: 'tf', q: 'Los papás de Kate viven en Londres.', a: true, why: '{My parents live in London.}', ev: 10 },
      { t: 'mc', qen: 'What does Jack do?', q: '¿En qué trabaja Jack?', optsEn: true, opts: ['He teaches English.', 'He works in an office.', 'He studies Spanish.'], a: 0, why: '{He teaches English.}', ev: 11 },
    ],
  },
];
