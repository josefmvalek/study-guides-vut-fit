/* ===== Sbírka úloh: kapitola 10 (algoritmy, numerika) ===== */
// intro: 8 úloh na numerické výpočty a iterace: součet řady s přesností epsilon, půlení intervalu, porovnání double, Hornerovo schéma a opravy typických chyb (== u double, celočíselné dělení v řadě).
const nearT=(fn,args,exp,label,eps=1e-6)=>T.ret(fn,args,v=>Math.abs(v-exp)<=eps*Math.max(1,Math.abs(exp)),`${label} (čekám ≈ ${+exp.toPrecision(8)})`);
const N10=(id,o)=>Object.assign({id,kind:'napis',slot:0},o);

window.SBIRKA=[
 N10('s1',{lvl:2,title:'Odmocnina půlením intervalu',task:'Spočítej √x pro x ≥ 1 metodou půlení intervalu ⟨0, x⟩: opakuj, dokud je interval delší než <code>eps</code>. Nepoužívej sqrt ani pow.',forbid:{'sqrt':'sqrt','pow':'pow'},
  code:'double mysqrt(double x, double eps)\n{\n⟦0⟧\n}',blanks:[{area:true,rows:10,sol:'    double lo = 0, hi = x;\n    while (hi - lo > eps) {\n        double mid = (lo + hi) / 2;\n        if (mid * mid > x)\n            hi = mid;\n        else\n            lo = mid;\n    }\n    return (lo + hi) / 2;'}],
  hints:['Invariant: lo² ≤ x ≤ hi². Podle mid² rozhodni, kterou polovinu zahodit.'],
  tests:[[2],[9],[1],[1000]].map(([x])=>nearT('mysqrt',[new MiniC.Dbl(x),new MiniC.Dbl(1e-9)],Math.sqrt(x),`mysqrt(${x})`))}),
 N10('s2',{lvl:2,title:'Řada pro e s přesností epsilon',task:'Spočítej e = 1 + 1/1! + 1/2! + 1/3! + … Sčítej, dokud je přidávaný člen větší než <code>eps</code>. Člen počítej z předchozího (nepočítej faktoriál znovu).',
  code:'double euler(double eps)\n{\n⟦0⟧\n}',blanks:[{area:true,rows:9,sol:'    double sum = 1.0, term = 1.0;\n    int k = 1;\n    while (term > eps) {\n        term = term / k;\n        sum += term;\n        k++;\n    }\n    return sum;'}],
  hints:['Další člen = předchozí / k. Tak se vyhneš přetečení faktoriálu.'],
  tests:[1e-6,1e-12].map(e=>nearT('euler',[new MiniC.Dbl(e)],Math.E,`eps = ${e}`,Math.max(e*10,1e-11)))}),
 N10('s3',{lvl:1,title:'Porovnání double s tolerancí',task:'Vrať true, když se a a b liší nejvýš o <code>eps</code> násobek větší z absolutních hodnot (relativní přesnost). Pro dvě nuly vrať true.',
  code:'bool nearlyEqual(double a, double b, double eps)\n{\n⟦0⟧\n}',blanks:[{area:true,rows:3,sol:'    double m = fabs(a) > fabs(b) ? fabs(a) : fabs(b);\n    return fabs(a - b) <= eps * m;'}],
  tests:[[0.1+0.2,0.3,1],[1e9,1e9+1,1],[1,1.001,0],[0,0,1],[-2,2,0]].map(([a,b,e])=>T.ret('nearlyEqual',[new MiniC.Dbl(a),new MiniC.Dbl(b),new MiniC.Dbl(1e-6)],e,`${a} a ${b}`,BOOLS))}),
 N10('s4',{lvl:2,title:'Hodnota polynomu Hornerovým schématem',task:'Koeficienty jsou od nejvyššího stupně: p(x) = c[0]·xⁿ + … + c[n]. Spočítej p(x) s jedním násobením na koeficient.',forbid:{'pow':'pow'},
  code:'double horner(const double c[], int n, double x)\n{\n⟦0⟧\n}',blanks:[{area:true,rows:5,sol:'    double y = 0;\n    for (int i = 0; i <= n; i++)\n        y = y * x + c[i];\n    return y;'}],
  tests:[[[1,0,-1],2,2],[[2,-3,0,5],1.5,3],[[7],3,0],[[1,1,1,1],-1,3]].map(([c,x,n])=>nearT('horner',[c.map(v=>new MiniC.Dbl(v)),n,new MiniC.Dbl(x)],c.reduce((y,v)=>y*x+v,0),`p(${x})`))}),
 N10('s5',{lvl:2,title:'Collatzova posloupnost: počet kroků',task:'Pro n ≥ 1 opakuj: je-li n sudé, n = n / 2, jinak n = 3n + 1. Vrať počet kroků do dosažení 1.',
  code:'int collatz(unsigned long n)\n{\n⟦0⟧\n}',blanks:[{area:true,rows:8,sol:'    int steps = 0;\n    while (n != 1) {\n        if (n % 2 == 0)\n            n = n / 2;\n        else\n            n = 3 * n + 1;\n        steps++;\n    }\n    return steps;'}],
  tests:[[1,0],[2,1],[6,8],[27,111]].map(([n,e])=>T.ret('collatz',[n],e,`collatz(${n})`))}),
 N10('s6',{lvl:1,title:'Je číslo prvočíslo?',task:'Vrať true, když je n prvočíslo. Zkoušej dělitele jen do √n (podmínka <code>d * d &lt;= n</code>).',
  code:'bool isPrime(unsigned n)\n{\n⟦0⟧\n}',blanks:[{area:true,rows:6,sol:'    if (n < 2)\n        return false;\n    for (unsigned d = 2; d * d <= n; d++)\n        if (n % d == 0)\n            return false;\n    return true;'}],
  tests:[[0,0],[1,0],[2,1],[9,0],[13,1],[97,1],[221,0]].map(([n,e])=>T.ret('isPrime',[n],e,`isPrime(${n})`,BOOLS))}),
 {id:'s7',kind:'oprav',lvl:1,slot:0,title:'Oprav porovnání double přes ==',task:'Funkce má zjistit, zda bod (x, y) leží na jednotkové kružnici. Pro bod (0,6; 0,8) ale vrací false. Oprav ji (tolerance 1e-9).',
  code:'⟦0⟧',blanks:[{area:true,rows:5,init:'bool onCircle(double x, double y)\n{\n    return x * x + y * y == 1.0;\n}',sol:'bool onCircle(double x, double y)\n{\n    return fabs(x * x + y * y - 1.0) < 1e-9;\n}'}],
  hints:['0,6 ani 0,8 nejdou ve dvojkové soustavě zapsat přesně, výsledek je 0,9999999999999999.'],
  tests:[[0.6,0.8,1],[1,0,1],[0.5,0.5,0],[0,0,0]].map(([x,y,e])=>T.ret('onCircle',[new MiniC.Dbl(x),new MiniC.Dbl(y)],e,`(${x}, ${y})`,BOOLS))},
 {id:'s8',kind:'oprav',lvl:2,slot:0,title:'Oprav harmonickou řadu (celočíselné dělení)',task:'Funkce má vrátit 1 + 1/2 + 1/3 + … + 1/n, ale pro každé n &gt; 1 vrací 1. Oprav ji.',
  code:'⟦0⟧',blanks:[{area:true,rows:7,init:'double harmonic(int n)\n{\n    double s = 0;\n    for (int k = 1; k <= n; k++)\n        s += 1 / k;\n    return s;\n}',sol:'double harmonic(int n)\n{\n    double s = 0;\n    for (int k = 1; k <= n; k++)\n        s += 1.0 / k;\n    return s;\n}'}],
  hints:['<code>1 / k</code> jsou dva inty: výsledek je 0 pro každé k &gt; 1.'],
  tests:[[1,1],[2,1.5],[4,25/12],[10,7381/2520]].map(([n,e])=>nearT('harmonic',[n],e,`harmonic(${n})`))},
];
