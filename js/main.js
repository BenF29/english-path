// Enrutador y vistas principales.

import { UNITS, LESSONS, LESSON_INDEX } from './data/curriculum.js';
import { ENTRIES, lookup } from './dict.js';
import * as S from './state.js';
import { play, savedRun, grammarSteps } from './lesson.js';
import READINGS from './data/readings.js';
import { renderList, renderReading } from './reader.js';
import { ttsAvailable, hasEnglishVoice } from './tts.js';
import { esc, $, $$, en, rich, toast, closePop, icon, WORD_LESSON } from './ui.js';
import { t } from './uitext.js';

const app = $('#app');
const AVATARS = ['🦊', '🐱', '🐼', '🐸', '🐧', '🦉', '🐙', '🌻', '🚀', '🎸', '⚽', '🐳'];

function shell(active, inner) {
  const p = S.me();
  const due = S.dueWords().length;
  const goal = S.settings().goal, today = S.xpToday();
  const pct = Math.min(100, Math.round(100 * today / goal));
  const nav = [['camino', 'route'], ['lecturas', 'book'], ['repaso', 'review'], ['palabras', 'cards']];
  return `<header class="top">
      <a class="logo" href="#/camino">Path</a>
      <nav class="nav">${nav.map(([k, ic]) => `<a href="#/${k}" class="${active === k ? 'on' : ''}"><span class="nic">${icon(ic)}</span><span class="nt">${t('nav.' + k)}</span>${k === 'repaso' && due ? `<span class="badge">${due}</span>` : ''}</a>`).join('')}</nav>
      <div class="stats-top">
        <span class="st-streak" title="Racha de días">${icon('flame')}${S.streak()}</span>
        <span class="ring" style="--p:${pct}" title="Meta diaria: ${today}/${goal} XP"><span>${pct >= 100 ? icon('check') : today}</span></span>
        <a class="me" href="#/perfil" title="Perfil">${esc(p.avatar)}</a>
      </div>
    </header>
    <div id="view">${inner}</div>`;
}

// ───── Perfiles ─────
function viewProfiles() {
  const ps = S.profiles();
  app.innerHTML = `<section class="welcome">
    <div class="w-hero"><h1>Path</h1><p>Aprende inglés paso a paso: entiende la gramática, practícala y úsala.</p></div>
    ${ps.length ? `<h2>¿Quién está aprendiendo?</h2><div class="plist">${ps.map(p => `<button class="pcard" data-id="${p.id}"><span class="pav">${esc(p.avatar)}</span><b>${esc(p.name)}</b><small>${p.xp} XP, ${Object.values(p.lessons).filter(l => l.done).length} lecciones</small></button>`).join('')}</div>` : ''}
    <form class="newp card">
      <h2>${ps.length ? 'Nuevo perfil' : 'Crea tu perfil'}</h2>
      <input name="name" placeholder="Tu nombre" maxlength="24" required autocomplete="nickname">
      <div class="avs">${AVATARS.map((a, i) => `<label><input type="radio" name="av" value="${a}" ${i ? '' : 'checked'}><span>${a}</span></label>`).join('')}</div>
      <button class="btn primary wide">Empezar</button>
      <details class="imp"><summary>¿Tienes un código de progreso? Impórtalo</summary><textarea placeholder="Pega aquí tu código"></textarea><button type="button" class="btn sm" id="impBtn">Importar</button></details>
    </form>
    <p class="muted small center">El progreso se guarda en este navegador. Puedes exportarlo desde tu perfil para usarlo en otro dispositivo.</p>
  </section>`;
  $$('.pcard', app).forEach(b => b.onclick = () => { S.selectProfile(b.dataset.id); go('#/camino'); });
  $('.newp', app).onsubmit = ev => {
    ev.preventDefault();
    const f = new FormData(ev.target);
    S.createProfile(f.get('name'), f.get('av'));
    go('#/camino');
  };
  $('#impBtn', app).onclick = () => {
    try { S.importProfile($('.imp textarea', app).value); toast('Perfil importado'); go('#/camino'); }
    catch (e) { toast(e.message); }
  };
}

