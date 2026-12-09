/* Postup.js · ukládání studijního postupu pro studijní průvodce VUT FIT.
   Data se ukládají jen v tomto prohlížeči (localStorage, klíč vutfit-postup-v1).
   Každá stránka načte tento soubor jedním tagem:
   <script src="(cesta)/postup.js" data-root="(cesta ke kořeni)" data-page="home | ILG | ILG/01 | ILG/trenazer | ILG/tahak"></script> */
(function(){
'use strict';
const KEY='vutfit-postup-v1';
const CAT={"ILG": [[1, "Vektory, přímky a roviny", "ILG_01_vektory_primky_roviny", 2, 2], [2, "Soustavy lineárních rovnic", "ILG_02_soustavy_rovnic", 3, 4], [3, "Matice, inverze, maticové rovnice", "ILG_03_matice_inverze", 3, 3], [4, "Determinanty", "ILG_04_determinanty", 3, 3], [5, "Vektorové prostory, báze, dimenze", "ILG_05_vektorove_prostory", 3, 4], [6, "Souřadnice a matice přechodu", "ILG_06_souradnice_matice_prechodu", 2, 2], [7, "Skalární součin, Gram-Schmidt, průmět", "ILG_07_skalarni_soucin_gram_schmidt", 3, 3], [8, "Lineární zobrazení", "ILG_08_linearni_zobrazeni", 2, 3], [9, "Vlastní čísla a vlastní vektory", "ILG_09_vlastni_cisla", 3, 3], [10, "Numerické metody řešení soustav", "ILG_10_numericke_metody", 2, 2]], "IDM": [[1, "Výroková a predikátová logika", "IDM_01_logika", 2, 2], [2, "Množiny a operace s nimi", "IDM_02_mnoziny", 3, 3], [3, "Množinové rovnice a důkazy rovností", "IDM_03_mnozinove_rovnice", 3, 2], [4, "Matematická indukce", "IDM_04_indukce", 3, 3], [5, "Relace: skládání, inverze, uzávěry", "IDM_05_relace_skladani", 3, 3], [6, "Vlastnosti relací", "IDM_06_vlastnosti_relaci", 3, 3], [7, "Ekvivalence, rozklad a zobrazení", "IDM_07_ekvivalence_zobrazeni", 2, 2], [8, "Uspořádání, Hasseův diagram, svazy", "IDM_08_usporadani_svazy", 3, 4], [9, "Grupoidy, pologrupy, monoidy, grupy", "IDM_09_grupoidy", 3, 4], [10, "Kongruence, homomorfismus, izomorfismus", "IDM_10_kongruence_izomorfismus", 2, 2], [11, "Grafy: stupně, stromy, rovinnost", "IDM_11_grafy_pojmy", 2, 3], [12, "Grafy: Dijkstra a minimální kostra", "IDM_12_grafy_algoritmy", 2, 2]], "IZP": [[1, "Základy C: typy, výrazy, operátory", "IZP_01_zaklady_c_vyrazy", 3, 3], [2, "Funkce, řetězce a znaky", "IZP_02_funkce_retezce", 2, 2], [3, "Pole: vkládání, mazání, posuny", "IZP_03_pole", 3, 3], [4, "Ukazatele", "IZP_04_ukazatele", 3, 3], [5, "Struktury a matice", "IZP_05_struktury_matice", 3, 3], [6, "Rekurze", "IZP_06_rekurze", 3, 3], [7, "Dynamická paměť a vázaný seznam", "IZP_07_seznam", 3, 4], [8, "Vyhledávání a řazení", "IZP_08_vyhledavani_razeni", 2, 2], [9, "Testování a ladění", "IZP_09_testovani_ladeni", 3, 2], [10, "Algoritmy, moduly, numerika", "IZP_10_algoritmy_moduly", 1, 1]], "IUS": [[1, "ER diagramy", "IUS_01_er_diagramy", 3, 6], [2, "Diagram tříd a objektů", "IUS_02_diagram_trid", 3, 3], [3, "Interakce a převody diagramů", "IUS_03_interakce_prevody", 3, 3], [4, "Testování a ověřování", "IUS_04_testovani", 3, 4], [5, "Modely životního cyklu", "IUS_05_modely_zivotniho_cyklu", 3, 4], [6, "Agilní metodiky", "IUS_06_agilni_metodiky", 2, 2], [7, "Požadavky", "IUS_07_pozadavky", 2, 2], [8, "Spolehlivost, dostupnost, SLA", "IUS_08_spolehlivost_sla", 2, 1.5], [9, "Architektura a návrh", "IUS_09_architektura_navrh", 1, 1.5], [10, "Právo a kvalita", "IUS_10_pravo_kvalita", 2, 2]], "IEL": [[1, "Základy obvodů: Ohm, Kirchhoff, děliče", "IEL_01_zaklady_obvodu", 3, 3], [2, "Metody řešení: Thévenin, smyčky, uzly", "IEL_02_metody_reseni", 2, 3], [3, "Měření: voltmetr, ampérmetr, děliče", "IEL_03_mereni", 2, 1.5], [4, "Kondenzátor a cívka", "IEL_04_kondenzator_civka", 2, 2], [5, "Přechodové jevy RC a RL", "IEL_05_prechodove_jevy", 3, 3], [6, "Střídavý proud: fázory a impedance", "IEL_06_stridavy_proud", 2, 3], [7, "Polovodiče a dioda", "IEL_07_dioda", 3, 4], [8, "Bipolární tranzistor", "IEL_08_bipolarni_tranzistor", 3, 4], [9, "Unipolární tranzistor a CMOS", "IEL_09_unipolarni_cmos", 2, 2], [10, "Operační zesilovač a převodníky", "IEL_10_operacni_zesilovac", 3, 4], [11, "Zdroje: skutečný zdroj, stabilizátory, měniče", "IEL_11_zdroje", 1, 1]]};
const SUBJ={
  ILG:{name:'Lineární algebra',c:'#7aa2f7'},
  IDM:{name:'Diskrétní matematika',c:'#bb9af7'},
  IZP:{name:'Základy programování',c:'#9ece6a'},
  IUS:{name:'Úvod do softwarového inženýrství',c:'#e0af68'},
  IEL:{name:'Elektronika pro informační technologie',c:'#f7768e'}
};
const ORDER=['ILG','IDM','IZP','IUS','IEL'];
const SEC_NAMES={uvod:'Úvod',intuice:'Intuice',teorie:'Teorie',viz:'Interaktivně',priklady:'Řešené příklady',pasti:'Časté chyby',procvic:'Procvičování',odpovedi:'Odpovědi',dodatek:'Dodatek',generator:'Generátor',kviz:'Kvíz',shrnuti:'Tahák kapitoly'};

const me=document.currentScript||document.querySelector('script[data-page]');
const ROOT=(me&&me.dataset.root)||'';
const PAGE=(me&&me.dataset.page)||'';

/* ---------- úložiště ---------- */
let canStore=true;
function read(){
  try{const s=localStorage.getItem(KEY);return norm(s?JSON.parse(s):{});}
  catch(e){canStore=false;return null;}
}
function norm(d){
  if(!d||typeof d!=='object')d={};
  for(const k of ['ch','ex','day','tm','last','vis','rv','sr','rl','cal','cfg'])if(!d[k]||typeof d[k]!=='object')d[k]={};
  d.v=1;return d;
}
let D=read()||norm({});
function upd(fn){
  const fresh=read();if(fresh)D=fresh;
  fn(D);
  if(!canStore)return;
  try{localStorage.setItem(KEY,JSON.stringify(D));}catch(e){canStore=false;}
}
window.addEventListener('storage',e=>{if(e.key===KEY){const f=read();if(f){D=f;emit();}}});
const subs=[];function emit(){subs.forEach(f=>{try{f()}catch(e){}});}

/* ---------- výpočty ---------- */
const chKey=(s,n)=>s+'/'+String(n).padStart(2,'0');
const chHref=(s,file)=>s+'/kapitoly/'+file+'.html';
function chRec(s,n){return D.ch[chKey(s,n)]||null;}
function chPct(r){
  if(!r)return 0;if(r.done)return 100;
  const n=r.n||10,read=r.s?Object.keys(r.s).length:0;
  const q=r.q&&r.q[1]?r.q[0]/r.q[1]:0;
  return Math.min(99,Math.round(80*Math.min(1,read/n)+20*q));
}
function chState(r){const p=chPct(r);return p>=100?'done':p>0||(r&&r.t)?'wip':'new';}
function subjStats(s){
  const K=CAT[s]||[];let sum=0,w=0,done=0,started=0;
  for(const k of K){const r=chRec(s,k[0]),p=chPct(r),h=+k[4]||1;sum+=p*h;w+=h;if(p>=100)done++;if(r&&r.t)started++;}
  const ex=D.ex[s]||[];
  return {pct:w?Math.round(sum/w):0,done,total:K.length,started,ex,last:D.last[s]||null,time:D.tm[s]||0};
}
function nextChapter(s){
  const K=CAT[s]||[];
  const wip=K.filter(k=>chState(chRec(s,k[0]))==='wip').sort((a,b)=>(chRec(s,b[0]).t||0)-(chRec(s,a[0]).t||0))[0];
  if(wip)return wip;
  return K.find(k=>chState(chRec(s,k[0]))==='new')||null;
}
const today=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');};
function fmtMin(sec){const m=Math.round(sec/60);if(m<60)return m+' min';const h=Math.floor(m/60),r=m%60;return h+' h'+(r?' '+r+' min':'');}
function fmtAgo(t){if(!t)return '';const s=(Date.now()-t)/1000;if(s<90)return 'právě teď';if(s<3600)return 'před '+Math.round(s/60)+' min';if(s<86400)return 'před '+Math.round(s/3600)+' h';const d=Math.round(s/86400);return d===1?'včera':'před '+d+' dny';}
function fmtDate(t){const d=new Date(t);return d.getDate()+'. '+(d.getMonth()+1)+'.';}
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const num=x=>String(Math.round(x*10)/10).replace('.',',');

/* ---------- měření času u studia ---------- */
let lastAct=Date.now();
['scroll','pointerdown','keydown','input','wheel','touchstart'].forEach(ev=>addEventListener(ev,()=>{lastAct=Date.now();},{passive:true,capture:true}));
let mm=0;addEventListener('mousemove',()=>{const n=Date.now();if(n-mm>2000){mm=n;lastAct=n;}},{passive:true});
const subjOfPage=PAGE&&SUBJ[PAGE.split('/')[0]]?PAGE.split('/')[0]:null;
if(PAGE&&PAGE!=='home'){
  setInterval(()=>{
    if(document.visibilityState!=='visible'||Date.now()-lastAct>120000)return;
    upd(d=>{const t=today();d.day[t]=(d.day[t]||0)+15;if(subjOfPage)d.tm[subjOfPage]=(d.tm[subjOfPage]||0)+15;});
  },15000);
}

/* ---------- styly ---------- */
const CSS=`
.pp-toast{position:fixed;left:50%;bottom:22px;transform:translateX(-50%);z-index:60;background:#1c202b;color:#e6e8ee;border:1px solid #343b4d;border-radius:14px;padding:10px 12px 10px 16px;display:flex;gap:12px;align-items:center;box-shadow:0 10px 34px rgba(0,0,0,.45);font:15px/1.4 Inter,system-ui,sans-serif;max-width:calc(100vw - 24px);animation:ppin .25s ease}
.pp-toast button,.pp-btn{font:inherit;font-size:14.5px;font-weight:600;cursor:pointer;border-radius:10px;border:1px solid #343b4d;background:#252b39;color:#e6e8ee;padding:8px 14px;min-height:40px;white-space:nowrap}
.pp-btn.pri,.pp-toast button.pri{background:var(--pp,#7aa2f7);border-color:var(--pp,#7aa2f7);color:#0f1117}
.pp-btn:hover,.pp-toast button:hover{filter:brightness(1.1)}
.pp-btn:focus-visible,.pp-toast button:focus-visible{outline:3px solid var(--pp,#7aa2f7);outline-offset:2px}
.pp-toast .x{background:none;border:0;color:#9aa3b2;padding:6px 8px;min-height:0}
@keyframes ppin{from{opacity:0;transform:translate(-50%,10px)}to{opacity:1;transform:translate(-50%,0)}}
.pp-modal{position:fixed;inset:0;z-index:70;background:rgba(5,6,10,.6);display:grid;place-items:center;padding:16px;backdrop-filter:blur(3px)}
.pp-modal>div{background:#171a23;border:1px solid #343b4d;border-radius:16px;padding:22px;max-width:420px;width:100%;box-shadow:0 20px 60px rgba(0,0,0,.5);color:#e6e8ee;font:16px/1.5 Inter,system-ui,sans-serif}
.pp-modal p{margin:0 0 16px;font-size:17px;font-weight:600}
.pp-modal .r{display:flex;gap:8px;justify-content:flex-end;flex-wrap:wrap}
/* kapitola */
nav.side a[data-pp]{position:relative;padding-right:30px}
nav.side a[data-pp]::after{content:"";position:absolute;right:9px;top:50%;width:15px;height:15px;margin-top:-7.5px;border-radius:50%;border:1.5px solid #343b4d;box-sizing:border-box}
nav.side a.pp-read::after{content:"✓";border-color:#9ece6a;background:#9ece6a;color:#0f1117;font-size:10px;font-weight:800;line-height:12px;text-align:center}
.mobilebar a.pp-read::before{content:"✓ ";color:#9ece6a;font-weight:700}
.mobilebar a.pp-home{color:#e6e8ee;border-color:#343b4d;background:#171a23}
.pp-side{margin:14px 0 6px;padding:12px;border:1px solid #262b38;border-radius:12px;background:#12151d;font-size:13.5px;color:#9aa3b2;line-height:1.45}
.pp-side b{color:#e6e8ee}
.pp-side .pp-m{height:6px;border-radius:6px;background:#262b38;margin:8px 0;overflow:hidden}
.pp-side .pp-m i{display:block;height:100%;background:#9ece6a;border-radius:6px;transition:width .3s}
.pp-side button{width:100%;white-space:normal;margin-top:8px;font-size:13.5px;padding:7px 10px}
.pp-side button.on{background:#1d2b1a;border-color:#9ece6a;color:#9ece6a}
.pp-end{margin:36px auto 0;max-width:760px;background:linear-gradient(135deg,rgba(158,206,106,.10),rgba(122,162,247,.08)),#171a23;border:1px solid #262b38;border-radius:18px;padding:22px 24px}
.pp-end h2{margin:0 0 6px;font-size:23px}
.pp-end .pp-row{display:flex;flex-wrap:wrap;gap:8px;margin-top:14px}
.pp-end .pp-st{display:flex;flex-wrap:wrap;gap:8px 18px;color:#9aa3b2;font-size:15px}
.pp-end .pp-st b{color:#e6e8ee}
.pp-best{margin-left:10px;color:#9aa3b2;font-weight:500;font-size:14px}
.pp-sg{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-top:10px;padding:10px 12px;border-radius:12px;background:#12151d;border:1px dashed #343b4d;font-size:14.5px;color:#9aa3b2}
.pp-sg .pp-btn{min-height:38px;padding:6px 12px}
.pp-lrn{margin-top:18px;padding-top:14px;border-top:1px dashed #343b4d;display:flex;flex-direction:column;gap:2px}
.pp-lrn span{color:#9aa3b2;font-size:14.5px}
.pp-pre{display:block;margin-top:10px;color:var(--pp,#7aa2f7);font-weight:600;text-decoration:none;font-size:13.5px}.pp-pre:hover{text-decoration:underline}
/* přehled předmětu */
.pp-sum{margin-top:22px;display:grid;grid-template-columns:auto minmax(0,1fr) auto;gap:18px;align-items:center;background:#171a23;border:1px solid #262b38;border-radius:16px;padding:16px 20px}
.pp-ring{--p:0;width:74px;height:74px;border-radius:50%;background:conic-gradient(var(--pp) calc(var(--p)*1%),#262b38 0);display:grid;place-items:center}
.pp-ring span{width:58px;height:58px;border-radius:50%;background:#171a23;display:grid;place-items:center;font-weight:800;font-size:18px}
.pp-sum .pp-t{font-weight:700;font-size:17px}
.pp-sum .pp-d{color:#9aa3b2;font-size:14.5px}
.pp-sum .pp-go{display:flex;flex-direction:column;align-items:stretch;gap:0}
.row.pp-on{position:relative;overflow:hidden}
.row .pp-rb{position:absolute;left:0;bottom:0;height:3px;background:#9ece6a;border-radius:0 3px 3px 0}
.row .pp-chip{display:inline-block;margin-left:8px;font-size:12.5px;font-weight:700;padding:1px 9px;border-radius:99px;vertical-align:2px;white-space:nowrap}
.pp-chip.done{background:#1d2b1a;color:#9ece6a}.pp-chip.wip{background:#232838;color:#7aa2f7}
.row.pp-done .n{opacity:.55}
.bar a.pp-done span::after{content:" ✓"}
.bar a.pp-done{box-shadow:inset 0 0 0 2px rgba(15,17,23,.55)}
.bar a .pp-bf{display:block;height:4px;background:rgba(15,17,23,.55);border-radius:3px;margin-top:4px;overflow:hidden}
.bar a .pp-bf i{display:block;height:100%;background:#0f1117}
.pp-ex{margin-top:6px;font-size:14px;color:#9aa3b2}
.pp-ex b{color:#e6e8ee}
/* trenažér */
.pp-hist{margin:18px 0 4px;padding:14px 16px;border:1px solid #262b38;border-radius:14px;background:#12151d}
.pp-hist .pp-h{font-weight:700;margin-bottom:8px;font-size:15px}
.pp-hist .pp-l{display:flex;flex-wrap:wrap;gap:8px}
.pp-hist .pp-a{border:1px solid #262b38;border-radius:10px;padding:6px 10px;font-size:14px;color:#9aa3b2;background:#171a23}
.pp-hist .pp-a b{font-size:15px}
.pp-hist .ok b{color:#9ece6a}.pp-hist .no b{color:#f7768e}
@media(max-width:700px){.pp-sum{grid-template-columns:auto minmax(0,1fr)}.pp-sum .pp-go{grid-column:1/-1}.pp-sum .pp-go .pp-btn{width:100%}}
@media(prefers-reduced-motion:reduce){.pp-toast{animation:none}.pp-side .pp-m i{transition:none}}
a.pp-btn{text-decoration:none;display:inline-flex;align-items:center;justify-content:center}
.pp-badge{display:inline-grid;place-items:center;min-width:20px;height:20px;padding:0 6px;border-radius:99px;background:#f7768e;color:#0f1117;font-size:12px;font-weight:800;line-height:1}
/* horní lišta */
.pp-top{display:flex;align-items:center;gap:4px 6px;flex-wrap:wrap;padding:8px max(2vw,10px);background:#0b0d12;border-bottom:1px solid #262b38;font:14.5px/1.3 Inter,system-ui,sans-serif;color:#9aa3b2;position:relative;z-index:20}
.pp-top .pp-tb{display:inline-flex;align-items:center;gap:6px;min-height:36px;padding:0 11px;border-radius:9px;color:#e6e8ee;text-decoration:none;font-weight:600;background:none;border:1px solid transparent;font:inherit;font-weight:600;cursor:pointer}
.pp-top .pp-tb:hover{background:#171a23;border-color:#262b38}
.pp-top .pp-tb:focus-visible,.pp-fab:focus-visible,.pp-nav a:focus-visible,.pp-nav button:focus-visible{outline:3px solid var(--pp,#7aa2f7);outline-offset:2px}
.pp-top .pp-sj{font-weight:800}
.pp-top .pp-menu{background:#171a23;border-color:#262b38}
.pp-top .pp-sep{color:#4a5266}
.pp-top .pp-cur{color:#c9ced8;padding:0 4px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:42ch}
.pp-top .pp-sp{flex:1}
.pp-top .pp-rvi{display:none}
/* zkouška nanečisto k vytištění */
.pp-pbar{display:flex;flex-wrap:wrap;gap:8px 14px;align-items:center;margin:14px 0;padding:12px 16px;border:1px dashed #343b4d;border-radius:14px;color:#9aa3b2;font:14.5px/1.45 Inter,system-ui,sans-serif}
.pp-pbar button{min-height:44px;padding:0 16px;border-radius:11px;border:1px solid var(--pp,#7aa2f7);background:none;color:#e6e8ee;font:inherit;font-weight:600;cursor:pointer}
.pp-psheet{display:none}
@media print{
 body.pp-px>*:not(.pp-psheet){display:none!important}
 body.pp-px{background:#fff!important;color:#000!important}
 body.pp-px .pp-psheet{display:block!important;color:#000;font:12pt/1.45 Inter,system-ui,sans-serif}
 .pp-psheet *{color:#000!important;background:transparent!important;box-shadow:none!important;border-color:#bbb!important;text-shadow:none!important}
 .pp-psheet .pp-ph{border-bottom:2px solid #000!important;padding-bottom:8px;margin-bottom:14px}
 .pp-psheet .pp-ph h1{font-size:18pt;margin:0 0 4px}
 .pp-psheet .pp-ph .r{display:flex;gap:28px;flex-wrap:wrap;font-size:11pt}
 .pp-psheet .pp-bl{display:block;min-height:5.5cm;border:1px solid #999!important;border-radius:6px;margin:6px 0 14px}
 .pp-psheet .pp-bi{display:inline-block;min-width:3.2cm;border-bottom:1px solid #000!important;height:1.1em;vertical-align:baseline}
 .pp-psheet svg text{fill:#000!important}.pp-psheet svg{max-width:100%}
 .pp-psheet .pp-q{break-inside:avoid}
 .pp-psheet pre,.pp-psheet code{white-space:pre-wrap;font-family:'JetBrains Mono',ui-monospace,monospace}
}

/* hledání */
.pp-srch .pp-nb{max-width:760px}
.pp-sq{display:flex;gap:8px;padding:12px 16px;border-bottom:1px solid #262b38}
.pp-sq input{flex:1;min-height:46px;background:#0f1117;border:1px solid #343b4d;border-radius:11px;color:#e6e8ee;font:inherit;font-size:17px;padding:0 14px}
.pp-sq input:focus-visible{outline:3px solid var(--pp,#7aa2f7);outline-offset:1px}
.pp-sf{display:flex;gap:6px;flex-wrap:wrap;padding:8px 16px 0}
.pp-sf button{min-height:36px;padding:0 12px;border-radius:99px;border:1px solid #343b4d;background:none;color:#9aa3b2;font:inherit;font-size:14px;cursor:pointer}
.pp-sf button.on{border-color:#7aa2f7;color:#e6e8ee;background:#1c202b}
.pp-sr{overflow:auto;padding:8px 8px 14px;flex:1;min-height:120px}
.pp-sr a{display:block;padding:10px 12px;border-radius:12px;color:#e6e8ee;text-decoration:none;border:1px solid transparent}
.pp-sr a:hover,.pp-sr a.sel{background:#1c202b;border-color:#343b4d}
.pp-sr .t{font-weight:700;font-size:15px}.pp-sr .t i{font-style:normal;font-weight:800;margin-right:6px}
.pp-sr .x{color:#9aa3b2;font-size:14px;margin-top:2px;overflow-wrap:anywhere}.pp-sr mark{background:#e0af6855;color:#fff;border-radius:3px;padding:0 1px}
.pp-sr .em{color:#9aa3b2;padding:16px 12px}

/* mobil: větší dotykové cíle a čitelnější seznamy (platí pro všechny stránky) */
@media(max-width:700px){
.mobilebar a{min-height:40px;display:inline-flex;align-items:center;font-size:14px}
.chips button,button.chip,.opsbar select,.grp select,main select{min-height:40px}
.pp-mark .pp-nx{display:inline-flex;align-items:center;min-height:40px}
.pnbar a,.topbar>a{display:inline-flex;align-items:center;min-height:40px}
input.blank,.ctrl input{min-height:32px;font-size:16px}
ul.must{padding-left:1.25em;list-style:disc outside}
ul.must li::marker{color:#7a8396}
}
@media(max-width:560px){.pp-top{flex-wrap:nowrap;gap:2px;padding:6px 8px}.pp-top .pp-tb{padding:0 8px;min-height:40px}.pp-top .pp-cur{display:none}.pp-top .pp-sep:has(+.pp-cur){display:none}.pp-top .pp-rvt{display:none}.pp-top .pp-rvi{display:inline;font-size:17px}.pp-top .pp-menu span{display:none}}
.pp-fab{position:fixed;left:14px;bottom:14px;z-index:40;display:none;align-items:center;gap:6px;min-height:44px;padding:0 16px;border-radius:99px;background:#1c202b;color:#e6e8ee;border:1px solid #343b4d;box-shadow:0 8px 24px rgba(0,0,0,.4);font:600 15px Inter,system-ui,sans-serif;cursor:pointer}
.pp-fab.on{display:inline-flex}
.pp-fab:hover{border-color:var(--pp,#7aa2f7)}
/* navigační panel */
.pp-nav{position:fixed;inset:0;z-index:65;background:rgba(5,6,10,.62);backdrop-filter:blur(3px);display:flex;justify-content:center;align-items:flex-start;padding:5vh 12px 12px}
.pp-nb{width:min(980px,100%);max-height:90vh;display:flex;flex-direction:column;background:#12151d;border:1px solid #343b4d;border-radius:18px;box-shadow:0 24px 70px rgba(0,0,0,.55);color:#e6e8ee;font:15px/1.45 Inter,system-ui,sans-serif;overflow:hidden}
.pp-nt{display:flex;align-items:center;justify-content:space-between;padding:12px 16px 12px 20px;border-bottom:1px solid #262b38;font-size:17px}
.pp-x{background:none;border:0;color:#9aa3b2;font-size:18px;min-width:44px;min-height:44px;border-radius:10px;cursor:pointer}.pp-x:hover{background:#1c202b;color:#fff}
.pp-nm{display:grid;grid-template-columns:260px minmax(0,1fr);min-height:0;overflow:hidden;flex:1}
.pp-nl{border-right:1px solid #262b38;padding:10px;overflow:auto;display:flex;flex-direction:column;gap:4px}
.pp-ns{display:grid;grid-template-columns:52px minmax(0,1fr);gap:0 8px;text-align:left;background:none;border:1px solid transparent;border-radius:12px;padding:9px 10px;color:#e6e8ee;cursor:pointer;font:inherit;text-decoration:none}
.pp-ns b{grid-row:span 2;font-size:19px;color:var(--pc,#9aa3b2);align-self:center}
.pp-ns span{font-size:14px;line-height:1.3}
.pp-ns i{font-style:normal;font-size:12.5px;color:#9aa3b2}
.pp-ns:hover{background:#171a23}
.pp-ns.on{background:#1c202b;border-color:var(--pc)}
.pp-home2{margin-top:auto;border-top:1px solid #262b38;border-radius:0;padding-top:12px}
.pp-home2 b{color:#9aa3b2}
.pp-nr{padding:14px 16px 18px;overflow:auto}
.pp-nh{font-size:18px;font-weight:600;margin-bottom:10px}
.pp-qa{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:12px}
.pp-qa .pp-btn{min-height:40px;gap:6px}
.pp-ncl{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,300px),1fr));gap:4px}
.pp-nc{display:grid;grid-template-columns:34px 26px minmax(0,1fr);gap:8px;align-items:center;padding:8px 10px;border-radius:10px;color:#e6e8ee;text-decoration:none;border:1px solid transparent;min-height:44px}
.pp-nc:hover{background:#1c202b;border-color:#262b38}
.pp-nc.here{background:#1c202b;border-color:var(--pp,#7aa2f7)}
.pp-nc b{text-align:right;color:#9aa3b2}
.pp-nc span:last-child{font-size:14.5px;line-height:1.3}
.pp-ic{width:30px;height:22px;border-radius:99px;display:grid;place-items:center;font-size:11px;font-weight:800;border:1.5px solid #343b4d;color:#9aa3b2}
.pp-ic.done{background:#9ece6a;border-color:#9ece6a;color:#0f1117;font-size:13px}
.pp-ic.wip{border-color:#7aa2f7;color:#7aa2f7}
/* ruční odškrtnutí části */
.pp-mark{display:flex;flex-wrap:wrap;align-items:center;gap:8px 16px;margin:22px 0 4px;padding-top:14px;border-top:1px dashed #262b38}
.pp-mark .pp-chk{min-height:44px;background:#171a23;border-color:#343b4d;white-space:normal;text-align:left}
.pp-mark .pp-chk::before{content:"";display:inline-block;width:16px;height:16px;border-radius:5px;border:2px solid #5a6378;margin-right:9px;vertical-align:-3px}
.pp-mark .pp-chk.on{background:#1d2b1a;border-color:#9ece6a;color:#9ece6a}
.pp-mark .pp-chk.on::before{display:none}
.pp-mark .pp-nx{color:#9aa3b2;font-size:14.5px;text-decoration:none}.pp-mark .pp-nx:hover{color:#e6e8ee}
@media(max-width:760px){.pp-nm{grid-template-columns:minmax(0,1fr);overflow:auto}.pp-nl{border-right:0;border-bottom:1px solid #262b38;flex-direction:row;overflow-x:auto;overflow-y:visible;flex:none}.pp-ns{grid-template-columns:auto;min-width:86px}.pp-ns b{grid-row:auto}.pp-ns span{display:none}.pp-home2{margin:0;border:0;padding-top:9px}.pp-nr{overflow:visible}.pp-nav{padding:0}.pp-nb{max-height:100vh;height:100%;border-radius:0}.pp-top .pp-cur{display:none}.pp-top .pp-logo span,.pp-top .pp-menu span{display:none}}
@media print{.pp-top,.pp-fab,.pp-nav,.pp-mark{display:none!important}}
.pp-end .pp-btn,.pp-mark .pp-btn,.pp-sum .pp-btn,.pp-qa .pp-btn{white-space:normal;text-align:center;max-width:100%}
@media(max-width:600px){.pp-end{padding:18px 16px}.pp-end .pp-row .pp-btn{flex:1 1 100%}.pp-mark .pp-chk{flex:1 1 100%}}
@media print{.pp-toast,.pp-modal,.pp-side,.pp-end,.pp-hist,.pp-sum{display:none!important}}
`;
function addCSS(){const s=document.createElement('style');s.textContent=CSS;document.head.appendChild(s);}

/* ---------- drobné UI ---------- */
function toast(html,btns,ms){
  document.querySelectorAll('.pp-toast').forEach(e=>e.remove());
  const t=document.createElement('div');t.className='pp-toast';t.setAttribute('role','status');
  t.innerHTML=`<span>${html}</span>`;
  (btns||[]).forEach(([lbl,fn,pri])=>{const b=document.createElement('button');b.textContent=lbl;if(pri)b.className='pri';b.onclick=()=>{t.remove();fn&&fn();};t.appendChild(b);});
  const x=document.createElement('button');x.className='x';x.setAttribute('aria-label','Zavřít');x.textContent='✕';x.onclick=()=>t.remove();t.appendChild(x);
  document.body.appendChild(t);if(ms)setTimeout(()=>t.remove(),ms);return t;
}
function ask(msg,onYes,yes,no){
  const m=document.createElement('div');m.className='pp-modal';
  m.innerHTML=`<div role="dialog" aria-modal="true"><p></p><div class="r"><button class="pp-btn" data-a="0"></button><button class="pp-btn pri" data-a="1"></button></div></div>`;
  m.querySelector('p').textContent=msg;m.querySelector('[data-a="0"]').textContent=no||'Zrušit';m.querySelector('[data-a="1"]').textContent=yes||'Ano';
  const close=v=>{m.remove();removeEventListener('keydown',k,true);if(v&&onYes)onYes();};
  const k=e=>{if(e.key==='Escape'){e.preventDefault();close(false);}};
  m.onclick=e=>{if(e.target===m)close(false);const a=e.target.closest('[data-a]');if(a)close(a.dataset.a==='1');};
  addEventListener('keydown',k,true);document.body.appendChild(m);m.querySelector('[data-a="1"]').focus();
}

/* ---------- kapitola ---------- */
function initChapter(s,n){
  const K=(CAT[s]||[]).find(k=>k[0]===n);if(!K)return;
  const key=chKey(s,n),href=chHref(s,K[2]);
  const links=[...document.querySelectorAll('nav.side a[href^="#"]')];
  const ids=links.map(a=>a.getAttribute('href').slice(1)).filter(id=>document.getElementById(id));
  const secs=ids.map(id=>document.getElementById(id));
  const secName=id=>{const a=links.find(x=>x.getAttribute('href')==='#'+id);return a?a.textContent.trim():(SEC_NAMES[id]||id);};
  links.forEach(a=>{a.dataset.pp=1;a.title='Kolečkem vpravo odškrtneš část jako prošlou';});
  const rec=()=>D.ch[key]||{};
  upd(d=>{const r=d.ch[key]||(d.ch[key]={});r.n=ids.length;r.t=Date.now();if(!r.s)r.s={};});
  const setRead=(id,v)=>{upd(d=>{const x=d.ch[key]||(d.ch[key]={});x.s=x.s||{};if(v)x.s[id]=1;else delete x.s[id];x.t=Date.now();});render();};

  /* panel v bočním menu */
  const side=document.querySelector('nav.side');let sp=null;
  if(side){
    sp=document.createElement('div');sp.className='pp-side';
    const prog=side.querySelector('.progress');(prog||side.lastElementChild).insertAdjacentElement(prog?'afterend':'beforebegin',sp);
  }
  /* mobilní lišta: odkaz zpět */
  const mb=document.getElementById('mbar');
  if(mb){const a=document.createElement('a');a.href='../index.html';a.className='pp-home';a.textContent='← '+s;a.title='Přehled '+s;mb.prepend(a);}

  /* tlačítko „Mám prošlé“ na konci každé části */
  const marks={};
  secs.forEach((sec,i)=>{
    const m=document.createElement('div');m.className='pp-mark';
    const nx=ids[i+1];
    m.innerHTML=`<button type="button" class="pp-btn pp-chk"></button>${nx?`<a class="pp-nx" href="#${nx}">Další: ${esc(secName(nx))} ↓</a>`:''}`;
    m.querySelector('button').onclick=()=>{const on=!(rec().s||{})[ids[i]];setRead(ids[i],on);
      if(on&&nx){const t=document.getElementById(nx);if(t&&t.getBoundingClientRect().top>innerHeight*.6)t.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});}};
    const tgt=sec.querySelector('.wrap,.wide')&&!sec.classList.contains('wrap')&&!sec.classList.contains('wide')?sec.querySelector('.wrap,.wide'):sec;
    tgt.appendChild(m);marks[ids[i]]=m;
  });

  /* panel na konci kapitoly */
  const next=(CAT[s]||[]).find(k=>k[0]===n+1);
  const end=document.createElement('section');end.className='pp-end';end.id='pp-konec';
  const lastSec=secs[secs.length-1];
  if(lastSec)lastSec.insertAdjacentElement('afterend',end);

  /* kvíz: nejlepší výsledek a chyby do opakování */
  const qs=document.getElementById('qscore');let best=null;
  const quiz=document.getElementById('quiz');
  /* kvíz: každá zodpovězená otázka se zařadí do Tréninku (rozložené opakování), chyba se vrátí za 10 min */
  const qStart={};
  if(quiz)quiz.addEventListener('click',e=>{const b=e.target.closest('.opt');if(!b)return;setTimeout(()=>{
    const it=b.closest('.qitem');if(!it||it.dataset.ppDone)return;
    if(!b.classList.contains('wrong')&&!b.classList.contains('right'))return;it.dataset.ppDone=1;
    const ok=!b.classList.contains('wrong');
    const items=[...quiz.querySelectorAll('.qitem')],qi=items.indexOf(it);
    loadBank().then(B=>{const mine=B.cards.filter(c=>c.s===s&&c.ch===n&&c.k==='mc');const card=mine.length===items.length?mine[qi]:null;
      if(card){srAnswer(card.id,ok?3:1,{s,ch:n});
        if(!ok)toast('Otázka se ti vrátí v <b>Tréninku</b>, dokud ji nebudeš umět.',[['Trénink',()=>{location.href=ROOTP+'opakovani.html#'+s;}]],4000);return;}
      throw 0;}).catch(()=>{if(ok)return;
      const opts=[...it.querySelectorAll('.opt')];const a=opts.findIndex(o=>o.classList.contains('right'));if(a<0)return;
      const qh=[...it.children].filter(c=>!c.classList.contains('opts')&&!c.classList.contains('expl')).map(c=>c.outerHTML).join('');
      const ex=it.querySelector('.expl');
      addMistake({s,ch:n,src:`Kvíz kapitoly ${n}`,kind:'mc',q:qh,o:opts.map(o=>o.innerHTML),a,e:ex?ex.innerHTML:''});
      toast('Chyba se uložila do <b>Tréninku</b>.',[['Otevřít',()=>{location.href=ROOTP+'opakovani.html#'+s;}]],4000);});
  },0);});
  /* procvičování: po odkrytí výsledku sebehodnocení → karta jde do Tréninku */
  const probs=[...document.querySelectorAll('#procvic .prob')];
  probs.forEach((p,pi)=>{const ds=p.querySelectorAll('details.reveal');if(!ds.length)return;const last=ds[ds.length-1];
    last.addEventListener('toggle',()=>{if(!last.open||p.querySelector('.pp-sg'))return;
      const row=document.createElement('div');row.className='pp-sg';
      row.innerHTML=`<span>Měl jsi to správně?</span><button type="button" class="pp-btn" data-g="1">Ne</button><button type="button" class="pp-btn" data-g="2">S chybou</button><button type="button" class="pp-btn" data-g="3">Ano</button>`;
      p.appendChild(row);
      row.onclick=e=>{const b=e.target.closest('[data-g]');if(!b)return;const g=+b.dataset.g;
        loadBank().then(B=>{const mine=B.cards.filter(c=>c.s===s&&c.ch===n&&c.k==='prob');const card=mine.length===probs.filter(x=>x.querySelector('details.reveal')).length?mine[probs.filter(x=>x.querySelector('details.reveal')).indexOf(p)]:null;
          if(card)srAnswer(card.id,g,{s,ch:n});
          row.innerHTML=card?`<span>${g===3?'Super.':'Nevadí, právě tohle tě posune.'} Úloha se ti v Tréninku vrátí ${g===1?'brzy':g===2?'za pár dní':'později'}.</span>`:'<span>Uloženo.</span>';}).catch(()=>{row.innerHTML='<span>Uloženo jen tady, Trénink se nenačetl.</span>';});};
    });});
  if(qs){
    best=document.createElement('span');best.className='pp-best';qs.insertAdjacentElement('afterend',best);
    const obs=new MutationObserver(()=>{
      const m=/(\d+)\s*\/\s*(\d+)/.exec(qs.textContent||'');if(!m)return;
      const sc=+m[1],dn=+m[2],tot=document.querySelectorAll('#quiz .qitem').length||dn;
      if(dn<tot||dn===0)return;
      upd(d=>{const r=d.ch[key]||(d.ch[key]={});const prev=r.q;r.qn=(r.qn||0)+1;r.ql=[sc,tot];
        if(!prev||sc/tot>prev[0]/prev[1])r.q=[sc,tot];r.t=Date.now();});
      render();
      if(!rec().done&&sc/tot>=.8)toast(`Kvíz ${sc}/${tot}. Označit kapitolu jako zvládnutou?`,[['Označit',()=>toggleDone(true),1]],12000);
    });
    obs.observe(qs,{childList:true,characterData:true,subtree:true});
  }

  function toggleDone(force){
    upd(d=>{const r=d.ch[key]||(d.ch[key]={});r.done=force===true?1:(r.done?0:1);r.t=Date.now();});render();
  }
  function render(){
    const r=rec(),read=r.s||{},nr=ids.filter(id=>read[id]).length,p=chPct(r);
    links.forEach(a=>a.classList.toggle('pp-read',!!read[a.getAttribute('href').slice(1)]));
    if(mb)mb.querySelectorAll('a[href^="#"]').forEach(a=>a.classList.toggle('pp-read',!!read[a.getAttribute('href').slice(1)]));
    ids.forEach(id=>{const b=marks[id]&&marks[id].querySelector('.pp-chk');if(!b)return;const on=!!read[id];b.classList.toggle('on',on);b.setAttribute('aria-pressed',on);
      b.innerHTML=on?`✓ ${esc(secName(id))}: prošlé`:`Mám prošlé: ${esc(secName(id))}`;});
    const qtxt=r.q?`kvíz nejlépe <b>${r.q[0]}/${r.q[1]}</b>`:'kvíz zatím ne';
    if(sp){sp.innerHTML=`<b>${r.done?'Zvládnuto ✓':'Postup '+p+' %'}</b><div class="pp-m"><i style="width:${p}%"></i></div>Prošlé ${nr}/${ids.length} částí · ${qtxt}<button class="pp-btn${r.done?' on':''}" type="button">${r.done?'✓ Zvládnuto':'Označit kapitolu jako zvládnutou'}</button>${nr===0&&!r.done?`<a class="pp-pre" href="${ROOTP}opakovani.html#pretest=${s}/${n}" title="Otázky z kapitoly ještě před čtením. Tipování na začátku zlepší, co si pak zapamatuješ.">Pretest: 5 otázek naslepo →</a>`:''}`;
      sp.querySelector('button').onclick=()=>toggleDone();}
    if(best)best.textContent=r.q?`Nejlepší: ${r.q[0]} / ${r.q[1]}`:'';
    end.innerHTML=`<h2>${r.done?'Kapitola je zvládnutá ✓':'Konec kapitoly '+n}</h2>
      <div class="pp-st"><span>Postup <b>${p} %</b></span><span>Prošlé <b>${nr} z ${ids.length}</b> částí</span><span>${r.q?`Kvíz nejlépe <b>${r.q[0]}/${r.q[1]}</b>`:'Kvíz <b>ještě ne</b>'}</span></div>
      ${!r.done?'<p style="color:#9aa3b2;font-size:15px;margin:10px 0 0">Postup si značíš sám: tlačítkem „Mám prošlé“ pod každou částí a tady celou kapitolu, až ji budeš umět.</p>':''}
      <div class="pp-row"><button class="pp-btn${r.done?'':' pri'}" type="button" data-x="done">${r.done?'Zrušit označení':'Označit kapitolu jako zvládnutou'}</button>
      ${next?`<a class="pp-btn${r.done?' pri':''}" href="${esc(next[2])}.html">Další: ${next[0]} · ${esc(next[1])} →</a>`:`<a class="pp-btn${r.done?' pri':''}" href="../${s}_trenazer_zkousky.html">Trenažér zkoušky →</a>`}
      <a class="pp-btn" href="../index.html">Přehled ${s}</a></div>
      <div class="pp-lrn"><b>Upevni to, dokud je to čerstvé</b><span>Vybavování z hlavy si pamatuješ líp než opakované čtení.</span><div class="pp-row"><a class="pp-btn" href="${ROOTP}opakovani.html#vybav=${s}/${n}">✎ Vybav si kapitolu z hlavy</a><a class="pp-btn" href="${ROOTP}opakovani.html#mix=${s}/${n}">⟳ Procvičit kapitolu (karty)</a></div></div>`;
    end.querySelector('[data-x="done"]').onclick=()=>toggleDone();
  }

  /* kde jsi skončil (jen pozice, nic se neodškrtává samo) */
  let lastSave=0;
  function tick(){
    let cur=ids[0];secs.forEach((el,i)=>{if(el.getBoundingClientRect().top<140)cur=ids[i];});
    const now=Date.now();if(now-lastSave<8000)return;lastSave=now;
    upd(d=>{const x=d.ch[key]||(d.ch[key]={});x.t=now;d.last[s]={p:href,h:cur,ti:`${n} · ${K[1]}`,t:now};d.last._={s,p:href,h:cur,ti:`${n} · ${K[1]}`,t:now};});
  }
  setInterval(()=>{if(document.visibilityState==='visible'&&Date.now()-lastAct<120000)tick();},2000);
  /* klik na kolečko v menu přepne prošlé */
  links.forEach(a=>a.addEventListener('click',e=>{const b=a.getBoundingClientRect();if(e.clientX>b.right-30){e.preventDefault();const id=a.getAttribute('href').slice(1);setRead(id,!(rec().s||{})[id]);}}));
  subs.push(render);render();

  /* pokračovat, kde jsi skončil */
  const L=D.last[s];
  if(!location.hash&&L&&L.p===href&&L.h&&L.h!==ids[0]&&document.getElementById(L.h)){
    setTimeout(()=>toast(`Minule jsi skončil u části <b>${esc(secName(L.h))}</b>.`,[['Pokračovat',()=>document.getElementById(L.h).scrollIntoView({behavior:'smooth'}),1]],12000),600);
  }
}

