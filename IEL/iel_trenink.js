/* IEL · trénink: krokový dril s mizející nápovědou, „Najdi chybu“ a mix podle slabin.
   Načítá se za vloženým skriptem stránky (používá jeho Sch, schHTML, plot, fmt, eng, tx, txe, parseNum, near, renderMath).
   Statistiky jen v tomto prohlížeči: localStorage „iel-trenink-v1“.
   Metoda: řešený příklad → příklad s doplňováním kroků → samostatně → jen výsledek (fading, Renkl & Atkinson),
   okamžitá zpětná vazba u každého kroku, vybavování z paměti a míchání typů (Dunlosky a kol. 2013). */
(function(){
'use strict';
const KEY='iel-trenink-v1';
function load(){try{const d=JSON.parse(localStorage.getItem(KEY)||'{}');d.t=d.t||{};d.spot=d.spot||{};return d;}catch(e){return {t:{},spot:{}};}}
function save(d){try{localStorage.setItem(KEY,JSON.stringify(d));}catch(e){}}
let ST=load();
addEventListener('storage',e=>{if(e.key===KEY)ST=load();});

/* ---------- pomocné ---------- */
const pk=a=>a[Math.floor(Math.random()*a.length)];
const ri=(a,b)=>Math.floor(Math.random()*(b-a+1))+a;
const E=(lo,hi)=>rndE(lo,hi);
const V=(x,u,s)=>txe(x,u,s||3).replace(/Ω\}$/,'}\\Omega');           /* TeX číslo s jednotkou */
const N=(x,s)=>tx(x,s||4);                  /* TeX číslo */
const par=(a,b)=>a*b/(a+b);
const deg=r=>r*180/Math.PI;
const fig=(w,h,f,cap)=>schHTML(w,h,f,cap);

/* ---------- styl ---------- */
const css=`
.dr{background:var(--card);border:1px solid var(--line);border-radius:18px;padding:18px 20px;box-shadow:var(--sh);margin:14px 0}
.dr-types{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:10px}
.dr-types button{font-size:14px;padding:6px 11px;display:inline-flex;gap:7px;align-items:center}
.dr-types button.sel{border-color:var(--def);color:var(--def);background:#172036}
.dr-dot{width:9px;height:9px;border-radius:50%;background:#2b3140;display:inline-block;flex:none}
.dr-dot.m1{background:var(--past)}.dr-dot.m2{background:var(--tip)}.dr-dot.m3{background:var(--postup)}
.dr-lv{display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin:4px 0 10px;font-size:14px;color:var(--muted)}
.dr-lv button{font-size:13.5px;padding:5px 11px;border-radius:99px}
.dr-lv button.sel{background:#1d2b1a;border-color:var(--postup);color:var(--postup)}
.dr-task{padding:14px 16px;background:#12151d;border-radius:12px;border:1px dashed var(--line);margin:8px 0 12px}
.dr-task .fig{margin:10px 0 0}
.dr-src{font-size:12.5px;color:var(--postup);border:1px solid #2f4523;border-radius:99px;padding:1px 9px;margin-left:6px;white-space:nowrap}
.dr-steps{list-style:none;margin:0;padding:0;counter-reset:st}
.dr-st{position:relative;padding:10px 0 10px 44px;border-top:1px solid #1f2430;animation:fade .22s ease}
.dr-st::before{counter-increment:st;content:counter(st);position:absolute;left:0;top:11px;width:29px;height:29px;border-radius:50%;background:#1f2430;color:var(--muted);font-weight:700;font-size:14px;display:grid;place-items:center}
.dr-st.cur::before{background:#172036;color:var(--def);box-shadow:0 0 0 2px #2c3d63}
.dr-st.ok::before{content:"✓";background:#1d2b1a;color:var(--postup)}
.dr-st.shown::before{content:"!";background:#2e2716;color:var(--tip)}
.dr-st.hid{display:none}
.dr-q{margin-bottom:6px}
.dr-h{font-size:15px;color:var(--muted);background:#12151d;border-left:3px solid var(--veta);border-radius:8px;padding:6px 10px;margin:6px 0}
.dr-in{display:flex;flex-wrap:wrap;gap:8px;align-items:center}
.dr-in input{width:130px}.dr-in select{font:inherit;font-size:15px;background:#0f1117;border:1px solid var(--line);color:var(--text);border-radius:9px;padding:6px 8px}
.dr-in .u{color:var(--muted);font-size:15px;min-width:20px}
.dr-in button{font-size:14px;padding:6px 12px}
.dr-fb{font-size:14.5px;font-weight:600;margin-top:6px}
.dr-fb.ok{color:var(--postup)}.dr-fb.bad{color:var(--past)}.dr-fb.warn{color:var(--tip)}
.dr-w{font-size:15.5px;margin-top:6px;padding:8px 12px;background:#141a14;border:1px solid #24361f;border-radius:10px}
.dr-st.shown .dr-w{background:#1d1a12;border-color:#3d3420}
.dr-end{margin-top:12px;padding:12px 14px;border-radius:12px;background:#12151d;border:1px solid var(--line);display:none}
.dr-end.on{display:block;animation:fade .22s}
.dr-bar{display:flex;flex-wrap:wrap;gap:8px;margin-top:12px;align-items:center}
.dr-bar .sp{margin-left:auto;font-size:14px;color:var(--muted)}
.dr-sum{display:none}
.dr .ok input,.dr .ok select{border-color:var(--postup)}.dr .bad input,.dr .bad select{border-color:var(--past)}
.dr-tip{font-size:14px;color:var(--muted);margin:2px 0 8px}
.spot{background:var(--card);border:1px solid var(--line);border-left:4px solid var(--past);border-radius:var(--r);padding:14px 20px;margin:16px 0;box-shadow:var(--sh)}
.spot .lbl{font-size:12.5px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:var(--past);margin-bottom:4px}
.spot ol{list-style:none;padding:0;margin:10px 0;counter-reset:sl}
.spot li{position:relative;padding:8px 12px 8px 42px;margin:6px 0;border:1px solid var(--line);border-radius:10px;background:#12151d;cursor:pointer;transition:all .15s}
.spot li::before{counter-increment:sl;content:counter(sl);position:absolute;left:12px;top:8px;color:var(--muted);font-weight:700}
.spot li:hover{border-color:#3a4256}
.spot li.right{border-color:var(--postup);background:#1a2617}.spot li.wrong{border-color:var(--past);background:#2a1820}
.spot.done li{cursor:default}
.spot .ex{display:none;margin-top:8px;color:var(--text);font-size:15.5px}
.spot.done .ex{display:block;animation:fade .2s}
.mst{display:grid;grid-template-columns:minmax(0,1fr) 120px 54px;gap:4px 12px;font-size:14.5px;align-items:center}
.mst .h{color:var(--muted);font-size:12.5px;text-transform:uppercase;letter-spacing:.05em}
.mst .bar{height:8px;border-radius:5px;background:#232836;overflow:hidden}.mst .bar i{display:block;height:100%}
.mst .ch{grid-column:1/-1;margin-top:8px;color:var(--muted);font-weight:700;font-size:13px}
.mixhead{display:flex;flex-wrap:wrap;gap:10px;align-items:center;margin-bottom:8px}
.mixhead .pill{font-size:13.5px;padding:3px 10px;border-radius:99px;background:#1f2430;border:1px solid var(--line);color:var(--muted)}
@media (max-width:700px){
  .dr-types{flex-wrap:nowrap;overflow-x:auto;padding-bottom:6px;scrollbar-width:thin;-webkit-overflow-scrolling:touch}.dr-types>*{flex:none;white-space:nowrap}.dr{padding:14px 12px}.dr-st{padding-left:38px}.mst{grid-template-columns:minmax(0,1fr) 70px 44px}}
@media print{.dr,.spot{box-shadow:none}.dr-types,.dr-lv,.dr-bar,.dr-in button{display:none!important}}
`;
const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);

/* =====================================================================
   SCHÉMATA pro dril (malá, kreslí se do úlohy)
   ===================================================================== */
const SX={
  divLoad:(o)=>fig(380,200,s=>{s.V(40,170,40,40,{plus:'b',l:'U',v:o.U});s.R(40,40,200,40,{l:'R_1',v:o.R1});s.wire([[200,40],[320,40]]);s.dot(200,40);
    s.R(200,40,200,170,{l:'R_2',v:o.R2,side:-1,ua:{l:'U_2',dir:1}});s.R(320,40,320,170,{l:'R_z',v:o.Rz});s.I(320,64,'d','I_z',{p:'l'});s.wire([[40,170],[320,170]]);s.dot(200,170);}),
  curDiv:(o)=>fig(340,190,s=>{s.Isrc(40,160,40,40,{l:'I',v:o.I,dir:-1});s.wire([[40,40],[280,40]]);s.dot(160,40);s.R(160,40,160,160,{l:'R_1',v:o.R1,side:-1});s.I(160,64,'d','I_1',{p:'r'});
    s.R(280,40,280,160,{l:'R_2',v:o.R2});s.I(280,64,'d','I_2',{p:'l'});s.wire([[40,160],[280,160]]);s.dot(160,160);}),
  serPar:(o)=>fig(380,200,s=>{s.V(40,170,40,40,{plus:'b',l:'U',v:o.U});s.R(40,40,200,40,{l:'R_1',v:o.R1});s.I(70,40,'r','I');s.wire([[200,40],[320,40]]);s.dot(200,40);
    s.R(200,40,200,170,{l:'R_2',v:o.R2,side:-1});s.R(320,40,320,170,{l:'R_3',v:o.R3,ua:{l:'U_3',dir:1}});s.I(320,64,'d','I_3',{p:'l'});s.wire([[40,170],[320,170]]);s.dot(200,170);}),
  thev:(o)=>fig(420,200,s=>{s.V(40,170,40,40,{plus:'b',l:'U_0',v:o.U0});s.R(40,40,180,40,{l:'R_1',v:o.R1});s.dot(180,40);s.R(180,40,180,170,{l:'R_2',v:o.R2,side:-1});
    s.R(180,40,320,40,{l:'R_3',v:o.R3});s.term(320,40,'A',0,-12);s.term(320,170,'B',0,20);s.wire([[40,170],[316,170]]);s.dot(180,170);
    s.raw('<path class="dash" d="M324 40 H370 M324 170 H370"/>');s.R(370,40,370,170,{l:'R_z',v:o.Rz});}),
  sup:(o)=>fig(420,200,s=>{s.V(40,170,40,40,{plus:'b',l:'U_1',v:o.U1});s.R(40,40,200,40,{l:'R_1',v:o.R1});s.dot(200,40);s.text(200,28,'X',{cls:'val'});
    s.R(200,40,200,170,{l:'R_3',v:o.R3,side:-1,ua:{l:'U_X',dir:1}});s.R(200,40,360,40,{l:'R_2',v:o.R2});s.V(360,170,360,40,{plus:'b',l:'U_2',v:o.U2});s.wire([[40,170],[360,170]]);s.dot(200,170);}),
  bridge:(o)=>fig(460,210,s=>{s.V(40,170,40,50,{plus:'b',l:'U_1',v:o.U1});s.R(40,50,200,50,{l:'R_1',v:o.R1});s.R(40,170,200,170,{l:'R_2',v:o.R2});
    s.dot(200,50);s.dot(200,170);s.text(200,38,'A',{cls:'val'});s.text(200,192,'B',{cls:'val'});s.D(200,50,200,170,{l:'D',side:-1});s.I(200,72,'d','I_D',{p:'r'});
    s.R(200,50,360,50,{l:'R_3',v:o.R3});s.R(200,170,360,170,{l:'R_4',v:o.R4});s.V(360,170,360,50,{plus:'b',l:'U_2',v:o.U2});}),
  volt:(o)=>fig(360,150,s=>{s.term(30,70,'U',0,-12);s.R(34,70,170,70,{l:'R_p',v:'?'});s.comp('M',170,70,290,70,{m:'V',l:'R_i',v:o.Ri});s.wire([[290,70],[320,70],[320,120],[30,120]]);s.term(30,120,'',0,0);}),
  amp:(o)=>fig(360,190,s=>{s.term(30,50,'I',0,-12);s.wire([[34,50],[100,50]]);s.dot(100,50);s.comp('M',100,50,260,50,{m:'A',l:'R_i',v:o.Ri});s.wire([[100,50],[100,130]]);s.R(100,130,260,130,{l:'R_b',v:'?'});s.wire([[260,50],[260,130]]);s.dot(260,50);s.wire([[260,50],[320,50]]);s.term(324,50,'',0,0);}),
  meter:(o)=>fig(340,200,s=>{s.term(40,30,'',0,0);s.R(40,30,40,110,{l:'R_1',side:-1});s.dot(40,110);s.R(40,110,40,180,{l:'R_2',side:-1});s.wire([[40,110],[200,110]]);s.comp('M',200,110,200,180,{m:'V',l:'0–'+o.Um});s.wire([[40,180],[200,180]]);s.U(10,40,10,175,'U_{in}',{dx:-2,a:'end'});}),
  rc:(o)=>fig(360,190,s=>{s.comp(o.sq?'SQ':'V',50,170,50,40,{l:'U_0',v:o.U0,plus:o.sq?undefined:'b'});s.comp('S',50,40,140,40,{l:'S'});s.R(140,40,280,40,{l:'R',v:o.R,ua:{l:'u_R',dir:1}});s.I(165,40,'r','i');
    s.C(280,40,280,170,{l:'C',v:o.C,ua:{l:'u_C',dir:1,side:-1}});s.wire([[50,170],[280,170]]);}),
  rl:(o)=>fig(360,190,s=>{s.V(50,170,50,40,{plus:'b',l:'U',v:o.U});s.comp('S',50,40,140,40,{l:'S'});s.R(140,40,280,40,{l:'R',v:o.R});s.I(165,40,'r','i');
    s.Lc(280,40,280,170,{l:'L',v:o.L,ua:{l:'u_L',dir:1,side:-1}});s.wire([[50,170],[280,170]]);}),
  acser:(o)=>fig(380,190,s=>{s.comp('AC',50,170,50,40,{l:'U',v:o.U});s.R(50,40,o.k==='RLC'?170:280,40,{l:'R',v:o.R});s.I(75,40,'r','I');
    if(o.k==='RLC'){s.Lc(170,40,280,40,{l:'L',v:o.L});s.C(280,40,280,170,{l:'C',v:o.C,ua:{l:'U_C',dir:1,side:-1}});}
    else if(o.k==='RC')s.C(280,40,280,170,{l:'C',v:o.C,ua:{l:'U_C',dir:1,side:-1}});else s.Lc(280,40,280,170,{l:'L',v:o.L,ua:{l:'U_L',dir:1,side:-1}});
    s.wire([[50,170],[280,170]]);}),
  dthev:(o)=>fig(400,200,s=>{s.V(50,170,50,40,{plus:'b',l:'U_0',v:o.U0});s.R(50,40,200,40,{l:'R_1',v:o.R1});s.R(200,40,200,105,{l:'R_2',v:o.R2,side:-1});
    s.D(200,105,200,170,{l:'D',side:-1});s.I(200,120,'d','I_D',{p:'r'});s.wire([[200,40],[320,40]]);s.R(320,40,320,170,{l:'R_3',v:o.R3});s.wire([[50,170],[320,170]]);s.dot(200,40);s.dot(200,170);}),
  dgate:(o)=>fig(360,210,s=>{const and=o.and;s.term(40,80,'A',-10,5,'end');s.term(40,150,'B',-10,5,'end');
    s.D(44,80,200,80,{l:'D_A',rev:and});s.D(44,150,200,150,{l:'D_B',rev:and,side:-1});s.wire([[200,80],[200,150]]);s.dot(200,80);s.dot(200,115);s.wire([[200,115],[300,115]]);s.term(304,115,'C',0,-12);
    if(and){s.R(200,20,200,80,{l:'R',v:o.R,side:-1});s.text(200,14,'+5 V',{cls:'val'});}else{s.R(200,150,200,195,{l:'R',v:o.R,side:-1});s.gnd(200,195);}}),
  bjt:(o)=>fig(400,220,s=>{s.wire([[230,20],[340,20]]);s.term(344,20,'+U_{CC} = '+o.Ucc,-4,-10,'end');s.R(238,20,238,85,{l:o.led?'R_L':'R_C',v:o.RC});
    if(o.led){s.LED(238,85,238,100,{});}
    s.term(40,130,'U_1',0,-12);s.R(44,130,170,130,{l:'R_B',v:o.RB});s.I(150,130,'r','I_B');s.bjt(230,130,false,{labels:true});s.wire([[238,100],[238,100]]);
    s.gnd(238,200);s.wire([[238,160],[238,200]]);s.I(238,52,'d','I_C',{p:'l'});}),
  ozInv:(o)=>fig(360,170,s=>{s.term(20,90,'u_{in}',0,-12);s.R(24,90,110,90,{l:'R_1',v:o.R1});s.wire([[110,90],[130,90]]);s.dot(120,90);
    s.oz(130,75,{vz:true});s.wire([[130,120],[120,120],[120,140]]);s.gnd(120,140);s.wire([[120,90],[120,40]]);s.R(120,40,210,40,{l:'R_2',v:o.R2});s.wire([[210,40],[210,105]]);s.wire([[190,105],[250,105]]);s.dot(210,105);s.term(254,105,'u_{out}',0,-12);}),
  ozNon:(o)=>fig(340,200,s=>{s.term(20,60,'u_{in}',0,-12);s.wire([[24,60],[130,60]]);s.oz(130,45,{plusTop:true});s.wire([[130,90],[110,90],[110,130]]);s.dot(110,130);
    s.R(110,130,210,130,{l:'R_1',v:o.R1});s.wire([[210,130],[210,75]]);s.wire([[190,75],[250,75]]);s.dot(210,75);s.term(254,75,'u_{out}',0,-12);s.R(110,130,110,185,{l:'R_2',v:o.R2,side:-1});s.gnd(110,185);}),
  src:(o)=>fig(340,190,s=>{s.raw('<rect x="22" y="22" width="130" height="160" rx="10" class="dash" style="fill:none"/>');s.text(87,16,'skutečný zdroj',{cls:'val'});
    s.V(50,160,50,50,{plus:'b',l:'U_0',v:o.U0});s.R(50,50,140,50,{l:'R_i',v:o.Ri});s.wire([[140,50],[260,50]]);s.R(260,50,260,160,{l:'R_z',v:o.Rz,ua:{l:'U_z',dir:1}});s.wire([[50,160],[260,160]]);s.I(200,50,'r','I');}),
  zen:(o)=>fig(380,190,s=>{s.V(40,160,40,40,{plus:'b',l:'U_{in}',v:o.Uin});s.R(40,40,180,40,{l:'R',v:o.R});s.I(70,40,'r','I_R');s.dot(180,40);
    s.comp('Z',180,160,180,40,{l:'D_Z',v:o.Uz});s.wire([[180,40],[300,40]]);s.R(300,40,300,160,{l:'R_z',v:o.Rz});s.wire([[40,160],[300,160]]);s.dot(180,160);})
};

