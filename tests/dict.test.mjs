// Tokenizador, búsqueda en el diccionario y corrector de respuestas escritas (node --test).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { tokenize, lookup, plain, checkAnswer, answerDiff, tokEntries, voiceOf, containsPattern, checkFree, autoVoice, readingVoice, audioKey } from '../js/dict.js';

const words = text => tokenize(text).filter(t => !t.punct).map(t => t.surface);

test('tokenize separa palabras y puntuación y conserva los espacios', () => {
  const ts = tokenize('Hello, I am Ana.');
  assert.deepEqual(ts.map(t => t.surface), ['Hello', ',', 'I', 'am', 'Ana', '.']);
  assert.deepEqual(ts.map(t => t.pre), ['', '', ' ', ' ', ' ', '']);
  assert.ok(ts[1].punct && ts[5].punct);
});

test('las anotaciones =lema y :etiqueta no se muestran', () => {
  const [t] = tokenize('is=be:presente');
  assert.equal(t.surface, 'is');
  assert.equal(t.lemma, 'be');
  assert.equal(t.label, 'presente');
  assert.equal(plain('She is=be:presente a teacher.'), 'She is a teacher.');
});

test('el hueco ＿ es un token propio', () => {
  const ts = tokenize('I ＿ a student.');
  assert.ok(ts[1].blank);
  assert.deepEqual(words('I ＿ a student.'), ['I', '＿', 'a', 'student']);
});

test('lookup ignora mayúsculas y encuentra la entrada', () => {
  assert.equal(lookup('Student')?.id, 'student');
  assert.equal(tokenize('Hello')[0].entry?.id, 'hello');
  assert.equal(lookup('I')?.id, 'I');
  assert.equal(lookup('zzz'), null);
});

test('un plural regular apunta al singular con su etiqueta', () => {
  const [t] = tokenize('students');
  assert.equal(t.entry?.id, 'student');
  assert.equal(t.label, 'plural');
});

test('una contracción se reconoce por sus dos palabras', () => {
  const [t] = tokenize("I'm");
  assert.equal(t.entry, null);
  assert.deepEqual(tokEntries(t).map(e => e.id), ['I', 'am']);
  assert.match(t.label, /I am/);
  assert.deepEqual(tokEntries(tokenize("isn't")[0]).map(e => e.id), ['is', 'not']);
  assert.deepEqual(tokEntries(tokenize("she's")[0]).map(e => e.id), ['she', 'is']);
});

test('checkAnswer ignora mayúsculas, puntuación y espacios de más', () => {
  assert.ok(checkAnswer('i am a student', 'I am a student.'));
  assert.ok(checkAnswer('  I am  a student!! ', ['You are a teacher.', 'I am a student.']));
  assert.ok(!checkAnswer('I am student', 'I am a student.'));
});

test('checkAnswer acepta la contracción y la forma completa, salvo en modo exacto', () => {
  assert.ok(checkAnswer("I'm a student", 'I am a student.'));
  assert.ok(checkAnswer('She is not happy', "She isn't happy."));
  assert.ok(checkAnswer('she’s tired', "She's tired."));
  assert.ok(!checkAnswer('I am a student', "I'm a student.", { exact: true }));
  assert.ok(checkAnswer("i'm a student", "I'm a student.", { exact: true }));
});

test('answerDiff marca la palabra que falló y explica qué pasó', () => {
  const d = answerDiff('I am student', 'I am a student.');
  assert.deepEqual(d.segs, [['I', false], ['am', false], ['＿', true], ['student', false]]);
  assert.deepEqual(d.tips, ['Te faltó «a».']);
  const s = answerDiff('He are a teacher', 'He is a teacher.');
  assert.deepEqual(s.tips, ['«are» debería ser «is».']);
  assert.deepEqual(answerDiff('I am a a student', 'I am a student.').tips, ['Sobra «a».']);
  assert.deepEqual(answerDiff('I am a techer', 'I am a teacher.').tips, ['Revisa la ortografía: «techer» debería ser «teacher».']);
});

