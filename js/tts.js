// Pronunciación con la síntesis de voz del navegador (Web Speech API), en inglés.
// shortcut: depende de las voces instaladas; si suenan mal, pregenerar audios (Piper o Kokoro) como en Michi.

let voices = { f: null, m: null };
function pickVoices() {
  const vs = speechSynthesis.getVoices().filter(v => /^en[-_]/i.test(v.lang));
  const us = vs.filter(v => /^en[-_]US/i.test(v.lang));
  const pool = us.length ? us : vs;
  const female = /female|samantha|zira|aria|jenny|ava|allison|susan|google us english/i, male = /\bmale|david|guy|daniel|alex|fred|mark|tom/i;
  voices.f = pool.find(v => female.test(v.name)) || pool[0] || null;
  voices.m = pool.find(v => male.test(v.name) && !/female/i.test(v.name)) || vs.find(v => male.test(v.name) && !/female/i.test(v.name)) || voices.f;
}
if ('speechSynthesis' in window) {
  pickVoices();
  speechSynthesis.onvoiceschanged = pickVoices;
}

export const ttsAvailable = () => 'speechSynthesis' in window;
export const hasEnglishVoice = () => !!voices.f;

// rate: 0.9 = velocidad normal
export function speak(text, rate = 0.9, v = 'f') {
  if (!text || !('speechSynthesis' in window)) return Promise.resolve();
  stopSpeaking();
  return new Promise(res => {
    const u = new SpeechSynthesisUtterance(text);
    u.lang = 'en-US'; u.rate = rate;
    const voice = voices[v] || voices.f;
    if (voice) u.voice = voice;
    u.onend = u.onerror = res;
    speechSynthesis.speak(u);
  });
}
export function stopSpeaking() {
  if ('speechSynthesis' in window) speechSynthesis.cancel();
}
