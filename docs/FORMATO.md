# Formato del contenido

Todo el contenido vive en `js/data/`. Después de editar, ejecuta:

```sh
node tools/validate.mjs -w
node --test tests/
```

## Texto en inglés

El texto se escribe normal. Al mostrarse, cada palabra es clicable y abre su significado.

```
Hello, I am Ana.
She went=go:pasado to London.
```

Una palabra puede llevar anotaciones, que no se muestran: `palabra[=lema][:etiqueta]`.

| Parte | Uso | Ejemplo |
|---|---|---|
| `=lema` | id de la entrada, si la palabra no la encuentra sola (formas irregulares) | `went=go` |
| `:etiqueta` | explicación de la forma; los `_` se muestran como espacios | `went=go:pasado_de_go` |

- La app encuentra sola: la palabra tal cual (sin importar mayúsculas), los plurales y la 3.ª persona regulares (`students`, `books`), el posesivo (`Ana's`) y las contracciones (`I'm`, `isn't`, `she's`, `can't`), que muestran sus dos palabras.
- `＿` es el hueco de los ejercicios `fill`.
- Los nombres propios (`Ana`, `Tom`, `Chile`…) están en el diccionario como `name` y siempre cuentan como conocidos.

**Regla de oro (i+1):** en una lección solo pueden aparecer palabras de su `words` o de lecciones anteriores (`words` o `later`); las `later` de la propia lección **no**. Las contracciones no pueden aparecer antes de `CONTRACTIONS_FROM` (`curriculum.js`). El validador lo comprueba en todos los textos en inglés: oraciones, opciones en inglés, respuestas modelo, diálogos y el inglés entre `{llaves}` de las explicaciones.

## Vocabulario (`js/data/vocab.js`)

Cada entrada: `[palabra, significado, categoría, nota?, id?]`. Categorías: `n`, `pron`, `v`, `adj`, `adv`, `prep`, `det`, `conj`, `q` (interrogativo), `exp` (expresión), `name`. El id (por defecto, la palabra) es la clave del progreso guardado: no lo cambies.

## Lecciones (`js/data/lessons/uN.js`)

```js
export default {
  u1l2: [ paso, paso, ... ],
};
```

Lo que introduce cada lección está en `curriculum.js`:
- `words`: el núcleo (4–9 palabras, incluidas las gramaticales): lo que la lección enseña y usa.
- `later`: palabras que **no** se ven en la lección; al terminarla entran al repaso. Se pueden usar desde la lección siguiente.
- `grammar` y `goal`: se muestran en la vista previa.

### Estructura de una lección

La lección enseña **gramática**, no listas de palabras. Modelo: `u1l2`. Cuatro tramos (`part`), 25–35 pasos en total:

1. **La regla**: `teach` con la regla, ejemplos (`ex`) y el contraste con el español; `words` con las palabras de contenido.
2. **Transformar**: `transform`, `fill` y `mc` con distractores gramaticales, y algún `error`. Es el corazón de la lección.
3. **Oraciones**: la regla dentro de oraciones (`build`, `fill`, `listen`, `mc`).
4. **Producir**: `dialog` seguido de 1–2 `mc` de comprensión, `write`, `answer` (responder en inglés, sin traducción) y un `dictation`.

La mitad de los `build` se piden escritos (las fichas quedan como ayuda a cambio de menos XP); al repetir una lección, todos.

### Tipos de paso