test('answerDiff no opina cuando la respuesta está lejos o es correcta', () => {
  assert.equal(answerDiff('I am a student', 'I am a student.'), null);
  assert.equal(answerDiff('dog cat house tree', 'I am a student.'), null);
});

test('voiceOf da voz masculina a los personajes masculinos', () => {
  assert.equal(voiceOf('Tom'), 'm');
  assert.equal(voiceOf('Ana'), 'f');
});

test('containsPattern pide la estructura y algo propio además', () => {
  assert.ok(containsPattern("I'm from Peru.", 'I am from'));
  assert.ok(containsPattern('Yes I am a doctor', ['No, I am not', 'Yes, I am']));
  assert.ok(!containsPattern('I am from', 'I am from'));
  assert.ok(!containsPattern('She is from Chile', 'I am from'));
});

test('checkFree: el sí o el no debe calzar con el resto', () => {
  const rain = ['it will', "it won't"], q = 'Will it rain tomorrow?';
  assert.ok(checkFree('Yes, it will.', rain, q).ok && checkFree("No, it won't.", rain, q).ok);
  assert.ok(!checkFree("Yes, it won't.", rain, q).ok && !checkFree('No, it will.', rain, q).ok);
  assert.ok(checkFree("No, it's in July.", ['it is in'], 'Is your birthday in May?').ok);
  assert.ok(!checkFree("No, it's in May.", ['it is in'], 'Is your birthday in May?').ok);
  assert.ok(checkFree('I like playing basketball.', ['I like'], 'What do you like doing on the weekend?').ok);
  assert.ok(checkFree("Yes, I don't like it.", ['I like', "I don't like"], "I don't like soccer. And you?").ok);   // pregunta negativa: no se revisa
});

test('el hueco pegado a la puntuación sigue siendo hueco', () => {
  const ts = tokenize('Yes, I ＿.');
  assert.deepEqual(ts.map(t => [t.surface, !!t.blank, !!t.punct]), [['Yes', false, false], [',', false, true], ['I', false, false], ['＿', true, false], ['.', false, true]]);
});

test('la puntuación de apertura y la suelta quedan como tokens propios', () => {
  assert.deepEqual(tokenize('(Hello) — I am Ana.').map(t => [t.surface, !!t.punct]),
    [['(', true], ['Hello', false], [')', true], ['—', true], ['I', false], ['am', false], ['Ana', false], ['.', true]]);
});

test("'s después de un nombre es posesivo", () => {
  const [t] = tokenize("Ana's");
  assert.equal(t.entry?.id, 'Ana');
  assert.equal(t.label, 'posesivo');
});

test('answerDiff compara las contracciones expandidas', () => {
  const d = answerDiff("I'm student", 'I am a student.');
  assert.deepEqual(d.segs, [['i', false], ['am', false], ['＿', true], ['student', false]]);
});

test('answerDiff compara con el modelo más parecido e ignora los de largo muy distinto', () => {
  const models = ['Hello, I am Ana. I am a student. You are a teacher.', 'You are a doctor.', 'I am a teacher.'];
  assert.deepEqual(answerDiff('I am a techer', models).tips, ['Revisa la ortografía: «techer» debería ser «teacher».']);
});

test("can't y won't se expanden a can not y will not", () => {
  assert.ok(checkAnswer('You cannot', "You can't"));
  assert.ok(checkAnswer('I will not', "I won't"));
});

test('una palabra desconocida queda sin entrada aunque parezca una forma', () => {
  assert.equal(tokenize('zeppelins')[0].entry, null);
  assert.equal(tokenize('shes')[0].entry, null);
  const [t] = tokenize("zed'll");
  assert.equal(t.label, 'contracción de zed will');
  assert.deepEqual(tokEntries(t).map(e => e.id), ['will']);
});