// ───── Camino ─────
function viewPath() {
  const nx = S.nextLesson();
  const dueIds = S.dueWords(), due = dueIds.length, nNew = dueIds.filter(id => S.me().words[id]?.fresh).length;
  const doneN = LESSONS.filter(l => S.lessonDone(l.id)).length;
  let html = `<section class="page path">
    <div class="hero card">
      ${nx ? `<div><h2>${esc(nx.title)}</h2><p class="hero-meta">${t('path.next')}: ${LESSON_INDEX[nx.id] + 1} de ${LESSONS.length}</p><p class="muted">${esc(nx.goal || '')}</p></div>
        <a class="btn primary big" href="#/leccion/${nx.id}">${t(doneN ? 'path.go' : 'path.start')}</a>`
      : `<div><h2>Completaste el camino</h2><p class="muted">Sigue con las lecturas y el repaso diario.</p></div><a class="btn primary big" href="#/lecturas">Ir a lecturas</a>`}
    </div>
    ${due ? `<a class="callout link" href="#/repaso">Tienes <b>${due}</b> palabra${due > 1 ? 's' : ''} para repasar hoy${nNew ? `, ${nNew} de ellas nuevas` : ''}.</a>` : ''}
    <div class="progress-line"><span>${doneN}/${LESSONS.length} lecciones</span><div class="meter"><i style="width:${Math.round(100 * doneN / LESSONS.length)}%"></i></div></div>`;
  for (const u of UNITS) {
    const done = u.lessons.filter(l => S.lessonDone(l.id)).length;
    const complete = done === u.lessons.length;
    html += `<div class="unit">
      <div class="uhead"><div class="uic">${UNITS.indexOf(u) + 1}</div><div class="ut"><h2>${esc(u.title)}</h2><p>${esc(u.sub)}</p></div>
        <div class="uside"><span class="uprog">${done}/${u.lessons.length}</span>${complete ? `<span class="tag ok">${icon('check')} completa</span>` : `<button class="btn sm ghost skip" data-unit="${u.id}" title="Si ya sabes esto, demuéstralo y salta">${t('path.skip')}</button>`}</div></div>
      <div class="nodes">${u.lessons.map((l, i) => {
        const d = S.lessonDone(l.id), un = S.isUnlocked(l.id), cur = nx && nx.id === l.id;
        const off = [0, 1, 2, 1, 0, -1, -2, -1][i % 8];
        return `<button class="node ${d ? 'done' : ''} ${un ? '' : 'locked'} ${cur ? 'cur' : ''}" style="--o:${off}" data-l="${l.id}" aria-label="${esc(l.title)}">
          <span class="nb">${d ? icon('check') : un ? i + 1 : icon('lock')}</span><span class="nl">${esc(l.title)}</span>${cur ? `<span class="here">${t('path.here')}</span>` : ''}</button>`
          + READINGS.filter(r => r.after === l.id).map(r => {
            const rd = !!S.me()?.readings[r.id];
            return d ? `<a class="node rnode ${rd ? 'done' : ''}" style="--o:${off}" href="#/lectura/${r.id}"><span class="nb">${rd ? icon('check') : icon('book')}</span><span class="nl">${t('path.reading')}: ${esc(r.es)}</span></a>`
              : `<span class="node rnode locked" style="--o:${off}"><span class="nb">${icon('book')}</span><span class="nl">${t('path.reading')}: ${esc(r.es)}</span></span>`;
          }).join('');
      }).join('')}</div></div>`;
  }
  html += `<p class="center muted small"><a href="#/metodo">¿Cómo funciona este método?</a></p></section>`;
  app.innerHTML = shell('camino', html);
  $$('.node', app).forEach(b => b.onclick = () => preview(LESSONS[LESSON_INDEX[b.dataset.l]]));
  $$('.skip', app).forEach(b => b.onclick = () => skipDialog(UNITS.find(u => u.id === b.dataset.unit)));
  const cur = $('.node.cur', app); if (cur && doneN) cur.scrollIntoView({ block: 'center' });
}

