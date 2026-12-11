#!/usr/bin/env node
/* Sestaví IZP/IZP_archiv.html: archiv skutečných zkoušek IZP s řešeními krok za krokem.
   Zdroje: tools/src/archiv_data.js (výběr úloh, rozbory, úlohy bez kódu) a úlohy z kapitol
   (zadání, vzorové řešení, postup z tools/src/reseni_NN.js). Spouštět z kořene repozitáře
   až po python3 IZP/tools/sestav.py:   node IZP/tools/archiv.js */
const fs = require('fs'), path = require('path');
const D = path.join(__dirname, '..');
const ENG = fs.readFileSync(path.join(__dirname, 'jadro.js'), 'utf8');
const A = require('./src/archiv_data.js');
const S = require('./src/archiv_starsi.js');
const stub = new Proxy(function () {}, {get: (t, k) => k === Symbol.toPrimitive ? () => '' : stub, apply: () => stub, construct: () => stub});
const CH = fs.readdirSync(path.join(D, 'kapitoly')).filter(f => /^IZP_\d\d_.*\.html$/.test(f)).sort();
const chFile = c => CH.find(f => f.startsWith('IZP_' + String(c).padStart(2, '0') + '_'));
const chTitle = c => { const s = fs.readFileSync(path.join(D, 'kapitoly', chFile(c)), 'utf8'); const m = /<title>(.*?)<\/title>/.exec(s); return m ? m[1].replace(/^IZP\s*\d*\s*·\s*/, '') : 'kapitola ' + c; };
/* jádro (hlC, codeBlock) a data kapitoly ve stejném prostoru jako v prohlížeči */
function load(c) {
  const s = fs.readFileSync(path.join(D, 'kapitoly', chFile(c)), 'utf8');
  const re = /<script([^>]*)>([\s\S]*?)<\/script>/g; let m; const data = [];
  while ((m = re.exec(s))) { const a = m[1].trim(); if ((a === '' || a === 'data-sbirka') && !m[2].includes('const MiniC=') && m[2].trim()) data.push(m[2]); }
  const window = {addEventListener() {}, dispatchEvent() {}, localStorage: {getItem() { return null; }, setItem() {}}};
  return new Function('window', 'document', 'localStorage', 'CustomEvent', ENG + '\n;' + data.join('\n') + ';window.__hl={hlC,codeBlock};return window;')(window, stub, window.localStorage, function () {});
}
const W = {}; const w = c => (W[c] = W[c] || load(c));
const {hlC, codeBlock} = w(1).__hl;
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const getSpec = (c, id) => { const x = w(c); const s = [...(x.FILL_SPECS || []), ...(x.SBIRKA || [])].find(q => q.id === id); if (!s) throw new Error('chybí ' + c + '/' + id); return s; };
const getOrder = (c, id) => (w(c).ORDER_SPECS || []).find(q => q.id === id);
const getTrace = (c, id) => (w(c).TRACE_SPECS || []).find(q => q.id === id);
const href = (c, anchor) => `kapitoly/${chFile(c)}${anchor ? '#' + anchor : ''}`;
const stepsHTML = (steps, chyba, papir) => (steps && steps.length ? `<ol class="kroky">${steps.map(x => `<li>${x}</li>`).join('')}</ol>` : '') +
  (chyba ? `<div class="box past"><div class="lbl">Typická chyba</div>${chyba}</div>` : '') +
  (papir ? `<div class="box postup"><div class="lbl">Na papíře za plné body</div>${papir}</div>` : '');

function taskCode(spec, withSol) {
  const B = spec.blanks || []; const parts = spec.code.replace(/^\n+|\s+$/g, '').split(/⟦(\d+)⟧/);
  let s = '';
  for (let i = 0; i < parts.length; i++) {
    if (i % 2 === 0) { s += hlC(parts[i]); continue; }
    const b = B[+parts[i]];
    if (withSol) s += '<mark>' + hlC(b.sol) + '</mark>';
    else if (b.init) s += hlC(b.init);
    else if (b.area) s += '<span class="blankbox area">    // sem doplň kód</span>';
    else s += `<span class="blankbox">${'&nbsp;'.repeat(Math.max(3, Math.min(14, (b.sol || '').length)))}</span>`;
  }
  return `<pre class="code"><code>${s}</code></pre>`;
}