test('las oraciones alternan voces de forma estable; las palabras sueltas usan la principal', () => {
  assert.equal(autoVoice('student'), 'f');
  assert.equal(autoVoice('I am Ana.'), autoVoice('I am Ana.'));
  assert.deepEqual(['r01', 'r02'].map(readingVoice), ['m', 'f']);
  assert.deepEqual(['I am Ana.', 'I am Sam.'].map(autoVoice), ['m', 'f']);
});

test('ortografía solo si la palabra es larga y casi igual', () => {
  assert.deepEqual(answerDiff('I am a techr', 'I am a teacher.').tips, ['Revisa la ortografía: «techr» debería ser «teacher».']);
  assert.deepEqual(answerDiff('I am bisy', 'I am busy.').tips, ['Revisa la ortografía: «bisy» debería ser «busy».']);
  assert.deepEqual(answerDiff('He is a doctor', 'He is a teacher.').tips, ['«doctor» debería ser «teacher».']);
});

test('answerDiff: la palabra que falta al principio, el empate y los límites de distancia', () => {
  assert.deepEqual(answerDiff('am a student', 'I am a student.').segs, [['＿', true], ['am', false], ['a', false], ['student', false]]);
  assert.deepEqual(answerDiff('I am a zeppelin', ['I am a teacher.', 'I am a doctor.']).tips, ['«zeppelin» debería ser «teacher».']);
  assert.deepEqual(answerDiff('I is', 'I am').tips, ['«is» debería ser «am».']);
  assert.equal(answerDiff('You is a teacher', 'I am a teacher.'), null);
  assert.equal(answerDiff('Hello you are Ana or Tom', 'Hello, I am Ana and Tom.'), null);
  assert.equal(answerDiff('Hello I am Ana I am', 'Hello, I am Ana and I am a student.').tips.length, 3);
});

test('los números y las horas son tokens conocidos sin entrada', () => {
  for (const n of ['7', '7:30', '$5', '1,500', '20%']) {
    const [t] = tokenize(n);
    assert.ok(t.num, n);
  }
  assert.ok(!tokenize('a7')[0].num);
});

test('comparativo y superlativo regulares de un adjetivo conocido', () => {
  const [a, b, c] = tokenize('happier saddest busiest');
  assert.equal(a.entry?.id, 'happy'); assert.equal(a.label, 'comparativo');
  assert.equal(b.entry?.id, 'sad'); assert.equal(b.label, 'superlativo');
  assert.equal(c.entry?.id, 'busy');
  assert.equal(tokenize('finer')[0].entry?.id, 'fine');
});

test('audioKey es estable y distingue la voz', () => {
  assert.equal(audioKey('Hello!', 'f'), audioKey('Hello!', 'f'));
  assert.notEqual(audioKey('Hello!', 'f'), audioKey('Hello!', 'm'));
  assert.match(audioKey('Hello!'), /^[0-9a-z]+$/);
});

test('un número compuesto con guion se lee por sus partes', () => {
  const [t] = tokenize('twenty-one');
  assert.deepEqual(tokEntries(t).map(e => e.id), ['twenty', 'one']);
  assert.equal(tokenize('twenty-zzz')[0].entry, null);
  assert.equal(tokEntries(tokenize('twenty-zzz')[0]).length, 1);
});

test('los personajes masculinos nuevos hablan con la voz de hombre', () => {
  for (const who of ['Jack', 'Ben', 'Mateo', 'Daniel']) assert.equal(voiceOf(who), 'm', who);
  assert.equal(voiceOf('Mia'), 'f');
});

test('-es solo tras s, x, z, ch, sh u o: hates es hate, no hat', () => {
  assert.equal(tokenize('hates')[0].entry.id, 'hate');
  assert.equal(tokenize('watches')[0].entry.id, 'watch');
  assert.equal(tokenize('goes')[0].entry.id, 'go');
});
