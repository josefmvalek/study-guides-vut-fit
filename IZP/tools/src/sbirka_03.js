/* ===== Sbírka úloh: kapitola 3 (pole) ===== */
// intro: 20 úloh na úlohu 2 (8 b): posuny, vkládání, mazání, rotace a slučování polí. Část je ve zkouškovém formátu „doplň meze a indexy“, část jsou celé funkce a opravy typických chyb (přepsání dat, čtení za koncem, unsigned).
/* a = vstupní pole, mk = pole s kapacitou; out = funkce, která z argumentů po volání vrátí [ok, popis] */
const A=(fn,args,label,check)=>R=>{const a=args.map(x=>Array.isArray(x)?x.slice():x);const r=R.call(fn,a);if(r.error)return [false,label+' → běhová chyba: '+esc(r.error)];return check(a,r.r,label);};
const expArr=(idx,exp,n)=>(a,ret,label)=>{const got=a[idx].slice(0,n===undefined?exp.length:n);const ok=eqArr(got,exp);return [ok,label+' → '+(ok?showArr(got):'dostal jsem '+showArr(got)+', čekal jsem '+showArr(exp))];};
const expRetArr=(idx,exp)=>(a,ret,label)=>{const got=a[idx].slice(0,Math.max(0,ret|0));const ok=ret===exp.length&&eqArr(got,exp);return [ok,label+' → '+(ok?`vrací ${ret}, pole ${showArr(got)}`:`vrací ${ret}, začátek pole ${showArr(a[idx].slice(0,Math.max(exp.length,ret|0)))}; čekal jsem ${exp.length} a ${showArr(exp)}`)];};
const pad=(a,n)=>a.concat(new Array(Math.max(0,n-a.length)).fill(0));
const rotL=(a,k)=>a.length?a.map((_,i)=>a[(i+k)%a.length]):[];
const rotR=(a,k)=>a.length?a.map((_,i)=>a[(i-k%a.length+a.length)%a.length]):[];