let nTasks = 0;
function renderTask(ex, t) {
  nTasks++;
  const it = t.it || ['k', t.k]; let title, body = '', sol = '', link = '', ch, rozbor = t.rozbor;
  if (it[0] === 'k') {
    const X = S.XS[it[1]]; title = X.title; ch = X.ch; rozbor = rozbor || X.rozbor;
    body = (X.note ? `<p class="muted" style="font-size:14.5px">${X.note}</p>` : '') + `<div class="ftask">${X.q}</div>` + (X.code ? codeBlock(X.code) : '');
    sol = (X.sol ? `<div class="lbl2">Vzorové řešení</div>${codeBlock(X.sol)}` : '') + stepsHTML(X.steps, X.chyba, X.papir);
    link = `<a class="try" href="${href(ch, 'procvic')}">Procvičit v kapitole ${ch} →</a>`;
  } else if (it[0] === 'f') {
    const s = getSpec(it[1], it[2]); ch = it[1]; title = s.title;
    body = (s.task ? `<div class="ftask">${s.task}</div>` : '') + taskCode(s, false);
    sol = `<div class="lbl2">Vzorové řešení</div>${taskCode(s, true)}${s.expl ? `<div class="fexpl">${s.expl}</div>` : ''}` + stepsHTML(s.steps, s.chyba, s.papir);
    const sb = /^s\d+$/.test(it[2]);
    link = `<a class="try" href="${href(ch, sb ? 'u-' + it[2] : it[2])}">Vyřešit s automatickou kontrolou →</a>`;
  } else if (it[0] === 'o') {
    const o = getOrder(it[1], it[2]); ch = it[1]; title = 'Postup ladění: seřaď aktivity';
    body = `<div class="ftask">${o.task.replace(/Klikáním[^.]*\.[^.]*\.[^.]*\./, '').trim()}</div><ul class="olist2">${o.items.map(x => `<li>${x}</li>`).join('')}</ul>`;
    sol = `<div class="lbl2">Vzorové pořadí</div><ol class="kroky">${o.model.map(i => `<li>${o.items[i]}</li>`).join('')}</ol><div class="fexpl">${o.expl}</div>` +
      stepsHTML(null, null, 'Ke každé vybrané aktivitě krátké „proč“ (vyvolat chybu, pozorovat, ověřit). Zbytečné aktivity vynech, za každou navíc se strhává.');
    link = `<a class="try" href="${href(ch, 'procvic')}">Seřadit interaktivně →</a>`;
  } else {
    const X = A.X[it[1]]; title = X.title; ch = it[1] === 'parts' ? 9 : it[1] === 'rekfoo' ? 6 : 4;
    body = (X.note ? `<p class="muted" style="font-size:14.5px">${X.note}</p>` : '') + `<div class="ftask">${X.q}</div>` + (X.code ? codeBlock(X.code) : '');
    sol = stepsHTML(X.steps, X.chyba, X.papir);
    if (X.trace) { const tr = getTrace(X.trace[0], X.trace[1]); if (tr) link = `<a class="try" href="${href(X.trace[0], 'viz')}">Krokovat kód řádek po řádku →</a>`; }
    else link = `<a class="try" href="IZP_trenazer_zkousky.html#dril">Procvičit v trenažéru →</a>`;
  }
  const pts = t.pts ? `<span class="badge">${t.pts} b</span>` : '';
  return `<div class="atask" id="${ex.id}-${t.n}${t.pts === 0 ? 'b' : ''}">
  <div class="ahead"><span class="anum">Úloha ${t.n}</span><b>${title}</b>${pts}<a class="badge src" href="${href(ch)}">kap. ${ch} · ${chTitle(ch)}</a></div>
  <div class="rozbor"><span class="lbl3">Co se testuje</span> ${rozbor}</div>
  ${body}
  <details class="asol"><summary>Řešení krok za krokem</summary><div>${sol}</div></details>
  <div class="arow">${link}</div>
</div>`;
}