/* =====================================================================
   TYPY ÚLOH PRO DRIL
   krok: {q:'otázka', a:číslo|řetězec, u:'jednotka', o:[možnosti], h:'nápověda (vzorec)', w:'vyřešený krok', fin:true = patří do odpovědní tabulky, tol, abs}
   ===================================================================== */
const T={};
T[1]=[
 {id:'c1div',name:'Zatížený dělič',make(){const U=pk([5,9,10,12,24]),R1=E(100,4700),R2=E(220,4700),Rz=E(470,10000);
  const Rp=par(R2,Rz),U2=U*Rp/(R1+Rp),I=U/(R1+Rp),Iz=U2/Rz;
  return {task:`Dělič $R_1=${V(R1,'Ω')}$, $R_2=${V(R2,'Ω')}$ na zdroji $U=${U}\\ \\text{V}$, paralelně k $R_2$ je zátěž $R_z=${V(Rz,'Ω')}$. Určete napětí $U_2$ na zátěži a proud $I_z$.`+SX.divLoad({U:U+' V',R1:eng(R1,'Ω'),R2:eng(R2,'Ω'),Rz:eng(Rz,'Ω')}),
  steps:[{q:'Odpor paralelní kombinace $R_p=R_2\\|R_z$:',a:Rp,u:'Ω',h:'$R_p=\\dfrac{R_2R_z}{R_2+R_z}$ (paralelně: menší než ten menší).',w:`$R_p=\\dfrac{${N(R2)}\\cdot${N(Rz)}}{${N(R2)}+${N(Rz)}}=${V(Rp,'Ω')}$`},
   {q:'Napětí na zátěži $U_2$:',a:U2,u:'V',fin:1,h:'Dělič napětí: $U_2=U\\dfrac{R_p}{R_1+R_p}$. Zátěž patří do $R_p$, ne do $R_2$.',w:`$U_2=${U}\\cdot\\dfrac{${N(Rp)}}{${N(R1)}+${N(Rp)}}=${V(U2,'V')}$. Bez zátěže by bylo ${V(U*R2/(R1+R2),'V')}: zátěž napětí vždy sníží.`},
   {q:'Proud zátěží $I_z$:',a:Iz,u:'A',fin:1,h:'Ohmův zákon na zátěži: $I_z=U_2/R_z$.',w:`$I_z=\\dfrac{${N(U2)}}{${N(Rz)}}=${V(Iz,'A')}$`},
   {q:'Proud ze zdroje $I$:',a:I,u:'A',h:'$I=\\dfrac{U}{R_1+R_p}$, kontrola: $I=I_2+I_z$.',w:`$I=${U}/(${N(R1)}+${N(Rp)})=${V(I,'A')}$; $I_2=U_2/R_2=${V(U2/R2,'A')}$ a $I_2+I_z=${V(U2/R2+Iz,'A')}$ ✓`}]};}},
 {id:'c1cur',name:'Dělič proudu',make(){const I=pk([0.01,0.02,0.05,0.1,1,2]),R1=E(10,4700),R2=E(10,4700);const I1=I*R2/(R1+R2),I2=I-I1,U=I1*R1;
  return {task:`Do dvou paralelních rezistorů $R_1=${V(R1,'Ω')}$ a $R_2=${V(R2,'Ω')}$ teče celkem proud $I=${V(I,'A')}$. Určete proudy $I_1$, $I_2$ a napětí na rezistorech.`+SX.curDiv({I:eng(I,'A'),R1:eng(R1,'Ω'),R2:eng(R2,'Ω')}),
  steps:[{q:'Proud $I_1$ rezistorem $R_1$:',a:I1,u:'A',fin:1,h:'Dělič proudu: $I_1=I\\dfrac{R_2}{R_1+R_2}$ (v čitateli je <b>ten druhý</b> odpor).',w:`$I_1=${N(I)}\\cdot\\dfrac{${N(R2)}}{${N(R1)}+${N(R2)}}=${V(I1,'A')}$`},
   {q:'Proud $I_2$:',a:I2,u:'A',fin:1,h:'I. Kirchhoffův zákon: $I_2=I-I_1$.',w:`$I_2=${V(I,'A')}-${V(I1,'A')}=${V(I2,'A')}$`},
   {q:'Napětí na paralelní dvojici $U$:',a:U,u:'V',h:'$U=R_1I_1=R_2I_2$ (paralelně je napětí stejné).',w:`$U=${N(R1)}\\cdot${N(I1)}=${V(U,'V')}$ a kontrola $R_2I_2=${V(R2*I2,'V')}$ ✓`}]};}},
 {id:'c1ser',name:'Sériově-paralelní obvod',make(){const U=pk([6,10,12,15,24]),R1=E(47,2200),R2=E(100,4700),R3=E(100,4700);const R23=par(R2,R3),Rc=R1+R23,I=U/Rc,U3=I*R23,I3=U3/R3,P1=I*I*R1;
  return {task:`Zdroj $U=${U}\\ \\text{V}$, $R_1=${V(R1,'Ω')}$ v sérii s paralelní dvojicí $R_2=${V(R2,'Ω')}$, $R_3=${V(R3,'Ω')}$. Určete celkový odpor, proud $I$, napětí $U_3$, proud $I_3$ a výkon na $R_1$.`+SX.serPar({U:U+' V',R1:eng(R1,'Ω'),R2:eng(R2,'Ω'),R3:eng(R3,'Ω')}),
  steps:[{q:'Celkový odpor $R_c$:',a:Rc,u:'Ω',h:'$R_c=R_1+R_2\\|R_3$. Zjednodušuj od konce, nejdřív paralelní dvojici.',w:`$R_2\\|R_3=${V(R23,'Ω')}$, $R_c=${V(Rc,'Ω')}$`},
   {q:'Proud ze zdroje $I$:',a:I,u:'A',fin:1,h:'$I=U/R_c$',w:`$I=${U}/${N(Rc)}=${V(I,'A')}$`},
   {q:'Napětí $U_3$ na paralelní dvojici:',a:U3,u:'V',fin:1,h:'$U_3=I\\cdot(R_2\\|R_3)$, nebo $U-R_1I$ (II. KZ).',w:`$U_3=${N(I)}\\cdot${N(R23)}=${V(U3,'V')}$, kontrola $U-R_1I=${V(U-R1*I,'V')}$ ✓`},
   {q:'Proud $I_3$:',a:I3,u:'A',h:'$I_3=U_3/R_3$',w:`$I_3=${V(I3,'A')}$`},
   {q:'Výkon na $R_1$:',a:P1,u:'W',h:'$P=RI^2=UI$',w:`$P_1=${N(R1)}\\cdot${N(I)}^2=${V(P1,'W')}$`}]};}}
];
T[2]=[
 {id:'c2thev',name:'Théveninův náhradní zdroj',make(){const U0=pk([5,10,12,20,24]),R1=E(100,4700),R2=E(100,4700),R3=E(47,2200),Rz=E(100,4700);
  const Ui=U0*R2/(R1+R2),Ri=R3+par(R1,R2),Iz=Ui/(Ri+Rz),Uz=Iz*Rz;
  return {task:`$U_0=${U0}\\ \\text{V}$, $R_1=${V(R1,'Ω')}$, $R_2=${V(R2,'Ω')}$, $R_3=${V(R3,'Ω')}$. Nahraďte obvod vlevo od svorek A-B Théveninovým zdrojem a určete proud zátěží $R_z=${V(Rz,'Ω')}$.`+SX.thev({U0:U0+' V',R1:eng(R1,'Ω'),R2:eng(R2,'Ω'),R3:eng(R3,'Ω'),Rz:eng(Rz,'Ω')}),
  steps:[{q:'Napětí naprázdno $U_i$ (bez $R_z$):',a:Ui,u:'V',fin:1,h:'Bez zátěže teče $R_3$ nulový proud, takže $U_i$ = napětí na $R_2$ v děliči $R_1$, $R_2$.',w:`$U_i=${U0}\\cdot\\dfrac{${N(R2)}}{${N(R1)}+${N(R2)}}=${V(Ui,'V')}$`},
   {q:'Vnitřní odpor $R_i$:',a:Ri,u:'Ω',fin:1,h:'Zdroj napětí nahraď zkratem a dívej se do svorek A-B: $R_i=R_3+R_1\\|R_2$.',w:`$R_i=${N(R3)}+${V(par(R1,R2),'Ω')}=${V(Ri,'Ω')}$`},
   {q:'Proud zátěží $I_z$:',a:Iz,u:'A',fin:1,h:'$I_z=\\dfrac{U_i}{R_i+R_z}$',w:`$I_z=\\dfrac{${N(Ui)}}{${N(Ri)}+${N(Rz)}}=${V(Iz,'A')}$`},
   {q:'Napětí na zátěži $U_z$:',a:Uz,u:'V',h:'$U_z=R_zI_z$',w:`$U_z=${V(Uz,'V')}$`}]};}},
 {id:'c2sup',name:'Superpozice dvou zdrojů',make(){const U1=pk([5,10,12,15]),U2=pk([3,5,6,9,12]),R1=E(100,2200),R2=E(100,2200),R3=E(100,4700);
  const a=U1*par(R2,R3)/(R1+par(R2,R3)),b=U2*par(R1,R3)/(R2+par(R1,R3)),U=a+b;
  return {task:`Dva zdroje $U_1=${U1}\\ \\text{V}$ (přes $R_1=${V(R1,'Ω')}$) a $U_2=${U2}\\ \\text{V}$ (přes $R_2=${V(R2,'Ω')}$) napájejí uzel X, ze kterého vede $R_3=${V(R3,'Ω')}$ na zem. Určete $U_X$ superpozicí a proud $R_3$.`+SX.sup({U1:U1+' V',U2:U2+' V',R1:eng(R1,'Ω'),R2:eng(R2,'Ω'),R3:eng(R3,'Ω')}),
  steps:[{q:'Příspěvek $U_X\'$ jen od $U_1$ ($U_2$ nahrazen zkratem):',a:a,u:'V',h:'$U_2$ zkratuj → $R_2$ je paralelně k $R_3$: $U_X\'=U_1\\dfrac{R_2\\|R_3}{R_1+R_2\\|R_3}$.',w:`$R_2\\|R_3=${V(par(R2,R3),'Ω')}$, $U_X'=${V(a,'V')}$`},
   {q:'Příspěvek $U_X\'\'$ jen od $U_2$:',a:b,u:'V',h:'$U_1$ zkratuj: $U_X\'\'=U_2\\dfrac{R_1\\|R_3}{R_2+R_1\\|R_3}$.',w:`$R_1\\|R_3=${V(par(R1,R3),'Ω')}$, $U_X''=${V(b,'V')}$`},
   {q:'Výsledné $U_X$:',a:U,u:'V',fin:1,h:'Superpozice: sečti příspěvky (oba mají stejnou orientaci).',w:`$U_X=${N(a)}+${N(b)}=${V(U,'V')}$. Kontrola uzlovou metodou: $\\frac{U_1-U_X}{R_1}+\\frac{U_2-U_X}{R_2}=\\frac{U_X}{R_3}$ ✓`},
   {q:'Proud $R_3$:',a:U/R3,u:'A',fin:1,h:'$I_3=U_X/R_3$',w:`$I_3=${V(U/R3,'A')}$`}]};}},
 {id:'c2bridge',name:'Most s diodou (zk. 2017/18 #1)',make(){for(let k=0;k<40;k++){const R1=pk([100,150,200,300]),R2=pk([100,150,200]),R3=pk([200,300,500,600]),R4=pk([100,200,300]),U1=pk([4,5,6,8]),U2=pk([0,1,2]);
  const S=R1+R2+R3+R4,Ix=(U1-U2)/S,Ui=U1-Ix*(R1+R2),Ri=par(R1+R2,R3+R4);if(Ui<1.2)continue;const ID=(Ui-0.7)/Ri;
  return {src:'zk. 2017/18 #1',task:`$R_1=${R1}\\ \\Omega$, $R_2=${R2}\\ \\Omega$, $R_3=${R3}\\ \\Omega$, $R_4=${R4}\\ \\Omega$, $U_1=${U1}\\ \\text{V}$, $U_2=${U2}\\ \\text{V}$. Dioda mezi uzly A a B (anoda v A). Určete $I_D$ Théveninovou větou; diodu nahraďte modelem s prahem 0,7 V (ve zkoušce se odečítá z grafu).`+SX.bridge({U1:U1+' V',U2:U2+' V',R1:R1+' Ω',R2:R2+' Ω',R3:R3+' Ω',R4:R4+' Ω'}),
  steps:[{q:'Proud smyčkou $I_x$ po odpojení diody:',a:Ix,u:'A',h:'Bez diody je jediná smyčka: $I_x=\\dfrac{U_1-U_2}{R_1+R_2+R_3+R_4}$.',w:`$I_x=\\dfrac{${U1}-${U2}}{${S}}=${V(Ix,'A')}$`},
   {q:'Napětí naprázdno $U_i=U_{AB}$:',a:Ui,u:'V',fin:1,h:'II. KZ levou smyčkou: $U_{AB}=U_1-I_x(R_1+R_2)$.',w:`$U_i=${U1}-${N(Ix)}\\cdot${R1+R2}=${V(Ui,'V')}$`},
   {q:'Vnitřní odpor $R_i$:',a:Ri,u:'Ω',fin:1,h:'Oba zdroje zkratuj: z A-B vidíš $(R_1+R_2)\\|(R_3+R_4)$. Pozor, $R_1$ a $R_2$ jsou po zkratu $U_1$ v sérii!',w:`$R_i=${R1+R2}\\|${R3+R4}=${V(Ri,'Ω')}$`},
   {q:'Proud diodou $I_D$ (model 0,7 V):',a:ID,u:'A',fin:1,tol:0.03,h:'$I_D=\\dfrac{U_i-0{,}7}{R_i}$. V grafu: přímka $(U_i;0)$–$(0;U_i/R_i)$ a průsečík s charakteristikou.',w:`$I_D=\\dfrac{${N(Ui)}-0{,}7}{${N(Ri)}}=${V(ID,'A')}$. Zatěžovací přímka protíná osu proudu v $U_i/R_i=${V(Ui/Ri,'A')}$.`}]};}}}
];
T[3]=[
 {id:'c3pred',name:'Předřadník k voltmetru',make(){const Um=pk([0.1,0.2,1,2]),Ri=pk([1000,2000,5000,10000,100000]),U=pk([10,20,50,100]);const Im=Um/Ri,Rp=(U-Um)/Im;
  return {task:`Voltmetr má rozsah $${V(Um,'V')}$ a vnitřní odpor $R_i=${V(Ri,'Ω')}$. Navrhněte předřadník $R_p$ pro rozsah $${U}\\ \\text{V}$.`+SX.volt({Ri:eng(Ri,'Ω')}),
  steps:[{q:'Proud přístrojem při plné výchylce $I_m$:',a:Im,u:'A',h:'$I_m=U_m/R_i$ (přístroj je jen rezistor, který ukazuje napětí).',w:`$I_m=${V(Um,'V')}/${V(Ri,'Ω')}=${V(Im,'A')}$`},
   {q:'Předřadník $R_p$:',a:Rp,u:'Ω',fin:1,h:'V sérii teče stejný proud: $R_p=\\dfrac{U-U_m}{I_m}=R_i\\left(\\dfrac{U}{U_m}-1\\right)$.',w:`$R_p=\\dfrac{${U}-${N(Um)}}{${N(Im)}}=${V(Rp,'Ω')}$`},
   {q:'Vstupní odpor celého voltmetru:',a:Ri+Rp,u:'Ω',h:'$R_i+R_p$ (čím větší, tím méně voltmetr ovlivní obvod).',w:`$${V(Ri+Rp,'Ω')}$, tedy $${V((Ri+Rp)/U,'Ω')}$ na volt.`}]};}},
 {id:'c3bocnik',name:'Bočník k ampérmetru',make(){const Im=pk([1e-4,1e-3,0.01]),Ri=pk([10,20,50,100,500]),I=pk([0.1,0.5,1,5]);const Um=Im*Ri,Ib=I-Im,Rb=Um/Ib;
  return {task:`Ampérmetr má rozsah $${V(Im,'A')}$ a vnitřní odpor $R_i=${V(Ri,'Ω')}$. Navrhněte bočník $R_b$ pro rozsah $${V(I,'A')}$.`+SX.amp({Ri:eng(Ri,'Ω')}),
  steps:[{q:'Napětí na přístroji při plné výchylce $U_m$:',a:Um,u:'V',h:'$U_m=R_iI_m$',w:`$U_m=${N(Ri)}\\cdot${N(Im)}=${V(Um,'V')}$`},
   {q:'Proud bočníkem $I_b$:',a:Ib,u:'A',h:'Zbytek proudu jde bočníkem: $I_b=I-I_m$.',w:`$I_b=${V(Ib,'A')}$`},
   {q:'Bočník $R_b$:',a:Rb,u:'Ω',fin:1,h:'Paralelně stejné napětí: $R_b=\\dfrac{U_m}{I-I_m}=\\dfrac{R_i}{n-1}$, kde $n=I/I_m$.',w:`$R_b=${V(Um,'V')}/${V(Ib,'A')}=${V(Rb,'Ω',4)}$ (velmi malý odpor).`}]};}},
 {id:'c3div',name:'Dělič pro přístroj (zk. 2025 #1)',make(){const Uin=pk([10,20,50,100,200]),Um=pk([0.2,0.2,2]),Rin=pk([1,2,5,10])*1e6;if(Um>=Uin)return this.make();const k=Um/Uin,R2=k*Rin,R1=Rin-R2;
  return {src:'zk. 2025 #1',task:`Vstupní napětí je v rozsahu 0–${Uin} V, měřicí rozsah přístroje 0–${eng(Um,'V')}. Vnitřní odpor přístroje zanedbejte. Vstupní odpor celého zapojení má být ${eng(Rin,'Ω')}. Určete $R_1$ a $R_2$.`+SX.meter({Um:eng(Um,'V')}),
  steps:[{q:'Dělicí poměr $k=U_m/U_{in}$:',a:k,u:'',h:'Kolikrát se má napětí zmenšit.',w:`$k=${N(Um)}/${Uin}=${N(k)}$`},
   {q:'$R_2$ (přístroj je paralelně k němu):',a:R2,u:'Ω',fin:1,h:'$R_1+R_2=R_{in}$ a $\\dfrac{R_2}{R_1+R_2}=k$, takže $R_2=kR_{in}$.',w:`$R_2=${N(k)}\\cdot${V(Rin,'Ω')}=${V(R2,'Ω')}$`},
   {q:'$R_1$:',a:R1,u:'Ω',fin:1,h:'$R_1=R_{in}-R_2$',w:`$R_1=${V(R1,'Ω')}$`}]};}}
];
T[4]=[
 {id:'c4ser',name:'Kondenzátory v sérii',make(){const C1=pk([1,2,4.7,10,22])*1e-6,C2=pk([1,2.2,3.3,10,47])*1e-6,U=pk([5,10,12,24]);const Cs=par(C1,C2),Q=Cs*U;
  return {task:`Kondenzátory $C_1=${V(C1,'F')}$ a $C_2=${V(C2,'F')}$ jsou v sérii na napětí $U=${U}\\ \\text{V}$ (na začátku vybité). Určete výslednou kapacitu, náboj a napětí na každém.`,
  steps:[{q:'Výsledná kapacita $C_s$:',a:Cs,u:'F',fin:1,h:'Sériově se kapacity skládají jako odpory paralelně: $C_s=\\dfrac{C_1C_2}{C_1+C_2}$.',w:`$C_s=${V(Cs,'F')}$ (menší než menší z nich)`},
   {q:'Náboj $Q$ (stejný na obou):',a:Q,u:'C',h:'$Q=C_sU$; v sérii teče stejný proud, takže mají stejný náboj.',w:`$Q=${V(Cs,'F')}\\cdot${U}=${V(Q,'C')}$`},
   {q:'Napětí na $C_1$:',a:Q/C1,u:'V',fin:1,h:'$U_1=Q/C_1$; větší napětí je na <b>menším</b> kondenzátoru.',w:`$U_1=${V(Q/C1,'V')}$`},
   {q:'Napětí na $C_2$:',a:Q/C2,u:'V',fin:1,h:'$U_2=Q/C_2$, kontrola $U_1+U_2=U$.',w:`$U_2=${V(Q/C2,'V')}$, součet ${V(U,'V')} ✓`}]};}},
 {id:'c4ramp',name:'Proud kondenzátorem a energie',make(){const C=pk([1,2.2,4.7,10,100])*1e-6,dU=pk([2,5,10]),dt=pk([1e-3,2e-3,5e-3,1e-2]);const i=C*dU/dt,W=0.5*C*dU*dU;
  return {task:`Napětí na kondenzátoru $C=${V(C,'F')}$ roste rovnoměrně z 0 na $${dU}\\ \\text{V}$ za $${V(dt,'s')}$. Určete proud a energii na konci.`,
  steps:[{q:'Proud $i$:',a:i,u:'A',fin:1,h:'$i=C\\dfrac{du}{dt}$; při lineárním růstu $du/dt=\\Delta U/\\Delta t$.',w:`$i=${V(C,'F')}\\cdot\\dfrac{${dU}}{${V(dt,'s')}}=${V(i,'A')}$ (konstantní)`},
   {q:'Energie na konci $W$:',a:W,u:'J',fin:1,h:'$W=\\tfrac12CU^2$',w:`$W=\\tfrac12\\cdot${V(C,'F')}\\cdot${dU}^2=${V(W,'J')}$`},
   {q:'Náboj na konci $Q$:',a:C*dU,u:'C',h:'$Q=CU$, nebo $Q=i\\Delta t$.',w:`$Q=${V(C*dU,'C')}=i\\Delta t$ ✓`}]};}},
 {id:'c4L',name:'Cívka: napětí a energie',make(){const L=pk([10,22,47,100,470])*1e-3,dI=pk([0.1,0.2,0.5,1]),dt=pk([1e-3,2e-3,1e-2]);const u=L*dI/dt,W=0.5*L*dI*dI;
  return {task:`Proud cívkou $L=${V(L,'H')}$ roste rovnoměrně z 0 na $${V(dI,'A')}$ za $${V(dt,'s')}$. Určete napětí na cívce a energii na konci.`,
  steps:[{q:'Napětí $u_L$:',a:u,u:'V',fin:1,h:'$u_L=L\\dfrac{di}{dt}$',w:`$u_L=${V(L,'H')}\\cdot\\dfrac{${V(dI,'A')}}{${V(dt,'s')}}=${V(u,'V')}$`},
   {q:'Energie magnetického pole $W$:',a:W,u:'J',fin:1,h:'$W=\\tfrac12LI^2$',w:`$W=${V(W,'J')}$`},
   {q:'Proud cívkou těsně po rozpojení obvodu (v čase $0^+$):',a:dI,u:'A',h:'Proud cívkou se nemění skokem (energie nemůže zmizet okamžitě).',w:`Pořád $${V(dI,'A')}$: proto při rozpojení cívky vzniká přepětí a dává se k ní nulová dioda.`}]};}}
];
T[5]=[
 {id:'c5rc',name:'Nabíjení RC',make(){const U0=pk([1,5,10,12]),R=E(100,10000),C=pk([1,2.2,4.7,10,22,47,100])*1e-6,k=pk([0.5,1,2,3]);const tau=R*C,t1=k*tau,u1=U0*(1-Math.exp(-k));
  return {task:`$U_0=${U0}\\ \\text{V}$, $R=${V(R,'Ω')}$, $C=${V(C,'F')}$, $u_C(0)=0$. V čase 0 sepne spínač. Určete $\\tau$, počáteční proud, $u_C$ v čase $t_1=${V(t1,'s')}$ a čas, kdy $u_C$ dosáhne 90 % $U_0$.`+SX.rc({U0:U0+' V',R:eng(R,'Ω'),C:eng(C,'F')}),
  steps:[{q:'Časová konstanta $\\tau$:',a:tau,u:'s',fin:1,h:'$\\tau=RC$',w:`$\\tau=${V(R,'Ω')}\\cdot${V(C,'F')}=${V(tau,'s')}$`},
   {q:'Proud v čase $0^+$:',a:U0/R,u:'A',h:'V $t=0^+$ je kondenzátor vybitý ($u_C=0$, napětí se nemění skokem), celé $U_0$ je na R.',w:`$i(0^+)=U_0/R=${V(U0/R,'A')}$`},
   {q:'$u_C(t_1)$:',a:u1,u:'V',fin:1,tol:0.02,h:'$u_C(t)=U_0\\left(1-e^{-t/\\tau}\\right)$',w:`$t_1/\\tau=${N(k)}$: $u_C=${U0}(1-e^{-${N(k)}})=${V(u1,'V')}$`},
   {q:'Čas $t_{90}$ (90 % $U_0$):',a:tau*Math.log(10),u:'s',fin:1,tol:0.02,h:'$1-e^{-t/\\tau}=0{,}9\\Rightarrow t=\\tau\\ln10\\approx2{,}3\\tau$',w:`$t_{90}=${N(Math.log(10),3)}\\cdot${V(tau,'s')}=${V(tau*Math.log(10),'s')}$`}]};}},
 {id:'c5pulse',name:'RC a obdélníkové impulzy (zk. 2/2023 #3)',make(){const R=pk([1,1,2,0.5]),C=pk([1,0.5,1,0.1,2]),tau=R*C,a=Math.exp(-1/tau),u1=1-a,u2=u1*a,u3=1-(1-u2)*a;
  return {src:'zk. 2/2023 #3, 2017/18 #7',task:`$R=${N(R)}\\ \\Omega$, $C=${N(C)}\\ \\text{F}$, $u_C(0)=0$, $U_0$ je série impulzů 1 V (0–1 s, 2–3 s, …, jinak 0). Sestavte rovnici a určete $u_C(1\\ \\text{s})$, $u_C(2\\ \\text{s})$, $u_C(3\\ \\text{s})$.`+SX.rc({sq:1,U0:'',R:N(R).replace('{,}',',')+' Ω',C:N(C).replace('{,}',',')+' F'}),
  steps:[{q:'Diferenciální rovnice $f(u_C\',u_C)=0$:',a:`RC·u′C + uC − u0 = 0`,o:['RC·u′C + uC − u0 = 0','RC·u′C − uC + u0 = 0','u′C + RC·uC − u0 = 0','R·u′C + C·uC = u0'],fin:1,h:'II. KZ: $u_0=u_R+u_C$, $u_R=Ri$, $i=Cu_C\'$.',w:`$u_0=RCu_C'+u_C\\Rightarrow ${N(tau)}u_C'+u_C-u_0=0$`},
   {q:'Časová konstanta $\\tau$:',a:tau,u:'s',h:'$\\tau=RC$. Za 1 s uběhne $1/\\tau$ časových konstant.',w:`$\\tau=${N(tau)}\\ \\text{s}$; ${tau<=0.21?'za 1 s ($\\ge5\\tau$) se kondenzátor úplně nabije a zase vybije':'za 1 s se nestihne nabít úplně'}.`},
   {q:'$u_C(1\\ \\text{s})$:',a:u1,u:'V',fin:1,abs:0.01,h:'Nabíjení z nuly: $u_C=1-e^{-t/\\tau}$.',w:`$u_C(1)=1-e^{-${N(1/tau,3)}}=${V(u1,'V')}$`},
   {q:'$u_C(2\\ \\text{s})$:',a:u2,u:'V',fin:1,abs:0.01,h:'Vybíjení od hodnoty $u_C(1)$: $u_C(2)=u_C(1)e^{-1/\\tau}$.',w:`$u_C(2)=${N(u1,3)}\\cdot e^{-${N(1/tau,3)}}=${V(u2,'V')}$`},
   {q:'$u_C(3\\ \\text{s})$:',a:u3,u:'V',abs:0.01,h:'Nabíjení od $u_C(2)$ k 1 V: $u_C(3)=1-(1-u_C(2))e^{-1/\\tau}$.',w:`$u_C(3)=${V(u3,'V')}$. Každý úsek začíná tam, kde předchozí skončil.`}]};}},
 {id:'c5rl',name:'Zapnutí RL',make(){const U=pk([5,10,12,24]),R=E(10,1000),L=pk([1,10,47,100,470])*1e-3;const tau=L/R,I=U/R;
  return {task:`Spínač připojí sériové RL ($R=${V(R,'Ω')}$, $L=${V(L,'H')}$) ke zdroji $U=${U}\\ \\text{V}$. Určete $\\tau$, ustálený proud, proud v čase $\\tau$ a napětí na cívce v $0^+$.`+SX.rl({U:U+' V',R:eng(R,'Ω'),L:eng(L,'H')}),
  steps:[{q:'Časová konstanta $\\tau$:',a:tau,u:'s',fin:1,h:'U RL je $\\tau=L/R$ (ne $LR$).',w:`$\\tau=${V(L,'H')}/${V(R,'Ω')}=${V(tau,'s')}$`},
   {q:'Ustálený proud $I_\\infty$:',a:I,u:'A',fin:1,h:'V ustáleném stavu je cívka zkrat: $I_\\infty=U/R$.',w:`$I_\\infty=${V(I,'A')}$`},
   {q:'$i(\\tau)$:',a:I*(1-Math.exp(-1)),u:'A',fin:1,h:'$i(t)=I_\\infty(1-e^{-t/\\tau})$, v $t=\\tau$ je to 63,2 %.',w:`$i(\\tau)=0{,}632\\cdot${V(I,'A')}=${V(I*(1-Math.exp(-1)),'A')}$`},
   {q:'$u_L(0^+)$:',a:U,u:'V',h:'Proud cívkou nemůže skočit, v $0^+$ je $i=0$, na R není úbytek.',w:`$u_L(0^+)=U=${U}\\ \\text{V}$, pak klesá jako $Ue^{-t/\\tau}$.`}]};}},
 {id:'c5design',name:'Návrh C z průběhu (zk. 2015/16 #10)',make(){const R=pk([1,2,4,5,10]),U0=pk([2,4,5,10]),a=pk([0.5,0.25,1,2,0.1]);const tau=1/a,C=tau/R;
  return {src:'zk. 2015/16 #10',task:`V obvodu $R$, $C$ se spínačem je $u_C(0)=0$, $R=${R}\\ \\Omega$, $U_0=${U0}\\ \\text{V}$. Určete kapacitu $C$ tak, aby nabíjení probíhalo podle $u_C(t)=${U0}\\left(1-e^{-${N(a)}t}\\right)$.`+SX.rc({U0:U0+' V',R:R+' Ω',C:'?'}),
  steps:[{q:'Rovnice obvodu:',a:'RC·u′C + uC = U0',o:['RC·u′C + uC = U0','u′C + RC·uC = U0','R·u′C + uC/C = U0'],h:'$U_0=Ri+u_C$, $i=Cu_C\'$.',w:`$${R}C\\,u_C'+u_C=${U0}$, řešení $u_C=U_0(1-e^{-t/RC})$.`},
   {q:'Časová konstanta $\\tau$ z exponentu:',a:tau,u:'s',h:'Exponent má tvar $-t/\\tau$, tedy $\\tau=1/a$.',w:`$\\tau=1/${N(a)}=${V(tau,'s')}$`},
   {q:'Kapacita $C$:',a:C,u:'F',fin:1,h:'$C=\\tau/R$',w:`$C=${N(tau)}/${R}=${V(C,'F')}$`}]};}}
];
T[6]=[
 {id:'c6rc',name:'Sériové RC: amplitudy a fáze',make(){const U=pk([1,2,5,10]),R=pk([1,2,4,10,100]),w=pk([1,10,100,1000]),C=pk([0.5,1,2])/(w*R);const X=1/(w*C),Z=Math.hypot(R,X),I=U/Z,ph=-deg(Math.atan(X/R));
  return {task:`$u(t)=${U}\\sin(${w}t)$ V na sériovém RC: $R=${V(R,'Ω')}$, $C=${V(C,'F')}$. Určete $X_C$, $|\\hat Z|$, fázi impedance, amplitudu proudu a amplitudu $U_C$.`+SX.acser({k:'RC',U:'',R:eng(R,'Ω'),C:eng(C,'F')}),
  steps:[{q:'Reaktance $X_C$:',a:X,u:'Ω',h:'$X_C=\\dfrac{1}{\\omega C}$; $\\hat Z_C=-jX_C$.',w:`$X_C=\\dfrac{1}{${w}\\cdot${V(C,'F')}}=${V(X,'Ω')}$`},
   {q:'$|\\hat Z|$:',a:Z,u:'Ω',fin:1,h:'$\\hat Z=R-jX_C$, $|\\hat Z|=\\sqrt{R^2+X_C^2}$',w:`$\\hat Z=${N(R)}-j${N(X)}$, $|\\hat Z|=${V(Z,'Ω')}$`},
   {q:'Fáze impedance $\\varphi$ (ve stupních):',a:ph,u:'°',abs:0.6,fin:1,h:'$\\varphi=\\arctan\\dfrac{-X_C}{R}$; u RC je záporná (proud předbíhá napětí).',w:`$\\varphi=\\arctan(${N(-X/R)})=${N(ph,3)}°$`},
   {q:'Amplituda proudu $I$:',a:I,u:'A',fin:1,h:'$I=U/|\\hat Z|$',w:`$I=${U}/${N(Z)}=${V(I,'A')}$`},
   {q:'Amplituda $U_C$:',a:I*X,u:'V',fin:1,h:'$U_C=X_C\\cdot I$; kontrola $U_R^2+U_C^2=U^2$.',w:`$U_C=${V(I*X,'V')}$, $U_R=${V(I*R,'V')}$, $\\sqrt{U_R^2+U_C^2}=${V(Math.hypot(I*X,I*R),'V')}$ ✓`}]};}},
 {id:'c6rl',name:'Sériové RL: amplitudy a fáze',make(){const U=pk([1,2,5,10]),R=pk([1,2,4,10,100]),w=pk([1,10,100,1000]),L=pk([0.5,1,2])*R/w;const X=w*L,Z=Math.hypot(R,X),I=U/Z,ph=deg(Math.atan(X/R));
  return {task:`$u(t)=${U}\\sin(${w}t)$ V na sériovém RL: $R=${V(R,'Ω')}$, $L=${V(L,'H')}$. Určete $X_L$, $|\\hat Z|$, fázi, amplitudu proudu a $U_L$.`+SX.acser({k:'RL',U:'',R:eng(R,'Ω'),L:eng(L,'H')}),
  steps:[{q:'Reaktance $X_L$:',a:X,u:'Ω',h:'$X_L=\\omega L$, $\\hat Z_L=jX_L$.',w:`$X_L=${w}\\cdot${V(L,'H')}=${V(X,'Ω')}$`},
   {q:'$|\\hat Z|$:',a:Z,u:'Ω',fin:1,h:'$|\\hat Z|=\\sqrt{R^2+X_L^2}$',w:`$|\\hat Z|=${V(Z,'Ω')}$`},
   {q:'Fáze $\\varphi$ (°):',a:ph,u:'°',abs:0.6,fin:1,h:'$\\varphi=\\arctan(X_L/R)$, kladná: proud se zpožďuje.',w:`$\\varphi=${N(ph,3)}°$`},
   {q:'Amplituda proudu $I$:',a:I,u:'A',fin:1,h:'$I=U/|\\hat Z|$',w:`$I=${V(I,'A')}$`},
   {q:'Amplituda $U_L$:',a:I*X,u:'V',fin:1,h:'$U_L=X_L I$',w:`$U_L=${V(I*X,'V')}$`}]};}},
 {id:'c6res',name:'Rezonance RLC a napětí na C (zk. 2015/16 #5)',make(){const R=pk([1,2,5,10]),L=pk([1,0.1,100]),C=pk([1e-4,1e-2,0.5,1e-3]),U=pk([1,1,2]);const wr=1/Math.sqrt(L*C),I=U/R,Uc=I/(wr*C);
  return {src:'zk. 2015/16 #5, 2017/18 #4',task:`Sériový RLC: $R=${N(R)}\\ \\Omega$, $L=${V(L,'H')}$, $C=${V(C,'F')}$, $u=${U}\\sin(\\omega t)$ V. Určete $\\omega_r$, proud a amplitudu $U_C$ v rezonanci.`+SX.acser({k:'RLC',U:'',R:R+' Ω',L:eng(L,'H'),C:eng(C,'F')}),
  steps:[{q:'Rezonanční kmitočet $\\omega_r$:',a:wr,u:'rad/s',fin:1,h:'$\\omega L=\\dfrac1{\\omega C}\\Rightarrow\\omega_r=\\dfrac1{\\sqrt{LC}}$',w:`$\\omega_r=1/\\sqrt{${V(L,'H')}\\cdot${V(C,'F')}}=${N(wr)}\\ \\text{rad/s}$`},
   {q:'Amplituda proudu v rezonanci:',a:I,u:'A',fin:1,h:'V rezonanci se $jX_L$ a $-jX_C$ vyruší, $\\hat Z=R$.',w:`$I=U/R=${V(I,'A')}$`},
   {q:'Amplituda $U_C$ v rezonanci:',a:Uc,u:'V',fin:1,h:'$U_C=X_C\\cdot I$ s $X_C=\\dfrac1{\\omega_rC}=\\sqrt{L/C}$. <b>Ne</b> $I/Z$!',w:`$X_C=${V(1/(wr*C),'Ω')}$, $U_C=${V(Uc,'V')}$. Činitel jakosti $Q=U_C/U=${N(Uc/U,3)}$: ${Uc>U?'napětí na C je větší než napětí zdroje (napěťová rezonance)':'tady je $Q<1$'}.`},
   {q:'Kolikrát se $U_C$ změní, když R zmenšíme 10×?',a:10,u:'×',h:'$U_C=\\dfrac{U}{R}\\sqrt{L/C}$ je nepřímo úměrné R.',w:`10× víc. (Ve zkoušce 2015 student napsal $U_C=I/Z$ a dostal 10× <b>méně</b>, viz „Najdi chybu“.)`}]};}},
 {id:'c6phasor',name:'Fázor proudu v komplexním tvaru',make(){const U=pk([1,2,10]),R=pk([1,2]),X=pk([1,2]),k=pk(['C','L']);const Zr=R,Zi=k==='C'?-X:X,d=Zr*Zr+Zi*Zi,Ir=U*Zr/d,Ii=-U*Zi/d;const Ux=k==='C'?[Ii*X,-Ir*X]:[-Ii*X,Ir*X];
  return {src:'zk. 2/2023 #4, 2025 #2',task:`Sériový obvod $R=${R}\\ \\Omega$ a ${k==='C'?'kondenzátor s $X_C':'cívka s $X_L'}=${X}\\ \\Omega$ (při daném $\\omega$), $\\hat U=${U}$ (fázor na reálné ose). Určete $\\hat Z$, $\\hat I$ a $\\hat U_${k}$ v algebraickém tvaru.`,
  steps:[{q:'$\\mathrm{Im}\\,\\hat Z$:',a:Zi,u:'Ω',h:k==='C'?'$\\hat Z=R-jX_C$':'$\\hat Z=R+jX_L$',w:`$\\hat Z=${R}${Zi<0?'-':'+'}${Math.abs(Zi)}j\\ \\Omega$`},
   {q:'$\\mathrm{Re}\\,\\hat I$:',a:Ir,u:'A',abs:0.005,fin:1,h:'$\\hat I=\\dfrac{\\hat U}{\\hat Z}$: vynásob čitatel i jmenovatel komplexně sdruženým $\\hat Z^*$.',w:`$\\hat I=\\dfrac{${U}(${R}${Zi<0?'+':'-'}${Math.abs(Zi)}j)}{${d}}=${ctex([Ir,Ii])}$`},
   {q:'$\\mathrm{Im}\\,\\hat I$:',a:Ii,u:'A',abs:0.005,fin:1,h:k==='C'?'U RC proud předbíhá: Im kladná.':'U RL proud se zpožďuje: Im záporná.',w:`$\\mathrm{Im}\\,\\hat I=${N(Ii)}$`},
   {q:`$\\mathrm{Re}\\,\\hat U_${k}$:`,a:Ux[0],u:'V',abs:0.005,fin:1,h:k==='C'?'$\\hat U_C=-jX_C\\hat I$ (násobení $-j$ otočí o −90°).':'$\\hat U_L=jX_L\\hat I$ (násobení $j$ otočí o +90°).',w:`$\\hat U_${k}=${ctex(Ux)}$`},
   {q:`$\\mathrm{Im}\\,\\hat U_${k}$:`,a:Ux[1],u:'V',abs:0.005,fin:1,h:'Kontrola: $\\hat U_R+\\hat U_'+k+'=\\hat U$.',w:`$\\hat U_R=R\\hat I=${ctex([R*Ir,R*Ii])}$ a součet je $${U}$ ✓`}]};}}
];
T[7]=[
 {id:'c7thev',name:'Dioda a Théveninův zdroj',make(){for(let k=0;k<40;k++){const U0=pk([5,6,8,10]),R1=pk([50,100,150,200]),R2=pk([47,82,100,120,150]),R3=pk([200,300,400,600]);const Ui=U0*R3/(R1+R3),Ri=R2+par(R1,R3),ID=(Ui-0.7)/Ri;if(ID<0.004)continue;
  return {src:'zk. 1/2023 #3, 2021 #1',task:`$U_0=${U0}\\ \\text{V}$, $R_1=${R1}\\ \\Omega$, $R_2=${R2}\\ \\Omega$, $R_3=${R3}\\ \\Omega$. Určete $I_D$; diodu modelujte prahem 0,7 V (ve zkoušce průsečíkem s VA charakteristikou).`+SX.dthev({U0:U0+' V',R1:R1+' Ω',R2:R2+' Ω',R3:R3+' Ω'}),
  steps:[{q:'$U_i$ (dioda odpojená):',a:Ui,u:'V',fin:1,h:'Bez diody neteče $R_2$ proud, $U_i$ je napětí na $R_3$ v děliči $R_1$, $R_3$.',w:`$U_i=${U0}\\cdot\\dfrac{${R3}}{${R1+R3}}=${V(Ui,'V')}$`},
   {q:'$R_i$:',a:Ri,u:'Ω',fin:1,h:'Zdroj zkratuj: $R_i=R_2+R_1\\|R_3$.',w:`$R_i=${R2}+${V(par(R1,R3),'Ω')}=${V(Ri,'Ω')}$`},
   {q:'Bod přímky na ose proudu $U_i/R_i$:',a:Ui/Ri,u:'A',h:'Zatěžovací přímka: $(U_i;0)$ a $(0;U_i/R_i)$.',w:`$U_i/R_i=${V(Ui/Ri,'A')}$`},
   {q:'$I_D$ (model 0,7 V):',a:ID,u:'A',fin:1,tol:0.03,h:'$I_D=\\dfrac{U_i-U_D}{R_i}$',w:`$I_D=\\dfrac{${N(Ui)}-0{,}7}{${N(Ri)}}=${V(ID,'A')}$`}]};}}},
 {id:'c7gate',name:'Diodové hradlo AND / OR',make(){const and=Math.random()<0.5,R=pk([800,1000,2150,2200,4700]),A=pk([0,5]),B=pk([0,5]);
  let cond,Uc,I;if(and){const any0=A===0||B===0;cond=any0?(A===0&&B===0?'obě':(A===0?'D_A':'D_B')):'žádná';Uc=any0?0.7:5;I=any0?(5-0.7)/R:0;}
  else{const any5=A===5||B===5;cond=any5?(A===5&&B===5?'obě':(A===5?'D_A':'D_B')):'žádná';Uc=any5?4.3:0;I=any5?4.3/R:0;}
  return {src:'zk. 2020 #6, 2021 #5',task:`Diodové hradlo (${and?'katody ke vstupům, R na +5 V':'anody ke vstupům, R na zem'}), $R=${R}\\ \\Omega$, úbytek otevřené diody 0,7 V. $U_A=${A}\\ \\text{V}$, $U_B=${B}\\ \\text{V}$. Určete $U_C$ a proud R.`+SX.dgate({and,R:R+' Ω'}),
  steps:[{q:'Která dioda vede?',a:cond,o:['D_A','D_B','obě','žádná'],h:and?'Dioda vede, když je anoda (výstup přes R na +5 V) výš než katoda (vstup). Vstup na 0 V „stáhne“ výstup.':'Dioda vede, když je anoda (vstup) výš než katoda (výstup s R na zem). Vstup na 5 V „vytáhne“ výstup.',w:`Vede: ${cond}.`},
   {q:'$U_C$:',a:Uc,u:'V',fin:1,abs:0.02,h:and?'Vede-li dioda ke vstupu 0 V: $U_C=0+0{,}7$.':'Vede-li dioda od vstupu 5 V: $U_C=5-0{,}7$.',w:`$U_C=${N(Uc)}\\ \\text{V}$ → log. ${Uc>2.5?1:0} (funkce ${and?'AND':'OR'})`},
   {q:'Proud rezistorem R:',a:I,u:'A',fin:1,abs:1e-5,h:and?'$I=(5-U_C)/R$':'$I=U_C/R$',w:`$I=${V(I,'A')}$`}]};}},
 {id:'c7rect',name:'Usměrňovač s filtrem',make(){const Um=pk([5,10,12,15,24]),br=Math.random()<0.5,Rz=pk([100,220,470,1000]),C=pk([100,220,470,1000])*1e-6,f=50;const Up=Um-(br?1.4:0.7),I=Up/Rz,dU=I/((br?2:1)*f*C);
  return {task:`${br?'Můstkový (Graetzův)':'Jednocestný'} usměrňovač, vstup $u=${Um}\\sin(2\\pi\\cdot50t)$ V, křemíkové diody (0,7 V), zátěž $R_z=${Rz}\\ \\Omega$, filtrační $C=${V(C,'F')}$. Určete vrchol výstupu, proud zátěží a zvlnění.`,
  steps:[{q:'Vrcholové napětí na zátěži:',a:Up,u:'V',fin:1,h:br?'Proud jde vždy přes <b>dvě</b> diody: $U_m-2\\cdot0{,}7$.':'Jedna dioda v cestě: $U_m-0{,}7$.',w:`$U_p=${Um}-${br?'1{,}4':'0{,}7'}=${V(Up,'V')}$`},
   {q:'Proud zátěží (přibližně):',a:I,u:'A',h:'$I\\approx U_p/R_z$ (s filtrem je výstup skoro stejnosměrný).',w:`$I=${V(I,'A')}$`},
   {q:'Zvlnění $\\Delta U$:',a:dU,u:'V',fin:1,tol:0.03,h:`Mezi dobíjením se C vybíjí proudem I po dobu $T${br?'/2':''}$: $\\Delta U\\approx\\dfrac{I}{${br?'2':''}fC}$.`,w:`$\\Delta U=\\dfrac{${N(I)}}{${br?'2\\cdot':''}50\\cdot${V(C,'F')}}=${V(dU,'V')}$${br?' (dvoucestný má poloviční zvlnění)':''}`}]};}}
];
T[8]=[
 {id:'c8sw',name:'Tranzistor jako spínač',make(){const Ucc=pk([5,10,12]),U1=pk([5,5,3.3]),RB=E(1000,100000),RC=E(100,4700),b=pk([50,100,150,200]);const IB=(U1-0.7)/RB,Icsat=(Ucc-0.2)/RC,sat=b*IB>=Icsat,IC=sat?Icsat:b*IB,UCE=sat?0.2:Ucc-IC*RC;
  return {task:`NPN: $U_{CC}=${Ucc}\\ \\text{V}$, na vstupu $U_1=${N(U1)}\\ \\text{V}$, $R_B=${V(RB,'Ω')}$, $R_C=${V(RC,'Ω')}$, $\\beta=${b}$, $U_{BE}=0{,}7\\ \\text{V}$, $U_{CE(sat)}=0{,}2\\ \\text{V}$. Určete $I_B$, režim, $I_C$ a $U_{CE}$.`+SX.bjt({Ucc:Ucc+' V',RB:eng(RB,'Ω'),RC:eng(RC,'Ω')}),
  steps:[{q:'Proud báze $I_B$:',a:IB,u:'A',fin:1,h:'II. KZ ve vstupní smyčce: $I_B=\\dfrac{U_1-U_{BE}}{R_B}$.',w:`$I_B=\\dfrac{${N(U1)}-0{,}7}{${N(RB)}}=${V(IB,'A')}$`},
   {q:'Maximální možný proud kolektoru $I_{C(sat)}$:',a:Icsat,u:'A',h:'Víc než $\\dfrac{U_{CC}-U_{CE(sat)}}{R_C}$ téct nemůže (to by $U_{CE}$ kleslo pod 0,2 V).',w:`$I_{C(sat)}=\\dfrac{${Ucc}-0{,}2}{${N(RC)}}=${V(Icsat,'A')}$`},
   {q:'Režim tranzistoru:',a:sat?'saturace':'aktivní',o:['aktivní','saturace','zavřený'],fin:1,h:'Porovnej $\\beta I_B$ s $I_{C(sat)}$. Je-li $\\beta I_B\\ge I_{C(sat)}$, tranzistor je sepnutý (saturace).',w:`$\\beta I_B=${V(b*IB,'A')}$ ${sat?'≥':'<'} $${V(Icsat,'A')}$ → ${sat?'saturace':'aktivní režim'}.`},
   {q:'$I_C$:',a:IC,u:'A',fin:1,h:'Saturace: $I_C=I_{C(sat)}$; aktivní: $I_C=\\beta I_B$.',w:`$I_C=${V(IC,'A')}$`},
   {q:'$U_{CE}$:',a:UCE,u:'V',fin:1,abs:0.02,h:'$U_{CE}=U_{CC}-R_CI_C$ (v saturaci 0,2 V).',w:`$U_{CE}=${V(UCE,'V')}$`}]};}},
 {id:'c8led',name:'Návrh spínače LED (zk. 2015/16 #15)',make(){const Ul=pk([1.7,2,2.1,3]),Il=pk([0.01,0.015,0.02]),b=pk([50,100]),Up=pk([5,3.3]),Ipin=0.005;const RL=(5-Ul-0.2)/Il,IBmin=Il/b,RBmax=(Up-0.7)/IBmin,RBmin=(Up-0.7)/Ipin;
  return {src:'zk. 2015/16 #15',task:`LED (pracovní bod ${N(Ul)} V, ${eng(Il,'A')}) spíná NPN tranzistor z pinu mikrokontroléru (log. 1 = ${N(Up)} V, max. ${eng(Ipin,'A')}). $U_{CC}=5\\ \\text{V}$, $U_{BE(sat)}=0{,}7\\ \\text{V}$, $U_{CE(sat)}=0{,}2\\ \\text{V}$, $\\beta\\approx${b}$. Navrhněte $R_L$ a rozsah $R_B$.`+SX.bjt({led:1,Ucc:'5 V',RB:'?',RC:'?'}),
  steps:[{q:'$R_L$ (LED v sérii s $R_L$):',a:RL,u:'Ω',fin:1,h:'II. KZ výstupní smyčkou: $U_{CC}=R_LI_{LED}+U_{LED}+U_{CE(sat)}$. Nezapomeň na úbytek LED!',w:`$R_L=\\dfrac{5-${N(Ul)}-0{,}2}{${N(Il)}}=${V(RL,'Ω')}$`},
   {q:'Minimální proud báze $I_{B,min}$:',a:IBmin,u:'A',h:'Aby tranzistor sepnul: $\\beta I_B\\ge I_C$.',w:`$I_{B,min}=${V(Il,'A')}/${b}=${V(IBmin,'A')}$`},
   {q:'Maximální $R_B$ (aby ještě sepnul):',a:RBmax,u:'Ω',fin:1,h:'$R_B\\le\\dfrac{U_{pin}-U_{BE}}{I_{B,min}}$',w:`$R_{B,max}=${V(RBmax,'Ω')}$`},
   {q:'Minimální $R_B$ (kvůli limitu pinu):',a:RBmin,u:'Ω',fin:1,h:'$R_B\\ge\\dfrac{U_{pin}-U_{BE}}{I_{pin,max}}$',w:`$R_{B,min}=${V(RBmin,'Ω')}$. Volí se s rezervou 2–5× nad $I_{B,min}$, např. $R_B\\approx${V(RBmax/3,'Ω',2)}$. (Student ve zkoušce dal jen $R_{B,min}$ a u $R_L$ zapomněl úbytek LED.)`}]};}},
 {id:'c8op',name:'Pracovní bod v aktivním režimu',make(){for(let k=0;k<40;k++){const Ucc=pk([10,12,15]),RB=E(100000,1000000),RC=E(470,4700),b=pk([100,150,200,250]);const IB=(Ucc-0.7)/RB,IC=b*IB,UCE=Ucc-IC*RC;if(UCE<1||UCE>Ucc-1)continue;
  return {task:`NPN, báze přes $R_B=${V(RB,'Ω')}$ na $U_{CC}=${Ucc}\\ \\text{V}$, $R_C=${V(RC,'Ω')}$, $\\beta=${b}$, $U_{BE}=0{,}7\\ \\text{V}$. Určete pracovní bod.`,
  steps:[{q:'$I_B$:',a:IB,u:'A',fin:1,h:'$I_B=(U_{CC}-U_{BE})/R_B$',w:`$I_B=${V(IB,'A')}$`},
   {q:'$I_C$:',a:IC,u:'A',fin:1,h:'V aktivním režimu $I_C=\\beta I_B$.',w:`$I_C=${b}\\cdot${V(IB,'A')}=${V(IC,'A')}$`},
   {q:'$U_{CE}$:',a:UCE,u:'V',fin:1,h:'$U_{CE}=U_{CC}-R_CI_C$; vyjde-li víc než 0,2 V, aktivní režim platí.',w:`$U_{CE}=${Ucc}-${N(RC)}\\cdot${N(IC)}=${V(UCE,'V')}$ > 0,2 V → aktivní ✓`},
   {q:'Ztrátový výkon tranzistoru $P_C$:',a:UCE*IC,u:'W',h:'$P_C\\approx U_{CE}I_C$',w:`$P_C=${V(UCE*IC,'W')}$`}]};}}}
];
T[9]=[
 {id:'c9cmos',name:'Funkce CMOS hradla',make(){const pSer=Math.random()<0.5,inv=Math.random()<0.5;const base=pSer?'NOR':'NAND';const f=inv?(pSer?'OR':'AND'):base;const F={AND:(a,b)=>a&b,OR:(a,b)=>a|b,NAND:(a,b)=>1-(a&b),NOR:(a,b)=>1-(a|b)}[f];
  const R=[[0,0],[0,1],[1,0],[1,1]];
  return {src:'zk. 2/2023 #1, 2017/18 #6',task:`CMOS hradlo: dva PMOS ${pSer?'v sérii':'paralelně'} mezi $V_{dd}$ a uzlem X, dva NMOS ${pSer?'paralelně':'v sérii'} mezi X a zemí (A a B na gatech).${inv?' Za uzlem X je CMOS invertor (PMOS + NMOS), jeho výstup je Q.':' Výstup Q = X.'} Určete Q a funkci.`,
  steps:[{q:'Funkce prvního stupně (uzel X):',a:base,o:['AND','OR','NAND','NOR'],h:'NMOS v sérii → X = 0, jen když vedou oba (A = B = 1) → NAND. NMOS paralelně → X = 0, když vede aspoň jeden → NOR.',w:`X = ${base}(A, B): NMOS ${pSer?'paralelně':'v sérii'}, PMOS je vždy duální zapojení.`},
   ...R.map(([a,b])=>({q:`Q pro A = ${a}, B = ${b}:`,a:String(F(a,b)),o:['0','1'],fin:1,h:'PMOS vede při 0 na gate, NMOS při 1.',w:`Q = ${F(a,b)}`})),
   {q:'Funkce celého hradla:',a:f,o:['AND','OR','NAND','NOR'],fin:1,h:'Invertor za NAND dá AND, za NOR dá OR.',w:`${f}${inv?' (= '+base+' + invertor)':''}. Počet tranzistorů: ${inv?6:4}.`}]};}},
 {id:'c9pow',name:'Dynamický příkon CMOS',make(){const C=pk([10,20,50,100])*1e-12,U=pk([5,3.3,1.8]),f=pk([1e6,10e6,50e6,100e6]),a=pk([1,0.5,0.25]);const P=a*C*U*U*f,U2=pk([3.3,1.2,1]);const ratio=(U2/U)**2;
  if(U2>=U)return this.make();
  return {task:`CMOS výstup nabíjí kapacitu $C=${V(C,'F')}$, $U_{DD}=${N(U)}\\ \\text{V}$, kmitočet $f=${V(f,'Hz')}$, činitel aktivity $\\alpha=${N(a)}$. Určete dynamický příkon a jak se změní při $U_{DD}=${N(U2)}\\ \\text{V}$.`,
  steps:[{q:'Dynamický příkon $P$:',a:P,u:'W',fin:1,h:'$P=\\alpha CU_{DD}^2f$ (statický příkon CMOS je skoro nulový).',w:`$P=${N(a)}\\cdot${V(C,'F')}\\cdot${N(U)}^2\\cdot${V(f,'Hz')}=${V(P,'W')}$`},
   {q:'Poměr $P\'/P$ při novém napětí:',a:ratio,u:'',fin:1,h:'Příkon roste s <b>druhou mocninou</b> napětí.',w:`$(${N(U2)}/${N(U)})^2=${N(ratio,3)}$, příkon klesne na ${N(100*ratio,3)} %.`}]};}},
 {id:'c9nmos',name:'NMOS spínač se zátěží',make(){const Udd=pk([5,12]),RD=E(100,4700),Ron=pk([0.1,0.5,1,2,5]);const ID=Udd/(RD+Ron),UDS=ID*Ron;
  return {task:`NMOS tranzistor spíná zátěž $R_D=${V(RD,'Ω')}$ na $U_{DD}=${Udd}\\ \\text{V}$. V sepnutém stavu má $R_{DS(on)}=${N(Ron)}\\ \\Omega$. Určete proud a napětí $U_{DS}$ v sepnutém stavu a proud gatem.`,
  steps:[{q:'$I_D$ (sepnuto):',a:ID,u:'A',fin:1,h:'Sepnutý MOSFET je malý odpor: $I_D=\\dfrac{U_{DD}}{R_D+R_{DS(on)}}$.',w:`$I_D=${V(ID,'A')}$`},
   {q:'$U_{DS}$:',a:UDS,u:'V',fin:1,h:'$U_{DS}=R_{DS(on)}I_D$',w:`$U_{DS}=${V(UDS,'V')}$`},
   {q:'Ustálený proud gatem:',a:0,u:'A',abs:1e-9,h:'Gate je izolovaný (oxid), teče jen při přebíjení kapacity gatu.',w:'0 A: proto MOSFET nepotřebuje $R_B$ jako bipolární tranzistor a CMOS má skoro nulový statický příkon.'}]};}}
];
T[10]=[
 {id:'c10inv',name:'Invertující zesilovač a saturace',make(){const R1=E(1000,10000),g=pk([2,4.7,5,10,22,47]),R2=R1*g,Ucc=pk([12,15]),uin=pk([0.1,0.2,0.5,1,2,-0.5,-1]);const A=-R2/R1,ideal=A*uin,out=Math.max(-Ucc,Math.min(Ucc,ideal));
  return {task:`Invertující zesilovač: $R_1=${V(R1,'Ω')}$, $R_2=${V(R2,'Ω')}$ ve zpětné vazbě, napájení $\\pm${Ucc}\\ \\text{V}$ (výstup nemůže překročit napájení), $u_{in}=${N(uin)}\\ \\text{V}$.`+SX.ozInv({R1:eng(R1,'Ω'),R2:eng(R2,'Ω',3)}),
  steps:[{q:'Napětí na invertujícím vstupu:',a:0,u:'V',abs:1e-6,h:'+ je na zemi, záporná ZV → virtuální zem.',w:'$u_-=u_+=0$ (vz)'},
   {q:'Zesílení $A_u$:',a:A,u:'',fin:1,h:'$A_u=-R_2/R_1$',w:`$A_u=-${N(R2)}/${N(R1)}=${N(A)}$`},
   {q:'$u_{out}$:',a:out,u:'V',fin:1,abs:0.01,h:'$u_{out}=A_uu_{in}$, ale nejvýš $\\pm U_{CC}$.',w:Math.abs(ideal)>Ucc?`$A_uu_{in}=${V(ideal,'V')}$ přesahuje napájení → OZ je v saturaci, $u_{out}=${V(out,'V')}$. Virtuální zem pak <b>neplatí</b>.`:`$u_{out}=${N(A)}\\cdot${N(uin)}=${V(out,'V')}$`},
   {q:'Proud $R_1$:',a:uin/R1,u:'A',h:'$i=u_{in}/R_1$ (vstup → vz). Ten samý proud teče $R_2$.',w:`$i=${V(uin/R1,'A')}$`}]};}},
 {id:'c10non',name:'Neinvertující zesilovač',make(){const R2=E(1000,10000),g=pk([1,2.2,4.7,9,10]),R1=R2*g,uin=pk([0.1,0.2,0.3,0.5,1]);const A=1+R1/R2;
  return {task:`Neinvertující zesilovač: $R_1=${V(R1,'Ω')}$ ve zpětné vazbě, $R_2=${V(R2,'Ω')}$ k zemi, $u_{in}=${N(uin)}\\ \\text{V}$.`+SX.ozNon({R1:eng(R1,'Ω'),R2:eng(R2,'Ω')}),
  steps:[{q:'Napětí $u_-$:',a:uin,u:'V',h:'$u_-=u_+=u_{in}$',w:`$u_-=${N(uin)}\\ \\text{V}$`},
   {q:'Proud $R_2$:',a:uin/R2,u:'A',h:'$i=u_-/R_2$, do vstupu OZ neteče nic, takže stejný proud teče i $R_1$.',w:`$i=${V(uin/R2,'A')}$`},
   {q:'$u_{out}$:',a:A*uin,u:'V',fin:1,h:'$u_{out}=u_-+R_1i=\\left(1+\\dfrac{R_1}{R_2}\\right)u_{in}$',w:`$A_u=${N(A)}$, $u_{out}=${V(A*uin,'V')}$`}]};}},
 {id:'c10sum',name:'Sčítačka: návrh rezistorů (zk. 2021 #3)',make(){const w=[pk([2,3,4,5,10]),pk([1,2,5]),pk([1,2,4])],R=pk([1000,1200,2000,10000]);
  return {src:'zk. 2021 #3, 2017/18 #5',task:`Invertující sčítačka (ZV $R$) a za ní invertor ($R$, $R$). $R=${V(R,'Ω')}$. Určete $R_1$, $R_2$, $R_3$ tak, aby $U_{out}=${w[0]}u_1+${w[1]}u_2+${w[2]}u_3$.`,
  steps:[{q:'Znaménko po prvním stupni:',a:'záporné',o:['kladné','záporné'],h:'Sčítačka je invertující: $U_x=-R\\sum u_i/R_i$.',w:'Záporné, invertor ho otočí zpět: dva minusy dají plus.'},
   ...w.map((wi,i)=>({q:`$R_${i+1}$:`,a:R/wi,u:'Ω',fin:1,h:'Váha $=R/R_i$, tedy $R_i=R/\\text{váha}$. Větší váha = menší rezistor.',w:`$R_${i+1}=${N(R)}/${wi}=${V(R/wi,'Ω')}$`}))]};}},
 {id:'c10casc',name:'Kaskáda s globální ZV (zk. 2025 #4)',make(){const k=pk([2,3,4,5,6,8]),Uin=pk([1,2,3,6,9]);const Uout=k*Uin/(k-1);
  return {src:'zk. 2025 #4',task:`První OZ: vstup přes $R$, ZV $R$, navíc $${k}R$ z jeho vz na $U_{out}$. Druhý OZ: invertor ($R$, $R$) z $U_x$ na $U_{out}$. $U_{in}=${Uin}\\ \\text{V}$. Určete $U_{out}$, $U_x$ a přenos.`,
  steps:[{q:'Vztah $U_x$ a $U_{out}$ (invertor):',a:'Ux = −Uout',o:['Ux = −Uout','Ux = Uout','Ux = 2·Uout'],h:'Druhý stupeň: $U_{out}=-\\frac RRU_x$.',w:'$U_x=-U_{out}$'},
   {q:'Rovnice uzlu vz prvního OZ:',a:`Uin/R + Ux/R + Uout/(${k}R) = 0`,o:[`Uin/R + Ux/R + Uout/(${k}R) = 0`,'Uin/R + Ux/R = 0',`Uin/R − Ux/R + Uout/(${k}R) = 0`],h:'Do uzlu vz tečou proudy ze <b>tří</b> rezistorů.',w:`$\\dfrac{U_{in}}R+\\dfrac{U_x}R+\\dfrac{U_{out}}{${k}R}=0$`},
   {q:'$U_{out}$:',a:Uout,u:'V',fin:1,h:`Dosaď $U_x=-U_{out}$: $U_{in}-U_{out}+U_{out}/${k}=0$.`,w:`$U_{out}=\\dfrac{U_{in}}{1-1/${k}}=${V(Uout,'V')}$`},
   {q:'$U_x$:',a:-Uout,u:'V',fin:1,h:'$U_x=-U_{out}$',w:`$U_x=${V(-Uout,'V')}$`},
   {q:'Přenos $U_{out}/U_{in}$:',a:k/(k-1),u:'',fin:1,h:'Nezávisí na $U_{in}$ ani na R.',w:`$${k}/${k-1}=${N(k/(k-1),4)}$`}]};}},
 {id:'c10loop',name:'Smyčka OZ s děličem β (zk. 2015/16 #7)',make(){const u1=pk([0.1,0.2,0.3,0.5]),b=pk([0.05,0.1,0.125,0.15,0.2]);const u5=4*u1/(1-4*b);
  return {src:'zk. 2015/16 #7',task:`Sčítací člen: $u_2=-(u_1+u_\\beta)$ (OZ s $R$, $R$, $R$), za ním invertor → $u_3$. Zesilovací člen: dva invertující stupně se ziskem $-2$ ($R$ na vstupu, $2R$ ve ZV) → $u_5$. Zpětná vazba: dělič $\\beta$ vrací $u_\\beta=\\beta u_5$. $u_1=${N(u1)}\\ \\text{V}$, $\\beta=${N(b)}$, OZ ideální. Určete $u_5$.`,
  steps:[{q:'$u_3$ vyjádřené přes $u_1$ a $u_\\beta$:',a:'u3 = u1 + uβ',o:['u3 = u1 + uβ','u3 = −(u1 + uβ)','u3 = u1 − uβ'],h:'Sčítačka dá $-(u_1+u_\\beta)$, invertor otočí znaménko.',w:'$u_3=u_1+u_\\beta$'},
   {q:'Zesílení $u_5/u_3$:',a:4,u:'',h:'Dva stupně po $-2$: $(-2)(-2)$.',w:'$u_5=4u_3$'},
   {q:'$u_5$:',a:u5,u:'V',fin:1,h:'$u_5=4(u_1+\\beta u_5)\\Rightarrow u_5=\\dfrac{4u_1}{1-4\\beta}$',w:`$u_5=\\dfrac{4\\cdot${N(u1)}}{1-4\\cdot${N(b)}}=${V(u5,'V')}$. Pro $4\\beta\\to1$ by zesílení rostlo nade všechny meze (kladná ZV, oscilátor).`},
   {q:'$u_\\beta$:',a:b*u5,u:'V',h:'$u_\\beta=\\beta u_5$',w:`$u_\\beta=${V(b*u5,'V')}$`}]};}},
 {id:'c10r2r',name:'R-2R převodník',make(){const N3=pk([3,4]),Uref=pk([1,4,5,8,10]),code=ri(1,2**N3-1);const bits=code.toString(2).padStart(N3,'0');const out=Uref*code/2**N3;
  return {src:'zk. 2/2023 #2, 2017/18 #8',task:`Napěťový žebřík R-2R (${N3} bity, výstup naprázdno), vstupy bitů jsou buď 0 V, nebo $U_{ref}=${Uref}\\ \\text{V}$. Kód (MSB vlevo): <b>${bits}</b>. Určete výstupní napětí.`,
  steps:[{q:'Hodnota kódu v desítkové soustavě:',a:code,u:'',h:'MSB má váhu $2^{N-1}$.',w:`$${bits}_2=${code}$`},
   {q:'Krok převodníku (LSB):',a:Uref/2**N3,u:'V',h:`$U_{ref}/2^{N}$`,w:`$${Uref}/${2**N3}=${V(Uref/2**N3,'V')}$`},
   {q:'$u_{out}$:',a:out,u:'V',fin:1,h:'$u_{out}=\\dfrac{U_{ref}}{2^N}\\cdot\\text{kód}$ (každý uzel žebříku půlí).',w:`$u_{out}=${code}\\cdot${V(Uref/2**N3,'V')}=${V(out,'V')}$`}]};}},
 {id:'c10wdac',name:'Váhový D/A převodník (zk. 2015/16 #6)',make(){const Uref=pk([-10,-5,-100]),n=7;const on=shuffle([0,1,2,3,4,5,6]).slice(0,ri(1,3)).sort();const u=-Uref*on.reduce((s,k)=>s+1/2**k,0);
  return {src:'zk. 2015/16 #6',task:`Sčítačka se ZV $R_0=R$, vstupní rezistory $R$, $2R$, $4R$, …, $64R$ přes spínače $S_1$ až $S_7$ na $U_{ref}=${Uref}\\ \\text{V}$. Sepnuté: ${on.map(k=>'$S_'+(k+1)+'$').join(', ')}. Určete $u_0$.`,
  steps:[{q:'Vztah pro výstup sčítačky:',a:'u0 = −R0·Σ Uref/Ri',o:['u0 = −R0·Σ Uref/Ri','u0 = R0·Σ Ri/Uref','u0 = −Σ Uref·Ri/R0'],h:'I. KZ ve vz: $\\sum U_{ref}/R_i+u_0/R_0=0$.',w:'$u_0=-R_0\\sum U_{ref}/R_i$ přes sepnuté větve'},
   {q:'$u_0$:',a:u,u:'V',fin:1,h:'Větev s $2^kR$ přispívá $-U_{ref}/2^k$.',w:`$u_0=${on.map(k=>`${-Uref}/${2**k}`).join('+')}=${V(u,'V')}$`}]};}}
];
T[11]=[
 {id:'c11src',name:'Skutečný zdroj se zátěží',make(){const U0=pk([4.5,9,12,24]),Ri=pk([0.5,1,2,5,10]),Rz=pk([2,5,10,20,50,100]);const I=U0/(Ri+Rz),Uz=I*Rz;
  return {task:`Skutečný zdroj $U_0=${N(U0)}\\ \\text{V}$, $R_i=${N(Ri)}\\ \\Omega$, zátěž $R_z=${Rz}\\ \\Omega$. Určete proud, svorkové napětí, výkon v zátěži a účinnost.`+SX.src({U0:N(U0).replace('{,}',',')+' V',Ri:N(Ri).replace('{,}',',')+' Ω',Rz:Rz+' Ω'}),
  steps:[{q:'Proud $I$:',a:I,u:'A',fin:1,h:'$I=\\dfrac{U_0}{R_i+R_z}$',w:`$I=${V(I,'A')}$`},
   {q:'Svorkové napětí $U_z$:',a:Uz,u:'V',fin:1,h:'$U_z=U_0-R_iI$',w:`$U_z=${V(Uz,'V')}$`},
   {q:'Výkon v zátěži:',a:Uz*I,u:'W',fin:1,h:'$P_z=U_zI$',w:`$P_z=${V(Uz*I,'W')}$`},
   {q:'Účinnost $\\eta$ (v %):',a:100*Rz/(Ri+Rz),u:'%',abs:0.5,h:'$\\eta=\\dfrac{P_z}{U_0I}=\\dfrac{R_z}{R_i+R_z}$',w:`$\\eta=${N(100*Rz/(Ri+Rz),3)}\\ \\%$`}]};}},
 {id:'c11zen',name:'Zenerův stabilizátor',make(){for(let k=0;k<40;k++){const Uin=pk([9,12,15,20]),Uz=pk([3.3,4.7,5.1,6.2]),R=pk([100,150,220,330,470]),Rz=pk([220,470,1000,2200]);const IR=(Uin-Uz)/R,IL=Uz/Rz,IZ=IR-IL;if(IZ<0.002)continue;
  return {task:`Stabilizátor se Zenerovou diodou: $U_{in}=${Uin}\\ \\text{V}$, $R=${R}\\ \\Omega$, $U_Z=${N(Uz)}\\ \\text{V}$, zátěž $R_z=${V(Rz,'Ω')}$. Určete proudy a výkon na diodě.`+SX.zen({Uin:Uin+' V',R:R+' Ω',Uz:N(Uz).replace('{,}',',')+' V',Rz:eng(Rz,'Ω')}),
  steps:[{q:'Proud rezistorem $I_R$:',a:IR,u:'A',fin:1,h:'Na zátěži je $U_Z$, na R zbytek: $I_R=\\dfrac{U_{in}-U_Z}{R}$.',w:`$I_R=${V(IR,'A')}$`},
   {q:'Proud zátěží $I_z$:',a:IL,u:'A',h:'$I_z=U_Z/R_z$',w:`$I_z=${V(IL,'A')}$`},
   {q:'Proud Zenerovou diodou $I_Z$:',a:IZ,u:'A',fin:1,h:'I. KZ: $I_Z=I_R-I_z$ (musí vyjít kladný, jinak dioda nestabilizuje).',w:`$I_Z=${V(IZ,'A')}$`},
   {q:'Výkon na diodě:',a:IZ*Uz,u:'W',h:'$P_Z=U_ZI_Z$; největší je bez zátěže.',w:`$P_Z=${V(IZ*Uz,'W')}$`}]};}}},
 {id:'c11meas',name:'Vnitřní odpor ze dvou měření',make(){const U0=pk([1.5,4.5,9,12]),Ri=pk([0.2,0.5,1,2]),Rz=pk([2,5,10,20]);const Uz=U0*Rz/(Ri+Rz);
  return {task:`Naprázdno naměříme na zdroji $${N(U0)}\\ \\text{V}$, se zátěží $R_z=${Rz}\\ \\Omega$ jen $${N(Uz,4)}\\ \\text{V}$. Určete vnitřní odpor, zkratový proud a maximální výkon do zátěže.`,
  steps:[{q:'Proud se zátěží:',a:Uz/Rz,u:'A',h:'$I=U_z/R_z$',w:`$I=${V(Uz/Rz,'A')}$`},
   {q:'Vnitřní odpor $R_i$:',a:Ri,u:'Ω',fin:1,tol:0.03,h:'Úbytek na $R_i$ je $U_0-U_z$: $R_i=\\dfrac{U_0-U_z}{I}$.',w:`$R_i=${V(Ri,'Ω')}$`},
   {q:'Zkratový proud $I_k$:',a:U0/Ri,u:'A',fin:1,tol:0.03,h:'$I_k=U_0/R_i$',w:`$I_k=${V(U0/Ri,'A')}$`},
   {q:'Maximální výkon do zátěže:',a:U0*U0/(4*Ri),u:'W',fin:1,tol:0.03,h:'Při přizpůsobení $R_z=R_i$: $P_{max}=\\dfrac{U_0^2}{4R_i}$, účinnost jen 50 %.',w:`$P_{max}=${V(U0*U0/(4*Ri),'W')}$`}]};}}
];
const ALL=[];for(const c in T)T[c].forEach(t=>{t.ch=+c;ALL.push(t);});
const STAR={1:3,2:2,3:2,4:2,5:3,6:2,7:3,8:3,9:2,10:3,11:1};