/* ---------- přehled předmětu ---------- */
function initSubject(s){
  const color=(SUBJ[s]||{}).c||'#7aa2f7';document.documentElement.style.setProperty('--pp',color);
  upd(d=>{d.vis[s]=Date.now();});
  const fmt=document.querySelector('header .fmt');
  const box=document.createElement('div');box.className='pp-sum';
  if(fmt)fmt.insertAdjacentElement('afterend',box);
  const actT=document.querySelector(`.act[href$="_trenazer_zkousky.html"]`);let exl=null;
  if(actT){exl=document.createElement('div');exl.className='pp-ex';const go=actT.querySelector('.go');(go||actT.lastChild).insertAdjacentElement('beforebegin',exl);}
  function render(){
    const st=subjStats(s),nx=nextChapter(s),L=st.last;
    let go='';
    if(L&&L.p&&L.p.indexOf(s+'/')===0){go=`<a class="pp-btn pri" style="text-decoration:none;display:inline-flex;align-items:center" href="${esc(L.p.slice(s.length+1))}${L.h?'#'+esc(L.h):''}">Pokračovat: ${esc(L.ti||'')} →</a>`;}
    else if(nx){go=`<a class="pp-btn pri" style="text-decoration:none;display:inline-flex;align-items:center" href="kapitoly/${esc(nx[2])}.html">${st.started?'Pokračovat':'Začít'}: ${nx[0]} · ${esc(nx[1])} →</a>`;}
    const ex=st.ex,le=ex[ex.length-1];
    box.innerHTML=`<div class="pp-ring" style="--p:${st.pct}"><span>${st.pct} %</span></div>
      <div><div class="pp-t">Zvládnuto ${st.done} z ${st.total} kapitol</div><div class="pp-d">${st.time>=60?'Čas u '+s+': '+fmtMin(st.time)+' · ':''}${le?`Trenažér naposledy ${num(le.s)}/${le.m} b (${le.p?'prošel':'neprošel'}), ${fmtDate(le.t)}`:'Trenažér zatím nespuštěn'}${!canStore?' · <b style="color:#f7768e">Prohlížeč nepovolil ukládání, postup se neuloží.</b>':''}</div></div>
      <div class="pp-go">${go}${(()=>{const n=dueCount(s);return `<a class="pp-btn" style="margin-top:6px" href="../opakovani.html#${s}">Trénink ${s}${n?` <span class="pp-badge" style="margin-left:6px">${n}</span>`:''}</a>`;})()}</div>`;
    if(exl)exl.innerHTML=ex.length?`Tvoje pokusy: ${ex.slice(-4).map(a=>`<b style="color:${a.p?'#9ece6a':'#f7768e'}">${num(a.s)}/${a.m}</b>`).join(' · ')}`:'';
    document.querySelectorAll('a.row[href^="kapitoly/"], .bar a[href^="kapitoly/"], .order a[href^="kapitoly/"]').forEach(a=>{
      const f=a.getAttribute('href').replace('kapitoly/','').replace('.html','');const k=(CAT[s]||[]).find(x=>x[2]===f);if(!k)return;
      const r=chRec(s,k[0]),p=chPct(r),stt=chState(r);
      a.classList.toggle('pp-done',stt==='done');
      if(a.classList.contains('row')){a.classList.add('pp-on');
        let rb=a.querySelector('.pp-rb');if(!rb){rb=document.createElement('i');rb.className='pp-rb';a.appendChild(rb);}rb.style.width=p+'%';
        let ch=a.querySelector('.pp-chip');if(!ch){ch=document.createElement('span');ch.className='pp-chip';const t=a.querySelector('.t');t&&t.appendChild(ch);}
        ch.className='pp-chip '+stt;ch.textContent=stt==='done'?'✓ zvládnuto':stt==='wip'?p+' %':'';ch.hidden=stt==='new';
      }else if(a.closest('.bar')){
        let bf=a.querySelector('.pp-bf');if(stt==='wip'){if(!bf){bf=document.createElement('span');bf.className='pp-bf';bf.innerHTML='<i></i>';a.appendChild(bf);}bf.firstChild.style.width=p+'%';}else if(bf)bf.remove();
        a.title=a.title.replace(/ · (zvládnuto|\d+ %)$/,'')+(stt==='done'?' · zvládnuto':stt==='wip'?' · '+p+' %':'');
      }else if(a.closest('.order')){a.style.borderColor=stt==='done'?'#9ece6a':'';a.style.color=stt==='done'?'#9ece6a':'';}
    });
  }
  subs.push(render);render();
}