function modal(html) {
  closePop();
  const m = document.createElement('div');
  m.className = 'modal';
  m.innerHTML = `<div class="sheet card" role="dialog" aria-modal="true"><button class="icon mclose" aria-label="Cerrar">${icon('x')}</button>${html}</div>`;
  document.body.appendChild(m);
  const close = () => m.remove();
  m.onclick = ev => { if (ev.target === m || ev.target.closest('.mclose')) close(); };
  document.addEventListener('keydown', function k(ev) { if (ev.key === 'Escape') { close(); document.removeEventListener('keydown', k); } });
  return { el: m, close };
}

function preview(l) {
  const un = S.isUnlocked(l.id), d = S.lessonDone(l.id);
  const run = savedRun('lesson', l);
  const words = (l.words || []).map(lookup).filter(Boolean);
  const unit = UNITS.find(u => u.id === l.unit);
  const m = modal(`<h2>${esc(l.title)}</h2><p class="hero-meta">Lección ${unit.lessons.findIndex(x => x.id === l.id) + 1} de «${esc(unit.title)}»</p><p>${esc(l.goal || '')}</p>
    ${l.grammar?.length ? `<h4>Gramática</h4><ul class="gram">${l.grammar.map(g => `<li>${rich(g)}</li>`).join('')}</ul>` : ''}
    ${words.length ? `<h4>${t('prev.words')} (${words.length})</h4><div class="chips">${words.map(e => `<span>${en(`${e.w}=${e.id}`)} <small>${esc(e.es)}</small></span>`).join('')}</div>` : ''}
    ${l.later?.length ? `<p class="muted small">Y ${l.later.length} palabras más que entran a tu repaso al terminar.</p>` : ''}
    <div class="row">${un && run ? `<a class="btn primary wide" href="#/leccion/${l.id}">${t('prev.continue')} (${runLabel(run)})</a><a class="btn ghost wide" href="#/leccion/${l.id}/nuevo">Empezar de nuevo</a>`
      : un ? `<a class="btn primary wide" href="#/leccion/${l.id}">${t(d ? 'prev.again' : 'path.start')}</a>`
      : `<p class="muted">Completa la lección anterior, o usa «Ya lo sé» en la unidad para saltar con una prueba.</p>`}</div>`);
  $$('a', m.el).forEach(a => a.addEventListener('click', m.close));
}

const runLabel = r => r.parts.length > 1 ? `tramo ${(r.items[r.order[Math.min(r.st.i, r.order.length - 1)]]?.part ?? 0) + 1} de ${r.parts.length}` : `paso ${r.st.i + 1} de ${r.order.length}`;

function skipDialog(u) {
  const ui = UNITS.indexOf(u);
  const m = modal(`<h2>Saltar «${esc(u.title)}»</h2>
    <p>Responde una prueba corta con preguntas de todas sus lecciones. Si tienes <b>3 errores o menos</b>, marcamos como completada esta unidad${ui ? ' <b>y todas las anteriores</b>' : ''}, y sus palabras entran a tu repaso.</p>
    <a class="btn primary wide" href="#/prueba/${u.id}">Hacer la prueba</a>`);
  $('a', m.el).addEventListener('click', m.close);
}

// ───── Reproductor (pantalla completa) ─────
function viewPlayer(opts) {
  app.innerHTML = '<div id="player"></div>';
  play($('#player'), { ...opts, onExit: () => go(opts.mode !== 'lesson' && opts.mode !== 'test' ? '#/repaso' : '#/camino') });
}