/* ---------- statistiky ---------- */
function rec(id){return ST.t[id]||{n:0,ok:0,s:0,lv:0};}
function mastery(id){const r=rec(id);if(!r.n)return 0;const acc=(r.ok+1)/(r.n+2);return acc>=0.75&&r.ok>=2?3:acc>=0.5?2:1;}
function note(id,res){ST=load();const r=ST.t[id]||{n:0,ok:0,s:0,lv:0};r.n++;if(res.ok)r.ok++;r.s=res.ok?(r.s||0)+1:0;r.t=Date.now();r.lv=Math.max(r.lv||0,res.ok?res.lv:0);ST.t[id]=r;save(ST);}

/* =====================================================================
   DRIL
   ===================================================================== */
const LV=[['1 · S nápovědou','vzorec u každého kroku'],['2 · Samostatně','nápověda jen na kliknutí'],['3 · Jako u zkoušky','jen políčka z odpovědní tabulky']];
function drill(root,TYPES,opt={}){
  if(!root||!TYPES||!TYPES.length)return;
  root.classList.add('dr');
  let cur=opt.type||TYPES[0].id,lv=opt.lv!=null?opt.lv:Math.min(2,Math.max(0,rec(TYPES[0].id).lv||0)),P=null,stt=[];
  const head=opt.mix?'':`<div class="dr-types"></div>`;
  root.innerHTML=`${head}<div class="dr-lv"><span>Úroveň:</span>${LV.map((l,i)=>`<button type="button" data-lv="${i}" title="${l[1]}">${l[0]}</button>`).join('')}</div>
   <div class="dr-tip"></div><div class="dr-task"></div><ol class="dr-steps"></ol><div class="dr-end"></div>
   <div class="dr-bar"><button type="button" class="primary dr-new">Nová úloha →</button><button type="button" class="ghost dr-all">Ukázat celé řešení</button><span class="sp"></span></div>`;
  const q=s=>root.querySelector(s);
  function types(){if(opt.mix)return;q('.dr-types').innerHTML=TYPES.map(t=>`<button type="button" data-t="${t.id}" class="${t.id===cur?'sel':''}"><i class="dr-dot m${mastery(t.id)}"></i>${t.name}</button>`).join('');
    q('.dr-types').querySelectorAll('button').forEach(b=>b.onclick=()=>{cur=b.dataset.t;fresh();});}
  function lvs(){root.querySelectorAll('[data-lv]').forEach(b=>b.classList.toggle('sel',+b.dataset.lv===lv));
    q('.dr-tip').innerHTML=['Postupuj krok po kroku, u každého je vzorec. Až půjde bez chyb, přepni na úroveň 2.','Kroky jsou, vzorce ne. Nápověda je pod tlačítkem, ale počítá se jako pomoc.','Jen políčka odpovědní tabulky, jako u zkoušky. Postup uvidíš po vyřešení.'][lv];}
  root.querySelectorAll('[data-lv]').forEach(b=>b.onclick=()=>{lv=+b.dataset.lv;lvs();render();});
  function fresh(){const t=TYPES.find(x=>x.id===cur)||TYPES[0];cur=t.id;P=t.make();P.t=t;types();lvs();render();if(opt.onNew)opt.onNew(t);}
  function inputHTML(s,k){return s.o?`<select data-k="${k}"><option value="">–</option>${s.o.map(o=>`<option>${esc(o)}</option>`).join('')}</select>`:`<input type="text" data-k="${k}" autocomplete="off" spellcheck="false" inputmode="decimal" aria-label="odpověď"><span class="u">${s.u==='°'?'°':s.u||''}</span>`;}
  function render(){
    const shownIdx=P.steps.map((s,k)=>k).filter(k=>lv<2||P.steps[k].fin);
    stt=P.steps.map(()=>({st:'',tries:0,hint:false}));
    q('.dr-task').innerHTML=(P.src?`<span class="dr-src" style="float:right">${P.src}</span>`:'')+`<b>${P.t.name}</b><div style="margin-top:6px">${P.task}</div>`;
    q('.dr-steps').innerHTML=P.steps.map((s,k)=>`<li class="dr-st${shownIdx.includes(k)?'':' hid'}" data-k="${k}"><div class="dr-q">${s.q}</div>
      ${lv===0?`<div class="dr-h">${s.h||''}</div>`:''}
      <div class="dr-in">${inputHTML(s,k)}<button type="button" class="dr-ck">Ověřit</button>${lv===1&&s.h?'<button type="button" class="ghost dr-hb">Nápověda</button>':''}<button type="button" class="ghost dr-sh" style="display:none">Ukázat krok</button></div>
      <div class="dr-hx"></div><div class="dr-fb"></div><div class="dr-wx"></div></li>`).join('');
    q('.dr-end').className='dr-end';q('.dr-end').innerHTML='';
    q('.dr-steps').querySelectorAll('.dr-st').forEach(li=>{const k=+li.dataset.k;const s=P.steps[k];
      const inp=li.querySelector('input,select');
      li.querySelector('.dr-ck').onclick=()=>checkStep(k);
      if(inp.tagName==='INPUT')inp.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();checkStep(k);}});else inp.addEventListener('change',()=>checkStep(k));
      const hb=li.querySelector('.dr-hb');if(hb)hb.onclick=()=>{stt[k].hint=true;li.querySelector('.dr-hx').innerHTML=`<div class="dr-h">${s.h}</div>`;renderMath(li);hb.remove();};
      li.querySelector('.dr-sh').onclick=()=>reveal(k);});
    gate();drawSchIn(q('.dr-task'));renderMath(root);q('.dr-bar .sp').textContent='';
  }
  function visible(){return [...root.querySelectorAll('.dr-st:not(.hid)')].map(li=>+li.dataset.k);}
  function gate(){/* u úrovní 1 a 2 se další krok ukáže až po vyřešení předchozího (postupné odkrývání) */
    const vis=visible();let first=true;
    vis.forEach(k=>{const li=root.querySelector(`.dr-st[data-k="${k}"]`);const done=!!stt[k].st;
      if(lv<2){li.style.display=done||first?'':'none';}
      li.classList.toggle('cur',!done&&first);
      if(!done&&first){first=false;}});
    const pend=vis.find(k=>!stt[k].st);if(pend!=null){const el=root.querySelector(`.dr-st[data-k="${pend}"] input,.dr-st[data-k="${pend}"] select`);if(el&&opt.focus!==false&&document.activeElement&&root.contains(document.activeElement))el.focus();}
    else finish();}
  function okVal(s,v){if(!String(v).trim())return null;if(s.o)return v===s.a;return near(parseNum(v),s.a,s.tol??0.02,s.abs??1e-9);}
  function checkStep(k){const li=root.querySelector(`.dr-st[data-k="${k}"]`);if(stt[k].st)return;const s=P.steps[k];const el=li.querySelector('input,select');const r=okVal(s,el.value);const fb=li.querySelector('.dr-fb');
    if(r===null){fb.className='dr-fb warn';fb.textContent='Napiš odpověď (desetinná čárka i předpony k, m, µ fungují).';return;}
    stt[k].tries++;li.querySelector('.dr-in').classList.toggle('ok',r);li.querySelector('.dr-in').classList.toggle('bad',!r);
    if(r){stt[k].st='ok';li.classList.add('ok');fb.className='dr-fb ok';fb.textContent=stt[k].tries===1?(stt[k].hint?'✓ Správně (s nápovědou).':'✓ Správně.'):'✓ Správně napodruhé.';
      li.querySelector('.dr-wx').innerHTML=`<div class="dr-w">${s.w||''}</div>`;el.disabled=true;li.querySelector('.dr-ck').disabled=true;const sh=li.querySelector('.dr-sh');sh.style.display='none';const hb=li.querySelector('.dr-hb');if(hb)hb.remove();renderMath(li);gate();}
    else{fb.className='dr-fb bad';const sign=!s.o&&near(-parseNum(el.value),s.a,s.tol??0.02,s.abs??1e-9);const mag=!s.o&&!sign&&[1e3,1e-3,1e6,1e-6].some(m=>near(parseNum(el.value)*m,s.a,s.tol??0.02,s.abs??1e-9));
      fb.textContent='✗ '+(sign?'Skoro: špatné znaménko.':mag?'Řád nesedí: zkontroluj předponu (k, m, µ) nebo převod jednotek.':stt[k].tries>=2?'Pořád ne. Můžeš si krok ukázat.':'Zkus to znovu.')+(lv===1&&!stt[k].hint&&s.h?' Nápověda je o tlačítko vedle.':'');
      if(stt[k].tries>=2||lv===2)li.querySelector('.dr-sh').style.display='';}
  }
  function reveal(k){const li=root.querySelector(`.dr-st[data-k="${k}"]`);const s=P.steps[k];stt[k].st='shown';li.classList.add('shown');
    const el=li.querySelector('input,select');el.disabled=true;li.querySelector('.dr-ck').disabled=true;li.querySelector('.dr-sh').style.display='none';
    li.querySelector('.dr-fb').className='dr-fb warn';li.querySelector('.dr-fb').innerHTML=`Správně: <b>${s.o?esc(s.a):(typeof s.a==='number'?eng(s.a,s.u==='°'||s.u==='×'||s.u==='%'?'':s.u||'',4)+(s.u==='°'?' °':s.u==='%'?' %':s.u==='×'?' ×':''):s.a)}</b>`;
    li.querySelector('.dr-wx').innerHTML=`<div class="dr-w">${s.h?s.h+'<br>':''}${s.w||''}</div>`;renderMath(li);gate();}
  function finish(){const vis=visible();const shown=vis.filter(k=>stt[k].st==='shown').length,first=vis.filter(k=>stt[k].st==='ok'&&stt[k].tries===1&&!stt[k].hint).length;
    const ok=shown===0;const clean=first===vis.length;
    if(q('.dr-end').classList.contains('on'))return;
    note(P.t.id,{ok:ok&&(lv>0||clean),lv});types();
    /* po úrovni 3 ukaž i skryté mezikroky jako vzorové řešení */
    if(lv===2){root.querySelectorAll('.dr-st.hid').forEach(li=>{const k=+li.dataset.k;li.classList.remove('hid');li.classList.add('ok');li.style.display='';const s=P.steps[k];li.querySelector('.dr-in').style.display='none';li.querySelector('.dr-wx').innerHTML=`<div class="dr-w">${s.w||''}</div>`;});renderMath(q('.dr-steps'));}
    const r=rec(P.t.id);let msg;
    if(clean)msg=`<b style="color:var(--postup)">Bez chyby a bez pomoci.</b> `+(lv<2&&r.s>=2?`Máš ${r.s} čistá řešení v řadě: přepni na <b>úroveň ${lv+2}</b>, opora má mizet.`:lv===2?'Tohle umíš i u zkoušky. Pokračuj jiným typem, míchání typů je pro paměť nejlepší.':'Další úloha stejného typu, ať to zapadne.');
    else if(ok)msg=`<b style="color:var(--tip)">Hotovo s ${vis.length-first} zaváháním.</b> Dej ještě jednu úlohu stejného typu, než půjdeš dál.`;
    else{msg=`<b style="color:var(--past)">${shown} ${shown===1?'krok jsi musel':'kroků jsi musel'} ukázat.</b> Úloha se uložila do <a href="../../opakovani.html#IEL">Opakování chyb</a> (vrátí se za 1, 3, 7 dní). Teď hned zkus novou úlohu stejného typu${lv>0?' na nižší úrovni':''}.`;
      try{if(window.Postup&&Postup.addMistake){const sol=P.steps.map((s,k)=>`<p><b>${k+1}.</b> ${s.q} ${s.w||''}</p>`).join('');Postup.addMistake({s:'IEL',ch:P.t.ch,src:'Krokový dril',kind:'task',ti:P.t.name,q:`<p>${P.task}</p>`,sol});}}catch(e){}}
    const e=q('.dr-end');e.innerHTML=msg;e.classList.add('on');if(opt.onDone)opt.onDone(P.t,ok,clean);}
  q('.dr-new').onclick=()=>{if(opt.next)cur=opt.next();fresh();};
  q('.dr-all').onclick=()=>{visible().forEach(k=>{if(!stt[k].st)reveal(k);});root.querySelectorAll('.dr-st').forEach(li=>{li.style.display='';});};
  fresh();
  return {set(id){cur=id;fresh();},lv:v=>{lv=v;lvs();render();}};
}

