"""Doplní do kapitol ILG: odkaz do archivu zkoušek, cvičení Najdi chybu a box „Na papíře za plné body“.
Idempotentní (bloky mezi značkami <!--archiv:*-->). Spouštět: cd ILG/_gen && python3 inject.py"""
import os, re, json, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import data
from notation import conv_text as C  # vektory (…), body […]

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'kapitoly')
FILES = {1: 'ILG_01_vektory_primky_roviny', 2: 'ILG_02_soustavy_rovnic', 3: 'ILG_03_matice_inverze', 4: 'ILG_04_determinanty',
         5: 'ILG_05_vektorove_prostory', 6: 'ILG_06_souradnice_matice_prechodu', 7: 'ILG_07_skalarni_soucin_gram_schmidt',
         8: 'ILG_08_linearni_zobrazeni', 9: 'ILG_09_vlastni_cisla', 10: 'ILG_10_numericke_metody'}

PAPIR = {
 1: [r"Parametrické vyjádření přímky a dosazení do rovnice roviny, hodnota $t$ a výsledný bod.",
     r"Vzdálenost bodu od roviny vzorcem $\dfrac{|ax_0+by_0+cz_0+d|}{\sqrt{a^2+b^2+c^2}}$ i s dosazením.",
     r"Kontrola: nalezený bod leží v rovině (dosadit)."],
 2: [r"Rozšířená matice a každá úprava Gaussovy eliminace napsaná ($\text{II}-2\cdot\text{I}$ …).",
     r"Hodnosti $h(A)$, $h(A\mid b)$ a Frobeniova věta: proč řešení existuje a kolik je parametrů ($n-h$).",
     r"Obecné řešení s parametry u <b>nepivotních</b> proměnných, zkouška dosazením.",
     r"S parametrem: $|A|$ rozložený na součin, každou kritickou hodnotu zvlášť dosadit a rozhodnout hodnostmi, odpověď pro <b>všechna</b> $a$."],
 3: [r"U maticové rovnice nejdřív symbolicky vyjádřit $X$ (z které strany se násobí inverzí), teprve pak počítat.",
     r"Ověřit, že inverze existuje ($|A|\ne0$) a že sedí typy matic.",
     r"Gauss-Jordan na $(A\mid I)$ s popsanými úpravami.",
     r"Zkouška $AA^{-1}=I$ nebo dosazení $X$ do rovnice, aspoň jeden řádek výpočtu."],
 4: [r"Zvolená metoda: rozvoj podle řádku či sloupce s nejvíce nulami, nebo úpravy na trojúhelník.",
     r"Každá úprava, která mění determinant: prohození řádků (krát $-1$), vytknutí čísla z řádku.",
     r"Použité věty výslovně: $|AB|=|A||B|$, $|A^T|=|A|$, $|A^{-1}|=1/|A|$, $|kA|=k^n|A|$."],
 5: [r"Vektory do řádků matice a eliminace: hodnost = dimenze, nenulové řádky = báze.",
     r"Inkluze přes hodnost: $L_1\subseteq L_2\iff h(L_2)=h(L_1\cup L_2)$.",
     r"Průnik přes $\dim(L_1\cap L_2)=\dim L_1+\dim L_2-\dim(L_1+L_2)$ a pak konkrétní vektor.",
     r"Každé tvrzení „platí / neplatí“ zdůvodnit. Bez zdůvodnění je za 0."],
 6: [r"Definice: $[\bar u]_B=(c_1,\dots,c_n)\iff\bar u=c_1\bar b_1+\dots+c_n\bar b_n$, napsaná soustava.",
     r"U matice přechodu výslovně směr ($A\to B$) a jak se násobí: $[\bar u]_B=T_{A\to B}[\bar u]_A$.",
     r"Zkouška zpětným složením vektoru z báze."],
 7: [r"Vzorec Gram-Schmidta napsaný a dosazený: $\bar w_k=\bar v_k-\sum_i\frac{\bar v_k\cdot\bar w_i}{\bar w_i\cdot\bar w_i}\bar w_i$.",
     r"Kontrola kolmosti všech dvojic $\bar w_i\cdot\bar w_j=0$.",
     r"Průmět: $\bar p=\alpha\bar a+\beta\bar b$ a podmínky $(\bar v-\bar p)\perp\bar a,\bar b$ (Gramova soustava), kontrola kolmosti zbytku."],
 8: [r"Zápis $f(\bar x)=A\bar x$ a co jsou sloupce $A$: obrazy vektorů <b>standardní</b> báze.",
     r"Když jsou zadané obrazy jiných vektorů: hledaný vektor vyjádřit jako jejich kombinaci (soustava), pak linearita.",
     r"Zkouška: matice dává zadané obrazy."],
 9: [r"Charakteristický polynom $|A-\lambda I|$ rozložený na kořeny.",
     r"Pro každé $\lambda$ soustava $(A-\lambda I)\bar x=\bar o$ a obecné řešení.",
     r"Vlastní vektory jako $t\cdot[\dots]^T$, $t\ne0$, a zkouška $A\bar v=\lambda\bar v$."],
 10: [r"LU (Doolittle): jedničky na diagonále $L$, multiplikátory pod ní, kontrola $LU=A$, pak $L\bar y=\bar b$ a $U\bar x=\bar y$.",
      r"Iterace: přeuspořádání na diagonální dominanci a věta „matice je diagonálně dominantní, proto metoda konverguje“.",
      r"Iterační vzorce pro každou proměnnou a tabulka hodnot po krocích (Gauss-Seidel bere hned nové hodnoty)."],
}

