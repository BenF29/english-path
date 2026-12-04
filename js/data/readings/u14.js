// Lecturas de la unidad 14. Formato: docs/FORMATO.md.
export default [
  {
    id: 'r14a', level: 3, title: 'Santiago or Lima?', es: '¿Santiago o Lima?', after: 'u14l3', topic: 'comparar ciudades',
    paras: [
      [['Hi Ana! I am in Lima now, and I want to tell you about it.', '¡Hola, Ana! Estoy en Lima y te quiero contar cómo es.'],
        ["Lima is bigger than Santiago, but it isn't as cold.", 'Lima es más grande que Santiago, pero no es tan fría.'],
        ["It never snows here, and it doesn't rain very often.", 'Aquí nunca nieva, y no llueve muy seguido.']],
      [['My apartment is smaller than my apartment in Santiago, but it is cheaper.', 'Mi departamento es más chico que el de Santiago, pero es más barato.'],
        ['It is on a busy street, so it is a little noisy at night.', 'Está en una calle con mucho movimiento, así que en la noche es un poco ruidoso.'],
        ['I think it is the noisiest street in the city!', '¡Creo que es la calle más ruidosa de la ciudad!']],
      [['The food here is the best in the world.', 'La comida de aquí es la mejor del mundo.'],
        ['I eat fish every day, and it is cheaper than in Chile.', 'Como pescado todos los días, y es más barato que en Chile.'],
        ['The worst thing is the bus: it is slower than the bus in Santiago.', 'Lo peor es el bus: es más lento que el de Santiago.']],
      [['People here speak more slowly than in Chile, so it is easier for me to understand them.', 'Aquí la gente habla más lento que en Chile, así que me es más fácil entenderlos.'],
        ['Is your vacation long enough to come here?', '¿Tus vacaciones son lo bastante largas para venir?'],
        ['Love, Sofía', 'Cariños, Sofía']],
    ],
    questions: [
      { t: 'mc', q: '¿Qué ciudad es más grande?', opts: ['Lima', 'Santiago', 'Son del mismo tamaño'], a: 0, why: '{Lima is bigger than Santiago.}', ev: 1 },
      { t: 'tf', q: 'El departamento de Sofía en Lima es más caro que el de Santiago.', a: false, why: '{it is cheaper}: es más barato.', ev: 3 },
      { t: 'mc', qen: 'Why is the apartment noisy?', q: '¿Por qué el departamento es ruidoso?', optsEn: true, opts: ['It is on a busy street.', 'It is near the sea.', 'It is too small.'], a: 0, why: '{It is on a busy street, so it is a little noisy at night.}', ev: 4 },
      { t: 'text', q: '¿Cómo se dice «la mejor del mundo» en el texto?', accept: ['the best in the world'], why: '{The food here is the best in the world.}', ev: 6 },
      { t: 'tf', q: 'En Lima la gente habla más lento que en Chile.', a: true, why: '{People here speak more slowly than in Chile.}', ev: 9 },
    ],
  },
];
