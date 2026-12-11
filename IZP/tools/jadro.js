
/* ===== MiniC: malý interpret podmnožiny jazyka C pro kontrolu cvičení a krokování ===== */
const MiniC=(()=>{
class CErr extends Error{constructor(m,line){super(m);this.cline=line;}}
class Dbl{constructor(v,f){this.v=f?Math.fround(v):v;this.f=!!f;}}
class Ptr{constructor(base,key,off){this.base=base;this.key=key;this.off=off||0;}}
const isD=x=>x instanceof Dbl, isP=x=>x instanceof Ptr;
const isStruct=x=>x!==null&&typeof x==='object'&&!Array.isArray(x)&&!isD(x)&&!isP(x);
const num=x=>{if(isD(x))return x.v;if(typeof x==='number')return x;if(x===true)return 1;if(x===false)return 0;if(x===null)return 0;throw new CErr('očekávalo se číslo, je tu '+show(x));};
const truthy=x=>{if(x===null||x===undefined)return false;if(isD(x))return x.v!==0;if(typeof x==='number')return x!==0;return true;};
const BASET=['int','unsigned','signed','char','short','long','float','double','void','bool','_Bool','size_t','uint64_t','int64_t','uint32_t','int32_t','uint8_t','FILE'];
const QUAL=['const','static','volatile','register','extern','inline'];
const KW=new Set(['if','else','while','for','do','return','break','continue','struct','enum','typedef','sizeof','switch','case','default',...BASET,...QUAL]);
const OPS=['<<=','>>=','...','->','++','--','<<','>>','<=','>=','==','!=','&&','||','+=','-=','*=','/=','%=','&=','|=','^=','+','-','*','/','%','<','>','=','!','~','&','|','^','?',':','(',')','[',']','{','}',',',';','.'];
function lex(src){
  const T=[];let i=0,line=1;const macros={};const n=src.length;
  while(i<n){const c=src[i];
    if(c==='\n'){line++;i++;continue;}
    if(/\s/.test(c)){i++;continue;}
    if(c==='/'&&src[i+1]==='/'){while(i<n&&src[i]!=='\n')i++;continue;}
    if(c==='/'&&src[i+1]==='*'){i+=2;while(i<n&&!(src[i]==='*'&&src[i+1]==='/')){if(src[i]==='\n')line++;i++;}i+=2;continue;}
    if(c==='#'){let j=i;while(j<n&&src[j]!=='\n')j++;const d=src.slice(i,j).match(/^#\s*define\s+([A-Za-z_]\w*)\s+(.*)$/);if(d){macros[d[1]]=lex(d[2]).filter(t=>t.t!=='eof').map(t=>({...t,line}));}i=j;continue;}
    if(/[0-9]/.test(c)||(c==='.'&&/[0-9]/.test(src[i+1]))){
      let m=src.slice(i).match(/^(0[xX][0-9a-fA-F]+|[0-9]*\.[0-9]+(?:[eE][-+]?[0-9]+)?|[0-9]+\.(?:[eE][-+]?[0-9]+)?|[0-9]+[eE][-+]?[0-9]+|[0-9]+)([uUlLfF]*)/);
      const s=m[1];const fl=/[.eE]/.test(s)&&!/^0[xX]/.test(s);
      T.push({t:'num',v:fl?parseFloat(s):parseInt(s),fl,fsuf:/f/i.test(m[2]),line});i+=m[0].length;continue;}
    if(c==="'"){let j=i+1,v;if(src[j]==='\\'){const e=src[j+1];v={n:10,t:9,'0':0,'\\':92,"'":39,'"':34,r:13}[e];if(v===undefined)v=e.charCodeAt(0);j+=2;}else{v=src.charCodeAt(j);j++;}
      if(src[j]!=="'")throw new CErr('neukončený znakový literál',line);T.push({t:'num',v,ch:true,line});i=j+1;continue;}
    if(c==='"'){let j=i+1,s='';while(j<n&&src[j]!=='"'){if(src[j]==='\\'){const e=src[j+1];s+={n:'\n',t:'\t','0':'\0','\\':'\\','"':'"',"'":"'"}[e]??e;j+=2;}else{if(src[j]==='\n')throw new CErr('neukončený řetězec',line);s+=src[j++];}}
      T.push({t:'str',v:s,line});i=j+1;continue;}
    if(/[A-Za-z_]/.test(c)){let j=i;while(j<n&&/\w/.test(src[j]))j++;const w=src.slice(i,j);
      if(macros[w])T.push(...macros[w].map(t=>({...t,line})));else T.push({t:KW.has(w)?'kw':'id',v:w,line});i=j;continue;}
    let op=OPS.find(o=>src.startsWith(o,i));if(!op)throw new CErr('neznámý znak „'+c+'“',line);
    T.push({t:'op',v:op,line});i+=op.length;}
  T.push({t:'eof',v:'konec kódu',line});return T;
}
/* ---------------- parser ---------------- */
function parse(src,opt={}){
  const T=lex(src);let p=0;const types=new Set(opt.types||[]);const enums=Object.assign({},opt.enums||{});const funcs={};const globals=[];
  const peek=(k=0)=>T[p+k],nx=()=>T[p++];
  const is=(v,k=0)=>{const t=T[p+k];return t&&(t.t==='op'||t.t==='kw')&&t.v===v;};
  const eat=v=>{if(is(v)){p++;return true;}return false;};
  const need=v=>{if(!eat(v)){const t=peek();throw new CErr('čekal jsem „'+v+'“, ale je tu „'+t.v+'“',t.line);}};
  const isTypeAt=k=>{const t=T[p+k];if(!t)return false;if(t.t==='kw'&&(BASET.includes(t.v)||QUAL.includes(t.v)||t.v==='struct'||t.v==='enum'))return true;return t.t==='id'&&types.has(t.v);};
  function parseBase(){let name=null,uns=false,ptrish=false;let any=false;
    for(;;){const t=peek();
      if(t.t==='kw'&&QUAL.includes(t.v)){p++;continue;}
      if(t.t==='kw'&&(t.v==='struct'||t.v==='enum')){p++;const kind=t.v;let tag=null;if(peek().t==='id'){tag=nx().v;types.add(tag);}
        if(is('{')){if(kind==='enum')parseEnumBody();else skipBraces();}name=kind==='enum'?'int':'struct';any=true;continue;}
      if(t.t==='kw'&&BASET.includes(t.v)){p++;any=true;if(t.v==='unsigned'||t.v==='size_t'||t.v==='uint32_t'||t.v==='uint8_t')uns=true;
        if(['float','double','char','bool','_Bool','void','FILE'].includes(t.v))name=t.v==='_Bool'?'bool':t.v;else if(['long','uint64_t','int64_t','size_t'].includes(t.v))name='long';else if(!name||name==='int')name='int';continue;}
      if(!any&&t.t==='id'&&types.has(t.v)){p++;any=true;name='struct';continue;}
      break;}
    if(!any)throw new CErr('čekal jsem datový typ, je tu „'+peek().v+'“',peek().line);
    if(name==='int'&&uns)name='unsigned';if(name==='long'&&uns)name='ulong';return name;}
  function skipBraces(){need('{');let d=1;while(d>0){const t=nx();if(t.t==='eof')throw new CErr('chybí }',t.line);if(t.t==='op'&&t.v==='{')d++;if(t.t==='op'&&t.v==='}')d--;}}
  function parseEnumBody(){need('{');let v=0;while(!eat('}')){const id=nx();if(id.t!=='id')throw new CErr('chyba v enum',id.line);if(eat('=')){const e=parseAssign();v=num(constEval(e));}enums[id.v]=v++;eat(',');}}
  function constEval(e){const M=new Machine({funcs:{},enums,globals:[]});return M.ev(e,M.globalScope);}
  function parseDeclarator(base){let ptr=0;while(eat('*')){ptr++;while(peek().t==='kw'&&QUAL.includes(peek().v))p++;}
    let fnptr=false;const t=nx();if(t.t!=='id')throw new CErr('čekal jsem jméno proměnné, je tu „'+t.v+'“',t.line);
    const dims=[];while(eat('[')){if(is(']')){p++;dims.push(null);}else{dims.push(parseExpr());need(']');}}
    return {name:t.v,ptr,dims,base,line:t.line};}
  function typeMeta(d){if(d.dims.length)return {t:'array',et:d.ptr?'ptr':d.base,dims:d.dims};if(d.ptr)return {t:'ptr',to:d.base};return {t:d.base};}
  function parseInit(){if(is('{')){p++;const items=[];while(!eat('}')){items.push(parseInit());if(!eat(',')){need('}');break;}}return {k:'init',items};}return parseAssign();}
  function parseDecl(){const line=peek().line;const base=parseBase();const ds=[];
    if(is(';')){p++;return {k:'empty',line};}
    do{const d=parseDeclarator(base);let init=null;if(eat('='))init=parseInit();ds.push({...d,meta:typeMeta(d),init});}while(eat(','));
    return {k:'decl',ds,line};}
  // ---- expressions
  const BIN={'||':4,'&&':5,'|':6,'^':7,'&':8,'==':9,'!=':9,'<':10,'>':10,'<=':10,'>=':10,'<<':11,'>>':11,'+':12,'-':12,'*':13,'/':13,'%':13};
  const ASG=new Set(['=','+=','-=','*=','/=','%=','<<=','>>=','&=','|=','^=']);
  function parseExpr(){let e=parseAssign();while(is(',')){const line=nx().line;e={k:'comma',a:e,b:parseAssign(),line};}return e;}
  function parseAssign(){const l=parseCond();const t=peek();if(t.t==='op'&&ASG.has(t.v)){p++;return {k:'asg',op:t.v,l,r:parseAssign(),line:t.line};}return l;}
  function parseCond(){const c=parseBin(4);if(is('?')){const line=nx().line;const a=parseExpr();need(':');const b=parseCond();return {k:'cond',c,a,b,line};}return c;}
  function parseBin(minP){let l=parseUnary();for(;;){const t=peek();const pr=t.t==='op'?BIN[t.v]:undefined;if(pr===undefined||pr<minP)return l;p++;const r=parseBin(pr+1);l={k:'bin',op:t.v,l,r,line:t.line};}}
  function parseUnary(){const t=peek();
    if(t.t==='op'&&['-','+','!','~','*','&'].includes(t.v)){p++;return {k:'un',op:t.v,e:parseUnary(),line:t.line};}
    if(t.t==='op'&&(t.v==='++'||t.v==='--')){p++;return {k:'pre',op:t.v,e:parseUnary(),line:t.line};}
    if(t.t==='kw'&&t.v==='sizeof'){p++;if(is('(')&&isTypeAt(1)){p++;parseBase();while(eat('*'));while(eat('[')){parseExpr();need(']');}need(')');}else parseUnary();return {k:'num',v:1,line:t.line};}
    if(is('(')&&isTypeAt(1)){p++;const base=parseBase();let ptr=0;while(eat('*'))ptr++;need(')');return {k:'cast',to:ptr?'ptr':base,e:parseUnary(),line:t.line};}
    return parsePost();}
  function parsePost(){let e=parsePrim();for(;;){const t=peek();
    if(is('[')){p++;const i=parseExpr();need(']');e={k:'idx',a:e,i,line:t.line};continue;}
    if(is('(')){p++;const args=[];if(!is(')')){do{args.push(parseAssign());}while(eat(','));}need(')');e={k:'call',f:e,args,line:t.line};continue;}
    if(is('.')||is('->')){p++;const id=nx();if(id.t!=='id')throw new CErr('čekal jsem jméno položky struktury',id.line);e={k:t.v==='.'?'dot':'arrow',a:e,f:id.v,line:t.line};continue;}
    if(is('++')||is('--')){p++;e={k:'post',op:t.v,e,line:t.line};continue;}
    return e;}}
  function parsePrim(){const t=nx();
    if(t.t==='num')return {k:'num',v:t.v,fl:t.fl,fsuf:t.fsuf,line:t.line};
    if(t.t==='str'){let s=t.v;while(peek().t==='str')s+=nx().v;return {k:'str',v:s,line:t.line};}
    if(t.t==='id'){if(t.v==='NULL')return {k:'null',line:t.line};if(t.v==='true')return {k:'num',v:1,line:t.line};if(t.v==='false')return {k:'num',v:0,line:t.line};
      if(t.v in enums)return {k:'num',v:enums[t.v],line:t.line};return {k:'var',n:t.v,line:t.line};}
    if(t.t==='op'&&t.v==='('){const e=parseExpr();need(')');return e;}
    throw new CErr(t.t==='eof'?'kód náhle končí (chybí výraz nebo středník?)':'nečekaný symbol „'+t.v+'“',t.line);}
  // ---- statements
  function parseStmt(){const t=peek();
    if(is('{'))return parseBlock();
    if(is(';')){p++;return {k:'empty',line:t.line};}
    if(t.t==='kw'){
      if(t.v==='if'){p++;need('(');const c=parseExpr();need(')');const a=parseStmt();let b=null;if(eat('else'))b=parseStmt();return {k:'if',c,a,b,line:t.line};}
      if(t.v==='while'){p++;need('(');const c=parseExpr();need(')');return {k:'while',c,body:parseStmt(),line:t.line};}
      if(t.v==='do'){p++;const body=parseStmt();need('while');need('(');const c=parseExpr();need(')');need(';');return {k:'do',c,body,line:t.line};}
      if(t.v==='for'){p++;need('(');let init=null;if(!is(';')){init=isTypeAt(0)?parseDecl():{k:'expr',e:parseExpr(),line:t.line};}need(';');const c=is(';')?null:parseExpr();need(';');const s=is(')')?null:parseExpr();need(')');return {k:'for',init,c,s,body:parseStmt(),line:t.line};}
      if(t.v==='return'){p++;const e=is(';')?null:parseExpr();need(';');return {k:'ret',e,line:t.line};}
      if(t.v==='break'){p++;need(';');return {k:'brk',line:t.line};}
      if(t.v==='continue'){p++;need(';');return {k:'cnt',line:t.line};}
      if(t.v==='switch')throw new CErr('switch tento kontrolor neumí, přepiš na if/else',t.line);
    }
    if(isTypeAt(0)&&!(peek().t==='id'&&peek(1).t==='op'&&['=','.','->','[','(','++','--',')',';',',','+=','-='].includes(peek(1).v))){const d=parseDecl();need(';');return d;}
    const e=parseExpr();need(';');return {k:'expr',e,line:t.line};}
  function parseBlock(){const line=peek().line;need('{');const body=[];while(!is('}')){if(peek().t==='eof')throw new CErr('chybí uzavírací závorka }',peek().line);body.push(parseStmt());}const eline=nx().line;return {k:'block',body,line,eline};}
  // ---- top level
  while(peek().t!=='eof'){
    if(is(';')){p++;continue;}
    if(is('typedef')){p++;let d=0;let last=null;while(true){const t=nx();if(t.t==='eof')throw new CErr('neukončený typedef',t.line);
        if(t.t==='kw'&&t.v==='enum'&&(is('{')||(peek().t==='id'&&is('{',1)))){if(peek().t==='id')p++;parseEnumBody();continue;}
        if(t.t==='kw'&&t.v==='struct'&&peek().t==='id'){types.add(peek().v);}
        if(t.t==='op'&&t.v==='{')d++;else if(t.t==='op'&&t.v==='}')d--;else if(t.t==='op'&&t.v===';'&&d===0)break;else if(t.t==='id'&&d===0)last=t.v;}
      if(last)types.add(last);continue;}
    const line=peek().line;const base=parseBase();if(eat(';'))continue;
    const d=parseDeclarator(base);
    if(is('(')){p++;const params=[];if(!is(')')){if(is('void')&&is(')',1))p++;else do{const pb=parseBase();if(is(',')||is(')')){params.push({name:'_'+params.length,meta:{t:pb}});continue;}const pd=parseDeclarator(pb);params.push({name:pd.name,meta:pd.dims.length?{t:'ptr',to:pb}:typeMeta(pd)});}while(eat(','));}need(')');
      const rmeta=d.ptr?{t:'ptr',to:base}:{t:base};
      if(eat(';'))continue;const body=parseBlock();funcs[d.name]={name:d.name,params,body,rmeta,line};continue;}
    let init=null;if(eat('='))init=parseInit();globals.push({k:'decl',ds:[{...d,meta:typeMeta(d),init}],line});
    while(eat(',')){const d2=parseDeclarator(base);let i2=null;if(eat('='))i2=parseInit();globals.push({k:'decl',ds:[{...d2,meta:typeMeta(d2),init:i2}],line});}
    need(';');}
  return {funcs,enums,globals,types};
}
/* ---------------- runtime ---------------- */
const RET={},BRK={k:'brk'},CNT={k:'cnt'};
class Scope{constructor(parent,fn){this.vals={};this.meta={};this.parent=parent;this.fn=fn;}}
let OBJID=new WeakMap(),objN=0;
function oid(o){if(!OBJID.has(o))OBJID.set(o,++objN);return OBJID.get(o);}
function fmtD(x){const v=isD(x)?x.v:x;if(isD(x)&&x.f){return String(parseFloat(v.toPrecision(9)));}return String(parseFloat(v.toPrecision(12)));}
function show(v,depth=0){if(v===undefined)return '?';if(v===null)return 'NULL';if(isD(v))return fmtD(v);if(typeof v==='number')return String(v);if(typeof v==='string')return '"'+v.replace(/\0[\s\S]*$/,'')+'"';
  if(isP(v)){if(Array.isArray(v.base))return '→ '+(v.base.__n||'')+'['+v.key+']';return '→ '+(v.base.__n?v.base.__n+'.':'')+v.key+(v.off?(v.off>0?' + ':' − ')+Math.abs(v.off):'');}
  if(Array.isArray(v)){if(depth>1)return '[…]';return '{'+v.map(x=>show(x,depth+1)).join(', ')+'}';}
  if(typeof v==='object'){const o=v.__ref||v;if(depth>0)return '→ #'+oid(o);return '#'+oid(o)+' {'+Object.keys(v).filter(k=>k[0]!=='_').map(k=>k+': '+show(v[k],1)).join(', ')+'}';}
  return String(v);}
function conv(v,m){if(!m||v===undefined)return v;switch(m.t){
  case 'int':if(isD(v))return Math.trunc(v.v)|0;if(typeof v==='number')return v|0;return v;
  case 'unsigned':if(isD(v))return Math.trunc(v.v)>>>0;if(typeof v==='number')return v>>>0;return v;
  case 'char':if(typeof v==='number'||isD(v)){const x=Math.trunc(num(v));return (x<<24)>>24;}return v;
  case 'bool':return truthy(v)?1:0;
  case 'long':if(isD(v))return Math.trunc(v.v);return v;
  case 'ulong':if(isD(v))return Math.trunc(v.v);if(typeof v==='number'&&v<0)return v+18446744073709551616;return v;
  case 'float':return new Dbl(num(v),true);
  case 'double':return new Dbl(num(v),false);
  case 'struct':if(isStruct(v))return Object.assign({},v);return v;
  default:return v;}}
const BUILTIN_NAMES=['printf','fprintf','putchar','puts','strcmp','strlen','isdigit','isupper','islower','isalpha','isalnum','isspace','toupper','tolower','abs','malloc','calloc','free','realloc','assert','exit','strcpy','strncmp','fabs','sqrt','pow','swap_builtin'];
class Machine{
  constructor(prog,opt={}){this.prog=prog;this.out='';this.err='';this.steps=0;this.limit=opt.limit||300000;this.depth=0;this.trace=opt.trace?[]:null;this.frames=[];this.calls=0;this.freed=new WeakSet();this.allocs=0;this.frees=0;
    this.globalScope=new Scope(null,'(globální)');this.globalScope.vals.__n='';this.globalScope.vals.__meta=this.globalScope.meta;this.curScope=[];for(const g of prog.globals||[])this.exec(g,this.globalScope,true);this.ext=opt.ext||{};}
  fail(m,line){throw new CErr(m,line);}
  lookup(n,sc,line){for(let s=sc;s;s=s.parent){if(n in s.vals)return s;}if(n in this.globalScope.vals)return this.globalScope;this.fail('neznámá proměnná „'+n+'“',line);}
  // ---- references (lvalues)
  ref(e,sc){const M=this;switch(e.k){
    case 'var':{const s=this.lookup(e.n,sc,e.line);return {get(){const v=s.vals[e.n];if(v===undefined)M.fail('proměnná „'+e.n+'“ nemá přiřazenou hodnotu (neinicializovaná)',e.line);return v;},set(v){s.vals[e.n]=conv(v,s.meta[e.n]);return s.vals[e.n];},meta:s.meta[e.n],obj:s.vals,key:e.n};}
    case 'idx':{const a=this.ev(e.a,sc),i=num(this.ev(e.i,sc));return this.elemRef(a,i,e.line,e.a.k==='var'?e.a.n:null);}
    case 'dot':case 'arrow':{const o=e.k==='dot'?this.ref(e.a,sc).get():this.ev(e.a,sc);
      if(o===null)this.fail('přístup '+(e.k==='arrow'?'->':'.')+e.f+' přes NULL ukazatel (segmentation fault)',e.line);
      if(o===undefined)this.fail('ukazatel nemá hodnotu (neinicializovaný)',e.line);
      if(isP(o)){const r=this.derefRef(o,e.line);const so=r.get();return this.memberRef(so,e.f,e.line);}
      if(typeof o!=='object')this.fail('„'+e.f+'“: tohle není struktura',e.line);
      if(this.freed.has(o))this.fail('přístup do už uvolněné paměti (use after free)',e.line);
      return this.memberRef(o,e.f,e.line);}
    case 'un':if(e.op==='*'){const v=this.ev(e.e,sc);return this.derefRef(v,e.line);}break;
  }
  this.fail('tady musí být proměnná nebo prvek pole (l-hodnota)',e.line);}
  memberRef(o,f,line){const M=this;return {get(){if(!(f in o)||o[f]===undefined)M.fail(o.__blk?'položka „'+f+'“ nemá hodnotu (paměť z malloc není inicializovaná)':'struktura nemá položku „'+f+'“ (nebo nemá hodnotu)',line);return o[f];},set(v){o[f]=v;return v;},obj:o,key:f};}
  elemRef(a,i,line,nm0){const M=this;
    if(isP(a)){if(!Array.isArray(a.base)){if(a.off+i===0)return this.derefRef(a,line);this.fail('ukazatel neukazuje do pole, index ['+i+'] je mimo platnou paměť',line);}return this.elemRef(a.base,a.key+i,line);}
    if(typeof a==='string'){return {get(){if(i<0||i>a.length)M.fail('index '+i+' mimo řetězec délky '+a.length,line);return i===a.length?0:a.charCodeAt(i);},set(){M.fail('do řetězcového literálu nelze zapisovat',line);}};}
    if(a===null)this.fail('indexování NULL ukazatele',line);
    if(a&&a.__blk&&i===0)return this.memberRef(a,'0',line);
    if(!Array.isArray(a))this.fail('indexovat [ ] jde jen pole nebo ukazatel',line);
    if(this.freed.has(a))this.fail('přístup do uvolněné paměti (use after free)',line);
    const nm=nm0||a.__n||'pole';
    return {get(){if(!Number.isInteger(i)||i<0||i>=a.length)M.fail('čtení mimo meze pole: '+nm+'['+i+'], platné indexy jsou 0 až '+(a.length-1),line);const v=a[i];if(v===undefined)M.fail('čtení neinicializovaného prvku '+nm+'['+i+']',line);return v;},
      set(v){if(!Number.isInteger(i)||i<0||i>=a.length)M.fail('zápis mimo meze pole: '+nm+'['+i+'], platné indexy jsou 0 až '+(a.length-1),line);a[i]=a.et?conv(v,{t:a.et}):v;return a[i];},obj:a,key:i,meta:a.et?{t:a.et}:null};}
  derefRef(v,line){const M=this;
    if(v===null)this.fail('dereference NULL ukazatele (segmentation fault)',line);
    if(v===undefined)this.fail('dereference neinicializovaného ukazatele',line);
    if(isP(v)){if(Array.isArray(v.base))return this.elemRef(v.base,v.key,line);if(v.off)this.fail('ukazatel byl posunut mimo proměnnou „'+v.key+'“: dereference je nedefinované chování',line);
      const b=v.base;return {get(){return b[v.key];},set(x){const m=b.__meta&&b.__meta[v.key];b[v.key]=conv(x,m);return b[v.key];},obj:b,key:v.key,meta:b.__meta&&b.__meta[v.key]};}
    if(Array.isArray(v))return this.elemRef(v,0,line);
    if(typeof v==='object'){return {get(){return v;},set(x){Object.assign(v,x);return v;}};}
    this.fail('dereference (*) jde jen u ukazatele',line);}
  // ---- expressions
  ev(e,sc){switch(e.k){
    case 'num':return e.fl?new Dbl(e.v,e.fsuf):e.v;
    case 'str':return e.v;
    case 'null':return null;
    case 'var':{if(this.prog.funcs[e.n]||BUILTIN_NAMES.includes(e.n)){const s=(()=>{for(let s=sc;s;s=s.parent)if(e.n in s.vals)return s;return null;})();if(!s)return {fn:e.n};}return this.ref(e,sc).get();}
    case 'idx':case 'dot':case 'arrow':return this.ref(e,sc).get();
    case 'comma':this.ev(e.a,sc);return this.ev(e.b,sc);
    case 'cond':return truthy(this.ev(e.c,sc))?this.ev(e.a,sc):this.ev(e.b,sc);
    case 'cast':{const v=this.ev(e.e,sc);if(e.to==='ptr'||e.to==='struct'||e.to==='void')return v;return conv(v,{t:e.to});}
    case 'asg':{const r=this.ref(e.l,sc);let v=this.ev(e.r,sc);if(e.op!=='='){v=this.bin(e.op.slice(0,-1),r.get(),v,e.line);}
      if(r.meta&&r.meta.t==='array')this.fail('do celého pole nelze přiřadit',e.line);return r.set(v);}
    case 'un':{if(e.op==='&'){if(e.e.k==='var'&&this.prog.funcs[e.e.n])return {fn:e.e.n};const r=this.ref(e.e,sc);if(!r.obj)this.fail('adresu (&) tady nejde získat',e.line);
        if(Array.isArray(r.obj))return new Ptr(r.obj,r.key);const v=r.obj[r.key];if(isStruct(v))return v;return new Ptr(r.obj,r.key);}
      if(e.op==='*')return this.derefRef(this.ev(e.e,sc),e.line).get();
      const v=this.ev(e.e,sc);
      if(e.op==='!')return truthy(v)?0:1;
      if(e.op==='-'){if(isD(v))return new Dbl(-v.v,v.f);return -num(v);}
      if(e.op==='+')return v;
      if(e.op==='~')return ~num(v);}
    case 'pre':case 'post':{const r=this.ref(e.e,sc);const old=r.get();const nv=this.bin(e.op==='++'?'+':'-',old,1,e.line);r.set(nv);return e.k==='pre'?r.get():old;}
    case 'bin':{if(e.op==='&&')return truthy(this.ev(e.l,sc))&&truthy(this.ev(e.r,sc))?1:0;if(e.op==='||')return truthy(this.ev(e.l,sc))||truthy(this.ev(e.r,sc))?1:0;
      let a=this.ev(e.l,sc),b=this.ev(e.r,sc);
      if(['<','>','<=','>=','==','!=','+','-','*'].includes(e.op)&&typeof a==='number'&&typeof b==='number'&&(this.isU(e.l,sc)||this.isU(e.r,sc))){
        if(['+','-','*'].includes(e.op)){const r=this.bin(e.op,a,b,e.line);return r<0?r+4294967296:r;}
        if(a<0)a+=4294967296;if(b<0)b+=4294967296;}
      return this.bin(e.op,a,b,e.line);}
    case 'call':return this.call(e,sc);
    case 'init':return e.items.map(x=>this.ev(x,sc));
  } this.fail('neznámý výraz',e.line);}
  isU(e,sc){switch(e.k){case 'var':{for(let s=sc;s;s=s.parent)if(e.n in s.vals){const m=s.meta[e.n];return !!m&&(m.t==='unsigned'||m.t==='ulong');}const m=this.globalScope.meta[e.n];return !!m&&(m.t==='unsigned');}
    case 'cast':return e.to==='unsigned'||e.to==='ulong';case 'bin':return ['+','-','*','/','%'].includes(e.op)&&(this.isU(e.l,sc)||this.isU(e.r,sc));
    case 'call':return e.f.k==='var'&&e.f.n==='strlen';case 'post':case 'pre':return this.isU(e.e,sc);default:return false;}}
  bin(op,a,b,line){
    const pa=isP(a)||Array.isArray(a),pb=isP(b)||Array.isArray(b);
    const toP=x=>Array.isArray(x)?new Ptr(x,0):x;
    if(op==='=='||op==='!='){let eq;
      if(pa||pb||a===null||b===null||typeof a==='object'||typeof b==='object'){const A=toP(a),B=toP(b);
        if(isP(A)&&isP(B))eq=A.base===B.base&&A.key===B.key&&A.off===B.off;else if((A===null&&B===0)||(A===0&&B===null))eq=true;else eq=A===B;}
      else eq=num(a)===num(b);return (op==='==')===eq?1:0;}
    if(pa||pb){const A=toP(a),B=toP(b);
      if((op==='+'||op==='-')&&isP(A)&&!isP(B)){const n=num(B)*(op==='-'?-1:1);return Array.isArray(A.base)?new Ptr(A.base,A.key+n):new Ptr(A.base,A.key,A.off+n);}
      if(op==='+'&&isP(B)&&!isP(A)){const n=num(A);return Array.isArray(B.base)?new Ptr(B.base,B.key+n):new Ptr(B.base,B.key,B.off+n);}
      if(isP(A)&&isP(B)&&A.base===B.base){const d=(A.key-B.key)+(A.off-B.off);if(op==='-')return d;if(['<','>','<=','>='].includes(op))return this.bin(op,d,0,line);}
      this.fail('tuhle operaci s ukazatelem nelze provést ('+op+')',line);}
    if(typeof a==='string'||typeof b==='string')this.fail('řetězce se v C nedají porovnat ani sčítat operátorem '+op+' (použij strcmp)',line);
    if(a&&typeof a==='object'&&!isD(a)||b&&typeof b==='object'&&!isD(b))this.fail('operátor '+op+' nejde použít na strukturu',line);
    const fl=isD(a)||isD(b);const x=num(a),y=num(b);
    if(fl){const f=(isD(a)?a.f:true)&&(isD(b)?b.f:true);
      switch(op){case '+':return new Dbl(x+y,f);case '-':return new Dbl(x-y,f);case '*':return new Dbl(x*y,f);case '/':return new Dbl(x/y,f);
        case '<':return x<y?1:0;case '>':return x>y?1:0;case '<=':return x<=y?1:0;case '>=':return x>=y?1:0;
        case '%':case '<<':case '>>':case '&':case '|':case '^':this.fail('operátor '+op+' nejde použít na desetinné číslo',line);}}
    switch(op){case '+':return x+y;case '-':return x-y;case '*':return x*y;
      case '/':if(y===0)this.fail('dělení nulou',line);return Math.trunc(x/y);
      case '%':if(y===0)this.fail('modulo nulou',line);return x%y;
      case '<<':return x<<y;case '>>':return x>>y;case '&':return x&y;case '|':return x|y;case '^':return x^y;
      case '<':return x<y?1:0;case '>':return x>y?1:0;case '<=':return x<=y?1:0;case '>=':return x>=y?1:0;}
    this.fail('neznámý operátor '+op,line);}
  call(e,sc){let fname;if(e.f.k==='var'){fname=e.f.n;let s=null;for(let x=sc;x;x=x.parent)if(e.f.n in x.vals){s=x;break;}if(s){const v=s.vals[e.f.n];if(v&&v.fn)fname=v.fn;}}else{const v=this.ev(e.f,sc);if(v&&v.fn)fname=v.fn;else this.fail('volání něčeho, co není funkce',e.line);}
    const args=e.args.map(a=>this.ev(a,sc));
    if(this.ext[fname])return this.ext[fname](args,this,e.line);
    const f=this.prog.funcs[fname];if(f)return this.invoke(f,args,e.line);
    return this.builtin(fname,args,e.line);}
  invoke(f,args,line){if(args.length!==f.params.length)this.fail('funkce '+f.name+' čeká '+f.params.length+' argumentů, dostala '+args.length,line);
    if(++this.depth>700)this.fail('příliš hluboká rekurze (stack overflow): chybí nebo se nikdy nesplní ukončovací podmínka?',line);
    this.calls++;
    const s=new Scope(null,f.name);s.vals.__n='';s.fid=++this.callId||(this.callId=1);f.params.forEach((pp,i)=>{s.meta[pp.name]=pp.meta;s.vals[pp.name]=conv(args[i],pp.meta);});s.vals.__meta=s.meta;
    this.frames.push(s);let r;
    try{r=this.exec(f.body,s);if(this.trace&&this.trace.length<1500){this.curScope[this.frames.length-1]=s.bodyScope||s;const sn=this.snap(f.body.eline);sn.end=true;if(r&&r.k==='ret')sn.ret=r.v;this.trace.push(sn);}}catch(x){if(x instanceof RangeError)this.fail('příliš hluboká rekurze (stack overflow): chybí nebo se nikdy nesplní ukončovací podmínka?',line);throw x;}finally{this.frames.pop();this.depth--;}
    if(r&&r.k==='ret'){if(f.rmeta.t==='void')return undefined;return conv(r.v,f.rmeta);}
    if(f.rmeta.t!=='void'&&f.name!=='main'&&this.strictReturn)this.fail('funkce '+f.name+' skončila bez return',line);
    return f.name==='main'?0:undefined;}
  builtin(n,a,line){const M=this;const str=v=>{if(typeof v==='string')return v.replace(/\0[\s\S]*$/,'');if(Array.isArray(v))return v.slice(0,v.indexOf(0)<0?v.length:v.indexOf(0)).map(c=>String.fromCharCode(num(c))).join('');if(isP(v)&&Array.isArray(v.base))return str(v.base.slice(v.key));if(v===null)M.fail('NULL místo řetězce',line);return String(v);};
    const ch=v=>num(v);
    switch(n){
      case 'printf':return this.out+=this.fmt(str(a[0]),a.slice(1),line),0;
      case 'fprintf':{const t=this.fmt(str(a[1]),a.slice(2),line);if(a[0]==='stdout')this.out+=t;else this.err+=t;return 0;}
      case 'putchar':this.out+=String.fromCharCode(num(a[0]));return a[0];
      case 'puts':this.out+=str(a[0])+'\n';return 0;
      case 'strcmp':{const x=str(a[0]),y=str(a[1]);return x<y?-1:x>y?1:0;}
      case 'strncmp':{const x=str(a[0]).slice(0,num(a[2])),y=str(a[1]).slice(0,num(a[2]));return x<y?-1:x>y?1:0;}
      case 'strlen':return str(a[0]).length;
      case 'isdigit':return ch(a[0])>=48&&ch(a[0])<=57?1:0;
      case 'isupper':return ch(a[0])>=65&&ch(a[0])<=90?1:0;
      case 'islower':return ch(a[0])>=97&&ch(a[0])<=122?1:0;
      case 'isalpha':return /[A-Za-z]/.test(String.fromCharCode(ch(a[0])))?1:0;
      case 'isalnum':return /[A-Za-z0-9]/.test(String.fromCharCode(ch(a[0])))?1:0;
      case 'isspace':return [32,9,10,13,11,12].includes(ch(a[0]))?1:0;
      case 'toupper':{const c=ch(a[0]);return c>=97&&c<=122?c-32:c;}
      case 'tolower':{const c=ch(a[0]);return c>=65&&c<=90?c+32:c;}
      case 'abs':return Math.abs(num(a[0]));
      case 'fabs':return new Dbl(Math.abs(num(a[0])));
      case 'sqrt':return new Dbl(Math.sqrt(num(a[0])));
      case 'pow':return new Dbl(Math.pow(num(a[0]),num(a[1])));
      case 'malloc':{const k=num(a[0]);if(k<=0)return null;this.allocs++;if(k===1)return {__blk:1};const b=new Array(k);return b;}
      case 'calloc':{const k=num(a[0])*num(a[1]);this.allocs++;if(k===1)return {__blk:1,0:0};return new Array(k).fill(0);}
      case 'realloc':{const k=num(a[1]);if(a[0]===null){this.allocs++;return new Array(k);}const b=new Array(k);for(let i=0;i<Math.min(k,a[0].length);i++)b[i]=a[0][i];this.freed.add(a[0]);this.allocs++;this.frees++;return b;}
      case 'free':{if(a[0]===null)return;if(isP(a[0]))this.fail('free() jde volat jen na ukazatel vrácený z malloc',line);if(typeof a[0]==='object'){if(this.freed.has(a[0]))this.fail('dvojí uvolnění stejné paměti (double free)',line);this.freed.add(a[0]);this.frees++;}return;}
      case 'assert':if(!truthy(a[0]))this.fail('assert selhal',line);return;
      case 'exit':throw {exit:num(a[0])};
    }
    this.fail('neznámá funkce „'+n+'“',line);}
  fmt(f,args,line){let i=0;return f.replace(/%([-+ 0#]*)(\d*)(?:\.(\d+))?(hh|h|ll|l|z)?([diucsfgxXp%])/g,(m,fl,w,pr,len,c)=>{if(c==='%')return '%';if(i>=args.length)this.fail('printf: chybí argument pro '+m,line);const v=args[i++];let s;
    switch(c){case 'd':case 'i':s=String(Math.trunc(num(v)));break;case 'u':s=String(num(v)>>>0);break;case 'c':s=String.fromCharCode(num(v));break;
      case 's':s=typeof v==='string'?v.replace(/\0[\s\S]*$/,''):Array.isArray(v)||(isP(v)&&Array.isArray(v.base))?(a=>a.slice(0,a.indexOf(0)<0?a.length:a.indexOf(0)).map(c=>String.fromCharCode(num(c))).join(''))(isP(v)?v.base.slice(v.key):v):v===null?'(null)':String(v);if(pr)s=s.slice(0,+pr);break;case 'f':s=num(v).toFixed(pr===undefined?6:+pr);break;case 'g':s=String(parseFloat(num(v).toPrecision(6)));break;
      case 'x':s=(num(v)>>>0).toString(16);break;case 'X':s=(num(v)>>>0).toString(16).toUpperCase();break;case 'p':s='0x…';break;}
    if(w&&s.length<+w)s=(fl.includes('-')?s.padEnd(+w):s.padStart(+w,fl.includes('0')&&c!=='s'?'0':' '));return s;});}
  tick(line,sc){if(++this.steps>this.limit)this.fail('příliš mnoho kroků: nekonečný cyklus nebo rekurze bez konce?',line);
    if(this.trace&&this.trace.length<1500)this.trace.push(this.snap(line));}
  snap(line){const fr=this.frames.map(s=>{const vars=[];const sc=[];for(let x=this.curScope[this.frames.indexOf(s)]||s;x;x=x.parent)sc.unshift(x);
      for(const x of sc)for(const k of Object.keys(x.vals))if(k[0]!=='_')vars.push([k,snapVal(x.vals[k]),x.meta[k]]);return {fn:s.fn,vars};});
    const heap=[],seen=new Set(),q=[];
    for(const f of fr)for(const [n,v,m] of f.vars){const o=v&&v.__ref&&!Array.isArray(v.__ref)?v.__ref:null;if(o&&!(m&&m.t==='struct'))q.push(o);if(o&&m&&m.t==='struct')for(const k of Object.keys(o))if(isStruct(o[k]))q.push(o[k]);if(Array.isArray(v))for(const x of v){if(x&&x.__ref&&!Array.isArray(x.__ref))q.push(x.__ref);}}
    while(q.length){const o=q.shift();if(seen.has(o))continue;seen.add(o);const fields=[];for(const k of Object.keys(o)){if(k[0]==='_')continue;const x=o[k];
      if(isStruct(x)){fields.push([k,'→ #'+oid(x)]);q.push(x);}else fields.push([k,show(x,1)]);}heap.push({id:oid(o),fields,freed:this.freed.has(o)});}
    return {line,frames:fr,out:this.out,heap};}
  // ---- statements
  exec(s,sc,glob){switch(s.k){
    case 'block':{const b=new Scope(sc,sc.fn);b.vals.__n='';b.vals.__meta=b.meta;const fi=this.frames.length-1;const prev=this.curScope[fi];this.curScope[fi]=b;if(sc===this.frames[fi])sc.bodyScope=b;
      try{for(const x of s.body){const r=this.exec(x,b);if(r)return r;}}finally{this.curScope[fi]=prev;}return;}
    case 'empty':return;
    case 'decl':{if(!glob)this.tick(s.line,sc);for(const d of s.ds){let v;
        if(d.meta.t==='array'){const dims=d.dims.map(x=>x?num(this.ev(x,sc)):null);const mk=(k,init)=>{
            if(typeof init==='string'&&k===dims.length-1){const L=dims[k]??init.length+1;const a=new Array(L).fill(0);for(let i=0;i<init.length&&i<L;i++)a[i]=init.charCodeAt(i);a.et='char';a.__n=d.name;return a;}
            const L=dims[k]??(init?init.length:0);const a=new Array(L);a.et=k===dims.length-1?d.meta.et:null;a.__n=d.name;
            for(let i=0;i<L;i++){if(k<dims.length-1)a[i]=mk(k+1,init?init[i]:undefined);else a[i]=init?(i<init.length?conv(init[i],{t:d.meta.et}):0):(glob?0:undefined);}return a;};
          const init=d.init?(d.init.k==='str'?d.init.v:this.ev(d.init,sc)):null;v=mk(0,init);}
        else if(d.meta.t==='struct'){v=d.init?Object.assign({},this.ev(d.init,sc)):{};if(Array.isArray(v))v={};}
        else v=d.init?conv(this.ev(d.init,sc),d.meta):(glob?0:undefined);
        sc.meta[d.name]=d.meta;sc.vals[d.name]=v;}return;}
    case 'expr':this.tick(s.line,sc);this.ev(s.e,sc);return;
    case 'if':this.tick(s.line,sc);if(truthy(this.ev(s.c,sc)))return this.exec(s.a,sc);else if(s.b)return this.exec(s.b,sc);return;
    case 'while':for(;;){this.tick(s.line,sc);if(!truthy(this.ev(s.c,sc)))return;const r=this.exec(s.body,sc);if(r===BRK)return;if(r&&r.k==='ret')return r;}
    case 'do':for(;;){const r=this.exec(s.body,sc);if(r===BRK)return;if(r&&r.k==='ret')return r;this.tick(s.line,sc);if(!truthy(this.ev(s.c,sc)))return;}
    case 'for':{const f=new Scope(sc,sc.fn);f.vals.__n='';f.vals.__meta=f.meta;const fi=this.frames.length-1;const prev=this.curScope[fi];this.curScope[fi]=f;
      try{if(s.init){if(s.init.k==='decl')this.exec(s.init,f);else{this.tick(s.line,f);this.ev(s.init.e,f);}}
        for(;;){this.tick(s.line,f);if(s.c&&!truthy(this.ev(s.c,f)))return;const r=this.exec(s.body,f);if(r===BRK)return;if(r&&r.k==='ret')return r;if(s.s)this.ev(s.s,f);}}
      finally{this.curScope[fi]=prev;}}
    case 'ret':this.tick(s.line,sc);return {k:'ret',v:s.e?this.ev(s.e,sc):undefined};
    case 'brk':return BRK;
    case 'cnt':return CNT;
  } this.fail('neznámý příkaz',s.line);}
}
function snapVal(v){if(v===undefined||v===null||typeof v!=='object')return v;if(isD(v)||isP(v))return v;if(Array.isArray(v)){const c=v.map(snapVal);c.__n=v.__n;c.__ref=v;return c;}const o={};for(const k of Object.keys(v))o[k]=v[k];o.__ref=v;return o;}
Machine.prototype.curScope=null;
function compile(src,opt){return parse(src,opt);}
function run(src,opt={}){const prog=typeof src==='string'?parse(src,opt):src;const M=new Machine(prog,opt);M.curScope=[];return M;}
function machine(prog,opt={}){const M=new Machine(prog,opt);M.curScope=[];return M;}
// zavolá funkci programu s JS argumenty
Machine.prototype.callFn=function(name,args){const f=this.prog.funcs[name];if(!f)this.fail('v kódu chybí funkce '+name);return this.invoke(f,args,f.line);};
// rozdělí blank „hlavička for“ na části
return {CErr,Dbl,Ptr,isD,isP,lex,parse,compile,run,machine,show,num,truthy,oid,resetIds(){OBJID=new WeakMap();objN=0;}};
})();
if(typeof module!=='undefined')module.exports=MiniC;

/* ===== IZP studijní jádro: navigace, krokování, kvíz, zvýraznění C, doplňování kódu, krokovač, generátor ===== */
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
function rnd(a,b){return Math.floor(Math.random()*(b-a+1))+a;}
function pick(a){return a[rnd(0,a.length-1)];}
function shuffle(a){for(let i=a.length-1;i>0;i--){const j=rnd(0,i);[a[i],a[j]]=[a[j],a[i]];}return a;}
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
const showArr=a=>'{'+a.join(', ')+'}';
const BOOLS=v=>v?'true':'false';
const CS=str=>{const a=[...str].map(c=>c.charCodeAt(0));a.push(0);a.et='char';return a;};
const eqArr=(a,b)=>a.length===b.length&&Array.from(a).every((x,i)=>x===b[i]);

/* ---------- zvýraznění C ---------- */
const C_KW=new Set('if else while for do return break continue switch case default sizeof typedef struct enum const static goto'.split(' '));
const C_TY=new Set('int unsigned signed char short long float double void bool _Bool size_t uint64_t int64_t uint32_t FILE titem tlist tdata Matrix Item List Object tnode'.split(' '));
function hlC(src){const re=/(\/\/[^\n]*|\/\*[\s\S]*?\*\/)|("(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*')|(^[ \t]*#[^\n]*)|(\b\d+(?:\.\d+)?[uUlLfF]*\b|\b0x[0-9a-fA-F]+\b)|([A-Za-z_]\w*)(\s*\()?|([\s\S])/gm;
  let out='',m;while((m=re.exec(src))){
    if(m[1])out+='<span class="hc">'+esc(m[1])+'</span>';
    else if(m[2])out+='<span class="hs">'+esc(m[2])+'</span>';
    else if(m[3])out+='<span class="hp">'+esc(m[3])+'</span>';
    else if(m[4])out+='<span class="hn">'+esc(m[4])+'</span>';
    else if(m[5]){const w=m[5];const cls=C_KW.has(w)?'hk':C_TY.has(w)?'ht':(w==='NULL'||w==='true'||w==='false'||/^[A-Z][A-Z_0-9]+$/.test(w))?'hn':m[6]?'hf':'';out+=(cls?'<span class="'+cls+'">'+esc(w)+'</span>':esc(w))+(m[6]?esc(m[6]):'');}
    else out+=esc(m[7]);}
  return out;}
function codeBlock(src,opt={}){const lines=src.replace(/^\n+|\s+$/g,'').split('\n');const html=hlC(lines.join('\n'));
  return '<pre class="code'+(opt.cls?' '+opt.cls:'')+'">'+(opt.title?'<span class="ctitle">'+esc(opt.title)+'</span>':'')+'<code>'+html+'</code></pre>';}
function initCode(root){(root||document).querySelectorAll('script[type="text/x-c"]').forEach(s=>{const d=document.createElement('div');d.innerHTML=codeBlock(s.textContent,{title:s.dataset.title,cls:s.dataset.cls});s.replaceWith(d.firstChild);});}

/* ---------- navigace ---------- */
function initNav(){const ids=$$('nav.side a[href^="#"]').map(a=>a.getAttribute('href').slice(1));
  function onScroll(){let cur=ids[0];for(const id of ids){const s=document.getElementById(id);if(s&&s.getBoundingClientRect().top<140)cur=id;}
    $$('nav.side a, #mbar a').forEach(a=>a.classList.toggle('active',a.getAttribute('href')==='#'+cur));
    const h=document.documentElement,pr=$('#prog');if(pr)pr.style.width=(100*h.scrollTop/(h.scrollHeight-h.clientHeight||1))+'%';}
  document.addEventListener('scroll',onScroll,{passive:true});onScroll();
  window.addEventListener('beforeprint',()=>$$('details').forEach(d=>d.open=true));}

/* ---------- řešené příklady po krocích ---------- */
function initSteps(root){(root||document).querySelectorAll('.steps').forEach(box=>{if(box.dataset.ok)return;box.dataset.ok=1;
  const steps=[...box.querySelectorAll('.step')];let i=0;steps.forEach((s,k)=>s.dataset.n=k+1);if(steps.length)steps[steps.length-1].classList.add('final');
  const ctrl=document.createElement('div');ctrl.className='ctrl';
  const next=document.createElement('button');next.className='primary';next.textContent='Další krok';
  const all=document.createElement('button');all.textContent='Ukázat vše';
  const reset=document.createElement('button');reset.className='ghost';reset.textContent='Od začátku';
  const cnt=document.createElement('span');cnt.className='muted';cnt.style.cssText='font-size:14px;align-self:center;margin-left:auto';
  ctrl.append(next,all,reset,cnt);box.appendChild(ctrl);
  const upd=()=>{steps.forEach((s,k)=>s.classList.toggle('on',k<i));next.disabled=i>=steps.length;cnt.textContent=i+' / '+steps.length;};
  next.onclick=()=>{i=Math.min(i+1,steps.length);upd();};all.onclick=()=>{i=steps.length;upd();};reset.onclick=()=>{i=0;upd();};upd();});}

/* ---------- kvíz ---------- */
function initQuiz(box,Q,scoreEl){let score=0,done=0;
  box.innerHTML=Q.map((q,i)=>`<div class="qitem"><div><b>${i+1}.</b> ${q.q}</div>${q.code?codeBlock(q.code):''}<div class="opts">${q.o.map((o,j)=>`<button class="opt" data-q="${i}" data-j="${j}">${o}</button>`).join('')}</div><div class="expl">${q.e}</div></div>`).join('');
  box.querySelectorAll('.opt').forEach(b=>b.onclick=()=>{const q=Q[+b.dataset.q],it=b.closest('.qitem');if(it.dataset.done)return;it.dataset.done=1;done++;
    const ok=+b.dataset.j===q.a;if(ok)score++;b.classList.add(ok?'right':'wrong');it.querySelectorAll('.opt')[q.a].classList.add('right');it.querySelector('.expl').classList.add('on');
    if(scoreEl)scoreEl.textContent='Skóre: '+score+' / '+done+(done===Q.length?(score===Q.length?' · výborně!':' · chyby si projdi v sekci Časté chyby'):'');});
  if(scoreEl)scoreEl.textContent='Skóre: 0 / 0';}

/* ---------- doplňování kódu (kontrola spuštěním v MiniC) ---------- */
let FILLN=0;
function Fill(host,spec){const id='f'+(++FILLN);const B=spec.blanks||[];let checks=0,solShown=false,recorded=false,hintN=0,everAll=false;
  const HINTS=spec.hints||(spec.hint?[spec.hint]:[]);
  const record=(ok)=>{if(recorded||!spec._key)return;recorded=true;IZPStore.result(spec._key,{ok,checks,sol:solShown,hints:hintN});};
  const parts=spec.code.replace(/^\n+|\s+$/g,'').split(/⟦(\d+)⟧/);
  let html='';for(let i=0;i<parts.length;i++){if(i%2===0){html+=hlC(parts[i]);continue;}const k=+parts[i],b=B[k];
    if(b.area)html+=`<textarea class="blank area" data-b="${k}" rows="${b.rows||5}" spellcheck="false" placeholder="${esc(b.ph||'// sem napiš kód')}">${esc(b.init||'')}</textarea>`;
    else{const w=Math.max(b.w||0,(b.sol||'').length+2,4);html+=`<input class="blank" data-b="${k}" spellcheck="false" autocomplete="off" style="width:${w+1}ch" placeholder="${esc(b.ph||'')}">`;}}
  const head=`<div class="fhead">${spec.lvl?`<span class="lvl l${spec.lvl}">${['','základ','zkouška','těžší'][spec.lvl]}</span>`:''}<b>${spec.title||'Doplň kód'}</b>${spec.pts?` <span class="badge">${spec.pts} b</span>`:''}${spec.src?` <span class="badge src">${spec.src}</span>`:''}</div>`;
  host.classList.add('fill');
  host.innerHTML=head+(spec.task?`<div class="ftask">${spec.task}</div>`:'')+`<pre class="code fillcode"><code>${html}</code></pre>
   <div class="ctrl"><button class="primary" data-a="check" title="Ctrl+Enter">Zkontrolovat (spustit testy)</button>${HINTS.length?`<button data-a="hint">Nápověda${HINTS.length>1?' 1/'+HINTS.length:''}</button>`:''}<button data-a="sol">Ukázat řešení</button><button class="ghost" data-a="clr">Vymazat</button>${spec._key?'<span class="fstat"></span>':''}</div>
   <div class="fres"></div><div class="fhint" hidden></div><div class="fnudge" hidden></div><div class="fsol" hidden></div>`;
  const fst=host.querySelector('.fstat');const paintStat=()=>{if(!fst)return;const r=IZPStore.get(spec._key);fst.className='fstat '+IZPStore.state(r);fst.textContent=IZPStore.label(r);fst.title=IZPStore.tip(r);};paintStat();
  const res=host.querySelector('.fres');
  host.querySelectorAll('textarea.blank').forEach(t=>editorKeys(t,()=>check()));
  host.querySelectorAll('input.blank').forEach(t=>t.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();check();}}));
  function values(){return [...host.querySelectorAll('.blank')].sort((a,b)=>a.dataset.b-b.dataset.b).map(x=>x.value);}
  function clean(v,k){let s=v.trim();const before=(parts[2*k]||'').trimEnd();const w=(before.match(/(\w+)$/)||[])[1];
    if(!B[k].area){s=s.replace(/;\s*$/,'');if(w==='return')s=s.replace(/^return\s+/,'');}return s;}
  function build(vals){let s='';for(let i=0;i<parts.length;i++)s+=i%2===0?parts[i]:vals[+parts[i]];return s;}
  function check(){const raw=values();const vals=raw.map(clean);if(spec.blanks.some(b=>b.init)&&raw.every((v,i)=>v.trim()===(B[i].init||'').trim())&&!spec.allowInit){res.innerHTML='<div class="tres warn">Kód je zatím beze změny. Najdi chybu a oprav ji přímo v poli.</div>';return;}
    const empty=vals.map((v,i)=>v===''?i:-1).filter(i=>i>=0);
    if(empty.length){res.innerHTML=`<div class="tres warn">Vyplň všechna pole (${empty.length} ${empty.length===1?'zbývá':'zbývají'}).</div>`;return;}
    for(const [tok,why] of Object.entries(spec.forbid||{})){const re=/^\w+$/.test(tok)?new RegExp('\\b'+tok+'\\b'):new RegExp(tok.replace(/[?*+()[\]{}.|^$\\]/g,'\\$&'));
      if(vals.some(v=>re.test(v.replace(/"(?:\\.|[^"\\])*"/g,'""')))){res.innerHTML=`<div class="tres bad">Zadání zakazuje ${why}. Přepiš řešení bez něj.</div>`;return;}}
    const pre=spec.prelude?spec.prelude.replace(/\s+$/,'')+'\n':'';const off=pre?pre.split('\n').length-1:0;
    let R;try{const prog=MiniC.parse(pre+build(vals),{types:spec.types||[]});
      R={prog,user:build(vals),pre,types:spec.types||[],call(name,args,o={}){const M=MiniC.machine(prog,o);let r,err=null;try{r=M.callFn(name,args);}catch(e){if(e.exit!==undefined)r=undefined;else if(e instanceof MiniC.CErr)err=e.message+(e.cline?` (řádek ${e.cline-off})`:'');else throw e;}return {r,out:M.out,err:M.err,error:err,M};}};}
    catch(e){if(!(e instanceof MiniC.CErr))throw e;res.innerHTML=`<div class="tres bad"><b>Kód nejde přeložit:</b> ${esc(e.message)}${e.cline?` (řádek ${e.cline-off})`:''}.<div class="muted" style="font-weight:400;font-size:14px;margin-top:4px">Kontrolu provádí zjednodušený interpret C. Pokud jsi přesvědčený, že je zápis správně, porovnej ho s tlačítkem „Ukázat řešení“.</div></div>`;return;}
    const out=[];let ok=0;
    for(const t of spec.tests){let r;try{r=t(R);}catch(e){r=[false,'chyba testu: '+esc(e.message)];}
      if(!Array.isArray(r))r=[r.ok,r.msg];out.push(r);if(r[0])ok++;}
    const all=ok===out.length;
    res.innerHTML=`<div class="tres ${all?'good':'bad'}">${all?'✓ Všechny testy prošly ('+ok+'/'+out.length+')':'Prošlo '+ok+' z '+out.length+' testů'}</div><ul class="tlist">${out.map(r=>`<li class="${r[0]?'ok':'bad'}">${r[0]?'✓':'✗'} ${r[1]}</li>`).join('')}</ul>${all&&spec.after?`<div class="box tip"><div class="lbl">Ke zkoušce</div>${spec.after}</div>`:''}`;
    checks++;if(all){everAll=true;record(true);}else if(spec._key)IZPStore.tried(spec._key);paintStat();
    if(spec.onResult)spec.onResult(all,ok,out.length);}
  function showSol(force){const box=host.querySelector('.fsol');if(!box.hidden){box.hidden=true;return;}
    const nd=host.querySelector('.fnudge');
    if(!force&&checks===0&&!spec.noNudge){nd.hidden=false;nd.innerHTML='<div class="box tip"><div class="lbl">Nejdřív pokus</div>Zkus napsat aspoň kostru a spustit testy. Vybavování z hlavy, i neúspěšné, si mozek zapamatuje mnohem líp než přečtené řešení.'+(HINTS.length?' Můžeš si vzít nápovědu.':'')+'<div class="ctrl" style="margin-top:8px"><button data-a="try">Zkusím to</button><button class="ghost" data-a="force">Ukázat řešení přesto</button></div></div>';return;}
    nd.hidden=true;if(!everAll){solShown=true;record(false);paintStat();}
    let s='';for(let i=0;i<parts.length;i++)s+=i%2===0?hlC(parts[i]):'<mark>'+hlC(B[+parts[i]].sol)+'</mark>';
    box.innerHTML=`<div class="lbl" style="color:var(--postup);font-weight:700;font-size:12.5px;letter-spacing:.08em;text-transform:uppercase;margin:10px 0 4px">Vzorové řešení</div><pre class="code"><code>${s}</code></pre>${spec.expl?`<div class="fexpl">${spec.expl}</div>`:''}${stepsHTML(spec)}<button class="ghost" data-a="ins">Vložit řešení do polí</button>`;box.hidden=false;
    box.querySelector('[data-a=ins]').onclick=()=>{host.querySelectorAll('.blank').forEach(x=>x.value=B[+x.dataset.b].sol);};}
  host.querySelector('.ctrl').onclick=e=>{const a=e.target.dataset.a;if(a==='check')check();else if(a==='sol')showSol();else if(a==='hint'){const h=host.querySelector('.fhint');if(hintN<HINTS.length){hintN++;h.innerHTML=HINTS.slice(0,hintN).map((x,i)=>`<div class="box tip"><div class="lbl">Nápověda${HINTS.length>1?' '+(i+1):''}</div>${x}</div>`).join('');h.hidden=false;
      const hb=e.target;if(hintN<HINTS.length)hb.textContent='Nápověda '+(hintN+1)+'/'+HINTS.length;else{hb.textContent='Nápověda';hb.disabled=HINTS.length>1;}}else h.hidden=!h.hidden;}else if(a==='clr'){host.querySelectorAll('.blank').forEach(x=>x.value=B[+x.dataset.b].init||'');res.innerHTML='';}};
  host.querySelector('.fnudge').onclick=e=>{const a=e.target.dataset.a;if(a==='try'){e.currentTarget.hidden=true;const f=host.querySelector('.blank');if(f)f.focus();}else if(a==='force')showSol(true);};
  if(B.length===1&&B[0].init){host.querySelector('.blank').value=B[0].init;}
  return {check,values,host,showSol:()=>showSol(true)};}
/* postup krok za krokem a typická chyba u úlohy (data z tools/src/reseni_NN.js) */
function stepsHTML(spec){let h='';
  if(spec.steps&&spec.steps.length)h+=`<details class="fsteps" open><summary>Postup krok za krokem</summary><ol class="kroky">${spec.steps.map(x=>`<li>${x}</li>`).join('')}</ol></details>`;
  if(spec.chyba)h+=`<div class="box past"><div class="lbl">Typická chyba</div>${spec.chyba}</div>`;
  if(spec.papir)h+=`<div class="box postup"><div class="lbl">Na papíře za plné body</div>${spec.papir}</div>`;
  return h;}
const FILLS={};
function initFills(){(window.FILL_SPECS||[]).forEach(s=>{const h=document.getElementById(s.id);if(PAGE_CH()&&!s._key)s._key='IZP/'+PAGE_CH()+'/'+s.id;if(h)FILLS[s.id]=Fill(h,s);});}
/* editor: Tab, Shift+Tab, automatické odsazení, Ctrl+Enter = kontrola */
function editorKeys(t,onRun){t.addEventListener('keydown',e=>{const v=t.value,s=t.selectionStart,en=t.selectionEnd;
  const ls=v.lastIndexOf('\n',s-1)+1;
  if(e.key==='Enter'&&(e.ctrlKey||e.metaKey)){e.preventDefault();onRun&&onRun();return;}
  if(e.key==='Tab'){e.preventDefault();if(e.shiftKey){const m=/^ {1,4}/.exec(v.slice(ls));if(m){t.value=v.slice(0,ls)+v.slice(ls+m[0].length);t.selectionStart=t.selectionEnd=Math.max(ls,s-m[0].length);}}
    else{t.value=v.slice(0,s)+'    '+v.slice(en);t.selectionStart=t.selectionEnd=s+4;}return;}
  if(e.key==='Enter'&&!e.shiftKey){const line=v.slice(ls,s);let ind=(/^[ \t]*/.exec(line)||[''])[0];if(/[{(]\s*$/.test(line))ind+='    ';
    e.preventDefault();let ins='\n'+ind;let after='';if(/\{\s*$/.test(line)&&v.slice(en,en+1)==='}')after='\n'+ind.slice(4);t.value=v.slice(0,s)+ins+after+v.slice(en);t.selectionStart=t.selectionEnd=s+ins.length;return;}
  if(e.key==='}'){const line=v.slice(ls,s);if(/^ {4,}$/.test(line)){e.preventDefault();t.value=v.slice(0,s-4)+'}'+v.slice(en);t.selectionStart=t.selectionEnd=s-3;}}});}
let _PAGE_CH;function PAGE_CH(){if(_PAGE_CH!==undefined)return _PAGE_CH;const sc=document.querySelector('script[data-page]');const m=sc&&/IZP\/(\d\d)/.exec(sc.dataset.page||'');return _PAGE_CH=m?m[1]:null;}

/* ---------- testovací pomocníci ---------- */
const T={
  arr(fn,args,idx,expect,label){return R=>{const a=args.map(x=>Array.isArray(x)?x.slice():x);const r=R.call(fn,a);if(r.error)return [false,label+' → běhová chyba: '+esc(r.error)];
    const got=a[idx].slice(0,expect.length);return [eqArr(got,expect),label+' → '+(eqArr(got,expect)?esc(showArr(got)):'dostal jsem '+esc(showArr(got))+', čekal jsem '+esc(showArr(expect)))];};},
  ret(fn,args,expect,label,show){return R=>{const r=R.call(fn,args.map(x=>Array.isArray(x)?x.slice():x));if(r.error)return [false,label+' → běhová chyba: '+esc(r.error)];
    const v=MiniC.isD(r.r)?r.r.v:r.r;const ok=typeof expect==='function'?expect(v):v===expect;const sh=show||(x=>x===null?'NULL':x===undefined?'nic (chybí return?)':String(x));
    return [ok,label+' → '+(ok?esc(sh(v)):'vrátila '+esc(sh(v))+', správně je '+esc(typeof expect==='function'?'jinak':sh(expect)))];};},
  out(fn,args,expect,label){return R=>{const r=R.call(fn,args);if(r.error)return [false,label+' → běhová chyba: '+esc(r.error)+(r.out?' (dosavadní výstup „'+esc(r.out)+'“)':'')];
    const norm=s=>s.replace(/[ \t]+\n/g,'\n').replace(/\s+$/,'');const ok=norm(r.out)===norm(expect);
    return [ok,label+' → '+(ok?'vypsala „'+esc(r.out.trim())+'“':'vypsala „'+esc(r.out)+'“, správně je „'+esc(expect)+'“')];};},
};

/* ---------- krokovač kódu (zásobník, pole, ukazatele, halda) ---------- */
function Tracer(host,spec){
  const src=spec.code.replace(/^\n+|\s+$/g,'');const lines=src.split('\n');
  let snaps=[],err=null,ret;
  try{const prog=MiniC.parse(src,{types:spec.types||[]});const M=MiniC.machine(prog,{trace:true});MiniC.resetIds();
    try{ret=M.callFn(spec.fn||'main',spec.args?spec.args():[]);}catch(e){if(!(e instanceof MiniC.CErr))throw e;err=e;const last=M.trace[M.trace.length-1];M.trace.push({line:e.cline,frames:last?last.frames:[],out:M.out,err:e.message});}
    snaps=M.trace.map(s=>render(s));}
  catch(e){host.innerHTML='<div class="tres bad">Chyba v ukázce: '+esc(e.message)+'</div>';return;}
  function valHTML(v,meta,name,snap,allVars){
    if(v===undefined)return '<span class="unk">? (neinicializováno)</span>';
    if(Array.isArray(v)){if(v.length&&Array.isArray(v[0]))return '<table class="mtx">'+v.map((r,i)=>'<tr><th>['+i+']</th>'+r.map(x=>'<td>'+esc(MiniC.show(x))+'</td>').join('')+'</tr>').join('')+'</table>';
      const tags={};for(const [n2,v2] of allVars){if(MiniC.isP(v2)&&v2.base===v.__ref){(tags[v2.key]=tags[v2.key]||[]).push(n2);}}
      if(spec.idx&&spec.idx[name])for(const [n2,v2] of allVars){if(spec.idx[name].includes(n2)&&typeof v2==='number'){(tags[v2]=tags[v2]||[]).push(n2);}}
      const hp=meta&&meta.t==='ptr';
      return (hp?'<span class="muted" style="font-size:12px">→ '+(v.__n&&v.__n!==name?'pole '+esc(v.__n):'blok paměti')+': </span>':'')+'<span class="cells">'+[...v.keys()].map(i=>'<span class="cell"><i>'+i+'</i><b>'+(v[i]===undefined?'?':esc(MiniC.show(v[i])))+'</b>'+(tags[i]?'<u>'+tags[i].join(', ')+'</u>':'')+'</span>').join('')+Object.keys(tags).filter(k=>+k<0||+k>=v.length).map(k=>'<span class="cell end"><i>'+k+'</i><b>·</b><u>'+tags[k].join(', ')+'</u></span>').join('')+'</span>';}
    if(v&&typeof v==='object'&&!MiniC.isD(v)&&!MiniC.isP(v)){const o=v.__ref||v;if(meta&&meta.t==='struct')return esc(MiniC.show(v).replace(/^#\d+ /,''));return '<span class="ptr">→ #'+MiniC.oid(o)+'</span>';}
    return esc(MiniC.show(v));}
  function render(s){
    const heap=s.heap||[];
    const fr=s.frames.map((f,i)=>`<div class="frame${i===s.frames.length-1?' top':''}"><div class="fn">${esc(f.fn)}()</div>${f.vars.length?'<table>'+f.vars.map(([n,v,m])=>`<tr data-v="${esc(f.fn+i+n)}"><td>${esc(n)}</td><td>${valHTML(v,m,n,s,f.vars)}</td></tr>`).join('')+'</table>':'<div class="muted" style="font-size:13px">zatím žádné proměnné</div>'}</div>`).reverse().join('');
    const hp=heap.length?`<div class="heap"><div class="lbl2">Halda (struktury)</div>${heap.map(h=>`<div class="node${h.freed?' freed':''}"><b>#${h.id}${h.freed?' (uvolněno)':''}</b>${h.fields.map(([k,v])=>`<span>${esc(k)}: ${esc(v)}</span>`).join('')}</div>`).join('')}</div>`:'';
    return {line:s.line,html:fr,hp,out:s.out,err:s.err,end:s.end,ret:s.ret};}
  const N=snaps.length;let i=0;
  host.classList.add('tracer');
  host.innerHTML=`${spec.title?`<div class="fhead"><b>${spec.title}</b></div>`:''}${spec.task?`<div class="ftask">${spec.task}</div>`:''}
  <div class="tgrid"><pre class="code tcode"><code>${lines.map((l,k)=>`<span class="ln" data-l="${k+1}"><i>${k+1}</i>${hlC(l)||' '}</span>`).join('')}</code></pre>
  <div class="tside"><div class="lbl2">Zásobník (nahoře právě běžící funkce)</div><div class="stack"></div><div class="heapw"></div><div class="lbl2">Výstup programu</div><pre class="tout"></pre><div class="tnote"></div></div></div>
  <div class="ctrl"><button data-a="first">⏮</button><button data-a="prev">◀ Zpět</button><button class="primary" data-a="next">Krok ▶</button><button data-a="last">⏭</button><input type="range" min="0" max="${Math.max(0,N-1)}" value="0" aria-label="Krok"><span class="muted tcount"></span></div>`;
  const stack=host.querySelector('.stack'),heapw=host.querySelector('.heapw'),out=host.querySelector('.tout'),note=host.querySelector('.tnote'),rng=host.querySelector('input[type=range]'),cnt=host.querySelector('.tcount');
  function show(){const s=snaps[i];if(!s)return;host.querySelectorAll('.ln').forEach(l=>l.classList.toggle('cur',+l.dataset.l===s.line));
    stack.innerHTML=s.html;heapw.innerHTML=s.hp;out.textContent=s.out||'';
    if(i>0){const prev=snaps[i-1];const pm={};const d=document.createElement('div');d.innerHTML=prev.html;d.querySelectorAll('tr[data-v]').forEach(r=>pm[r.dataset.v]=r.children[1].innerHTML);
      stack.querySelectorAll('tr[data-v]').forEach(r=>{if(r.dataset.v in pm&&pm[r.dataset.v]!==r.children[1].innerHTML)r.classList.add('chg');if(!(r.dataset.v in pm))r.classList.add('new');});}
    note.innerHTML=s.err?`<div class="tres bad">Program spadl na řádku ${s.line}: ${esc(s.err)}</div>`:s.end?`<span class="muted">Konec funkce${s.ret!==undefined?', vrací <b>'+esc(MiniC.show(s.ret))+'</b>':''}.</span>`:(spec.notes&&spec.notes[s.line]?`<div class="tnotebox">${spec.notes[s.line]}</div>`:'<span class="muted">Zvýrazněný řádek se provede při dalším kroku.</span>');
    rng.value=i;cnt.textContent='krok '+(i+1)+' / '+N;
    const cur=host.querySelector('.ln.cur');if(cur){const pre=host.querySelector('.tcode');const t=cur.offsetTop-pre.clientHeight/2;if(cur.offsetTop<pre.scrollTop||cur.offsetTop>pre.scrollTop+pre.clientHeight-30)pre.scrollTop=t;}}
  host.querySelector('.ctrl').onclick=e=>{const a=e.target.dataset.a;if(!a)return;if(a==='next')i=Math.min(N-1,i+1);if(a==='prev')i=Math.max(0,i-1);if(a==='first')i=0;if(a==='last')i=N-1;show();};
  rng.oninput=()=>{i=+rng.value;show();};show();}
function initTracers(){(window.TRACE_SPECS||[]).forEach(s=>{const h=document.getElementById(s.id);if(h)Tracer(h,s);});}

/* ---------- generátor úloh ---------- */
function Gen(host,types){let cur=null,streak=0,sel=null;
  host.classList.add('gen');
  host.innerHTML=`<div class="row gtypes"><button class="typebtn sel" data-t="">Náhodně</button>${types.map((t,i)=>`<button class="typebtn" data-t="${i}">${t.name}</button>`).join('')}</div>
    <div class="gbody"></div><div class="row"><button id="" class="primary" data-a="new">Nová úloha →</button><span class="muted" style="margin-left:auto">série správně: <span class="streak">0</span></span></div>`;
  const body=host.querySelector('.gbody'),st=host.querySelector('.streak');
  host.querySelector('.gtypes').onclick=e=>{const b=e.target.closest('.typebtn');if(!b)return;host.querySelectorAll('.typebtn').forEach(x=>x.classList.toggle('sel',x===b));sel=b.dataset.t===''?null:+b.dataset.t;make();};
  host.querySelector('[data-a=new]').onclick=make;
  function done(ok){if(ok)streak++;else streak=0;st.textContent=streak;}
  function make(){const t=sel===null?pick(types):types[sel];cur=t.make();
    body.innerHTML=`<div class="muted" style="font-size:13px;margin:6px 0">${t.name}</div>`;
    if(cur.fill){const d=document.createElement('div');body.appendChild(d);let first=true;Fill(d,Object.assign({},cur.fill,{_key:cur.fill._key||(PAGE_CH()?'IZP/'+PAGE_CH()+'/g:'+t.name:undefined),onResult(all){if(first){first=false;done(all);}}}));return;}
    if(cur.trace){const d=document.createElement('div');body.appendChild(d);Tracer(d,cur.trace);}
    const box=document.createElement('div');box.innerHTML=`<div class="task">${cur.html}</div>${cur.code?codeBlock(cur.code):''}
      <div class="ans">${cur.answers.map((a,i)=>`<label>${a.label} <input type="text" data-i="${i}" spellcheck="false" autocomplete="off" style="width:${a.w||10}ch"></label>`).join('')}</div>
      <div class="row"><button class="primary" data-a="chk">Zkontrolovat</button><button data-a="sol">Ukázat postup</button></div><div class="fb"></div><div class="gsol" hidden>${cur.sol||''}</div>`;
    body.appendChild(box);let first=true;
    box.querySelectorAll('input').forEach(x=>x.addEventListener('keydown',e=>{if(e.key==='Enter')chk();}));
    function chk(){const res=cur.answers.map((a,i)=>{const v=box.querySelector(`input[data-i="${i}"]`).value;const n=normAns(v);const ok=a.check?a.check(v,n):a.accept.map(normAns).includes(n);return ok;});
      const all=res.every(x=>x);box.querySelector('.fb').innerHTML=all?'<span class="ok">✓ Správně</span>':`<span class="bad">✗ ${res.filter(x=>!x).length===res.length?'Nesprávně':'Některé odpovědi nesedí: '+res.map((x,i)=>x?'':cur.answers[i].label).filter(Boolean).join(', ')}</span>`;
      box.querySelectorAll('input').forEach((x,i)=>{x.classList.toggle('okin',res[i]);x.classList.toggle('badin',!res[i]);});
      if(first){first=false;done(all);}if(!all&&cur.showOnFail!==false){}}
    box.querySelector('[data-a=chk]').onclick=chk;box.querySelector('[data-a=sol]').onclick=()=>{const g=box.querySelector('.gsol');g.hidden=!g.hidden;if(first){first=false;done(false);}};
    initCode(box);}
  make();}
function normAns(s){return String(s).trim().toLowerCase().replace(/^["'„“]|["'„“]$/g,'').replace(/\s+/g,' ').replace(/\s*([,;{}()\[\]])\s*/g,'$1').replace(/;$/,'');}

/* ---------- seřazení kroků (ladění) ---------- */
function Order(host,spec){let seq=[];host.classList.add('order');
  host.innerHTML=`${spec.task?`<div class="ftask">${spec.task}</div>`:''}<div class="olist">${spec.items.map((t,i)=>`<button class="oitem" data-i="${i}"><span class="onum"></span><span>${t}</span></button>`).join('')}</div>
   <div class="row"><button class="primary" data-a="eval">Porovnat se vzorem</button><button class="ghost" data-a="clr">Vymazat</button></div><div class="ores"></div>`;
  const upd=()=>{host.querySelectorAll('.oitem').forEach(b=>{const i=+b.dataset.i;const ks=seq.map((x,k)=>x===i?k+1:0).filter(Boolean);b.querySelector('.onum').textContent=ks.join(', ');b.classList.toggle('on',ks.length>0);});};
  host.querySelector('.olist').onclick=e=>{const b=e.target.closest('.oitem');if(!b)return;const i=+b.dataset.i;
    if(spec.multi&&e.shiftKey){seq.push(i);}else if(seq.includes(i)){if(spec.multi&&seq[seq.length-1]!==i){seq.push(i);}else seq.splice(seq.lastIndexOf(i),1);}else seq.push(i);upd();};
  host.querySelector('[data-a=clr]').onclick=()=>{seq=[];upd();host.querySelector('.ores').innerHTML='';};
  host.querySelector('[data-a=eval]').onclick=()=>{const m=spec.model;const used=new Set(m);
    const extra=[...new Set(seq)].filter(i=>!used.has(i)),missing=[...used].filter(i=>!seq.includes(i));
    host.querySelector('.ores').innerHTML=`<div class="tres ${!extra.length&&!missing.length?'good':'warn'}">${!extra.length&&!missing.length?'Vybral jsi správnou sadu aktivit. Porovnej ještě pořadí:':'Ve výběru jsou rozdíly: '+(extra.length?'navíc „'+extra.map(i=>spec.items[i]).join('“, „')+'“. ':'')+(missing.length?'chybí „'+missing.map(i=>spec.items[i]).join('“, „')+'“.':'')}</div>
      <ol class="omodel">${m.map(i=>`<li>${spec.items[i]}</li>`).join('')}</ol>${spec.expl?`<div class="fexpl">${spec.expl}</div>`:''}`;};
  upd();return {seq:()=>seq.slice(),evaluate:()=>host.querySelector('[data-a=eval]').click(),spec};}
function initOrders(){(window.ORDER_SPECS||[]).forEach(s=>{const h=document.getElementById(s.id);if(h)Order(h,s);});}

/* ---------- úložiště výsledků úloh: rozložené opakování (Leitnerovy přihrádky) ---------- */
const IZPStore=(()=>{const KEY='izp-ulohy-v1';const IV=[0,1,3,7,16,35];
  const day=t=>{const d=new Date(t||Date.now());return Math.floor((d.getTime()-d.getTimezoneOffset()*6e4)/864e5);};
  function load(){try{const d=JSON.parse(localStorage.getItem(KEY)||'{}');return d&&typeof d==='object'?d:{};}catch(e){return {};}}
  function save(d){try{localStorage.setItem(KEY,JSON.stringify(d));}catch(e){}}
  function get(id){return load()[id]||null;}
  function result(id,{ok,checks=1,sol=false,hints=0}){const d=load();const r=d[id]||{b:0,n:0,k:0};const t=day();
    r.n++;r.t=Date.now();
    if(ok&&!sol){r.k++;r.s=1;const easy=checks<=2&&hints<2;r.b=easy?Math.min(5,(r.b||0)+1):Math.max(1,Math.min(r.b||1,2));r.due=t+IV[r.b];}
    else{r.b=1;r.due=t;r.f=(r.f||0)+1;}
    delete r.tr;d[id]=r;save(d);
    const L=d.__log||(d.__log={});L[t]=(L[t]||0)+1;const ks=Object.keys(L).sort();while(ks.length>60)delete L[ks.shift()];save(d);
    try{window.dispatchEvent(new CustomEvent('izp-result',{detail:{id,ok,sol,r}}));}catch(e){}}
  function tried(id){const d=load();const r=d[id]||{b:0,n:0,k:0};if(!r.s&&!r.n){r.tr=1;d[id]=r;save(d);}}
  function state(r){if(!r)return 'new';if(r.b>=3)return 'master';if(r.s&&r.b>=1&&!(r.due<=day()&&r.f&&r.b<=1))return r.b>=2?'good':'ok';if(r.n||r.tr)return 'tried';return 'new';}
  function label(r){return {new:'nová',tried:'rozpracovaná',ok:'vyřešená',good:'vyřešená 2×',master:'zvládnutá'}[state(r)];}
  function tip(r){if(!r)return 'Ještě jsi ji neřešil.';const d=r.due!==undefined?r.due-day():null;return `Pokusů ${r.n||0}, úspěšně ${r.k||0}. `+(d===null?'':d<=0?'K opakování dnes.':`Další opakování za ${d} ${d===1?'den':d<5?'dny':'dní'}.`);}
  function all(){return load();}
  function streak(){const L=load().__log||{};let s=0,t=day();if(!L[t])t--;while(L[t]){s++;t--;}return s;}
  function today(){const L=load().__log||{};return L[day()]||0;}
  function reset(prefix){const d=load();for(const k of Object.keys(d))if(k!=='__log'&&(!prefix||k.startsWith(prefix)))delete d[k];save(d);}
  return {get,result,tried,state,label,tip,all,day,streak,today,reset,IV,KEY};})();

/* ---------- sbírka úloh v kapitole ---------- */
const KIND={napis:'Napiš funkci',oprav:'Oprav chybu',dopln:'Doplň',cti:'Co vypíše'};
function Sbirka(host,specs,ch){if(!host||!specs||!specs.length)return;const pre='IZP/'+ch+'/';specs.forEach(s=>{if(!s._key)s._key=pre+s.id;});
  let flt='all',open=null;
  host.innerHTML=`<div class="sb-top"><div class="sb-stat"></div><div class="sb-flt" role="group" aria-label="Filtr úloh">
    <button class="pill sel" data-f="all">Vše</button><button class="pill" data-f="todo">Nevyřešené</button><button class="pill" data-f="due">K opakování</button>${[...new Set(specs.map(s=>s.kind||'napis'))].map(k=>`<button class="pill" data-f="k:${k}">${KIND[k]}</button>`).join('')}</div></div><ol class="sb-list"></ol>`;
  const list=host.querySelector('.sb-list'),stat=host.querySelector('.sb-stat');
  function st(s){return IZPStore.state(IZPStore.get(s._key));}
  function isDue(s){const r=IZPStore.get(s._key);return r&&r.due!==undefined&&r.due<=IZPStore.day();}
  function vis(s){if(flt==='all')return true;if(flt==='todo')return !['ok','good','master'].includes(st(s));if(flt==='due')return isDue(s);return (s.kind||'napis')===flt.slice(2);}
  function paint(){const solved=specs.filter(s=>['ok','good','master'].includes(st(s))).length,mast=specs.filter(s=>st(s)==='master').length,due=specs.filter(isDue).length;
    stat.innerHTML=`<b>${solved}</b> z ${specs.length} vyřešeno · <b>${mast}</b> zvládnuto${due?` · <span style="color:var(--tip)">${due} k opakování dnes</span>`:''}<div class="sb-bar"><i style="width:${100*solved/specs.length}%"></i><i class="m" style="width:${100*mast/specs.length}%"></i></div>`;
    list.querySelectorAll('.sb-row').forEach(r=>{const s=specs[+r.dataset.i];const x=st(s);r.querySelector('.sb-dot').className='sb-dot '+x;r.querySelector('.sb-dot').title=IZPStore.label(IZPStore.get(s._key));r.parentElement.hidden=!vis(s);});}
  list.innerHTML=specs.map((s,i)=>`<li><button class="sb-row" data-i="${i}" aria-expanded="false"><span class="sb-dot"></span><span class="sb-n">${i+1}</span><span class="sb-t">${s.title}</span><span class="sb-k k-${s.kind||'napis'}">${KIND[s.kind||'napis']}</span>${s.lvl?`<span class="lvl l${s.lvl}">${['','základ','zkouška','těžší'][s.lvl]}</span>`:''}${s.src?`<span class="badge src">${s.src}</span>`:''}</button><div class="sb-body" hidden></div></li>`).join('');
  function openRow(i){const li=list.children[i];if(open!==null&&open!==i){const o=list.children[open];o.querySelector('.sb-body').hidden=true;o.querySelector('.sb-body').innerHTML='';o.querySelector('.sb-row').setAttribute('aria-expanded','false');}
    const b=li.querySelector('.sb-body');if(!b.hidden&&open===i){b.hidden=true;b.innerHTML='';li.querySelector('.sb-row').setAttribute('aria-expanded','false');open=null;return;}
    open=i;b.hidden=false;li.querySelector('.sb-row').setAttribute('aria-expanded','true');const d=document.createElement('div');b.appendChild(d);Fill(d,Object.assign({},specs[i],{onResult(){paint();}}));
    const nx=document.createElement('div');nx.className='ctrl sb-next';nx.innerHTML='<button class="ghost" data-n="1">Další nevyřešená →</button>';b.appendChild(nx);
    nx.onclick=()=>{const k=specs.findIndex((s,j)=>j>i&&vis(s)&&!['ok','good','master'].includes(st(s)));const kk=k>=0?k:specs.findIndex((s,j)=>j!==i&&vis(s)&&!['ok','good','master'].includes(st(s)));if(kk>=0){openRow(kk);list.children[kk].scrollIntoView({block:'start',behavior:'smooth'});}else nx.innerHTML='<span class="ok">Všechny úlohy v tomto výběru máš vyřešené.</span>';};
    const ta=b.querySelector('.blank');if(ta&&matchMedia('(pointer:fine)').matches)setTimeout(()=>ta.focus({preventScroll:true}),50);}
  list.onclick=e=>{const r=e.target.closest('.sb-row');if(r)openRow(+r.dataset.i);};
  host.querySelector('.sb-flt').onclick=e=>{const b=e.target.closest('[data-f]');if(!b)return;flt=b.dataset.f;host.querySelectorAll('.sb-flt .pill').forEach(x=>x.classList.toggle('sel',x===b));paint();};
  window.addEventListener('izp-result',paint);window.addEventListener('storage',e=>{if(e.key===IZPStore.KEY)paint();});paint();
  const m=/^#u-(\w+)$/.exec(location.hash);if(m){const k=specs.findIndex(s=>s.id===m[1]);if(k>=0){openRow(k);setTimeout(()=>list.children[k].scrollIntoView({block:'start'}),60);}}}
function initSbirka(){const h=document.getElementById('sbirka-list');if(h&&window.SBIRKA)Sbirka(h,window.SBIRKA,PAGE_CH()||'00');}

/* ---------- styly nových prvků (vkládá jádro, aby byly stejné na všech stránkách IZP) ---------- */
(function(){const css=`
.fstat{margin-left:auto;align-self:center;font-size:12.5px;padding:2px 10px;border-radius:99px;border:1px solid var(--line);color:var(--muted)}
.fstat.ok,.fstat.good{color:var(--postup);border-color:#2f4523}.fstat.master{color:#0f1117;background:var(--postup);border-color:var(--postup)}.fstat.tried{color:var(--tip);border-color:#4a3d25}
.fhint .box,.fnudge .box{margin:10px 0 0}
.fsteps{margin:12px 0 6px;border:1px solid var(--line);border-radius:12px;padding:8px 14px;background:var(--card)}.fsteps>summary{cursor:pointer;font-weight:700;color:var(--postup);font-size:12.5px;letter-spacing:.08em;text-transform:uppercase}
ol.kroky{margin:.4em 0 .2em;padding-left:1.5em}ol.kroky>li{margin:.5em 0;padding-left:.2em;line-height:1.55}ol.kroky>li::marker{color:var(--postup);font-weight:700}.fsol .box{margin:10px 0}
.pill{border-radius:99px;padding:5px 13px;font-size:14px}.pill.sel{background:var(--def);color:#0f1117;border-color:var(--def);font-weight:600}
.sb-top{display:flex;flex-direction:column;gap:10px;margin-bottom:12px}
.sb-flt{display:flex;flex-wrap:wrap;gap:6px}
.sb-stat{font-size:15px;color:var(--muted)}.sb-stat b{color:var(--text)}
.sb-bar{position:relative;height:6px;background:var(--line);border-radius:6px;margin-top:6px;overflow:hidden}.sb-bar i{position:absolute;left:0;top:0;bottom:0;background:#3d5a2a;border-radius:6px}.sb-bar i.m{background:var(--postup)}
.sb-list{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:6px}
.sb-row{width:100%;display:flex;align-items:center;gap:10px;flex-wrap:wrap;text-align:left;background:var(--card);border:1px solid var(--line);border-radius:12px;padding:10px 14px}
.sb-row:hover,.sb-row[aria-expanded=true]{border-color:var(--def);background:var(--card2)}
.sb-row .badge,.sb-row .lvl{margin:0}
.sb-n{font-weight:700;color:var(--muted);min-width:1.6em;text-align:right;font-size:14px}
.sb-t{font-weight:600;flex:1 1 220px}
.sb-k{font-size:12.5px;padding:2px 9px;border-radius:99px;border:1px solid var(--line);color:var(--muted)}
.sb-k.k-oprav{color:var(--past);border-color:#5a2a33}.sb-k.k-napis{color:var(--def);border-color:#2b3a5e}.sb-k.k-cti{color:var(--veta);border-color:#40305e}
.sb-dot{width:12px;height:12px;border-radius:50%;border:2px solid #4a5163;flex:none}
.sb-dot.tried{border-color:var(--tip);background:rgba(224,175,104,.25)}.sb-dot.ok,.sb-dot.good{border-color:var(--postup);background:rgba(158,206,106,.35)}.sb-dot.master{border-color:var(--postup);background:var(--postup)}
.sb-body{padding:4px 0 10px}.sb-body .fill{margin-top:8px}
.sb-next{margin-top:6px}
@media(max-width:700px){.sb-row{padding:10px}.sb-t{flex-basis:100%}}
`;const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);})();

function initAll(){initCode();initNav();initSteps();initFills();initSbirka();initTracers();initOrders();if(window.QUIZ)initQuiz($('#quiz'),window.QUIZ,$('#qscore'));if(window.GEN_TYPES)Gen($('#gen'),window.GEN_TYPES);if(window.PAGE_INIT)window.PAGE_INIT();}
document.addEventListener('DOMContentLoaded',initAll);

