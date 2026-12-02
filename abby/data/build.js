/* Atajos para escribir preguntas. Los ids son fijos: no cambiar el primer argumento una vez publicado. */
(function (root) {
  'use strict';
  // id: p.. práctica | a../b.. evaluación A/B | m1../m2../m3.. simulacros (nunca aparecen en práctica)
  const B = (id, l, c, rest) => Object.assign({ id, l, c }, rest);
  const mc = (id, l, c, q, o, x) => B(id, l, c, { t: 'mc', q, o: o.map(v => Array.isArray(v) ? v : [v, '']), x });
  const gap = (id, l, c, q, a, x, bad) => B(id, l, c, { t: 'gap', q, a: [].concat(a), x, bad });
  const wf = (id, l, c, q, stem, a, x, bad) => B(id, l, c, { t: 'wf', q, stem, a: [].concat(a), x, bad });
  const kwt = (id, l, c, lead, q, key, a, x, bad) => B(id, l, c, { t: 'kwt', lead, q, key, a: [].concat(a), x, bad });
  const fix = (id, l, c, q, a, x) => B(id, l, c, { t: 'fix', q, a: [].concat(a), x });
  const tr = (id, l, c, q, a, x) => B(id, l, c, { t: 'tr', q, a: [].concat(a), x });
  const match = (id, l, c, q, pairs, x) => B(id, l, c, { t: 'match', q, pairs, x });
  const W = (en, ipa, cls, es, ex, exes, col, rel, note) => ({ en, ipa, cls, es, ex, exes, col, rel, note });
  const topic = (unit, id, kind, title, o) => Object.assign({ unit, id, kind, title, words: [] }, o, {
    q: o.q.map(q => Object.assign(q, { id: id + '-' + q.id, topic: id, pool: /^m\d/.test(q.id) ? q.id.slice(0, 2) : q.id[0] }))
  });
  // Formato corto: una línea por dato, la letra inicial dice qué es (ver HANDOFF.md).
const PO = ['p01','p02','p03','p04','p05','p06','p07','p08','p09','p10','p11','p12','p13','p14','p15','a01','a02','a03','a04','a05','b01','b02','b03','b04','b05','m1a','m1b','m2a','m2b','m3a','m3b'];
const list = [];
function load(text, first) {
  const out = []; let o, n, tab;
  const rich = s => s.replace(/~([^~]+)~/g, '<span class="no" lang="en">$1</span>').replace(/_([^_]+)_/g, '<span lang="en">$1</span>');
  const alts = s => s.split(' / ');
  const pair = s => s.split(' ; ').map(x => { const i = x.indexOf('='); return [x.slice(0, i).trim(), x.slice(i + 1).trim()]; });
  const end = () => { if (o) out.push(topic(o.u, o.id, o.kind, o.title, o.d)); };
  for (const raw of text.split('\n')) {
    const line = raw.trim(); if (!line) continue;
    const k = line[0], f = line.slice(2).split('|').map(s => s.trim());
    if (tab && k !== 'R') { o.d.lesson += '</table>'; tab = false; }
    if (k === '#') { end(); n = 0; o = { u: +f[0], id: f[1], kind: f[2], title: f[3], d: { lesson: '', concepts: {}, words: [], prod: {}, q: [] } }; continue; }
    const d = o.d, body = rich(line.slice(2)), div = (c, t) => { d.lesson += '<div class="' + c + '">' + t + body + '</div>'; };
    if (k === 'L') d.lesson += '<p>' + body + '</p>';
    else if (k === 'F') div('formula', '');
    else if (k === 'E') div('warn', '<b>Error frecuente:</b> ');
    else if (k === 'X') div('warn', '<b>Excepción:</b> ');
    else if (k === 'T') div('tip', '<b>Truco:</b> ');
    else if (k === 'H') { d.lesson += '<table><tr>' + f.map(x => '<th>' + x + '</th>').join('') + '</tr>'; tab = true; }
    else if (k === 'R') d.lesson += '<tr>' + f.map(x => '<td>' + rich(x) + '</td>').join('') + '</tr>';
    else if (k === 'C') d.concepts[f[0]] = { name: f[1], alt: rich(f[2]) };
    else if (k === 'P') d.prod.task = line.slice(2);
    else if (k === 'M') d.prod.model = line.slice(2);
    else if (k === 'K') d.prod.check = line.slice(2).split(' ; ');
    else if (k === 'W') d.words.push(W(...f));
    else {
      const id = PO[n], l = n < 15 ? Math.floor(n / 3) + 1 : 3, bad = s => s ? Object.fromEntries(pair(s)) : undefined; n++;
      if (k === 'm') d.q.push(mc(id, l, f[0], f[1], [f[2], ...pair(f[3])], f[4]));
      else if (k === 'g') d.q.push(gap(id, l, f[0], f[1], alts(f[2]), f[3], bad(f[4])));
      else if (k === 'w') d.q.push(wf(id, l, f[0], f[1], f[2], alts(f[3]), f[4], bad(f[5])));
      else if (k === 'k') d.q.push(kwt(id, l, f[0], f[1], f[2], f[3], alts(f[4]), f[5], bad(f[6])));
      else if (k === 'f') d.q.push(fix(id, l, f[0], f[1], alts(f[2]), f[3]));
      else if (k === 't') d.q.push(tr(id, l, f[0], f[1], alts(f[2]), f[3]));
      else if (k === 'p') d.q.push(match(id, l, f[0], f[3] || 'Uní cada par.', pair(f[1]), f[2]));
      else throw Error('línea rara: ' + line);
    }
  }
  end();
  const dest = typeof module !== 'undefined' && module.exports ? list : root.TOPICS;
  first ? dest.unshift(...out) : dest.push(...out);
}
const api = { load, list, mc, gap, wf, kwt, fix, tr, match, W, topic };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else { root.Build = api; root.TOPICS = []; }
})(typeof window !== 'undefined' ? window : globalThis);
