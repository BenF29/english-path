# Path · Aprende inglés

Aplicación web interactiva para aprender inglés desde el español. Usa el mismo motor que [Michi](https://github.com/BenF29/nihongo-michi) (la versión para japonés), adaptado al inglés.

## Qué incluye

- **Camino de aprendizaje**: por ahora la unidad 1, *El verbo to be*, en cuatro lecciones: I am / you are; he, she, it, we, they; contracciones y negativo; preguntas y respuestas cortas.
  - Cada lección enseña una regla y la practica en cuatro tramos: regla, transformar, oraciones y producir. Las explicaciones apuntan a los errores típicos de quien habla español (omitir el sujeto, olvidar el *a* de las profesiones, poner *not* antes del verbo).
  - Ejercicios: opción múltiple, completar, armar oraciones con fichas, escribir, transformar, encontrar el error, responder en inglés, escuchar, dictados y diálogos.
  - El corrector ignora mayúsculas y puntuación, acepta la forma contraída y la completa (*I'm* o *I am*) y marca la palabra que falló, con una pista ("Te faltó «a»", "Revisa la ortografía…").
  - Cada lección usa solo palabras ya enseñadas más las nuevas (i+1).
  - **⏩ Ya lo sé**: una prueba corta por unidad para saltar lo que ya sabes.
- **Lecturas graduadas** con preguntas de comprensión y modo **🎧 Escuchar primero**.
- **Videos**: tramos cortos (A1 a B1) de videos de YouTube con voces reales: profesores, videos animados y podcasts. Suena el video sin subtítulos, respondes sus preguntas y después ves el guión clicable con traducción y las partes clave resaltadas.
- **Diccionario clicable**: toca cualquier palabra en inglés para ver su significado; las contracciones muestran sus dos palabras.
- **Repaso espaciado** (sistema Leitner: 1, 3, 7, 16, 35… días) de vocabulario y gramática.
- **Interfaz que pasa a inglés** a medida que aprendes sus palabras.
- **Perfiles**: varios usuarios por navegador, con progreso, XP, racha y meta diaria. El progreso se guarda en `localStorage` y se puede exportar e importar con un código.

La pronunciación usa las voces en inglés del navegador (en Chrome y Edge suenan bastante naturales).

## Desarrollo

Es un sitio estático, sin dependencias ni paso de compilación (HTML, CSS y módulos de JavaScript).

```sh
python3 -m http.server 8000   # luego abre http://localhost:8000
node tools/validate.mjs -w    # valida el contenido (-w muestra también las advertencias)
node --test tests/            # pruebas del diccionario, el corrector y el validador
node tools/check-clips.mjs    # ¿siguen en YouTube los videos?
```

El formato del contenido (lecciones, vocabulario, lecturas, videos) está en [docs/FORMATO.md](docs/FORMATO.md).