/* četnost typů úloh napříč termíny */
const typRows = A.TYPY.map(([n, name, pts, ch]) => `<tr><td>${n}</td><td>${name}</td><td>${pts} b</td><td><a href="${href(ch)}">kap. ${ch}</a></td><td>${A.EXAMS.filter(e => !e.id.startsWith('pulsem')).map(e => { const t = e.tasks.find(x => (x.typ || x.n) === n && x.pts !== 0); return t ? `<a href="#${e.id}-${t.n}">${e.name.replace(/Zkouška |Ukázka zkoušky /, '').replace(/ \(.*\)/, '').replace(', ', ' ')}</a>` : ''; }).filter(Boolean).join(' · ')}</td></tr>`).join('');

const sections = A.EXAMS.map((e, i) => `<section id="${e.id}">
  <h2><span class="num">${String(i + 2).padStart(2, '0')}</span>${e.name}</h2>
  <p class="muted">${e.note}</p>
  <div class="toc">${e.tasks.filter(t => t.pts !== 0).map(t => `<a href="#${e.id}-${t.n}">${t.n}</a>`).join('')}<a class="go" href="IZP_trenazer_zkousky.html#banka">celé na čas v trenažéru →</a></div>
  ${e.tasks.map(t => renderTask(e, t)).join('\n')}
</section>`).join('\n');
const nOld = S.STARSI.reduce((a, e) => a + e.tasks.length, 0);
const oldSections = `<section id="starsi">
  <h2><span class="num">${String(A.EXAMS.length + 2).padStart(2, '0')}</span>Starší zkoušky 2013–2023 (jiný formát)</h2>
  <p class="muted">Do roku 2023 měla zkouška 10 úloh za 50 bodů: zhruba polovina teorie (definice z přednášek) a polovina kódu (hodnoty výrazů, výpis rekurze, matice, seznam). Dnešní zkouška teorii skoro nezkouší, ale kódové úlohy jsou stejného druhu a dobře se na nich trénuje. Většina zadání je z fotek <b>oficiálního vzorového řešení</b>, všechny výstupy kódu jsou ověřené překladem.</p>
  <div class="box tip"><div class="lbl">Na co se zaměřit</div>Pro dnešní zkoušku mají největší cenu úlohy s maticí (diagonály, meze cyklů), se seznamem (průchod, minimum, počítání) a s výpisem rekurze. Teorii projdi rychle: výrazy typu <code>x++</code>, <code>&amp;</code> proti <code>&amp;&amp;</code> nebo <code>switch</code> s <code>continue</code> se hodí i k úloze 1 a 6.</div>
  <div class="toc">${S.STARSI.map(e => `<a href="#${e.id}">${e.name.replace('Zkouška ', '').replace(/ \(.*\)/, '').replace('Další úlohy 2013–2024 z přepisů studentů', 'další úlohy')}</a>`).join('')}</div>
</section>
` + S.STARSI.map(e => `<section id="${e.id}">
  <h2 style="font-size:1.35em">${e.name}</h2>
  <p class="muted">${e.note}</p>
  <div class="toc">${e.tasks.map(t => `<a href="#${e.id}-${t.n}">${t.n}</a>`).join('')}</div>
  ${e.tasks.map(t => renderTask(e, t)).join('\n')}
</section>`).join('\n');

