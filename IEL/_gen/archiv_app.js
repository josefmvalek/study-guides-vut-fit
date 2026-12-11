/* IEL · archiv zkoušek: karty úloh z EX (trenažér) + postupy z ARCH (archiv_data.py).
   Stav jen v tomto prohlížeči: localStorage „iel-archiv-v1“. Úlohy s hodnocením Ne / S chybou jdou do Postup.addMistake. */
(function(){
'use strict';
const KEY='iel-archiv-v1',DAYS=[1,3,7,16,35,80];
function load(){try{const d=JSON.parse(localStorage.getItem(KEY)||'{}');d.p=d.p||{};return d;}catch(e){return {p:{}};}}
let S=load();
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S));}catch(e){}};
const DAY=864e5,dayStart=t=>{const d=new Date(t);d.setHours(4,0,0,0);if(d.getTime()>t)d.setDate(d.getDate()-1);return d.getTime();};
const ORDER=['C','B','A','D','E','F','H'];
const norm=s=>String(s||'').replace(/\s*\(.*$/,'').trim();
const stripTags=h=>String(h).replace(/<svg[\s\S]*?<\/svg>/g,'').replace(/<figure[\s\S]*?<\/figure>/g,'').replace(/<div style="max-width[\s\S]*?<\/div>/g,'');

/* ---------- položky ---------- */
const ITEMS=[];
for(const k of ORDER){if(!EX[k])continue;let qs;try{qs=EX[k].make();}catch(e){console.error(e);continue;}
  qs.forEach((q,i)=>{const key=norm(q.src),a=ARCH.S[key]||{};
    ITEMS.push({id:'IELa'+k+(i+1),ex:k,exName:EX[k].name,n:i+1,key,q,a,typ:a.typ||'jine',ch:q.ch,
      pts:(q.rub||[]).reduce((s,r)=>s+r[1],0)});});}
const TYPN=Object.assign({jine:'Ostatní'},ARCH.TYPY);

/* ---------- hodnocení ---------- */
function grade(it,g){
  const now=Date.now(),o=S.p[it.id]||{b:0,n:0,h:[]};
  o.n++;o.g=g;o.lt=now;o.h=(o.h||[]).concat([g]).slice(-12);
  if(g===2)o.b=Math.min((o.b||0)+1,DAYS.length-1);else if(g===1)o.b=Math.max(0,(o.b||0)-1);else o.b=0;
  o.due=g===0?now+10*60e3:dayStart(now)+(g===1?1:DAYS[o.b])*DAY;
  S.p[it.id]=o;save();
  if(g<2&&window.Postup&&Postup.addMistake){try{Postup.addMistake({s:'IEL',ch:it.ch,src:'Archiv zkoušek',kind:'task',ln:'IEL/IEL_archiv.html#u='+it.id,
    ti:`zk. ${it.exName}, otázka ${it.n}: ${it.q.t}`,q:stripTags(it.q.task),sol:(it.a.steps||[]).join('<br>')+'<br>'+(it.q.sol?stripTags(it.q.sol):'')});}catch(e){}}
  refreshStats();
}
const mastery=it=>{const o=S.p[it.id];if(!o)return 0;return o.g===2?(o.b>=2?3:2):o.g===1?2:1;};

/* ---------- karta ---------- */
function ansHTML(q){const f=(q.fields||[]);if(!f.length)return '';
  return '<table class="t" style="margin:.3em 0"><tr><th>Políčko</th><th>Správně</th></tr>'+f.map(x=>`<tr><td>${esc(x.l)}</td><td>${esc(showAns(x))}</td></tr>`).join('')+'</table>';}
function card(it,ctx){
  const q=it.q,a=it.a,o=S.p[it.id];
  const st=(a.steps||[]).map((s,i)=>`<div class="stp" data-n="${i+1}">${s}</div>`).join('');
  const rub=(q.rub||[]).map(r=>`<li>${r[0]} <span class="muted">(${r[1]} b)</span></li>`).join('');
  const stamp=o?`${['✗','~','✓'][o.g]} ${o.n}×`:'nové';
  return `<div class="pc${o?(o.g===2?' done':o.g===0?' failed':''):''}" id="${ctx}${it.id}" data-id="${it.id}">
  <span class="stamp">${stamp}</span>
  <div class="meta"><span class="badge">zk. ${esc(it.exName)}</span><span class="badge">otázka ${it.n}</span><span class="badge star">${esc(TYPN[it.typ]||'')}</span><span class="src">${chl(it.ch)} · ${it.pts||11} b</span></div>
  <h3 style="margin:.2em 0 .4em">${esc(q.t)}</h3>
  ${q.src&&q.src!==it.key?`<div class="note">${esc(q.src.replace(it.key,'').replace(/^\s*\(|\)\s*$/g,''))}</div>`:''}
  <div class="qq">${q.task}</div>
  <div class="acts">${a.hint?'<button data-a="hint">Nápověda</button>':''}${st?'<button data-a="next">Další krok</button><button data-a="all">Celý postup</button>':''}<button data-a="res">Výsledek a bodování</button></div>
  ${a.hint?`<div class="hint"><div class="lbl">Nápověda</div>${a.hint}</div>`:''}
  <div class="steps2">${st}</div>
  <div class="resb"><div class="lbl">Výsledek (odpovědní tabulka)</div>${ansHTML(q)}${q.sol?`<div style="margin-top:6px">${q.sol}</div>`:''}</div>
  <div class="rub2"><div class="lbl">Bodování</div><ul>${rub}</ul>${a.pozor?`<div class="pst"><b>Typická chyba:</b> ${a.pozor}</div>`:''}</div>
  <div class="grade"><span class="gq">Jak to šlo?</span><button class="g0" data-g="0">Ne</button><button class="g1" data-g="1">S chybou</button><button class="g2" data-g="2">Ano, celé</button><span class="gfb"></span></div>
</div>`;}
function bind(root){
  root.querySelectorAll('.pc').forEach(c=>{if(c._b)return;c._b=1;const it=ITEMS.find(x=>x.id===c.dataset.id);
    const on=sel=>{const e=c.querySelector(sel);if(e)e.classList.add('on');};
    const showGrade=()=>c.querySelector('.grade').classList.add('on');
    c.querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>{const a=b.dataset.a;
      if(a==='hint')on('.hint');
      if(a==='next'){const n=c.querySelector('.stp:not(.on)');if(n){n.classList.add('on');}if(!c.querySelector('.stp:not(.on)')){b.disabled=true;on('.resb');on('.rub2');showGrade();}}
      if(a==='all'){c.querySelectorAll('.stp').forEach(s=>s.classList.add('on'));on('.resb');on('.rub2');showGrade();}
      if(a==='res'){on('.resb');on('.rub2');showGrade();}
    });
    c.querySelectorAll('[data-g]').forEach(b=>b.onclick=()=>{const g=+b.dataset.g;grade(it,g);
      c.classList.toggle('done',g===2);c.classList.toggle('failed',g===0);
      c.querySelector('.gfb').textContent=['Vrátí se za 10 minut a uložil jsem ji do Opakování.','Vrátí se zítra.','Výborně, další opakování za '+DAYS[S.p[it.id].b]+' dní.'][g];
      const o=S.p[it.id];c.querySelector('.stamp').textContent=`${['✗','~','✓'][o.g]} ${o.n}×`;});
  });
  drawSchIn(root);renderMath(root);
}

/* ---------- seznam s filtry ---------- */
let fEx='*',fTyp='*';
function chips(){
  const exs=[['*','Všechny zkoušky',ITEMS.length]].concat(ORDER.filter(k=>EX[k]).map(k=>[k,EX[k].name.replace(/\s*\(.*$/,''),ITEMS.filter(i=>i.ex===k).length]));
  $('#fEx').innerHTML=exs.map(([k,n,c])=>`<span class="chip${fEx===k?' sel':''}" data-k="${k}">${esc(n)} <span class="n">${c}</span></span>`).join('');
  const typs=[['*','Všechny typy',ITEMS.length]].concat(Object.keys(TYPN).map(k=>[k,TYPN[k],ITEMS.filter(i=>i.typ===k).length]).filter(x=>x[2]));
  $('#fTyp').innerHTML=typs.map(([k,n,c])=>{const its=ITEMS.filter(i=>k==='*'||i.typ===k),m=its.length?Math.min(...its.map(mastery)):0;
    return `<span class="chip${fTyp===k?' sel':''}" data-k="${k}">${k==='*'?'':`<span class="dot m${m}"></span>`}${esc(n)} <span class="n">${c}</span></span>`;}).join('');
  $$('#fEx .chip').forEach(c=>c.onclick=()=>{fEx=c.dataset.k;render();});
  $$('#fTyp .chip').forEach(c=>c.onclick=()=>{fTyp=c.dataset.k;render();});
}
function render(){
  chips();
  const its=ITEMS.filter(i=>(fEx==='*'||i.ex===fEx)&&(fTyp==='*'||i.typ===fTyp));
  let h='',last='';
  for(const it of its){if(it.ex!==last){last=it.ex;h+=`<h3 style="margin-top:26px">Zkouška ${esc(it.exName)}</h3>`;}h+=card(it,'l');}
  $('#list').innerHTML=h||'<div class="empty">Žádná úloha neodpovídá filtru.</div>';bind($('#list'));
}

/* ---------- denní dávka ---------- */
function dose(){
  const now=Date.now(),due=[],fresh=[];
  for(const it of ITEMS){const o=S.p[it.id];if(!o)fresh.push(it);else if(o.due<=now)due.push(it);}
  due.sort((a,b)=>S.p[a.id].due-S.p[b.id].due);shuffle(fresh);
  const pick=[],used=new Set(),keys=new Set();
  for(const pool of [due,fresh,shuffle(ITEMS.slice())])for(const it of pool){if(pick.length>=3)break;if(used.has(it.typ)||keys.has(it.key))continue;pick.push(it);used.add(it.typ);keys.add(it.key);}
  $('#doseInfo').textContent=`K opakování dnes: ${due.length} · nepočítané: ${fresh.length}`;
  $('#doseBox').innerHTML=pick.map(it=>card(it,'d')).join('');bind($('#doseBox'));
}

/* ---------- přehled ---------- */
function refreshStats(){
  const tot=ITEMS.length,seen=ITEMS.filter(i=>S.p[i.id]).length,ok=ITEMS.filter(i=>mastery(i)>=3).length,now=Date.now(),due=ITEMS.filter(i=>S.p[i.id]&&S.p[i.id].due<=now).length;
  $('#kpi').innerHTML=`<div><b>${tot}</b><span>úloh v archivu</span></div><div><b>${seen}</b><span>spočítaných</span></div><div><b>${ok}</b><span>jistých (2× správně)</span></div><div><b>${due}</b><span>k opakování dnes</span></div>`;
  let h='<div class="hd">Typ úlohy</div><div class="hd">Úloh</div><div class="hd">Stav</div><div></div>';
  for(const k of Object.keys(TYPN)){const its=ITEMS.filter(i=>i.typ===k);if(!its.length)continue;
    const a=its.filter(i=>mastery(i)>=3).length,b=its.filter(i=>mastery(i)===2).length,c=its.filter(i=>mastery(i)===1).length,n=its.length;
    h+=`<div>${esc(TYPN[k])}</div><div class="fr">${n}</div><div class="bar"><i class="a" style="width:${100*a/n}%"></i><i class="b" style="width:${100*b/n}%"></i><i class="c" style="width:${100*c/n}%"></i></div><div><button data-t="${k}">Procvičit</button></div>`;}
  $('#mast').innerHTML=h;
  $$('#mast [data-t]').forEach(b=>b.onclick=()=>{fTyp=b.dataset.t;fEx='*';render();document.getElementById('zkousky').scrollIntoView();});
  $('#hStat').textContent=`${Object.keys(EX).filter(k=>ORDER.includes(k)).length} zkoušek, ${tot} úloh`;
}

window.PAGE_INIT=()=>{
  $('#doseNew').onclick=dose;
  render();dose();refreshStats();
  const t=location.hash.match(/^#typ=(\w+)/);
  if(t&&TYPN[t[1]]){fTyp=t[1];render();setTimeout(()=>document.getElementById('zkousky').scrollIntoView(),50);}
  const m=location.hash.match(/^#u=(\w+)/);
  if(m){const it=ITEMS.find(i=>i.id===m[1]);if(it){fEx=it.ex;fTyp='*';render();const el=document.getElementById('l'+it.id);if(el)setTimeout(()=>el.scrollIntoView(),50);}}
  addEventListener('storage',e=>{if(e.key===KEY){S=load();refreshStats();}});
};
})();
