// Tokenizador, búsqueda en el diccionario y corrector de respuestas escritas (node --test).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { tokenize, lookup, plain, checkAnswer, answerDiff, tokEntries, voiceOf, containsPattern } from '../js/dict.js';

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

test('el hueco pegado a la puntuación sigue siendo hueco', () => {
  const ts = tokenize('Yes, I ＿.');
  assert.deepEqual(ts.map(t => [t.surface, !!t.blank, !!t.punct]), [['Yes', false, false], [',', false, true], ['I', false, false], ['＿', true, false], ['.', false, true]]);
});
