"""Archiv zkoušek IDM: sestaví IDM/archiv_data.js ze zadání v trenažéru (BANK) a z postupů v kapitolách.
Spouštět z kořene repozitáře: python3 IDM/_gen/build_archiv.py   (potřebuje node na načtení BANK)."""
import os, re, json, subprocess, sys
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
from harvest import harvest

IDM = os.path.join(HERE, '..')
JS = r"""const s=require('fs').readFileSync(process.argv[1],'utf8');const a=s.indexOf('const BANK=[');const b=s.indexOf('];',a);
process.stdout.write(JSON.stringify(eval(s.slice(a+11,b+1))));"""
BANK = json.loads(subprocess.check_output(['node', '-e', JS, os.path.join(IDM, 'IDM_trenazer_zkousky.html')]))
H = harvest()

TYPES = {
 'mnrov': ('Množinové rovnice: najdi všechna X, Y', 3),
 'mnop': ('Operace s množinami, potenční množina', 2),
 'mndk': ('Důkaz množinové rovnosti', 3),
 'ind': ('Matematická indukce', 4),
 'rel': ('Skládání relací a konstrukce relací', 5),
 'vlast': ('Vlastnosti relace (R, I, S, A, T)', 6),
 'ekv': ('Ekvivalence, rozklad, zobrazení', 7),
 'svaz': ('Uspořádání, Hasseův diagram, svazy', 8),
 'grp': ('Grupoidy a vlastnosti operace', 9),
 'kong': ('Kongruence a izomorfismus', 10),
 'graf': ('Grafy: kostra, Dijkstra, rovinnost', 12),
}
HINT = {
 'mnrov': r'Rozděl prvky do přihrádek „jen $X$ / jen $Y$ / v obou“ a u každého prvku zjisti, kam ho podmínky pouštějí. Počet řešení je součin počtu možností.',
 'mnop': r'Nejdřív si vypiš, co jsou <b>prvky</b> každé množiny (číslo, množina, nebo dvojice?). Pak počítej zevnitř závorek ven.',
 'mndk': r'Vezmi libovolné $x$ a rozepiš „$x\in$ levá strana“ na výrokovou formuli. De Morganem a distributivitou ji uprav na „$x\in$ pravá strana“.',
 'ind': r'Napiš kostru (základ, IP, krok, závěr). Dosaď $n+1$ do posledního členu a spočítej, <b>kolik členů přibude</b>.',
 'rel': r'Skládání $R\circ S$: nejdřív $S$, pak $R$. Udělej si tabulku následníků každého prvku a skládej šipky.',
 'vlast': r'Projdi a) reflexivní, b) ireflexivní, c) symetrická, d) antisymetrická, e) tranzitivní. U „ano“ obecný důvod, u „ne“ jeden konkrétní protipříklad z dané množiny.',
 'ekv': r'Relace tvaru $f(a)=f(b)$ je vždy ekvivalence. Třídy rozkladu jsou vzory jednotlivých hodnot $f$.',
 'svaz': r'Nakresli Hasseův diagram (jen pokrytí). Pro svaz hledej u nesrovnatelných dvojic supremum a infimum, pro distributivitu podsvazy $N_5$ a $M_5$.',
 'grp': r'Sestav tabulku operace. Podgrupoidy hledej od idempotentů na diagonále, asociativitu vyvracej jednou trojicí, neutrální prvek je řádek i sloupec shodný se záhlavím.',
 'kong': r'Rozděl tabulku na bloky podle tříd: kongruence = v každém bloku výsledky z jedné třídy. U izomorfismu spáruj neutrální prvky a idempotenty.',
 'graf': r'Dijkstra: tabulka dočasných vzdáleností, vždy uzavři nejmenší. Kruskal: hrany podle vah, přeskoč ty, které uzavírají kružnici, skonči po $n-1$ hranách.',
}
TERM = {'0': 'předtermín', '1': 'řádný termín', '2': '1. opravný termín', '3': '2. opravný termín'}
DATE = {'24-1': '3. 1. 2024', '24-2': '15. 1. 2024', '24-3': '30. 1. 2024', '25-1': '3. 1. 2025', '25-2': '17. 1. 2025', '25-3': '31. 1. 2025',
        '26-0': '15. 12. 2025', '26-1': '13. 1. 2026', '26-2': '27. 1. 2026'}

