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

// Responder en inglés: vale una respuesta modelo (a) o cualquiera que contenga pat y algo más,
// siempre que el sí/no no contradiga el resto (Yes + negativo, No + lo mismo que la pregunta).
// q (obligatorio) dice QUÉ tipo de respuesta se espera, sin traducir la pregunta ni regalar la
// estructura: «Di tu país o ciudad, con una oración completa.». En preguntas abiertas, pat lista
// todas las estructuras que calzan, para no rechazar respuestas válidas. Los tests comprueban que
// cada respuesta modelo pasa el corrector.
{ t: 'answer', q: 'Di tu país o ciudad, con una oración completa.', en: 'Where are you from?', pat: ['I am from'], a: ["I'm from Chile."], why: '…' }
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

## Videos (`js/data/clips/`)

Tests de comprensión auditiva A1 y A2 que el canal **Test-English** publica en YouTube. Cada video es un clip: se reproduce con el reproductor incrustado (sin subtítulos), se responden sus preguntas y después se muestra el guión clicable con traducción. Un archivo por tanda (`a1-1.js`, `a2-1.js`…), reunidos en `clips/index.js`.

```js
{ id: 'v-kathys-job', yt: '74YodDumGWc', from: 1.5, to: 121.5, level: 'A1', after: 'u4l3', topic: 'trabajo',
  title: "Kathy's job", es: 'El trabajo de Kathy',
  paras: [[
    ["I work at a hospital. I'm not a doctor or a nurse.", 'Trabajo en un hospital. No soy médica ni enfermera.', 'Kathy'],   // tercer elemento: quién habla
  ]],
  questions: [{ t: 'mc', qen: "What is Katherine's job?", q: '¿En qué trabaja Katherine?', optsEn: true,
    opts: ['computer technician', 'nurse', 'receptionist'], a: 0, ev: [0, 1], why: '…' }],
  note: 'opcional: un punto de gramática (admite {inglés} y **negrita**)' }
```

- `id`: `v-` + el título en minúsculas con guiones. `yt`: id del video. `from` y `to` (segundos): desde un poco antes de que empiece a hablar hasta un poco después de la última frase, sin la presentación ni el cierre del canal.
- `level`: `A1` o `A2`, como lo marca el título del video; la lista se agrupa por nivel. `after`: lección del camino que cubre la gramática principal del video (ordena la lista y sugiere cuándo verlo).
- `questions`: las preguntas que el canal pone en la descripción del video, con sus alternativas, en inglés (`qen`, `optsEn: true`) y su traducción en `q`. Si la pregunta depende de un mapa o dibujo del video, las alternativas son las letras (`['A', 'B', 'C']`). Verdadero o falso → `opts: ['True', 'False']`; completar → el hueco es `＿` en `qen`; elegir dos → alternativas de a pares. Si el video no trae preguntas, se escriben 5 sobre el guión. La respuesta la decide el guión (el canal no la publica en YouTube); `ev` marca las oraciones que la contienen.
- El guión sale de los **subtítulos automáticos** del video (el guión oficial está en test-english.com, que bloquea las descargas automáticas): se puntúa, se corrigen los errores que el contexto deja claros y se omite lo que quede en duda. Una oración por cada idea, agrupadas en párrafos.
- A diferencia de las lecturas, el audio es real y no se exige cobertura: cada palabra debe estar en el diccionario, y las que el camino no enseña van en el `WORDS` de su tanda (mismo formato que `vocab.js`; `js/data/vocab_extra.js` las reúne). Las formas irregulares se anotan como siempre (`went=go`).
- `tools/check-clips.mjs` revisa que los videos sigan en YouTube, se puedan incrustar y tengan una sola pista de audio.

Para trabajar un video se bajan, a una carpeta que git no sigue, sus subtítulos y su descripción (y el video solo si hace falta ver un mapa o dibujo):

```sh
yt-dlp --skip-download --write-auto-subs --sub-langs en --sub-format json3 --write-info-json -o "%(id)s" -- "https://www.youtube.com/watch?v=ID"
yt-dlp -f "b[height<=360]" -o "%(id)s.%(ext)s" -- ID && ffmpeg -ss 30 -i ID.mp4 -frames:v 1 cuadro.png
```

Cada evento de los subtítulos trae `tStartMs`, `dDurationMs` y el texto. Pedir muchos videos seguidos a YouTube activa su control anti-bots por unas horas: conviene espaciar las descargas.

Si YouTube no entrega los subtítulos (error 429), se puede transcribir el audio con faster-whisper (modelo `medium`, con puntuación y buena precisión en estos audios); la altura de la voz de cada segmento ayuda a separar a un hablante de otro. Así se hizo `v-what-are-they-wearing`.
