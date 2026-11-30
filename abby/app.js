(function () {
  'use strict';
  const E = window.Engine, T = window.TOPICS, KEY = 'ingles-b2'; // no renombrar: borraría el avance guardado
  const main = document.getElementById('main'), nav = document.getElementById('nav'), menu = document.getElementById('menu'), notice = document.getElementById('notice');
  const Q = {}; T.forEach(t => t.q.forEach(q => { Q[q.id] = q; }));
  const uni = u => u === 15 ? 'Extras' : 'Unidad ' + u;
  const byId = id => T.find(t => t.id === id);
  const words = T.flatMap(t => t.words.map(w => Object.assign({ topic: t }, w)));
  const TYPES = { mc: 'Opción múltiple', gap: 'Completar', wf: 'Formación de palabras', kwt: 'Transformación', fix: 'Corregir', tr: 'Traducir', match: 'Unir' };
  const LEVELS = ['', 'Reconocer', 'Completar', 'Corregir', 'Transformar', 'Producir'];
  const esc = s => String(s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
  const fmt = d => new Date(d).toLocaleDateString('es-AR', { day: 'numeric', month: 'short', year: 'numeric' });
  const pctOf = (a, b) => b ? Math.round(a / b * 100) : 0;
  const warn = t => { notice.textContent = t; notice.hidden = !t; };

  // ---- Estado ----
  let S, P = null, C = null, blocked = false;
  const okItems = a => Array.isArray(a) && a.every(i => i && typeof i.id === 'string');
  function clean(s) {
    if (!E.validState(s)) return null;
    const pct = r => r && Number.isFinite(r.d) && Number.isFinite(r.pct);
    const keepItems = r => Object.assign({}, r, { items: okItems(r.items) ? r.items : [] });
    s.tests = s.tests.map(keepItems); s.mocks = s.mocks.map(keepItems);
    s.other = Array.isArray(s.other) ? s.other.filter(pct).map(keepItems) : [];
    const d = s.drafts && typeof s.drafts === 'object' ? s.drafts : {};
    s.drafts = {}; T.forEach(t => { if (typeof d[t.id] === 'string') s.drafts[t.id] = d[t.id]; });
    const L = s.live;
    if (!(L && ['test', 'mock', 'diag', 'final'].includes(L.kind) && Array.isArray(L.ids) && L.ids.length && L.ids.every(i => Q[i]) &&
      L.ans && typeof L.ans === 'object' && Number.isInteger(L.i) && L.i >= 0 && L.i < L.ids.length &&
      (L.kind !== 'test' || byId(L.id)) && (L.kind !== 'mock' || Number.isFinite(L.end)))) s.live = null;
    return s;
  }
  const blank = () => clean(E.emptyState());
  function load() {
    let raw;
    try { raw = localStorage.getItem(KEY); } catch (e) { warn('Este navegador no deja guardar datos. Si cerrás, perdés el avance.'); return blank(); }
    if (!raw) return blank();
    let s = null;
    try { s = clean(JSON.parse(raw)); } catch (e) { /* dañado: sigue abajo */ }
    if (s) return s;
    try { localStorage.setItem(KEY + '-roto-' + Date.now(), raw); } catch (e) { blocked = true; }
    warn(blocked ? 'Tu avance guardado está dañado y no pude copiarlo. No voy a pisarlo: en Respaldo podés recuperar una copia.' : 'Tu avance guardado estaba dañado. Guardé una copia y empecé de cero. En Respaldo podés recuperar una copia tuya.');
    return blank();
  }
  function save() {
    if (blocked) return;
    try { localStorage.setItem(KEY, JSON.stringify(S)); }
    catch (e) { warn('No se pudo guardar el avance. Bajá una copia desde Respaldo antes de cerrar.'); }
  }

  // ---- Piezas ----
  const seeded = (arr, seed) => arr.map(i => {
    let h = seed >>> 0; for (const c of String(i)) h = Math.imul(h ^ c.charCodeAt(0), 16777619) >>> 0;
    h = Math.imul(h ^ h >>> 15, 2246822519) >>> 0; h = Math.imul(h ^ h >>> 13, 3266489917) >>> 0;
    return [(h ^ h >>> 16) >>> 0, i];
  }).sort((a, b) => a[0] - b[0]).map(x => x[1]);
  const order = (q, seed) => { let s = seed; for (const c of q.id) s = Math.imul(s ^ c.charCodeAt(0), 16777619) >>> 0; return seeded([...(q.t === 'mc' ? q.o : q.pairs).keys()], s); };
  const shuffle = a => seeded(a, Math.random() * 2 ** 32);
  const gapped = s => esc(s).replace('___', '<span class="gapline" aria-label="espacio en blanco">&nbsp;</span>');
  const canSay = 'speechSynthesis' in window;
  const say = t => canSay ? `<button type="button" data-say="${esc(t)}" aria-label="Escuchar ${esc(t)}">Escuchar</button>` : '';
  const btn = (go, text, cls) => `<a class="btn ${cls || ''}" href="#/${go}">${text}</a>`;
  const act = (a, text, cls, v) => `<button type="button" class="${cls || ''}" data-act="${a}" data-v="${esc(v == null ? '' : v)}">${text}</button>`;
  const sayGiven = (q, g) => {
    if (q.t === 'mc') return q.o[g] ? q.o[g][0] : '(sin responder)';
    if (q.t === 'match') return Array.isArray(g) ? q.pairs.map((p, i) => `${p[0]}: ${q.pairs[g[i]] ? q.pairs[g[i]][1] : '(vacío)'}`).join('; ') : '(sin responder)';
    return g == null || g === '' ? '(sin responder)' : g;
  };
  const right = q => q.t === 'mc' ? q.o[0][0] : q.t === 'match' ? q.pairs.map(p => `${p[0]}: ${p[1]}`).join('; ') : q.a.join(' / ');

  // ---- SVG ----
  const verdict = (ok, y, n) => `<strong class="v ${ok ? 'yes' : ''}"><svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="${ok ? 'M5 12.500l4.500 4.500L19 7.500' : 'M6 6l12 12M18 6 6 18'}"/></svg>${ok ? y : n}</strong>`;
  const ring = (n, tot, full) => `<svg class="ring" viewBox="0 0 28 28" aria-hidden="true">${full ? '<circle class="full" cx="14" cy="14" r="13"/><path class="ck" d="M8.500 14.500l3.500 3.500 7.500-8"/>' : `<circle class="t" cx="14" cy="14" r="11.500"/>${n ? `<circle class="v" cx="14" cy="14" r="11.500" pathLength="100" stroke-dasharray="${pctOf(n, tot)} 100"/>` : ''}`}</svg>`;
  const steps = (n, tot) => `<div class="steps" aria-hidden="true"><i style="transform:scaleX(${n / tot})"></i></div>`;
  // Un rayo por tema en orden de estudio: se llena con los ejercicios hechos.
  function dial(st, seen, tot) {
    const a = i => `rotate(${i / st.length * 360} 150 150)`;
    return `<svg class="dial" viewBox="0 0 300 300" role="img" aria-label="${seen} de ${tot} ejercicios hechos">${st.map(({ t, s }, i) => `<g transform="${a(i)}"><title>${esc(t.title)}: ${s.seen} de ${s.total}</title><path class="t" d="M150 58V8"/>${s.seen ? `<path class="v" d="M150 58V${58 - 50 * s.seen / s.total}"/>` : ''}</g>`).join('')}<text x="150" y="156">${seen}</text><text class="s" x="150" y="180">de ${tot} ejercicios</text></svg>`;
  }
  // Líneas de tiempo: x de los puntos en 0-560, "ahora" en 440.
  const TL = {
    'x-ppsimple': ['<circle cx="200" cy="50" r="8"/><path d="M212 40Q320 8 430 40" stroke-dasharray="4 5"/><text x="200" y="92">pasó, sin decir cuándo</text>', 'Lo que importa es la relación con el presente.', 'I have lost my keys.'],
    'x-ppcont': ['<path class="use" d="M180 50H438"/><text x="180" y="92">empezó</text>', 'La acción empezó antes y llega hasta ahora, o recién termina.', 'I have been studying for two hours.'],
    'x-pastps': ['<circle cx="130" cy="50" r="8"/><circle class="ref" cx="290" cy="50" r="8"/><text x="130" y="92">primero</text><text x="290" y="92">después</text>', 'Dos momentos del pasado. El past perfect marca el que pasó primero.', 'The film had started when we arrived.'],
    'x-pastpc': ['<path class="use" d="M110 50H280"/><circle class="ref" cx="290" cy="50" r="8"/><text x="110" y="92">empezó</text><text x="290" y="92">ese momento</text>', 'La acción venía durando hasta un momento del pasado.', 'We had been waiting for an hour when the bus came.']
  };
  const timeline = id => TL[id] ? `<figure class="time-line"><svg viewBox="0 0 560 104" aria-hidden="true"><path d="M30 50H530M522 44l8 6-8 6M440 38v24"/>${TL[id][0]}<text class="b" x="440" y="92">ahora</text></svg><figcaption>${TL[id][1]}<br><b lang="en">${TL[id][2]}</b></figcaption></figure>` : '';

  function ask(q, seed, given, off) {
    const dis = off ? ' disabled' : '';
    const en = q.t === 'tr' || q.t === 'match' ? '' : ' lang="en"';
    let body, intro = '';
    if (q.t === 'mc') {
      body = order(q, seed).map((o, i) => `<label class="opt"><input type="radio" name="g" value="${o}"${given === o ? ' checked' : ''}${dis}><b aria-hidden="true">${'ABCD'[i]}</b><span lang="en">${esc(q.o[o][0])}</span></label>`).join('');
    } else if (q.t === 'match') {
      const ord = order(q, seed);
      body = q.pairs.map((p, i) => `<label class="pair"><span>${esc(p[0])}</span><select name="m${i}"${dis}><option value="">Elegí</option>${ord.map(o => `<option value="${o}"${given && given[i] === o ? ' selected' : ''}>${esc(q.pairs[o][1])}</option>`).join('')}</select></label>`).join('');
    } else {
      const lab = { gap: 'Lo que va en el espacio', wf: 'La palabra transformada', kwt: 'De 2 a 5 palabras, con la palabra clave sin cambiar', fix: 'La oración corregida', tr: 'Tu traducción' }[q.t];
      body = `<label class="f">${lab}<input type="text" name="g" lang="en" maxlength="300" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" value="${given == null ? '' : esc(given)}"${dis}></label>`;
      if (q.t === 'fix') intro = '<p class="soft">Hay un error. Escribí la oración bien.</p>';
      if (q.t === 'wf') intro = `<p>Formá una palabra con <span class="key" lang="en">${esc(q.stem)}</span></p>`;
      if (q.t === 'kwt') intro = `<p class="q" lang="en">${esc(q.lead)}</p><p>Que signifique lo mismo, usando <span class="key" lang="en">${esc(q.key)}</span></p>`;
    }
    return `<fieldset>${intro}<legend class="q"${en}>${gapped(q.q)}</legend>${body}</fieldset>`;
  }
  function read(q, f) {
    if (q.t === 'mc') { const v = new FormData(f).get('g'); return v === null ? null : +v; }
    if (q.t === 'match') { const a = q.pairs.map((_, i) => f.elements['m' + i].value); return a.every(v => v === '') ? null : a.map(v => v === '' ? -1 : +v); }
    return f.elements.g.value.trim() || null;
  }
  const complete = (q, g) => g !== null && g !== undefined && !(q.t === 'match' && g.includes(-1));

  function explain(q, g, ok) {
    const d = ok ? '' : E.diagnose(q, g), t = byId(q.topic);
    const others = q.t === 'mc' ? q.o.slice(1).filter((_, i) => i + 1 !== g) : [];
    return `<div class="fb ${ok ? 'good' : ''}"><p>${verdict(ok, 'Correcto', 'Incorrecto')}</p>
      ${ok ? '' : `<p>Pusiste: <span lang="en">${esc(sayGiven(q, g))}</span></p>${d ? `<p>${esc(d)}</p>` : ''}<p>Va: <b lang="en">${esc(right(q))}</b></p>`}
      <p>${esc(q.x)}</p>
      ${others.length ? `<p>Las otras opciones no van:</p><ul>${others.map(o => `<li><span lang="en">${esc(o[0])}</span>: ${esc(o[1])}</li>`).join('')}</ul>` : ''}
      ${!ok && E.failsOf(S, t, q.c) >= 2 ? `<p><b>Mirálo de otra forma:</b></p><div>${t.concepts[q.c].alt}</div>` : ''}
      ${ok ? '' : `<p><a href="#/concept/${t.id}/${q.c}">Repasar: ${esc(t.concepts[q.c].name)}</a></p>`}</div>`;
  }
  function state(t) {
    const s = E.topicStats(S, t);
    return s.mastered ? 'Dominado' : !s.seen ? 'Sin empezar' : `${s.ok} bien de ${s.seen} hechos, ${E.band(s.pct).toLowerCase()}`;
  }
  function sheet(list) {
    return `<ul class="sheet">${list.map(t => { const s = E.topicStats(S, t); return `<li>${ring(s.ok, s.total, s.mastered)}<a href="#/topic/${t.id}">${esc(t.title)}</a><span class="soft">${state(t)}</span></li>`; }).join('')}</ul>`;
  }
  // Unidades plegables; queda abierta la primera sin terminar.
  function groups(list, body) {
    const done = t => E.topicStats(S, t).mastered, open = (list.find(t => !done(t)) || {}).unit;
    return [...new Set(list.map(t => t.unit))].map(u => {
      const l = list.filter(t => t.unit === u), m = l.filter(done).length;
      return `<details class="unit"${u === open ? ' open' : ''}><summary>${ring(m, l.length, m === l.length)}<h2>${uni(u)}</h2><span class="soft">${m ? m + ' de ' : ''}${l.length} ${l.length === 1 ? 'tema' : 'temas'}</span></summary><div>${body(l)}</div></details>`;
    }).join('');
  }
  const table = (head, rows) => `<div class="tw" tabindex="0"><table><tr>${head.map(h => `<th scope="col">${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table></div>`;
  const KINDS = { diag: 'Diagnóstico', final: 'Repaso final', words: 'Evaluación de vocabulario' };
  function history() {
    return [...S.tests.map((r, i) => ({ r, go: 'result/tests/' + i, n: `${(byId(r.topic) || {}).title || 'Evaluación'}, forma ${r.form}` })),
      ...S.mocks.map((r, i) => ({ r, go: 'result/mocks/' + i, n: 'Simulacro ' + (r.n || '') })),
      ...S.other.map((r, i) => ({ r, go: 'result/other/' + i, n: KINDS[r.kind] || 'Repaso' }))].sort((a, b) => b.r.d - a.r.d);
  }
  const histTable = h => table(['Fecha', 'Qué', 'Resultado'], h.map(x => [fmt(x.r.d), x.r.items.length ? `<a href="#/${x.go}">${esc(x.n)}</a>` : esc(x.n), `${esc(x.r.pct)}%, ${E.band(x.r.pct)}`]));
  const liveName = () => ({ test: () => 'la evaluación de ' + byId(S.live.id).title, mock: () => 'el simulacro ' + S.live.id, diag: () => 'el diagnóstico', final: () => 'el repaso final' })[S.live.kind]();
  const liveBox = () => S.live ? `<div class="warn"><p>Dejaste a medias ${esc(liveName())}.${S.live.kind === 'mock' ? ' El reloj sigue corriendo.' : ''}</p>${btn('exam', 'Seguir')}</div>` : '';

  // ---- Pantallas ----
  const V = {
    ''() {
      const fresh = !S.log.length && !S.live;
      const r = fresh ? { go: 'diag', text: 'Hacé el diagnóstico', why: `Son ${T.length} preguntas sin tiempo. Sirve para saber por dónde arrancar.` } : E.recommend(S, T, Date.now());
      const st = T.map(t => ({ t, s: E.topicStats(S, t) })), err = E.openErrors(S, T).slice(0, 4), h = history().slice(0, 5);
      const m = st.filter(x => x.s.mastered), pend = [...new Set(st.filter(x => !x.s.mastered).map(x => x.t.unit))];
      const seen = st.reduce((n, x) => n + x.s.seen, 0), tot = st.reduce((n, x) => n + x.s.total, 0);
      return `<h1>Tu avance</h1>${liveBox()}
      <section class="hero"><div><h2>${esc(r.text)}</h2><p>${esc(r.why)}</p>${btn(r.go, fresh ? 'Empezar el diagnóstico' : 'Ir ahora', 'main')}</div>${dial(st, seen, tot)}</section>
      <h2>Temas</h2><p>Dominás <strong>${m.length}</strong> de ${T.length} temas.${pend.length ? '' : ' No quedan unidades pendientes.'}</p>
      ${groups(T, sheet)}<p class="soft">Cada rayo del gráfico es un tema y se llena con lo que hacés. El anillo de cada tema muestra lo que tenés bien. Un tema queda dominado con 90% o más en las dos formas, en días distintos.</p>
      <div class="two"><div><h2>Lo que más te cuesta</h2>${err.length ? `<ul class="plain">${err.map(e => `<li><a href="#/concept/${e.topic.id}/${e.c}">${esc(e.topic.concepts[e.c].name)}</a><span class="soft">${esc(e.topic.title)}: ${e.items.length} ${e.items.length === 1 ? 'error' : 'errores'}</span></li>`).join('')}</ul>` : '<p>No tenés errores abiertos en la práctica.</p>'}
      </div><div><h2>Últimos resultados</h2>${h.length ? histTable(h) : '<p>Todavía no hiciste evaluaciones.</p>'}</div></div>`;
    },
    grammar() { return `<h1>Gramática</h1>${groups(T.filter(t => t.kind === 'grammar'), sheet)}`; },
    exercises() {
      return `<h1>Práctica</h1><p>Cada tema tiene 15 ejercicios en 5 niveles. Podés ir en orden o elegir nivel.</p>${btn('review', 'Repasar lo que fallaste')}
      ${groups(T, l => l.map(t => `<h3>${esc(t.title)}</h3><p class="soft">${state(t)}</p><div class="acts">${btn('practice/' + t.id, 'En orden', 'main')}${[1, 2, 3, 4, 5].map(l => btn(`practice/${t.id}/${l}`, `${l}. ${LEVELS[l]}`)).join('')}${btn('test/' + t.id, 'Evaluación')}</div>`).join(''))}`;
    },
    topic(id) {
      const t = byId(id); if (!t) return;
      return `<h1>${esc(t.title)}</h1><p class="soft">${uni(t.unit)}. ${state(t)}</p>${timeline(id)}${t.lesson.replace(/<table/g, '<div class="tw" tabindex="0"><table').replace(/<\/table>/g, '</table></div>')}
      <div class="acts">${btn('practice/' + id, 'Practicar', 'main')}${t.words.length ? btn('vocab/' + id, `Ver las ${t.words.length} palabras`) : ''}${btn('test/' + id, 'Evaluación')}</div>
      <h2>Explicado de otra forma</h2>${Object.keys(t.concepts).map(c => `<details><summary>${esc(t.concepts[c].name)}</summary><div>${t.concepts[c].alt}</div></details>`).join('')}
      <h2>Escribí vos</h2><p>${esc(t.prod.task)}</p><label class="f">Tu texto<textarea lang="en" maxlength="5000" data-draft="${id}">${esc(S.drafts[id] || '')}</textarea></label>
      <p>Cuando termines, controlalo:</p>${t.prod.check.map(c => `<label class="opt"><input type="checkbox"><b aria-hidden="true"></b><span>${esc(c)}</span></label>`).join('')}
      <details><summary>Ver un texto modelo</summary><div lang="en">${esc(t.prod.model)}</div></details><p class="soft">Este texto no lleva nota: lo corregís vos con la lista.</p>`;
    },
    concept(id, c) {
      const t = byId(id); if (!t || !t.concepts[c]) return;
      const items = (E.openErrors(S, [t]).find(e => e.c === c) || { items: [] }).items;
      return `<h1>${esc(t.concepts[c].name)}</h1><div>${t.concepts[c].alt}</div><div class="acts">${btn(`recover/${id}/${c}`, 'Practicar esto', 'main')}${btn('topic/' + id, 'Ver la teoría completa')}</div>
      ${items.length ? `<h2>Donde te equivocaste</h2>${items.map(i => `<p class="q" lang="en">${gapped(i.q.q)}</p>${explain(i.q, i.given, false)}`).join('')}` : '<p>No tenés errores abiertos acá.</p>'}`;
    },
    practice(id, l) {
      const t = byId(id); if (!t) return;
      const last = E.latest(S); let qs = t.q.filter(q => q.pool === 'p' && (!l || q.l === +l));
      if (!l) { const n = qs.filter(q => !last[q.id]), bad = qs.filter(q => last[q.id] && !last[q.id].ok); qs = n.length ? n : bad.length ? bad : qs; }
      return run(t.title, qs, id);
    },
    recover(id, c) { const t = byId(id); return t && t.concepts[c] && run(t.concepts[c].name, t.q.filter(q => q.pool === 'p' && q.c === c), id); },
    review() { return run('Repaso de hoy', E.due(S, 'q:', Date.now()).map(k => Q[k.slice(2)]).filter(Boolean), null, 'No tenés preguntas para repasar hoy. Las que falles vuelven al día siguiente.'); },
    mistakes() {
      const e = E.openErrors(S, T);
      const ev = {}; // conceptos fallados en la última rendida de cada evaluación, sin mostrar los ítems
      const lastBy = {}; [...S.tests.map(r => ['t' + r.topic + r.form, r]), ...S.mocks.map(r => ['m' + r.n, r])].forEach(([k, r]) => { lastBy[k] = r; });
      Object.values(lastBy).forEach(r => r.items.forEach(i => { const q = Q[i.id]; if (q && !i.ok) ev[q.topic + '/' + q.c] = (ev[q.topic + '/' + q.c] || 0) + 1; }));
      return `<h1>Errores</h1><p>Un error se cierra cuando respondés bien esa misma pregunta. Igual vuelve en el repaso.</p>${btn('review', 'Repasar lo que toca hoy', 'main')}
      ${T.map(t => { const x = e.filter(y => y.topic === t); return x.length ? `<h2>${esc(t.title)}</h2>${x.map(y => `<details><summary>${esc(t.concepts[y.c].name)}: ${y.items.length} ${y.items.length === 1 ? 'abierto' : 'abiertos'}, ${E.failsOf(S, t, y.c)} en total</summary><div>${y.items.map(i => `<p class="q" lang="en">${gapped(i.q.q)}</p>${explain(i.q, i.given, false)}`).join('')}${btn(`recover/${t.id}/${y.c}`, 'Recuperar')}</div></details>`).join('')}` : ''; }).join('') || '<p>No tenés errores abiertos en la práctica.</p>'}
      ${Object.keys(ev).length ? `<h2>En evaluaciones y simulacros</h2><ul>${Object.keys(ev).map(k => { const [id, c] = k.split('/'); return `<li><a href="#/concept/${k}">${esc(byId(id).concepts[c].name)}</a>: ${ev[k]}</li>`; }).join('')}</ul>` : ''}`;
    },
    vocab(id) {
      const opt = (v, n, sel) => `<option value="${esc(v)}"${sel ? ' selected' : ''}>${esc(n)}</option>`;
      const units = [...new Set(words.map(w => w.topic.unit))], cls = [...new Set(words.map(w => w.cls.split(' ')[0]))];
      setTimeout(filterWords);
      return `<h1>Vocabulario</h1><p class="soft">Los temas son los de tu lista. Las palabras las elegí yo: no están confirmadas con el libro.</p>
      <div class="acts">${btn('cards', 'Repasar con tarjetas', 'main')}${btn('wordtest', 'Evaluarme')}</div>
      <div class="filters" id="filters"><label class="f">Buscar<input type="search" name="s"></label><label class="f">Unidad<select name="u">${opt('', 'Todas')}${units.map(u => opt(u, uni(u))).join('')}</select></label>
      <label class="f">Tema<select name="t">${opt('', 'Todos')}${T.filter(t => t.words.length).map(t => opt(t.id, t.title, t.id === id)).join('')}</select></label><label class="f">Categoría<select name="c">${opt('', 'Todas')}${cls.map(c => opt(c, c)).join('')}</select></label></div>
      <p id="count" role="status"></p><div id="words">${words.map((w, i) => `<details data-i="${i}"><summary><b lang="en">${esc(w.en)}</b> ${esc(w.es)}</summary><div><dl class="w"><dt>Pronunciación</dt><dd>${esc(w.ipa)}</dd><dt>Clase</dt><dd>${esc(w.cls)}</dd><dt>Ejemplo</dt><dd><span lang="en">${esc(w.ex)}</span><br>${esc(w.exes)}</dd><dt>Combinaciones</dt><dd lang="en">${esc(w.col)}</dd><dt>Relacionadas</dt><dd>${esc(w.rel)}</dd><dt>Ojo</dt><dd>${esc(w.note)}</dd></dl>${say(w.en)}</div></details>`).join('')}</div>`;
    },
    cards() {
      const now = Date.now(), due = words.filter(w => S.srs['w:' + w.en] && S.srs['w:' + w.en].due <= now), fresh = words.filter(w => !S.srs['w:' + w.en]).slice(0, 10);
      C = { list: [...due, ...fresh], i: 0, flip: false, ok: 0 };
      return card();
    },
    wordtest() { C = { list: shuffle([...words.keys()]).slice(0, 10).map(i => words[i]), i: 0, ok: 0, done: null, test: true }; return wordQ(); },
    test(id) {
      const t = byId(id); if (!t) return;
      const s = E.topicStats(S, t), nf = E.nextForm(S, id);
      return `<h1>Evaluación: ${esc(t.title)}</h1>${liveBox()}<p>5 preguntas sin ayuda. Ves las respuestas al final. Se aprueba con ${E.PASS}%, o sea las 5 bien.</p>
      <p>Para dominar el tema hay que aprobar las formas A y B en días distintos.</p>${E.testBlockedToday(S, id, Date.now()) ? '<p class="warn">Hoy ya rendiste este tema. Podés rendir igual, pero para dominarlo A y B tienen que ser de días distintos.</p>' : ''}
      <div class="acts">${['A', 'B'].map(f => act('start', `Rendir forma ${f}`, f === nf ? 'main' : '', `test|${id}|${f}`)).join('')}</div>
      ${s.tests.length ? `<h2>Intentos</h2>${histTable(history().filter(x => x.r.topic === id))}` : ''}`;
    },
    mocks() {
      const n = T.length * 2, min = Math.ceil(n * 1.2);
      return `<h1>Simulacros</h1>${liveBox()}<p>${n} preguntas en ${min} minutos, sin ayuda. Son preguntas que no salen en la práctica.</p>
      <p>El reloj sigue aunque cierres la página. Si se acaba, se entrega solo.</p><div class="acts">${[1, 2, 3].map(k => act('start', `Empezar simulacro ${k}`, k === 1 ? 'main' : '', 'mock|' + k)).join('')}</div>
      ${S.mocks.length ? `<h2>Intentos</h2>${histTable(history().filter(x => S.mocks.includes(x.r)))}<p class="soft">Si repetís un simulacro ya conocés las preguntas, así que la nota vale menos.</p>` : ''}`;
    },
    diag() { return `<h1>Diagnóstico</h1>${liveBox()}<p>${T.length} preguntas, una por tema, sin tiempo. Si no sabés una, dejala vacía: no adivines.</p><div class="acts">${act('start', 'Empezar', 'main', 'diag')}</div>`; },
    final() { return `<h1>Repaso final</h1>${liveBox()}<p>20 preguntas mezcladas de todos los temas. Primero entran las que tenés mal. Ves las respuestas al final.</p><div class="acts">${act('start', 'Empezar', 'main', 'final')}</div>`; },
    exam() {
      const L = S.live; if (!L) return `<h1>No hay nada en curso</h1>${btn('', 'Ir al inicio')}`;
      const q = Q[L.ids[L.i]];
      const n = L.i + 1;
      return `<div class="bar"><h1 class="count">Pregunta ${n} de ${L.ids.length}</h1>${L.end ? '<p class="time">Quedan <span id="clock" role="timer"></span></p>' : ''}</div>
      <div class="nums" role="group" aria-label="Preguntas">${L.ids.map((id, i) => `<button type="button" data-act="goto" data-v="${i}" class="${L.ans[id] != null ? 'done' : ''}"${i === L.i ? ' aria-current="step"' : ''} aria-label="Pregunta ${i + 1}${L.ans[id] != null ? ', respondida' : ''}">${i + 1}</button>`).join('')}</div>
      <form id="xq">${ask(q, L.seed, L.ans[q.id])}<div class="acts">${L.i ? act('goto', 'Anterior', '', L.i - 1) : ''}<button class="${n < L.ids.length ? 'main' : ''}">${n < L.ids.length ? 'Siguiente' : 'Guardar'}</button>${act('finish', 'Entregar', n === L.ids.length ? 'main' : '')}</div></form>${act('abandon', 'Abandonar sin guardar')}`;
    },
    result(list, i) {
      const r = ['tests', 'mocks', 'other'].includes(list) && S[list][+i]; if (!r) return;
      const items = r.items.filter(x => Q[x.id]), x = history().find(h => h.r === r);
      const bad = items.filter(y => !y.ok), count = {}; bad.forEach(y => { const q = Q[y.id], k = q.topic + '/' + q.c; count[k] = (count[k] || 0) + 1; });
      const hide = list === 'tests' && r.pct < E.PASS;
      return `<h1>${esc(x.n)}</h1>${r.late ? '<p role="status">Se acabó el tiempo. Se entregó lo que tenías.</p>' : ''}<p class="score">${esc(r.pct)}%</p><p>${E.band(r.pct)}. ${items.length - bad.length} bien de ${items.length}.</p>
      ${hide ? '<p class="soft">Si la volvés a rendir son las mismas preguntas. Repasá primero y dejá pasar unos días.</p>' : ''}
      ${breakdown(items)}${bad.length ? `<h2>Qué repasar</h2><ul>${Object.keys(count).map(k => { const [a, c] = k.split('/'); return `<li><a href="#/concept/${k}">${esc(byId(a).concepts[c].name)}</a>: ${count[k]}</li>`; }).join('')}</ul>` : ''}
      <h2>Respuestas</h2>${items.map((y, n) => { const q = Q[y.id]; return `<details${y.ok ? '' : ' open'}><summary>${n + 1}. ${verdict(y.ok, 'Bien', 'Mal')}</summary><div>${q.lead ? `<p lang="en">${esc(q.lead)}</p>` : ''}<p class="q" lang="${q.t === 'tr' || q.t === 'match' ? 'es' : 'en'}">${gapped(q.q)}</p>${q.key ? `<p class="key">${esc(q.key)}</p>` : ''}${explain(q, y.g, !!y.ok)}</div></details>`; }).join('')}<div class="acts">${btn('', 'Ir al inicio', 'main')}</div>`;
    },
    progress() {
      const last = Object.values(E.latest(S)).filter(r => Q[r.id]), h = history();
      return `<h1>Resultados</h1>${last.length ? `<p>Cuenta la última respuesta de cada pregunta.</p>${breakdown(last)}` : '<p>Todavía no respondiste nada.</p>'}
      <h2>Cobertura</h2>${table(['Tema', 'Teoría', 'Práctica', 'A', 'B', 'Simulacros', 'Dominado'], T.map(t => {
        const s = E.topicStats(S, t), best = f => { const a = s.tests.filter(x => x.form === f).map(x => x.pct); return a.length ? Math.max(...a) + '%' : 'sin rendir'; };
        const mk = new Set(S.mocks.flatMap(m => m.items).filter(i => Q[i.id] && Q[i.id].topic === t.id).map(i => i.id)).size;
        return [`<a href="#/topic/${t.id}">${esc(t.title)}</a>`, 'Sí', `${s.seen} de ${s.total}`, best('A'), best('B'), `${mk} de 6`, s.mastered ? '✓ Sí' : 'No'];
      }))}
      <h2>Historial</h2>${h.length ? histTable(h) : '<p>Vacío.</p>'}`;
    },
    backup() {
      return `<h1>Respaldo</h1><p>El avance se guarda solo en este navegador. Para pasarlo a otro aparato, bajá una copia y cargala allá.</p>
      <div class="acts">${act('export', 'Bajar copia', 'main')}</div><label class="f">Cargar una copia (reemplaza el avance de acá)<br><input type="file" id="file" accept=".json,application/json"></label>
      <h2>Empezar de nuevo</h2><p>Borrar evaluaciones saca las notas de evaluaciones y simulacros. La práctica queda.</p><div class="acts">${act('resetTests', 'Borrar evaluaciones')}${act('resetAll', 'Borrar todo')}</div>`;
    }
  };

  function breakdown(rows) {
    const group = f => { const m = {}; rows.forEach(r => { const k = f(Q[r.id]); (m[k] = m[k] || [0, 0])[1]++; if (r.ok) m[k][0]++; }); return Object.keys(m).sort().map(k => [esc(k), `${m[k][0]} de ${m[k][1]}`, pctOf(...m[k]) + '%']); };
    return `<h2>Por unidad</h2>${table(['Unidad', 'Bien', '%'], group(q => uni(byId(q.topic).unit)))}<h2>Por tema</h2>${table(['Tema', 'Bien', '%'], group(q => byId(q.topic).title))}<h2>Por tipo de ejercicio</h2>${table(['Tipo', 'Bien', '%'], group(q => TYPES[q.t]))}`;
  }

  // ---- Práctica con corrección inmediata ----
  function run(title, qs, topic, empty) {
    P = { title, qs, i: 0, ok: 0, topic, seed: Math.floor(Math.random() * 2 ** 32), done: null };
    return qs.length ? drawP() : `<h1>${esc(title)}</h1><p>${empty || 'No hay ejercicios.'}</p>${btn('exercises', 'Elegir práctica')}`;
  }
  function drawP() {
    const q = P.qs[P.i];
    if (!q) return `<h1>Terminaste</h1><p class="score">${P.ok} de ${P.qs.length}</p><p>${P.ok < P.qs.length ? 'Lo que fallaste vuelve mañana en el repaso.' : 'Todas bien.'}</p><div class="acts">${btn('', 'Ver qué sigue', 'main')}${P.topic ? btn('topic/' + P.topic, 'Volver al tema') : ''}${P.ok < P.qs.length ? btn('mistakes', 'Ver errores') : ''}</div>`;
    const d = P.done;
    return `${steps(P.i + !!d, P.qs.length)}<p class="soft">${esc(P.title)}. Nivel ${q.l}: ${LEVELS[q.l].toLowerCase()}. ${TYPES[q.t]}.</p><h1 class="count">Ejercicio ${P.i + 1} de ${P.qs.length}</h1>
    <form id="pq">${ask(q, P.seed, d && d.g, !!d)}<p id="msg" role="alert"></p>${d ? '' : '<button class="main">Comprobar</button>'}</form>
    ${d ? `<div id="fb" tabindex="-1" role="status">${explain(q, d.g, d.ok)}</div><div class="acts">${act('next', P.i + 1 < P.qs.length ? 'Siguiente' : 'Terminar', 'main')}</div>` : ''}`;
  }

  // ---- Tarjetas y evaluación de palabras ----
  function card() {
    const w = C.list[C.i];
    if (!C.list.length) return `<h1>Tarjetas</h1><p>No hay palabras para hoy.</p>${btn('vocab', 'Ver vocabulario')}`;
    if (!w) return `<h1>Terminaste las tarjetas</h1><p>Sabías ${C.ok} de ${C.list.length}.</p>${btn('', 'Ver qué sigue', 'main')}`;
    return `${steps(C.i, C.list.length)}<h1 class="count">Tarjeta ${C.i + 1} de ${C.list.length}</h1><button type="button" class="card" data-act="flip">${C.flip ? `<span>${esc(w.es)}</span><small lang="en">${esc(w.ex)}</small><small>${esc(w.exes)}</small>` : `<span lang="en">${esc(w.en)}</span><small>${esc(w.ipa)}</small><small>Tocá para ver la traducción</small>`}</button>
    <div class="acts">${say(w.en)}${C.flip ? act('know', 'No la sabía', '', 0) + act('know', 'La sabía', 'main', 1) : ''}</div>`;
  }
  function wordQ() {
    const w = C.list[C.i];
    if (!w) return `<h1>Resultado</h1><p class="score">${pctOf(C.ok, C.list.length)}%</p><p>${E.band(pctOf(C.ok, C.list.length))}. ${C.ok} bien de ${C.list.length}.</p>${btn('vocab', 'Volver a vocabulario', 'main')}`;
    return `${steps(C.i, C.list.length)}<h1 class="count">Palabra ${C.i + 1} de ${C.list.length}</h1><p class="q">${esc(w.es)}</p><p class="soft">${esc(w.cls)}. Empieza con "${esc(w.en[0])}" y tiene ${w.en.length} caracteres.</p>
    <form id="wq"><label class="f">En inglés<input type="text" name="g" lang="en" maxlength="80" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false"${C.done ? ` disabled value="${esc(C.done.g)}"` : ''}></label>${C.done ? '' : '<button class="main">Comprobar</button>'}</form>
    ${C.done ? `<div id="fb" tabindex="-1" role="status"><div class="fb ${C.done.ok ? 'good' : ''}"><p>${verdict(C.done.ok, 'Correcto', 'Incorrecto')}</p><p><b lang="en">${esc(w.en)}</b> ${esc(w.ipa)}</p><p lang="en">${esc(w.ex)}</p><p>${esc(w.note)}</p></div></div><div class="acts">${act('nextWord', 'Siguiente', 'main')}</div>` : ''}`;
  }
  function filterWords() {
    const f = document.getElementById('filters'); if (!f) return;
    const v = n => f.querySelector(`[name=${n}]`).value, s = v('s').toLowerCase().trim(); let n = 0;
    document.querySelectorAll('#words details').forEach(d => {
      const w = words[d.dataset.i];
      d.hidden = !((!s || (w.en + ' ' + w.es).toLowerCase().includes(s)) && (!v('u') || w.topic.unit === +v('u')) && (!v('t') || w.topic.id === v('t')) && (!v('c') || w.cls.split(' ')[0] === v('c')));
      if (!d.hidden) n++;
    });
    document.getElementById('count').textContent = n === 1 ? '1 palabra' : n ? n + ' palabras' : 'Ninguna palabra coincide. Probá sacar un filtro.';
  }

  // ---- Examen con corrección al final ----
  function start(kind, id, form) {
    if (S.live && !confirm('Tenés otra cosa a medias. Si empezás esta, la otra se pierde. ¿Seguir?')) return;
    let ids;
    if (kind === 'test') ids = byId(id).q.filter(q => q.pool === form.toLowerCase()).map(q => q.id);
    else if (kind === 'mock') ids = T.flatMap(t => t.q.filter(q => q.pool === 'm' + id)).map(q => q.id);
    else if (kind === 'diag') ids = T.map(t => `${t.id}-p07`);
    else { const last = E.latest(S), all = shuffle(Object.keys(Q).filter(k => Q[k].pool === 'p')), bad = all.filter(k => last[k] && !last[k].ok); ids = [...bad, ...all.filter(k => !bad.includes(k))].slice(0, 20); }
    if (kind !== 'test') ids = shuffle(ids);
    S.live = { kind, id: id || '', form: form || '', ids, ans: {}, i: 0, seed: Math.floor(Math.random() * 2 ** 32), end: kind === 'mock' ? Date.now() + Math.ceil(ids.length * 1.2) * 60000 : 0 };
    save(); go('exam');
  }
  function keep() {
    const f = document.getElementById('xq'); if (!f || !S.live) return;
    const q = Q[S.live.ids[S.live.i]], g = read(q, f);
    if (g === null) delete S.live.ans[q.id]; else S.live.ans[q.id] = g;
    save();
  }
  function finish() {
    const L = S.live, now = Date.now(); let ok = 0;
    const items = L.ids.map(id => {
      const q = Q[id], g = L.ans[id] === undefined ? null : L.ans[id], good = g !== null && E.grade(q, g);
      if (good) ok++;
      E.record(S, q, good, g, now);
      return { id, ok: good ? 1 : 0, g };
    });
    const r = { d: now, pct: pctOf(ok, items.length), items }, list = { test: 'tests', mock: 'mocks' }[L.kind] || 'other';
    if (L.kind === 'test') Object.assign(r, { topic: L.id, form: L.form }); else if (L.kind === 'mock') r.n = +L.id; else r.kind = L.kind;
    if (L.end && now >= L.end) r.late = 1;
    S[list].push(r); S.live = null; save(); go(`result/${list}/${S[list].length - 1}`);
  }
  function tick() {
    if (!S.live || !S.live.end) return;
    const left = S.live.end - Date.now(), c = document.getElementById('clock');
    if (left <= 0) { keep(); return finish(); }
    if (c) { const s = Math.ceil(left / 1000); c.textContent = `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; }
  }

  // ---- Navegación ----
  const go = r => { const h = '#/' + r; if (location.hash === h) render(); else location.hash = h; };
  function show(html, focus) {
    main.innerHTML = html;
    main.classList.toggle('read', /^#\/(topic|concept)\//.test(location.hash));
    const h = main.querySelector(focus || 'h1');
    document.title = (main.querySelector('h1') || { textContent: '' }).textContent + ' | Inglés B2 First';
    if (h) { h.tabIndex = -1; h.focus({ preventScroll: !focus }); }
    if (!focus) scrollTo(0, 0);
    tick();
  }
  function render() {
    const [name, ...args] = location.hash.replace(/^#\/?/, '').split('/');
    P = null; C = null;
    nav.classList.remove('open'); menu.setAttribute('aria-expanded', 'false');
    const html = Object.hasOwn(V, name) && V[name](...args);
    nav.querySelectorAll('a').forEach(a => { if (a.hash === '#/' + name) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
    show(html || `<h1>Esa página no existe</h1>${btn('', 'Ir al inicio', 'main')}`);
  }

  const A = {
    start(v) { start(...v.split('|')); },
    goto(v) { keep(); S.live.i = +v; save(); show(V.exam()); },
    finish() { keep(); const n = S.live.ids.filter(i => !complete(Q[i], S.live.ans[i])).length; if (!n || confirm(`Te ${n === 1 ? 'queda 1 pregunta' : `quedan ${n} preguntas`} sin completar. ¿Entregar igual?`)) finish(); },
    abandon() { if (confirm('Se pierden las respuestas. ¿Abandonar?')) { S.live = null; save(); go(''); } },
    next() { P.i++; P.done = null; show(drawP()); },
    flip() { C.flip = !C.flip; show(card(), '.card'); },
    know(v) { const w = C.list[C.i]; E.schedule(S, 'w:' + w.en, v === '1', Date.now()); save(); C.ok += +v; C.i++; C.flip = false; show(card()); },
    nextWord() { C.i++; C.done = null; if (C.i === C.list.length) { S.other.push({ kind: 'words', d: Date.now(), pct: pctOf(C.ok, C.list.length), items: [] }); save(); } show(wordQ()); },
    export() {
      const u = URL.createObjectURL(new Blob([JSON.stringify(S)], { type: 'application/json' })), a = document.createElement('a');
      a.href = u; a.download = 'abby-respaldo.json'; a.click(); setTimeout(() => URL.revokeObjectURL(u), 1000);
    },
    resetTests() { if (confirm('Se borran las notas de evaluaciones y simulacros. No se puede deshacer. ¿Borrar?')) { S.tests = []; S.mocks = []; S.live = null; S.log = S.log.filter(r => !Q[r.id] || Q[r.id].pool === 'p'); save(); go(''); } },
    resetAll() { if (confirm('Se borra todo el avance y no se puede deshacer. ¿Borrar?')) { S = blank(); save(); go(''); } }
  };
  document.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.say) { const u = new SpeechSynthesisUtterance(b.dataset.say), v = speechSynthesis.getVoices(); u.lang = 'en-GB'; u.voice = v.find(x => x.lang === 'en-GB') || v.find(x => x.lang.startsWith('en')) || null; speechSynthesis.cancel(); speechSynthesis.speak(u); }
    else if (b.dataset.act) A[b.dataset.act](b.dataset.v);
  });
  document.querySelector('.skip').addEventListener('click', e => { e.preventDefault(); main.focus(); });
  menu.addEventListener('click', () => menu.setAttribute('aria-expanded', String(nav.classList.toggle('open'))));
  const root = document.documentElement, themeBtn = document.getElementById('theme');
  function theme(t) {
    root.dataset.theme = t;
    themeBtn.querySelector('span').textContent = t === 'dark' ? 'Claro' : 'Oscuro';
    themeBtn.setAttribute('aria-label', t === 'dark' ? 'Claro: cambiar a modo claro' : 'Oscuro: cambiar a modo oscuro');
    document.querySelector('meta[name=theme-color]').content = getComputedStyle(root).getPropertyValue('--page').trim();
  }
  theme(root.dataset.theme);
  const flipTheme = () => {
    const t = root.dataset.theme === 'dark' ? 'light' : 'dark';
    try { localStorage.setItem(KEY + '-tema', t); } catch (e) { /* queda solo para esta visita */ }
    theme(t);
  };
  themeBtn.addEventListener('click', () => document.startViewTransition ? document.startViewTransition(flipTheme) : flipTheme());
  document.addEventListener('submit', e => {
    e.preventDefault();
    if (e.target.id === 'pq') {
      const q = P.qs[P.i], g = read(q, e.target);
      if (!complete(q, g)) { document.getElementById('msg').textContent = 'Respondé antes de comprobar.'; return; }
      const ok = E.grade(q, g); E.record(S, q, ok, g, Date.now()); save();
      if (ok) P.ok++; P.done = { g, ok }; show(drawP(), '#fb');
    } else if (e.target.id === 'xq') A.goto(Math.min(S.live.i + 1, S.live.ids.length - 1));
    else if (e.target.id === 'wq') {
      const g = e.target.elements.g.value.trim(); if (!g) return;
      const w = C.list[C.i], ok = E.norm(g) === E.norm(w.en); E.schedule(S, 'w:' + w.en, ok, Date.now()); save();
      if (ok) C.ok++; C.done = { g, ok }; show(wordQ(), '#fb');
    }
  });
  document.addEventListener('input', e => {
    if (e.target.dataset.draft) { S.drafts[e.target.dataset.draft] = e.target.value; save(); }
    else if (e.target.closest('#filters')) filterWords();
    else if (e.target.closest('#xq')) keep();
  });
  document.addEventListener('change', e => {
    if (e.target.id !== 'file' || !e.target.files[0]) return;
    const inp = e.target;
    inp.files[0].text().then(t => {
      let s = null; try { s = clean(JSON.parse(t)); } catch (x) { /* avisa abajo */ }
      inp.value = '';
      if (!s) return warn('Ese archivo no es una copia válida. No cambié nada.');
      if (!confirm(`La copia tiene ${s.log.length} respuestas y acá hay ${S.log.length}. ¿Reemplazar?`)) return;
      S = s; blocked = false; warn(''); save(); go('');
    }, () => warn('No pude leer el archivo. No cambié nada.'));
  });
  addEventListener('storage', e => {
    if (e.key === KEY + '-tema' && e.newValue) theme(e.newValue === 'dark' ? 'dark' : 'light');
    if (e.key !== KEY) return;
    S = load(); if (!P && !C && !(S.live && document.getElementById('xq'))) render();
  });
  addEventListener('hashchange', () => { warn(''); render(); });

  S = load(); render(); tick(); setInterval(tick, 1000);
})();