/* ---------- trenažér ---------- */
let att=null;

const PXCFG={IUS:['#exam',null,'#mode','60 b · minimum 30 b','106 min'],IDM:['#run','#start','#setup','80 b (test 10 b, min. 7) · písemka 70 b','—'],ILG:['#run','#start','#setup','80 b (test 10 b, min. 7) · písemka 70 b','—'],
  IZP:['#exam','#start','#pickex','54 b · minimum 23 b','90 min'],IEL:['#run','#start','#setup','55 b · minimum 27 b','—']};
function initPrintExam(s){const C=PXCFG[s];if(!C)return;const anchor=document.querySelector(C[2]);if(!anchor)return;
  const bar=document.createElement('div');bar.className='pp-pbar';
  bar.innerHTML=`<button type="button">🖨 Vytisknout zadání nanečisto</button><span>Vytiskne aktuální zkoušku bez řešení a s místem na odpovědi. Napiš ji ručně na čas, pak ji tady odevzdej a porovnej se vzorovým řešením (to jde vytisknout běžně přes Ctrl+P).</span>`;
  anchor.parentNode.insertBefore(bar,anchor);
  bar.querySelector('button').onclick=()=>{
    let cont=document.querySelector(C[0]);
    const empty=c=>!c||!c.offsetHeight||!c.textContent.trim();
    if(empty(cont)&&C[1]){const st=document.querySelector(C[1]);if(st)st.click();cont=document.querySelector(C[0]);}
    if(empty(cont)){toast('Nejdřív vygeneruj zkoušku, pak tiskni.');return;}
    const sh=document.createElement('div');sh.className='pp-psheet';
    const now=new Date();
    sh.innerHTML=`<div class="pp-ph"><h1>${esc(s)} · zkouška nanečisto</h1><div class="r"><span>Jméno: <span class="pp-bi" style="min-width:6cm"></span></span><span>Datum: ${now.getDate()}. ${now.getMonth()+1}. ${now.getFullYear()}</span><span>Čas: ${esc(C[4])}</span><span>Body: ${esc(C[3])} · získáno <span class="pp-bi"></span></span></div></div>`;
    const cl=cont.cloneNode(true);cl.removeAttribute('id');cl.querySelectorAll('[id]').forEach(e=>e.removeAttribute('id'));
    cl.querySelectorAll('.model,.mdg,.rub,.hint,.chl,.sol,.why,.fsol,.fres,.fhint,.ctrl,.toggles,.fb,details,button,.timer,.oitem+.onum,.status').forEach(e=>e.remove());
    cl.querySelectorAll('textarea').forEach(t=>{const d=document.createElement('span');d.className='pp-bl';t.replaceWith(d);});
    cl.querySelectorAll('input,select').forEach(t=>{const d=document.createElement('span');d.className='pp-bi';t.replaceWith(d);});
    const hs=[...cont.children].map(c=>c.offsetHeight);[...cl.children].forEach((c,i)=>{if((hs[i]||0)<700)c.classList.add('pp-q');});
    sh.appendChild(cl);document.body.appendChild(sh);document.body.classList.add('pp-px');
    const done=()=>{document.body.classList.remove('pp-px');sh.remove();removeEventListener('afterprint',done);};
    addEventListener('afterprint',done);setTimeout(()=>window.print(),60);
  };
}
function initTrainer(s){
  const color=(SUBJ[s]||{}).c||'#7aa2f7';document.documentElement.style.setProperty('--pp',color);
  try{initPrintExam(s);}catch(e){console.error('print',e);}
  const href=s+'/'+s+'_trenazer_zkousky.html';
  upd(d=>{d.vis[s+'/trenazer']=Date.now();d.last[s]={p:href,h:'',ti:'Trenažér zkoušky',t:Date.now()};d.last._={s,p:href,h:'',ti:'Trenažér zkoušky',t:Date.now()};});
  const host=document.querySelector('#uvod .hero')||document.querySelector('.fmt');
  if(!host)return;
  const box=document.createElement('div');box.className='pp-hist';
  if(host.classList.contains('hero'))host.appendChild(box);else host.insertAdjacentElement('afterend',box);
  function render(){
    const ex=D.ex[s]||[];
    if(!ex.length){box.innerHTML='<div class="pp-h">Tvoje pokusy</div><div style="color:#9aa3b2;font-size:14.5px">Zatím žádný. Po odevzdání zkoušky se tu výsledek uloží (i s ručně upravenými body).</div>';return;}
    const bestA=ex.reduce((a,b)=>b.s/b.m>a.s/a.m?b:a);
    box.innerHTML=`<div class="pp-h">Tvoje pokusy: ${ex.length} · nejlépe ${num(bestA.s)}/${bestA.m} b</div><div class="pp-l">${ex.slice(-8).reverse().map(a=>`<span class="pp-a ${a.p?'ok':'no'}"><b>${num(a.s)}/${a.m}</b> · ${fmtDate(a.t)}${a.l?' · '+esc(a.l):''}</span>`).join('')}</div>`;
  }
  subs.push(render);render();
}
function exam(score,max,pass,label){
  const s=subjOfPage;if(!s||!isFinite(score)||!max)return;
  upd(d=>{const L=d.ex[s]||(d.ex[s]=[]);let a=att&&L.find(x=>x.t===att);
    if(!a){a={t:Date.now()};att=a.t;L.push(a);if(L.length>40)L.splice(0,L.length-40);}
    a.s=Math.round(score*10)/10;a.m=max;a.p=pass?1:0;if(label)a.l=String(label).slice(0,40);});
  emit();
  clearTimeout(trTimer);trTimer=setTimeout(()=>{try{captureTrainer();}catch(e){console.error('postup capture',e);}},1200);
}
function newAttempt(){att=null;}

