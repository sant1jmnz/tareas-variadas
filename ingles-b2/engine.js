/* Lógica pura: corrige, agenda repasos, calcula dominio. Sin DOM, para poder probarla con Node. */
(function (root) {
  'use strict';
  const DAY = 86400000;
  const STEPS = [1, 3, 7, 16, 35]; // días hasta el próximo repaso según la caja
  const PASS = 90;

  const dayOf = t => { const d = new Date(t); return d.getFullYear() * 10000 + (d.getMonth() + 1) * 100 + d.getDate(); };

  function norm(s) {
    return String(s).toLowerCase().replace(/[’‘´`]/g, "'")
      .replace(/\bcan't\b|\bcannot\b/g, 'can not').replace(/\bwon't\b/g, 'will not')
      .replace(/n't\b/g, ' not').replace(/'re\b/g, ' are').replace(/'ve\b/g, ' have')
      .replace(/'ll\b/g, ' will').replace(/'m\b/g, ' am').replace(/\b(it|that|he|she|there)'s\b/g, '$1 is')
      .replace(/[.,;:!?¿¡"()]/g, ' ').replace(/\s+/g, ' ').trim();
  }

  // given: índice de opción (mc), texto (gap/kwt/fix/tr/wf) o array de índices (match)
  function grade(q, given) {
    if (q.t === 'mc') return given === 0;
    if (q.t === 'match') return Array.isArray(given) && q.pairs.every((_, i) => given[i] === i);
    // 's puede ser is o has, y 'd puede ser had o would: se prueban todas.
    const raw = String(given).replace(/[’‘´`]/g, "'");
    const gs = new Set(["'s", " is", " has"].flatMap(x => ["'d", ' had', ' would'].map(y => norm(raw.replace(/\b(it|that|he|she|there|who|what)'s\b/gi, '$1' + x).replace(/\b(I|you|he|she|it|we|they|who)'d\b/gi, '$1' + y)))));
    return norm(given) !== '' && q.a.some(a => gs.has(norm(a)));
  }

  // Por qué está mal ESA respuesta (no una explicación genérica).
  function diagnose(q, given) {
    if (q.t === 'mc') return (q.o[given] && q.o[given][1]) || '';
    if (q.t === 'match' || !q.bad) return '';
    const g = norm(given);
    const hit = Object.keys(q.bad).find(k => norm(k) === g);
    return hit ? q.bad[hit] : '';
  }

  const emptyState = () => ({ v: 1, log: [], srs: {}, tests: [], mocks: [], live: null });

  function validState(s) {
    const pct = r => r && typeof r === 'object' && Number.isFinite(r.d) && Number.isFinite(r.pct);
    return !!s && s.v === 1 && Array.isArray(s.log) && s.log.every(r => r && typeof r.id === 'string' && Number.isFinite(r.d)) &&
      !!s.srs && typeof s.srs === 'object' && !Array.isArray(s.srs) &&
      Object.values(s.srs).every(c => c && Number.isInteger(c.box) && Number.isFinite(c.due)) &&
      Array.isArray(s.tests) && s.tests.every(pct) && Array.isArray(s.mocks) &&
      s.mocks.every(m => pct(m) && Array.isArray(m.items));
  }

  function schedule(state, key, ok, now) {
    const c = state.srs[key] || { box: -1, due: 0 };
    // Repetir el mismo día no sube de caja: aprender es recordar después.
    if (ok && c.last && dayOf(c.last) === dayOf(now)) return;
    c.box = ok ? Math.min(c.box + 1, STEPS.length - 1) : 0;
    c.due = now + STEPS[c.box] * DAY;
    c.last = now;
    state.srs[key] = c;
  }

  function record(state, q, ok, given, now) {
    state.log.push({ id: q.id, ok: ok ? 1 : 0, g: given, d: now });
    if (state.log.length > 6000) state.log.splice(0, state.log.length - 6000); // shortcut: historial de 6000 respuestas, subir si hiciera falta
    if (q.pool === 'p' && (!ok || state.srs['q:' + q.id])) schedule(state, 'q:' + q.id, ok, now);
  }

  const latest = state => { const m = {}; for (const r of state.log) m[r.id] = r; return m; };
  const due = (state, prefix, now) => Object.keys(state.srs).filter(k => k.startsWith(prefix) && state.srs[k].due <= now);

  function band(p) {
    return p < 60 ? 'Reaprender' : p < 80 ? 'Insuficiente' : p < 90 ? 'Bien, consolidar' : p < 95 ? 'Alto' : 'Excelente';
  }

  function topicStats(state, topic) {
    const qs = topic.q.filter(q => q.pool === 'p'), last = latest(state);
    const seen = qs.filter(q => last[q.id]);
    const ok = seen.filter(q => last[q.id].ok).length;
    const tests = state.tests.filter(t => t.topic === topic.id);
    // Dominado: aprobar las formas A y B (preguntas distintas) en días distintos.
    const good = tests.filter(t => t.pct >= PASS);
    const mastered = good.some(a => a.form === 'A' && good.some(b => b.form === 'B' && dayOf(a.d) !== dayOf(b.d)));
    return { total: qs.length, seen: seen.length, ok, pct: seen.length ? Math.round(ok / seen.length * 100) : null,
      pending: seen.length - ok, tests, mastered };
  }

  function nextForm(state, topicId) {
    const t = state.tests.filter(x => x.topic === topicId);
    const passed = f => t.some(x => x.form === f && x.pct >= PASS);
    if (!passed('A')) return 'A';
    return 'B';
  }
  function testBlockedToday(state, topicId, now) {
    const t = state.tests.filter(x => x.topic === topicId);
    return t.some(x => dayOf(x.d) === dayOf(now));
  }

  // Conceptos con errores que siguen abiertos (última respuesta mal).
  function openErrors(state, topics) {
    const last = latest(state), out = [];
    for (const t of topics) {
      const by = {};
      for (const q of t.q) if (last[q.id] && !last[q.id].ok && q.pool === 'p') (by[q.c] = by[q.c] || []).push({ q, given: last[q.id].g });
      for (const c of Object.keys(by)) out.push({ topic: t, c, items: by[c] });
    }
    return out.sort((a, b) => b.items.length - a.items.length);
  }
  const failsOf = (state, topic, c) => {
    const ids = new Set(topic.q.filter(q => q.c === c).map(q => q.id));
    return state.log.filter(r => ids.has(r.id) && !r.ok).length;
  };

  function recommend(state, topics, now) {
    const dueW = due(state, 'w:', now).length, dueQ = due(state, 'q:', now).length;
    if (dueQ) return { go: 'review', text: `Repasá ${dueQ} ${dueQ === 1 ? 'pregunta que fallaste' : 'preguntas que fallaste'}`, why: 'Ya pasó el tiempo justo para ver si te quedó.' };
    const e = openErrors(state, topics).find(x => x.items.length >= 2);
    if (e) return { go: `concept/${e.topic.id}/${e.c}`, text: `Aclarar: ${e.topic.concepts[e.c].name}`, why: `Tenés ${e.items.length} errores del mismo concepto.` };
    if (dueW) return { go: 'cards', text: `Repasá ${dueW} ${dueW === 1 ? 'palabra' : 'palabras'}`, why: 'Les toca repaso hoy.' };
    for (const t of topics) {
      const s = topicStats(state, t);
      if (s.seen && s.seen < s.total) return { go: 'practice/' + t.id, text: `Seguí con ${t.title}`, why: `Vas ${s.seen} de ${s.total} ejercicios.` };
      if (s.seen && s.pct < 80) return { go: 'topic/' + t.id, text: `Volvé a ver ${t.title}`, why: `Estás en ${s.pct}%: ${band(s.pct).toLowerCase()}.` };
      if (s.seen === s.total && !s.mastered && !testBlockedToday(state, t.id, now)) return { go: 'test/' + t.id, text: `Evaluación de ${t.title}`, why: 'Terminaste la práctica. Falta comprobar que te quedó.' };
    }
    const fresh = topics.find(t => !topicStats(state, t).seen);
    if (fresh) return { go: 'topic/' + fresh.id, text: `Empezá ${fresh.title}`, why: 'Es el próximo tema sin ver.' };
    if (topics.every(t => topicStats(state, t).mastered)) return { go: 'mocks', text: 'Hacé un simulacro', why: 'Tenés todos los temas dominados.' };
    return { go: 'vocab', text: 'Repasá vocabulario', why: 'Ya hiciste las evaluaciones de hoy. La próxima es mañana.' };
  }

  const api = { DAY, STEPS, PASS, dayOf, norm, grade, diagnose, emptyState, validState, schedule, record, latest, due, band, topicStats, nextForm, testBlockedToday, openErrors, failsOf, recommend };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.Engine = api;
})(typeof window !== 'undefined' ? window : globalThis);