// ───── Repaso ─────
function viewReview() {
  const p = S.me();
  const all = Object.entries(p.words).filter(([id]) => ENTRIES[id]);
  const due = S.dueWords();
  const boxes = [0, 0, 0, 0];
  for (const [, w] of all) boxes[w.box <= 1 ? 0 : w.box <= 3 ? 1 : w.box <= 5 ? 2 : 3]++;
  const nextDue = all.filter(([, w]) => w.due > Date.now()).sort((a, b) => a[1].due - b[1].due)[0];
  const when = nextDue ? relTime(nextDue[1].due) : '';
  const nGram = grammarSteps().length;
  app.innerHTML = shell('repaso', `<section class="page">
    <h1>Repaso</h1>
    <h2>Vocabulario</h2>
    <p class="lead">Repetición espaciada: cada palabra vuelve justo cuando estás por olvidarla. Si la recuerdas, el intervalo crece (1, 3, 7, 16, 35… días); si no, vuelve pronto.</p>
    <div class="card review-hero">
      ${due.length ? `<div><div class="big-n">${due.length}</div><div>palabra${due.length > 1 ? 's' : ''} para repasar</div></div><a class="btn primary big" href="#/repasar">Repasar ${Math.min(20, due.length)}</a>`
        : all.length ? `<div><div class="big-n">${icon('check')}</div><div>Todo al día.${when ? ` Próximo repaso ${when}.` : ''}</div></div><a class="btn ghost" href="#/repasar/libre">Practicar igual</a>`
        : `<div><div>Aún no tienes palabras. Completa tu primera lección en el camino.</div></div><a class="btn primary" href="#/camino">Ir al camino</a>`}
    </div>
    ${all.length ? `<div class="boxes">
      <div><b>${boxes[0]}</b><span>Nuevas</span></div><div><b>${boxes[1]}</b><span>Aprendiendo</span></div>
      <div><b>${boxes[2]}</b><span>Firmes</span></div><div><b>${boxes[3]}</b><span>Dominadas</span></div></div>` : ''}
    ${nGram ? `<h2>Gramática</h2>
    <div class="card review-hero"><div><div class="big-n">${Math.min(12, nGram)}</div><div>ejercicios al azar de las lecciones que terminaste</div></div><a class="btn primary big" href="#/repasar/gramatica">Repasar gramática</a></div>` : ''}
  </section>`);
}
function relTime(t) {
  const m = Math.round((t - Date.now()) / 60000);
  if (m < 60) return `en ${Math.max(1, m)} min`;
  const h = Math.round(m / 60); if (h < 24) return `en ${h} h`;
  const d = Math.round(h / 24); return d === 1 ? 'mañana' : `en ${d} días`;
}

// ───── Palabras ─────
function viewWords() {
  const p = S.me();
  const list = Object.entries(p.words).filter(([id]) => ENTRIES[id]).sort((a, b) => b[1].at - a[1].at);
  app.innerHTML = shell('palabras', `<section class="page"><h1>Mis palabras</h1>
    <p class="lead">Has aprendido <b>${list.length}</b> palabras. Toca una para ver su detalle.</p>
    <input class="search" placeholder="Buscar en inglés o español…" aria-label="Buscar">
    <div class="wlist">${list.map(([id, w]) => { const e = ENTRIES[id]; return `<div class="wrow" data-q="${esc((e.w + ' ' + e.es).toLowerCase())}">
      <div class="wj">${en(`${e.w}=${e.id}`)}</div><div class="wr"></div><div class="we">${esc(e.es)}</div>
      <div class="lvl-dots" title="Nivel de memoria ${w.box}/7">${[1, 2, 3, 4, 5, 6, 7].map(i => `<i class="${i <= w.box ? 'on' : ''}"></i>`).join('')}</div>
      ${!WORD_LESSON[id] || w.src === 'lectura' ? `<button class="icon rm" data-rm="${esc(id)}" title="Quitar del repaso" aria-label="Quitar del repaso">${icon('x')}</button>` : '<span></span>'}</div>`; }).join('') || '<p class="muted">Aún no hay palabras.</p>'}</div>
  </section>`);
  const s = $('.search', app);
  s.oninput = () => { const v = s.value.toLowerCase().trim(); $$('.wrow', app).forEach(r => r.style.display = !v || r.dataset.q.includes(v) ? '' : 'none'); };
  $$('[data-rm]', app).forEach(b => b.onclick = () => { S.removeWord(b.dataset.rm); viewWords(); });
}

