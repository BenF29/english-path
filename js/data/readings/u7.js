// Lecturas de la unidad 7. Formato: docs/FORMATO.md.
export default [
  {
    id: 'r07a', level: 2, title: 'A rainy Saturday', es: 'Un sábado de lluvia', after: 'u7l3', topic: 'ahora mismo',
    paras: [
      [["Hi, Tom! It's Saturday morning and it's raining.", '¡Hola, Tom! Es sábado en la mañana y está lloviendo.'], ["It's very cold today.", 'Hoy hace mucho frío.'], ["I'm at home with my family.", 'Estoy en la casa con mi familia.']],
      [['My father is making breakfast in the kitchen.', 'Mi papá está haciendo el desayuno en la cocina.'], ['My mother is reading a book.', 'Mi mamá está leyendo un libro.'], ["My brother isn't sleeping. He's watching TV.", 'Mi hermano no está durmiendo. Está viendo tele.']],
      [["I usually walk to the park on Saturdays, but today I'm studying English.", 'Normalmente camino al parque los sábados, pero hoy estoy estudiando inglés.'], ["I'm wearing my old brown pants and a blue shirt.", 'Llevo mis pantalones cafés viejos y una camisa azul.'], ['Our cat is sleeping on my bed.', 'Nuestro gato está durmiendo en mi cama.']],
      [['What are you doing today? Are you working?', '¿Qué estás haciendo hoy? ¿Estás trabajando?'], ['Write to me, Tom!', '¡Escríbeme, Tom!']],
    ],
    questions: [
      { t: 'mc', q: '¿Qué tiempo hace?', opts: ['Llueve y hace frío', 'Hace calor', 'Hace sol'], a: 0, why: "{it's raining} y {It's very cold today.}", ev: 0 },
      { t: 'tf', q: 'El papá de Ana está haciendo el desayuno.', a: true, why: '{My father is making breakfast in the kitchen.}', ev: 3 },
      { t: 'mc', qen: 'What is her brother doing?', q: '¿Qué está haciendo su hermano?', optsEn: true, opts: ["He's watching TV.", "He's sleeping.", "He's reading a book."], a: 0, why: "{He's watching TV.}", ev: 5 },
      { t: 'text', q: '¿Cómo se dice «normalmente camino al parque» en el texto?', accept: ['I usually walk to the park'], why: "{I usually walk to the park on Saturdays}: es una costumbre, por eso va en presente simple.", ev: 6 },
      { t: 'tf', q: 'Hoy Ana está trabajando.', a: false, why: "{today I'm studying English.}", ev: 6 },
    ],
  },
];