/* ---------- tahák ---------- */
function initCheat(s){
  const href=s+'/'+s+'_tahak.html';
  upd(d=>{d.vis[s+'/tahak']=Date.now();d.last._={s,p:href,h:'',ti:'Tahák',t:Date.now()};});
  let framed=false;try{framed=window.top!==window;}catch(e){framed=true;}
  if(framed)document.querySelectorAll('button[onclick*="print"]').forEach(b=>{b.removeAttribute('onclick');b.onclick=()=>{try{window.print();}catch(e){}setTimeout(()=>toast('Pokud se tisk neotevřel, otevři tahák ze souboru ve složce VUT FIT a dej Ctrl+P.',[],8000),400);};});
}

/* ---------- opakování chyb ---------- */
const BOX_DAYS=[0,1,3,7,14];
function hashStr(x){let h=2166136261;for(let i=0;i<x.length;i++){h^=x.charCodeAt(i);h=Math.imul(h,16777619);}return (h>>>0).toString(36);}
const clip=(h,n)=>{h=String(h||'');return h.length>n?h.slice(0,n):h;};
function textOf(html){const d=document.createElement('div');d.innerHTML=html;d.querySelectorAll('.katex-mathml,annotation').forEach(e=>e.remove());return d.textContent.replace(/\s+/g,' ').trim();}
/* karta: {s,ch,src,kind:'mc'|'task',q,o,a,e,sol,ti} */
function addMistake(c){
  const id=c.s+'-'+hashStr((c.ti||'')+'|'+textOf(c.q).slice(0,300));
  upd(d=>{const L=d.rv;const o=L[id];const now=Date.now();
    const base={s:c.s,ch:c.ch||0,src:clip(c.src,60),kind:c.kind,q:clip(c.q,24000),ti:clip(c.ti,120)};
    if(c.kind==='mc'){base.o=(c.o||[]).map(x=>clip(x,3000));base.a=c.a;base.e=clip(c.e,6000);}else{base.sol=clip(c.sol,30000);base.ln=clip(c.ln,300);}
    L[id]=Object.assign(o||{t:now,n:0},base,{box:0,due:now,miss:((o&&o.miss)||0)+1,lt:now,done:0});
    const keys=Object.keys(L);if(keys.length>300){keys.sort((x,y)=>(L[x].lt||0)-(L[y].lt||0)).slice(0,keys.length-300).forEach(k=>delete L[k]);}
  });emit();return id;
}
function removeMistake(id){upd(d=>{delete d.rv[id];});emit();}
function rvAnswer(id,ok){upd(d=>{const c=d.rv[id];if(!c)return;const now=Date.now();c.n=(c.n||0)+1;c.lt=now;
  if(ok){c.box=Math.min(c.box+1,BOX_DAYS.length);if(c.box>=BOX_DAYS.length){c.done=1;c.due=now+864e6;}else c.due=now+BOX_DAYS[c.box]*864e5-36e5;}
  else{c.box=0;c.miss=(c.miss||0)+1;c.due=now+6e5;}});emit();}