# Najdi chybu: (zadání + chybné řešení studenta, kde je chyba + správně)
CHYBY = {
 1: [
  (r"Vzdálenost bodu $P=[1,2,3]$ od roviny $2x-y+2z-3=0$. Student: $d=\dfrac{2-2+6-3}{4+1+4}=\dfrac{3}{9}=\dfrac13$.",
   r"Ve jmenovateli chybí odmocnina: délka normály je $\sqrt{4+1+4}=3$. Správně $d=\dfrac{|3|}{3}=1$. A absolutní hodnotu v čitateli piš vždy."),
  (r"Přímka $X=[1,0,2]+t[2,1,-1]$, rovina $x+y+3z=4$. Student: „$[2,1,-1]\cdot[1,1,3]=0$, takže přímka je <b>kolmá</b> na rovinu.“",
   r"Nulový skalární součin znamená, že směr je kolmý na <b>normálu</b>, tedy přímka je s rovinou <b>rovnoběžná</b> (nebo v ní leží). Bod $[1,0,2]$: $1+0+6=7\ne4$, takže přímka je rovnoběžná a průsečík nemá."),
  (r"Rovina bodů $A=[1,0,0]$, $B=[0,1,0]$, $C=[0,0,1]$. Student: $\bar n=\overrightarrow{AB}\times\overrightarrow{AC}=[1,1,1]$, tedy $x+y+z=0$.",
   r"Normála je správně, ale $d$ se musí dopočítat dosazením bodu: $1+0+0+d=0\Rightarrow d=-1$. Správně $x+y+z=1$ (rovina počátkem neprochází)."),
 ],
 2: [
  (r"Po eliminaci vyšlo $\left(\begin{array}{ccc|c}1&2&-1&3\\0&0&1&2\\0&0&0&0\end{array}\right)$. Student: „$h(A)=2<3$ neznámé, soustava nemá řešení.“",
   r"Řešitelnost rozhoduje $h(A)=h(A\mid b)$, ne porovnání s počtem neznámých. Tady $h(A)=h(A\mid b)=2$, takže řešení je nekonečně mnoho s $3-2=1$ parametrem: $z=2$, $y=t$, $x=5-2t$."),
  (r"Soustava $x+ay=1$, $ax+y=1$. Student: „$|A|=1-a^2=0$ pro $a=\pm1$, tedy pro $a=\pm1$ má soustava nekonečně mnoho řešení.“",
   r"$|A|=0$ říká jen „ne právě jedno“. Pro $a=1$: obě rovnice $x+y=1$, nekonečně mnoho. Pro $a=-1$: $x-y=1$, $-x+y=1$, sečtením $0=2$, <b>žádné</b> řešení ($h(A)=1$, $h(A\mid b)=2$)."),
  (r"Po eliminaci $\left(\begin{array}{cccc|c}1&2&0&1&1\\0&0&1&3&2\end{array}\right)$ (neznámé $x_1,\dots,x_4$). Student volí parametry $x_1=t$, $x_2=s$.",
   r"Parametry patří <b>nepivotním</b> proměnným. Pivoty jsou u $x_1$ a $x_3$, volné jsou $x_2=t$, $x_4=s$. Pak $x_3=2-3s$, $x_1=1-2t-s$."),
 ],
 3: [
  (r"$XA=B$ pro $A=\begin{pmatrix}1&1\\0&1\end{pmatrix}$, $B=\begin{pmatrix}1&0\\2&1\end{pmatrix}$. Student: $X=A^{-1}B=\begin{pmatrix}-1&-1\\2&1\end{pmatrix}$.",
   r"$A$ stojí u $X$ <b>zprava</b>, takže se zprava násobí i inverzí: $X=BA^{-1}=\begin{pmatrix}1&0\\2&1\end{pmatrix}\begin{pmatrix}1&-1\\0&1\end{pmatrix}=\begin{pmatrix}1&-1\\2&-1\end{pmatrix}$. Zkouška $XA=B$ ✓."),
  (r"Student: „$(AB)^{-1}=A^{-1}B^{-1}$ a $(AB)^T=A^TB^T$.“",
   r"Obojí se otáčí pořadí: $(AB)^{-1}=B^{-1}A^{-1}$ a $(AB)^T=B^TA^T$. Ověření: $(AB)(B^{-1}A^{-1})=A(BB^{-1})A^{-1}=I$."),
  (r"Student: „Z $AB=AC$ plyne $B=C$, stačí zkrátit $A$.“",
   r"Krátit smíš jen regulární maticí (vynásobit $A^{-1}$ zleva). Kontrapříklad: $A=\begin{pmatrix}1&0\\0&0\end{pmatrix}$, $B=\begin{pmatrix}0&0\\0&1\end{pmatrix}$, $C=O$: $AB=O=AC$, ale $B\ne C$."),
 ],
 4: [
  (r"$A$ je typu $3\times3$, $|A|=2$. Student: $|3A|=3\cdot2=6$.",
   r"Číslo 3 násobí <b>každý</b> ze tří řádků, z každého se vytkne: $|3A|=3^3|A|=27\cdot2=54$."),
  (r"$\begin{vmatrix}0&2\\1&3\end{vmatrix}$. Student prohodí řádky na $\begin{pmatrix}1&3\\0&2\end{pmatrix}$ a napíše $|A|=1\cdot2=2$.",
   r"Prohození řádků mění znaménko determinantu. Správně $|A|=-2$ (kontrola křížovým pravidlem: $0\cdot3-2\cdot1=-2$)."),
  (r"Student: „$|A+B|=|A|+|B|$, takže $|A+B|=0$, když $|A|=-|B|$.“",
   r"Determinant není lineární v celé matici. Kontrapříklad $A=B=I_2$: $|A+B|=|2I|=4$, ale $|A|+|B|=2$. Platí jen $|AB|=|A||B|$."),
 ],
 5: [
  (r"$L_1=\langle[1,0,1],[0,1,1]\rangle$, $L_2=\langle[1,1,2],[1,0,0]\rangle$. Student: „$\dim L_1=\dim L_2=2$, tedy $L_1=L_2$.“",
   r"Stejná dimenze nestačí, potřebuješ i inkluzi. $[1,0,0]=a[1,0,1]+b[0,1,1]=[a,b,a+b]$ dá $a=1$, $b=0$, ale $a+b=1\ne0$. Takže $[1,0,0]\notin L_1$ a $L_1\ne L_2$ (dvě různé roviny)."),
  (r"Student: „$M=\{[x,y,z];\ x+y=1\}$ je podprostor, protože je to rovina.“",
   r"Podprostor musí obsahovat nulový vektor: $0+0=0\ne1$, takže $M$ podprostor <b>není</b>. Rovina je podprostor jen tehdy, když prochází počátkem (homogenní rovnice)."),
  (r"Student: „$\langle[1,2,3],[2,4,6],[0,1,1]\rangle$ má dimenzi 3, protože jsou to tři vektory.“",
   r"Dimenze je hodnost, ne počet generátorů. $[2,4,6]=2\cdot[1,2,3]$, zbylé dva jsou nezávislé, takže dimenze je <b>2</b>."),
 ],
 6: [
  (r"$B=([1,1],[1,-1])$, $\bar u=[3,1]$. Student: $[\bar u]_B=\begin{pmatrix}1&1\\1&-1\end{pmatrix}\begin{pmatrix}3\\1\end{pmatrix}=[4,2]$.",
   r"Matice se sloupci $\bar b_i$ převádí opačným směrem: $\bar u=B\,[\bar u]_B$. Musíš řešit $c_1[1,1]+c_2[1,-1]=[3,1]$: $c_1=2$, $c_2=1$. Zkouška $2[1,1]+[1,-1]=[3,1]$ ✓."),
  (r"Souřadnice $\bar u=[2,3]$ v bázi $B=([1,0],[1,1])$. Student: „$[\bar u]_B=[2,3]$, vektor už je v souřadnicích.“",
   r"$[2,3]$ jsou souřadnice ve <b>standardní</b> bázi. $c_1[1,0]+c_2[1,1]=[2,3]$ dá $c_2=3$, $c_1=-1$, tedy $[\bar u]_B=[-1,3]$."),
  (r"$T_{A\to B}=\begin{pmatrix}1&1\\0&1\end{pmatrix}$. Student: $T_{B\to A}=T_{A\to B}^T=\begin{pmatrix}1&0\\1&1\end{pmatrix}$.",
   r"Opačný přechod je <b>inverze</b>, ne transpozice: $T_{B\to A}=T_{A\to B}^{-1}=\begin{pmatrix}1&-1\\0&1\end{pmatrix}$. Kontrola $T_{A\to B}T_{B\to A}=I$."),
 ],
 7: [
  (r"Gram-Schmidt pro $\bar v_1=[1,1,0]$, $\bar v_2=[2,0,1]$. Student: $\bar w_2=\bar v_2-\frac{\bar v_2\cdot\bar v_1}{\bar v_2\cdot\bar v_2}\bar v_1=[2,0,1]-\tfrac25[1,1,0]$.",
   r"Ve jmenovateli má být $\bar w_1\cdot\bar w_1=2$ (vektor, <b>na který</b> se promítá). Správně $\bar w_2=[2,0,1]-\tfrac22[1,1,0]=[1,-1,1]$. Kontrola $\bar w_1\cdot\bar w_2=1-1+0=0$ ✓ (u studenta vyjde $\tfrac65\ne0$)."),
  (r"Průmět $\bar v=[1,2,3]$ do $W=\langle[1,0,0],[1,1,0]\rangle$. Student sečte průměty na oba generátory: $[1,0,0]+\tfrac32[1,1,0]=[\tfrac52,\tfrac32,0]$.",
   r"Sčítat průměty smíš jen pro <b>ortogonální</b> generátory, tyhle nejsou ($[1,0,0]\cdot[1,1,0]=1$). $W$ je rovina $z=0$, průmět je $[1,2,0]$. Obecně: Gramova soustava, nebo nejdřív Gram-Schmidt."),
  (r"Normalizace $\bar w=[1,-1,2]$. Student: $\frac{\bar w}{6}=[\tfrac16,-\tfrac16,\tfrac13]$.",
   r"Dělí se <b>normou</b>, ne jejím čtvercem: $\|\bar w\|=\sqrt{1+1+4}=\sqrt6$, tedy $\frac{1}{\sqrt6}[1,-1,2]$."),
 ],
 8: [
  (r"$f([1,1]^T)=[2,3]^T$, $f([1,-1]^T)=[0,1]^T$. Student: matice $f$ je $\begin{pmatrix}2&0\\3&1\end{pmatrix}$ (obrazy do sloupců).",
   r"Do sloupců patří obrazy <b>standardní</b> báze. $e_1=\tfrac12([1,1]+[1,-1])$, takže $f(e_1)=[1,2]^T$; $e_2=\tfrac12([1,1]-[1,-1])$, $f(e_2)=[1,1]^T$. $A=\begin{pmatrix}1&1\\2&1\end{pmatrix}$, zkouška $A[1,1]^T=[2,3]^T$ ✓."),
  (r"Student: „$f(x,y)=(x+1,\ 2y)$ je lineární, každá složka je lineární funkce.“",
   r"Lineární zobrazení posílá nulový vektor na nulový: $f(0,0)=(1,0)\ne(0,0)$, takže lineární <b>není</b>. „Lineární funkce“ $x+1$ ze střední školy není lineární zobrazení."),
  (r"$f_1:\mathbb R^2\to\mathbb R^3$ má matici $A$ ($3\times2$), $f_2:\mathbb R^3\to\mathbb R^2$ matici $B$ ($2\times3$). Student: matice $f_2\circ f_1$ je $AB$.",
   r"$f_2\circ f_1$ znamená nejdřív $f_1$, pak $f_2$: $B(A\bar x)$, matice je $BA$ (typ $2\times2$, zobrazení $\mathbb R^2\to\mathbb R^2$). $AB$ je matice $f_1\circ f_2$."),
 ],
 9: [
  (r"Student: „Vlastní vektory k $\lambda=3$ jsou $t[1,2]^T$, $t\in\mathbb R$.“",
   r"Nulový vektor <b>není</b> vlastní vektor. Správně $t[1,2]^T$, $t\ne0$. Na zkoušce se za chybějící $t\ne0$ strhává."),
  (r"$A$ je regulární a má vlastní číslo $2$. Student: „$A^{-1}$ má vlastní číslo $-2$ a $A+3I$ vlastní číslo $6$.“",
   r"Z $A\bar v=2\bar v$ plyne $A^{-1}\bar v=\tfrac12\bar v$ a $(A+3I)\bar v=(2+3)\bar v$. Správně $\tfrac12$ a $5$, vlastní vektor zůstává stejný."),
  (r"Vlastní čísla $A=\begin{pmatrix}2&1\\1&2\end{pmatrix}$. Student: „$|A|-\lambda=3-\lambda=0$, tedy $\lambda=3$.“",
   r"Charakteristický polynom je $|A-\lambda I|$ (λ odečíst na diagonále): $(2-\lambda)^2-1=(\lambda-1)(\lambda-3)$. Vlastní čísla $1$ a $3$. Kontrola: součet $=\operatorname{tr}A=4$, součin $=|A|=3$ ✓."),
 ],
 10: [
  (r"LU rozklad $A=\begin{pmatrix}2&1\\6&5\end{pmatrix}$: úprava $\text{II}-3\cdot\text{I}$ dá $U=\begin{pmatrix}2&1\\0&2\end{pmatrix}$. Student: $L=\begin{pmatrix}1&0\\-3&1\end{pmatrix}$.",
   r"Do $L$ jde multiplikátor s <b>opačným</b> znaménkem, než v úpravě: odečítáš $3\cdot\text{I}$, takže $l_{21}=+3$. $L=\begin{pmatrix}1&0\\3&1\end{pmatrix}$, kontrola $LU=A$ ✓."),
  (r"$4x+y=9$, $x+4y=6$, start $(0,0)$, jeden krok <b>Gauss-Seidela</b>. Student: $x=\tfrac94$, $y=\tfrac64=\tfrac32$.",
   r"To je Jacobi (bere jen staré hodnoty). Gauss-Seidel použije hned nové $x$: $y=\tfrac{6-9/4}{4}=\tfrac{15}{16}$. Výsledek $(\tfrac94;\ \tfrac{15}{16})$."),
  (r"$x+3y=4$, $5x+y=6$. Student iteruje $x=4-3y$, $y=6-5x$ ze $(0,0)$ a dostane $(4,-14)$, $(46,-224)$ … „metoda nekonverguje“.",
   r"Nejdřív rovnice prohoď, aby byla matice diagonálně dominantní: $5x+y=6$, $x+3y=4$. Pak $x=\tfrac{6-y}{5}$, $y=\tfrac{4-x}{3}$ konverguje k řešení $(1,1)$. Diagonální dominanci na zkoušce napiš jako zdůvodnění."),
 ],
}

