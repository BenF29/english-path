// Diccionario de la app.
// Cada entrada: [palabra, significado, categoría, nota?, id?]
//   - palabra: como se escribe (en minúscula salvo I y los nombres propios)
//   - id: opcional; por defecto es la palabra. Es la clave del progreso guardado: no la cambies.
// Categorías: n (sustantivo), pron (pronombre), v (verbo), adj, adv, prep (preposición),
//   det (artículo o determinante), conj, q (interrogativo), exp (expresión), name (nombre propio)
//
// Las secciones siguen el orden del currículo. Una palabra se "aprende" en la lección que la
// lista en `words` o `later` (ver curriculum.js).

export const VOCAB = [
  // ───────── Unidad 1 · El verbo to be ─────────
  // u1l1
  ['I', 'yo', 'pron', 'Siempre con mayúscula, aunque vaya en medio de la oración.'],
  ['you', 'tú, usted; ustedes', 'pron', 'Sirve para tú, usted y ustedes: la forma no cambia.'],
  ['am', 'soy, estoy', 'v', 'Forma de **to be** (ser o estar) que va solo con **I**.'],
  ['are', 'eres, estás; somos, son, están', 'v', 'Forma de **to be** con **you**, **we** y **they**.'],
  ['a', 'un, una', 'det', 'Las profesiones llevan **a**: {I am a teacher.} (no «I am teacher»).'],
  ['student', 'estudiante', 'n'],
  ['teacher', 'profesor, profesora', 'n'],
  ['doctor', 'médico, médica', 'n'],
  ['hello', 'hola', 'exp'],
  // u1l1 (later)
  ['goodbye', 'adiós', 'exp'],
  ['yes', 'sí', 'exp'],
  ['no', 'no (como respuesta)', 'exp', 'Para responder. Para negar un verbo se usa **not**: {I am not tired.}'],
  // u1l2
  ['he', 'él', 'pron'],
  ['she', 'ella', 'pron'],
  ['it', 'eso, ello (cosas y animales)', 'pron', 'En español se omite, en inglés no: {It is a book.} = «Es un libro».'],
  ['we', 'nosotros, nosotras', 'pron'],
  ['they', 'ellos, ellas', 'pron', 'Para personas, animales o cosas en plural.'],
  ['is', 'es, está', 'v', 'Forma de **to be** con **he**, **she** e **it**.'],
  ['from', 'de (origen)', 'prep', '{I am from Chile.} = «Soy de Chile».'],
  ['friend', 'amigo, amiga', 'n'],
  ['cat', 'gato', 'n'],
  // u1l2 (later)
  ['dog', 'perro', 'n'],
  ['book', 'libro', 'n'],
  ['and', 'y', 'conj'],
  // u1l3
  ['not', 'no (para negar)', 'adv', 'Va después de **am**, **is** o **are**: {She is not here.}'],
  ['happy', 'feliz, contento', 'adj'],
  ['tired', 'cansado', 'adj'],
  ['busy', 'ocupado', 'adj'],
  ['sad', 'triste', 'adj'],
  // u1l3 (later)
  ['very', 'muy', 'adv'],
  ['here', 'aquí', 'adv'],
  ['today', 'hoy', 'adv'],
  // u1l4
  ['where', 'dónde', 'q'],
  ['what', 'qué', 'q'],
  ['how', 'cómo', 'q'],
  ['fine', 'bien', 'adj', 'La respuesta típica a {How are you?}: {I am fine.}'],
  ['too', 'también', 'adv', 'Va al final: {I am a student too.}'],

  // ───────── Unidad 2 · Personas y cosas ─────────
  // u2l1
  ['an', 'un, una', 'det', 'Igual que **a**, pero antes de sonido de vocal: {an apple}, {an engineer}.'],
  ['engineer', 'ingeniero, ingeniera', 'n'],
  ['apple', 'manzana', 'n'],
  ['boy', 'niño, chico', 'n'],
  ['baby', 'bebé', 'n', 'Plural: **babies** (la y cambia a ies).'],
  ['man', 'hombre', 'n', 'Plural irregular: **men**.'],
  ['woman', 'mujer', 'n', 'Plural irregular: **women**, que se pronuncia «uímin».'],
  ['child', 'niño, niña', 'n', 'Plural irregular: **children**.'],
  // u2l1 (later)
  ['girl', 'niña, chica', 'n'],
  ['egg', 'huevo', 'n'],
  ['people', 'personas, gente', 'n', 'Es plural: {people are}, nunca «people is».'],
  // u2l2
  ['this', 'este, esta, esto', 'det', 'Para algo cercano. Plural: **these**.'],
  ['that', 'ese, esa, eso; aquel', 'det', 'Para algo lejano. Plural: **those**. {that is} se contrae: {that\'s}.'],
  ['these', 'estos, estas', 'det'],
  ['those', 'esos, esas; aquellos', 'det'],
  ['the', 'el, la, los, las', 'det', 'No cambia con el género ni con el número: {the book}, {the books}.'],
  ['pen', 'bolígrafo, lápiz pasta', 'n'],
  ['bag', 'bolso, bolsa, mochila', 'n'],
  ['phone', 'teléfono, celular', 'n'],
  // u2l2 (later)
  ['table', 'mesa', 'n'],
  ['chair', 'silla', 'n'],
  ['door', 'puerta', 'n'],
  // u2l3
  ['my', 'mi, mis', 'det'],
  ['your', 'tu, tus; su, sus (de usted o ustedes)', 'det', 'No confundir con **you\'re** (= you are), que suena igual.'],
  ['his', 'su, sus (de él)', 'det'],
  ['her', 'su, sus (de ella)', 'det', 'También es «la, le, ella» después de un verbo, como verás más adelante.'],
  ['our', 'nuestro, nuestra, nuestros', 'det'],
  ['their', 'su, sus (de ellos o ellas)', 'det', 'No confundir con **they\'re** (= they are) ni con **there** (allí): suenan igual.'],
  ['name', 'nombre', 'n', '{My name is Ana.} = «Me llamo Ana».'],
  // u2l3 (later)
  ['its', 'su, sus (de una cosa o un animal)', 'det', 'Sin apóstrofo. **it\'s** con apóstrofo es «it is».'],
  ['house', 'casa', 'n'],
  ['car', 'auto', 'n'],
  // u2l4
  ['mother', 'madre, mamá', 'n'],
  ['father', 'padre, papá', 'n'],
  ['brother', 'hermano', 'n'],
  ['sister', 'hermana', 'n'],
  ['family', 'familia', 'n', 'Va con **is**: {My family is from Chile.}'],
  // u2l4 (later)
  ['son', 'hijo', 'n'],
  ['daughter', 'hija', 'n'],
  ['parents', 'padres (papá y mamá)', 'n', 'No es «parientes»: {my parents} = mis papás.'],

  // ───────── Nombres propios (siempre cuentan como conocidos) ─────────
  ['Ana', 'Ana', 'name'],
  ['Lucía', 'Lucía', 'name'],
  ['Emma', 'Emma', 'name'],
  ['Tom', 'Tom', 'name'],
  ['Diego', 'Diego', 'name'],
  ['Sam', 'Sam', 'name'],
  ['Mr', 'señor (antes del apellido; se escribe Mr.)', 'name'],
  ['Brown', 'Brown (apellido)', 'name'],
  ['Chile', 'Chile', 'name'],
  ['Peru', 'Perú', 'name'],
  ['Mexico', 'México', 'name'],
  ['Spain', 'España', 'name'],
  ['England', 'Inglaterra', 'name'],
  ['London', 'Londres', 'name'],
  ['Santiago', 'Santiago', 'name'],
  ['Carmen', 'Carmen', 'name'],
  ['Luis', 'Luis', 'name'],
  ['Pedro', 'Pedro', 'name'],
  ['Sofía', 'Sofía', 'name'],
  ['Max', 'Max', 'name'],
];