/* =====================================================================
   NAJDI CHYBU: skutečná studentská řešení ze zkouškových fotek
   item: {id, src, task, lines:[html], bad:index, why:html}
   ===================================================================== */
function spot(root,items){if(!root)return;root.innerHTML=items.map(it=>`<div class="spot" data-id="${it.id}"><div class="lbl">Najdi chybu · ${it.src}</div><div>${it.task}</div>
  <p class="muted" style="margin:8px 0 0;font-size:14.5px">Takhle to student napsal ve zkoušce. Klikni na řádek, kde je chyba.</p><ol>${it.lines.map((l,i)=>`<li data-i="${i}">${l}</li>`).join('')}</ol><div class="ex">${it.why}</div></div>`).join('');
  root.querySelectorAll('.spot').forEach(el=>{const it=items.find(x=>x.id===el.dataset.id);el.querySelectorAll('li').forEach(li=>li.onclick=()=>{if(el.classList.contains('done'))return;const i=+li.dataset.i;
    if(i===it.bad){li.classList.add('right');el.classList.add('done');ST=load();ST.spot[it.id]=(ST.spot[it.id]||0)+1;save(ST);}
    else{li.classList.add('wrong');setTimeout(()=>li.classList.remove('wrong'),700);}});});
  renderMath(root);}