```js
// Explicación. body admite **negrita**, saltos de línea y {inglés} en línea.
{ t: 'teach', title: 'He, she, it: is', body: '…', ex: [['He is a doctor.', 'Él es médico.']], tip: 'opcional' }

// Diálogo (audio por línea; MALE en dict.js da voz masculina)
{ t: 'dialog', title: 'En la universidad', lines: [['Ana', 'Hello! I am Ana.', '¡Hola! Soy Ana.'], ['Tom', '…', '…']] }

// Tarjetas de las palabras nuevas + mini-quiz. ids opcional (por defecto: todas las words)
{ t: 'words', ids: ['friend', 'cat'] }

// Opción múltiple. Las opciones van en español, salvo optsEn: true.
// en: oración en inglés que se muestra. qen: la pregunta en inglés (q queda como traducción oculta).
{ t: 'mc', q: '¿Qué significa?', en: 'I am a teacher.', opts: ['Soy profesora.', 'Eres profesora.'], a: 0, why: '…' }
{ t: 'mc', qen: 'Is Tom a doctor?', q: '¿Tom es médico?', optsEn: true, opts: ["No, he isn't.", "No, he aren't."], a: 0 }

// Completar el hueco ＿ (las opciones van en inglés)
{ t: 'fill', en: 'She ＿ a doctor.', es: 'Ella es médica.', opts: ['is', 'are', 'am'], a: 0, why: '…' }

// Armar la oración con fichas (alt: otras respuestas válidas; extra: fichas de más)
{ t: 'build', es: 'Somos amigos.', en: 'We are friends.', extra: ['is', 'a'] }

// Escribir la oración en inglés
{ t: 'write', es: 'Ella es de Chile.', en: 'She is from Chile.', alt: [] }

// Dictado: escuchar y escribir
{ t: 'dictation', en: 'He is a doctor.', es: 'Él es médico.' }

// Escuchar y elegir el significado (opciones en español, salvo optsEn)
{ t: 'listen', en: 'They are from Spain.', opts: ['Son de España.', 'Él es de España.'], a: 0 }

// Unir pares [inglés, español]
{ t: 'match', pairs: [['cat', 'gato'], ['dog', 'perro']] }

// Tramo: divide la lección en partes de ~5 min (punto para salir y retomar)
{ t: 'part', title: 'Transformar' }

// Transformar una oración. exact: true no acepta la forma sin contraer (para enseñar contracciones)
{ t: 'transform', q: 'Escríbela con contracción', en: 'I am happy.', a: "I'm happy.", exact: true, why: '…' }

// Encontrar el error: bad = la palabra que está mal (tal como aparece en en); fix = la oración corregida
{ t: 'error', en: 'She are a doctor.', bad: 'are', fix: 'She is a doctor.', es: 'Ella es médica.', why: '…' }

// Responder en inglés: vale una respuesta modelo (a) o cualquiera que contenga pat y algo más
{ t: 'answer', en: 'Where are you from?', pat: ['I am from'], a: ["I'm from Chile."], why: '…' }
```

El corrector de las respuestas escritas ignora mayúsculas, puntuación y espacios, y acepta la contracción y la forma completa (`I'm` = `I am`, `isn't` = `is not`), salvo en un `transform` con `exact`.

Reglas para que las preguntas midan gramática y no se resuelvan descartando:
- Las alternativas de un `fill` o `mc` de gramática son **la misma palabra en formas distintas** (is／are／am), no palabras de significado distinto.
- Antes de pedir una forma, la lección tiene que haber explicado **cómo se forma**.
- Un `error` tiene un solo error claro, que se puede tocar (no sirve para una palabra que falta).

`why` (opcional pero recomendado) se muestra después de responder: explica *por qué*. `a` es el índice (desde 0) de la opción correcta; la app baraja las opciones.

`q: '@clave'` usa una plantilla de `js/data/uitext.js` (p. ej. `@q.fill`), que pasa sola a inglés cuando el alumno aprende sus palabras.

## Lecturas (`js/data/readings.js`)

```js
{
  id: 'r01', level: 1, title: 'Ana and Tom', es: 'Ana y Tom', after: 'u1l4', topic: 'presentación',
  paras: [[['Hello! I am Ana.', '¡Hola! Soy Ana.'], ['I am from Chile.', 'Soy de Chile.']], [ /* otro párrafo */ ]],
  questions: [
    { t: 'mc', q: '¿De dónde es Ana?', opts: ['De Chile', 'De Inglaterra'], a: 0, why: '…', ev: 1 },
    { t: 'tf', q: 'Tom es estudiante.', a: false, why: '…', ev: 5 },
    { t: 'text', q: '¿Cómo se dice «muy cansados»?', accept: ['very tired'], why: '…', ev: 7 },
  ],
}
```

- `after`: lección tras la cual la lectura debería ser comprensible (el validador avisa si menos del 90 % de sus palabras se conocen ahí, contando las `later` de esa lección).
- `ev`: índice global (desde 0, contando todas las oraciones) de la oración con la respuesta; se resalta en el feedback.
- `qen` y `optsEn` funcionan como en las lecciones. Los enunciados `tf` van en afirmativo.
- `level` y su nombre están en `LEVELS` (`js/reader.js`).
