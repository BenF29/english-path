// Lecturas de la unidad 4. Formato: docs/FORMATO.md.
export default [
  {
    id: 'r04a', level: 1, title: "Valentina's day", es: 'El día de Valentina', after: 'u4l3', topic: 'edad y horario',
    paras: [
      [["Hi! I'm Valentina, and I'm twenty-four years old.", '¡Hola! Soy Valentina y tengo veinticuatro años.'], ['I live in Valparaíso with my sister Camila.', 'Vivo en Valparaíso con mi hermana Camila.'], ["She's nineteen.", 'Ella tiene diecinueve.']],
      [["I'm a teacher, and I work at a school.", 'Soy profesora y trabajo en un colegio.'], ['I go to school at a quarter past seven in the morning.', 'Voy al colegio a las siete y cuarto de la mañana.'], ["I teach English from eight o'clock to half past one.", 'Enseño inglés desde las ocho hasta la una y media.']],
      [['Camila is a student.', 'Camila es estudiante.'], ['She studies in the afternoon and in the evening.', 'Estudia en la tarde y en la noche.'], ["She doesn't drink coffee, but she drinks tea at ten at night!", 'No toma café, ¡pero toma té a las diez de la noche!']],
      [['Our parents live in Santiago.', 'Nuestros papás viven en Santiago.'], ['My father is fifty-six, and my mother is fifty-two.', 'Mi papá tiene cincuenta y seis, y mi mamá, cincuenta y dos.'], ['They work every day too.', 'Ellos también trabajan todos los días.']],
    ],
    questions: [
      { t: 'mc', q: '¿Cuántos años tiene Camila?', opts: ['19', '90', '24'], a: 0, why: "{She's nineteen.}", ev: 2 },
      { t: 'tf', q: 'Valentina va al colegio a las siete y cuarto.', a: true, why: '{I go to school at a quarter past seven in the morning.}', ev: 4 },
      { t: 'mc', q: '¿Hasta qué hora enseña Valentina?', opts: ['Hasta la una y media', 'Hasta las ocho', 'Hasta las doce y media'], a: 0, why: "{I teach English from eight o'clock to half past one.}", ev: 5 },
      { t: 'mc', qen: 'Does Camila drink coffee?', q: '¿Camila toma café?', optsEn: true, opts: ["No, she doesn't.", 'Yes, she does.', "No, she isn't."], a: 0, why: "{She doesn't drink coffee, but she drinks tea at ten at night!}", ev: 8 },
      { t: 'text', q: '¿Cómo se dice «cincuenta y seis» en el texto?', accept: ['fifty-six', 'fifty six'], why: '{My father is fifty-six, and my mother is fifty-two.}', ev: 10 },
    ],
  },
  {
    id: 'r04b', level: 1, title: "Tom's week", es: 'La semana de Tom', after: 'u4l6', topic: 'rutina',
    paras: [
      [["My name is Tom, and I'm thirty-two.", 'Me llamo Tom y tengo treinta y dos años.'], ["I'm a doctor.", 'Soy médico.'], ['I work from Monday to Friday, and sometimes on Saturdays.', 'Trabajo de lunes a viernes, y a veces los sábados.']],
      [["I always get up at six o'clock.", 'Siempre me levanto a las seis en punto.'], ['I usually have breakfast at half past six.', 'Normalmente tomo desayuno a las seis y media.'], ['I never drink coffee in the morning. I drink tea.', 'Nunca tomo café en la mañana. Tomo té.']],
      [['On Mondays and Wednesdays, I play soccer in the evening.', 'Los lunes y los miércoles juego fútbol en la tarde.'], ['I often have dinner with my friends at nine.', 'Seguido como con mis amigos a las nueve.'], ["I'm never busy on Sundays.", 'Los domingos nunca estoy ocupado.']],
      [['My birthday is in July, on July 18.', 'Mi cumpleaños es en julio, el 18 de julio.'], ["This year it's on a Saturday.", 'Este año cae sábado.'], ['I always have dinner with my parents on my birthday.', 'En mi cumpleaños siempre como con mis papás.']],
    ],
    questions: [
      { t: 'tf', q: 'Tom siempre se levanta a las seis.', a: true, why: "{I always get up at six o'clock.}", ev: 3 },
      { t: 'mc', q: '¿Qué toma Tom en la mañana?', opts: ['Té', 'Café', 'Agua'], a: 0, why: '{I never drink coffee in the morning. I drink tea.}', ev: 5 },
      { t: 'mc', qen: 'What does Tom do on Mondays and Wednesdays?', q: '¿Qué hace Tom los lunes y los miércoles?', optsEn: true, opts: ['He plays soccer.', 'He watches TV.', 'He studies English.'], a: 0, why: '{On Mondays and Wednesdays, I play soccer in the evening.}', ev: 6 },
      { t: 'tf', q: 'Tom está ocupado los domingos.', a: false, why: "{I'm never busy on Sundays.}", ev: 8 },
      { t: 'text', q: '¿Qué día es el cumpleaños de Tom? Escríbelo en inglés, como en el texto.', accept: ['July 18', 'on July 18'], why: '{My birthday is in July, on July 18.}', ev: 9 },
    ],
  },
];
