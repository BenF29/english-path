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
  // u1l1 (later)
  ['hello', 'hola', 'exp'],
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
  // u1l2 (later)
  ['cat', 'gato', 'n'],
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
];
