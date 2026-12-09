// Videos: tests de comprensión auditiva (A1 y A2) publicados en YouTube. Se escucha, se responde y recién después se ve el guión.

import CLIPS from './data/clips/index.js';
import { LESSONS, LESSON_INDEX } from './data/curriculum.js';
import * as S from './state.js';
import { coverage, qHTML } from './reader.js';
import { esc, $, $$, en, rich, sfx, confetti, icon } from './ui.js';
import { t } from './uitext.js';

let api;   // la API de YouTube se carga una sola vez, al abrir el primer video
const ytApi = () => api ||= new Promise((res, rej) => {
  window.onYouTubeIframeAPIReady = () => res(window.YT);
  const s = document.createElement('script');
  s.src = 'https://www.youtube.com/iframe_api';
  s.onerror = () => { api = null; rej(); };
  document.head.append(s);
});

const LEVELS = ['A1', 'A2'];
// por nivel y, dentro de cada nivel, en el orden del camino
const sorted = () => LEVELS.flatMap(lv => CLIPS.filter(c => c.level === lv).sort((a, b) => LESSON_INDEX[a.after] - LESSON_INDEX[b.after]));

export function renderClipList(root) {
  const list = sorted();
  root.innerHTML = `<section class="page">
    <h1>${t('nav.videos')}</h1>
    <p class="lead">Tests de comprensión auditiva publicados en YouTube por Test-English. Escucha el video, responde y recién después mira el guión. El porcentaje indica cuántas palabras ya conoces.</p>
    ${LEVELS.map(lv => `<h2 class="lvl">Nivel ${lv}</h2>
    <div class="rgrid">${list.filter(c => c.level === lv).map(card).join('')}</div>`).join('')}
  </section>`;
}

function card(c) {
  const cov = coverage(c), done = S.me()?.readings[c.id];
  return `<a class="rcard ${cov.pct >= 90 ? 'easy' : cov.pct >= 75 ? 'mid' : 'hard'}" href="#/video/${c.id}">
    <div class="rc-top"><span class="rc-topic">${esc(c.topic)}</span>${done ? `<span class="tag ok">${icon('check')}${done.best}/${done.total}</span>` : ''}</div>
    <div class="rc-title">${en(c.title, { plain: true })}</div>
    <div class="rc-es">${esc(c.es)}</div>
    <div class="meter" title="Palabras que conoces"><i style="width:${cov.pct}%"></i></div>
    <div class="rc-foot"><span>${t('r.cardKnown', { p: cov.pct })}</span><span>${Math.round(c.to - c.from)} s · ${c.questions.length} preguntas</span></div>
    ${cov.pct < 90 && !S.lessonDone(c.after) ? `<div class="rc-after">${t('r.after', { l: esc(LESSONS[LESSON_INDEX[c.after]].title) })}</div>` : ''}
  </a>`;
}