function rvList(s){return Object.entries(D.rv).map(([id,c])=>Object.assign({id},c)).filter(c=>!s||c.s===s);}
function rvDue(s){const now=Date.now();return rvList(s).filter(c=>!c.done&&c.due<=now);}


/* ---------- trénink: rozložené opakování (FSRS) ----------
   Karta v D.sr[id] = {S stabilita ve dnech, D obtížnost 1–10, lt poslední opakování, due, n počet, l zapomenutí, g poslední známka}.
   Známky: 1 nevěděl, 2 s obtížemi, 3 věděl, 4 snadno. Model zapomínání a váhy podle FSRS (open-spaced-repetition). */
const W=[0.40255,1.18385,3.173,15.69105,7.1949,0.5345,1.4604,0.0046,1.54575,0.1192,1.01925,1.9395,0.11,0.29605,2.2698,0.2315,2.9898,0.51655,0.6621];
const FF=19/81,DEC=-0.5,DAY=864e5;
const clampD=x=>Math.min(10,Math.max(1,x));
const retr=(t,S)=>Math.pow(1+FF*Math.max(0,t)/S,DEC);
const D0=g=>clampD(W[4]-Math.exp(W[5]*(g-1))+1);
function fsrsNext(c,g,now){
  if(!c||!c.S)return {S:W[g-1],D:D0(g)};
  const t=(now-(c.lt||now))/DAY;let S;
  if(t<1){S=c.S*Math.exp(W[17]*(g-3+W[18]));if(g>=3)S=Math.max(S,c.S);}
  else{const R=retr(t,c.S);
    if(g===1)S=Math.min(c.S,W[11]*Math.pow(c.D,-W[12])*(Math.pow(c.S+1,W[13])-1)*Math.exp(W[14]*(1-R)));
    else S=c.S*(1+Math.exp(W[8])*(11-c.D)*Math.pow(c.S,-W[9])*(Math.exp(W[10]*(1-R))-1)*(g===2?W[15]:1)*(g===4?W[16]:1));}
  const dp=c.D-W[6]*(g-3)*(10-c.D)/9;
  return {S:Math.max(0.05,S),D:clampD(W[7]*D0(4)+(1-W[7])*dp)};
}
const dayStart=t=>{const d=new Date(t);d.setHours(0,0,0,0);return d.getTime();};
function addDays(t,n){const d=new Date(dayStart(t));d.setDate(d.getDate()+n);return d.getTime();}
/* termíny zkoušek zadané na rozcestníku */
const TKEY='vutfit-terminy-v1';
function examDates(){try{const o=JSON.parse(localStorage.getItem(TKEY)||'null');if(o&&typeof o==='object')return o;}catch(e){}return {IUS:'2026-12-16'};}
function examDays(s){const iso=examDates()[s];if(!iso)return null;const [y,m,d]=iso.split('-').map(Number);const n=Math.round((new Date(y,m-1,d)-dayStart(Date.now()))/DAY);return n;}
/* interval ve dnech: požadovaná zapamatovatelnost 90 % (I = S), ale vždy aspoň jedno opakování před zkouškou */
function srIvl(S,s,g){
  let I=g===2?Math.max(1,Math.round(S*0.8)):Math.max(1,Math.round(S));
  I=Math.min(I,365);
  const E=s?examDays(s):null;
  if(E!==null&&E>=1){const cap=Math.max(1,Math.floor((E-1)*0.6));if(I>cap)I=cap;}
  return I;
}
function srPreview(id,g,s){const c=D.sr[id];const now=Date.now();if(g===1)return 'za 10 min';const n=fsrsNext(c,g,now);const I=srIvl(n.S,s,g);return I===1?'zítra':I<31?'za '+I+' d':'za '+Math.round(I/30)+' měs.';}
/* zapíše odpověď. meta: {s, ch, conf (1 jistě, 2 asi, 3 tipuji), ok (správně u auto vyhodnocení)} */
function srAnswer(id,g,meta){
  meta=meta||{};const now=Date.now();let out=null;
  upd(d=>{const c=d.sr[id]||null;const n=fsrsNext(c,g,now);
    const x=Object.assign(c||{n:0,l:0,f:now,s:meta.s,ch:meta.ch},n);
    x.n=(x.n||0)+1;if(g===1&&c&&c.S)x.l=(x.l||0)+1;x.lt=now;x.g=g;if(meta.s)x.s=meta.s;if(meta.ch)x.ch=meta.ch;
    x.due=g===1?now+6e5:addDays(now,srIvl(x.S,x.s,g))+3*36e5;
    d.sr[id]=x;out=x;
    const t=today();const r=d.rl[t]||(d.rl[t]=[0,0,0]);r[0]++;if(g>1)r[1]++;if(!c)r[2]++;
    if(meta.conf){const k=String(meta.conf);const cc=d.cal[k]||(d.cal[k]=[0,0]);cc[0]++;if(meta.ok)cc[1]++;}
  });emit();return out;
}
function dueCount(s){return srDue(s,Date.now()+1).length+rvDue(s).length;}
function srList(){return Object.entries(D.sr).map(([id,c])=>Object.assign({id},c));}
function srDue(s,until){const u=until||addDays(Date.now(),1);return srList().filter(c=>(!s||c.s===s)&&c.due<u);}
function srR(c,now){if(!c||!c.S)return 0;return retr(((now||Date.now())-c.lt)/DAY,c.S);}
/* banka karet (bank.js, generuje tools/build_bank.js) */
let BANK=null,BLOAD=null;
function loadBank(){if(BANK)return Promise.resolve(BANK);if(window.VUTFIT_BANK){BANK=window.VUTFIT_BANK;return Promise.resolve(BANK);}
  if(!BLOAD)BLOAD=new Promise((ok,no)=>{const sc=document.createElement('script');sc.src=ROOTP+'bank.js';sc.onload=()=>{BANK=window.VUTFIT_BANK||{cards:[]};ok(BANK);};sc.onerror=()=>{BLOAD=null;no(new Error('bank'));};document.head.appendChild(sc);});
  return BLOAD;}
