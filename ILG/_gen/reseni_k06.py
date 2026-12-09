from la import M_, gauss_log, chain


def AB(A, B):
    """Gauss-Jordan na (A | B), vektory báze A i B do sloupců"""
    n = len(A)
    M = [[A[j][i] for j in range(n)] + [B[j][i] for j in range(n)] for i in range(n)]
    st, _ = gauss_log(M_(M), n, jordan=True)
    return chain(M_(M), st, n)


IDEA = r"<b>Matice přechodu.</b> $C_{(A,B)}$ má ve sloupcích souřadnice vektorů báze $B$ vůči bázi $A$. Platí $[u]_A=C_{(A,B)}[u]_B$ a $C_{(B,A)}=C_{(A,B)}^{-1}$. Spočítáš ji tak, že napíšeš vedle sebe $(A\mid B)$ (vektory do sloupců) a řádkovými úpravami uděláš vlevo $I$. Vpravo pak stojí $C_{(A,B)}$."
SOUR = r"<b>Co znamenají souřadnice.</b> $[u]_A=(c_1,c_2,\dots)^T$ říká $u=c_1a_1+c_2a_2+\dots$ Z souřadnic dostaneš vektor dosazením, k vektoru najdeš souřadnice řešením soustavy."

PROBS = [
 dict(expect='Tvoří $(1,2)^T',
      steps=[r"<b>Báze $V_2$</b> = dva nezávislé vektory ⟺ determinant matice z nich je nenulový.",
             r"<b>a)</b> $\begin{vmatrix}1&-3\\2&2\end{vmatrix}=1\cdot2-(-3)\cdot2=2+6=8\ne0$, takže báze.",
             r"<b>b)</b> $(-2,-4)^T=-2\cdot(1,2)^T$, vektory jsou násobky, takže závislé, bázi netvoří.",
             SOUR,
             r"<b>$u$.</b> $[u]_A=(2,-1)^T$ znamená $u=2\cdot(1,2)^T-1\cdot(-3,2)^T=(2+3,\ 4-2)^T=(5,2)^T$."],
      res=r"a) $\det=2+6=8\ne0$ → báze. b) $(-2,-4)^T=-2(1,2)^T$ → není báze. $u=2(1,2)^T-(-3,2)^T=(5,2)^T$."),
 dict(expect='Najděte $v$ a $[v]_B$',
      steps=[SOUR,
             r"<b>$v$ ze souřadnic v $A$.</b> $v=2a_1-a_2=2\cdot(2,1)^T-(-1,2)^T=(4+1,\ 2-2)^T=(5,0)^T$.",
             r"<b>Souřadnice v $B$.</b> Hledáš $c_1,c_2$ s $c_1(2,3)^T+c_2(1,-1)^T=(5,0)^T$. Po složkách: $2c_1+c_2=5$, $\ 3c_1-c_2=0$.",
             r"<b>Řeš.</b> Sečti rovnice: $5c_1=5$, $c_1=1$. Z druhé $c_2=3c_1=3$.",
             r"<b>Zkouška</b>: $1\cdot(2,3)^T+3\cdot(1,-1)^T=(5,0)^T$ ✓"],
      res=r"$v=(5,0)^T$, $[v]_B=(1,3)^T$. Kontrola: $(2,3)^T+3(1,-1)^T=(5,0)^T$ ✓."),
 dict(expect='(1,-1)^T,(1,0)^T',
      steps=[IDEA,
             r"<b>$(A\mid B)$ a úpravy:</b>" + AB([[1, -1], [1, 0]], [[2, 1], [1, 1]]),
             r"<b>Přečti.</b> $C_{(A,B)}=\begin{pmatrix}-1&-1\\3&2\end{pmatrix}$. Kontrola 1. sloupce: $-1\cdot(1,-1)^T+3\cdot(1,0)^T=(2,1)^T=b_1$ ✓",
             r"<b>Opačná</b> $C_{(B,A)}=C_{(A,B)}^{-1}$: $\det=-1\cdot2-(-1)\cdot3=1$, vzorcem $\begin{pmatrix}2&1\\-3&-1\end{pmatrix}$.",
             r"<b>a)</b> $u=1\cdot a_1+2\cdot a_2=(1,-1)^T+(2,0)^T=(3,-1)^T$. $[u]_B=C_{(B,A)}[u]_A=\begin{pmatrix}2&1\\-3&-1\end{pmatrix}\begin{pmatrix}1\\2\end{pmatrix}=(2+2,\ -3-2)^T=(4,-5)^T$. Zkouška: $4(2,1)^T-5(1,1)^T=(3,-1)^T$ ✓",
             r"<b>b)</b> $v=3b_1+0b_2=(6,3)^T$. $[v]_A=C_{(A,B)}[v]_B=\begin{pmatrix}-1&-1\\3&2\end{pmatrix}\begin{pmatrix}3\\0\end{pmatrix}=(-3,9)^T$. Zkouška: $-3(1,-1)^T+9(1,0)^T=(6,3)^T$ ✓"],
      res=r"$C_{(A,B)}=\begin{pmatrix}-1&-1\\3&2\end{pmatrix}$, $C_{(B,A)}=\begin{pmatrix}2&1\\-3&-1\end{pmatrix}$. a) $u=(3,-1)^T$, $[u]_B=(4,-5)^T$. b) $v=(6,3)^T$, $[v]_A=(-3,9)^T$."),
 dict(expect='Ověřte',
      steps=[r"<b>Báze?</b> Vektory do sloupců, Sarrus: $\begin{vmatrix}1&0&1\\1&-1&2\\0&2&1\end{vmatrix}$. ↘: $1\cdot(-1)\cdot1+0+1\cdot1\cdot2=1$. ↙: $1\cdot(-1)\cdot0+1\cdot2\cdot2+0=4$. $\det=1-4=-3\ne0$, je to báze.",
             SOUR,
             r"<b>a)</b> $u=0\cdot a_1+1\cdot a_2+1\cdot a_3=(0,-1,2)^T+(1,2,1)^T=(1,1,3)^T$.",
             r"<b>b)</b> Hledáš $\alpha,\beta,\gamma$ s $\alpha a_1+\beta a_2+\gamma a_3=v$. Po složkách: $\alpha+\gamma=-1$, $\ \alpha-\beta+2\gamma=-1$, $\ 2\beta+\gamma=3$.",
             r"<b>Řeš dosazováním.</b> Z první $\alpha=-1-\gamma$, ze třetí $\beta=\frac{3-\gamma}2$. Do druhé: $-1-\gamma-\frac{3-\gamma}2+2\gamma=-1$, vynásob 2: $-2-2\gamma-3+\gamma+4\gamma=-2$, tedy $3\gamma=3$, $\gamma=1$. Pak $\alpha=-2$, $\beta=1$.",
             r"<b>Zkouška</b>: $-2(1,1,0)^T+(0,-1,2)^T+(1,2,1)^T=(-1,-1,3)^T$ ✓"],
      res=r"$\det=-3\ne0$ → báze. a) $u=(1,1,3)^T$. b) $[v]_A=(-2,1,1)^T$. Kontrola: $-2(1,1,0)^T+(0,-1,2)^T+(1,2,1)^T=(-1,-1,3)^T$ ✓."),
 dict(expect='bez velkých',
      steps=[r"<b>$[u]_A$.</b> $\alpha(1,0,1)^T+\beta(1,1,0)^T+\gamma(0,0,1)^T=(2,4,-1)^T$. Po složkách: $\alpha+\beta=2$, $\ \beta=4$, $\ \alpha+\gamma=-1$. Takže $\beta=4$, $\alpha=-2$, $\gamma=1$.",
             r"<b>Porovnej báze.</b> $b_1=(2,2,0)^T=2\cdot(1,1,0)^T=2a_2$, $\ b_2=(0,0,1)^T=a_3$, $\ b_3=(1,0,1)^T=a_1$. Naopak tedy $a_1=b_3$, $a_2=\tfrac12b_1$, $a_3=b_2$.",
             r"<b>Přepiš $u$.</b> $u=-2a_1+4a_2+a_3=-2b_3+4\cdot\tfrac12b_1+b_2=2b_1+b_2-2b_3$.",
             r"<b>Seřaď podle $b_1,b_2,b_3$</b>: $[u]_B=(2,1,-2)^T$. Zkouška: $2(2,2,0)^T+(0,0,1)^T-2(1,0,1)^T=(2,4,-1)^T$ ✓"],
      res=r"$[u]_A=(-2,4,1)^T$, tj. $u=-2a_1+4a_2+a_3=-2b_3+2b_1+b_2$, tedy $[u]_B=(2,1,-2)^T$."),
 dict(expect='(2,\\frac12)',
      steps=[IDEA,
             r"<b>$(A\mid B)$ a úpravy:</b>" + AB([[1, 1], [-1, 1]], [[2, 0.5], [0, 1]]),
             r"<b>Přečti.</b> $C_{(A,B)}=\begin{pmatrix}\frac54&\frac12\\-\frac34&\frac12\end{pmatrix}$. Kontrola 2. sloupce: $\tfrac12(1,1)^T+\tfrac12(-1,1)^T=(0,1)^T=b_2$ ✓",
             r"<b>Opačná.</b> $\det C_{(A,B)}=\tfrac54\cdot\tfrac12+\tfrac12\cdot\tfrac34=\tfrac58+\tfrac38=1$, vzorcem $C_{(B,A)}=\begin{pmatrix}\frac12&-\frac12\\\frac34&\frac54\end{pmatrix}$.",
             r"<b>a)</b> $u=a_1+2a_2=(1,1)^T+(-2,2)^T=(-1,3)^T$. $[u]_B=C_{(B,A)}(1,2)^T=(\tfrac12-1,\ \tfrac34+\tfrac{10}4)^T=(-\tfrac12,\tfrac{13}4)^T$. Zkouška: $-\tfrac12(2,\tfrac12)^T+\tfrac{13}4(0,1)^T=(-1,-\tfrac14+\tfrac{13}4)^T=(-1,3)^T$ ✓",
             r"<b>b)</b> $v=3b_1=(6,\tfrac32)^T$. $[v]_A=C_{(A,B)}(3,0)^T=(\tfrac{15}4,-\tfrac94)^T$.",
             r"<b>c)</b> $[w]_A$: $\alpha(1,1)^T+\beta(-1,1)^T=(0,1)^T$, tedy $\alpha-\beta=0$, $\alpha+\beta=1$, $\alpha=\beta=\tfrac12$. $[w]_B$: $w=(0,1)^T$ je přímo $b_2$, takže $(0,1)^T$."],
      res=r"$C_{(A,B)}=\begin{pmatrix}\frac54&\frac12\\-\frac34&\frac12\end{pmatrix}$, $C_{(B,A)}=\begin{pmatrix}\frac12&-\frac12\\\frac34&\frac54\end{pmatrix}$. a) $u=(-1,3)^T$, $[u]_B=(-\frac12,\frac{13}4)^T$. b) $v=(6,\frac32)^T$, $[v]_A=(\frac{15}4,-\frac94)^T$. c) $[w]_A=(\frac12,\frac12)^T$, $[w]_B=(0,1)^T$."),
 dict(expect='přednáška Transformace',
      steps=[IDEA,
             r"<b>$(A\mid B)$ a úpravy:</b>" + AB([[1, 0, 1], [0, 1, -1], [-1, 0, 1]], [[1, 1, 0], [2, 0, 0], [0, 1, 1]]),
             r"<b>Přečti.</b> $C_{(A,B)}=\begin{pmatrix}1&1&1\\1&0&1\\0&-1&1\end{pmatrix}$. Kontrola 1. sloupce: $a_1+a_2=(1,1,0)^T=b_1$ ✓",
             r"<b>$C_{(B,A)}$</b> stejně z $(B\mid A)$ (nebo jako inverze):" + AB([[1, 1, 0], [2, 0, 0], [0, 1, 1]], [[1, 0, 1], [0, 1, -1], [-1, 0, 1]]),
             r"<b>$[v]_B$</b> $=C_{(B,A)}[v]_A$: řádky krát $(1,-1,2)^T$: $(-1-2-2,\ 1+1+0,\ 1+1+2)^T=(-5,2,4)^T$.",
             r"<b>$v$</b> $=a_1-a_2+2a_3=(1,0,1)^T-(0,1,-1)^T+2(-1,0,1)^T=(-1,-1,4)^T$. Zkouška přes $B$: $-5(1,1,0)^T+2(2,0,0)^T+4(0,1,1)^T=(-1,-1,4)^T$ ✓"],
      res=r"$C_{(A,B)}=\begin{pmatrix}1&1&1\\1&0&1\\0&-1&1\end{pmatrix}$, $C_{(B,A)}=\begin{pmatrix}-1&2&-1\\1&-1&0\\1&-1&1\end{pmatrix}$, $[v]_B=(-5,2,4)^T$, $v=(-1,-1,4)^T$. Celý postup ukáže kalkulačka B (preset „přednáška 3D“)."),
]