export function renderClip(root, id) {
  const c = CLIPS.find(x => x.id === id);
  if (!c) { root.innerHTML = '<section class="page"><p>Video no encontrado.</p><a href="#/videos">← Volver</a></section>'; return; }
  const cov = coverage(c);
  let g = 0;
  root.innerHTML = `<section class="page reader">
    <a class="back" href="#/videos">← ${t('nav.videos')}</a>
    <div class="r-head"><span class="tag">${c.level}</span> <span class="muted">${esc(c.topic)}</span><h1>${en(c.title)}</h1><div class="muted">${esc(c.es)}</div></div>
    <div class="clip-video"><div id="yt"></div></div>
    <div class="r-tools"><button class="btn primary" id="clipPlay" disabled>${icon('play')}Reproducir</button></div>
    <div class="cov"><div class="meter"><i style="width:${cov.pct}%"></i></div><span>${t('r.known', { p: `<b>${cov.pct}%</b>` })}</span></div>
    <section class="questions">
      <h2>${t('r.questions')}</h2>
      <p class="muted small">Lee las preguntas, escucha el video (las veces que quieras) y responde. El guión aparece al terminar.</p>
      ${c.questions.map(qHTML).join('')}
      <div class="qscore hidden"></div>
    </section>
    <article class="text marknew showtr veiled">
      <div class="veil"><p>El guión está oculto para practicar la escucha.</p><button class="btn sm" id="reveal">Mostrar guión</button></div>
      ${c.paras.map(p => `<p>${p.map(([s, es, who]) => `<span class="sent" data-g="${g++}"><span class="sj">${who ? `<span class="who">${esc(who)}:</span> ` : ''}${en(s, { mark: 'known' })}</span><span class="str">${rich(es)}</span></span>`).join(' ')}</p>`).join('')}
      ${c.note ? `<p class="clip-note">${rich(c.note)}</p>` : ''}
    </article>
    <p class="muted small"><a href="https://www.youtube.com/watch?v=${c.yt}&t=${Math.floor(c.from)}s" target="_blank" rel="noopener">Ver el video en YouTube ↗</a></p>
  </section>`;

  // ── Video: solo suena el tramo from–to ──
  const btn = $('#clipPlay', root);
  const fail = msg => { $('.clip-video', root).innerHTML = `<p class="callout muted">${msg}</p>`; btn.remove(); };
  let player, tick;
  ytApi().then(YT => {
    if (!$('#yt', root)?.isConnected) return;   // ya se salió de la página
    player = new YT.Player($('#yt', root), {
      videoId: c.yt,
      playerVars: { start: Math.floor(c.from), controls: 0, disablekb: 1, rel: 0, playsinline: 1, iv_load_policy: 3 },
      events: {
        onReady: () => { btn.disabled = false; },
        onError: () => fail('Este video ya no está disponible en YouTube.'),
        // sin subtítulos: regalarían la respuesta. YouTube avisa aquí cuando carga su módulo de subtítulos;
        // una pista vacía los apaga (unloadModule no tiene efecto)
        onApiChange: () => { if (player.getOptions().includes('captions')) player.setOption('captions', 'track', {}); },
        // el corte se hace aquí porque los parámetros start/end de YouTube solo aceptan segundos enteros
        onStateChange: ev => {
          clearInterval(tick);
          if (ev.data === YT.PlayerState.PLAYING) tick = setInterval(() => {
            if (!player.getIframe().isConnected) return clearInterval(tick);
            if (player.getCurrentTime() >= c.to) player.pauseVideo();
          }, 100);
        },
      },
    });
  }, () => fail('No se pudo cargar YouTube. Revisa tu conexión.'));
  btn.onclick = () => { player.seekTo(c.from, true); player.playVideo(); btn.innerHTML = `${icon('repeat')}Repetir`; };

  // ── Guión y preguntas ──
  const text = $('.text', root);
  let revealed = false;
  const reveal = () => { text.classList.remove('veiled'); $('.veil', text)?.remove(); };
  $('#reveal', root).onclick = () => { revealed = true; reveal(); };

  const results = new Array(c.questions.length).fill(null);
  $$('.rq', root).forEach((box, i) => {
    const q = c.questions[i], check = $('.check', box);
    let sel = null;
    $$('.ro', box).forEach(o => o.onclick = () => { $$('.ro', box).forEach(x => x.classList.remove('sel')); o.classList.add('sel'); sel = +o.dataset.v; check.disabled = false; });
    check.onclick = () => {
      const ok = results[i] = sel === q.a;
      sfx(ok ? 'ok' : 'bad');
      box.classList.add(ok ? 'good' : 'bad');
      $$('.ro', box).forEach(o => { o.disabled = true; if (+o.dataset.v === q.a) o.classList.add('right'); else if (o.classList.contains('sel')) o.classList.add('wrong'); });
      check.remove();
      $('.rfb', box).innerHTML = `<b>${icon(ok ? 'check' : 'x')}${ok ? 'Correcto.' : 'No es correcto.'}</b> ${rich(q.why || '')}`;
      [].concat(q.ev ?? []).forEach(n => $(`.sent[data-g="${n}"]`, text)?.classList.add('ev'));
      if (results.every(x => x !== null)) finish();
    };
  });

  function finish() {
    const score = results.filter(Boolean).length;
    // el progreso se guarda junto al de las lecturas (los ids de video empiezan con «v»)
    S.saveReading(c.id, score, results.length, !revealed);
    S.addXP(score * 10 + 10);
    reveal();
    if (score === results.length) confetti();
    sfx('done');
    const list = sorted(), next = list[list.indexOf(c) + 1];
    const box = $('.qscore', root);
    box.classList.remove('hidden');
    box.innerHTML = `<div class="done-ic">${score}<span>/${results.length}</span></div>
      <h3>${t('r.good')}, +${score * 10 + 10} XP</h3>
      <p>Ahora lee el guión (las partes clave están resaltadas) y vuelve a escuchar.</p>
      <div class="row center"><button class="btn ghost" id="retry">${t('prev.again')}</button>${next ? `<a class="btn primary" href="#/video/${next.id}">Siguiente video →</a>` : ''}</div>`;
    $('#retry', box).onclick = () => { renderClip(root, id); scrollTo(0, 0); };
  }
}