/* odemčené kapitoly: ty, které jsi už otevřel (nové karty se berou jen z nich, pokud nechceš pretest) */
function chOpened(s,n){const r=chRec(s,n);return !!(r&&(r.t||r.done));}
/* síla paměti kapitoly: průměrná zapamatovatelnost přes všechny karty kapitoly (neviděné = 0) */
function memStats(bank){
  const now=Date.now(),M={};
  for(const c of bank.cards){const k=c.s+'/'+c.ch;const m=M[k]||(M[k]={tot:0,seen:0,r:0,due:0});m.tot++;const x=D.sr[c.id];if(x&&x.S){m.seen++;m.r+=srR(x,now);if(x.due<addDays(now,1))m.due++;}}
  for(const k in M){const m=M[k];m.mem=m.tot?m.r/m.tot:0;m.avgR=m.seen?m.r/m.seen:0;}
  return M;
}
function streak(){let n=0;let t=Date.now();const key=x=>{const d=new Date(x);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');};
  if(!(D.rl[key(t)]||[0])[0])t=addDays(t,-1);
  while((D.rl[key(t)]||[0])[0]>0){n++;t=addDays(t,-1);}return n;}
function cfg(k,v){if(v===undefined)return D.cfg[k];upd(d=>{d.cfg[k]=v;});emit();}

/* chyby ze zkouškového trenažéru: přečtou se z vyhodnocení na stránce */
let trTimer=null;const trAdded={};
function captureTrainer(){
  const s=subjOfPage;if(!s)return;const found=[];
  const kapOf=el=>{const a=el&&el.querySelector('a[href*="kapitoly/"]');const m=a&&/_(\d\d)_/.exec(a.getAttribute('href'));return m?+m[1]:0;};
  const html=(el,rm)=>{if(!el)return '';const c=el.cloneNode(true);c.querySelectorAll((rm?rm+',':'')+'script,textarea,input,select,button').forEach(e=>e.remove());return c.innerHTML;};
  if(s==='ILG'||s==='IDM'){
    document.querySelectorAll('#resP .pq').forEach(q=>{const p=+(q.querySelector('.ps')||{}).textContent;if(!(p<6))return;
      found.push({kind:'task',ti:q.dataset.topic||'Příklad z písemky',ch:+q.dataset.kap||0,q:html(q,'.sol,.rub,.pts,a[href*="kapitoly/"]'),sol:html(q.querySelector('.sol'),'')});});
    document.querySelectorAll('#resT .tq').forEach(q=>{const sel=q.querySelector('.tp');if(!sel||+sel.value>=2)return;
      const c=q.cloneNode(true);const why=c.querySelector('.why');const solH=why?why.innerHTML:'';c.querySelectorAll('.why,.muted').forEach(e=>e.remove());
      found.push({kind:'task',ti:'Otázka z testu',ch:0,q:c.innerHTML,sol:solH});});
  }else if(s==='IEL'){
    document.querySelectorAll('#resQ .qcard').forEach(c=>{const m=/([\d,.]+)\s*\/\s*11/.exec((c.querySelector('.qpts')||{}).textContent||'');if(!m||parseFloat(m[1].replace(',','.'))>=6.6)return;
      const h=c.querySelector('h3');const ti=h?h.firstChild.textContent.trim():'Otázka';const sol=c.querySelector('.box.postup');
      found.push({kind:'task',ti,ch:kapOf(sol),q:html(c.querySelector('details>div'),''),sol:html(sol,'.lbl')});});
  }else if(s==='IUS'){
    document.querySelectorAll('#exam .q').forEach(el=>{const p=parseFloat((el.querySelector('.pts')||{}).textContent);const mb=/(\d+)\s*b/.exec((el.querySelector('.qhead .badge')||{}).textContent||'');const mx=mb?+mb[1]:0;
      if(!mx||p>=.6*mx)return;const task=el.querySelector('.task'),given=el.querySelector('.given,.box.def'),model=el.querySelector('.model .box.postup');
      found.push({kind:'task',ti:textOf((task||{}).innerHTML||'').slice(0,90),ch:kapOf(el.querySelector('.chl')),q:(given&&given.classList.contains('box')?html(given,''):'')+html(task,'')+(given&&!given.classList.contains('box')?html(given,''):''),sol:html(model,'.lbl')});});
  }else if(s==='IZP'){
    const rows=[...document.querySelectorAll('#result input[data-i]')];const slots=[...document.querySelectorAll('#exam .slot')];
    rows.forEach(inp=>{const i=+inp.dataset.i,v=+inp.value||0,mx=+inp.max||1;if(v>=.6*mx)return;const sl=slots[i];if(!sl)return;
      const tr=inp.closest('tr');const ti=(tr&&tr.querySelector('td')?tr.querySelector('td').firstChild.textContent:'Úloha').trim();
      const sb=sl.querySelector('.sb');const c=sb?sb.cloneNode(true):null;let q='',sol='';
      if(c){c.querySelectorAll('textarea,input,select,button,script').forEach(e=>e.remove());q=c.innerHTML;}
      found.push({kind:'task',ti,ch:kapOf(tr),q:q||'<p>Zadání se nepodařilo uložit, zkus si úlohu tohoto typu v Tréninku jedné úlohy.</p>',sol:'',ln:'IZP_trenazer_zkousky.html#dril'});});
  }
  const ids=new Set();
  found.forEach(f=>{f.s=s;f.src='Trenažér zkoušky';ids.add(addMistake(f));});
  /* položky přidané tímto pokusem, které po úpravě bodů už nejsou pod hranicí, zase odeber */
  for(const id in trAdded)if(trAdded[id]===att&&!ids.has(id)){const c=D.rv[id];if(c&&c.n===0&&c.miss<=1)removeMistake(id);delete trAdded[id];}
  ids.forEach(id=>{if(!(id in trAdded))trAdded[id]=att;});
}

/* ---------- navigace ---------- */
function rootPrefix(){const p=PAGE.split('/');if(PAGE==='home'||PAGE==='opakovani')return '';if(p.length===2&&/^\d+$/.test(p[1]))return '../../';return '../';}
const ROOTP=rootPrefix();
function pageLabel(){const p=PAGE.split('/');if(PAGE==='opakovani')return 'Trénink';if(p.length===1)return '';const EXTRA={trenazer:'Trenažér zkoušky',tahak:'Tahák',archiv:'Archiv zkoušek',karty:'Kartičky',dilna:'Dílna důkazů'};if(EXTRA[p[1]])return EXTRA[p[1]];const k=(CAT[p[0]]||[]).find(x=>x[0]===+p[1]);return k?k[0]+' · '+k[1]:'';}
function navPanelHTML(sel){
  const due=rvDue().concat(srDue(null,Date.now()+1));
  const subj=ORDER.map(s=>{const st=subjStats(s),d=due.filter(c=>c.s===s).length;return `<button type="button" class="pp-ns${s===sel?' on':''}" data-s="${s}" style="--pc:${SUBJ[s].c}"><b>${s}</b><span>${esc(SUBJ[s].name)}</span><i>${st.pct} %${d?' · '+d+' k opakování':''}</i></button>`;}).join('');
  const K=CAT[sel]||[];const cur=PAGE.split('/');
  const chs=K.map(k=>{const r=chRec(sel,k[0]),stt=chState(r),p=chPct(r);const here=cur[0]===sel&&+cur[1]===k[0];
    return `<a class="pp-nc${here?' here':''}" href="${ROOTP}${sel}/kapitoly/${esc(k[2])}.html"${here?' aria-current="page"':''}><span class="pp-ic ${stt}">${stt==='done'?'✓':stt==='wip'?p+'%':''}</span><b>${k[0]}</b><span>${esc(k[1])}</span></a>`;}).join('');
  const d=due.filter(c=>c.s===sel).length;
  return `<div class="pp-nl">${subj}<a class="pp-ns pp-home2" href="${ROOTP}index.html"><b>⌂</b><span>Rozcestník všech předmětů</span></a></div>
    <div class="pp-nr"><div class="pp-nh"><b style="color:${SUBJ[sel].c}">${sel}</b> ${esc(SUBJ[sel].name)}</div>
    <div class="pp-qa"><a class="pp-btn" href="${ROOTP}${sel}/index.html">Přehled a plán</a><a class="pp-btn" href="${ROOTP}${sel}/${sel}_trenazer_zkousky.html">Trenažér zkoušky</a><a class="pp-btn" href="${ROOTP}${sel}/${sel}_tahak.html">Tahák</a><a class="pp-btn" href="${ROOTP}opakovani.html#${sel}">Trénink${d?` <span class="pp-badge">${d}</span>`:''}</a></div>
    <div class="pp-ncl">${chs}</div></div>`;
}
let navEl=null;
function openNav(sel){
  closeNav();const s0=sel||subjOfPage||(D.last._&&D.last._.s)||'ILG';
  navEl=document.createElement('div');navEl.className='pp-nav';navEl.innerHTML=`<div class="pp-nb" role="dialog" aria-modal="true" aria-label="Navigace"><div class="pp-nt"><b>Kam dál</b><button type="button" class="pp-x" aria-label="Zavřít">✕</button></div><div class="pp-nm"></div></div>`;
  const fill=s=>{navEl.querySelector('.pp-nm').innerHTML=navPanelHTML(s);navEl.querySelectorAll('.pp-ns[data-s]').forEach(b=>b.onclick=()=>fill(b.dataset.s));};
  fill(s0);
  navEl.onclick=e=>{if(e.target===navEl||e.target.closest('.pp-x'))closeNav();};
  document.body.appendChild(navEl);document.body.style.overflow='hidden';
  const h=navEl.querySelector('.pp-nc.here')||navEl.querySelector('.pp-x');h.focus();if(h.scrollIntoView)h.scrollIntoView({block:'nearest'});
}
function closeNav(){if(navEl){navEl.remove();navEl=null;document.body.style.overflow='';}}
addEventListener('keydown',e=>{if(e.key==='Escape'&&navEl){closeNav();}
  else if(!navEl&&(e.key==='m'||e.key==='M')&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&!/INPUT|TEXTAREA|SELECT/.test((e.target.tagName||''))&&!e.target.isContentEditable&&PAGE&&PAGE!=='home'){openNav();}});

/* ---------- hledání napříč vším ---------- */
let srchEl=null,SIDX=null,SLOAD=null;
const fold=t=>t.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'');
const GRK={Omega:'Ω',omega:'ω',lambda:'λ',mu:'μ',tau:'τ',alpha:'α',beta:'β',pi:'π',varphi:'φ',phi:'φ',Delta:'Δ',delta:'δ',sigma:'σ',infty:'∞',le:'≤',leq:'≤',ge:'≥',geq:'≥',ne:'≠',neq:'≠',to:'→',rightarrow:'→',in:'∈',subseteq:'⊆',cup:'∪',cap:'∩',emptyset:'∅'};
const detex=t=>t.replace(/\\\s/g,' ').replace(/\\([a-zA-Z]+)/g,(m,c)=>GRK[c]?GRK[c]:m).replace(/\$+/g,'').replace(/\\(cdot|times)/g,'·').replace(/\\(dots|ldots|cdots)/g,'…').replace(/\\(qquad|quad|,|;|!)/g,' ').replace(/\\(mathbb|mathrm|text|mathbf|operatorname)\s*/g,'').replace(/\\([a-zA-Z]+)/g,'$1').replace(/[{}]/g,'');
function loadIdx(){if(SIDX)return Promise.resolve(SIDX);if(!SLOAD)SLOAD=fetch(ROOTP+'search.json').then(r=>{if(!r.ok)throw new Error(r.status);return r.json();}).then(d=>{
  SIDX=[];d.forEach(pg=>pg.e.forEach(e=>{const x=detex(e.x);SIDX.push({p:pg.p,s:pg.s,n:pg.n,h:e.h,t:e.t,x,fx:fold(pg.n+' '+e.t+' '+x),ft:fold(pg.n+' '+e.t)});}));return SIDX;});return SLOAD;}