// ───── Perfil y ajustes ─────
function viewProfile() {
  const p = S.me(), st = S.settings();
  const lessons = Object.values(p.lessons).filter(l => l.done).length;
  const reads = Object.keys(p.readings).length;
  const days = Object.keys(p.days).sort().slice(-28);
  const opt = (k, v, t) => `<option value="${v}" ${String(st[k]) === String(v) ? 'selected' : ''}>${t}</option>`;
  app.innerHTML = shell('perfil', `<section class="page">
    <div class="prof-head"><span class="pav big">${esc(p.avatar)}</span><div><h1>${esc(p.name)}</h1><p class="muted">Aprendiendo desde ${new Date(p.created).toLocaleDateString('es-CL')}</p></div></div>
    <div class="boxes">
      <div><b>${p.xp}</b><span>XP total</span></div><div><b>${S.streak()}</b><span>días de racha</span></div>
      <div><b>${lessons}</b><span>lecciones</span></div><div><b>${Object.keys(p.words).length}</b><span>palabras</span></div>
      <div><b>${reads}</b><span>lecturas</span></div>
    </div>
    ${days.length ? `<div class="spark" title="XP por día">${days.map(d => `<i style="height:${Math.min(100, 10 + p.days[d])}%" title="${d}: ${p.days[d]} XP"></i>`).join('')}</div>` : ''}
    <h2>Ajustes</h2>
    <div class="settings card">
      <label>Sonido y voz<select data-set="sound">${opt('sound', true, 'Activado')}${opt('sound', false, 'Desactivado')}</select></label>
      <label>Velocidad de la voz<select data-set="rate">${opt('rate', 0.7, 'Lenta')}${opt('rate', 0.9, 'Normal')}${opt('rate', 1.05, 'Natural')}</select></label>
      <label>Tiempo límite al elegir en el repaso<select data-set="timer">${opt('timer', true, 'Sí (4 s)')}${opt('timer', false, 'No')}</select></label>
      <label>Meta diaria<select data-set="goal">${opt('goal', 30, '30 XP, relajada')}${opt('goal', 50, '50 XP, normal')}${opt('goal', 100, '100 XP, intensa')}</select></label>
      <label>Interfaz en inglés<select data-set="uiEn">${opt('uiEn', true, 'A medida que aprendo las palabras')}${opt('uiEn', false, 'Siempre en español')}</select></label>
      <label>Desbloquear todo el camino<select data-set="unlockAll">${opt('unlockAll', false, 'No (en orden)')}${opt('unlockAll', true, 'Sí (elegir libremente)')}</select></label>
      ${!ttsAvailable() || !hasEnglishVoice() ? `<p class="muted small warn">${icon('alert')}Tu navegador no tiene una voz en inglés; la pronunciación puede no funcionar. Prueba con Chrome o Edge.</p>` : ''}
    </div>
    <h2>Guardar y mover tu progreso</h2>
    <div class="card">
      <p class="small">Tu progreso vive en este navegador. Copia este código para respaldarlo o llevarlo a otro dispositivo (impórtalo en la pantalla de perfiles).</p>
      <textarea class="code" readonly>${S.exportProfile()}</textarea>
      <div class="row"><button class="btn sm" id="copy">Copiar código</button><button class="btn sm ghost" id="dl">Descargar archivo</button></div>
    </div>
    <div class="row wrap">
      <button class="btn ghost" id="switch">Cambiar de perfil</button>
      <button class="btn ghost" id="rename">Cambiar nombre</button>
      <a class="btn ghost" href="#/metodo">Cómo funciona el método</a>
      <button class="btn danger" id="del">Borrar este perfil</button>
    </div>
  </section>`);
  $$('[data-set]', app).forEach(s => s.onchange = () => {
    const v = s.value; S.setSetting(s.dataset.set, v === 'true' ? true : v === 'false' ? false : isNaN(+v) ? v : +v);
    toast('Guardado');
  });
  $('#copy', app).onclick = () => { navigator.clipboard?.writeText($('.code', app).value).then(() => toast('Código copiado'), () => { $('.code', app).select(); }); };
  $('#dl', app).onclick = () => {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([$('.code', app).value], { type: 'text/plain' }));
    a.download = `path-${p.name}.txt`; a.click();
  };
  $('#switch', app).onclick = () => { S.logout(); go('#/perfiles'); };
  $('#rename', app).onclick = () => { const n = prompt('Nuevo nombre', p.name); if (n) { S.renameProfile(n); viewProfile(); } };
  $('#del', app).onclick = () => { if (confirm(`¿Borrar el perfil «${p.name}» y todo su progreso? No se puede deshacer.`)) { S.deleteProfile(p.id); go('#/perfiles'); } };
}