# Pro každý příklad z písemky: typ a odkud vzít postup. use = [(část, kapitola, odznak, [indexy kroků] nebo None)]
# steps = vlastní kroky (s označením části), přidají se v pořadí podle 'order'.
D = {}
def P(pid, typ, use=(), steps=None, q=None, hint=None, order=None):
    D[pid] = dict(typ=typ, use=list(use), steps=steps or {}, q=q, hint=hint, order=order)

z = lambda e, n, suf='': f'zkouška {e}, př. {n}{suf}'
# 2024
P('24-1/P1', 'mnrov', [('', 3, z('24-1', 1), None)])
P('24-1/P2', 'ind', [('', 4, z('24-1', 2), None)])
P('24-1/P3', 'vlast', [('', 6, z('24-1', 3), None)])
P('24-1/P4', 'rel', [('', 5, z('24-1', 4), None)])
P('24-1/P5', 'grp', [('', 9, z('24-1', 5), None)])
P('24-1/P6', 'graf', [('b', 8, z('24-1', 6, 'b'), None)], steps={'a': [
  r"<b>Kruskal: seřaď hrany podle vah.</b> Váha 1: $AB$, $AD$, $BD$, $GI$. Váha 2: $AC$, $CF$, $CG$, $FG$, $FJ$, $HI$. Váha 3: $BE$, $CD$, $DE$, $DG$, $EG$, $HK$, $IK$. Váha 4: $FH$, $HJ$, $JK$. Váha 6: $EI$.",
  r"<b>Jedničky</b>: $AB$ ✓, $AD$ ✓, $BD$ ✗ (uzavřela by trojúhelník $ABD$), $GI$ ✓.",
  r"<b>Dvojky</b>: $AC$ ✓, $CF$ ✓, $CG$ ✓ (připojí $G$ i s $I$), $FG$ ✗ ($F$ a $G$ už jsou spojené přes $C$), $FJ$ ✓, $HI$ ✓ (připojí $H$).",
  r"<b>Trojky</b>: $BE$ ✓ (připojí $E$), $CD$, $DE$, $DG$, $EG$ ✗ (uvnitř jedné komponenty), $HK$ ✓ (připojí $K$). Teď je v kostře $10=n-1$ hran pro $11$ vrcholů, konec.",
  r"<b>Váha</b> $3\cdot1+5\cdot2+2\cdot3=19$. Do obrázku vyznač vybrané hrany a jejich pořadí, to se boduje."]},
  order=['a', 'b'])
P('24-2/P1', 'mnrov', [('', 3, z('24-2', 1), None)])
P('24-2/P2', 'mndk', [('', 3, z('24-2', 2), None)])
P('24-2/P3', 'vlast', [('', 6, z('24-2', 3), None)])
P('24-2/P4', 'svaz', [('', 8, z('24-2', 4), None)])
P('24-2/P5', 'kong', [('b', 10, z('24-2', 5, 'b'), None)], steps={'a': [
  r"<b>Ekvivalence z rozkladu</b>: $x\,R\,y$, právě když $x,y$ jsou ve stejné třídě. Každá třída $T$ dá všechny dvojice $T\times T$: diagonála $[a,a],\dots,[f,f]$ a navíc $[a,b],[b,a],[c,d],[d,c],[e,f],[f,e]$. Celkem $3\cdot2^2=12$ dvojic."]}, order=['a', 'b'])
P('24-2/P6', 'graf', [('b', 11, 'zkouška 24-2/6b, 25-1/7b', [0])], steps={'a': [
  r"<b>Start</b> $d(A)=0$, hotový $A$. Sousedé: $d(C)=3$, $d(D)=2$, $d(E)=1$.",
  r"<b>Hotový $E$ (1)</b>: $G=1+7=8$. <b>Hotový $D$ (2)</b>: $F=9$, $G=\min(8,\,2+2)=4$, $H=8$.",
  r"<b>Hotový $C$ (3)</b>: $F=\min(9,\,3+4)=7$. <b>Hotový $G$ (4)</b>: $B=16$ (dočasně), $H=\min(8,\,4+2)=6$, $J=10$.",
  r"<b>Hotový $H$ (6)</b>: $B=\min(16,\,15)=15$, $I=11$. <b>Hotový $F$ (7)</b>: $I=\min(11,\,7+2)=9$.",
  r"<b>Hotový $I$ (9)</b>: $B=\min(15,\,14)=14$, $K=11$. <b>Hotový $J$ (10)</b>: nic se nezlepší. <b>Hotový $K$ (11)</b>: $B=\min(14,\,13)=13$.",
  r"<b>Hotový $B$ (13)</b>, konec. Zpětně po předchůdcích $B\leftarrow K\leftarrow I\leftarrow F\leftarrow C\leftarrow A$: cesta $A-C-F-I-K-B$, délka $3+4+2+2+2=13$. Pozor: dočasné $d(B)$ se zlepšilo třikrát, proto se končí až po uzavření $B$."]},
  order=['a', 'b'])
