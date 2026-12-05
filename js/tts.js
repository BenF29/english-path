// Pronunciación: audios pregenerados con Kokoro (audio/*.mp3, ver tools/gen-audio.mjs).
// Si un texto no tiene audio, se usa la síntesis de voz del navegador (Web Speech API).

import { audioKey, autoVoice } from './dict.js';

let manifest = new Set();
const ready = fetch('audio/index.json').then(r => r.ok ? r.json() : []).then(a => { manifest = new Set(a); }).catch(() => {});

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

export const ttsAvailable = () => manifest.size > 0 || 'speechSynthesis' in window;
export const hasEnglishVoice = () => manifest.size > 0 || !!voices.f;

let current = null;
// rate: 0.9 = velocidad normal. v: 'f' (Heart, la principal) o 'm' (Fenrir); sin v, las oraciones se reparten entre las dos
export async function speak(text, rate = 0.9, v) {
  if (!text) return;
  stopSpeaking();
  await ready;
  v = v || autoVoice(text);
  const key = [v, 'f', 'm'].map(x => audioKey(text, x)).find(k => manifest.has(k));
  if (key) {
    const a = new Audio(`audio/${key}.mp3`);
    a.playbackRate = Math.min(2, Math.max(0.5, rate / 0.9));
    a.preservesPitch = true;
    current = a;
    return new Promise(res => { a.onended = a.onerror = a.onpause = res; a.play().catch(res); });
  }
  if (manifest.size) console.debug('[audio] sin archivo:', v, text);
  if (!('speechSynthesis' in window)) return;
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
  if (current) { current.pause(); current = null; }
  if ('speechSynthesis' in window) speechSynthesis.cancel();
}