KAP_TYPES = {}
for k, (n, c) in data.TYPES.items():
    KAP_TYPES.setdefault(c, []).append(k)
CNT = {}
INP = {}
nstd = sum(1 for p in data.PAPERS if p['fmt'] != 'old')
for p in data.PAPERS:
    for x in p['pis']:
        CNT[x['typ']] = CNT.get(x['typ'], 0) + 1
    if p['fmt'] != 'old':
        for t in set(x['typ'] for x in p['pis']):
            INP[t] = INP.get(t, 0) + 1
TCNT = {}
for p in data.PAPERS:
    for x in p['test']:
        TCNT[x['kap']] = TCNT.get(x['kap'], 0) + 1


def tqw(n):
    return 'testová otázka' if n == 1 else 'testové otázky' if 2 <= n <= 4 else 'testových otázek'


def put(src, marker, block, anchor_re, before=True):
    """vloží/aktualizuje blok s danou značkou"""
    s0, s1 = f'<!--archiv:{marker}-->', f'<!--/archiv:{marker}-->'
    full = s0 + block + s1
    if s0 in src:
        return re.sub(re.escape(s0) + r'[\s\S]*?' + re.escape(s1), lambda m: full, src)
    m = re.search(anchor_re, src)
    assert m, (marker, anchor_re)
    i = m.start() if before else m.end()
    return src[:i] + full + '\n' + src[i:]