P('24-3/P1', 'mnrov', [('', 3, z('24-3', 1), None)])
P('24-3/P2', 'ind', [('', 4, z('24-3', 2), None)])
P('24-3/P3', 'vlast', [('', 6, z('24-3', 3), None)])
P('24-3/P4', 'grp', [('', 9, z('24-3', 4), None)])
P('24-3/P5', 'ekv', [('', 7, z('24-3', 5), None)])
P('24-3/P6', 'svaz', [('', 8, z('24-3', 6), None)])
# 2025
P('25-1/P1', 'mnrov', [('', 3, z('25-1', 1), None)])
P('25-1/P2', 'mnop', steps={'': [
  r"<b>Prvky.</b> $A$: číslo $1$, množina $\{2\}$, dvojice $[1,2]$. $B$: číslo $2$, množina $\{1\}$, dvojice $[2,1]$. $C$: dvojice $[1,2]$ a čísla $1,2,3,4$. Rozlišuj $2$, $\{2\}$ a $[1,2]$: jsou to tři různé objekty.",
  r"<b>$A\setminus B$</b>: $1\notin B$, $\{2\}\notin B$ (v $B$ je číslo $2$, ne množina), $[1,2]\notin B$ (dvojice $[2,1]$ má prohozené složky). Nic nevypadne, $A\setminus B=A$.",
  r"<b>$A\setminus(B\cap A)$</b>: z předchozího kroku $A\cap B=\emptyset$, tedy $A\setminus\emptyset=A$.",
  r"<b>$A\times(B\setminus C)$</b>: $B\setminus C$: $2\in C$ vypadne, zbývá $\{\{1\},[2,1]\}$. Součin má $3\cdot2=6$ dvojic: $[1,\{1\}]$, $[1,[2,1]]$, $[\{2\},\{1\}]$, $[\{2\},[2,1]]$, $[[1,2],\{1\}]$, $[[1,2],[2,1]]$.",
  r"<b>$(A\times B)\setminus C$</b>: $A\times B$ má $9$ dvojic. Z $C$ může vypadnout jen prvek, který je dvojicí, tedy $[1,2]$. Ta v $A\times B$ je ($1\in A$, $2\in B$). Zbývá $8$ dvojic: $[1,\{1\}]$, $[1,[2,1]]$, $[\{2\},2]$, $[\{2\},\{1\}]$, $[\{2\},[2,1]]$, $[[1,2],2]$, $[[1,2],\{1\}]$, $[[1,2],[2,1]]$.",
  r"<b>$A\triangle B$</b>: disjunktní množiny, takže $A\triangle B=A\cup B=\{1,2,\{1\},\{2\},[1,2],[2,1]\}$ (6 prvků).",
  r"<b>Kontrola</b>: počty $|A\times(B\setminus C)|=6$, $|(A\times B)\setminus C|=9-1=8$, $|A\triangle B|=3+3-0=6$ ✓"]})