window.SBIRKA=[
 {id:'s1',kind:'dopln',lvl:1,slot:2,title:'removeArrayItem: smaž prvek na indexu',task:'Smaž z pole <code>arr</code> délky <code>len</code> prvek na indexu <code>idx</code> (platí idx &lt; len); prvky za ním posuň o jedno doleva.',
  code:String.raw`void removeArrayItem(int arr[], unsigned len, unsigned idx)
{
    for (unsigned i = ⟦0⟧; ⟦1⟧; i++)
        arr[⟦2⟧] = arr[⟦3⟧];
}`,blanks:[{sol:'idx',w:6},{sol:'i + 1 < len',w:12},{sol:'i',w:6},{sol:'i + 1',w:8}],
  hints:['Při mazání se posouvá doleva, takže se jde <b>zepředu</b> (od idx).','Poslední zápis je <code>arr[len-2] = arr[len-1]</code>, proto podmínka <code>i + 1 &lt; len</code> (u unsigned bezpečnější než <code>i &lt; len - 1</code>).'],
  tests:[[[1,2,3,4],1],[[1,2,3,4],0],[[1,2,3,4],3],[[9],0],[[5,6,7,8,9],2]].map(([a,i])=>A('removeArrayItem',[a,a.length,i],`smazat idx ${i} z ${showArr(a)}`,expArr(0,a.filter((_,k)=>k!==i))))},
 {id:'s2',kind:'dopln',lvl:2,slot:2,title:'insertArrayItem: varianta s arr[i + 1]',task:'Vlož <code>item</code> na index <code>idx</code> (kapacita len + 1, idx ≤ len). Tentokrát cyklus začíná na posledním prvku a zapisuje do <code>arr[i + 1]</code>. Pozor na idx = 0 a typ indexu.',
  code:String.raw`void insertArrayItem(int arr[], unsigned len, unsigned idx, int item)
{
    for (int i = ⟦0⟧; ⟦1⟧; i--)
        arr[i + 1] = arr[i];
    arr[idx] = item;
}`,blanks:[{sol:'(int)len - 1',w:14},{sol:'i >= (int)idx',w:14}],
  hints:['Posun doprava jde <b>od konce</b>, jinak by se data přepsala.','Porovnání <code>int</code> s <code>unsigned</code> převede int na unsigned: −1 &gt;= 0u je pravda! Přetypuj <code>(int)idx</code>.'],
  tests:[[[1,2,3,4],1,9],[[1,2,3,4],0,9],[[1,2,3,4],4,9],[[],0,5],[[7],0,1]].map(([a,i,x])=>A('insertArrayItem',[pad(a,a.length+1),a.length,i,x],`vložit ${x} do ${showArr(a)} na idx ${i}`,expArr(0,a.slice(0,i).concat([x],a.slice(i)))))},
 {id:'s3',kind:'napis',lvl:2,slot:2,title:'Smazání úseku, vrať novou délku',task:'Smaž z pole <code>count</code> prvků od indexu <code>idx</code> (platí idx + count ≤ len) a zbytek posuň doleva. Vrať novou délku pole.',
  code:String.raw`unsigned removeRange(int arr[], unsigned len, unsigned idx, unsigned count)
{
⟦0⟧
}`,blanks:[{area:true,rows:5,sol:`    for (unsigned i = idx; i + count < len; i++)
        arr[i] = arr[i + count];
    return len - count;`}],
  hints:['Prvek z indexu <code>i + count</code> se přesune na <code>i</code>.','Kopíruje se, dokud zdroj <code>i + count</code> leží v poli.'],
  tests:[[[1,2,3,4,5,6],1,2],[[1,2,3,4,5,6],0,3],[[1,2,3,4,5,6],4,2],[[1,2,3],0,3],[[1,2,3],1,0]].map(([a,i,c])=>A('removeRange',[a,a.length,i,c],`smazat ${c} od idx ${i} z ${showArr(a)}`,expRetArr(0,a.slice(0,i).concat(a.slice(i+c)))))},
 {id:'s4',kind:'napis',lvl:1,slot:2,title:'Rotace doleva o 1',task:'Posuň všechny prvky o jedno místo doleva; první prvek přejde na konec. {1, 2, 3, 4} → {2, 3, 4, 1}.',
  code:String.raw`void rotateLeft(int arr[], unsigned len)
{
⟦0⟧
}`,blanks:[{area:true,rows:7,sol:`    if (len == 0)
        return;
    int first = arr[0];
    for (unsigned i = 0; i + 1 < len; i++)
        arr[i] = arr[i + 1];
    arr[len - 1] = first;`}],
  hints:['První prvek by se přepsal, ulož si ho do pomocné proměnné.','Prázdné pole: <code>arr[len - 1]</code> by s len = 0 sáhlo mimo pole.'],
  tests:[[1,2,3,4],[7],[],[5,6]].map(a=>A('rotateLeft',[a,a.length],`rotace ${showArr(a)}`,expArr(0,rotL(a,1))))},
 {id:'s5',kind:'napis',lvl:2,slot:2,title:'Rotace doprava o k',task:'Posuň prvky o <code>k</code> míst doprava (k může být větší než len); co vypadne vpravo, přijde zleva. {1, 2, 3, 4, 5}, k = 2 → {4, 5, 1, 2, 3}. Můžeš použít pomocné pole <code>tmp</code> o délce len.',
  code:String.raw`void rotateRight(int arr[], unsigned len, unsigned k)
{
    int tmp[len + 1];
⟦0⟧
}`,blanks:[{area:true,rows:6,sol:`    for (unsigned i = 0; i < len; i++)
        tmp[(i + k) % len] = arr[i];
    for (unsigned i = 0; i < len; i++)
        arr[i] = tmp[i];`}],
  hints:['Prvek z indexu i patří na index <code>(i + k) % len</code>.','Zapisuj do <code>tmp</code>, ne přímo do arr (přepsal bys si zdroj), a pak tmp zkopíruj zpět.'],
  tests:[[[1,2,3,4,5],2],[[1,2,3,4,5],0],[[1,2,3,4,5],5],[[1,2,3],7],[[9],3]].map(([a,k])=>A('rotateRight',[a,a.length,k],`${showArr(a)}, k = ${k}`,expArr(0,rotR(a,k))))},
 {id:'s6',kind:'dopln',lvl:2,slot:2,title:'Otoč úsek pole',task:'Otoč pořadí prvků v úseku od indexu <code>from</code> do <code>to</code> včetně (from ≤ to &lt; len). {1, 2, 3, 4, 5, 6}, from 1, to 4 → {1, 5, 4, 3, 2, 6}.',
  code:String.raw`void swap(int *a, int *b)
{
    int t = *a;
    *a = *b;
    *b = t;
}

void reverseRange(int arr[], int from, int to)
{
    for (int i = from, j = to; ⟦0⟧; i++, j--)
        swap(⟦1⟧);
}`,blanks:[{sol:'i < j',w:8},{sol:'&arr[i], &arr[j]',w:18}],
  hints:['Dva indexy jdou proti sobě a prohazují, dokud se nepotkají.','swap chce adresy: <code>&amp;arr[i]</code>.'],
  tests:[[[1,2,3,4,5,6],1,4],[[1,2,3,4,5,6],0,5],[[1,2,3],1,1],[[1,2,3,4],2,3]].map(([a,f,t])=>A('reverseRange',[a,f,t],`${showArr(a)}, ${f} až ${t}`,expArr(0,a.slice(0,f).concat(a.slice(f,t+1).reverse(),a.slice(t+1)))))},
 {id:'s7',kind:'dopln',lvl:1,slot:2,title:'Připoj pole na konec',task:'Zkopíruj <code>len2</code> prvků z <code>arr2</code> na konec <code>arr1</code> (má kapacitu len1 + len2).',
  code:String.raw`void appendArray(int arr1[], unsigned len1, int arr2[], unsigned len2)
{
    for (unsigned i = 0; ⟦0⟧; i++)
        arr1[⟦1⟧] = arr2[⟦2⟧];
}`,blanks:[{sol:'i < len2',w:9},{sol:'len1 + i',w:9},{sol:'i',w:5}],
  tests:[[[1,2],[3,4,5]],[[],[1,2]],[[1,2],[]],[[9],[8]]].map(([a,b])=>A('appendArray',[pad(a,a.length+b.length),a.length,b,b.length],`${showArr(a)} + ${showArr(b)}`,expArr(0,a.concat(b))))},
 {id:'s8',kind:'dopln',lvl:2,slot:2,title:'Vlož pole na začátek',task:'Vlož <code>len2</code> prvků z <code>arr2</code> na <b>začátek</b> <code>arr1</code> (kapacita len1 + len2). Nejdřív uvolni místo posunem.',
  code:String.raw`void prependArray(int arr1[], int len1, int arr2[], int len2)
{
    for (int i = ⟦0⟧; i >= 0; i--)
        arr1[⟦1⟧] = arr1[i];
    for (int i = 0; i < len2; i++)
        arr1[⟦2⟧] = arr2[i];
}`,blanks:[{sol:'len1 - 1',w:9},{sol:'i + len2',w:9},{sol:'i',w:5}],
  hints:['Každý prvek arr1 se posune o len2 doprava. Jde se od konce.'],
  tests:[[[1,2,3],[8,9]],[[1],[7,8,9]],[[],[1,2]],[[4,5],[]]].map(([a,b])=>A('prependArray',[pad(a,a.length+b.length),a.length,b,b.length],`${showArr(b)} před ${showArr(a)}`,expArr(0,b.concat(a))))},
 {id:'s9',kind:'napis',lvl:1,slot:2,title:'Počet výskytů hodnoty',task:'Vrať, kolikrát se v poli vyskytuje hodnota <code>x</code>.',
  code:String.raw`unsigned countValue(const int arr[], unsigned len, int x)
{
⟦0⟧
}`,blanks:[{area:true,rows:5,sol:`    unsigned n = 0;
    for (unsigned i = 0; i < len; i++)
        if (arr[i] == x)
            n++;
    return n;`}],
  tests:[[[1,2,1,3,1],1,3],[[1,2,3],9,0],[[],1,0],[[4,4],4,2]].map(([a,x,e])=>T.ret('countValue',[a,a.length,x],e,`${showArr(a)}, x = ${x}`))},
 {id:'s10',kind:'napis',lvl:1,slot:2,title:'Index největšího prvku',task:'Vrať index největšího prvku (při shodě první). Pole má aspoň jeden prvek.',
  code:String.raw`unsigned indexOfMax(const int arr[], unsigned len)
{
⟦0⟧
}`,blanks:[{area:true,rows:6,sol:`    unsigned best = 0;
    for (unsigned i = 1; i < len; i++)
        if (arr[i] > arr[best])
            best = i;
    return best;`}],
  hints:['Pamatuj si index, ne hodnotu. Při shodě první = ostrá nerovnost.'],
  tests:[[[3,9,2],1],[[9,1,9],0],[[-5],0],[[-3,-1,-2],1],[[1,2,3,4],3]].map(([a,e])=>T.ret('indexOfMax',[a,a.length],e,showArr(a)))},
 {id:'s11',kind:'napis',lvl:2,slot:2,title:'Je pole palindrom?',task:'Vrať true, když se pole čte stejně zepředu i zezadu ({1, 2, 1}). Prázdné pole je palindrom.',
  code:String.raw`bool isPalindrome(const int arr[], unsigned len)
{
⟦0⟧
}`,blanks:[{area:true,rows:5,sol:`    for (unsigned i = 0; i < len / 2; i++)
        if (arr[i] != arr[len - 1 - i])
            return false;
    return true;`}],
  hints:['Stačí projít polovinu: porovnej <code>arr[i]</code> s <code>arr[len - 1 - i]</code>.'],
  tests:[[[1,2,1],true],[[1,2,2,1],true],[[1,2,3],false],[[],true],[[5],true],[[1,2,3,1],false]].map(([a,e])=>T.ret('isPalindrome',[a,a.length],e?1:0,showArr(a),BOOLS))},
 {id:'s12',kind:'napis',lvl:3,slot:2,title:'Odstraň duplicity ze seřazeného pole',task:'Pole je seřazené vzestupně. Přesuň každou hodnotu jen jednou na začátek pole (ve stejném pořadí) a vrať počet různých hodnot. {1, 1, 2, 3, 3, 3} → {1, 2, 3}, vrací 3.',
  code:String.raw`unsigned uniqueSorted(int arr[], unsigned len)
{
⟦0⟧
}`,blanks:[{area:true,rows:9,sol:`    if (len == 0)
        return 0;
    unsigned k = 1;
    for (unsigned i = 1; i < len; i++) {
        if (arr[i] != arr[k - 1]) {
            arr[k] = arr[i];
            k++;
        }
    }
    return k;`}],
  hints:['Dva indexy: <code>i</code> čte všechny prvky, <code>k</code> ukazuje, kam se zapíše další nová hodnota.','Nová hodnota = liší se od posledního zapsaného <code>arr[k - 1]</code>.','Prázdné pole vrací 0.'],
  tests:[[1,1,2,3,3,3],[1,2,3],[5,5,5],[],[7],[-2,-2,0,0,1]].map(a=>A('uniqueSorted',[a,a.length],showArr(a),expRetArr(0,[...new Set(a)])))},
 {id:'s13',kind:'napis',lvl:3,slot:2,title:'Slij dvě seřazená pole',task:'Pole <code>a</code> (na) a <code>b</code> (nb) jsou seřazená vzestupně. Zapiš do <code>out</code> všechny jejich prvky seřazeně (out má kapacitu na + nb).',
  code:String.raw`void merge(const int a[], unsigned na, const int b[], unsigned nb, int out[])
{
⟦0⟧
}`,blanks:[{area:true,rows:12,sol:`    unsigned i = 0, j = 0, k = 0;
    while (i < na && j < nb) {
        if (a[i] <= b[j])
            out[k++] = a[i++];
        else
            out[k++] = b[j++];
    }
    while (i < na)
        out[k++] = a[i++];
    while (j < nb)
        out[k++] = b[j++];`}],
  hints:['Tři indexy: i do a, j do b, k do out. Vždy přesuň menší z <code>a[i]</code> a <code>b[j]</code>.','Až jedno pole dojde, zbytek druhého zkopíruj (dva další cykly).'],
  tests:[[[1,4,6],[2,3,7,8]],[[],[1,2]],[[1,2],[]],[[1,1],[1]],[[5],[1,2,3]]].map(([a,b])=>A('merge',[a,a.length,b,b.length,new Array(a.length+b.length).fill(0)],`${showArr(a)} a ${showArr(b)}`,expArr(4,a.concat(b).sort((x,y)=>x-y))))},
 {id:'s14',kind:'dopln',lvl:2,slot:2,title:'Prohoď první a druhou polovinu',task:'Pole má sudou délku. Prohoď první polovinu s druhou pomocí <code>swap</code>: {1, 2, 3, 4, 5, 6} → {4, 5, 6, 1, 2, 3}.',
  code:String.raw`void swap(int *first, int *second)
{
    int tmp = *first;
    *first = *second;
    *second = tmp;
}

void swapHalves(int arr[], unsigned len)
{
    for (unsigned i = 0; ⟦0⟧; i++)
        swap(⟦1⟧);
}`,blanks:[{sol:'i < len / 2',w:12},{sol:'&arr[i], &arr[i + len / 2]',w:26}],
  tests:[[1,2,3,4,5,6],[1,2],[],[7,8,9,10]].map(a=>A('swapHalves',[a,a.length],showArr(a),expArr(0,a.slice(a.length/2).concat(a.slice(0,a.length/2)))))},
 {id:'s15',kind:'dopln',lvl:2,slot:2,title:'Přesuň prvek na začátek',task:'Prvek z indexu <code>idx</code> přesuň na index 0; prvky před ním se posunou o jedno doprava. {1, 2, 3, 4}, idx 2 → {3, 1, 2, 4}.',
  code:String.raw`void moveToFront(int arr[], int idx)
{
    int x = ⟦0⟧;
    for (int i = ⟦1⟧; i > 0; i--)
        arr[i] = ⟦2⟧;
    arr[0] = x;
}`,blanks:[{sol:'arr[idx]',w:9},{sol:'idx',w:5},{sol:'arr[i - 1]',w:11}],
  tests:[[[1,2,3,4],2],[[1,2,3,4],0],[[1,2,3,4],3],[[5,6],1]].map(([a,i])=>A('moveToFront',[a,i],`${showArr(a)}, idx ${i}`,expArr(0,[a[i]].concat(a.slice(0,i),a.slice(i+1)))))},
 {id:'s16',kind:'napis',lvl:3,slot:2,title:'Sudá čísla dopředu (stabilně)',task:'Přeuspořádej pole tak, aby byla všechna sudá čísla před lichými a obě skupiny si zachovaly původní pořadí. Můžeš použít pomocné pole <code>tmp</code>. {3, 2, 5, 4, 6, 1} → {2, 4, 6, 3, 5, 1}.',
  code:String.raw`void evensFirst(int arr[], unsigned len)
{
    int tmp[len + 1];
⟦0⟧
}`,blanks:[{area:true,rows:10,sol:`    unsigned k = 0;
    for (unsigned i = 0; i < len; i++)
        if (arr[i] % 2 == 0)
            tmp[k++] = arr[i];
    for (unsigned i = 0; i < len; i++)
        if (arr[i] % 2 != 0)
            tmp[k++] = arr[i];
    for (unsigned i = 0; i < len; i++)
        arr[i] = tmp[i];`}],
  hints:['Dva průchody: nejdřív zkopíruj do tmp sudá, pak lichá. Nakonec tmp zpět do arr.','Záporné liché číslo má <code>% 2 == -1</code>, proto testuj <code>!= 0</code>, ne <code>== 1</code>.'],
  tests:[[3,2,5,4,6,1],[1,3],[2,4],[],[-3,-2,7,0]].map(a=>A('evensFirst',[a,a.length],showArr(a),expArr(0,a.filter(x=>x%2===0).concat(a.filter(x=>x%2!==0)))))},
 {id:'s17',kind:'oprav',lvl:2,slot:2,title:'Oprav vkládání (přepsaná data)',task:'Funkce má vložit item na index idx (kapacita len + 1). Místo toho pole „zaplní“ jednou hodnotou. Oprav cyklus.',
  code:'⟦0⟧',blanks:[{area:true,rows:8,init:`void insertArrayItem(int arr[], int len, int idx, int item)
{
    for (int i = idx; i < len; i++)
        arr[i + 1] = arr[i];
    arr[idx] = item;
}`,sol:`void insertArrayItem(int arr[], int len, int idx, int item)
{
    for (int i = len - 1; i >= idx; i--)
        arr[i + 1] = arr[i];
    arr[idx] = item;
}`}],
  hints:['Odkrokuj si {1, 2, 3}, idx 0: co je v arr[1] po prvním průchodu a co se pak zkopíruje do arr[2]?','Posun doprava musí jít od konce.'],
  tests:[[[1,2,3,4],1,9],[[1,2,3,4],0,9],[[1,2,3,4],4,9],[[7],0,1]].map(([a,i,x])=>A('insertArrayItem',[pad(a,a.length+1),a.length,i,x],`vložit ${x} do ${showArr(a)} na idx ${i}`,expArr(0,a.slice(0,i).concat([x],a.slice(i)))))},
 {id:'s18',kind:'oprav',lvl:2,slot:2,title:'Oprav mazání (čtení za koncem)',task:'Funkce maže prvek na indexu idx a vrací novou délku. Nástroj valgrind (a tady interpret) hlásí čtení mimo pole. Oprav podmínku.',
  code:'⟦0⟧',blanks:[{area:true,rows:7,init:`int removeAt(int arr[], int len, int idx)
{
    for (int i = idx; i < len; i++)
        arr[i] = arr[i + 1];
    return len - 1;
}`,sol:`int removeAt(int arr[], int len, int idx)
{
    for (int i = idx; i < len - 1; i++)
        arr[i] = arr[i + 1];
    return len - 1;
}`}],
  hints:['Při i = len − 1 se čte <code>arr[len]</code>, který už do pole nepatří.'],
  tests:[[[1,2,3,4],1],[[1,2,3,4],3],[[5],0]].map(([a,i])=>A('removeAt',[a,a.length,i],`smazat idx ${i} z ${showArr(a)}`,expRetArr(0,a.filter((_,k)=>k!==i))))},
 {id:'s19',kind:'oprav',lvl:3,slot:2,title:'Oprav vkládání s unsigned indexem',task:'Pro idx = 0 se funkce zacyklí, nebo sáhne daleko mimo pole. Najdi proč a oprav to tak, aby typy parametrů zůstaly <code>unsigned</code>.',
  code:'⟦0⟧',blanks:[{area:true,rows:8,init:`void insertArrayItem(int arr[], unsigned len, unsigned idx, int item)
{
    for (unsigned i = len - 1; i >= idx; i--)
        arr[i + 1] = arr[i];
    arr[idx] = item;
}`,sol:`void insertArrayItem(int arr[], unsigned len, unsigned idx, int item)
{
    for (unsigned i = len; i > idx; i--)
        arr[i] = arr[i - 1];
    arr[idx] = item;
}`}],
  hints:['Pro idx = 0 musí podmínka <code>i &gt;= 0</code> někdy přestat platit. Může být unsigned číslo záporné?','Po i = 0 udělá <code>i--</code> číslo 4294967295.','Posuň indexy o 1: <code>i = len; i &gt; idx; i--</code> a <code>arr[i] = arr[i - 1]</code>. Pak se i nikdy nedostane pod idx.'],
  tests:[[[1,2,3,4],0,9],[[1,2,3,4],2,9],[[1,2,3,4],4,9],[[],0,5]].map(([a,i,x])=>A('insertArrayItem',[pad(a,a.length+1),a.length,i,x],`vložit ${x} do ${showArr(a)} na idx ${i}`,expArr(0,a.slice(0,i).concat([x],a.slice(i)))))},
 {id:'s20',kind:'oprav',lvl:1,slot:2,title:'Oprav otočení pole',task:'Funkce má otočit pole, ale vrací ho beze změny. Oprav ji.',
  code:'⟦0⟧',blanks:[{area:true,rows:9,init:`void reverse(int arr[], int len)
{
    for (int i = 0; i < len; i++) {
        int t = arr[i];
        arr[i] = arr[len - 1 - i];
        arr[len - 1 - i] = t;
    }
}`,sol:`void reverse(int arr[], int len)
{
    for (int i = 0; i < len / 2; i++) {
        int t = arr[i];
        arr[i] = arr[len - 1 - i];
        arr[len - 1 - i] = t;
    }
}`}],
  hints:['Kolikrát se prohodí dvojice arr[0] a arr[len − 1]?'],
  tests:[[1,2,3,4],[1,2,3],[7],[]].map(a=>A('reverse',[a,a.length],showArr(a),expArr(0,a.slice().reverse())))},
];
