/* ===== Sbírka úloh: kapitola 9 (jednotkové testy a ladění) ===== */
// intro: 10 úloh na úlohu 7 (4 b): napiš jednotkový test podle specifikace, bez if a bez ternárního operátoru. Test se spustí proti správné funkci (musí projít) a proti několika chybným verzím (musí je odhalit). Každá kontrola vypíše 1 nebo 0, nebo použij assert.
const TST=(id,o)=>Object.assign({id,kind:'napis',slot:7,forbid:{'if':'if','?':'ternární operátor'},code:'int main(void)\n{\n'+(o.setup||'')+'⟦0⟧\n    return 0;\n}'},o,{blanks:[{area:true,rows:o.rows||5,sol:o.sol}]});
const mut=(base,a,b,label,extra={})=>Object.assign({label,impl:base.replace(a,b)},extra);
const MAX_OK='int max3(int a, int b, int c)\n{\n    int m = a;\n    if (b > m) m = b;\n    if (c > m) m = c;\n    return m;\n}';
const CNT_OK='int count_neg(const int *arr, int n)\n{\n    int c = 0;\n    for (int i = 0; i < n; i++)\n        c += arr[i] < 0;\n    return c;\n}';
const GR_OK='char grade(int points)\n{\n    if (points >= 90) return \'A\';\n    if (points >= 80) return \'B\';\n    if (points >= 50) return \'E\';\n    return \'F\';\n}';
const ISUP_OK='bool all_upper(const char *s)\n{\n    for (int i = 0; s[i] != \'\\0\'; i++)\n        if (s[i] < \'A\' || s[i] > \'Z\')\n            return false;\n    return true;\n}';
const AVG_OK='double average(const int *arr, int n)\n{\n    if (n <= 0)\n        return 0.0;\n    int s = 0;\n    for (int i = 0; i < n; i++)\n        s += arr[i];\n    return (double)s / n;\n}';
const IDX_OK='int index_of(const int *arr, int n, int x)\n{\n    for (int i = 0; i < n; i++)\n        if (arr[i] == x)\n            return i;\n    return -1;\n}';
const LEAP_OK='int is_leap(int y)\n{\n    return (y % 4 == 0 && y % 100 != 0) || y % 400 == 0;\n}';
const CLAMP_OK='int clamp(int x, int lo, int hi)\n{\n    if (x < lo) return lo;\n    if (x > hi) return hi;\n    return x;\n}';