P('25-1/P3', 'ind', [('', 4, z('25-1', 3), None)])
P('25-1/P4', 'svaz', [('', 8, z('25-1', 4), None)])
P('25-1/P5', 'kong', [('', 10, z('25-1', 5), None)])
P('25-1/P6', 'grp', [('', 9, z('25-1', 6), None)])
P('25-1/P7', 'graf', [('a', 12, z('25-1', 7, 'a'), None), ('b', 11, 'zkouška 24-2/6b, 25-1/7b', [1])])
P('25-2/P1', 'mnop', [('', 2, z('25-2', 1), None)])
P('25-2/P2', 'ind', [('', 4, 'zkouška 26-2, př. 2 (a 25-2/2)', None)])
P('25-2/P3', 'rel', [('', 5, z('25-2', 3), None)])
P('25-2/P4', 'vlast', [('', 6, z('25-2', 4), None)])
P('25-2/P5', 'svaz', [('', 8, z('25-2', 5), None)])
P('25-2/P6', 'grp', [('', 9, z('25-2', 6), None)])
P('25-2/P7', 'graf', [('a', 12, z('25-2', 7, 'a'), None), ('b', 11, 'zkouška 25-2/7b, cvičení 6/6', None)])
P('25-3/P1', 'mnrov', [('', 3, z('25-3', 1), None)])
P('25-3/P2', 'ind', [('', 4, z('25-3', 2), None)])
P('25-3/P3', 'rel', [('b', 5, z('25-3', 3, 'b'), None)], steps={'a': [
  r"<b>Nejjednodušší volba</b>: $R=S=\emptyset$. Prázdná relace je tranzitivní (neexistují navazující dvojice) a $R\circ S=\emptyset$ také. Jiná možnost: $R=S=\Delta$ (identita), pak $R\circ S=\Delta$, vše tranzitivní."]}, order=['a', 'b'])
P('25-3/P4', 'vlast', [('', 6, z('25-3', 4), None)])
P('25-3/P5', 'rel', [('', 5, z('25-3', 5), None)])
P('25-3/P6', 'grp', [('', 9, z('25-3', 6), None)])
P('25-3/P7', 'svaz', [('', 8, z('25-3', 7), None)])
# 2026
P('26-0/P1', 'mnrov', [('', 3, z('26-0', 1), None)])
P('26-0/P2', 'ind', [('', 4, z('26-0', 2), None)])
P('26-0/P3', 'svaz', [('', 8, z('26-0', 3), None)])
P('26-0/P4', 'vlast', [('', 6, z('26-0', 4), None)])
P('26-0/P5', 'kong', [('', 10, z('26-0', 5), None)])
P('26-0/P6', 'grp', [('', 9, z('26-0', 6), None)])
P('26-0/P7', 'graf', [('b', 11, 'zkouška 26-0/7b, cvičení 6/7', None)], steps={'a': [
  r"<b>Start</b> $d(A)=0$, hotový $A$: $C=1$, $D=2$, $E=6$.",
  r"<b>Hotový $C$ (1)</b>: $F=1+8=9$. <b>Hotový $D$ (2)</b>: $E=\min(6,\,3)=3$, $F=\min(9,\,4)=4$, $G=5$, $H=6$.",
  r"<b>Hotový $E$ (3)</b>: $H=\min(6,\,5)=5$, $J=7$. <b>Hotový $F$ (4)</b>: $G$ by bylo $4+1=5$, stejné (nezlepší); $I=8$.",
  r"<b>Hotový $G$ (5)</b>: $B=12$, $I=\min(8,\,6)=6$. <b>Hotový $H$ (5)</b>: $B=\min(12,\,11)=11$, $J$ zůstává $7$.",
  r"<b>Hotový $I$ (6)</b>: $B=\min(11,\,10)=10$, $K=8$. <b>Hotový $J$ (7)</b>: nic lepšího. <b>Hotový $K$ (8)</b>: $B=\min(10,\,9)=9$.",
  r"<b>Hotový $B$ (9)</b>. Zpětně: $B\leftarrow K\leftarrow I\leftarrow G\leftarrow D\leftarrow A$, cesta $A-D-G-I-K-B$, délka $2+3+1+2+1=9$. Stejně dlouhé jsou i $A-D-F-G-I-K-B$ a $A-D-E-H-J-K-B$; stačí jedna."]},
  order=['a', 'b'])