/* =====================================================================
   MIX PODLE SLABIN (trenažér): prokládané úlohy ze všech kapitol
   ===================================================================== */
function weight(t){const r=rec(t.id);const acc=r.n?(r.ok+1)/(r.n+2):0.4;const age=r.t?Math.min(3,(Date.now()-r.t)/864e5/3):2;return (0.5+2.5*(1-acc)+0.6*age)*(STAR[t.ch]||2)/2;}
function pickWeighted(list,avoid){const L=list.filter(t=>t.id!==avoid);const ws=L.map(weight);let x=Math.random()*ws.reduce((a,b)=>a+b,0);for(let i=0;i<L.length;i++){x-=ws[i];if(x<=0)return L[i];}return L[L.length-1];}
function mix(root,opt={}){if(!root)return;
  const chs=opt.chs||Object.keys(T).map(Number);let pool=ALL.filter(t=>chs.includes(t.ch));let done=0,good=0,last=null;
  root.innerHTML=`<div class="mixhead"><span class="pill" id="mixN">úloha 1</span><span class="pill" id="mixG">čistě 0</span><span class="pill" id="mixT"></span>
    <label class="muted" style="font-size:14px;margin-left:auto">kapitoly: <select id="mixCh" style="font:inherit;font-size:14px;background:#0f1117;color:var(--text);border:1px solid var(--line);border-radius:8px;padding:4px"><option value="all">všechny</option><option value="top">jen ★★★ (1, 5, 7, 8, 10)</option>${Object.keys(T).map(c=>`<option value="${c}">${c}</option>`).join('')}</select></label></div><div id="mixD"></div>`;
  let first=pickWeighted(pool);last=first.id;
  const d=drill(root.querySelector('#mixD'),ALL,{mix:1,lv:2,type:first.id,next:()=>{const t=pickWeighted(pool,last);last=t.id;return t.id;},
    onNew:t=>{root.querySelector('#mixT').innerHTML=`kap. ${t.ch} · ${t.name}`;root.querySelector('#mixN').textContent='úloha '+(done+1);},
    onDone:(t,ok,clean)=>{done++;if(clean)good++;root.querySelector('#mixG').textContent='čistě '+good+' z '+done;if(opt.onDone)opt.onDone();}});
  root.querySelector('#mixCh').onchange=e=>{const v=e.target.value;pool=ALL.filter(t=>v==='all'?true:v==='top'?[1,5,7,8,10].includes(t.ch):t.ch===+v);const t=pickWeighted(pool);last=t.id;d.set(t.id);};
}
function masteryHTML(){let h='<div class="mst"><span class="h">typ úlohy</span><span class="h">zvládnutí</span><span class="h">pokusy</span>';
  for(const c in T){h+=`<div class="ch">Kapitola ${c}</div>`;T[c].forEach(t=>{const r=rec(t.id),m=mastery(t.id),acc=r.n?Math.round(100*r.ok/r.n):0;const col=['#2b3140','var(--past)','var(--tip)','var(--postup)'][m];
    h+=`<span>${t.name}</span><span class="bar"><i style="width:${r.n?Math.max(6,acc):0}%;background:${col}"></i></span><span class="muted">${r.n?r.ok+'/'+r.n:'–'}</span>`;});}
  return h+'</div>';}
