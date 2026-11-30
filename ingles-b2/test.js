// Correr: node ingles-b2/test.js
'use strict';
const assert = require('assert');
const E = require('./engine.js');
const html = require('fs').readFileSync(__dirname + '/index.html', 'utf8');
const B = require('./data/build.js');
const T = [...html.matchAll(/src="(data\/[^"]+)"/g)].map(m => m[1]).filter(f => !f.endsWith('build.js')).reduce((l, f) => {
  const m = require('./' + f); if (Array.isArray(m)) B.list.unshift(...m); return B.list;
}, []);
assert.equal(E.grade({ t: 'kwt', a: ['he has gone'] }, "he's gone"), true);
assert.equal(E.grade({ t: 'kwt', a: ['I had gone'] }, "I'd gone"), true);
const D = new Date(2030, 0, 10, 12).getTime();

const ids = new Set();
for (const t of T) {
  const by = k => t.q.filter(q => q.pool === k);
  assert.equal(by('p').length, 15, t.id);
  assert.equal(t.q.length, 31, t.id); assert(t.prod && t.prod.task && t.prod.model && t.prod.check.length, t.id + ' producción');
  for (const l of [1, 2, 3, 4, 5]) assert.equal(by('p').filter(q => q.l === l).length, 3, `${t.id} nivel ${l}`);
  for (const k of ['a', 'b']) assert.equal(by(k).length, 5, t.id + k);
  for (const k of ['m1', 'm2', 'm3']) assert.equal(by(k).length, 2, t.id + k);
  for (const c of Object.keys(t.concepts)) assert(by('p').some(q => q.c === c), `${t.id} sin práctica de ${c}`);
  for (const q of t.q) {
    assert(!ids.has(q.id), 'repetido ' + q.id); ids.add(q.id);
    assert(t.concepts[q.c], q.id + ' concepto'); assert(q.x, q.id + ' sin explicación');
    if (q.t === 'mc') {
      assert.equal(new Set(q.o.map(o => o[0])).size, q.o.length, q.id);
      q.o.slice(1).forEach(o => assert(o[1], q.id + ': falta por qué está mal ' + o[0]));
    } else if (q.t === 'match') assert.equal(new Set(q.pairs.map(p => p[1])).size, q.pairs.length, q.id);
    else {
      q.a.forEach(a => assert(E.grade(q, a), q.id));
      Object.keys(q.bad || {}).forEach(b => assert(!E.grade(q, b), `${q.id}: "${b}" es correcta y figura como error`));
    }
    if (['gap', 'wf', 'kwt'].includes(q.t)) assert.equal(q.q.split('___').length, 2, q.id);
    if (q.t === 'kwt') q.a.forEach(a => {
      assert(a.toLowerCase().split(' ').includes(q.key.toLowerCase()), `${q.id}: falta la palabra clave en "${a}"`);
      const n = a.split(' ').length; assert(n >= 2 && n <= 5, `${q.id}: ${n} palabras`);
    });
  }
  for (const w of t.words) for (const f of ['en', 'ipa', 'cls', 'es', 'ex', 'exes', 'col', 'rel', 'note']) assert(w[f], `${w.en} ${f}`);
}
const words = T.flatMap(t => t.words.map(w => w.en));
assert.equal(new Set(words).size, words.length, 'palabra repetida');

// Corrección
assert(E.grade({ t: 'tr', a: ["It's fine."] }, 'it is FINE'));
assert(E.grade({ t: 'tr', a: ["It didn't work"] }, 'It didn’t work'));
assert(!E.grade({ t: 'gap', a: ['so'] }, '  '));

// Repaso espaciado
const F = T.find(t => t.id === 'u4-fooddish');
let s = E.emptyState(); const q = F.q[0];
E.record(s, q, true, 0, D); assert.equal(E.due(s, 'q:', D + 99 * E.DAY).length, 0);
E.record(s, q, false, 1, D); assert.equal(E.due(s, 'q:', D).length, 0);
assert.equal(E.due(s, 'q:', D + E.DAY).length, 1);
E.record(s, q, true, 0, D); assert.equal(s.srs['q:' + q.id].box, 0, 'el mismo día no sube');
E.record(s, q, true, 0, D + E.DAY); assert.equal(s.srs['q:' + q.id].box, 1);

// Dominio: formas A y B, en días distintos
s = E.emptyState(); const id = F.id;
s.tests.push({ topic: id, form: 'A', pct: 100, d: D }, { topic: id, form: 'B', pct: 100, d: D + 1 });
assert(!E.topicStats(s, F).mastered);
s.tests.push({ topic: id, form: 'B', pct: 80, d: D + E.DAY }); assert(!E.topicStats(s, F).mastered);
s.tests.push({ topic: id, form: 'B', pct: 100, d: D + E.DAY }); assert(E.topicStats(s, F).mastered);

// Recomendación y validación
assert.equal(E.recommend(E.emptyState(), T, D).go, 'topic/' + T[0].id);
s = E.emptyState(); F.q.filter(x => x.c === 'meal' && x.pool === 'p').slice(0, 2).forEach(x => E.record(s, x, false, '', D));
assert.equal(E.recommend(s, T, D).go, `concept/${id}/meal`);
assert.equal(E.recommend(s, T, D + 2 * E.DAY).go, 'review');
assert(E.validState(E.emptyState()));
for (const bad of [null, {}, { v: 2 }, { ...E.emptyState(), log: [null] }, { ...E.emptyState(), srs: [] }]) assert(!E.validState(bad));
assert.deepEqual([59, 60, 80, 90, 95].map(E.band), ['Reaprender', 'Insuficiente', 'Bien, consolidar', 'Alto', 'Excelente']);
console.log(`OK: ${T.length} temas, ${ids.size} preguntas, ${words.length} palabras`);
