/* ===== Sbírka úloh: kapitola 7 (vázaný seznam) ===== */
// intro: 24 úloh na úlohu 5 (10 b): hledání, ověřování, vkládání, mazání i opravy chyb. Stav řešení se ukládá; „K opakování“ ukáže úlohy, které je čas zopakovat. Nevíš si rady? Vezmi nápovědu, ne hned řešení.
const S7_INT=String.raw`typedef struct item titem;
struct item {
    int value;
    titem *next;      // poslední položka má next == NULL
};
typedef struct {
    titem *head;
} tlist;
`;
const S7_AB=String.raw`typedef struct {
    int a;
    int b;
} tdata;
typedef struct item titem;
struct item {
    tdata data;
    titem *next;      // poslední položka má next == NULL
};
typedef struct {
    titem *head;
} tlist;
`;
/* projde seznam v JS (s ochranou proti cyklu) */
function walk(head,max=60){const out=[];let n=head,k=0;while(n&&k++<max){out.push(n);n=n.next;}return {nodes:out,cyc:!!n};}
const mkInt=vals=>{const nodes=vals.map(v=>({value:v,next:null}));nodes.forEach((n,i)=>n.next=nodes[i+1]||null);return {list:{head:nodes[0]||null},nodes};};
const showL=a=>a.length?a.join(' → ')+' → NULL':'prázdný';
/* test úpravy int seznamu: spustí fn(list, ...extra), porovná výsledné hodnoty, návratovou hodnotu a uvolněné položky */
const intMut=(fn,vals,extra,expVals,label,o={})=>R=>{const {list,nodes}=mkInt(vals);const r=R.call(fn,[list,...extra]);
  if(r.error)return [false,label+' → běhová chyba: '+esc(r.error)];
  const w=walk(list.head);if(w.cyc)return [false,label+' → seznam se zacyklil (next ukazuje zpátky)'];
  const got=w.nodes.map(n=>n.value);let ok=eqArr(got,expVals);let msg=label+' → '+(ok?showL(got):'seznam '+showL(got)+', správně '+showL(expVals));
  if(o.ret!==undefined){const v=MiniC.truthy(r.r);if(v!==o.ret){ok=false;msg+=`; vrátila ${v?'true':'false'}, správně ${o.ret?'true':'false'}`;}}
  if(o.freed!==undefined){const fr=nodes.filter(x=>r.M.freed.has(x)).length;if(fr!==o.freed){ok=false;msg+=`; uvolněno ${fr} položek, správně ${o.freed}`;}}
  return [ok,msg];};
const nameList=arr=>mkList(arr.map(([name,year])=>({name,year})));
const NY=arr=>arr.map(([name,year])=>({name,year}));
const lblNY=arr=>arr.length?arr.map(([n,y])=>n+' '+y).join(', '):'prázdný seznam';
const lblPay=arr=>arr.length?'pay {'+arr.join(', ')+'}':'prázdný seznam';