function summary(){let n=0,tried=0,mast=0;ALL.forEach(t=>{n++;const r=rec(t.id);if(r.n)tried++;if(mastery(t.id)===3)mast++;});return {n,tried,mast};}

/* chyby přepsané ze skutečných řešení na fotkách zkoušek (fitcheats) */
const SPOT={
 2:[{id:'s17d',src:'zk. 2017/18 #1 (most s diodou)',task:'$R_1=200$, $R_2=100$, $R_3=500$, $R_4=100\\ \\Omega$, $U_1=4\\ \\text{V}$, $U_2=1\\ \\text{V}$, dioda mezi A a B. Určete přibližně $I_D$ Théveninovou větou a charakteristikou diody.',
   lines:['$R_{12}=R_1+R_2=300\\ \\Omega$, $R_{34}=R_3+R_4=600\\ \\Omega$, $R_i=\\dfrac{300\\cdot600}{900}=200\\ \\Omega$','$I_x=\\dfrac{U_1-U_2}{R_1+R_2+R_3+R_4}=\\dfrac{3}{900}=\\dfrac1{300}\\ \\text{A}$','$U_i=U_1-I_x(R_1+R_2)=4-1=3\\ \\text{V}$','$I_D=\\dfrac{U_i}{R_i}=\\dfrac{3}{200}=15\\ \\text{mA}$'],bad:3,
   why:'<b>Řádek 4.</b> $U_i/R_i$ je proud <b>nakrátko</b> (průsečík zatěžovací přímky s osou proudu), ne proud diodou. Na diodě je ale napětí: správně se nakreslí přímka $(3\\ \\text{V};0)$–$(0;15\\ \\text{mA})$ a $I_D$ se odečte v průsečíku s charakteristikou. S modelem 0,7 V: $I_D=(3-0{,}7)/200\\approx11{,}5\\ \\text{mA}$. Body za Thévenina student dostal, za výsledek ne.'}],
 5:[{id:'s17rc',src:'zk. 2017/18 #7 (RC, rovnice)',task:'$u_C(0)=0$, $R=1\\ \\Omega$, $C=0{,}1\\ \\text{F}$, $U_0=1\\ \\text{V}$ (obdélníkové impulzy). Sestavte rovnici $f(u_C\',u_C)=0$.',
   lines:['$i_C=C\\dfrac{du_C}{dt}$, $i_C=i_R=\\dfrac{u_R}{R}$','$u_R+u_C-U_0=0\\Rightarrow u_R=U_0-u_C$','$\\dfrac{U_0-u_C}{R}=C\\dfrac{du_C}{dt}$','$\\dfrac{u_C}{RC}+\\dfrac{du_C}{dt}=0\\Rightarrow 10+\\dfrac{du_C}{dt}=0$'],bad:3,
   why:'<b>Řádek 4.</b> Při úpravě zmizel člen se zdrojem a pak se za $u_C$ dosadila jednička. Správně: $RC\\,u_C\'+u_C-u_0=0$, tedy $0{,}1u_C\'+u_C-u_0=0$. Rovnice bez $u_0$ popisuje jen vybíjení. Řádky 1–3 jsou v pořádku a za ně jsou body.'}],
 6:[{id:'s15res',src:'zk. 2015/16 #5 (rezonance RLC)',task:'Sériový RLC: $R=10\\ \\Omega$, $L=100\\ \\text{H}$, $C=10^{-4}\\ \\text{F}$, $u=1\\sin(\\omega t)$ V. (c) Určete amplitudu $U_C$ při rezonančním kmitočtu. (d) Jak se změní při $R=1\\ \\Omega$? <span class="muted">(exponent u C je na fotce hůř čitelný)</span>',
   lines:['$\\hat Z=R+j\\left(\\omega L-\\dfrac1{\\omega C}\\right)$, rezonance: $\\omega_r=\\dfrac1{\\sqrt{LC}}$','V rezonanci $\\hat Z=R$, $I=\\dfrac UR=0{,}1\\ \\text{A}$','$U_C=\\dfrac{I}{Z}=0{,}01\\ \\text{V}$','Pro $R=1\\ \\Omega$: $U_C=0{,}1\\ \\text{V}$, napětí naroste 10×'],bad:2,
   why:'<b>Řádek 3.</b> Napětí na kondenzátoru je $U_C=X_CI$, kde $X_C=\\dfrac1{\\omega_rC}=\\sqrt{L/C}=1000\\ \\Omega$ ($\\omega_r=10\\ \\text{rad/s}$). Správně $U_C=0{,}1\\cdot1000=100\\ \\text{V}$, stokrát víc než napětí zdroje (napěťová rezonance, $Q=100$). Pro $R=1\\ \\Omega$ je to 1000 V. Závěr „10×“ v řádku 4 sedí, čísla ne. Kontrola rozumnosti: $I/Z$ má jednotku A/Ω, to není napětí.'}],
 8:[{id:'s15led',src:'zk. 2015/16 #15 (LED spínaná tranzistorem)',task:'LED: 1,7 V při 20 mA, $U_{CC}=5\\ \\text{V}$, pin dá 5 V a max. 5 mA, $U_{BE(sat)}=0{,}7\\ \\text{V}$, $U_{CE(sat)}=0{,}2\\ \\text{V}$, $\\beta\\approx50$. Navrhněte $R_L$ a $R_B$.',
   lines:['Výstupní smyčka: $R_LI_{C}+U_{CE}-U=0$','$R_L=\\dfrac{U-0{,}2}{I_C}=\\dfrac{4{,}8}{0{,}02}=240\\ \\Omega$','Vstupní smyčka: $-U+R_BI_B+0{,}7=0$','$R_B=\\dfrac{5-0{,}7}{5\\ \\text{mA}}=860\\ \\Omega$'],bad:0,
   why:'<b>Řádek 1</b> (a tím i 2): ve výstupní smyčce chybí LED. Správně $U=R_LI+U_{LED}+U_{CE(sat)}$, $R_L=\\dfrac{5-1{,}7-0{,}2}{0{,}02}=155\\ \\Omega$. S 240 Ω by LED svítila slaběji (asi 13 mA). Řádek 4 dává jen <b>dolní</b> mez $R_B$ (pin 5 mA); horní mez z $I_B\\ge I_C/\\beta=0{,}4\\ \\text{mA}$ je $10{,}75\\ \\text{k}\\Omega$. Dobrá volba je např. 2,2 kΩ.'},
  {id:'s17bjt',src:'zk. 2017/18 předtermín #2 (pracovní bod)',task:'$U_{CC}=5\\ \\text{V}$, $U_1=5\\ \\text{V}$, $R_C=50\\ \\Omega$, $R_B=30\\ \\text{k}\\Omega$, $U_{BE}=0{,}5\\ \\text{V}$. Stanovte $I_B$ a z výstupních charakteristik $I_C$.',
   lines:['Vstupní smyčka: $I_BR_B+U_{BE}-U_1=0$','$I_B=\\dfrac{U_1-U_{BE}}{R_B}=\\dfrac{4{,}5}{30\\,000}=150\\ \\mu\\text{A}$','Výstupní smyčka: $I_CR_C+U_{CE}-U_{CC}=0$','$I_C=\\dfrac{U_{CC}}{R_C}=0{,}1\\ \\text{A}$'],bad:3,
   why:'<b>Řádek 4.</b> $U_{CC}/R_C=0{,}1\\ \\text{A}$ je jen bod zatěžovací přímky na ose proudu (pro $U_{CE}=0$). Přímka vede do $(5\\ \\text{V};0)$ a protne křivku $I_B=150\\ \\mu\\text{A}$ asi u $U_{CE}\\approx1{,}5\\ \\text{V}$, tedy $I_C\\approx70\\ \\text{mA}$. Kontrola: $5-50\\cdot0{,}07=1{,}5\\ \\text{V}$ ✓.'}]
};
window.IELT={T,ALL,SPOT,drill,spot,mix,masteryHTML,summary,rec,mastery};
})();