for ch, fn in FILES.items():
    path = os.path.join(ROOT, fn + '.html')
    src = open(path, encoding='utf-8').read()
    # rozsah sekcí
    types = KAP_TYPES.get(ch, [])
    links = ''.join(
        f'<li><a href="../ILG_archiv.html#typ={t}"><b>{data.TYPES[t][0]}</b></a>: {CNT.get(t, 0)} příkladů z písemek'
        f'{f", byl v {INP.get(t, 0)} z {nstd} zadání" if INP.get(t) else ""}</li>' for t in types)
    tq = TCNT.get(ch, 0)
    box = (f'\n  <div class="box tip"><div class="lbl">Ze skutečných zkoušek</div>'
           f'<p style="margin:.2em 0 .4em">Tahle kapitola v archivu zkoušek 2021–2026, každý příklad s nápovědou, postupem po krocích a sebehodnocením:</p><ul>{links}'
           f'{f"<li>{tq} {tqw(tq)} k této kapitole: <a href=\"../ILG_archiv.html#testy\">archiv, část Testové otázky</a></li>" if tq else ""}</ul>'
           f'<p class="muted" style="margin:.3em 0 0;font-size:14.5px">Postup: nejdřív příklady níže, pak 2 až 3 zkouškové stejného typu v archivu. Další dny už jen v <a href="../ILG_archiv.html#denni">denní dávce</a> napřeskáčku s ostatními typy.</p></div>\n')
    # vložit za nadpis h2 v #procvic
    m = re.search(r'<section id="procvic"[^>]*>\s*<h2>[\s\S]*?</h2>', src)
    assert m, fn
    s0 = '<!--archiv:odkaz-->'
    if s0 in src:
        src = put(src, 'odkaz', box, None)
    else:
        src = src[:m.end()] + s0 + box + '<!--/archiv:odkaz-->' + src[m.end():]
    # Najdi chybu: na konec #procvic
    probs = ''.join(
        f'\n  <div class="prob"><div class="q"><span class="lvl l2">Najdi chybu</span>{q} Kde je chyba a jak je to správně?</div>'
        f'\n    <details class="reveal"><summary>Chyba a správné řešení</summary><div>{a}</div></details></div>' for q, a in [(C(q), C(a)) for q, a in CHYBY[ch]])
    block = ('\n  <h3 id="najdi-chybu">Najdi chybu</h3>\n  <p class="muted" style="font-size:15px">Tyhle chyby se na zkouškách opakují nejčastěji. '
             'Nejdřív sám najdi, kde řešení selhalo, teprve pak rozbal. Hledání cizí chyby trénuje přesně tu kontrolu, kterou potřebuješ na konci písemky.</p>' + probs + '\n')
    sec = re.search(r'<section id="procvic"[\s\S]*?</section>', src)
    if '<!--archiv:chyby-->' in src:
        src = put(src, 'chyby', block, None)
    else:
        i = sec.end() - len('</section>')
        src = src[:i] + '<!--archiv:chyby-->' + block + '<!--/archiv:chyby-->\n' + src[i:]
    # Na papíře za plné body: na konec #pasti
    pb = ('\n  <div class="box postup"><div class="lbl">Na papíře za plné body</div>'
          '<p style="margin:.2em 0">Zkoušející boduje postup, ne jen výsledek. U příkladů z této kapitoly musí být vidět:</p><ul>'
          + ''.join(f'<li>{C(x)}</li>' for x in PAPIR[ch]) + '</ul></div>\n')
    if '<!--archiv:papir-->' in src:
        src = put(src, 'papir', pb, None)
    else:
        sec = re.search(r'<section id="pasti"[\s\S]*?</section>', src)
        assert sec, fn
        i = sec.end() - len('</section>')
        src = src[:i] + '<!--archiv:papir-->' + pb + '<!--/archiv:papir-->\n' + src[i:]
    open(path, 'w', encoding='utf-8').write(src)
    print(fn, 'ok')