function searchIdx(q,subj,cur){const words=fold(q).split(/\s+/).filter(w=>w.length>1);if(!words.length)return [];
  const R=[];for(const e of SIDX){if(subj&&e.s!==subj)continue;let sc=0,ok=true;for(const w of words){const i=e.fx.indexOf(w);if(i<0){ok=false;break;}sc+=e.ft.includes(w)?20:1;let c=0,j=i;while(j>=0&&c<5){c++;j=e.fx.indexOf(w,j+w.length);}sc+=c;}
    if(ok)R.push([sc+(cur&&e.s===cur?6:0),e,words]);}
  return R.sort((a,b)=>b[0]-a[0]).slice(0,40);}
function snip(e,words){const fx=fold(e.x);let i=-1;for(const w of words){i=fx.indexOf(w);if(i>=0)break;}const a=Math.max(0,i-70),b=Math.min(e.x.length,(i<0?0:i)+150);
  let t=(a?'…':'')+e.x.slice(a,b)+(b<e.x.length?'…':'');let h=esc(t);
  for(const w of words){const ft=fold(t);let out='',last=0,k=ft.indexOf(w);const raw=t;let parts=[];while(k>=0){parts.push([k,k+w.length]);k=ft.indexOf(w,k+w.length);}
    if(parts.length){out='';last=0;for(const [x,y] of parts){out+=esc(raw.slice(last,x))+'<mark>'+esc(raw.slice(x,y))+'</mark>';last=y;}out+=esc(raw.slice(last));h=out;}break;}
  return h;}
