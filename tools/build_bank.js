#!/usr/bin/env node
/* Sestaví bank.js: banku karet pro Denní trénink (opakovani.html).
   Z každé kapitoly vezme:
     mc   otázky kvízu (initQuiz([...]) nebo window.QUIZ=[...])
     prob úlohy z Procvičování (.prob s rozbalovacím řešením)
     fact boxy z Taháku kapitoly (nadpis → obsah, aktivní vybavování)
     past boxy z Častých chyb (v čem je past → vysvětlení)
   Spouštěj z kořene repozitáře po každé změně obsahu kapitol:  node tools/build_bank.js
   Id karty je otisk textu otázky, takže úprava otázky založí novou kartu a stará zmizí. */
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = path.dirname(__dirname);
const SUBJ = ['ILG', 'IDM', 'IZP', 'IUS', 'IEL'];

function hash(x) { let h = 2166136261; for (let i = 0; i < x.length; i++) { h ^= x.charCodeAt(i); h = Math.imul(h, 16777619); } return (h >>> 0).toString(36); }
const strip = h => String(h || '').replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim();

/* najde konec JS literálu začínajícího na s[i] ('[' nebo '{'), přeskočí řetězce a komentáře */
function matchJs(s, i) {
  const open = s[i], close = open === '[' ? ']' : '}';
  let depth = 0, j = i;
  const stack = [];
  while (j < s.length) {
    const c = s[j];
    if (c === '/' && s[j + 1] === '/') { j = s.indexOf('\n', j); if (j < 0) return -1; continue; }
    if (c === '/' && s[j + 1] === '*') { j = s.indexOf('*/', j) + 2; continue; }
    if (c === '"' || c === "'") { j++; while (j < s.length && s[j] !== c) { if (s[j] === '\\') j++; j++; } j++; continue; }
    if (c === '`') { j++; let d = 0; while (j < s.length) { if (s[j] === '\\') { j += 2; continue; } if (s[j] === '`' && d === 0) break; if (s[j] === '$' && s[j + 1] === '{') { d++; j += 2; continue; } if (s[j] === '}' && d > 0) d--; j++; } j++; continue; }
    if (c === '[' || c === '{' || c === '(') { stack.push(c); }
    else if (c === ']' || c === '}' || c === ')') { stack.pop(); if (!stack.length) return j + 1; }
    j++;
  }
  return -1;
}