const tr = fs.readFileSync(path.join(D, 'IZP_trenazer_zkousky.html'), 'utf8');
const css = /<style>([\s\S]*?)<\/style>/.exec(tr)[1];
const extra = `
.atask{background:var(--card);border:1px solid var(--line);border-radius:16px;padding:16px 20px;margin:16px 0}
.ahead{display:flex;flex-wrap:wrap;gap:8px 10px;align-items:center;margin-bottom:8px}
.ahead .badge{margin:0}.ahead a.badge{text-decoration:none}
.anum{font-size:12.5px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:var(--def);background:rgba(122,162,247,.12);border-radius:99px;padding:2px 10px}
.rozbor{font-size:15.5px;color:var(--muted);margin:4px 0 10px}.lbl3{font-weight:700;color:var(--tip);font-size:12.5px;letter-spacing:.06em;text-transform:uppercase;margin-right:4px}
.ftask{margin:8px 0}
.blankbox{display:inline-block;min-width:3ch;border-bottom:2px dashed var(--tip);color:transparent}.blankbox.area{display:block;color:var(--muted);border:1px dashed var(--tip);border-radius:6px;padding:4px 6px;margin:2px 0}
pre.code mark{background:rgba(158,206,106,.16);color:inherit;border-radius:4px;padding:0 2px}
details.asol{margin:12px 0 4px;border:1px solid var(--line);border-radius:12px;background:var(--card2)}
details.asol>summary{cursor:pointer;padding:10px 14px;font-weight:700;color:var(--postup)}
details.asol>div{padding:2px 16px 12px}
.lbl2{color:var(--postup);font-weight:700;font-size:12.5px;letter-spacing:.08em;text-transform:uppercase;margin:10px 0 4px}
ol.kroky{margin:.5em 0;padding-left:1.5em}ol.kroky>li{margin:.55em 0;line-height:1.55}ol.kroky>li::marker{color:var(--postup);font-weight:700}
.fexpl{margin:8px 0;color:var(--text)}
.arow{display:flex;justify-content:flex-end}.try{font-size:14.5px}
.toc{display:flex;flex-wrap:wrap;gap:6px;margin:6px 0 4px;align-items:center}.toc a{border:1px solid var(--line);border-radius:99px;padding:3px 11px;text-decoration:none;font-size:14px}.toc a.go{border:none;margin-left:auto}
ul.olist2{columns:2;font-size:15px}@media (max-width:700px){ul.olist2{columns:1}}
table.t{border-collapse:collapse;width:100%;font-size:15px}table.t td,table.t th{border-bottom:1px solid var(--line);padding:6px 8px;text-align:left;vertical-align:top}
@media print{details.asol{border:none}details.asol>div{display:block!important}.arow,.toc,.topbar{display:none}}
`;
const nav = A.EXAMS.map(e => `<a href="#${e.id}">${e.name.replace('Zkouška ', '').replace('Ukázka zkoušky 2025 (oficiální)', 'Ukázka 2025').replace('Půlsemestrální test 2025', 'Půlsemestrálka').replace(/ \(.*\)/, '')}</a>`).join('');
const html = `<!DOCTYPE html>
<html lang="cs">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>IZP · Archiv zkoušek s řešeními</title>
<meta name="description" content="Archiv skutečných zkoušek IZP (VUT FIT) 2013–2026 a ukázky 2025: každá úloha se zadáním, rozborem, vzorovým řešením v C a postupem krok za krokem.">
<style>${css}${extra}</style>
</head>
<body>
<div class="topbar"><span class="brand">IZP · Archiv zkoušek</span><a href="#uvod">Úvod</a>${nav}<a href="#starsi">Starší 2013–23</a><a href="IZP_trenazer_zkousky.html">Trenažér</a><a href="index.html">← Přehled IZP</a></div>
<main class="tr">
<section id="uvod" class="wrap" style="max-width:none">
  <div class="hero">
    <span class="badge">IZP · archiv</span><span class="badge">${A.EXAMS.length} zadání · ${A.EXAMS.reduce((a, e) => a + e.tasks.length, 0)} úloh</span><span class="badge">+ starší 2013–2023: ${nOld} úloh</span>
    <h1>Archiv zkoušek s řešeními</h1>
    <p>Všechna dostupná zadání závěrečné zkoušky IZP z let 2024–2026, oficiální ukázka 2025 a půlsemestrální test. Pod nimi jsou <a href="#starsi">starší zkoušky 2013–2023</a> ve dřívějším formátu, většinou s oficiálním vzorovým řešením. U každé úlohy je <b>rozbor</b> (co se testuje a kde je past), <b>vzorové řešení</b> s vyznačeným doplněným kódem a <b>postup krok za krokem</b> s typickou chybou a tím, co musí být na papíře vidět.</p>
    <h3 style="margin-top:1em">Jak archiv používat</h3>
    <ul>
      <li><b>Nejdřív sám.</b> Přečti zadání, napiš řešení na papír nebo do kapitoly (odkaz „Vyřešit s automatickou kontrolou“) a teprve pak rozbal řešení. Vybavování z hlavy si mozek pamatuje mnohem líp než přečtený postup.</li>
      <li><b>Porovnej postup, ne jen výsledek.</b> Body se dávají i za částečně správný kód: ošetřený NULL, správný směr cyklu, správné meze.</li>
      <li><b>Jednu celou zkoušku na čas</b> si dej v <a href="IZP_trenazer_zkousky.html">trenažéru</a> (90 minut, automatické bodování). Archiv je na rozbor po ní.</li>
    </ul>
    <p class="muted" style="font-size:14px">Zadání 2024–2026 jsou z přepisů studentů. Typy úloh a kód jsou spolehlivé, drobné formulace se od originálu mohou lišit, a kde se přesné znění nedochovalo, je to u úlohy napsané. Body u termínů 2024–2026 jsou podle rozložení v oficiální ukázce.</p>
  </div>
</section>
<section id="typy">
  <h2><span class="num">01</span>Kostra zkoušky: 8 typů úloh</h2>
  <p class="muted">Ve všech termínech 2024–2026 se opakuje stejná kostra. Když umíš každý typ, nepřekvapí tě žádné zadání.</p>
  <table class="t"><tr><th>#</th><th>Typ úlohy</th><th>Body</th><th>Kapitola</th><th>V archivu</th></tr>${typRows}</table>
  <div class="box tip" style="margin-top:14px"><div class="lbl">Taktika na 90 minut</div>Nejdřív úlohy 7 a 8 (10 b skoro bez psaní kódu), pak krátké výrazy 1 a 6. Zbytek času na 2, 3, 4 a 5. Úloha 5 se seznamem má 10 b: i neúplné řešení s ošetřeným NULL a správným průchodem dostane část bodů. Žádnou úlohu nenechávej prázdnou.</div>
</section>
${sections}
${oldSections}
</main>
<script src="../postup.js" data-page="IZP/archiv"></script>
</body>
</html>
`;
fs.writeFileSync(path.join(D, 'IZP_archiv.html'), html);
/* odkazy z kapitol: box „Ze skutečných zkoušek“ na začátku sekce Doplň kód (idempotentní) */
const byCh = {};
for (const e of A.EXAMS) for (const t of e.tasks) {
  const it = t.it; const c = it[0] === 'x' ? (it[1] === 'parts' ? 9 : it[1] === 'rekfoo' ? 6 : 4) : it[1];
  const title = it[0] === 'f' ? getSpec(it[1], it[2]).title : it[0] === 'o' ? 'postup ladění' : A.X[it[1]].title;
  (byCh[c] = byCh[c] || []).push(`<a href="../IZP_archiv.html#${e.id}-${t.n}${t.pts === 0 ? 'b' : ''}">${e.name.replace(/ \(.*\)/, '')}, úl. ${t.n}</a>: ${title}`);
}
const byChOld = {}; const seenK = new Set();
for (const e of S.STARSI) for (const t of e.tasks) {
  if (seenK.has(t.k)) continue; seenK.add(t.k); const X = S.XS[t.k];
  (byChOld[X.ch] = byChOld[X.ch] || []).push(`<a href="../IZP_archiv.html#${e.id}-${t.n}">${X.title}</a>`);
}
for (const f of CH) {
  const c = +f.slice(4, 6); const p = path.join(D, 'kapitoly', f); let s = fs.readFileSync(p, 'utf8');
  const list = byCh[c] || [], old = byChOld[c] || [];
  const box = (list.length || old.length) ? `<div class="box tip"><div class="lbl">Ze skutečných zkoušek</div><p style="margin:.2em 0 .4em">Úlohy z této kapitoly, které padly u zkoušky. V <a href="../IZP_archiv.html">archivu</a> mají rozbor a řešení krok za krokem:</p>${list.length ? `<ul>${list.map(x => `<li>${x}</li>`).join('')}</ul>` : ''}${old.length ? `<p style="margin:.4em 0 .2em"><b>Starší zkoušky 2013–2023:</b> ${old.join(' · ')}</p>` : ''}</div>\n` : '';
  const s0 = '<!--archiv:odkaz-->', s1 = '<!--/archiv:odkaz-->';
  if (s.includes(s0)) s = s.replace(new RegExp(s0 + '[\\s\\S]*?' + s1), s0 + box + s1);
  else { const m = /<section id="procvic"[^>]*>\s*<h2>[\s\S]*?<\/h2>/.exec(s); if (m) s = s.slice(0, m.index + m[0].length) + s0 + box + s1 + s.slice(m.index + m[0].length); }
  fs.writeFileSync(p, s);
}

console.log(`IZP_archiv.html: ${A.EXAMS.length} + ${S.STARSI.length} zadání, ${nTasks} úloh, ${Math.round(html.length / 1024)} kB`);
