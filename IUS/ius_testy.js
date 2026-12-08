/* IUS · dílna testování: funkce ve stylu otázky 3 (8–10 b).
   Každá funkce má specifikaci, implementaci se zanesenou chybou, třídy ekvivalence a vzorovou odpověď.
   run(args) vrací {hit:[řádky], br:[[řádek, bool]], r}; exp(args) je výsledek podle specifikace.
   Používá kapitola 4 (sekce Dílna) i trenažér zkoušky (otázka 3). */
(function(){
function mk(){const h=[],b=[];return {h,b,L:n=>h.push(n),B:(n,c)=>{b.push([n,!!c]);return c;}};}
const F=[];

F.push({id:'prestupny',name:'Přestupný rok',args:['r'],def:[2024],
 spec:'Funkce vrací <code>true</code>, je-li rok <i>r</i> přestupný: je dělitelný 4 a není dělitelný 100, nebo je dělitelný 400. Rok musí být kladný (r ≥ 1), jinak vrací <code>false</code>.',
 code:['boolean prestupny(int r) {','  if (r < 1) return false;','  if (r % 100 == 0) return false;','  if (r % 4 == 0) return true;','  return false;','}'],stmts:[2,3,4,5],
 run:([r])=>{const c=mk();c.L(2);if(c.B(2,r<1))return {hit:c.h,br:c.b,r:false};c.L(3);if(c.B(3,r%100===0))return {hit:c.h,br:c.b,r:false};c.L(4);if(c.B(4,r%4===0))return {hit:c.h,br:c.b,r:true};c.L(5);return {hit:c.h,br:c.b,r:false};},
 exp:([r])=>r>=1&&((r%4===0&&r%100!==0)||r%400===0),
 cls:[['T1 neplatný rok (r < 1)',[0]],['T2 nedělitelný 4',[2023]],['T3 dělitelný 4, ne 100',[2024]],['T4 dělitelný 100, ne 400',[1900]],['T5 dělitelný 400',[2000]]],
 clsOf:([r])=>r<1?'T1 neplatný rok (r < 1)':r%400===0?'T5 dělitelný 400':r%100===0?'T4 dělitelný 100, ne 400':r%4===0?'T3 dělitelný 4, ne 100':'T2 nedělitelný 4',
 bug:'Implementace zapomněla na pravidlo dělitelnosti 400: rok 2000 vrátí false. Na řádku 3 chybí výjimka <code>r % 400 != 0</code>.',
 wb:'Pokrytí příkazů: r = 0 (řádek 2), r = 1900 (řádek 3), r = 2024 (řádek 4), r = 2023 (řádek 5). Všechny čtyři testy projdou bez chyby: plné pokrytí příkazů chybu neodhalí, protože chybějící podmínku v kódu nevidíš. To je typická slabina strukturálního testování.'});

F.push({id:'troj',name:'Typ trojúhelníku',args:['a','b','c'],def:[3,4,5],
 spec:'Funkce vrací 0, pokud strany <i>a, b, c</i> netvoří trojúhelník (některá strana není kladná, nebo součet dvou stran není větší než třetí strana), 3 pro rovnostranný, 2 pro rovnoramenný (ne rovnostranný) a 1 pro obecný trojúhelník.',
 code:['int typ(int a, int b, int c) {','  if (a <= 0 || b <= 0 || c <= 0) return 0;','  if (a + b <= c) return 0;','  if (a == b && b == c) return 3;','  if (a == b || b == c || a == c) return 2;','  return 1;','}'],stmts:[2,3,4,5,6],
 run:([a,b,cc])=>{const c=mk();c.L(2);if(c.B(2,a<=0||b<=0||cc<=0))return {hit:c.h,br:c.b,r:0};c.L(3);if(c.B(3,a+b<=cc))return {hit:c.h,br:c.b,r:0};c.L(4);if(c.B(4,a===b&&b===cc))return {hit:c.h,br:c.b,r:3};c.L(5);if(c.B(5,a===b||b===cc||a===cc))return {hit:c.h,br:c.b,r:2};c.L(6);return {hit:c.h,br:c.b,r:1};},
 exp:([a,b,c])=>(a<=0||b<=0||c<=0||a+b<=c||a+c<=b||b+c<=a)?0:(a===b&&b===c)?3:(a===b||b===c||a===c)?2:1,
 cls:[['T1 nekladná strana',[0,3,4]],['T2 nerovnost porušena, nejdelší c',[1,2,5]],['T3 nerovnost porušena, nejdelší a',[5,1,2]],['T4 nerovnost porušena, nejdelší b',[1,5,2]],['T5 rovnostranný',[3,3,3]],['T6 rovnoramenný',[3,3,5]],['T7 obecný',[3,4,5]]],
 clsOf:([a,b,c])=>{if(a<=0||b<=0||c<=0)return 'T1 nekladná strana';if(a+b<=c)return 'T2 nerovnost porušena, nejdelší c';if(b+c<=a)return 'T3 nerovnost porušena, nejdelší a';if(a+c<=b)return 'T4 nerovnost porušena, nejdelší b';if(a===b&&b===c)return 'T5 rovnostranný';if(a===b||b===c||a===c)return 'T6 rovnoramenný';return 'T7 obecný';},
 bug:'Trojúhelníková nerovnost se kontroluje jen pro stranu c. Vstupy (5, 1, 2) a (1, 5, 2) vrátí 1 místo 0. Řádek 3 má znít <code>a + b &lt;= c || a + c &lt;= b || b + c &lt;= a</code>.',
 wb:'Pokrytí větví: (0, 1, 1) T na ř. 2; (1, 2, 5) F na ř. 2, T na ř. 3; (3, 3, 3) T na ř. 4; (3, 3, 5) T na ř. 5; (3, 4, 5) F na ř. 5. Všechny větve pokryté, chyba neodhalena: kód neobsahuje větev pro chybějící podmínky. Funkcionální třídy T3 a T4 ji najdou.'});

F.push({id:'znamka',name:'Známka z bodů (hraniční hodnoty)',args:['b'],def:[95],
 spec:'Funkce převede body 0–100 na známku: 90–100 A, 80–89 B, 70–79 C, 60–69 D, 50–59 E, 0–49 F. Mimo rozsah 0–100 vrací X.',
 code:['char znamka(int b) {','  if (b < 0 || b > 100) return \'X\';','  if (b > 90) return \'A\';','  if (b >= 80) return \'B\';','  if (b >= 70) return \'C\';','  if (b >= 60) return \'D\';','  if (b >= 50) return \'E\';','  return \'F\';','}'],stmts:[2,3,4,5,6,7,8],
 run:([b])=>{const c=mk();const R=r=>({hit:c.h,br:c.b,r});c.L(2);if(c.B(2,b<0||b>100))return R('X');c.L(3);if(c.B(3,b>90))return R('A');c.L(4);if(c.B(4,b>=80))return R('B');c.L(5);if(c.B(5,b>=70))return R('C');c.L(6);if(c.B(6,b>=60))return R('D');c.L(7);if(c.B(7,b>=50))return R('E');c.L(8);return R('F');},
 exp:([b])=>b<0||b>100?'X':b>=90?'A':b>=80?'B':b>=70?'C':b>=60?'D':b>=50?'E':'F',
 cls:[['T1 b < 0',[-5]],['T2 b > 100',[105]],['T3 A 90–100',[95]],['T4 B 80–89',[85]],['T5 C 70–79',[75]],['T6 D 60–69',[65]],['T7 E 50–59',[55]],['T8 F 0–49',[20]],['hranice 90',[90]],['hranice 100',[100]],['hranice 0',[0]]],
 clsOf:([b])=>b<0?'T1 b < 0':b>100?'T2 b > 100':b>=90?'T3 A 90–100':b>=80?'T4 B 80–89':b>=70?'T5 C 70–79':b>=60?'T6 D 60–69':b>=50?'T7 E 50–59':'T8 F 0–49',
 bug:'Řádek 3 používá <code>b &gt; 90</code> místo <code>b &gt;= 90</code>: 90 bodů dá B. Zástupce ze středu třídy (95) chybu nenajde, najde ji až <b>hraniční hodnota</b> 90. Proto se k třídám ekvivalence přidávají hranice.',
 wb:'Pokrytí příkazů stačí osm testů po jednom z každé třídy (např. −5, 95, 85, 75, 65, 55, 20; řádek 2 pokryje −5). Bez hraniční hodnoty 90 chyba zůstane skrytá.'});

F.push({id:'jizdne',name:'Jízdné (dvě proměnné)',args:['vek','student'],def:[20,1],
 spec:'Funkce vrací procento plného jízdného. Věk musí být 0–120, jinak −1. Děti do 5 let včetně a senioři od 65 let jedou zdarma (0). Mládež 6–17 let platí 50. Studenti (student = 1) do 26 let včetně platí 50. Ostatní 100.',
 code:['int jizdne(int vek, int student) {','  if (vek < 0 || vek > 120) return -1;','  if (vek < 6 || vek >= 65) return 0;','  if (vek < 18) return 50;','  if (student == 1 && vek < 26) return 50;','  return 100;','}'],stmts:[2,3,4,5,6],
 run:([v,s])=>{const c=mk();const R=r=>({hit:c.h,br:c.b,r});c.L(2);if(c.B(2,v<0||v>120))return R(-1);c.L(3);if(c.B(3,v<6||v>=65))return R(0);c.L(4);if(c.B(4,v<18))return R(50);c.L(5);if(c.B(5,s===1&&v<26))return R(50);c.L(6);return R(100);},
 exp:([v,s])=>v<0||v>120?-1:(v<=5||v>=65)?0:v<=17?50:(s===1&&v<=26)?50:100,
 cls:[['T1 věk < 0',[-1,0]],['T2 věk > 120',[130,0]],['T3 dítě 0–5',[3,0]],['T4 mládež 6–17',[12,0]],['T5 student 18–26',[20,1]],['T6 nestudent 18–64',[30,0]],['T7 student 27–64',[30,1]],['T8 senior 65+',[70,0]],['hranice student 26',[26,1]]],
 clsOf:([v,s])=>v<0?'T1 věk < 0':v>120?'T2 věk > 120':v<=5?'T3 dítě 0–5':v>=65?'T8 senior 65+':v<=17?'T4 mládež 6–17':s===1?(v<=26?'T5 student 18–26':'T7 student 27–64'):'T6 nestudent 18–64',
 bug:'Řádek 5: <code>vek &lt; 26</code> místo <code>vek &lt;= 26</code>. Šestadvacetiletý student zaplatí 100 místo 50. Odhalí ji hraniční hodnota (26, 1).',
 wb:'Pokrytí podmínek na ř. 5 vyžaduje, aby každá dílčí podmínka byla jednou true a jednou false: (20, 1) obě true; (20, 0) student false; (30, 1) věk false. Ani to chybu neodhalí, dokud nezvolíš hranici 26.'});

F.push({id:'cas',name:'Platný čas',args:['h','m'],def:[12,30],
 spec:'Funkce vrací <code>true</code>, je-li zadán platný čas: hodiny 0–23 a minuty 0–59. Jinak vrací <code>false</code>.',
 code:['boolean platnyCas(int h, int m) {','  if (h < 0 || h > 24) return false;','  if (m < 0 || m > 59) return false;','  return true;','}'],stmts:[2,3,4],
 run:([h,m])=>{const c=mk();c.L(2);if(c.B(2,h<0||h>24))return {hit:c.h,br:c.b,r:false};c.L(3);if(c.B(3,m<0||m>59))return {hit:c.h,br:c.b,r:false};c.L(4);return {hit:c.h,br:c.b,r:true};},
 exp:([h,m])=>h>=0&&h<=23&&m>=0&&m<=59,
 cls:[['T1 h < 0',[-1,10]],['T2 h 0–23',[12,30]],['T3 h > 23',[30,10]],['T4 m < 0',[10,-1]],['T5 m > 59',[10,75]],['hranice h = 23',[23,59]],['hranice h = 24',[24,0]]],
 clsOf:([h,m])=>h<0?'T1 h < 0':h>23?'T3 h > 23':m<0?'T4 m < 0':m>59?'T5 m > 59':'T2 h 0–23',
 bug:'Řádek 2 propustí h = 24 (<code>h &gt; 24</code> místo <code>h &gt; 23</code>). Třída T3 se zástupcem 30 chybu nenajde, najde ji hranice 24.',
 wb:'Pokrytí příkazů: (−1, 0), (10, 75), (12, 30). Tři testy, 100 % příkazů, chyba neodhalena.'});

F.push({id:'cena',name:'Množstevní sleva',args:['k'],def:[20],
 spec:'Funkce vrací celkovou cenu za <i>k</i> kusů: 1–9 kusů po 100 Kč, 10–49 kusů po 90 Kč, od 50 kusů po 80 Kč. Pro k ≤ 0 vrací −1.',
 code:['int cena(int k) {','  if (k <= 0) return -1;','  int c = 100;','  if (k >= 10) c = 90;','  if (k > 50) c = 80;','  return k * c;','}'],stmts:[2,3,4,5,6],
 run:([k])=>{const c=mk();c.L(2);if(c.B(2,k<=0))return {hit:c.h,br:c.b,r:-1};c.L(3);let p=100;c.L(4);if(c.B(4,k>=10))p=90;c.L(5);if(c.B(5,k>50))p=80;c.L(6);return {hit:c.h,br:c.b,r:k*p};},
 exp:([k])=>k<=0?-1:k*(k>=50?80:k>=10?90:100),
 cls:[['T1 k ≤ 0',[0]],['T2 1–9 kusů',[5]],['T3 10–49 kusů',[20]],['T4 50 a více',[60]],['hranice 9',[9]],['hranice 10',[10]],['hranice 50',[50]]],
 clsOf:([k])=>k<=0?'T1 k ≤ 0':k<10?'T2 1–9 kusů':k<50?'T3 10–49 kusů':'T4 50 a více',
 bug:'Řádek 5 má <code>k &gt; 50</code>: 50 kusů stojí 4500 místo 4000. Odhalí ji hranice 50.',
 wb:'Pozor na zrádnou past: dva testy (k = 0 a k = 60) pokryjí <b>všechny příkazy</b> (řádky 4 a 5 jsou na jednom řádku s přiřazením) a chybu nenajdou. Pokrytí větví potřebuje ještě k = 5 (obě podmínky false). Teprve hranice 50 chybu najde.'});

F.push({id:'prospel',name:'Prospěl u zkoušky (složená podmínka)',args:['s','z'],def:[25,40],
 spec:'Funkce dostane body ze semestru <i>s</i> (0–40) a ze zkoušky <i>z</i> (0–60). Mimo rozsah vrací −1. Student prospěl (1), má-li s ≥ 20 a z ≥ 30, jinak 0.',
 code:['int prospel(int s, int z) {','  if (s < 0 || s > 40 || z < 0 || z > 60) return -1;','  int ok = 0;','  if (s >= 20 && z > 30)','    ok = 1;','  return ok;','}'],stmts:[2,3,4,5,6],
 run:([s,z])=>{const c=mk();c.L(2);if(c.B(2,s<0||s>40||z<0||z>60))return {hit:c.h,br:c.b,r:-1};c.L(3);let ok=0;c.L(4);if(c.B(4,s>=20&&z>30)){c.L(5);ok=1;}c.L(6);return {hit:c.h,br:c.b,r:ok};},
 exp:([s,z])=>(s<0||s>40||z<0||z>60)?-1:(s>=20&&z>=30?1:0),
 cls:[['T1 s mimo rozsah',[-1,40]],['T2 z mimo rozsah',[30,70]],['T3 s < 20',[10,50]],['T4 z < 30',[30,10]],['T5 prospěl',[30,45]],['hranice z = 30',[25,30]],['hranice s = 20',[20,45]]],
 clsOf:([s,z])=>(s<0||s>40)?'T1 s mimo rozsah':(z<0||z>60)?'T2 z mimo rozsah':s<20?'T3 s < 20':z<30?'T4 z < 30':'T5 prospěl',
 bug:'Řádek 4 má <code>z &gt; 30</code> místo <code>z &gt;= 30</code>: student s přesně 30 body ze zkoušky neprospěje. Odhalí to hraniční hodnota z = 30.',
 wb:'Pokrytí příkazů: (−1, 0) a (30, 45). Pokrytí větví přidá (10, 50). Pokrytí podmínek na ř. 4: (30, 45) T/T, (10, 50) F/T, (30, 10) T/F. Ani jedno kritérium chybu nenajde bez hranice.'});

/* sestavení vzorové odpovědi ve stylu zkoušky */
const fmtR=v=>typeof v==='string'?`'${v}'`:String(v);
F.forEach(f=>{
 const rows=f.cls.map(([n,a])=>{const e=f.exp(a),r=f.run(a).r;return `<tr><td>${n}</td><td>(${a.join(', ')})</td><td>${fmtR(e)}</td><td>${fmtR(r)}</td><td class="${e===r?'':'bad'}">${e===r?'shoda, chyba neodhalena':'<b>chyba nalezena</b>'}</td></tr>`;}).join('');
 f.modelTable=`<table class="cmpt"><tr><th>třída</th><th>vstup (${f.args.join(', ')})</th><th>očekáváno (spec.)</th><th>skutečně (kód)</th><th>vyhodnocení</th></tr>${rows}</table>`;
 f.model=`<b>Třídy ekvivalence</b> odvodíme ze specifikace (ne z kódu), včetně neplatných vstupů; z každé třídy stačí jeden zástupce, protože se pro všechny její prvky program chová stejně. K nim přidáme hraniční hodnoty, kde se chyby vyskytují nejčastěji. Test = vstup, očekávaný výstup podle specifikace, skutečný výstup a vyhodnocení.${f.modelTable}<p><b>Vyhodnocení:</b> ${f.bug}</p><p><b>Bílá skříňka:</b> ${f.wb}</p>`;
});
window.IUS_TESTY=F;
})();
