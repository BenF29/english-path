// Lecturas de la unidad 5. Formato: docs/FORMATO.md.
export default [
  {
    id: 'r05a', level: 1, title: 'My apartment', es: 'Mi departamento', after: 'u5l2', topic: 'la casa',
    paras: [
      [["Hi! I'm Valentina, and this is my new apartment.", '¡Hola! Soy Valentina, y este es mi departamento nuevo.'], ["It's small, but I like it.", 'Es chico, pero me gusta.'], ["It's in Santiago, near my office.", 'Está en Santiago, cerca de mi oficina.']],
      [['There are two rooms: a bedroom and a big kitchen.', 'Hay dos piezas: un dormitorio y una cocina grande.'], ['There is a bathroom too, but it is very small.', 'También hay un baño, pero es muy chico.'], ['There is a big window in the kitchen.', 'Hay una ventana grande en la cocina.']],
      [['In my bedroom, there is a bed and a small table.', 'En mi dormitorio hay una cama y una mesa chica.'], ['My phone and my keys are always on the table.', 'Mi teléfono y mis llaves siempre están en la mesa.'], ['There is a picture of my family next to the bed.', 'Hay una foto de mi familia al lado de la cama.']],
      [['My cat, Max, lives here too.', 'Mi gato, Max, también vive aquí.'], ["Where is he? He's under the bed, behind a box!", '¿Dónde está? ¡Está debajo de la cama, detrás de una caja!']],
    ],
    questions: [
      { t: 'mc', q: '¿Dónde está el departamento?', opts: ['En Santiago, cerca de su oficina', 'En Santiago, lejos de su oficina', 'En Lima, cerca de un parque'], a: 0, why: "{It's in Santiago, near my office.}", ev: 2 },
      { t: 'tf', q: 'El baño es grande.', a: false, why: '{There is a bathroom too, but it is very small.}', ev: 4 },
      { t: 'mc', qen: 'Where are her keys?', q: '¿Dónde están sus llaves?', optsEn: true, opts: ['On the table.', 'In the kitchen.', 'Under the bed.'], a: 0, why: '{My phone and my keys are always on the table.}', ev: 7 },
      { t: 'text', q: '¿Cómo se dice «al lado de la cama» en el texto?', accept: ['next to the bed'], why: '{There is a picture of my family next to the bed.}', ev: 8 },
      { t: 'tf', q: 'El gato está debajo de la cama.', a: true, why: "{He's under the bed, behind a box!}", ev: 10 },
    ],
  },
  {
    id: 'r05b', level: 1, title: 'A message from Valparaíso', es: 'Un mensaje desde Valparaíso', after: 'u5l4', topic: 'el barrio',
    paras: [
      [['Hi, Emma! How are you?', '¡Hola, Emma! ¿Cómo estás?'], ['I live in a new apartment in Valparaíso.', 'Vivo en un departamento nuevo en Valparaíso.'], ['Why Valparaíso? Because my new job is here!', '¿Por qué Valparaíso? ¡Porque mi trabajo nuevo está aquí!']],
      [['There is a supermarket next to my apartment, and there are two good restaurants on my street.', 'Hay un supermercado al lado de mi departamento, y hay dos buenos restaurantes en mi calle.'], ['Is there a park? Yes, there is, and it is very big.', '¿Hay un parque? Sí, y es muy grande.'], ["There isn't a bus station near here, but I don't need it.", 'No hay una estación de buses cerca, pero no la necesito.'], ["The beach isn't far from my street.", 'La playa no está lejos de mi calle.']],
      [['Who are my neighbors?', '¿Quiénes son mis vecinos?'], ['A family with three children=child:plural lives next door.', 'Al lado vive una familia con tres niños.'], ['Their dog is always in front of my door!', '¡Su perro siempre está delante de mi puerta!']],
      [['When is your vacation?', '¿Cuándo son tus vacaciones?'], ['There is a bed for you in my apartment!', '¡Hay una cama para ti en mi departamento!'], ['Your friend, Diego', 'Tu amigo, Diego']],
    ],
    questions: [
      { t: 'mc', q: '¿Por qué Diego vive en Valparaíso?', opts: ['Por su trabajo nuevo', 'Por la playa', 'Por su familia'], a: 0, why: '{Because my new job is here!}', ev: 2 },
      { t: 'tf', q: 'Hay una estación de buses cerca del departamento de Diego.', a: false, why: "{There isn't a bus station near here.}", ev: 5 },
      { t: 'mc', qen: 'Is there a park?', q: '¿Hay un parque?', optsEn: true, opts: ['Yes, there is.', "No, there isn't.", 'Yes, there are.'], a: 0, why: '{Is there a park? Yes, there is.}', ev: 4 },
      { t: 'mc', qen: 'Who lives next door?', q: '¿Quién vive al lado?', optsEn: true, opts: ['A family with three children=child:plural.', 'A doctor and her dog.', "Diego's parents."], a: 0,
        why: '{A family with three children=child:plural lives next door.}', ev: 8 },
      { t: 'text', q: '¿Cómo se dice «delante de mi puerta» en el texto?', accept: ['in front of my door'], why: '{Their dog is always in front of my door!}', ev: 9 },
    ],
  },
];