window.SBIRKA=[
 TST('s1',{lvl:1,title:'Test pro max3',task:'<code>max3(a, b, c)</code> vrací největší ze tří čísel. Napiš testy, které odhalí chybné verze (zkus maximum na každé pozici).',prelude:MAX_OK,
  sol:'    printf("%d\\n", max3(9, 2, 3) == 9);\n    printf("%d\\n", max3(1, 9, 3) == 9);\n    printf("%d\\n", max3(1, 2, 9) == 9);',
  hints:['Chybná verze může zapomenout na jeden z parametrů. Dej maximum jednou na první, jednou na druhé a jednou na třetí místo.'],
  tests:mutTests(MAX_OK,[mut(MAX_OK,'    if (c > m) m = c;\n','','ignoruje c',{hint:'max3(1, 2, 9)'}),mut(MAX_OK,'    if (b > m) m = b;\n','','ignoruje b',{hint:'max3(1, 9, 3)'}),mut(MAX_OK,'int m = a;','int m = 0;','začíná od 0',{bonus:true,hint:'samá záporná čísla: max3(-5, -2, -9)'})])}),
 TST('s2',{lvl:1,title:'Test pro count_neg',task:'<code>count_neg(arr, n)</code> vrací počet záporných prvků v prvních n prvcích. Pole <code>data</code> je připravené.',prelude:CNT_OK,setup:'    int data[] = { -1, 0, 5, -3, -7 };\n',
  sol:'    printf("%d\\n", count_neg(data, 5) == 3);\n    printf("%d\\n", count_neg(data, 2) == 1);',
  hints:['Nula není záporná: chybná verze s <code>&lt;=</code> by ji započítala. V data je nula, stačí s ní počítat.','Zkus i menší n, aby se ukázalo, jestli funkce nečte víc prvků.'],
  tests:mutTests(CNT_OK,[mut(CNT_OK,'arr[i] < 0','arr[i] <= 0','počítá i nulu'),mut(CNT_OK,'i < n;','i < n - 1;','vynechá poslední prvek',{hint:'n = 5, poslední prvek je záporný'}),mut(CNT_OK,'c += arr[i] < 0;','c += arr[i] > 0;','počítá kladné')])}),
 TST('s3',{lvl:2,title:'Test pro grade (hraniční hodnoty)',task:'<code>grade(points)</code> vrací \'A\' pro 90 a víc, \'B\' pro 80–89, \'E\' pro 50–79 a \'F\' pod 50. Testuj hranice.',prelude:GR_OK,rows:7,
  sol:"    printf(\"%d\\n\", grade(90) == 'A');\n    printf(\"%d\\n\", grade(89) == 'B');\n    printf(\"%d\\n\", grade(80) == 'B');\n    printf(\"%d\\n\", grade(79) == 'E');\n    printf(\"%d\\n\", grade(50) == 'E');\n    printf(\"%d\\n\", grade(49) == 'F');",
  hints:['Analýza hraničních hodnot: pro každou hranici otestuj hodnotu na ní a těsně pod ní (90/89, 80/79, 50/49).'],
  tests:mutTests(GR_OK,[mut(GR_OK,'points >= 90','points > 90','A až od 91',{hint:'grade(90)'}),mut(GR_OK,'points >= 80','points > 80','B až od 81',{hint:'grade(80)'}),mut(GR_OK,'points >= 50','points >= 51','E až od 51',{hint:'grade(50)'}),mut(GR_OK,'points >= 50','points >= 49','E už od 49',{hint:'grade(49)'})])}),
 TST('s4',{lvl:2,title:'Test pro all_upper (řetězce)',task:'<code>all_upper(s)</code> vrací true, když řetězec obsahuje jen velká písmena A–Z (prázdný řetězec: true).',prelude:ISUP_OK,
  sol:'    printf("%d\\n", all_upper("IZP") == 1);\n    printf("%d\\n", all_upper("IzP") == 0);\n    printf("%d\\n", all_upper("") == 1);\n    printf("%d\\n", all_upper("AZ@") == 0);',
  hints:['Pokryj typické třídy vstupů: samá velká, malé písmeno uprostřed, prázdný řetězec a znak hned vedle rozsahu (\'@\' je před \'A\', \'[\' za \'Z\').'],
  tests:mutTests(ISUP_OK,[mut(ISUP_OK,"return true;\n}","return s[0] != '\\0';\n}",'prázdný řetězec vrací false',{hint:'all_upper("")'}),mut(ISUP_OK,"s[i] < 'A'","s[i] < '@'",'propustí @',{hint:'all_upper("A@")'}),mut(ISUP_OK,"for (int i = 0;","for (int i = 1;",'nekontroluje první znak',{hint:'all_upper("aBC")'}),mut(ISUP_OK,"s[i] > 'Z'","s[i] > 'z'",'propustí malá písmena')])}),
 TST('s5',{lvl:2,title:'Test pro average (double)',task:'<code>average(arr, n)</code> vrací průměr jako double, pro n ≤ 0 vrací 0.0. Čísla typu double porovnávej s tolerancí: <code>fabs(vysledek - ocekavane) &lt; 1e-9</code>.',prelude:AVG_OK,setup:'    int data[] = { 1, 2, 3, 4 };\n',
  sol:'    printf("%d\\n", fabs(average(data, 4) - 2.5) < 1e-9);\n    printf("%d\\n", fabs(average(data, 0) - 0.0) < 1e-9);',
  hints:['Průměr {1, 2, 3, 4} je 2,5: chybná verze s celočíselným dělením vrátí 2.','Nezapomeň na větev specifikace n ≤ 0.'],
  tests:mutTests(AVG_OK,[mut(AVG_OK,'(double)s / n','s / n','celočíselné dělení',{hint:'průměr s desetinnou částí, třeba {1, 2, 3, 4}'}),mut(AVG_OK,'i < n;','i < n - 1;','vynechá poslední'),mut(AVG_OK,'    if (n <= 0)\n        return 0.0;\n','    if (n <= 0)\n        return -1.0;\n','pro n ≤ 0 vrací −1',{hint:'average(data, 0)'})])}),
 TST('s6',{lvl:1,title:'Test pro index_of s assert',task:'<code>index_of(arr, n, x)</code> vrací index prvního výskytu x, nebo −1. Napiš kontroly pomocí <code>assert</code>.',prelude:IDX_OK,setup:'    int data[] = { 4, 7, 9, 7 };\n',
  sol:'    assert(index_of(data, 4, 7) == 1);\n    assert(index_of(data, 4, 4) == 0);\n    assert(index_of(data, 4, 5) == -1);',
  hints:['„První“ výskyt: data obsahují 7 dvakrát. Otestuj i prvek na indexu 0 a hodnotu, která v poli není.'],
  tests:mutTests(IDX_OK,[mut(IDX_OK,'for (int i = 0;','for (int i = 1;','přeskočí index 0',{hint:'index_of(data, 4, 4)'}),mut(IDX_OK,'return -1;','return 0;','nenalezeno vrací 0',{hint:'hodnota, která v poli není'}),mut(IDX_OK,'for (int i = 0; i < n; i++)\n        if (arr[i] == x)\n            return i;','for (int i = n - 1; i >= 0; i--)\n        if (arr[i] == x)\n            return i;','vrací poslední výskyt',{hint:'index_of(data, 4, 7) má být 1'})])}),
 TST('s7',{lvl:2,title:'Test pro is_leap',task:'<code>is_leap(y)</code> vrací 1 pro přestupný rok (dělitelný 4 a ne 100, nebo dělitelný 400). Pokryj všechny čtyři případy.',prelude:LEAP_OK,
  sol:'    printf("%d\\n", is_leap(2024) == 1);\n    printf("%d\\n", is_leap(2023) == 0);\n    printf("%d\\n", is_leap(1900) == 0);\n    printf("%d\\n", is_leap(2000) == 1);',
  hints:['Čtyři třídy: dělitelný 4 (2024), nedělitelný 4 (2023), dělitelný 100 ale ne 400 (1900), dělitelný 400 (2000).'],
  tests:mutTests(LEAP_OK,[mut(LEAP_OK,'(y % 4 == 0 && y % 100 != 0) || y % 400 == 0','y % 4 == 0','jen dělitelnost 4',{hint:'is_leap(1900)'}),mut(LEAP_OK,' || y % 400 == 0','','chybí 400',{hint:'is_leap(2000)'}),mut(LEAP_OK,'(y % 4 == 0 && y % 100 != 0) || y % 400 == 0','y % 400 == 0','jen dělitelnost 400',{hint:'is_leap(2024)'})])}),
 TST('s8',{lvl:2,title:'Test pro clamp',task:'<code>clamp(x, lo, hi)</code> vrací x omezené do intervalu ⟨lo, hi⟩: pod lo vrací lo, nad hi vrací hi.',prelude:CLAMP_OK,
  sol:'    printf("%d\\n", clamp(5, 0, 10) == 5);\n    printf("%d\\n", clamp(-3, 0, 10) == 0);\n    printf("%d\\n", clamp(15, 0, 10) == 10);\n    printf("%d\\n", clamp(10, 0, 10) == 10);',
  hints:['Tři třídy (pod, uvnitř, nad) a hranice.'],
  tests:mutTests(CLAMP_OK,[mut(CLAMP_OK,'if (x < lo) return lo;','if (x < lo) return x;','dolní mez nefunguje'),mut(CLAMP_OK,'if (x > hi) return hi;','if (x > hi) return lo;','nad hi vrací lo'),mut(CLAMP_OK,'if (x > hi) return hi;','if (x >= hi) return hi - 1;','hranice hi posunutá',{hint:'clamp(10, 0, 10)'})])}),
 {id:'s9',kind:'oprav',lvl:2,slot:7,title:'Oprav test, který nic neověří',task:'Tenhle „test“ nikdy neselže, i když je funkce max3 chybná. Uprav ho tak, aby kontroly vypisovaly 1/0 podle porovnání s očekávanou hodnotou (bez if) a odhalily chybu.',prelude:MAX_OK,forbid:{'if':'if','?':'ternární operátor'},
  code:'⟦0⟧',blanks:[{area:true,rows:8,init:'int main(void)\n{\n    printf("%d\\n", max3(1, 2, 9));\n    printf("%d\\n", max3(9, 1, 2));\n    printf("%d\\n", max3(1, 9, 2));\n    return 0;\n}',sol:'int main(void)\n{\n    printf("%d\\n", max3(1, 2, 9) == 9);\n    printf("%d\\n", max3(9, 1, 2) == 9);\n    printf("%d\\n", max3(1, 9, 2) == 9);\n    return 0;\n}'}],
  hints:['Test se skládá z přípravy, provedení a <b>ověření</b>. Výpis hodnoty není ověření: chybí porovnání s očekávaným výsledkem ze specifikace.'],
  tests:mutTests(MAX_OK,[mut(MAX_OK,'    if (c > m) m = c;\n','','ignoruje c'),mut(MAX_OK,'    if (b > m) m = b;\n','','ignoruje b')])},
 {id:'s10',kind:'oprav',lvl:3,slot:7,title:'Oprav test s chybným očekáváním',task:'Test pro <code>count_neg</code> selhává i pro správnou funkci, protože autor má špatně očekávané hodnoty. Oprav očekávání podle specifikace (počet záporných prvků v prvních n prvcích).',prelude:CNT_OK,forbid:{'if':'if','?':'ternární operátor'},
  code:'⟦0⟧',blanks:[{area:true,rows:8,init:'int main(void)\n{\n    int data[] = { -1, 0, 5, -3, -7 };\n    printf("%d\\n", count_neg(data, 5) == 4);\n    printf("%d\\n", count_neg(data, 3) == 2);\n    return 0;\n}',sol:'int main(void)\n{\n    int data[] = { -1, 0, 5, -3, -7 };\n    printf("%d\\n", count_neg(data, 5) == 3);\n    printf("%d\\n", count_neg(data, 3) == 1);\n    return 0;\n}'}],
  hints:['Spočítej záporné prvky ručně. Nula záporná není.'],
  tests:mutTests(CNT_OK,[mut(CNT_OK,'arr[i] < 0','arr[i] <= 0','počítá i nulu'),mut(CNT_OK,'i < n;','i < n - 1;','vynechá poslední')])},
];