// ───── Metodología ─────
function viewMethod() {
  app.innerHTML = shell('', `<section class="page prose">
    <h1>Cómo funciona Path</h1>
    <p class="lead">El diseño se basa en investigación sobre adquisición de segundas lenguas y psicología de la memoria.</p>
    <h3>Gramática primero, en orden</h3>
    <p>Cada lección explica una regla (cómo se forma y cuándo se usa), la practica sola y después dentro de oraciones, hasta que la usas para decir algo tuyo. Introduce pocas cosas nuevas y solo usa lo que ya viste: input "i+1" (Krashen), comprensible pero con un pequeño desafío. Las explicaciones apuntan a los errores típicos de quien habla español: omitir el sujeto, olvidar el <i>a</i> de las profesiones, decir «I have 20 years».</p>
    <h3>Recuperar, no releer</h3>
    <p>Responder preguntas fortalece la memoria mucho más que volver a leer (efecto de la práctica de recuperación; Roediger y Karpicke, 2006). Por eso cada lección es casi toda ejercicios activos, con <b>feedback inmediato que explica el porqué</b>. Las preguntas que fallas vuelven al final del tramo.</p>
    <h3>Repetición espaciada</h3>
    <p>Un meta-análisis de 48 experimentos (Kim y Webb, 2022, <i>Language Learning</i>) encontró un efecto medio-grande del espaciado en el aprendizaje de vocabulario. Las palabras nuevas se practican al aprenderlas y luego en intervalos crecientes (1, 3, 7, 16, 35… días) en la sección Repaso.</p>
    <h3>Producir, no solo reconocer</h3>
    <p>Reconocer la respuesta entre opciones es más fácil que producirla, y producir obliga a notar lo que aún no sabes (hipótesis del output, Swain, 1985). Por eso muchas oraciones hay que <b>escribirlas</b>; si te trabas, puedes pedir las fichas a cambio de menos XP. El corrector acepta la forma contraída y la completa (<i>I'm</i> o <i>I am</i>) y te marca la palabra que falló.</p>
    <h3>Entrenar el oído</h3>
    <p>En inglés la escritura no dice cómo suena una palabra, así que todo se puede escuchar. Las lecciones incluyen <b>dictados</b>, y las lecturas tienen el modo <b>Escuchar primero</b>: respondes solo escuchando, oración por oración, y recién después ves el texto.</p>
    <h3>Lectura con 95–98 % de palabras conocidas</h3>
    <p>La comprensión cómoda de un texto se asocia a conocer alrededor del 98 % de sus palabras (Hu y Nation, 2000; Schmitt, Jiang y Grabe, 2011). Cada lectura te muestra qué porcentaje ya conoces; las palabras nuevas quedan subrayadas y puedes añadirlas a tu repaso.</p>
    <h3>Siempre puedes consultar</h3>
    <p>Todas las palabras en inglés son clicables: significado, pronunciación y, si es una forma (<i>isn't</i>, <i>books</i>), de qué palabra viene.</p>
    <h3>Saltar lo que ya sabes</h3>
    <p>Si ya conoces una unidad, «Ya lo sé» te da una prueba corta: si la apruebas, avanzas directamente.</p>
    <h3>Voces</h3>
    <p>La pronunciación usa las voces en inglés de tu navegador (en Chrome y Edge suenan bastante naturales). En los diálogos, cada personaje tiene su voz.</p>
    <h3>Referencias</h3>
    <ul class="refs small">
      <li>Hu, M., & Nation, P. (2000). Unknown vocabulary density and reading comprehension. <i>Reading in a Foreign Language</i>, 13(1).</li>
      <li>Kim, S. K., & Webb, S. (2022). The effects of spaced practice on second language learning: A meta-analysis. <i>Language Learning</i>, 72(1), 269–319.</li>
      <li>Krashen, S. (1982). <i>Principles and Practice in Second Language Acquisition</i>. Pergamon.</li>
      <li>Roediger, H. L., & Karpicke, J. D. (2006). Test-enhanced learning. <i>Psychological Science</i>, 17(3).</li>
      <li>Swain, M. (1985). Communicative competence: Some roles of comprehensible input and comprehensible output in its development. En Gass & Madden (eds.), <i>Input in Second Language Acquisition</i>. Newbury House.</li>
      <li>Schmitt, N., Jiang, X., & Grabe, W. (2011). The percentage of words known in a text and reading comprehension. <i>The Modern Language Journal</i>, 95(1).</li>
    </ul>
  </section>`);
}

