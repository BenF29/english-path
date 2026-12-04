// Lecturas de la unidad 10. Formato: docs/FORMATO.md.
export default [
  {
    id: 'r10a', level: 2, title: "My grandmother's town", es: 'El pueblo de mi abuela', after: 'u10l3', topic: 'el pasado',
    paras: [
      [["My grandmother's name is Carmen.", 'Mi abuela se llama Carmen.'],
        ['She was born in a small town near Valparaíso in 1950.', 'Nació en un pueblo chico cerca de Valparaíso en 1950.'],
        ['Her father was a teacher, and her mother was a doctor.', 'Su papá era profesor y su mamá era médica.']],
      [['The town was very small.', 'El pueblo era muy chico.'],
        ['There was only one street, and there were only ten houses.', 'Había solo una calle y solo diez casas.'],
        ["There wasn't a supermarket, but there was a small store next to the school.", 'No había supermercado, pero había una tienda chica al lado del colegio.'],
        ['Behind her house there was a river with a lot of trees.', 'Detrás de su casa había un río con muchos árboles.']],
      [['Her cousins were her friends, and they were always together.', 'Sus primos eran sus amigos, y siempre estaban juntos.'],
        ['The school was boring, but the river was really fun.', 'El colegio era aburrido, pero el río era muy entretenido.'],
        ['My grandmother was very happy there.', 'Mi abuela era muy feliz allí.']],
      [['Last month we were in the town together.', 'El mes pasado estuvimos juntas en el pueblo.'],
        ["It wasn't small!", '¡No era chico!'],
        ['There were a lot of big buildings, and there was a supermarket.', 'Había muchos edificios grandes, y había un supermercado.'],
        ["The river was there, but there weren't any trees.", 'El río estaba ahí, pero no había ningún árbol.'],
        ['My grandmother was a little sad.', 'Mi abuela estaba un poco triste.']],
    ],
    questions: [
      { t: 'mc', q: '¿En qué año nació Carmen?', opts: ['En 1950', 'En 1915', 'En 1970'], a: 0, why: '{She was born in a small town near Valparaíso in 1950.}', ev: 1 },
      { t: 'tf', q: 'Cuando Carmen era niña, en el pueblo había un supermercado.', a: false, why: "{There wasn't a supermarket.}", ev: 5 },
      { t: 'mc', qen: 'What was behind her house?', q: '¿Qué había detrás de su casa?', optsEn: true, opts: ['There was a river.', 'There was a store.', 'There were two buildings.'], a: 0,
        why: '{Behind her house there was a river with a lot of trees.}', ev: 6 },
      { t: 'text', q: '¿Cómo se dice «el mes pasado» en el texto?', accept: ['last month'], why: '{Last month we were in the town together.}', ev: 10 },
      { t: 'tf', q: 'Ahora hay muchos edificios grandes en el pueblo.', a: true, why: '{There were a lot of big buildings.}', ev: 12 },
    ],
  },
];