function openSearch(){
  if(srchEl)return;closeNav();
  const cur=subjOfPage||'';let subj='',sel=0,res=[];
  srchEl=document.createElement('div');srchEl.className='pp-nav pp-srch';
  srchEl.innerHTML=`<div class="pp-nb" role="dialog" aria-modal="true" aria-label="Hledání"><div class="pp-nt"><b>Hledat ve všech materiálech</b><button type="button" class="pp-x" aria-label="Zavřít">✕</button></div>
    <div class="pp-sq"><input type="search" placeholder="např. diskriminátor, bočník, Gram-Schmidt" aria-label="Hledaný výraz" autocomplete="off" spellcheck="false"></div>
    <div class="pp-sf">${['',...ORDER].map(s=>`<button type="button" data-s="${s}" class="${s===subj?'on':''}">${s||'Vše'}</button>`).join('')}</div>
    <div class="pp-sr" role="listbox"><div class="em">Načítám rejstřík…</div></div></div>`;
  document.body.appendChild(srchEl);document.body.style.overflow='hidden';
  const inp=srchEl.querySelector('input'),box=srchEl.querySelector('.pp-sr');
  const draw=()=>{const q=inp.value.trim();if(!SIDX)return;
    if(q.length<2){box.innerHTML='<div class="em">Napiš aspoň dvě písmena. Diakritika ani velikost písmen nevadí. Šipkami vybereš, Enter otevře.</div>';res=[];return;}
    res=searchIdx(q,subj,cur);sel=0;
    box.innerHTML=res.length?res.map(([,e,w],i)=>`<a href="${ROOTP}${esc(e.p)}${e.h?'#'+esc(e.h):''}" class="${i===0?'sel':''}" role="option"><div class="t"><i style="color:${(SUBJ[e.s]||{}).c||'#fff'}">${esc(e.s)}</i>${esc(e.n.replace(new RegExp('^'+e.s+'\\s*'),''))}${e.t&&e.t!==e.n?' › '+esc(e.t):''}</div><div class="x">${snip(e,w)}</div></a>`).join(''):'<div class="em">Nic nenalezeno. Zkus jiné slovo nebo zruš filtr předmětu.</div>';};
  loadIdx().then(()=>draw()).catch(()=>{box.innerHTML='<div class="em">Rejstřík se nepodařilo načíst. Hledání funguje na webu, ne u stránek otevřených ze složky.</div>';});
  inp.oninput=draw;
  srchEl.querySelectorAll('.pp-sf button').forEach(b=>b.onclick=()=>{subj=b.dataset.s;srchEl.querySelectorAll('.pp-sf button').forEach(x=>x.classList.toggle('on',x===b));draw();inp.focus();});
  inp.onkeydown=e=>{const as=box.querySelectorAll('a');if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();if(!as.length)return;as[sel]&&as[sel].classList.remove('sel');sel=(sel+(e.key==='ArrowDown'?1:-1)+as.length)%as.length;as[sel].classList.add('sel');as[sel].scrollIntoView({block:'nearest'});}
    else if(e.key==='Enter'&&as[sel]){e.preventDefault();closeSearch();location.href=as[sel].href;}};
  box.addEventListener('click',e=>{if(e.target.closest('a'))closeSearch();});
  srchEl.onclick=e=>{if(e.target===srchEl||e.target.closest('.pp-x'))closeSearch();};
  inp.focus();
}
function closeSearch(){if(srchEl){srchEl.remove();srchEl=null;document.body.style.overflow='';}}
addEventListener('keydown',e=>{
  if(e.key==='Escape'&&srchEl){closeSearch();return;}
  const typing=/INPUT|TEXTAREA|SELECT/.test((e.target.tagName||''))||e.target.isContentEditable;
  if(((e.ctrlKey||e.metaKey)&&(e.key==='k'||e.key==='K'))||(e.key==='/'&&!typing&&!e.ctrlKey&&!e.metaKey&&!e.altKey)){e.preventDefault();if(!srchEl)openSearch();}
});
function initTopbar(){
  const p=PAGE.split('/'),s=subjOfPage;
  const bar=document.createElement('nav');bar.className='pp-top';bar.setAttribute('aria-label','Navigace portálu');
  let pn='';
  if(p.length===2&&/^\d+$/.test(p[1])){const K=CAT[s]||[],n=+p[1],pr=K.find(k=>k[0]===n-1),nx=K.find(k=>k[0]===n+1);
    pn=`${pr?`<a class="pp-tb" href="${esc(pr[2])}.html" title="${pr[0]} · ${esc(pr[1])}">← ${pr[0]}</a>`:''}${nx?`<a class="pp-tb" href="${esc(nx[2])}.html" title="${nx[0]} · ${esc(nx[1])}">${nx[0]} →</a>`:`<a class="pp-tb" href="../${s}_trenazer_zkousky.html">Trenažér →</a>`}`;}
  const due=dueCount();
  bar.innerHTML=`<a class="pp-tb pp-logo" href="${ROOTP}index.html" title="Rozcestník">⌂<span> Portál</span></a>
    ${s?`<span class="pp-sep">›</span><a class="pp-tb pp-sj" href="${ROOTP}${s}/index.html" style="color:${SUBJ[s].c}">${s}</a>`:''}
    ${pageLabel()?`<span class="pp-sep">›</span><span class="pp-cur">${esc(pageLabel())}</span>`:''}
    <span class="pp-sp"></span>${pn}
    <button type="button" class="pp-tb pp-sb" title="Hledat ve všech předmětech (Ctrl+K nebo /)" aria-label="Hledat">⌕<span class="pp-rvt"> Hledat</span></button>
    <a class="pp-tb pp-rv" href="${ROOTP}opakovani.html${s?'#'+s:''}" title="Denní trénink: rozložené opakování všech předmětů" aria-label="Trénink"><span class="pp-rvi" aria-hidden="true">↻</span><span class="pp-rvt">Trénink</span>${due?` <span class="pp-badge">${due}</span>`:''}</a>
    <button type="button" class="pp-tb pp-menu" aria-haspopup="dialog" title="Všechny předměty a kapitoly (klávesa M)">☰<span> Menu</span></button>`;
  document.body.prepend(bar);
  bar.querySelector('.pp-menu').onclick=()=>openNav();bar.querySelector('.pp-sb').onclick=()=>openSearch();
  /* plovoucí tlačítko, když lišta odjede */
  const fab=document.createElement('button');fab.type='button';fab.className='pp-fab';fab.innerHTML='☰ <span>Menu</span>';fab.title='Všechny předměty a kapitoly (klávesa M)';fab.onclick=()=>openNav();
  document.body.appendChild(fab);
  const io=new IntersectionObserver(es=>{fab.classList.toggle('on',!es[0].isIntersecting);});io.observe(bar);
  subs.push(()=>{const b=bar.querySelector('.pp-rv');const n=dueCount();b.innerHTML='<span class="pp-rvi" aria-hidden="true">↻</span><span class="pp-rvt">Trénink</span>'+(n?` <span class="pp-badge">${n}</span>`:'');});
}

/* ---------- export / import ---------- */
function exportData(){return JSON.stringify(read()||D);}
function importData(txt){const o=JSON.parse(txt);if(!o||typeof o!=='object'||!o.ch)throw new Error('format');
  const cur=read()||norm({});const n=norm(o);
  // sloučit: zvládnuté a přečtené se sčítají, nejlepší kvíz se bere vyšší, pokusy se spojí
  for(const k in n.ch){const a=cur.ch[k]||{},b=n.ch[k];const m=Object.assign({},a,b);m.s=Object.assign({},a.s,b.s);m.done=a.done||b.done?1:0;
    if(a.q&&b.q)m.q=a.q[0]/a.q[1]>=b.q[0]/b.q[1]?a.q:b.q;m.t=Math.max(a.t||0,b.t||0);cur.ch[k]=m;}
  for(const s in n.ex){const ts=new Set((cur.ex[s]||[]).map(x=>x.t));cur.ex[s]=(cur.ex[s]||[]).concat(n.ex[s].filter(x=>!ts.has(x.t))).sort((a,b)=>a.t-b.t).slice(-40);}
  for(const k in n.day)cur.day[k]=Math.max(cur.day[k]||0,n.day[k]);
  for(const k in n.tm)cur.tm[k]=Math.max(cur.tm[k]||0,n.tm[k]);
  for(const k in n.last)if(!cur.last[k]||(n.last[k].t||0)>(cur.last[k].t||0))cur.last[k]=n.last[k];
  Object.assign(cur.vis,n.vis);
  for(const k in n.sr){const a=cur.sr[k],b=n.sr[k];if(!a||(b.lt||0)>(a.lt||0))cur.sr[k]=b;}
  for(const k in n.rl){const a=cur.rl[k]||[0,0,0],b=n.rl[k];cur.rl[k]=a.map((x,i)=>Math.max(x,b[i]||0));}
  for(const k in n.cal){const a=cur.cal[k]||[0,0],b=n.cal[k];cur.cal[k]=[Math.max(a[0],b[0]),Math.max(a[1],b[1])];}
  Object.assign(cur.cfg,n.cfg);
  for(const k in n.rv){const a=cur.rv[k],b=n.rv[k];if(!a||(b.lt||0)>(a.lt||0))cur.rv[k]=b;}
  D=cur;try{localStorage.setItem(KEY,JSON.stringify(D));}catch(e){canStore=false;throw e;}emit();}
function resetData(){D=norm({});try{localStorage.removeItem(KEY);}catch(e){}emit();}

window.Postup={openSearch,addMistake,removeMistake,rvAnswer,rvList,rvDue,openNav,BOX_DAYS,CAT,SUBJ,ORDER,get:()=>D,subjStats,chRec,chPct,chState,nextChapter,exam,newAttempt,ask,toast,exportData,importData,resetData,onChange:f=>subs.push(f),fmtMin,fmtAgo,fmtDate,esc,num,today,canStore:()=>canStore,dueCount,srAnswer,srList,srDue,srR,srPreview,loadBank,memStats,streak,examDays,examDates,chOpened,cfg,dayStart,addDays,DAY};

function initPWA(){
  if(!/^https?:$/.test(location.protocol))return;
  if(!document.querySelector('link[rel=manifest]')){const l=document.createElement('link');l.rel='manifest';l.href=ROOTP+'manifest.webmanifest';document.head.appendChild(l);
    const m=document.createElement('meta');m.name='theme-color';m.content='#0f1117';document.head.appendChild(m);
    const a=document.createElement('link');a.rel='apple-touch-icon';a.href=ROOTP+'icon-192.png';document.head.appendChild(a);}
  if('serviceWorker' in navigator)navigator.serviceWorker.register(ROOTP+'sw.js',{scope:ROOTP||'./'}).catch(()=>{});
}
function boot(){
  addCSS();try{initPWA();}catch(e){}
  if(PAGE&&PAGE!=='home')initTopbar();
  const p=PAGE.split('/');
  if(p.length===2&&/^\d+$/.test(p[1]))initChapter(p[0],+p[1]);
  else if(p.length===2&&p[1]==='trenazer')initTrainer(p[0]);
  else if(p.length===2&&p[1]==='tahak')initCheat(p[0]);
  else if(p.length===1&&CAT[p[0]])initSubject(p[0]);
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
})();