function quizArrays(src) {
  const out = [];
  const re = /(initQuiz\(\s*|window\.QUIZ\s*=\s*|const\s+Q\s*=\s*)\[/g;
  let m;
  while ((m = re.exec(src))) {
    const st = m.index + m[0].length - 1, en = matchJs(src, st);
    if (en < 0) continue;
    const lit = src.slice(st, en);
    if (!/\bq\s*:/.test(lit) || !/\bo\s*:/.test(lit)) continue;
    try {
      const arr = vm.runInNewContext('(' + lit + ')', { String, Math, Array, Object }, { timeout: 1000 });
      if (Array.isArray(arr)) out.push(...arr.filter(x => x && typeof x.q === 'string' && Array.isArray(x.o) && Number.isInteger(x.a)));
    } catch (e) { console.warn('  kvíz se nepodařilo načíst:', e.message.slice(0, 80)); }
  }
  return out;
}

/* vyřízne vyvážený element začínající na pozici i (<div ...> … </div>) */
function element(s, i) {
  const tag = /^<(\w+)/.exec(s.slice(i))[1];
  const re = new RegExp('<' + tag + '\\b|</' + tag + '>', 'g');
  re.lastIndex = i; let d = 0, m;
  while ((m = re.exec(s))) { if (m[0][1] === '/') { d--; if (!d) return [i, m.index + m[0].length]; } else d++; }
  return [i, s.length];
}
const inner = (s, a, b) => { const o = s.indexOf('>', a) + 1; const c = s.lastIndexOf('</', b); return s.slice(o, c); };
function elementsByClass(s, cls, from, to) {
  const res = [], re = new RegExp('<div class="' + cls + '[" ]', 'g');
  re.lastIndex = from || 0; let m;
  while ((m = re.exec(s)) && (!to || m.index < to)) { const [a, b] = element(s, m.index); res.push(s.slice(a, b)); re.lastIndex = b; }
  return res;
}
function section(s, id) {
  const m = new RegExp('<section\\b[^>]*\\bid="' + id + '"').exec(s); if (!m) return null;
  const [a, b] = element(s, m.index); return [a, b];
}
function boxParts(box) {
  const cls = (/class="box ([\w-]+)/.exec(box) || [])[1] || '';
  const body = inner(box, 0, box.length);
  const lm = /<div class="lbl">([\s\S]*?)<\/div>/.exec(body);
  const lbl = lm ? lm[1].trim() : '';
  const rest = lm ? body.replace(lm[0], '').trim() : body.trim();
  return { cls, lbl, rest };
}

const cards = [], seen = new Set(), stat = {};
function add(c) { if (seen.has(c.id)) return; seen.add(c.id); cards.push(c); stat[c.s] = stat[c.s] || { mc: 0, prob: 0, fact: 0, past: 0 }; stat[c.s][c.k]++; }

for (const s of SUBJ) {
  const dir = path.join(ROOT, s, 'kapitoly');
  if (!fs.existsSync(dir)) continue;
  for (const f of fs.readdirSync(dir).filter(f => /^[A-Z]{3}_\d\d_.*\.html$/.test(f)).sort()) {
    const ch = +/_(\d\d)_/.exec(f)[1];
    const src = fs.readFileSync(path.join(dir, f), 'utf8');
    const file = f.replace(/\.html$/, '');
    /* kvíz */
    quizArrays(src).forEach(q => add({ id: s + 'm' + hash(strip(q.q) + '|' + q.o.map(strip).join('|')), s, ch, k: 'mc', q: q.q + (q.code ? '<pre><code>' + String(q.code).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;') + '</code></pre>' : ''), o: q.o, a: q.a, e: q.e || '' }));
    /* procvičování */
    const pr = section(src, 'procvic');
    if (pr) for (const p of elementsByClass(src, 'prob', pr[0], pr[1])) {
      const qm = /<div class="q">/.exec(p); if (!qm) continue;
      const [qa, qb] = element(p, qm.index); let q = inner(p, qa, qb);
      const lv = /<span class="lvl (l\d)">([\s\S]*?)<\/span>/.exec(q); if (lv) q = q.replace(lv[0], '');
      const src2 = /<span class="badge src">([\s\S]*?)<\/span>/.exec(q); if (src2) q = q.replace(src2[0], '');
      const parts = []; const dr = /<details class="reveal"><summary>([\s\S]*?)<\/summary>/g; let dm;
      while ((dm = dr.exec(p))) { const [da, db] = element(p, dm.index); const body = p.slice(dm.index + dm[0].length, db).replace(/<\/details>\s*$/, '').trim().replace(/^<div>([\s\S]*)<\/div>$/, '$1'); parts.push([strip(dm[1]), body]); }
      if (!parts.length) continue;
      add({ id: s + 'p' + hash(strip(q)), s, ch, k: 'prob', q: q.trim(), lv: lv ? +lv[1][1] : 1, src: src2 ? strip(src2[1]) : '', r: parts });
    }
    /* tahák kapitoly */
    const sh = section(src, 'shrnuti');
    if (sh) { const gi = src.indexOf('class="sumgrid', sh[0]);
      if (gi > 0 && gi < sh[1]) for (const b of elementsByClass(src, 'box', gi, sh[1])) { const { cls, lbl, rest } = boxParts(b); if (!lbl || strip(rest).length < 8) continue;
        add({ id: s + 'f' + hash(file + '|' + strip(lbl)), s, ch, k: 'fact', t: cls, q: lbl, r: [['Tahák', rest]] }); } }
    /* pasti */
    const pa = section(src, 'pasti');
    if (pa) for (const b of elementsByClass(src, 'box past', pa[0], pa[1])) { const { lbl, rest } = boxParts(b); if (!lbl || strip(rest).length < 8) continue;
      add({ id: s + 'x' + hash(strip(lbl) + '|' + strip(rest).slice(0, 60)), s, ch, k: 'past', q: lbl.replace(/^\s*Past\s*[·:]\s*/i, ''), r: [['Proč je to past', rest]] }); }
  }
}
/* samostatné balíčky karet: SUBJ/SUBJ_karty.html, <script type="text/plain" id="karty-data">
   s řádky „kapitola¦typ¦otázka¦odpověď“. Id = SUBJ + 'q' + hash(strip(otázka)), stejně jako na stránce karet. */
for (const s of SUBJ) {
  const fp = path.join(ROOT, s, s + '_karty.html');
  if (!fs.existsSync(fp)) continue;
  const m = /<script\b[^>]*\bid="karty-data"[^>]*>([\s\S]*?)<\/script>/.exec(fs.readFileSync(fp, 'utf8'));
  if (!m) continue;
  for (const line of m[1].split(/\r?\n/)) {
    const f = line.split('¦'); if (f.length < 4) continue;
    const ch = parseInt(f[0], 10), q = f[2].trim(), a = f.slice(3).join('¦').trim();
    if (!ch || !q || !a) continue;
    add({ id: s + 'q' + hash(strip(q)), s, ch, k: 'fact', t: f[1].trim(), q, r: [['Odpověď', a]] });
  }
}
const json = JSON.stringify({ v: 1, built: new Date().toISOString().slice(0, 10), cards });
/* bank.js místo JSON: načte se i u stránek otevřených ze složky (file://), kde fetch nefunguje */
fs.writeFileSync(path.join(ROOT, 'bank.js'), '/* vygenerováno: node tools/build_bank.js */\nwindow.VUTFIT_BANK=' + json + ';\n');
for (const s in stat) console.log(s, JSON.stringify(stat[s]));
console.log(`bank.js: ${cards.length} karet, ${Math.round(fs.statSync(path.join(ROOT, 'bank.js')).size / 1024)} kB`);