P('26-1/P1', 'mnop', [('a', 2, z('26-1', 1, 'a'), None), ('b', 2, z('26-1', 1, 'b'), None)])
P('26-1/P2', 'ind', [('', 4, z('26-1', 2), None)])
P('26-1/P3', 'rel', [('', 5, z('26-1', 3), None)])
P('26-1/P4', 'vlast', [('', 6, z('26-1', 4), None)])
P('26-1/P5', 'ekv', steps={'a': [
  r"<b>Zobrazení z $A$ do $A$?</b> Každý prvek $0,1,2,3$ je první složkou právě jedné dvojice a obrazy leží v $A$. Ano, je to (konstantní) zobrazení $f(x)=1$.",
  r"<b>$f(\{0,1\})$</b> $=\{f(0),f(1)\}=\{1,1\}=\{1\}$.",
  r"<b>$f^{-1}(\{0,1\})$</b> = všechna $x\in A$ s $f(x)\in\{0,1\}$. Všechna $x$ mají $f(x)=1$, tedy $\{0,1,2,3\}=A$. (Že nic nejde do $0$, nevadí.)",
  r"<b>Prosté?</b> Ne: $0\ne1$, ale $f(0)=f(1)=1$."], 'b': [
  r"<b>Co ukázat</b>: (1) každé $x\in\mathbb R$ má nějaký obraz, (2) nejvýš jeden.",
  r"<b>Existence</b>: pro dané $x$ vezmi $y=13-x\in\mathbb R$, pak $x+y=13$, takže $[x,13-x]\in R$.",
  r"<b>Jednoznačnost</b>: nechť $[x,y]\in R$ i $[x,z]\in R$. Pak $x+y=13=x+z$, odečtením $y=z$.",
  r"<b>Závěr</b>: $R$ je zobrazení $\mathbb R\to\mathbb R$, $R(x)=13-x$."]},
  q=r"a) Nechť $A=\{0,1,2,3\}$, $f=\{[0,1],[1,1],[2,1],[3,1]\}$. Je $f$ zobrazení z $A$ do $A$? Pokud ano, určete $f(\{0,1\})$, $f^{-1}(\{0,1\})$ a rozhodněte, zda je $f$ prosté. Odpovědi zdůvodněte. b) Nechť $R=\{[x,y]\in\mathbb R^2: x+y=13\}$. Ukažte, že relace $R$ je zobrazení z $\mathbb R$ do $\mathbb R$.",
  order=['a', 'b'])
P('26-1/P6', 'grp', [('', 9, z('26-1', 6), None)])
P('26-1/P7', 'svaz', [('', 8, z('26-1', 7), None)])
P('26-2/P1', 'mnop', [('', 2, z('26-2', 1), None)])
P('26-2/P2', 'ind', [('', 4, 'zkouška 26-2, př. 2 (a 25-2/2)', None)])
P('26-2/P3', 'rel', [('', 5, z('26-2', 3), None)])
P('26-2/P4', 'vlast', [('', 6, z('26-2', 4), None)])
P('26-2/P5', 'svaz', [('', 8, z('26-2', 5), None)])
P('26-2/P6', 'grp', [('', 9, z('26-2', 6), None)])
P('26-2/P7', 'kong', [('b', 10, z('26-2', 7, 'b'), None)], steps={'a': [
  r"<b>Tabulka $\circ$</b> (řádek = levý operand): $a$: $a,a,b,c$; $b$: $a,b,c,d$; $c$: $b,c,a,b$; $d$: $c,d,b,a$.",
  r"<b>Jednoprvkové</b> = idempotenty na diagonále: $a\circ a=a$ ✓, $b\circ b=b$ ✓, $c\circ c=a$ ✗, $d\circ d=a$ ✗. Podgrupoidy $\{a\}$, $\{b\}$.",
  r"<b>Dvouprvkové</b>: $\{a,b\}$: $a\circ b=a$, $b\circ a=a$ ✓. Každá dvojice s $c$ nebo $d$ potřebuje $a$ ($c\circ c=d\circ d=a$): $\{a,c\}$ má $a\circ c=b$ ✗, $\{a,d\}$ má $a\circ d=c$ ✗.",
  r"<b>Tříprvkové</b>: $\{a,b,c\}$: $a\circ c=c\circ a=b$, $b\circ c=c\circ b=c$, $c\circ c=a$ ✓. $\{a,b,d\}$: $a\circ d=c$ ✗. $\{a,c,d\}$, $\{b,c,d\}$: chybí $b$ nebo $a$ ✗.",
  r"<b>Výsledek a)</b>: $\{a\}$, $\{b\}$, $\{a,b\}$, $\{a,b,c\}$, $A$ (pět podgrupoidů)."]},
  q=r"Operace $\circ$ na $A=\{a,b,c,d\}$ a $\ast$ na $B=\{1,2,3,4\}$ jsou dány tabulkami: $\circ$ po řádcích $a$: $a\,a\,b\,c$; $b$: $a\,b\,c\,d$; $c$: $b\,c\,a\,b$; $d$: $c\,d\,b\,a$. $\ \ast$ po řádcích $1$: $2\,4\,4\,1$; $2$: $4\,2\,1\,2$; $3$: $4\,1\,2\,3$; $4$: $1\,2\,3\,4$. a) Vypište všechny podgrupoidy $(A,\circ)$. b) Rozhodněte, zda jsou $(A,\circ)$ a $(B,\ast)$ izomorfní.",
  order=['a', 'b'])

