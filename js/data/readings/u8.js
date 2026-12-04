// Lecturas de la unidad 8. Formato: docs/FORMATO.md.
export default [
  {
    id: 'r08a', level: 2, title: 'At the supermarket', es: 'En el supermercado', after: 'u8l3', topic: 'compras',
    paras: [
      [['Today is Saturday, and Carmen is at the supermarket.', 'Hoy es sábado y Carmen está en el supermercado.'], ["There isn't any food in her kitchen!", '¡No hay nada de comida en su cocina!'], ['She needs some bread, some rice and a lot of vegetables.', 'Necesita pan, arroz y muchas verduras.']],
      [['She buys a bottle of milk and a few potatoes.', 'Compra una botella de leche y unas pocas papas.'], ["She doesn't buy any fish, because it's very expensive today.", 'No compra pescado, porque hoy está muy caro.'], ['But the fruit is cheap, and she buys a lot of apples.', 'Pero la fruta está barata, y compra muchas manzanas.']],
      [['Carmen pays by card.', 'Carmen paga con tarjeta.'], ['The food costs $45.', 'La comida cuesta 45 dólares.'], ["It's a lot of money, but she's happy.", 'Es mucha plata, pero está contenta.']],
      [['At home, she makes dinner: chicken with rice and vegetables.', 'En la casa, hace la cena: pollo con arroz y verduras.'], ['Now her family is eating, and the food is very good.', 'Ahora su familia está comiendo, y la comida está muy rica.']],
    ],
    questions: [
      { t: 'mc', q: '¿Dónde está Carmen?', opts: ['En el supermercado', 'En la cocina', 'En un café'], a: 0, why: '{Carmen is at the supermarket.}', ev: 0 },
      { t: 'tf', q: 'Carmen compra pescado.', a: false, why: "{She doesn't buy any fish}", ev: 4 },
      { t: 'mc', qen: 'How many potatoes does she buy?', q: '¿Cuántas papas compra?', optsEn: true, opts: ['A few.', 'A lot.', "She doesn't buy any."], a: 0, why: '{a few potatoes}', ev: 3 },
      { t: 'text', q: '¿Cuánto cuesta la comida? Escribe el número.', accept: ['45', '$45', 'forty-five'], why: '{The food costs $45.}', ev: 7 },
      { t: 'tf', q: 'Hoy la fruta está barata.', a: true, why: '{But the fruit is cheap}', ev: 5 },
    ],
  },
];