// ───── Enrutador ─────
export function go(h) { if (location.hash === h) route(); else location.hash = h; }
function route() {
  closePop();
  document.querySelectorAll('.modal').forEach(m => m.remove());
  const [, view, arg, opt] = (location.hash || '#/camino').split('/');
  if (!S.me() && view !== 'perfiles') return go('#/perfiles');
  document.body.dataset.view = view || 'camino';
  window.scrollTo(0, 0);
  switch (view) {
    case 'perfiles': return viewProfiles();
    case 'leccion': {
      const l = LESSONS[LESSON_INDEX[arg]];
      if (!l || !S.isUnlocked(l.id)) return go('#/camino');
      // sin «nuevo» en la URL, recargar a mitad de lección la retoma en vez de reiniciarla
      if (opt === 'nuevo') history.replaceState(null, '', '#/leccion/' + l.id);
      return viewPlayer({ mode: 'lesson', lesson: l, fresh: opt === 'nuevo' });
    }
    case 'prueba': { const u = UNITS.find(x => x.id === arg); return u ? viewPlayer({ mode: 'test', unit: u }) : go('#/camino'); }
    case 'repasar': {
      if (arg === 'gramatica') return grammarSteps().length ? viewPlayer({ mode: 'grammar' }) : go('#/repaso');
      let ids = S.dueWords(20);
      if (arg === 'libre' || !ids.length) ids = [...S.knownWords()].filter(id => ENTRIES[id]).sort(() => Math.random() - 0.5).slice(0, 15);
      return ids.length ? viewPlayer({ mode: 'review', ids }) : go('#/repaso');
    }
    case 'lecturas': app.innerHTML = shell('lecturas', '<div id="rl"></div>'); return renderList($('#rl'));
    case 'lectura': app.innerHTML = shell('lecturas', '<div id="rd"></div>'); return renderReading($('#rd'), arg);
    case 'repaso': return viewReview();
    case 'palabras': return viewWords();
    case 'perfil': return viewProfile();
    case 'metodo': return viewMethod();
    default: return viewPath();
  }
}
addEventListener('hashchange', route);
route();