CLEAN = [(re.compile(r'\s*\((?:V |Ověř )?(?:laboratoři|Galerie|krokovači|v krokovači)[^)]*\)'), ''),
         (re.compile(r'\s*<span class="muted">Stejný typ[^<]*</span>'), ''),
         (re.compile(r'\s*\(Galerie [A-Z]\.\)'), '')]


def clean(s):
    for r, t in CLEAN:
        s = r.sub(t, s)
    return s.strip()


def get(ch, badge):
    L = H.get((ch, badge))
    assert L, ('chybí', ch, badge)
    ex = [d for d in L if d['kind'] == 'ex']
    return (ex or L)[0]


def build_item(pid, b):
    d = D[pid]
    parts = {}
    hint = d['hint']
    fulltask = None
    for part, ch, badge, idx in d['use']:
        src = get(ch, badge)
        st = src['steps'] if idx is None else [src['steps'][i] for i in idx]
        parts[part] = [clean(x) for x in st]
        if not hint and src.get('hint'):
            hint = src['hint']
        if part == '' and src['kind'] == 'ex' and idx is None and re.fullmatch(r'zkouška \d\d-\d, př\. \d', badge):
            fulltask = src['task']
    for part, st in d['steps'].items():
        parts[part] = st
    order = d['order'] or ([''] if '' in parts else sorted(parts))
    steps = []
    for p in order:
        for i, s in enumerate(parts[p]):
            if p and i == 0:
                s = re.sub(r'^\s*(?:<b>)?\s*' + p + r'\)\s*(?:</b>)?\s*', '', s)
                s = f'<b>{p})</b> ' + s
            steps.append(s)
    q = d['q'] or b[4]
    if fulltask and 'data-g' not in b[4] and len(re.sub('<[^>]+>', '', fulltask)) > len(re.sub('<[^>]+>', '', b[4])):
        q = fulltask
    return dict(q=q, typ=d['typ'], kap=TYPES[d['typ']][1], hint=hint or HINT[d['typ']], steps=steps, res=b[5])


papers = {}
for b in BANK:
    e = b[0]
    if e not in papers:
        y = int(e[:2])
        papers[e] = dict(id=e, year=f'20{y - 1}/{y}', term=TERM[e[3]], date=DATE[e], var='',
                         src=f'zkouška IDM {DATE[e]}', fmt='old' if y == 24 else 'new',
                         note='Formát 2024: test 10 otázek, písemka 6 příkladů.' if y == 24 else '', test=[], pis=[])
    if b[1][0] == 'T':
        papers[e]['test'].append(dict(q=b[4], a=b[5], kap=b[3]))
    else:
        pid = f'{e}/{b[1]}'
        papers[e]['pis'].append(build_item(pid, b))
for pid in D:
    assert any(f'{b[0]}/{b[1]}' == pid for b in BANK), pid

data = dict(types={k: dict(name=n, kap=c) for k, (n, c) in TYPES.items()}, papers=list(papers.values()))
out = os.path.join(IDM, 'archiv_data.js')
with open(out, 'w', encoding='utf-8') as f:
    f.write('/* Vygenerováno IDM/_gen/build_archiv.py z BANK v IDM_trenazer_zkousky.html a postupů v kapitolách. Needitovat ručně. */\n')
    f.write('window.IDM_ARCHIV=' + json.dumps(data, ensure_ascii=False, separators=(',', ':')) + ';\n')
n = sum(len(p['pis']) for p in data['papers'])
t = sum(len(p['test']) for p in data['papers'])
print(f'archiv_data.js: {len(data["papers"])} zadání, {n} příkladů, {t} testových otázek, {os.path.getsize(out) // 1024} kB')