window.SBIRKA=[
 {id:'s1',kind:'napis',lvl:1,slot:5,title:'První položka se záporným pay',task:'Vrať ukazatel na první položku, jejíž <code>pay</code> je záporné. Pokud taková není (nebo je seznam prázdný), vrať NULL.',
  types:['tdata','titem','tlist'],code:STR_PAY+String.raw`
titem *firstNegative(tlist *list)
{
⟦0⟧
}`,blanks:[{area:true,rows:6,sol:`    for (titem *it = list->head; it != NULL; it = it->next) {
        if (it->data->pay < 0)
            return it;
    }
    return NULL;`}],
  hints:['Struktura „první, která splňuje“: <code>return it;</code> uvnitř cyklu, <code>return NULL;</code> až za cyklem.','Položka má <code>tdata *data</code> (ukazatel), takže <code>it-&gt;data-&gt;pay</code>.'],
  tests:[[[3,-1,-5],1],[[4,5],-1],[[],-1],[[-2],0],[[1,2,0,-7],3]].map(([v,e])=>retNode('firstNegative',PAY(v),e,lblPay(v)))},
 {id:'s2',kind:'napis',lvl:1,slot:5,title:'Součet všech pay',task:'Vrať součet hodnot <code>pay</code> všech položek. Pro prázdný seznam vrať 0.',
  types:['tdata','titem','tlist'],code:STR_PAY+String.raw`
int sumPay(tlist *list)
{
⟦0⟧
}`,blanks:[{area:true,rows:5,sol:`    int sum = 0;
    for (titem *it = list->head; it != NULL; it = it->next)
        sum += it->data->pay;
    return sum;`}],
  hints:['Akumulátor <code>sum</code> inicializuj na 0 <b>před</b> cyklem.'],
  tests:[[[3,9,4],16],[[],0],[[-5],-5],[[1,-1,2,-2,10],10]].map(([v,e])=>R=>{const {list}=mkList(PAY(v));const r=R.call('sumPay',[list]);if(r.error)return [false,lblPay(v)+' → běhová chyba: '+esc(r.error)];return [r.r===e,lblPay(v)+' → '+r.r+(r.r===e?'':', správně '+e)];})},
 {id:'s3',kind:'napis',lvl:2,slot:5,title:'Průměrný plat (double)',task:'Vrať průměr hodnot <code>pay</code> jako <code>double</code>. Pro prázdný seznam vrať 0.0. Pozor na celočíselné dělení.',
  types:['tdata','titem','tlist'],code:STR_PAY+String.raw`
double avgPay(tlist *list)
{
⟦0⟧
}`,blanks:[{area:true,rows:9,sol:`    int sum = 0, n = 0;
    for (titem *it = list->head; it != NULL; it = it->next) {
        sum += it->data->pay;
        n++;
    }
    if (n == 0)
        return 0.0;
    return (double)sum / n;`}],
  hints:['Potřebuješ dva akumulátory: součet a počet.','<code>sum / n</code> s dvěma inty dělí celočíselně (7 / 2 = 3). Přetypuj: <code>(double)sum / n</code>.','Prázdný seznam: n == 0, dělení nulou nesmí nastat.'],
  tests:[[[3,4],3.5],[[],0],[[5],5],[[1,2,2],5/3],[[-3,4],0.5]].map(([v,e])=>T.ret('avgPay',[mkList(PAY(v)).list],x=>Math.abs(x-e)<1e-9,lblPay(v)+' (čekám '+(Math.round(e*1000)/1000)+')'))},
 {id:'s4',kind:'napis',lvl:1,slot:5,title:'Počet položek s rokem v intervalu',task:'Vrať počet položek, jejichž <code>year</code> leží v uzavřeném intervalu ⟨<code>from</code>, <code>to</code>⟩.',
  types:['tdata','titem','tlist'],code:STR_NAME+String.raw`
unsigned countInRange(tlist *list, int from, int to)
{
⟦0⟧
}`,blanks:[{area:true,rows:6,sol:`    unsigned n = 0;
    for (titem *it = list->head; it != NULL; it = it->next) {
        if (it->data.year >= from && it->data.year <= to)
            n++;
    }
    return n;`}],
  hints:['Data jsou přímo v položce (<code>tdata data</code>), takže tečka: <code>it-&gt;data.year</code>.','Uzavřený interval = obě meze včetně: <code>&gt;=</code> a <code>&lt;=</code>.'],
  tests:[[[['A',1990],['B',2000],['C',2010]],1995,2010,2],[[],1,9,0],[[['A',2000]],2000,2000,1],[[['A',1999],['B',2001]],2000,2000,0],[[['A',1800],['B',1900],['C',2026]],1800,2026,3]].map(([v,f,t,e])=>T.ret('countInRange',[nameList(v).list,f,t],e,lblNY(v)+`, ⟨${f}, ${t}⟩`))},
 {id:'s5',kind:'napis',lvl:2,slot:5,title:'Najdi položku podle jména',task:'Vrať ukazatel na první položku, jejíž jméno je rovno řetězci <code>name</code>. Jinak NULL. Použij <code>strcmp</code>.',
  types:['tdata','titem','tlist'],code:STR_NAME+String.raw`
titem *findByName(tlist *list, const char *name)
{
⟦0⟧
}`,blanks:[{area:true,rows:6,sol:`    for (titem *it = list->head; it != NULL; it = it->next) {
        if (strcmp(it->data.name, name) == 0)
            return it;
    }
    return NULL;`}],
  forbid:{'name ==':'porovnání řetězců přes == (porovnává adresy)','== name':'porovnání řetězců přes =='},
  hints:['Řetězce v C nejde porovnat <code>==</code>, to porovná adresy. <code>strcmp</code> vrací 0, když jsou stejné.'],
  tests:[[[['Ema',1],['Ota',2],['Eva',3]],'Ota',1],[[['Ema',1],['Ota',2]],'Ivo',-1],[[],'Ema',-1],[[['Ema',1],['Ema',2]],'Ema',0],[[['Emil',1],['Ema',2]],'Ema',1]].map(([v,n,e])=>retNode('findByName',NY(v),e,lblNY(v).replace(/ \d+/g,'')+` hledám „${n}“`,[n]))},
 {id:'s6',kind:'napis',lvl:2,slot:5,title:'Nejmenší pay, při shodě první',task:'Vrať ukazatel na položku s nejmenším <code>pay</code>. Mají-li dvě položky stejnou hodnotu, vrať tu, která je <b>dřív</b>. Pro prázdný seznam vrať NULL.',
  types:['tdata','titem','tlist'],code:STR_PAY+String.raw`
titem *findMin(tlist *list)
{
⟦0⟧
}`,blanks:[{area:true,rows:9,sol:`    if (list->head == NULL)
        return NULL;
    titem *min = list->head;
    for (titem *it = list->head->next; it != NULL; it = it->next) {
        if (it->data->pay < min->data->pay)
            min = it;
    }
    return min;`}],
  hints:['Kandidát = první položka; prázdný seznam ošetři dřív, než přečteš <code>head-&gt;data</code>.','„Při shodě první“ = ostrá nerovnost <code>&lt;</code>: pozdější stejná hodnota kandidáta nepřepíše.'],
  tests:[[[3,1,4],1],[[2,7,2],0],[[],-1],[[9],0],[[5,5,1,1],2],[[-1,-8,-8],1]].map(([v,e])=>retNode('findMin',PAY(v),e,lblPay(v)))},
 {id:'s7',kind:'napis',lvl:2,slot:5,title:'Nejstarší osoba, při shodě poslední',task:'Vrať ukazatel na položku s nejmenším rokem <code>year</code> (nejstarší). Při shodě vrať tu, která je <b>nejdál</b> v pořadí. Prázdný seznam: NULL.',
  types:['tdata','titem','tlist'],code:STR_NAME+String.raw`
titem *findOldest(tlist *list)
{
⟦0⟧
}`,blanks:[{area:true,rows:9,sol:`    if (list->head == NULL)
        return NULL;
    titem *best = list->head;
    for (titem *it = list->head; it != NULL; it = it->next) {
        if (it->data.year <= best->data.year)
            best = it;
    }
    return best;`}],
  hints:['Minimum s „poslední ze shodných“ = <code>&lt;=</code>.'],
  tests:[[[['A',1990],['B',1980],['C',1985]],1],[[['A',1980],['B',1990],['C',1980]],2],[[],-1],[[['A',2000]],0],[[['A',1950],['B',1950]],1]].map(([v,e])=>retNode('findOldest',NY(v),e,lblNY(v)))},
 {id:'s8',kind:'napis',lvl:2,slot:5,title:'Je seznam seřazený podle roku sestupně?',task:'Vrať true, když roky <b>nerostou</b> (každý další rok je menší nebo roven předchozímu). Prázdný a jednoprvkový seznam je seřazený.',
  types:['tdata','titem','tlist'],code:STR_NAME+String.raw`
bool isSortedByYearDesc(tlist *list)
{
⟦0⟧
}`,blanks:[{area:true,rows:7,sol:`    for (titem *it = list->head; it != NULL && it->next != NULL; it = it->next) {
        if (it->data.year < it->next->data.year)
            return false;
    }
    return true;`}],
  hints:['Porovnáváš sousedy: cyklus musí zaručit, že existuje i <code>it-&gt;next</code>.','Hledej <b>protipříklad</b>: první dvojici, kde další rok je větší, a vrať false.'],
  tests:[[[['A',2000],['B',1990],['C',1990]],true],[[['A',1990],['B',2000]],false],[[],true],[[['A',1]],true],[[['A',5],['B',4],['C',3],['D',9]],false]].map(([v,e])=>retBool('isSortedByYearDesc',NY(v),e,lblNY(v)))},
 {id:'s9',kind:'napis',lvl:1,slot:5,title:'Poslední položka seznamu',task:'Seznam nemá ukazatel <code>tail</code>. Vrať ukazatel na poslední položku, pro prázdný seznam NULL.',
  types:['titem','tlist'],code:S7_INT+String.raw`
titem *lastItem(tlist *list)
{
⟦0⟧
}`,blanks:[{area:true,rows:7,sol:`    if (list->head == NULL)
        return NULL;
    titem *it = list->head;
    while (it->next != NULL)
        it = it->next;
    return it;`}],
  hints:['Tady se <code>it-&gt;next != NULL</code> hodí: chceš se zastavit <b>na</b> poslední položce, ne za ní.'],
  tests:[[[1,2,3],2],[[7],0],[[],-1],[[4,4],1]].map(([v,e])=>R=>{const {list,nodes}=mkInt(v);const r=R.call('lastItem',[list]);if(r.error)return [false,showL(v)+' → běhová chyba: '+esc(r.error)];const exp=e<0?null:nodes[e];return [r.r===exp,showL(v)+' → '+(r.r===null?'NULL':'položka č. '+(nodes.indexOf(r.r)+1))+(r.r===exp?'':', správně '+(exp?'položka č. '+(e+1):'NULL'))];})},
 {id:'s10',kind:'napis',lvl:2,slot:5,title:'n-tá položka (od 0)',task:'Vrať ukazatel na položku s indexem <code>n</code> (první má index 0). Pokud je seznam kratší, vrať NULL.',
  types:['titem','tlist'],code:S7_INT+String.raw`
titem *getNth(tlist *list, unsigned n)
{
⟦0⟧
}`,blanks:[{area:true,rows:6,sol:`    titem *it = list->head;
    for (unsigned i = 0; i < n && it != NULL; i++)
        it = it->next;
    return it;`}],
  hints:['Posuň se n-krát po <code>next</code>, ale skonči dřív, když narazíš na NULL.'],
  tests:[[[5,6,7],0,0],[[5,6,7],2,2],[[5,6,7],3,-1],[[],0,-1],[[5,6,7],100,-1]].map(([v,n,e])=>R=>{const {list,nodes}=mkInt(v);const r=R.call('getNth',[list,n]);const L=showL(v)+', n = '+n;if(r.error)return [false,L+' → běhová chyba: '+esc(r.error)];const exp=e<0?null:nodes[e];return [r.r===exp,L+' → '+(r.r===null?'NULL':'index '+nodes.indexOf(r.r))+(r.r===exp?'':', správně '+(exp?'index '+e:'NULL'))];})},
 {id:'s11',kind:'napis',lvl:1,slot:5,title:'Počet jmen začínajících velkým písmenem',task:'Vrať počet položek, jejichž jméno začíná velkým písmenem anglické abecedy (A až Z).',
  types:['tdata','titem','tlist'],code:STR_NAME+String.raw`
unsigned countCapital(tlist *list)
{
⟦0⟧
}`,blanks:[{area:true,rows:7,sol:`    unsigned n = 0;
    for (titem *it = list->head; it != NULL; it = it->next) {
        char c = it->data.name[0];
        if (c >= 'A' && c <= 'Z')
            n++;
    }
    return n;`}],
  hints:['První znak je <code>it-&gt;data.name[0]</code>. Prázdné jméno má na indexu 0 znak <code>\'\\0\'</code>, ten podmínku nesplní.'],
  tests:[[[['Ada',1],['bob',1],['Cyril',1]],2],[[],0],[[['',1],['Zoe',1]],1],[[['élie',1],['1A',1],['aB',1]],0]].map(([v,e])=>T.ret('countCapital',[nameList(v).list],e,v.length?v.map(x=>'„'+x[0]+'“').join(', '):'prázdný seznam'))},
 {id:'s12',kind:'napis',lvl:1,slot:5,title:'Jsou všechny páry kladné?',task:'Vrať true, když mají <b>všechny</b> položky obě složky <code>a</code> i <code>b</code> kladné (větší než 0). Prázdný seznam: true.',
  types:['tdata','titem','tlist'],code:S7_AB+String.raw`
bool allPositive(tlist *list)
{
⟦0⟧
}`,blanks:[{area:true,rows:6,sol:`    for (titem *it = list->head; it != NULL; it = it->next) {
        if (it->data.a <= 0 || it->data.b <= 0)
            return false;
    }
    return true;`}],
  hints:['„Všechny“ = hledej protipříklad: jakmile jedna položka nevyhoví, <code>return false</code>. Až po cyklu <code>return true</code>.'],
  tests:[[[[1,2],[3,4]],true],[[[1,2],[0,4]],false],[[],true],[[[5,-1]],false],[[[2,2],[3,3],[1,-9]],false]].map(([v,e])=>retBool('allPositive',AB(v),e,v.length?v.map(([a,b])=>`(${a},${b})`).join(' '):'prázdný seznam'))},
 {id:'s13',kind:'napis',lvl:2,slot:5,title:'Položka s největším rozdílem |a − b|',task:'Vrať ukazatel na položku s největší absolutní hodnotou rozdílu <code>a − b</code>. Při shodě vrať první takovou. Prázdný seznam: NULL.',
  types:['tdata','titem','tlist'],code:S7_AB+String.raw`
titem *maxDiff(tlist *list)
{
⟦0⟧
}`,blanks:[{area:true,rows:10,sol:`    if (list->head == NULL)
        return NULL;
    titem *best = list->head;
    for (titem *it = list->head->next; it != NULL; it = it->next) {
        if (abs(it->data.a - it->data.b) > abs(best->data.a - best->data.b))
            best = it;
    }
    return best;`}],
  hints:['<code>abs()</code> z &lt;stdlib.h&gt; vrací absolutní hodnotu int.','„Při shodě první“ = <code>&gt;</code>.'],
  tests:[[[[1,2],[3,-4],[0,5]],1],[[[1,5],[5,1]],0],[[],-1],[[[0,0]],0],[[[-3,3],[4,-2],[10,4]],0]].map(([v,e])=>retNode('maxDiff',AB(v),e,v.length?v.map(([a,b])=>`(${a},${b})`).join(' '):'prázdný seznam'))},
 {id:'s14',kind:'napis',lvl:3,slot:5,title:'Obsahuje seznam dvě stejná jména?',task:'Vrať true, když se v seznamu vyskytují aspoň dvě položky se stejným jménem (nemusí být vedle sebe). Jinak false.',
  types:['tdata','titem','tlist'],code:STR_NAME+String.raw`
bool hasDuplicateName(tlist *list)
{
⟦0⟧
}`,blanks:[{area:true,rows:9,sol:`    for (titem *a = list->head; a != NULL; a = a->next) {
        for (titem *b = a->next; b != NULL; b = b->next) {
            if (strcmp(a->data.name, b->data.name) == 0)
                return true;
        }
    }
    return false;`}],
  hints:['Dva vnořené cykly: vnější položka <code>a</code>, vnitřní <code>b</code> začíná <b>za</b> ní (<code>b = a-&gt;next</code>), jinak porovnáš položku samu se sebou.'],
  tests:[[['Ema','Ota','Ema'],true],[['Ema','Ota','Eva'],false],[[],false],[['Ema'],false],[['A','B','C','D','B'],true],[['Ema','Emma'],false]].map(([v,e])=>retBool('hasDuplicateName',NAMES(v),e,v.length?v.join(', '):'prázdný seznam'))},
 {id:'s15',kind:'napis',lvl:2,slot:5,title:'Vložení na konec (s tail)',task:'Vytvoř novou položku s daty <code>data</code> a připoj ji na <b>konec</b> seznamu. Udržuj správně <code>head</code> i <code>tail</code>. Když selže alokace, vrať false.',
  types:['tdata','titem','tlist'],code:STR_NAME+String.raw`
bool insertLast(tlist *list, tdata data)
{
⟦0⟧
}`,blanks:[{area:true,rows:12,sol:`    titem *it = malloc(sizeof(titem));
    if (it == NULL)
        return false;
    it->data = data;
    it->next = NULL;
    if (list->tail == NULL) {
        list->head = it;
    } else {
        list->tail->next = it;
    }
    list->tail = it;
    return true;`}],
  hints:['Nová položka bude poslední, takže <code>it-&gt;next = NULL</code>.','Dva případy: prázdný seznam (nová položka je head i tail) a neprázdný (<code>tail-&gt;next = it</code>).'],
  tests:[R=>{const {list}=nameList([['A',1],['B',2]]);const r=R.call('insertLast',[list,{name:'C',year:3}]);if(r.error)return [false,'A, B + C → běhová chyba: '+esc(r.error)];const w=walk(list.head);const names=w.nodes.map(n=>n.data&&n.data.name);const ok=!w.cyc&&eqArr(names,['A','B','C'])&&list.tail===w.nodes[2]&&w.nodes[2].next===null&&MiniC.truthy(r.r);return [ok,'A, B + C → '+(ok?'A, B, C; tail = C':'seznam '+names.join(', ')+(list.tail===w.nodes[w.nodes.length-1]?'':'; tail neukazuje na poslední'))];},
   R=>{const list={head:null,tail:null};const r=R.call('insertLast',[list,{name:'A',year:1}]);if(r.error)return [false,'prázdný + A → běhová chyba: '+esc(r.error)];const ok=list.head&&list.head===list.tail&&list.head.next===null&&list.head.data.name==='A';return [ok,'prázdný + A → '+(ok?'head = tail = A':'head/tail nesedí')];},
   R=>{const list={head:null,tail:null};let err=null;for(const n of ['X','Y','Z']){const r=R.call('insertLast',[list,{name:n,year:1}]);if(r.error){err=r.error;break;}}if(err)return [false,'3× vložení → běhová chyba: '+esc(err)];const names=walk(list.head).nodes.map(n=>n.data.name);const ok=eqArr(names,['X','Y','Z'])&&list.tail&&list.tail.data.name==='Z';return [ok,'3× vložení do prázdného → '+names.join(', ')];}]},
 {id:'s16',kind:'napis',lvl:2,slot:5,title:'Odebrání první položky',task:'Odeber první položku seznamu a uvolni její paměť. Když byl seznam prázdný, vrať false, jinak true. Po odebrání poslední položky musí být i <code>tail</code> NULL.',
  types:['tdata','titem','tlist'],code:STR_NAME+String.raw`
bool removeFirst(tlist *list)
{
⟦0⟧
}`,blanks:[{area:true,rows:10,sol:`    if (list->head == NULL)
        return false;
    titem *first = list->head;
    list->head = first->next;
    if (list->head == NULL)
        list->tail = NULL;
    free(first);
    return true;`}],
  hints:['Nejdřív si ulož ukazatel na první položku, pak přepoj <code>head</code>, až nakonec <code>free</code>.'],
  tests:[[[['A',1],['B',2],['C',3]],['B','C'],true],[[['A',1]],[],true],[[],[],false]].map(([v,exp,ret])=>R=>{const {list,nodes}=nameList(v);const r=R.call('removeFirst',[list]);const L=lblNY(v).replace(/ \d+/g,'');if(r.error)return [false,L+' → běhová chyba: '+esc(r.error)];
    const names=walk(list.head).nodes.map(n=>n.data.name);const fr=nodes.filter(x=>r.M.freed.has(x)).length;const ok=eqArr(names,exp)&&MiniC.truthy(r.r)===ret&&fr===(v.length?1:0)&&(exp.length||list.tail===null)&&(!exp.length||list.tail===nodes[nodes.length-1]);
    return [ok,L+' → '+(names.length?names.join(', '):'prázdný')+', vrací '+(MiniC.truthy(r.r)?'true':'false')+', uvolněno '+fr+(list.tail===null&&!exp.length?', tail = NULL':'')];})},
 {id:'s17',kind:'napis',lvl:3,slot:5,title:'Odebrání položky s danou hodnotou',task:'Odeber z seznamu <b>první</b> položku s hodnotou <code>v</code> a uvolni ji. Vrať true, když se položka našla, jinak false. Pozor: může to být i první položka.',
  types:['titem','tlist'],code:S7_INT+String.raw`
bool removeValue(tlist *list, int v)
{
⟦0⟧
}`,blanks:[{area:true,rows:14,sol:`    titem *prev = NULL;
    for (titem *it = list->head; it != NULL; it = it->next) {
        if (it->value == v) {
            if (prev == NULL)
                list->head = it->next;
            else
                prev->next = it->next;
            free(it);
            return true;
        }
        prev = it;
    }
    return false;`}],
  hints:['K odebrání potřebuješ i předchozí položku (<code>prev</code>), abys mohl přepojit <code>prev-&gt;next</code>.','Když je mazaná položka první, <code>prev</code> je NULL a přepojuješ <code>list-&gt;head</code>.','Po <code>free(it)</code> už nesmíš sáhnout na <code>it-&gt;next</code>: hned <code>return</code>.'],
  tests:[intMut('removeValue',[1,2,3],[2],[1,3],'1→2→3, v = 2',{ret:true,freed:1}),intMut('removeValue',[1,2,3],[1],[2,3],'1→2→3, v = 1 (první)',{ret:true,freed:1}),intMut('removeValue',[1,2,3],[3],[1,2],'1→2→3, v = 3 (poslední)',{ret:true,freed:1}),intMut('removeValue',[1,2,3],[9],[1,2,3],'1→2→3, v = 9 (není)',{ret:false,freed:0}),intMut('removeValue',[],[1],[],'prázdný',{ret:false,freed:0}),intMut('removeValue',[4,4],[4],[4],'4→4, v = 4 (jen první)',{ret:true,freed:1})]},
 {id:'s18',kind:'napis',lvl:3,slot:5,title:'Otočení seznamu na místě',task:'Otoč pořadí položek seznamu tak, aby první byla poslední. Nealokuj nové položky, jen přepoj ukazatele <code>next</code>.',
  types:['titem','tlist'],code:S7_INT+String.raw`
void reverse(tlist *list)
{
⟦0⟧
}`,blanks:[{area:true,rows:10,sol:`    titem *prev = NULL;
    titem *it = list->head;
    while (it != NULL) {
        titem *next = it->next;
        it->next = prev;
        prev = it;
        it = next;
    }
    list->head = prev;`}],
  hints:['Tři ukazatele: <code>prev</code> (už otočená část), <code>it</code> (aktuální), <code>next</code> (zbytek, ulož si ho dřív, než přepíšeš <code>it-&gt;next</code>).','Na konci je novou hlavou <code>prev</code>.'],
  tests:[intMut('reverse',[1,2,3,4],[],[4,3,2,1],'1→2→3→4'),intMut('reverse',[],[],[],'prázdný'),intMut('reverse',[7],[],[7],'jedna položka'),intMut('reverse',[1,2],[],[2,1],'1→2'),R=>{const {list,nodes}=mkInt([1,2,3]);const r=R.call('reverse',[list]);if(r.error)return [false,'běhová chyba: '+esc(r.error)];const w=walk(list.head);const same=w.nodes.every(n=>nodes.includes(n));return [same&&r.M.allocs===0,'žádné nové položky → '+(same&&r.M.allocs===0?'ano, jen přepojení':'alokuješ nové položky (malloc)')];}]},
 {id:'s19',kind:'napis',lvl:3,slot:5,title:'Vložení do seřazeného seznamu',task:'Seznam je seřazený vzestupně. Vytvoř položku s hodnotou <code>v</code> a vlož ji tak, aby zůstal seřazený (stejné hodnoty: nová položka za ně). Při chybě alokace vrať false.',
  types:['titem','tlist'],code:S7_INT+String.raw`
bool insertSorted(tlist *list, int v)
{
⟦0⟧
}`,blanks:[{area:true,rows:16,sol:`    titem *it = malloc(sizeof(titem));
    if (it == NULL)
        return false;
    it->value = v;
    if (list->head == NULL || v < list->head->value) {
        it->next = list->head;
        list->head = it;
        return true;
    }
    titem *p = list->head;
    while (p->next != NULL && p->next->value <= v)
        p = p->next;
    it->next = p->next;
    p->next = it;
    return true;`}],
  hints:['Zvláštní případ: vkládání na začátek (prázdný seznam nebo v menší než první hodnota).','Jinak najdi položku <code>p</code>, za kterou se vkládá: posouvej se, dokud <code>p-&gt;next-&gt;value &lt;= v</code>.','Pořadí přepojení: nejdřív <code>it-&gt;next = p-&gt;next</code>, pak <code>p-&gt;next = it</code>.'],
  tests:[intMut('insertSorted',[1,3,5],[4],[1,3,4,5],'1→3→5, v = 4',{ret:true}),intMut('insertSorted',[1,3,5],[0],[0,1,3,5],'v = 0 (na začátek)',{ret:true}),intMut('insertSorted',[1,3,5],[9],[1,3,5,9],'v = 9 (na konec)',{ret:true}),intMut('insertSorted',[],[2],[2],'prázdný',{ret:true}),intMut('insertSorted',[2,2],[2],[2,2,2],'2→2, v = 2',{ret:true})]},
 {id:'s20',kind:'napis',lvl:2,slot:5,title:'Uvolnění seznamu bez tail',task:'Uvolni všechny položky seznamu (struktura má jen <code>head</code>) a nastav ho jako prázdný. Vrať počet uvolněných položek.',
  types:['titem','tlist'],code:S7_INT+String.raw`
unsigned destroy(tlist *list)
{
⟦0⟧
}`,blanks:[{area:true,rows:10,sol:`    unsigned n = 0;
    titem *it = list->head;
    while (it != NULL) {
        titem *next = it->next;
        free(it);
        it = next;
        n++;
    }
    list->head = NULL;
    return n;`}],
  hints:['Ulož si <code>next</code> <b>před</b> <code>free(it)</code>. Po free je čtení <code>it-&gt;next</code> chyba (use after free).'],
  tests:[0,1,4].map(n=>R=>{const {list,nodes}=mkInt(Array.from({length:n},(_,i)=>i));const r=R.call('destroy',[list]);if(r.error)return [false,n+' položek → běhová chyba: '+esc(r.error)];const fr=nodes.filter(x=>r.M.freed.has(x)).length;const ok=fr===n&&list.head===null&&r.r===n;return [ok,`${n} položek → uvolněno ${fr}, vráceno ${r.r}, head ${list.head===null?'= NULL':'není NULL'}`];})},
 {id:'s21',kind:'oprav',lvl:2,slot:5,title:'Oprav findMax: chybí poslední položka',task:'Funkce má vrátit položku s největším <code>pay</code> (při shodě poslední, prázdný seznam NULL), ale u některých seznamů vrací špatný výsledek. Najdi a oprav chybu přímo v kódu.',
  types:['tdata','titem','tlist'],code:STR_PAY+String.raw`
titem *findMax(tlist *list)
{
⟦0⟧
}`,blanks:[{area:true,rows:10,init:`    if (list->head == NULL)
        return NULL;
    titem *max = list->head;
    titem *it = list->head;
    while (it->next != NULL) {
        if (it->data->pay >= max->data->pay)
            max = it;
        it = it->next;
    }
    return max;`,sol:`    if (list->head == NULL)
        return NULL;
    titem *max = list->head;
    titem *it = list->head;
    while (it != NULL) {
        if (it->data->pay >= max->data->pay)
            max = it;
        it = it->next;
    }
    return max;`}],
  hints:['Zkus si v hlavě seznam, kde je maximum na konci: <code>pay {1, 2, 9}</code>.','Podmínka <code>it-&gt;next != NULL</code> skončí <b>na</b> poslední položce, aniž by ji zpracovala.'],
  tests:[[[3,9,4],1],[[1,2,9],2],[[],-1],[[5],0],[[9,2,9],2]].map(([v,e])=>retNode('findMax',PAY(v),e,lblPay(v)))},
 {id:'s22',kind:'oprav',lvl:2,slot:5,title:'Oprav uvolnění seznamu (use after free)',task:'Funkce má uvolnit celý seznam. Valgrind hlásí <i>Invalid read</i>. Oprav ji.',
  types:['titem','tlist'],code:S7_INT+String.raw`
void destroy(tlist *list)
{
⟦0⟧
}`,blanks:[{area:true,rows:9,init:`    titem *it = list->head;
    while (it != NULL) {
        free(it);
        it = it->next;
    }
    list->head = NULL;`,sol:`    titem *it = list->head;
    while (it != NULL) {
        titem *next = it->next;
        free(it);
        it = next;
    }
    list->head = NULL;`}],
  hints:['Co obsahuje <code>it</code> po <code>free(it)</code>? Smíš ještě číst <code>it-&gt;next</code>?'],
  tests:[0,1,3].map(n=>R=>{const {list,nodes}=mkInt(Array.from({length:n},(_,i)=>i));const r=R.call('destroy',[list]);if(r.error)return [false,n+' položek → běhová chyba: '+esc(r.error)];const fr=nodes.filter(x=>r.M.freed.has(x)).length;const ok=fr===n&&list.head===null;return [ok,`${n} položek → uvolněno ${fr}`];})},
 {id:'s23',kind:'oprav',lvl:2,slot:5,title:'Oprav isSortedByName: pád a špatné porovnání',task:'Funkce má vrátit true, když je seznam seřazený podle jména vzestupně (prázdný seznam je seřazený). Obsahuje <b>dvě</b> chyby: jedna způsobí pád na prázdném seznamu, druhá dává špatné výsledky.',
  types:['tdata','titem','tlist'],code:STR_NAME+String.raw`
bool isSortedByName(tlist *list)
{
⟦0⟧
}`,blanks:[{area:true,rows:9,init:`    titem *it = list->head;
    while (it->next != NULL) {
        if (it->data.name > it->next->data.name)
            return false;
        it = it->next;
    }
    return true;`,sol:`    titem *it = list->head;
    while (it != NULL && it->next != NULL) {
        if (strcmp(it->data.name, it->next->data.name) > 0)
            return false;
        it = it->next;
    }
    return true;`}],
  hints:['Prázdný seznam: <code>it</code> je NULL a hned se čte <code>it-&gt;next</code>.','<code>&gt;</code> na dvou <code>char[]</code> porovná adresy polí, ne abecední pořadí.'],
  tests:[[['Cyril','Martin','Tomas'],true],[['Cyril','Tomas','Martin'],false],[[],true],[['Eva'],true],[['Bob','Ada'],false],[['Ada','Ada','Bob'],true]].map(([v,e])=>retBool('isSortedByName',NAMES(v),e,v.length?v.join(', '):'prázdný'))},
 {id:'s24',kind:'oprav',lvl:3,slot:5,title:'Oprav vkládání na konec',task:'Funkce má připojit novou položku na konec seznamu s <code>head</code> a <code>tail</code>. Pro prázdný seznam padá a nová poslední položka nemá správně ukončený <code>next</code>. Oprav ji.',
  types:['tdata','titem','tlist'],code:STR_NAME+String.raw`
bool insertLast(tlist *list, tdata data)
{
⟦0⟧
}`,blanks:[{area:true,rows:12,init:`    titem *it = malloc(sizeof(titem));
    if (it == NULL)
        return false;
    it->data = data;
    list->tail->next = it;
    list->tail = it;
    return true;`,sol:`    titem *it = malloc(sizeof(titem));
    if (it == NULL)
        return false;
    it->data = data;
    it->next = NULL;
    if (list->tail == NULL)
        list->head = it;
    else
        list->tail->next = it;
    list->tail = it;
    return true;`}],
  hints:['Paměť z <code>malloc</code> není vynulovaná: jakou hodnotu má <code>it-&gt;next</code>?','Prázdný seznam má <code>tail == NULL</code>; <code>NULL-&gt;next</code> je pád.'],
  tests:[R=>{const {list}=nameList([['A',1],['B',2]]);const r=R.call('insertLast',[list,{name:'C',year:3}]);if(r.error)return [false,'A, B + C → běhová chyba: '+esc(r.error)];const w=walk(list.head);if(w.cyc)return [false,'A, B + C → seznam se zacyklil'];const n=w.nodes;const names=n.map(x=>x.data&&x.data.name);
    let ok=eqArr(names,['A','B','C'])&&list.tail===n[2]&&n[2].next===null;if(ok){const R2=R.call('insertLast',[list,{name:'D',year:4}]);ok=!R2.error;}const w2=walk(list.head);ok=ok&&!w2.cyc&&w2.nodes.length===4;return [ok,'A, B + C + D → '+(ok?'A, B, C, D':'seznam nesedí ('+(w2.cyc?'nekonečný':names.join(', '))+')')];},
   R=>{const list={head:null,tail:null};const r=R.call('insertLast',[list,{name:'A',year:1}]);if(r.error)return [false,'prázdný + A → běhová chyba: '+esc(r.error)];const ok=list.head&&list.head===list.tail&&list.head.next===null;return [ok,'prázdný + A → '+(ok?'head = tail = A, next = NULL':'head/tail/next nesedí')];}]},
];
