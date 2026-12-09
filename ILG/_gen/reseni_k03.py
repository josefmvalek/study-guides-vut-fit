from la import M_, gauss_log, chain


def GJ(A):
    """Gauss-Jordan na (A | I)"""
    n = len(A)
    Ai = [list(r) + [1 if i == j else 0 for j in range(n)] for i, r in enumerate(A)]
    st, _ = gauss_log(M_(Ai), n, jordan=True)
    return chain(M_(Ai), st, n)


INV2 = r"<b>Vzorec pro $2\times2$.</b> $\begin{pmatrix}a&b\\c&d\end{pmatrix}^{-1}=\dfrac{1}{ad-bc}\begin{pmatrix}d&-b\\-c&a\end{pmatrix}$: prohodíš prvky na hlavní diagonále, u vedlejší změníš znaménka a všechno vydělíš determinantem."

PROBS = [
 dict(expect='Určete inverze',
      steps=[INV2,
             r"<b>První matice</b> $\begin{pmatrix}-1&0\\-1&1\end{pmatrix}$: $\det=(-1)\cdot1-0\cdot(-1)=-1$. Prohozená a se změněnými znaménky: $\begin{pmatrix}1&0\\1&-1\end{pmatrix}$. Vyděleno $-1$: $\begin{pmatrix}-1&0\\-1&1\end{pmatrix}$. Vyšla stejná matice, je sama sobě inverzí.",
             r"<b>Druhá</b> $\begin{pmatrix}1&0\\1&2\end{pmatrix}$: $\det=1\cdot2-0\cdot1=2$. $\tfrac12\begin{pmatrix}2&0\\-1&1\end{pmatrix}=\begin{pmatrix}1&0\\-\frac12&\frac12\end{pmatrix}$.",
             r"<b>Třetí</b> $\begin{pmatrix}-1&2\\-1&0\end{pmatrix}$: $\det=(-1)\cdot0-2\cdot(-1)=2$. $\tfrac12\begin{pmatrix}0&-2\\1&-1\end{pmatrix}=\begin{pmatrix}0&-1\\\frac12&-\frac12\end{pmatrix}$.",
             r"<b>Kontrola</b> (třetí): $\begin{pmatrix}-1&2\\-1&0\end{pmatrix}\begin{pmatrix}0&-1\\\frac12&-\frac12\end{pmatrix}=\begin{pmatrix}0+1&1-1\\0+0&1+0\end{pmatrix}=I$ ✓"],
      res=r"$\begin{pmatrix}-1&0\\-1&1\end{pmatrix}$, $\ \begin{pmatrix}1&0\\-\frac12&\frac12\end{pmatrix}$, $\ \begin{pmatrix}0&-1\\\frac12&-\frac12\end{pmatrix}$"),
 dict(expect='AB^T',
      steps=[r"<b>Nejdřív rozměry.</b> Součin $PQ$ existuje, jen když má $P$ tolik sloupců, kolik má $Q$ řádků. Výsledek má řádky $P$ a sloupce $Q$.",
             r"<b>$AB^T$.</b> $A$ je $2\times3$, $B^T$ je $3\times2$ (transpozice z řádků udělá sloupce): $B^T=\begin{pmatrix}-1&-1\\0&1\\3&4\end{pmatrix}$. Vnitřní rozměry $3=3$ sedí, výsledek je $2\times2$.",
             r"<b>Prvky = řádek krát sloupec.</b> $(1,1)$: $(-1)(-1)+0\cdot0+1\cdot3=4$. $(1,2)$: $(-1)(-1)+0\cdot1+1\cdot4=5$. $(2,1)$: $(-1)(-1)+1\cdot0+4\cdot3=13$. $(2,2)$: $(-1)(-1)+1\cdot1+4\cdot4=18$.",
             r"<b>$AB$.</b> $A$ je $2\times3$, $B$ je $2\times3$. Vnitřní rozměry $3\ne2$, takže součin <b>nelze</b> spočítat."],
      res=r"$AB^T=\begin{pmatrix}4&5\\13&18\end{pmatrix}$; $AB$ nelze (typy nesedí)."),
 dict(expect='Je pravda',
      steps=[r"<b>Jak se násobí matice.</b> Prvek na pozici $(i,j)$ je $i$-tý řádek levé matice krát $j$-tý sloupec pravé (vynásobit po dvojicích a sečíst). <b>Ne</b> prvek krát prvek na stejném místě.",
             r"<b>Výpočet.</b> $(1,1)$: $1\cdot2+2\cdot1=4$. $(1,2)$: $1\cdot1+2\cdot2=5$. $(2,1)$: $1\cdot2+1\cdot1=3$. $(2,2)$: $1\cdot1+1\cdot2=3$.",
             r"<b>Porovnání.</b> Správně je $\begin{pmatrix}4&5\\3&3\end{pmatrix}$. Matice v zadání vznikla násobením prvků po složkách ($1\cdot2$, $2\cdot1$, …), což je chyba."],
      res=r"<b>Ne</b>, součin je $\begin{pmatrix}4&5\\3&3\end{pmatrix}$."),
 dict(expect='2&-1&-1', hint=r'Gauss-Jordan na $(A\mid I)$: upravuj řádky, dokud vlevo nebude $I$. Vpravo pak stojí $A^{-1}$.',
      steps=[r"<b>Determinant</b> (rozvoj podle 2. řádku, má nulu): $|A|=-1\cdot\begin{vmatrix}-1&-1\\1&0\end{vmatrix}+0-1\cdot\begin{vmatrix}2&-1\\-2&1\end{vmatrix}=-1\cdot(0+1)-1\cdot(2-2)=-1$. Nenulový, takže inverze existuje.",
             r"<b>Gauss-Jordan na $(A\mid I)$.</b> Stejné řádkové úpravy děláme s celou rozšířenou maticí. Nejdřív pod diagonálou nuly, pak nad ní, nakonec jedničky na diagonále:" + GJ([[2, -1, -1], [1, 0, 1], [-2, 1, 0]]),
             r"<b>Přečti výsledek.</b> Vlevo je $I$, vpravo $A^{-1}=\begin{pmatrix}1&1&1\\2&2&3\\-1&0&-1\end{pmatrix}$.",
             r"<b>Zkouška</b> (1. řádek $A$ krát sloupce $A^{-1}$): $2-2+1=1$, $2-2+0=0$, $2-3+1=0$. Vyšel 1. řádek $I$ ✓.",
             r"<b>$|A^{-1}|$</b> nemusíš počítat: $|A^{-1}|=\dfrac{1}{|A|}=\dfrac{1}{-1}=-1$."],
      res=r"$|A|=-1$, $A^{-1}=\begin{pmatrix}1&1&1\\2&2&3\\-1&0&-1\end{pmatrix}$, $|A^{-1}|=-1$."),
 dict(expect='B=XA',
      steps=[r"<b>Vyjádři $X$ symbolicky.</b> $XA=B$. Matice $A$ stojí u $X$ <b>zprava</b>, takže rovnici vynásobíme $A^{-1}$ zprava: $XAA^{-1}=BA^{-1}\Rightarrow X=BA^{-1}$. (Zleva by to nešlo, násobení matic není komutativní.)",
             r"<b>Inverze $A$</b> Gauss-Jordanem:" + GJ([[1, 1, -2], [1, 1, -1], [1, 2, 3]]) + r"$A^{-1}=\begin{pmatrix}-5&7&-1\\4&-5&1\\-1&1&0\end{pmatrix}$.",
             r"<b>Součin $BA^{-1}$</b> (řádek $B$ krát sloupec $A^{-1}$). 1. řádek: $(0\cdot(-5)+3\cdot4+2\cdot(-1),\ 0\cdot7+3\cdot(-5)+2\cdot1,\ 0+3\cdot1+0)=(10,-13,3)$. 2. řádek: $(-10+8+1,\ 14-10-1,\ -2+2+0)=(-1,3,0)$. 3. řádek: $(-15+8-1,\ 21-10+1,\ -3+2+0)=(-8,12,-1)$.",
             r"<b>Zkouška</b> (1. řádek $XA$): $(10-13+3,\ 10-13+6,\ -20+13+9)=(0,3,2)$, to je 1. řádek $B$ ✓."],
      res=r"$X=BA^{-1}=\begin{pmatrix}10&-13&3\\-1&3&0\\-8&12&-1\end{pmatrix}$"),
 dict(expect='A^{-1}XB=C',
      steps=[r"<b>Osamostatni $X$.</b> $A^{-1}XB=C$. Zleva je $A^{-1}$, zbavíme se ho násobením $A$ <b>zleva</b>: $XB=AC$. Zprava je $B$, násobíme $B^{-1}$ <b>zprava</b>: $X=ACB^{-1}$.",
             r"<b>$AC$.</b> $\begin{pmatrix}1&3\\1&2\end{pmatrix}\begin{pmatrix}1&2\\0&2\end{pmatrix}=\begin{pmatrix}1+0&2+6\\1+0&2+4\end{pmatrix}=\begin{pmatrix}1&8\\1&6\end{pmatrix}$.",
             r"<b>$B^{-1}$</b> vzorcem pro $2\times2$: $\det B=1\cdot2-0\cdot1=2$, $\ B^{-1}=\tfrac12\begin{pmatrix}2&0\\-1&1\end{pmatrix}=\begin{pmatrix}1&0\\-\frac12&\frac12\end{pmatrix}$.",
             r"<b>$X=(AC)B^{-1}$.</b> 1. řádek: $(1-4,\ 0+4)=(-3,4)$. 2. řádek: $(1-3,\ 0+3)=(-2,3)$.",
             r"<b>Zkouška.</b> $A^{-1}=\begin{pmatrix}-2&3\\1&-1\end{pmatrix}$, $\ A^{-1}X=\begin{pmatrix}0&1\\-1&1\end{pmatrix}$, $\ A^{-1}XB=\begin{pmatrix}1&2\\0&2\end{pmatrix}=C$ ✓"],
      res=r"$X=ACB^{-1}=\begin{pmatrix}-3&4\\-2&3\end{pmatrix}$"),
 dict(expect='a\\in\\mathbb Z',
      steps=[r"<b>Determinant s parametrem</b> (Sarrus): $|A|=a\cdot(-2)\cdot2+(-1)\cdot a\cdot a+1\cdot1\cdot(-1)-\big[1\cdot(-2)\cdot a+a\cdot(-1)\cdot a+2\cdot1\cdot(-1)\big]$.",
             r"<b>Roznásob.</b> $-4a-a^2-1-(-2a-a^2-2)=-4a-a^2-1+2a+a^2+2=1-2a$. Členy $a^2$ se odečetly.",
             r"<b>Podmínka.</b> $1-2a=-1\Rightarrow a=1$. To je celé číslo, vyhovuje.",
             r"<b>Inverze pro $a=1$</b>, $A=\begin{pmatrix}1&-1&1\\1&-2&1\\1&-1&2\end{pmatrix}$:" + GJ([[1, -1, 1], [1, -2, 1], [1, -1, 2]]),
             r"<b>Zkouška</b> (1. řádek $A$ krát $A^{-1}$): $(3-1-1,\ -1+1+0,\ -1+0+1)=(1,0,0)$ ✓"],
      res=r"$a=1$, $A^{-1}=\begin{pmatrix}3&-1&-1\\1&-1&0\\-1&0&1\end{pmatrix}$"),
 dict(expect='AX=B',
      steps=[r"<b>Rozměry.</b> $A$ je $3\times2$, $B$ je $3\times2$, $C$ je $1\times2$. $A$ není čtvercová, takže nemá inverzi. Rovnice řešíme rozepsáním neznámých prvků.",
             r"<b>(a) $AX=B$.</b> $(3\times2)\cdot X=(3\times2)$, tedy $X$ je $2\times2$: $X=\begin{pmatrix}x&y\\z&w\end{pmatrix}$. $AX=\begin{pmatrix}x&y\\-x+z&-y+w\\2x+z&2y+w\end{pmatrix}$.",
             r"Porovnej s $B$ prvek po prvku. 1. řádek: $x=1$, $y=-2$. 2. řádek: $-1+z=-1\Rightarrow z=0$, $\ 2+w=5\Rightarrow w=3$. 3. řádek je kontrola: $2+0=2$ ✓, $-4+3=-1$ ✓. Jediné řešení $X=\begin{pmatrix}1&-2\\0&3\end{pmatrix}$.",
             r"<b>(b) $XA=C$.</b> $X\cdot(3\times2)=(1\times2)$, tedy $X$ je $1\times3$: $X=(p,q,r)$. $XA=(p-q+2r,\ q+r)$.",
             r"Rovnice: $p-q+2r=1$, $q+r=0$. Dvě rovnice, tři neznámé, jeden parametr: $r=t$, $q=-t$, $p=1+q-2r=1-3t$. Řešení $X=(1-3t,\ -t,\ t)$.",
             r"<b>(c) $XA=C^T$.</b> $C^T$ je $2\times1$. Ale $XA$ má vždy tolik sloupců jako $A$, tedy 2. Výsledek s jedním sloupcem vzniknout nemůže, taková $X$ <b>neexistuje</b>."],
      res=r"(a) $X=\begin{pmatrix}1&-2\\0&3\end{pmatrix}$; (b) $X=(1-3t,\ -t,\ t)$, $t\in\mathbb R$; (c) neexistuje."),
]