/* obrázky pro statické řešené příklady v kapitolách (stejné jako v trenažéru) */
if(typeof SCH!=='undefined'){const add={
  bridge17:s=>{s.V(40,170,40,50,{plus:'b',l:'U_1',v:'4 V'});s.R(40,50,200,50,{l:'R_1',v:'200 Ω'});s.R(40,170,200,170,{l:'R_2',v:'100 Ω'});
  s.dot(200,50);s.dot(200,170);s.text(200,38,'A',{cls:'val'});s.text(200,192,'B',{cls:'val'});s.D(200,50,200,170,{l:'D',side:-1});s.I(200,72,'d','I_D',{p:'r'});
  s.R(200,50,360,50,{l:'R_3',v:'500 Ω'});s.R(200,170,360,170,{l:'R_4',v:'100 Ω'});s.V(360,170,360,50,{plus:'b',l:'U_2',v:'1 V'});},
  rcp01:s=>{s.comp('SQ',50,180,50,40,{l:'U_0'});s.comp('S',50,40,140,40,{l:'S'});s.R(140,40,300,40,{l:'R',v:'1 Ω',ua:{l:'u_R',dir:1}});s.I(165,40,'r','i');s.C(300,40,300,180,{l:'C',v:'0,1 F',ua:{l:'u_C',dir:1,side:-1}});s.wire([[50,180],[300,180]]);},
  d1516:s=>{s.V(50,170,50,40,{plus:'b',l:'U',v:'7,5 V'});s.R(50,40,180,40,{l:'R_1',v:'150 Ω'});s.dot(180,40);s.R(180,40,180,170,{l:'R_2',v:'100 Ω',side:-1});s.wire([[180,40],[300,40]]);s.D(300,40,300,170,{l:'D'});s.I(300,62,'d','i_D',{p:'l'});s.wire([[50,170],[300,170]]);s.dot(180,170);},
  rlc1516:s=>{s.comp('AC',50,170,50,40,{l:'U',v:'1 V'});s.Lc(50,40,150,40,{l:'L',v:'100 H'});s.R(150,40,250,40,{l:'R',v:'10 Ω'});s.C(250,40,320,40,{l:'C',v:'10⁻⁴ F',ua:{l:'U_C',dir:1}});s.wire([[320,40],[320,170],[50,170]]);},
  th1516:s=>{s.comp('AC',40,180,40,60,{l:'u_1',v:'80 V'});s.R(40,60,120,60,{l:'R_1',v:'4 Ω'});s.Lc(120,60,200,60,{l:'L_1',v:'1 H'});s.dot(200,60);s.text(200,48,'A',{cls:'val'});
  s.Lc(200,60,280,60,{l:'L_2',v:'1 H'});s.R(280,60,360,60,{l:'R_2',v:'4 Ω'});s.comp('AC',360,180,360,60,{l:'u_2',v:'12 V'});s.wire([[40,180],[360,180]]);s.dot(200,180);s.text(200,198,'B',{cls:'val'});
  s.raw('<path class="dash" d="M200 60 V100 M200 140 V180"/>');s.C(200,100,200,140,{l:'C',side:-1});},
  rc1516:s=>{s.comp('S',50,40,140,40,{l:'S'});s.V(50,180,50,40,{plus:'b',l:'U_0',v:'4 V'});s.R(140,40,300,40,{l:'R',v:'2 Ω',ua:{l:'u_R',dir:1}});s.I(165,40,'r','i');s.C(300,40,300,180,{l:'C',v:'?',ua:{l:'u_C',dir:1,side:-1}});s.wire([[50,180],[300,180]]);}};
  for(const k in add)if(!SCH[k])SCH[k]=add[k];}
