"""Zadání všech dostupných zkoušek ILG 2021/22–2025/26 a jejich řešení.
Zadání přepsaná ze zdrojů (PDF, fotky, ruční přepisy). Řešení počítají solvers.py."""
from solvers import *

# ---------- pomocné formátování zadání ----------
def m(A):
    """matice do TeXu, prvky čísla nebo řetězce (TeX)"""
    return "\\begin{pmatrix}" + "\\\\".join("&".join(x if isinstance(x, str) else ft(x) for x in r) for r in A) + "\\end{pmatrix}"


def v(x, T=False):
    return "[" + ", ".join(a if isinstance(a, str) else ft(a) for a in x) + "]" + ("^T" if T else "")


def sysq(rows, names=None):
    n = len(rows[0]) - 1
    names = names or (['x', 'y', 'z', 't'][:n] if n <= 4 else [f"x_{i+1}" for i in range(n)])
    out = []
    for r in rows:
        s = ''
        for c, nm in zip(r[:n], names):
            if isinstance(c, str):
                if c.startswith('-'):
                    s += (' - ' if s else '-') + c[1:] + nm
                else:
                    s += (' + ' if s else '') + c + nm
                continue
            if c == 0:
                continue
            a = abs(c)
            co = '' if a == 1 else str(a)
            s += ((' - ' if c < 0 else ' + ') if s else ('-' if c < 0 else '')) + co + nm
        rhs = r[n] if isinstance(r[n], str) else ft(r[n])
        out.append(f"{s}&={rhs}")
    return "$$\\begin{aligned}" + "\\\\".join(out) + "\\end{aligned}$$"


def spanq(L):
    return "\\langle " + ", ".join(v(x) for x in L) + "\\rangle"


CLAIMS5 = "a) $L_1=L_2$, b) $L_1\\subseteq L_2$, c) $L_2\\subseteq L_1$, d) {d}, e) $L_1+L_2=V_3(\\mathbb R)$. Vždy zdůvodněte."


def T(q, a, why, kap):
    return dict(q=q, a=a, why=why, kap=kap)


def P(q, typ, kap, sol):
    return dict(q=q, typ=typ, kap=kap, **sol)


TYPES = {
    'det': ('Determinanty', 4),
    'mat': ('Inverze a maticové rovnice', 3),
    'sys': ('Soustavy rovnic', 2),
    'syspar': ('Soustava s parametrem', 2),
    'sub': ('Podprostory, báze, dimenze', 5),
    'lin': ('Lineární zobrazení', 8),
    'coord': ('Souřadnice v bázi', 6),
    'geo': ('Analytická geometrie', 1),
    'gs': ('Gram-Schmidt', 7),
    'proj': ('Ortogonální průmět', 7),
    'eig': ('Vlastní čísla a vektory', 9),
    'eigp': ('Vlastní vektor s parametrem', 9),
    'lu': ('LU rozklad', 10),
    'iter': ('Jacobi, Gauss-Seidel', 10),
}

PAPERS = []


def paper(id, year, term, var, src, test, pis, note='', fmt='standard'):
    PAPERS.append(dict(id=id, year=year, term=term, var=var, src=src, test=test, pis=pis, note=note, fmt=fmt))


# =====================================================================
# 2021/22 – řádný termín, skupina A (jiný formát: 6 příkladů, bez testu)
# =====================================================================
paper('2122-A', '2021/22', 'řádný termín', 'A', 'fitcheats: ILG 2021-22 Řádný A (foto)', [], [
    P(f"<b>(14 b)</b> (a) Je dána soustava s parametrem $c\\in\\mathbb R$:" + sysq([['c', 1, 2, 0], [-1, 'c', 4, 0], [2, 1, 'c', 0]]) +
      "Najděte všechna $c$, pro která soustava a) má právě 1 řešení, b) má nekonečně řešení, c) nemá řešení, d) má nanejvýš tři řešení. (Řešení vyjadřovat nemusíte.)<br>(b) Zjistěte, ve kterém směru ekvivalence $|A|=2\\iff$ matice $A$ není jednotková <b>neplatí</b>. Zdůvodněte kontrapříkladem.",
      'syspar', 2, (lambda r: dict(r, steps=r['steps'] + ["<b>(b)</b> Směr ⇒ platí: $|I|=1\\ne2$, takže matice s $|A|=2$ jednotková být nemůže. Směr ⇐ <b>neplatí</b>: nulová matice $\\begin{pmatrix}0&0\\\\0&0\\end{pmatrix}$ není jednotková, ale $|A|=0\\ne2$."],
                                    res=r['res'] + "; (b) neplatí směr „není jednotková ⇒ $|A|=2$“, kontrapříklad nulová matice"))(
          param_system([['c', 1, 2, 0], [-1, 'c', 4, 0], [2, 1, 'c', 0]], 'c', [('a', 'one'), ('b', 'inf'), ('c', 'none'), ('d', 'atmost', 3)]))),
    P(f"<b>(10 b)</b> Nechť $A={m([[1, 2], [-2, 5]])}$, $B={m([[1, -2], [-2, 6]])}$. Určete matici $C$ tak, aby $B^{{-1}}\\cdot C\\cdot A^{{-1}}=A^T$.",
      'mat', 3, mateq('B^-1CA^-1=A^T', dict(A=[[1, 2], [-2, 5]], B=[[1, -2], [-2, 6]]))),
    P(f"<b>(10 b)</b> Podprostory $V_3(\\mathbb R)$: $L_1={spanq([[1, 2, -1]])}$, $L_2={spanq([[2, 3, 5], [3, 4, 11], [1, 1, 6]])}$. " + CLAIMS5.format(d="$\\{[2,4,-2]\\}\\subseteq L_1\\cap L_2$"),
      'sub', 5, spans([[1, 2, -1]], [[2, 3, 5], [3, 4, 11], [1, 1, 6]], [('a', 'eq'), ('b', 'sub12'), ('c', 'sub21'), ('d', 'vec_in_cap'), ('e', 'sum_full')], vec=[2, 4, -2])),
    P("<b>(10 b)</b> a) Na přímce $p: x=2t,\\ y=-1+t,\\ z=3-t$ najděte bod $A$ nejblíže k bodu $B=[4,4,-2]$. b) Vypočítejte vzdálenost bodů $A,B$.",
      'geo', 1, closest([0, -1, 3], [2, 1, -1], [4, 4, -2])),
    P(f"<b>(10 b)</b> Najděte vlastní čísla a vlastní vektory matice $A={m([[2, 0, 0], [0, 1, 1], [0, 4, 1]])}$.",
      'eig', 9, eig([[2, 0, 0], [0, 1, 1], [0, 4, 1]])),
    P("<b>(10 b)</b> Vektor $\\bar u$ má v bázi $A=([3,2]^T,[-2,2]^T)$ souřadnice $[\\bar u]_A=[1,-2]^T$. Určete jeho souřadnice v bázi $B=([1,1]^T,[1,-2]^T)$. Situaci načrtněte do mřížky.",
      'coord', 6, coords({'A': [[3, 2], [-2, 2]], 'B': [[1, 1], [1, -2]]}, [('a', 'A', [1, -2], ['B'])])),
], note='Starší formát: 6 příkladů (první za 14 b), bez testu. Typy příkladů jsou ale stejné jako dnes.', fmt='old')

# =====================================================================
# 2022/23 – zadání P, A, B, C, F
# =====================================================================
paper('2223-P', '2022/23', 'zkouška', 'P', 'fitcheats: 2022_zkousky_vsechny_terminy.pdf', [
    T(f"$A={m([[1, 2], [3, -1]])}$, $B=(1,2)$. Určete $A\\cdot B^T$.", "$\\begin{pmatrix}5\\\\1\\end{pmatrix}$", "$B^T$ je sloupec $[1,2]^T$: $[1\\cdot1+2\\cdot2,\\ 3\\cdot1-1\\cdot2]^T=[5,1]^T$.", 3),
    T(f"$A={m([[1, 2], [3, -1]])}$. Určete $|A|$.", "$-7$", "$1\\cdot(-1)-2\\cdot3=-7$.", 4),
    T("Platí pro libovolné matice $X,Y$: $|X|=|Y|\\Rightarrow X=Y$? Zdůvodněte.", "Neplatí", f"Kontrapříklad: $X=I$, $Y={m([[2, 0], [0, '\\tfrac12']])}$, obě mají determinant 1, ale $X\\ne Y$.", 4),
    T("$\\bar u=[1,2,3]$, $\\bar v=[-1,-1,1]$. Určete $\\bar u\\cdot\\bar v$.", "$0$", "$-1-2+3=0$ (vektory jsou kolmé).", 1),
    T("$A$ je $3\\times3$, $|A|=0$. Kolik řešení má soustava $A\\cdot[x,y,z]^T=[p,q,r]^T$? (možnosti a–h)", "(d) žádné nebo nekonečně, záleží na pravé straně", "Singulární matice: $h(A)<3$. Podle pravé strany buď $h(A|b)>h(A)$ (žádné), nebo $h(A|b)=h(A)<3$ (nekonečně mnoho). Jediné řešení nastat nemůže.", 2),
], [
    P(f"Vypočítejte determinant matice $Y$, víme-li, že $|X|=-1$, kde $X={m([[1, 0, 2], [1, 2, 3], ['a', '2b', 'a']])}$, $Y={m([[1, 4, 2], [1, 3, 1], ['a', 'a', 'b']])}$, $a,b\\in\\mathbb R$.",
      'det', 4, det_from_X([[1, 0, 2], [1, 2, 3], ['a', '2*b', 'a']], [[1, 4, 2], [1, 3, 1], ['a', 'a', 'b']], ('a', 'b'), -1)),
    P("Na množině reálných čísel řešte soustavu:" + sysq([[2, 3, 3, 4], [1, 2, -1, 3], [4, 5, 11, 6]]), 'sys', 2, system([[2, 3, 3, 4], [1, 2, -1, 3], [4, 5, 11, 6]])),
    P(f"Podprostory $V_3(\\mathbb R)$: $L_1={spanq([[3, 2, 1], [4, 1, 3]])}$, $L_2={spanq([[1, 1, 2], [2, 3, -1], [0, -1, 5]])}$. " + CLAIMS5.format(d="$[0,0,0]\\in L_1\\cap L_2$"),
      'sub', 5, spans([[3, 2, 1], [4, 1, 3]], [[1, 1, 2], [2, 3, -1], [0, -1, 5]], [('a', 'eq'), ('b', 'sub12'), ('c', 'sub21'), ('d', 'zero_in'), ('e', 'sum_full')])),
    P("Lineární transformace $f:\\mathbb R^3\\to\\mathbb R^2$: $f([1,1,3])=[1,2]$, $f([2,1,1])=[2,3]$, $f([3,2,-1])=[3,a]$. Určete $a$ tak, aby $f([0,0,1])=[0,2]$.",
      'lin', 8, linmap_param([[1, 1, 3], [2, 1, 1], [3, 2, -1]], [[1, 2], [2, 3], [3, 'a']], [0, 0, 1], [0, 2], 'a')),
    P(f"Najděte LU rozklad matice ${m([[1, 0, -2], [2, 2, -3], [-3, 2, 6]])}$ a pomocí něj vyřešte soustavu" + sysq([[1, 0, -2, 0], [2, 2, -3, 1], [-3, 2, 6, 2]]),
      'lu', 10, lu([[1, 0, -2], [2, 2, -3], [-3, 2, 6]], [0, 1, 2])),
    P("Najděte ortogonální průmět vektoru $[1,7,-2]$ do roviny generované vektory $[2,1,-1]$, $[0,1,2]$.", 'proj', 7, projection([1, 7, -2], [2, 1, -1], [0, 1, 2])),
    P(f"Najděte vlastní čísla a vlastní vektory matice $A={m([[4, -2], [3, -3]])}$.", 'eig', 9, eig([[4, -2], [3, -3]])),
])

paper('2223-A', '2022/23', 'zkouška', 'A', 'fitcheats: 2022_zkousky_vsechny_terminy.pdf', [
    T(f"$A={m([[2, -1], [3, 4]])}$, $B=(-1,2)$. Určete $B\\cdot A$.", "$(4,\\ 9)$", "Řádek krát matice: $(-1\\cdot2+2\\cdot3,\\ -1\\cdot(-1)+2\\cdot4)=(4,9)$.", 3),
    T(f"$A={m([[1, 2], [3, -1]])}$. Určete $|2A|$.", "$-28$", "$|kA|=k^n|A|$, pro $2\\times2$: $|2A|=4\\cdot(-7)=-28$. Ne $2\\cdot(-7)$!", 4),
    T("Platí: $|X|=1\\Rightarrow X$ je jednotková matice? Zdůvodněte.", "Neplatí", f"Např. $X={m([[1, 1], [0, 1]])}$ má $|X|=1$, ale není jednotková.", 4),
    T("$\\bar u=[1,2,3]$. Určete $\\bar u\\cdot\\bar 0$.", "$0$ (číslo)", "Skalární součin s nulovým vektorem je vždy číslo 0, ne vektor.", 1),
    T("$A$ je $3\\times3$, $|A|\\ne0$. Kolik řešení má $A\\cdot[x,y,z]^T=[1,p,p^2]^T$?", "(d) právě jedno bez ohledu na pravou stranu", "Regulární matice: $x=A^{-1}b$ pro každou pravou stranu, řešení je právě jedno.", 2),
], [
    P(f"Nechť $A={m([[2, 1, -1], [-1, 0, 1], [0, 2, 1]])}$. Určete $A^{{-1}}$, výpočet ověřte zkouškou.", 'mat', 3, inverse([[2, 1, -1], [-1, 0, 1], [0, 2, 1]])),
    P("Je dána soustava s parametrem $a\\in\\mathbb R$:" + sysq([[1, 'a', -1, -1], ['a', 4, 1, 1], [1, 2, 'a', 2]]) + "Určete počet řešení v závislosti na $a$ (řešení hledat nemusíte).",
      'syspar', 2, param_system([[1, 'a', -1, -1], ['a', 4, 1, 1], [1, 2, 'a', 2]], 'a', [('jedno', 'one'), ('žádné', 'none'), ('nekonečně', 'inf')])),
    P("Vektory $[1,2,3,-1]$, $[2,-3,1,5]$, $[4,1,7,3]$ doplňte na bázi prostoru $V_4(\\mathbb R)$.", 'sub', 5, complete_basis([[1, 2, 3, -1], [2, -3, 1, 5], [4, 1, 7, 3]])),
    P("$f:\\mathbb R^3\\to\\mathbb R^2$: $f([1,1,3]^T)=[1,2]^T$, $f([2,1,1]^T)=[2,3]^T$, $f([3,2,-1]^T)=[3,-5]^T$. Určete matici $f$ vzhledem k jednotkové bázi a obraz $\\bar v=[5,3,2]^T$.",
      'lin', 8, linmap_matrix([[1, 1, 3], [2, 1, 1], [3, 2, -1]], [[1, 2], [2, 3], [3, -5]], [5, 3, 2], formula=False)),
    P("Soustava" + sysq([[1, -10, 2, 5], [5, -2, 1, 10], [1, 1, 4, 20]]) + "řešte <b>Jacobiho metodou</b>: je-li třeba, upravte na konvergentní tvar, zapište iterační vztahy a proveďte jeden krok z bodu $(2,0,5)$.",
      'iter', 10, iterate([[1, -10, 2], [5, -2, 1], [1, 1, 4]], [5, 10, 20], [2, 0, 5], 'J', 1)),
    P("Gram-Schmidtem najděte <b>ortonormální</b> bázi prostoru $V\\subseteq\\mathbb R^4$ generovaného vektory $[1,0,1,0]$, $[0,1,2,2]$, $[0,0,4,5]$.", 'gs', 7, gram_schmidt([[1, 0, 1, 0], [0, 1, 2, 2], [0, 0, 4, 5]], True)),
    P(f"Pro které $a,b$ je $\\bar v=[1,0,-2]^T$ vlastním vektorem $A={m([[2, 1, 'a'], [4, 3, 'b'], [-2, 1, 3]])}$ a ke kterému vlastnímu číslu?",
      'eigp', 9, eigparam([[2, 1, 'a'], [4, 3, 'b'], [-2, 1, 3]], [1, 0, -2], ('a', 'b'))),
])

paper('2223-B', '2022/23', 'zkouška', 'B', 'fitcheats: zadani B.pdf (foto)', [
    T(f"$A={m([[2, 1], [3, -4]])}$, $B=(1,-2)$. Určete $B\\cdot A$.", "$(-4,\\ 9)$", "$(1\\cdot2-2\\cdot3,\\ 1\\cdot1-2\\cdot(-4))=(-4,9)$.", 3),
    T(f"$A={m([[1, -2], [3, 1]])}$. Určete $|3A|$.", "$63$", "$|A|=1+6=7$, $|3A|=3^2\\cdot7=63$.", 4),
    T("Platí: má-li čtvercová $X$ na diagonále samé jedničky, pak $|X|=1$?", "Neplatí", f"$X={m([[1, 2], [3, 1]])}$: $|X|=1-6=-5$. (Platí jen pro trojúhelníkové matice.)", 4),
    T("$\\bar u=[1,2,4]$. Určete $\\bar 0\\cdot\\bar u$.", "$0$", "Skalární součin s nulovým vektorem je 0.", 1),
    T("$A$ je $3\\times3$, $|A|\\ne0$. Kolik řešení má $A[x,y,z]^T=[1,p,p^3]^T$?", "(c) právě jedno bez ohledu na pravou stranu", "Regulární matice → vždy jediné řešení.", 2),
], [
    P(f"Nechť $A={m([[2, 1, 1], [-1, 0, -1], [0, 2, -1]])}$. Určete $A^{{-1}}$ a ověřte zkouškou.", 'mat', 3, inverse([[2, 1, 1], [-1, 0, -1], [0, 2, -1]])),
    P("Soustava s parametrem $a$:" + sysq([[1, 'a', 1, 1], ['a', 4, -1, 1], [1, 2, '-a', 2]]) + "Určete počet řešení v závislosti na $a$.",
      'syspar', 2, param_system([[1, 'a', 1, 1], ['a', 4, -1, 1], [1, 2, '-a', 2]], 'a', [('jedno', 'one'), ('žádné', 'none'), ('nekonečně', 'inf')])),
    P("Vektory $[1,3,2,-1]$, $[2,1,-3,5]$, $[4,7,1,4]$ doplňte na bázi $V_4(\\mathbb R)$.", 'sub', 5, complete_basis([[1, 3, 2, -1], [2, 1, -3, 5], [4, 7, 1, 4]])),
    P("$f:\\mathbb R^3\\to\\mathbb R^2$: $f([1,1,3]^T)=[2,1]^T$, $f([2,1,1]^T)=[3,2]^T$, $f([3,2,-1]^T)=[-5,3]^T$. Matice $f$ a obraz $\\bar v=[5,3,2]^T$.",
      'lin', 8, linmap_matrix([[1, 1, 3], [2, 1, 1], [3, 2, -1]], [[2, 1], [3, 2], [-5, 3]], [5, 3, 2], formula=False)),
    P("Soustava" + sysq([[1, 5, -2, 12], [10, -1, 2, 13], [3, -1, 8, 14]]) + "řešte <b>Gauss-Seidelovou</b> metodou: upravte na konvergentní tvar, iterační vztahy, jeden krok z $(0,1,2)$.",
      'iter', 10, iterate([[1, 5, -2], [10, -1, 2], [3, -1, 8]], [12, 13, 14], [0, 1, 2], 'GS', 1)),
    P("Gram-Schmidtem najděte <b>ortonormální</b> bázi $V\\subseteq\\mathbb R^4$ generovaného $[1,0,0,-1]$, $[0,1,2,-2]$, $[0,0,5,-4]$.", 'gs', 7, gram_schmidt([[1, 0, 0, -1], [0, 1, 2, -2], [0, 0, 5, -4]], True)),
    P(f"Pro které $a,b$ je $\\bar v=[2,1,-1]^T$ vlastním vektorem $A={m([['a', 1, 5], [1, -3, 2], ['b', 2, -1]])}$ a k jakému $\\lambda$?",
      'eigp', 9, eigparam([['a', 1, 5], [1, -3, 2], ['b', 2, -1]], [2, 1, -1], ('a', 'b'))),
])

paper('2223-C', '2022/23', 'zkouška', 'C', 'fitcheats: 2022_zkousky_vsechny_terminy.pdf', [
    T(f"Nechť $A={m([[1, -1], [1, 1]])}$. Určete $A^{{-1}}$.", f"${m([['\\tfrac12', '\\tfrac12'], ['-\\tfrac12', '\\tfrac12']])}$", f"$|A|=2$, $A^{{-1}}=\\frac12{m([[1, 1], [-1, 1]])}$.", 3),
    T(f"$A={m([[1, 2], [3, -1]])}$, $B={m([[1, 2, 3], [3, -1, 1]])}$. Určete $B^T\\cdot A$.", f"${m([[10, -1], [-1, 5], [6, 5]])}$", "$B^T$ je $3\\times2$ s řádky $(1,3),(2,-1),(3,1)$; každý vynásob sloupci $A$.", 3),
    T("Čtvercová $X$: platí $|X|=0\\Rightarrow X$ má na diagonále samé nuly?", "Neplatí", f"$X={m([[1, 1], [1, 1]])}$: $|X|=0$, diagonála jsou jedničky.", 4),
    T("Uveďte vektor $\\bar v$ ortogonální k $\\bar u=[1,2]$.", "např. $[2,-1]$", "$[1,2]\\cdot[2,-1]=2-2=0$. (Prohodit složky a u jedné změnit znaménko.)", 1),
    T("Kolik řešení má $x+y=0$ na $\\mathbb R$?", "nekonečně mnoho", "$[x,y]=[t,-t]$, $t\\in\\mathbb R$.", 2),
], [
    P("Řešte soustavu s neznámými $x,y,z,t$:" + sysq([[1, -1, 3, 2, 0], [2, 3, 1, -1, 0], [5, 0, 10, 5, 0]]), 'sys', 2, system([[1, -1, 3, 2, 0], [2, 3, 1, -1, 0], [5, 0, 10, 5, 0]])),
    P(f"Nechť $A={m([[1, 2], [-2, 1], [2, 4], [0, 5]])}$, $B={m([[2, -1], [0, 1], [2, -1], [3, 1]])}$. Určete $|A\\cdot B^T|$.", 'det', 4, abT_det([[1, 2], [-2, 1], [2, 4], [0, 5]], [[2, -1], [0, 1], [2, -1], [3, 1]])),
    P("Vektory $[-1,b+1,b]$, $[b,-2,-1]$, $[-2,4,2]$. Určete $b$ tak, aby generovaný prostor měl dimenzi a) 3, b) 2.", 'sub', 5, dim_param([[-1, 'b+1', 'b'], ['b', -2, -1], [-2, 4, 2]], 'b')),
    P("$f:\\mathbb R^2\\to\\mathbb R^3$: $f([1,2]^T)=[2,3,1]^T$, $f([3,5]^T)=[4,5,-1]^T$. Matice $f$ a obraz $\\bar v=[5,7]^T$.", 'lin', 8, linmap_matrix([[1, 2], [3, 5]], [[2, 3, 1], [4, 5, -1]], [5, 7], formula=False)),
    P(f"Najděte LU rozklad ${m([[2, 1, 0], [-6, -2, 4], [2, -1, -10]])}$ (se zkouškou) a vyřešte" + sysq([[2, 1, 0, -1], [-6, -2, 4, -4], [2, -1, -10, 15]]), 'lu', 10, lu([[2, 1, 0], [-6, -2, 4], [2, -1, -10]], [-1, -4, 15])),
    P("Na přímce $p: x=4+2t,\\ y=-t,\\ z=2+t$ najděte bod nejblíže k bodu $[5,-8,10]$.", 'geo', 1, closest([4, 0, 2], [2, -1, 1], [5, -8, 10], dist=False)),
    P(f"Vlastní čísla a vlastní vektory $A={m([[0, 1, 2], [1, 0, -1], [0, 1, 2]])}$.", 'eig', 9, eig([[0, 1, 2], [1, 0, -1], [0, 1, 2]])),
])

paper('2223-F', '2022/23', 'zkouška', 'F', 'fitcheats: 2022_zkousky_vsechny_terminy.pdf', [
    T(f"$A={m([['a', 1], [4, 'a']])}$. Všechna $a$ s $|A|=0$.", "$a=\\pm2$", "$a^2-4=0$.", 4),
    T("Jsou $\\bar u=[1,2,3]$, $\\bar v=[-3,-3,3]$ ortogonální?", "ano", "$-3-6+9=0$.", 1),
    T("Čtvercová $X$: $|X|=0\\Rightarrow X$ má dva stejné řádky?", "Neplatí", f"$X={m([[1, 2], [2, 4]])}$: řádky jsou jen násobky, ne stejné.", 4),
    T("Jaký geometrický objekt je $\\langle[1,1,2],[2,2,4]\\rangle$?", "b) přímka", "Druhý vektor je 2× první, obal má dimenzi 1: přímka procházející počátkem.", 5),
    T("Příklad soustavy dvou rovnic o dvou neznámých s právě jedním řešením.", "např. $x+y=2,\\ x-y=0$", "Determinant matice soustavy $\\ne0$ (tady $-2$), jediné řešení $x=y=1$.", 2),
], [
    P("Soustava s parametrem $a$:" + sysq([[1, 'a', 2, 1], ['a', 0, -1, 2], [1, 2, 'a', 1]]) + "Počet řešení v závislosti na $a$.",
      'syspar', 2, param_system([[1, 'a', 2, 1], ['a', 0, -1, 2], [1, 2, 'a', 1]], 'a', [('jedno', 'one'), ('žádné', 'none'), ('nekonečně', 'inf')])),
    P(f"Nechť $A={m([[1, 2], [2, 3]])}$, $B={m([[2, -1], [0, 1], [2, -1]])}$. Najděte $X$ tak, aby $A\\cdot X=B$.", 'mat', 3,
      manual("Než začneš počítat, zkontroluj typy matic.",
             ["$A$ je $2\\times2$, takže $A\\cdot X$ má vždy <b>2 řádky</b> (pro $X$ typu $2\\times k$).",
              "$B$ je $3\\times2$, má 3 řádky. Rovnost matic různých typů nastat nemůže.",
              "<span class='muted'>Chyták: kdo by mechanicky počítal $A^{-1}B$, zjistí, že součin $2\\times2$ krát $3\\times2$ ani není definovaný.</span>"],
             "Taková matice $X$ <b>neexistuje</b> (typy nesedí)")),
    P(f"Podprostory: $L_1={spanq([[1, 2, 3], [0, 1, 2]])}$, $L_2={spanq([[1, 2, 3], [1, 3, 5], [1, 5, 9]])}$. " + CLAIMS5.format(d="$[0,0,0]\\in L_1\\cap L_2$"),
      'sub', 5, spans([[1, 2, 3], [0, 1, 2]], [[1, 2, 3], [1, 3, 5], [1, 5, 9]], [('a', 'eq'), ('b', 'sub12'), ('c', 'sub21'), ('d', 'zero_in'), ('e', 'sum_full')])),
    P("Báze $V_3$: $A=([1,0,1]^T,[1,1,0]^T,[0,0,1]^T)$, $B=([2,2,0]^T,[0,0,1]^T,[1,0,1]^T)$. Určete souřadnice $\\bar u=[-1,-3,7]^T$ v obou bázích.",
      'coord', 6, coords({'A': [[1, 0, 1], [1, 1, 0], [0, 0, 1]], 'B': [[2, 2, 0], [0, 0, 1], [1, 0, 1]]}, [('', 'E', [-1, -3, 7], ['A', 'B'])])),
    P("Soustava" + sysq([[10, 1, 2, 15], [1, 5, -2, 12], [3, -1, 20, 9]]) + "<b>Jacobiho metoda</b>: ověřte podmínku konvergence (musí být poznat, co ověřujete), iterační vztahy, jeden krok z $(0,1,2)$.",
      'iter', 10, iterate([[10, 1, 2], [1, 5, -2], [3, -1, 20]], [15, 12, 9], [0, 1, 2], 'J', 1)),
    P("Najděte všechny vektory z $V_3(\\mathbb R)$ kolmé na $\\bar u=[1,-2,5]$. Jak prostor vypadá geometricky? Dimenze a příklad báze.", 'sub', 5,
      manual("Kolmost = skalární součin 0. To je jedna homogenní rovnice.",
             ["$[x,y,z]\\cdot[1,-2,5]=0\\iff x-2y+5z=0$.",
              "Jedna rovnice o třech neznámých, hodnost 1 → dvě volné neznámé: $y=s$, $z=t$, $x=2s-5t$.",
              "$[x,y,z]=s[2,1,0]+t[-5,0,1]$, $s,t\\in\\mathbb R$.",
              "Kontrola: $[2,1,0]\\cdot[1,-2,5]=0$ ✓, $[-5,0,1]\\cdot[1,-2,5]=0$ ✓."],
             "Rovina procházející počátkem s normálou $\\bar u$, dimenze 2, báze např. $[2,1,0]$, $[-5,0,1]$")),
    P(f"Pro které $a,b$ je $\\bar v=[1,-1,b]^T$ vlastním vektorem $A={m([['a', 0, 1], [-1, 2, 0], [0, -2, 2]])}$ a k jakému $\\lambda$?",
      'eigp', 9, eigparam([['a', 0, 1], [-1, 2, 0], [0, -2, 2]], [1, -1, 'b'], ('a', 'b'))),
])

# =====================================================================
# 2023/24
# =====================================================================
HAND = 'Zadání je přepsané z ručních poznámek studenta, matice nemusí přesně odpovídat originálu. Jako trénink je ale řešení správné pro zadání tak, jak je tu napsané.'
paper('2324-P', '2023/24', 'předtermín', 'zadání 4', 'fitcheats: Predtermín_zadanie_4 (ruční přepis)', [
    T(f"$A={m([[4, 1], [-1, 2], [-2, 3]])}$, $B={m([[1, 2], [3, 1], [2, -4]])}$. Určete $B^T\\cdot A$.", f"${m([[-3, 13], [15, -8]])}$", "$B^T$ je $2\\times3$, $A$ je $3\\times2$, výsledek $2\\times2$. Řádek $(1,3,2)$: $(4-3-4,\\ 1+6+6)=(-3,13)$; řádek $(2,1,-4)$: $(8-1+8,\\ 2+2-12)=(15,-8)$.", 3),
    T("Najděte rovnici osy úsečky $XY$, kde $X=[-1,2]$, $Y=[-5,-4]$.", "$2x+3y+9=0$", "Střed $S=[-3,-1]$, normála = směr úsečky $\\overrightarrow{XY}=(-4,-6)\\sim(2,3)$. $2x+3y+c=0$ přes $S$: $c=9$.", 1),
    T("Uveďte příklad matice $A$, pro kterou $|A|=-2$.", f"např. ${m([[1, 0], [0, -2]])}$", "Diagonální matice: determinant je součin diagonály.", 4),
    T("Doplňte $\\{[0,1,3],[0,0,5]\\}$ na bázi $V_3(\\mathbb R)$.", "$[1,0,0]$", "Matice ze tří vektorů $[1,0,0],[0,1,3],[0,0,5]$ je trojúhelníková s determinantem $5\\ne0$.", 5),
    T(f"Je $\\bar v=[1,2]^T$ vlastním vektorem ${m([[0, -1], [1, -1]])}$?", "ne", "$A\\bar v=[-2,-1]^T$, to není násobek $[1,2]^T$.", 9),
], [
    P("Řešte na $\\mathbb R$:" + sysq([[5, -1, -3, 14, -5], [1, -2, 3, 4, -1], [-1, -1, 3, -2, 1]], ['a', 'b', 'c', 'd']), 'sys', 2, system([[5, -1, -3, 14, -5], [1, -2, 3, 4, -1], [-1, -1, 3, -2, 1]], ['a', 'b', 'c', 'd'])),
    P("Určete všechna $d$, pro která má soustava a) právě 1 řešení, b) aspoň 2 řešení:" + sysq([[3, 'd', 1, 3], ['d', 3, 1, 3], [1, 3, 'd', 3]]),
      'syspar', 2, param_system([[3, 'd', 1, 3], ['d', 3, 1, 3], [1, 3, 'd', 3]], 'd', [('a', 'one'), ('b', 'atleast', 2)])),
    P(f"Najděte LU rozklad ${m([[1, 0, 2], [-4, 2, -9], [1, -4, 3]])}$ a pomocí něj vyřešte" + sysq([[1, 0, 2, 0], [-4, 2, -9, 1], [1, -4, 3, -1]]), 'lu', 10, lu([[1, 0, 2], [-4, 2, -9], [1, -4, 3]], [0, 1, -1])),
    P("Vektory $[1,a,1]$, $[-1,3,-1]$, $[3,-6,a]$. Určete $a$ tak, aby generovaný prostor měl a) dimenzi nejvýš 2, b) dimenzi 3.", 'sub', 5, dim_param([[1, 'a', 1], [-1, 3, -1], [3, -6, 'a']], 'a', ('max2', '3'))),
    P("$f:\\mathbb R^3\\to\\mathbb R^2$: $f([1,2,1]^T)=[1,4]^T$, $f([1,1,3]^T)=[0,3]^T$, $f([2,3,-1]^T)=[1,b]^T$. Určete $b$, aby $f([0,0,1]^T)=[0,5]^T$.",
      'lin', 8, linmap_param([[1, 2, 1], [1, 1, 3], [2, 3, -1]], [[1, 4], [0, 3], [1, 'b']], [0, 0, 1], [0, 5], 'b')),
    P("Gram-Schmidtem najděte <b>ortonormální</b> bázi $V\\subseteq\\mathbb R^4$ generovaného $[1,1,2,0]$, $[0,-2,-2,1]$, $[0,0,0,3]$.", 'gs', 7, gram_schmidt([[1, 1, 2, 0], [0, -2, -2, 1], [0, 0, 0, 3]], True)),
    P(f"Pro které $x,y$ je $\\bar v=[0,1,2,-2]^T$ vlastním vektorem $B={m([[-1, 2, 1, 2], [1, -1, 1, 2], [1, 2, 'y', -1], [1, 'x', -1, 2]])}$ a k jakému $\\lambda$?",
      'eigp', 9, eigparam([[-1, 2, 1, 2], [1, -1, 1, 2], [1, 2, 'y', -1], [1, 'x', -1, 2]], [0, 1, 2, -2], ('x', 'y'))),
], note=HAND)

paper('2324-1', '2023/24', '1. termín', '', 'fitcheats: prvni termin.pdf (ruční přepis)', [
    T("Rovnice přímky $p$, která prochází bodem $A=[2,4]$ a je rovnoběžná s $y=2x+17$.", "$y=2x$", "Rovnoběžná = stejná směrnice 2: $y=2x+c$, dosaď $A$: $4=4+c$, $c=0$.", 1),
    T(f"$A={m([[1, 2], [1, 3]])}$, $B={m([[-2, 3], [1, -1]])}$. Je $B$ inverzní k $A$?", "ne", f"$A\\cdot B={m([[0, 1], [1, 0]])}\\ne I$. Správně $A^{{-1}}={m([[3, -2], [-1, 1]])}$.", 3),
    T(f"$A={m([[1, 2, 3], [-1, 3, 2]])}$, $B={m([[1, 1], [1, 1], [2, -1]])}$. Určete $|AB|$.", "$0$", f"$AB={m([[9, 0], [6, 0]])}$, nulový sloupec, $|AB|=0$.", 4),
    T("$\\bar u=[1,2,-1]$. Uveďte nenulový $\\bar v$ ortogonální k $\\bar u$.", "např. $[1,0,1]$", "$1+0-1=0$.", 1),
    T("$f$ lineární, $f([1,0,0]^T)=[-1,2]^T$, $f([0,1,0]^T)=[3,3]^T$. Určete $f([5,3,0]^T)$.", "$[4,19]^T$", "$5f(e_1)+3f(e_2)=[-5,10]+[9,9]=[4,19]$.", 8),
], [
    P(f"$A={m([[1, -1], [2, -3]])}$, $B={m([[1, 2], [3, 5]])}$. Najděte $X$, aby $A\\cdot X=B$.", 'mat', 3, mateq('AX=B', dict(A=[[1, -1], [2, -3]], B=[[1, 2], [3, 5]]))),
    P(f"$C={m([[3, 1, -1], [1, -1, -2], [1, 1, 1]])}$. Určete $|C^5|$.", 'det', 4,
      manual("$|C^5|=|C|^5$ (determinant součinu je součin determinantů). Mocninu matice nepočítej!",
             [f"$|C|={det_expand_tex([[3, 1, -1], [1, -1, -2], [1, 1, 1]])[0]}$.",
              f"$|C^5|=|C|^5=({ft(det([[3, 1, -1], [1, -1, -2], [1, 1, 1]]))})^5={ft(det([[3, 1, -1], [1, -1, -2], [1, 1, 1]]) ** 5)}$."],
             f"$|C^5|={ft(det([[3, 1, -1], [1, -1, -2], [1, 1, 1]]) ** 5)}$")),
    P(f"$L_1={spanq([[1, 4, 7], [1, 3, 5]])}$, $L_2={spanq([[1, -3, 6], [0, 3, 6], [1, -4, 4]])}$. " + CLAIMS5.format(d="$[0,0,0]\\in L_1\\cap L_2$"),
      'sub', 5, spans([[1, 4, 7], [1, 3, 5]], [[1, -3, 6], [0, 3, 6], [1, -4, 4]], [('a', 'eq'), ('b', 'sub12'), ('c', 'sub21'), ('d', 'zero_in'), ('e', 'sum_full')])),
    P("Na přímce $p: x=3+t,\\ y=-5+3t,\\ z=t$ najděte bod nejblíže k $C=[4,5,2]$.", 'geo', 1, closest([3, -5, 0], [1, 3, 1], [4, 5, 2])),
    P("Soustava" + sysq([[2, -1, 10, 4], [5, 1, -2, 0], [3, -8, 1, 5]]) + "<b>Gauss-Seidelova</b> metoda, jeden krok z bodu $(0,-1,2)$.", 'iter', 10, iterate([[2, -1, 10], [5, 1, -2], [3, -8, 1]], [4, 0, 5], [0, -1, 2], 'GS', 1)),
    P("$f:\\mathbb R^2\\to\\mathbb R^3$: $f([-1,1]^T)=[-2,1,1]^T$, $f([1,2]^T)=[-1,8,2]^T$. Určete matici $f$ a najděte vektor, jehož obraz je $[4,3,-1]^T$.",
      'lin', 8, linmap_matrix([[-1, 1], [1, 2]], [[-2, 1, 1], [-1, 8, 2]], formula=False, find_pre=[4, 3, -1])),
    P(f"Vlastní čísla a vektory $C={m([[0, 0, -3], [1, 2, 0], [-1, -2, 0]])}$.", 'eig', 9, eig([[0, 0, -3], [1, 2, 0], [-1, -2, 0]])),
], note=HAND)

for VAR, tq, pq in [
    ('varianta 1', [
        T("Doplňte $a,b$, aby soustava $3x+4y=5$, $6x+ay=b$ neměla žádné řešení.", "$a=8$, $b\\ne10$", "Levé strany úměrné ($6x+8y=2\\cdot(3x+4y)$), pravá ne: $b\\ne2\\cdot5$.", 2),
        T("Jaký geometrický objekt je $\\langle[2,4,8],[1,2,4]\\rangle$?", "přímka (procházející počátkem)", "$[2,4,8]=2[1,2,4]$, dimenze 1.", 5),
        T("Vektor $\\bar v$ stejného směru jako $\\bar u=[1,-2,1]$ s $\\|\\bar v\\|=1$.", "$\\frac1{\\sqrt6}[1,-2,1]$", "$\\|\\bar u\\|=\\sqrt{1+4+1}=\\sqrt6$, vydělit normou.", 1),
        T(f"$A={m([[1, 2, 3], [0, 5, 5], [0, 0, 2]])}$. Určete $|A|$.", "$10$", "Horní trojúhelníková: součin diagonály $1\\cdot5\\cdot2$.", 4),
        T("$f$ lineární, $f([1,3]^T)=[2,3,1]^T$. Určete $f([3,9]^T)$.", "$[6,9,3]^T$", "$[3,9]=3[1,3]$, tedy $f=3\\cdot[2,3,1]$.", 8),
    ], [
        P(f"$A={m([[1, 3, 1], [2, 6, -1]])}$, $C=(0\\ \\ 0)$. Najděte všechny reálné matice $B$, pro které $C^T=A\\cdot B$.", 'mat', 3,
          (lambda st_res: manual("$C^T$ je nulový sloupec $2\\times1$, takže $B$ je $3\\times1$ a hledáme všechna řešení homogenní soustavy $A\\,B=o$.", st_res[0], st_res[1]))(mat_solve_general([[1, 3, 1], [2, 6, -1]], [[0], [0]], 'B'))),
        P(f"$B={m([['b', 2, -1], [1, 'b', 2], [-1, 1, 'b']])}$. Určete všechna $b\\in\\mathbb Z$, aby $|B|=-1$, a pro ně $B^{{-1}}$.", 'mat', 3, inverse_param([['b', 2, -1], [1, 'b', 2], [-1, 1, 'b']], 'b')),
        P(f"LU rozklad ${m([[-1, 2, 3], [3, -4, -10], [-2, 6, 8]])}$ a řešení" + sysq([[-1, 2, 3, -2], [3, -4, -10, 5], [-2, 6, 8, -2]]), 'lu', 10, lu([[-1, 2, 3], [3, -4, -10], [-2, 6, 8]], [-2, 5, -2])),
        P("Najděte všechna $b$, pro která $\\bar u=[b,2b,b^2]$ a) neleží, b) leží v prostoru generovaném $\\bar v=[1,0,-1]$, $\\bar w=[3,2,1]$.", 'sub', 5, vec_in_span_param(['b', '2*b', 'b**2'], [1, 0, -1], [3, 2, 1], 'b')),
        P("Ortogonální průmět $\\bar v=[1,-5,6]$ do $W=\\langle\\bar a,\\bar b\\rangle$, $\\bar a=[2,1,1]$, $\\bar b=[1,0,-1]$.", 'proj', 7, projection([1, -5, 6], [2, 1, 1], [1, 0, -1])),
        P("Báze $V_2$: $A=([1,1]^T,[2,-1]^T)$, $B=([1,0]^T,[-1,1]^T)$. a) $[\\bar u]_A=[-2,1]^T$, $[\\bar u]_B=?$ b) $[\\bar v]_B=[0,4]^T$, $[\\bar v]_A=?$ Načrtněte.",
          'coord', 6, coords({'A': [[1, 1], [2, -1]], 'B': [[1, 0], [-1, 1]]}, [('a', 'A', [-2, 1], ['B']), ('b', 'B', [0, 4], ['A'])])),
        P(f"Vlastní čísla a vektory matic a) $A$, b) $A-2I$, c) $A^4$, d) $A^{{-1}}$, kde $A={m([[2, 1], [3, 0]])}$.", 'eig', 9, eig([[2, 1], [3, 0]], [('shift', -2), ('pow', 4), ('inv', 0)])),
    ]),
    ('varianta 2', [
        T("Doplňte $a,b$, aby soustava $2x+3y=4$, $6x+ay=b$ měla nekonečně mnoho řešení.", "$a=9$, $b=12$", "Druhá rovnice musí být 3× první.", 2),
        T("Jaký geometrický objekt je $\\langle[1,2,3],[2,4,6]\\rangle$?", "přímka", "Vektory jsou násobky, dimenze 1.", 5),
        T("Vektor stejného směru jako $\\bar u=[-1,3,-2]$ s normou 1.", "$\\frac1{\\sqrt{14}}[-1,3,-2]$", "$\\|\\bar u\\|=\\sqrt{14}$.", 1),
        T(f"$A={m([[1, 0, 0], [2, 3, 0], [3, 2, 2]])}$. Určete $|A|$.", "$6$", "Dolní trojúhelníková: $1\\cdot3\\cdot2$.", 4),
        T("$f$ lineární, $f([1,2]^T)=[3,2,1]^T$. Určete $f([2,4]^T)$.", "$[6,4,2]^T$", "$[2,4]=2[1,2]$.", 8),
    ], [
        P(f"$A={m([[1, 2, 1], [2, 4, 2]])}$, $C={m([[0], [0], [0]])}$. Najděte všechny reálné matice $B$, pro které $C=A^T\\cdot B$.", 'mat', 3,
          (lambda st_res: manual("$A^T$ je $3\\times2$, $C$ je $3\\times1$, takže $B$ je $2\\times1$: homogenní soustava $A^TB=o$.", st_res[0], st_res[1]))(mat_solve_general([[1, 2], [2, 4], [1, 2]], [[0], [0], [0]], 'B'))),
        P(f"$A={m([['a', 2, 2], [2, 'a', 2], [2, -1, 'a']])}$. Všechna $a\\in\\mathbb Z$ s $|A|=-1$ a pro ně $A^{{-1}}$.", 'mat', 3, inverse_param([['a', 2, 2], [2, 'a', 2], [2, -1, 'a']], 'a')),
        P(f"LU rozklad ${m([[-1, 2, 0], [-2, 7, 1], [1, 7, 1]])}$ a řešení" + sysq([[-1, 2, 0, -4], [-2, 7, 1, -6], [1, 7, 1, 0]]), 'lu', 10, lu([[-1, 2, 0], [-2, 7, 1], [1, 7, 1]], [-4, -6, 0])),
        P("Všechna $b$, pro která $\\bar u=[b^2,b,-b]$ a) neleží, b) leží v $\\langle[-1,0,1],[2,1,3]\\rangle$.", 'sub', 5, vec_in_span_param(['b**2', 'b', '-b'], [-1, 0, 1], [2, 1, 3], 'b')),
        P("Ortogonální průmět $\\bar v=[0,1,5]$ do $W=\\langle[0,2,1],[1,0,1]\\rangle$.", 'proj', 7, projection([0, 1, 5], [0, 2, 1], [1, 0, 1])),
        P("Báze $V_2$: $A=([1,1]^T,[-1,1]^T)$, $B=([2,1]^T,[0,1]^T)$. a) $[\\bar u]_A=[1,2]^T$, $[\\bar u]_B=?$ b) $[\\bar v]_B=[3,0]^T$, $[\\bar v]_A=?$",
          'coord', 6, coords({'A': [[1, 1], [-1, 1]], 'B': [[2, 1], [0, 1]]}, [('a', 'A', [1, 2], ['B']), ('b', 'B', [3, 0], ['A'])])),
        P(f"Vlastní čísla a vektory a) $A$, b) $A+2I$, c) $A^3$, d) $A^{{-1}}$ pro $A={m([[3, -2], [1, 0]])}$.", 'eig', 9, eig([[3, -2], [1, 0]], [('shift', 2), ('pow', 3), ('inv', 0)])),
    ])]:
    paper('2324-2' + VAR[-1], '2023/24', '2. termín', VAR, 'fitcheats: ILG-2-term-v' + VAR[-1] + '-2024-01-23.pdf (sken)', tq, pq)

# =====================================================================
# 2024/25 (v kapitolách označeno „2024“)
# =====================================================================
paper('2425-P-A', '2024/25', 'předtermín', 'A', 'ILG_0_24.pdf', [
    T("$L_1=\\langle[1,2,3]\\rangle$, $L_2=\\langle[2,4,6]\\rangle$. Platí $L_1\\subseteq L_2$?", "ano", "$[1,2,3]=\\frac12[2,4,6]$, je to tatáž přímka.", 5),
    T("$\\bar v=[-1,3,-2]$. Určete $\\|\\bar v\\|$.", "$\\sqrt{14}$", "$\\sqrt{1+9+4}$.", 1),
    T(f"$A={m([[1, 0, 0], [0, 3, 0], [3, 2, 2]])}$. $|A|=$?", "$6$", "Dolní trojúhelníková: $1\\cdot3\\cdot2$.", 4),
    T("$f(\\bar u)=[3,2,1]^T$, $f(\\bar v)=[2,3,0]^T$. Určete $f(2\\bar u+3\\bar v)$.", "$[12,13,2]^T$", "$2[3,2,1]+3[2,3,0]=[6,4,2]+[6,9,0]$.", 8),
    T("Doplňte $a,b$, aby $2x+3y=4$, $6x+ay=b$ měla minimálně pět řešení.", "$a=9$, $b=12$", "Aspoň 5 řešení = nekonečně mnoho: druhá rovnice 3× první.", 2),
], [
    P("Všechna $c$, pro která má soustava (a) nanejvýš pět řešení, (b) minimálně pět řešení:" + sysq([[2, -1, 1, 2], [1, 'c', -1, 1], [3, -1, 'c', '3c']]),
      'syspar', 2, param_system([[2, -1, 1, 2], [1, 'c', -1, 1], [3, -1, 'c', '3*c']], 'c', [('a', 'atmost', 5), ('b', 'atleast', 5)])),
    P(f"$A={m([[1, 1], [3, 1]])}$, $B={m([[0, 3], [2, 2]])}$. Určete $X$, aby $XA=B$.", 'mat', 3, mateq('XA=B', dict(A=[[1, 1], [3, 1]], B=[[0, 3], [2, 2]]))),
    P("$f:\\mathbb R^3\\to\\mathbb R^2$: $f([1,2,1]^T)=[1,2]^T$, $f([1,1,3]^T)=[0,3]^T$, $f([2,3,-1]^T)=[1,a]^T$. Určete $a$, aby $f([0,0,6]^T)=[0,6]^T$.",
      'lin', 8, linmap_param([[1, 2, 1], [1, 1, 3], [2, 3, -1]], [[1, 2], [0, 3], [1, 'a']], [0, 0, 6], [0, 6], 'a')),
    P("$L_1=\\langle[1,2,3]\\rangle$, $L_2=\\langle[2,a,3],[a,1,2]\\rangle$. (a) Všechna $a$, aby $L_1+L_2=V_3(\\mathbb R)$. (b) Všechna $a$, aby $L_1\\subseteq L_2$.",
      'sub', 5, line_in_plane([1, 2, 3], [[2, 'a', 3], ['a', 1, 2]], 'a', ['sum_full', 'sub12'])),
    P(f"Vlastní čísla a vektory $A={m([[4, -3], [2, -3]])}$ a vlastní čísla $A^{{-1}}$.", 'eig', 9, eig([[4, -3], [2, -3]], [('inv', 0)])),
    P("Gram-Schmidtem <b>ortonormální</b> bázi $V\\subseteq\\mathbb R^4$ generovaného $[1,-1,2,0]$, $[0,2,-5,1]$, $[0,0,9,-3]$.", 'gs', 7, gram_schmidt([[1, -1, 2, 0], [0, 2, -5, 1], [0, 0, 9, -3]], True)),
    P("Soustava" + sysq([[2, -8, 1, -1], [3, -1, 10, 10], [5, 1, -1, 5]]) + "<b>Gauss-Seidel</b>: upravte na konvergentní tvar, iterační vztahy, jeden krok z $(1,-2,3)$.", 'iter', 10, iterate([[2, -8, 1], [3, -1, 10], [5, 1, -1]], [-1, 10, 5], [1, -2, 3], 'GS', 1)),
])

paper('2425-P-B', '2024/25', 'předtermín', 'B', 'ILG_0_24.pdf', [
    T("$L_1=\\langle[1,2,3]\\rangle$, $L_2=\\langle[2,5,6]\\rangle$. Platí $L_1\\subseteq L_2$?", "ne", "$[2,5,6]$ není násobek $[1,2,3]$ (poměry $2,\\ 2{,}5,\\ 2$), jsou to různé přímky.", 5),
    T("$\\bar v=[1,-3,-2]$. $\\|\\bar v\\|=$?", "$\\sqrt{14}$", "$\\sqrt{1+9+4}$.", 1),
    T(f"$A={m([[1, 0, 0], [0, 9, 0], [3, 3, 2]])}$. $|A|=$?", "$18$", "Trojúhelníková: $1\\cdot9\\cdot2$.", 4),
    T("$f(\\bar u)=[3,2,1]^T$, $f(\\bar v)=[2,3,0]^T$. $f(3\\bar u+2\\bar v)=$?", "$[13,12,3]^T$", "$[9,6,3]+[4,6,0]$.", 8),
    T("Doplňte $a,b$, aby $2x+3y=4$, $6x+by=a$ měla minimálně pět řešení.", "$b=9$, $a=12$", "Pozor na prohozené písmena: koeficient u $y$ je $b$.", 2),
], [
    P("Všechna $c$, pro která má soustava (a) nanejvýš šest řešení, (b) minimálně šest řešení:" + sysq([[2, 1, -1, 2], [1, '-c', 1, 1], [3, 1, '-c', '3c']]),
      'syspar', 2, param_system([[2, 1, -1, 2], [1, '-c', 1, 1], [3, 1, '-c', '3*c']], 'c', [('a', 'atmost', 6), ('b', 'atleast', 6)])),
    P(f"$A={m([[1, -1], [2, 1]])}$, $B={m([[2, 3], [0, 2]])}$. Určete $X$, aby $XA=B$.", 'mat', 3, mateq('XA=B', dict(A=[[1, -1], [2, 1]], B=[[2, 3], [0, 2]]))),
    P("$f([1,2,1]^T)=[2,1]^T$, $f([1,1,3]^T)=[3,0]^T$, $f([2,3,-1]^T)=[a,1]^T$. Určete $a$, aby $f([0,0,6]^T)=[6,0]^T$.",
      'lin', 8, linmap_param([[1, 2, 1], [1, 1, 3], [2, 3, -1]], [[2, 1], [3, 0], ['a', 1]], [0, 0, 6], [6, 0], 'a')),
    P("$L_1=\\langle[1,3,2]\\rangle$, $L_2=\\langle[2,3,a],[a,2,1]\\rangle$. (a) $a$ s $L_1+L_2=V_3$. (b) $a$ s $L_1\\subseteq L_2$.", 'sub', 5, line_in_plane([1, 3, 2], [[2, 3, 'a'], ['a', 2, 1]], 'a', ['sum_full', 'sub12'])),
    P(f"Vlastní čísla a vektory $A={m([[-4, -2], [3, 3]])}$ a vlastní čísla $A^{{-1}}$.", 'eig', 9, eig([[-4, -2], [3, 3]], [('inv', 0)])),
    P("<b>Ortonormální</b> báze $V\\subseteq\\mathbb R^4$ z $[1,-1,0,2]$, $[0,-2,-1,5]$, $[0,0,3,-9]$.", 'gs', 7, gram_schmidt([[1, -1, 0, 2], [0, -2, -1, 5], [0, 0, 3, -9]], True)),
    P("Soustava" + sysq([[3, -1, 5, 3], [2, -10, 3, 15], [8, 2, -1, 3]]) + "<b>Gauss-Seidel</b>, jeden krok z $(2,-2,1)$.", 'iter', 10, iterate([[3, -1, 5], [2, -10, 3], [8, 2, -1]], [3, 15, 3], [2, -2, 1], 'GS', 1)),
])

paper('2425-1-A', '2024/25', '1. termín', 'A', 'ILG_1_24.pdf', [
    T(f"$A={m([[1, 2], [1, 1]])}$. Je pravda, že $|A|=1$?", "ne, $|A|=-1$", "$1\\cdot1-2\\cdot1=-1$.", 4),
    T(f"$A={m([[1, 2], [1, 1]])}$, $B={m([[2, 1], [1, 2]])}$. Je $A\\cdot B={m([[2, 2], [1, 2]])}$?", f"ne, $AB={m([[4, 5], [3, 3]])}$", "Řádek krát sloupec, ne prvek po prvku.", 3),
    T("Doplňte $\\{[-1,2,7],[0,0,3]\\}$ na bázi $V_3(\\mathbb R)$.", "např. $[0,1,0]$", "Pivoty ve sloupcích 1 a 3, chybí schod ve 2. sloupci → $e_2$. Determinant $\\ne0$.", 5),
    T("$L_1=\\langle[3,1,-2]\\rangle$, $L_2=\\langle[6,2,-4]\\rangle$: a) $L_2=2L_1$ b) $L_2=\\frac12L_1$ c) $L_1=L_2$ d) nic", "c) $L_1=L_2$", "Generátory jsou násobky, obal je tatáž přímka. Podprostor se násobením „nezvětší“.", 5),
    T(f"$A={m([[-1, 3], [2, 0]])}$. Je $[1,1]^T$ vlastní vektor?", "ano, $\\lambda=2$", "$A[1,1]^T=[2,2]^T=2[1,1]^T$.", 9),
], [
    P("Řešte" + sysq([[2, -1, 1, 0], [1, 2, 2, 0], [5, -5, 1, 0]]), 'sys', 2, system([[2, -1, 1, 0], [1, 2, 2, 0], [5, -5, 1, 0]])),
    P(f"$A={m([['a', -1, 1], [1, -2, 'a'], ['a', -1, 2]])}$. Všechna $a\\in\\mathbb Z$ s $|A|=-1$, pro ně $A^{{-1}}$.", 'mat', 3, inverse_param([['a', -1, 1], [1, -2, 'a'], ['a', -1, 2]], 'a')),
    P("$L_1=\\langle[a,1,0]\\rangle$, $L_2=\\langle[1,a,-1],[a,4,-2]\\rangle$. (a) Dimenze $L_2$ v závislosti na $a$. (b) Všechna $a$ s $L_1\\subseteq L_2$.", 'sub', 5, line_in_plane(['a', 1, 0], [[1, 'a', -1], ['a', 4, -2]], 'a', ['dimL2', 'sub12'])),
    P("Na přímce $p: x=1-t,\\ y=2+3t,\\ z=3-2t$ najděte bod nejblíže k $A=[0,3,-9]$.", 'geo', 1, closest([1, 2, 3], [-1, 3, -2], [0, 3, -9])),
    P(f"LU rozklad ${m([[2, -1, 0], [-4, 3, -3], [6, -1, -3]])}$ a řešení" + sysq([[2, -1, 0, -1], [-4, 3, -3, 2], [6, -1, -3, 0]]), 'lu', 10, lu([[2, -1, 0], [-4, 3, -3], [6, -1, -3]], [-1, 2, 0])),
    P("Báze $A=([1,1]^T,[1,2]^T)$, $B=([2,1]^T,[0,1]^T)$. Obě matice přechodu. a) $[\\bar u]_A=[1,2]^T$: $\\bar u$, $[\\bar u]_B$. b) $[\\bar v]_B=[3,0]^T$: $\\bar v$, $[\\bar v]_A$.",
      'coord', 6, coords({'A': [[1, 1], [1, 2]], 'B': [[2, 1], [0, 1]]}, [('a', 'A', [1, 2], ['B']), ('b', 'B', [3, 0], ['A'])], trans=True)),
    P(f"Pro které $a,b$ je $\\bar v=[1,2,3,0]^T$ vlastním vektorem $A={m([['a', -1, 2, 3], [1, 2, 1, 3], [1, -2, 'b', 1], [2, 2, -2, 3]])}$?", 'eigp', 9, eigparam([['a', -1, 2, 3], [1, 2, 1, 3], [1, -2, 'b', 1], [2, 2, -2, 3]], [1, 2, 3, 0], ('a', 'b'))),
])

paper('2425-1-B', '2024/25', '1. termín', 'B', 'ILG_1_24.pdf', [
    T(f"$A={m([[1, 3], [1, 1]])}$. Je $|A|=2$?", "ne, $|A|=-2$", "$1-3=-2$.", 4),
    T(f"$A={m([[1, 3], [1, 1]])}$, $B={m([[3, 1], [1, 3]])}$. Je $AB={m([[3, 3], [1, 3]])}$?", f"ne, $AB={m([[6, 10], [4, 4]])}$", "Řádek krát sloupec.", 3),
    T("Doplňte $\\{[1,3,7],[0,3,0]\\}$ na bázi $V_3$.", "např. $[0,0,1]$", "Schody ve sloupcích 1, 2; chybí 3. sloupec.", 5),
    T("$L_1=\\langle[2,-1,3]\\rangle$, $L_2=\\langle[6,-3,9]\\rangle$: a) $L_2=3L_1$ b) $L_2=\\frac13L_1$ c) $L_1=L_2$ d) nic", "c)", "Tatáž přímka.", 5),
    T(f"$A={m([[1, 3], [-2, 0]])}$. Je $[-1,1]^T$ vlastní vektor?", "ne", "$A[-1,1]^T=[2,2]^T$, není násobek $[-1,1]^T$.", 9),
], [
    P("Řešte" + sysq([[2, -1, 1, 1], [1, 2, 2, 2], [4, -7, -1, -1]]), 'sys', 2, system([[2, -1, 1, 1], [1, 2, 2, 2], [4, -7, -1, -1]])),
    P(f"$B={m([[1, 'b', 1], [2, 1, 'b'], [1, 'b', 2]])}$. Všechna $b\\in\\mathbb Z$ s $|B|=-1$, pro ně $B^{{-1}}$.", 'mat', 3, inverse_param([[1, 'b', 1], [2, 1, 'b'], [1, 'b', 2]], 'b')),
    P("$L_1=\\langle[0,a,1]\\rangle$, $L_2=\\langle[1,a,-3],[a,4,6]\\rangle$. (a) $\\dim L_2$ podle $a$. (b) $a$ s $L_1\\subseteq L_2$.", 'sub', 5, line_in_plane([0, 'a', 1], [[1, 'a', -3], ['a', 4, 6]], 'a', ['dimL2', 'sub12'])),
    P("Na přímce $p: x=1+t,\\ y=2-3t,\\ z=3+2t$ bod nejblíže k $A=[2,3,-3]$.", 'geo', 1, closest([1, 2, 3], [1, -3, 2], [2, 3, -3])),
    P(f"LU rozklad ${m([[-1, 2, 0], [3, -4, 3], [-1, 6, 3]])}$ a řešení" + sysq([[-1, 2, 0, -1], [3, -4, 3, 2], [-1, 6, 3, 0]]), 'lu', 10, lu([[-1, 2, 0], [3, -4, 3], [-1, 6, 3]], [-1, 2, 0])),
    P("Báze $A=([1,-1]^T,[1,0]^T)$, $B=([2,1]^T,[1,1]^T)$. Obě matice přechodu. a) $[\\bar u]_A=[1,2]^T$. b) $[\\bar v]_B=[3,0]^T$.",
      'coord', 6, coords({'A': [[1, -1], [1, 0]], 'B': [[2, 1], [1, 1]]}, [('a', 'A', [1, 2], ['B']), ('b', 'B', [3, 0], ['A'])], trans=True)),
    P(f"Pro které $a,b$ je $\\bar v=[2,1,3,0]^T$ vlastním vektorem $A={m([[-2, 'a', 4, 1], [2, 1, 1, 2], [-2, 1, 'b', -1], [2, 2, -2, 3]])}$?", 'eigp', 9, eigparam([[-2, 'a', 4, 1], [2, 1, 1, 2], [-2, 1, 'b', -1], [2, 2, -2, 3]], [2, 1, 3, 0], ('a', 'b'))),
])

paper('2425-2-A', '2024/25', '2. termín', 'A', 'ILG_2_24.pdf', [
    T(f"$A={m([[1, 2, 3], [-1, 0, 2]])}$, $B={m([[-1, 0, 2], [-1, 1, 2]])}$. Určete $A\\cdot B^T$.", f"${m([[5, 7], [5, 5]])}$", "Prvek $(i,j)$ = $i$-tý řádek $A$ krát $j$-tý řádek $B$.", 3),
    T(f"$A={m([[1, 2], [-1, 0]])}$. $|2A|=$?", "$8$", "$|A|=2$, $|2A|=2^2\\cdot2$.", 4),
    T("$\\bar u=[1,2,5]$, $\\bar v=[-2,-1,1]$. Jsou ortogonální?", "ne", "$-2-2+5=1\\ne0$.", 1),
    T("Tvoří $[0,0,7],[0,1,2],[1,2,3]$ bázi $V_3$?", "ano", "Determinant (trojúhelníková po prohození) je $\\pm7\\ne0$.", 5),
    T("$A$ je $3\\times3$, $|A|=0$, soustava $Ax=o$: a) právě tři b) aspoň tři c) nejvýše tři d) žádné", "b) aspoň tři", "Homogenní se singulární maticí má nekonečně mnoho řešení, tedy i aspoň tři.", 2),
], [
    P(f"Určete $|Y|$, víme-li, že $|X|=4$: $X={m([[2, 2, 0], [1, -1, 2], ['a', '2a', '3b']])}$, $Y={m([[3, 1, 'a'], [1, 1, '-2a'], [4, 2, '3b']])}$.", 'det', 4, det_from_X([[2, 2, 0], [1, -1, 2], ['a', '2*a', '3*b']], [[3, 1, 'a'], [1, 1, '-2*a'], [4, 2, '3*b']], ('a', 'b'), 4)),
    P(f"$A={m([[2, -1, -1], [1, 0, 1], [-2, 1, 0]])}$. Určete $A^{{-1}}$, $|A|$, $|A^{{-1}}|$.", 'mat', 3, inverse([[2, -1, -1], [1, 0, 1], [-2, 1, 0]], ['det', 'detinv'])),
    P("Vektory $[b,-1,b+1]$, $[-1,b,-2]$, $[2,-2,4]$: $b$ pro dimenzi a) 3, b) 2.", 'sub', 5, dim_param([['b', -1, 'b+1'], [-1, 'b', -2], [2, -2, 4]], 'b')),
    P("Ověřte, že $A=([1,0,1]^T,[-1,2,0]^T,[2,1,1]^T)$ je báze $V_3$. a) $\\bar u$ s $[\\bar u]_A=[-1,1,0]^T$. b) Souřadnice $\\bar v=[0,1,2]^T$ v bázi $A$.",
      'coord', 6, coords({'A': [[1, 0, 1], [-1, 2, 0], [2, 1, 1]]}, [('a', 'A', [-1, 1, 0], []), ('b', 'E', [0, 1, 2], ['A'])])),
    P("$f:\\mathbb R^2\\to\\mathbb R^3$: $f([1,1]^T)=[-3,3,-6]^T$, $f([2,-1]^T)=[9,-9,18]^T$. a) Matice a předpis. b) Obraz $\\bar u=[3,1]^T$. c) Jádro.", 'lin', 8, linmap_matrix([[1, 1], [2, -1]], [[-3, 3, -6], [9, -9, 18]], [3, 1], kernel=True)),
    P("Ortogonální průmět $\\bar v=[2,9,2]$ do $W=\\langle[3,0,-1],[0,1,2]\\rangle$.", 'proj', 7, projection([2, 9, 2], [3, 0, -1], [0, 1, 2])),
    P(f"Vlastní čísla a vektory $A={m([[2, 3, -3], [0, 2, 0], [0, 3, -1]])}$.", 'eig', 9, eig([[2, 3, -3], [0, 2, 0], [0, 3, -1]])),
])

paper('2425-2-B', '2024/25', '2. termín', 'B', 'ILG_2_24.pdf', [
    T(f"$A={m([[1, 2, 3], [-1, 0, 2]])}$, $B={m([[-1, 0, 2], [-1, 1, 2]])}$. Určete $A^T\\cdot B$.", f"${m([[0, -1, 0], [-2, 0, 4], [-5, 2, 10]])}$", "$A^T$ je $3\\times2$, $B$ je $2\\times3$, výsledek $3\\times3$.", 3),
    T(f"$A={m([[-1, 0], [1, 2]])}$. $|2A|=$?", "$-8$", "$|A|=-2$, krát $2^2$.", 4),
    T("$\\bar u=[1,2,4]$, $\\bar v=[-2,-1,1]$ ortogonální?", "ano", "$-2-2+4=0$.", 1),
    T("Tvoří $[0,0,7],[0,0,2],[1,2,3]$ bázi $V_3$?", "ne", "$[0,0,7]$ a $[0,0,2]$ jsou závislé.", 5),
    T("$|A|=0$, $Ax=o$: a) nejvýše čtyři b) aspoň čtyři c) žádné d) právě čtyři", "b) aspoň čtyři", "Nekonečně mnoho řešení.", 2),
], [
    P(f"Určete $|Y|$, víme-li, že $|X|=-8$: $X={m([[2, 2, 0], [1, -1, -2], ['2a', 'a', '3b']])}$, $Y={m([['-a', -2, 3], ['2a', 0, 1], ['-3b', -2, 4]])}$.", 'det', 4, det_from_X([[2, 2, 0], [1, -1, -2], ['2*a', 'a', '3*b']], [['-a', -2, 3], ['2*a', 0, 1], ['-3*b', -2, 4]], ('a', 'b'), -8)),
    P(f"$A={m([[1, 1, -2], [1, 0, 1], [0, 1, -2]])}$. Určete $A^{{-1}}$, $|A|$, $|A\\cdot A^T|$.", 'mat', 3, inverse([[1, 1, -2], [1, 0, 1], [0, 1, -2]], ['det', 'detAAT'])),
    P("Vektory $[-1,a+1,a]$, $[a,-2,-1]$, $[-2,4,2]$: $a$ pro dimenzi a) 3, b) 2.", 'sub', 5, dim_param([[-1, 'a+1', 'a'], ['a', -2, -1], [-2, 4, 2]], 'a')),
    P("Ověřte, že $A=([1,1,0]^T,[0,-1,2]^T,[1,2,1]^T)$ je báze. a) $\\bar u$ s $[\\bar u]_A=[0,1,1]^T$. b) $[\\bar v]_A$ pro $\\bar v=[-1,-1,3]^T$.",
      'coord', 6, coords({'A': [[1, 1, 0], [0, -1, 2], [1, 2, 1]]}, [('a', 'A', [0, 1, 1], []), ('b', 'E', [-1, -1, 3], ['A'])])),
    P("$f([1,1]^T)=[1,-2,-1]^T$, $f([1,3]^T)=[-3,6,3]^T$. a) Matice a předpis. b) Obraz $[2,1]^T$. c) Jádro.", 'lin', 8, linmap_matrix([[1, 1], [1, 3]], [[1, -2, -1], [-3, 6, 3]], [2, 1], kernel=True)),
    P("Ortogonální průmět $\\bar v=[4,3,10]$ do $W=\\langle[1,2,-1],[0,5,-2]\\rangle$.", 'proj', 7, projection([4, 3, 10], [1, 2, -1], [0, 5, -2])),
    P(f"Vlastní čísla a vektory $A={m([[-1, 3, 0], [0, 2, 0], [-3, 3, 2]])}$.", 'eig', 9, eig([[-1, 3, 0], [0, 2, 0], [-3, 3, 2]])),
])

paper('2425-3', '2024/25', '3. termín', '', 'ILG_3_24.pdf', [
    T("Kolik řešení má $x+y=0$ na $\\mathbb R$? Zapište je.", "nekonečně mnoho: $[t,-t]$, $t\\in\\mathbb R$", "Jedna rovnice, dvě neznámé, jeden parametr.", 2),
    T(f"$A={m([[1, 2], [1, 0]])}$, $B={m([[1, 2], [2, 4]])}$. $|A\\cdot B|=$?", "$0$", "$|AB|=|A|\\cdot|B|=(-2)\\cdot0$.", 4),
    T("$\\bar u=[1,2]$, $\\bar v=[-2,-1]$. Tvoří ortogonální bázi $V_2$?", "ne", "Báze ano (nejsou násobky), ale $\\bar u\\cdot\\bar v=-4\\ne0$.", 7),
    T("$f(\\bar u)=[3,-2]^T$, $f(\\bar v)=[-2,3]^T$. $f(3\\bar u-2\\bar v)=$?", "$[13,-12]^T$", "$[9,-6]-[-4,6]$.", 8),
    T("Jaký geometrický objekt je $\\langle[-1,2,3],[0,1,2]\\rangle$?", "d) rovina", "Vektory nejsou násobky, dimenze 2: rovina procházející počátkem.", 5),
], [
    P(f"$A={m([[4, 2, 0, -1], [0, -2, 2, 0]])}$, $B={m([[2, -1, -4, 0], [1, 2, -2, 3]])}$. Určete $|A^TB|$.", 'det', 4, abT_det([[4, 2, 0, -1], [0, -2, 2, 0]], [[2, -1, -4, 0], [1, 2, -2, 3]], 'ATB')),
    P(f"$A={m([[1, 1, -2], [1, 1, -1], [1, 2, 3]])}$, $B={m([[0, 3, 2], [2, 2, -1], [3, 2, 1]])}$. Určete $X$, aby $B=XA$.", 'mat', 3, mateq('XA=B', dict(A=[[1, 1, -2], [1, 1, -1], [1, 2, 3]], B=[[0, 3, 2], [2, 2, -1], [3, 2, 1]]))),
    P("Řešte" + sysq([[1, 3, -2, 4, 0], [2, 7, -5, 5, 0], [1, 2, -1, -3, 0]], ['x_1', 'x_2', 'x_3', 'x_4']), 'sys', 2, system([[1, 3, -2, 4, 0], [2, 7, -5, 5, 0], [1, 2, -1, -3, 0]], ['x_1', 'x_2', 'x_3', 'x_4'])),
    P("$M=\\{[1,2,1,2],[4,4,1,3],[9,2,-1,0]\\}$. Dimenze prostoru generovaného $M$, doplňte $M$ na bázi $V_4$.", 'sub', 5, complete_basis([[1, 2, 1, 2], [4, 4, 1, 3], [9, 2, -1, 0]])),
    P("Báze $A=([5,2]^T,[1,3]^T)$. a) Souřadnice $\\bar u=[4,-1]^T$ v $A$. b) $\\bar v$ s $[\\bar v]_A=[1,-2]^T$. Načrtněte.", 'coord', 6, coords({'A': [[5, 2], [1, 3]]}, [('a', 'E', [4, -1], ['A']), ('b', 'A', [1, -2], [])])),
    P("Gram-Schmidtem <b>ortogonální</b> bázi $V\\subseteq\\mathbb R^4$ z $[1,2,-3,0]$, $[0,-2,8,1]$, $[0,0,28,9]$, s kontrolou.", 'gs', 7, gram_schmidt([[1, 2, -3, 0], [0, -2, 8, 1], [0, 0, 28, 9]])),
    P(f"Pro které $a$ je $\\bar v=[-1,2,2]^T$ vlastním vektorem $A={m([[4, 'a', 1], [-2, 1, 0], [-2, 0, 1]])}$? Najděte zbylá vlastní čísla.", 'eigp', 9, eigparam([[4, 'a', 1], [-2, 1, 0], [-2, 0, 1]], [-1, 2, 2], ('a',), rest=True)),
])

# =====================================================================
# 2025/26
# =====================================================================
paper('2526-P-A', '2025/26', 'předtermín', 'A', 'zkouska25_26.pdf', [
    T(f"$A={m([[1, 2], [0, 2]])}$. $|A|=$?", "$2$", "Trojúhelníková.", 4),
    T(f"Inverze k $A={m([[1, 2], [0, 2]])}$.", f"${m([[1, -1], [0, '\\tfrac12']])}$", f"$\\frac12{m([[2, -2], [0, 1]])}$.", 3),
    T("Řešte $x+2y=0$, $x+4y=0$.", "jen $[0,0]$", "Determinant $2\\ne0$, homogenní soustava má jen nulové řešení.", 2),
    T("Leží $A=[-2,2,4]$ na $p: x=3-t,\\ y=1+2t,\\ z=-1+t$?", "ne", "Z $x$: $t=5$, pak $y=11\\ne2$.", 1),
    T("Je $[1,2,3]$ lineární kombinací $[-1,-1,2]$, $[1,1,-2]$?", "ne", "Druhý vektor je $-1\\times$ první, kombinace jsou jen násobky $[-1,-1,2]$; $[1,2,3]$ násobkem není.", 5),
], [
    P("Všechna $a$, pro která má soustava (a) právě jedno, (b) alespoň dvě, (c) nanejvýš dvě řešení:" + sysq([['a', 1, -1, 0], [-1, 'a', 3, 0], [1, 2, 1, 0]]),
      'syspar', 2, param_system([['a', 1, -1, 0], [-1, 'a', 3, 0], [1, 2, 1, 0]], 'a', [('a', 'one'), ('b', 'atleast', 2), ('c', 'atmost', 2)])),
    P(f"$A={m([[1, 2], [0, 2]])}$, $B={m([[1, 1], [3, 1]])}$, $C={m([[1, 3], [0, 2]])}$. Určete $X$, aby $AXB^{{-1}}=C$.", 'mat', 3, mateq('AXB^-1=C', dict(A=[[1, 2], [0, 2]], B=[[1, 1], [3, 1]], C=[[1, 3], [0, 2]]))),
    P(f"$L_1={spanq([[1, 2, 3], [2, 3, 1], [1, 1, -2]])}$, $L_2={spanq([[1, 4, 7], [1, 3, 5], [1, 1, 2]])}$. " + CLAIMS5.format(d="$\\{[0,0,0]\\}\\subseteq L_1\\cap L_2$"),
      'sub', 5, spans([[1, 2, 3], [2, 3, 1], [1, 1, -2]], [[1, 4, 7], [1, 3, 5], [1, 1, 2]], [('a', 'eq'), ('b', 'sub12'), ('c', 'sub21'), ('d', 'zero_in'), ('e', 'sum_full')])),
    P("Báze $A=([2,1]^T,[-1,2]^T)$, $B=([2,3]^T,[1,-1]^T)$. $[\\bar v]_B=[0,5]^T$: určete $\\bar v$ a $[\\bar v]_A$. Načrtněte.", 'coord', 6, coords({'A': [[2, 1], [-1, 2]], 'B': [[2, 3], [1, -1]]}, [('', 'B', [0, 5], ['A'])])),
    P("Na $p: x=3-t,\\ y=1+2t,\\ z=-1+t$ bod s minimální vzdáleností od $A=[-2,2,4]$, i vzdálenost.", 'geo', 1, closest([3, 1, -1], [-1, 2, 1], [-2, 2, 4])),
    P(f"Vlastní čísla a vektory $A={m([[2, 1, 0], [0, 1, 0], [1, 1, 1]])}$.", 'eig', 9, eig([[2, 1, 0], [0, 1, 0], [1, 1, 1]])),
    P(f"LU rozklad ${m([[1, -3, 2], [2, -4, 5], [-3, 11, -6]])}$ a řešení" + sysq([[1, -3, 2, 1], [2, -4, 5, 5], [-3, 11, -6, -1]]), 'lu', 10, lu([[1, -3, 2], [2, -4, 5], [-3, 11, -6]], [1, 5, -1])),
])

paper('2526-P-B', '2025/26', 'předtermín', 'B', 'zkouska25_26.pdf', [
    T(f"$B={m([[1, 0], [1, 2]])}$. $|B|=$?", "$2$", "Trojúhelníková.", 4),
    T(f"Inverze k $B={m([[1, 0], [1, 2]])}$.", f"${m([[1, 0], ['-\\tfrac12', '\\tfrac12']])}$", f"$\\frac12{m([[2, 0], [-1, 1]])}$.", 3),
    T("Řešte $x+2y=0$, $x+y=0$.", "jen $[0,0]$", "Determinant $-1\\ne0$.", 2),
    T("Leží $B=[4,-2,2]$ na $p: x=-1+t,\\ y=3-t,\\ z=1+2t$?", "ne", "$t=5$ z $x$ i $y$, ale $z=11\\ne2$.", 1),
    T("Je $[1,2,3]$ kombinací $[1,-1,2]$, $[-1,1,-2]$?", "ne", "Vektory jsou opačné, obal je přímka; $[1,2,3]$ na ní neleží.", 5),
], [
    P("Všechna $b$, pro která má soustava (a) právě jedno, (b) alespoň tři, (c) nanejvýš pět řešení:" + sysq([[-1, 1, 'b', 0], [3, 'b', -1, 0], [1, 2, 1, 0]]),
      'syspar', 2, param_system([[-1, 1, 'b', 0], [3, 'b', -1, 0], [1, 2, 1, 0]], 'b', [('a', 'one'), ('b', 'atleast', 3), ('c', 'atmost', 5)])),
    P(f"$A={m([[1, 3], [1, 2]])}$, $B={m([[1, 0], [1, 2]])}$, $C={m([[1, 2], [0, 2]])}$. $X$ s $A^{{-1}}XB=C$.", 'mat', 3, mateq('A^-1XB=C', dict(A=[[1, 3], [1, 2]], B=[[1, 0], [1, 2]], C=[[1, 2], [0, 2]]))),
    P(f"$L_1={spanq([[1, 2, 3], [2, 3, 1], [3, 1, 2]])}$, $L_2={spanq([[1, 7, 4], [1, 5, 3], [1, 1, 1]])}$. " + CLAIMS5.format(d="$\\{[0,0,0]\\}=L_1\\cap L_2$"),
      'sub', 5, spans([[1, 2, 3], [2, 3, 1], [3, 1, 2]], [[1, 7, 4], [1, 5, 3], [1, 1, 1]], [('a', 'eq'), ('b', 'sub12'), ('c', 'sub21'), ('d', 'zero_eq'), ('e', 'sum_full')])),
    P("Báze $A=([2,1]^T,[-1,2]^T)$, $B=([2,3]^T,[1,-1]^T)$. $[\\bar v]_A=[2,-1]^T$: $\\bar v$ a $[\\bar v]_B$.", 'coord', 6, coords({'A': [[2, 1], [-1, 2]], 'B': [[2, 3], [1, -1]]}, [('', 'A', [2, -1], ['B'])])),
    P("Na $p: x=-1+t,\\ y=3-t,\\ z=1+2t$ bod nejblíže $B=[4,-2,2]$ a vzdálenost.", 'geo', 1, closest([-1, 3, 1], [1, -1, 2], [4, -2, 2])),
    P(f"Vlastní čísla a vektory $B={m([[4, 0, 1], [1, 3, 1], [0, 0, 3]])}$.", 'eig', 9, eig([[4, 0, 1], [1, 3, 1], [0, 0, 3]])),
    P(f"LU rozklad ${m([[1, 3, -2], [3, 11, -5], [-2, -4, 3]])}$ a řešení" + sysq([[1, 3, -2, 2], [3, 11, -5, 2], [-2, -4, 3, -4]]), 'lu', 10, lu([[1, 3, -2], [3, 11, -5], [-2, -4, 3]], [2, 2, -4])),
])

paper('2526-1-A', '2025/26', '1. termín', 'A', 'zkouska25_26.pdf', [
    T(f"$A={m([[2, 1], [3, 2], [0, 1]])}$, $B={m([[3, 2, 1], [0, 2, 1]])}$. Určete $B\\cdot A$.", f"${m([[12, 8], [6, 5]])}$", "$B$ je $2\\times3$, $A$ je $3\\times2$, výsledek $2\\times2$.", 3),
    T(f"$A={m([[2, 1], [3, 2], [0, 1]])}$. $|A|=$?", "neexistuje", "Determinant má jen čtvercová matice, $A$ je $3\\times2$.", 4),
    T(f"$A={m([[2, 1], [3, 2], [0, 1]])}$. $A^T=$?", f"${m([[2, 3, 0], [1, 2, 1]])}$", "Řádky se stanou sloupci.", 3),
    T("$\\bar u=[1,2,3]$. Doplňte $x$ ve $\\bar v=[x,2,-2]$, aby $\\bar v\\perp\\bar u$.", "$x=2$", "$x+4-6=0$.", 1),
    T("$f([1,0]^T)=[2,3]^T$, $f([0,1]^T)=[1,2]^T$. $f([-2,3]^T)=$?", "$[-1,0]^T$", "$-2[2,3]+3[1,2]=[-4+3,\\ -6+6]$.", 8),
], [
    P("Řešte" + sysq([[2, -2, 6, 2, 2], [1, -1, 2, -1, 0], [4, -4, 10, -6, 0]], ['x_1', 'x_2', 'x_3', 'x_4']), 'sys', 2, system([[2, -2, 6, 2, 2], [1, -1, 2, -1, 0], [4, -4, 10, -6, 0]], ['x_1', 'x_2', 'x_3', 'x_4'])),
    P(f"$A={m([[1, -1], [3, 2], [-2, 0], [-1, 3]])}$, $B={m([[1, 0], [-1, 2], [0, 2], [-1, 1]])}$. Určete $|A\\cdot B^T|$.", 'det', 4, abT_det([[1, -1], [3, 2], [-2, 0], [-1, 3]], [[1, 0], [-1, 2], [0, 2], [-1, 1]])),
    P(f"Pro které $a,b,c$ je $\\bar v=[1,1,2,1]^T$ vlastním vektorem $A={m([[2, 'a', 1, -1], [1, 1, 1, 3], [-1, 5, 'b', -2], [2, -2, 'c', 1]])}$?", 'eigp', 9, eigparam([[2, 'a', 1, -1], [1, 1, 1, 3], [-1, 5, 'b', -2], [2, -2, 'c', 1]], [1, 1, 2, 1], ('a', 'b', 'c'))),
    P("Všechna $a$, aby $\\langle[a,-1,2],[-1,a,-2],[a+1,-2,4]\\rangle$ měl dimenzi a) 3, b) 2.", 'sub', 5, dim_param([['a', -1, 2], [-1, 'a', -2], ['a+1', -2, 4]], 'a')),
    P("$f_1([x,y]^T)=[x-y,\\ 2x,\\ -2y]^T$, $f_2([x,y,z]^T)=[z,\\ x,\\ -y]^T$. a) Matice. b) $\\bar a=[1,-1]^T$: $\\bar b=f_1(\\bar a)$, $\\bar c=f_2(\\bar b)$. c) Předpis $f_2\\circ f_1$ a $(f_2\\circ f_1)(\\bar a)$. d) Předpis $f_1\\circ f_2$.",
      'lin', 8, compose([[1, -1], [2, 0], [0, -2]], [[0, 0, 1], [1, 0, 0], [0, -1, 0]], [1, -1])),
    P("Gram-Schmidtem <b>ortogonální</b> bázi $V\\subseteq\\mathbb R^4$ z $[1,-1,2,0]$, $[0,4,-7,1]$, $[0,0,6,-6]$ s kontrolou.", 'gs', 7, gram_schmidt([[1, -1, 2, 0], [0, 4, -7, 1], [0, 0, 6, -6]])),
    P("Soustava" + sysq([[1, -1, 5, 3], [4, -1, 1, 5], [2, 10, -1, -5]]) + "<b>Gauss-Seidel</b>: upravte, iterační vztahy, <b>dva</b> kroky z $(1,2,-1)$.", 'iter', 10, iterate([[1, -1, 5], [4, -1, 1], [2, 10, -1]], [3, 5, -5], [1, 2, -1], 'GS', 2)),
])

paper('2526-1-B', '2025/26', '1. termín', 'B', 'zkouska25_26.pdf', [
    T(f"$A={m([[2, 1, 3], [3, 2, 0]])}$, $B={m([[3, 2], [1, 0], [2, 1]])}$. $B\\cdot A=$?", f"${m([[12, 7, 9], [2, 1, 3], [7, 4, 6]])}$", "$3\\times2$ krát $2\\times3$ je $3\\times3$.", 3),
    T(f"$B={m([[3, 2], [1, 0], [2, 1]])}$. $|B|=$?", "neexistuje", "Není čtvercová.", 4),
    T(f"$B^T$ pro $B={m([[3, 2], [1, 0], [2, 1]])}$.", f"${m([[3, 1, 2], [2, 0, 1]])}$", "", 3),
    T("$\\bar u=[-3,2,1]$. Doplňte $z$ ve $\\bar v=[2,2,z]$, aby $\\bar v\\perp\\bar u$.", "$z=2$", "$-6+4+z=0$.", 1),
    T("$f([1,0]^T)=[3,2]^T$, $f([0,1]^T)=[2,1]^T$. $f([2,-3]^T)=$?", "$[0,1]^T$", "$2[3,2]-3[2,1]$.", 8),
], [
    P("Řešte" + sysq([[3, 2, -2, -3, 2], [1, 1, -1, -3, 0], [5, 4, -4, -3, 0]], ['x_1', 'x_2', 'x_3', 'x_4']), 'sys', 2, system([[3, 2, -2, -3, 2], [1, 1, -1, -3, 0], [5, 4, -4, -3, 0]], ['x_1', 'x_2', 'x_3', 'x_4'])),
    P(f"$A={m([[1, -1, 0, -1], [0, 2, 2, 1]])}$, $B={m([[1, 3, -2, -1], [-1, 2, 0, 3]])}$. Určete $|A^T\\cdot B|$.", 'det', 4, abT_det([[1, -1, 0, -1], [0, 2, 2, 1]], [[1, 3, -2, -1], [-1, 2, 0, 3]], 'ATB')),
    P(f"Pro které $a,b,c$ je $\\bar v=[1,2,1,2]^T$ vlastním vektorem $A={m([[3, 'a', 1, 2], [1, 2, -1, 2], [-1, 6, 'b', 1], [2, -1, 'c', 2]])}$?", 'eigp', 9, eigparam([[3, 'a', 1, 2], [1, 2, -1, 2], [-1, 6, 'b', 1], [2, -1, 'c', 2]], [1, 2, 1, 2], ('a', 'b', 'c'))),
    P("Všechna $b$, aby $\\langle[-1,b,2],[b,-1,-2],[-2,b+1,4]\\rangle$ měl dimenzi a) 3, b) 2.", 'sub', 5, dim_param([[-1, 'b', 2], ['b', -1, -2], [-2, 'b+1', 4]], 'b')),
    P("$f_1([x,y]^T)=[x+y,\\ -2x,\\ 2y]^T$, $f_2([x,y,z]^T)=[-z,\\ x,\\ y]^T$. a) Matice. b) $\\bar a=[1,-2]^T$: $\\bar b$, $\\bar c$. c) $f_2\\circ f_1$. d) $f_1\\circ f_2$.",
      'lin', 8, compose([[1, 1], [-2, 0], [0, 2]], [[0, 0, -1], [1, 0, 0], [0, 1, 0]], [1, -2])),
    P("<b>Ortogonální</b> báze $V\\subseteq\\mathbb R^4$ z $[1,0,1,-1]$, $[0,1,-3,3]$, $[0,0,-9,12]$ s kontrolou.", 'gs', 7, gram_schmidt([[1, 0, 1, -1], [0, 1, -3, 3], [0, 0, -9, 12]])),
    P("Soustava" + sysq([[1, -1, 4, 3], [5, 2, -1, 15], [1, 10, 3, -2]]) + "<b>Jacobiho</b> metoda: upravte, iterační vztahy, <b>dva</b> kroky z $(1,2,-1)$.", 'iter', 10, iterate([[1, -1, 4], [5, 2, -1], [1, 10, 3]], [3, 15, -2], [1, 2, -1], 'J', 2)),
])

paper('2526-2-A', '2025/26', '2. termín', 'A', 'zkouska25_26.pdf', [
    T("Řešte $-x+y=0$, $-y=0$.", "$[0,0]$", "Z druhé $y=0$, pak $x=0$.", 2),
    T(f"$A={m([[-1, 0], [-1, 1]])}$. $A^{{-1}}=$?", f"${m([[-1, 0], [-1, 1]])}$", f"$|A|=-1$: $\\frac{{1}}{{-1}}{m([[1, 0], [1, -1]])}$. Matice je sama sobě inverzí ($A^2=I$).", 3),
    T(f"$A={m([[-1, 0, 1], [-1, 1, 4]])}$, $B={m([[-1, 0, 3], [-1, 1, 4]])}$. $A\\cdot B^T=$?", f"${m([[4, 5], [13, 18]])}$", "Řádky $A$ krát řádky $B$.", 3),
    T("Tytéž $A,B$ ($2\\times3$). $A\\cdot B=$?", "nelze (nedefinováno)", "$2\\times3$ krát $2\\times3$: počet sloupců $A$ (3) ≠ počet řádků $B$ (2).", 3),
    T("Jaký geometrický objekt je $\\langle[1,1,2],[0,6,7]\\rangle$?", "d) rovina", "Nezávislé vektory, dimenze 2.", 5),
], [
    P(f"$A={m([[1, 0, 0], [0, -1, 0]])}$, $B={m([[1, -2], [-1, 5]])}$. Určete $|A|$ a všechny $X$ s $AX=B^T$.", 'mat', 3,
      (lambda st_res: manual("$|A|$ pro obdélníkovou matici neexistuje. $X$ musí být $3\\times2$; řeš soustavu se dvěma pravými stranami.",
                             ["$|A|$ <b>neexistuje</b>: $A$ je $2\\times3$, ne čtvercová."] + st_res[0], "$|A|$ neexistuje; " + st_res[1]))(mat_solve_general([[1, 0, 0], [0, -1, 0]], [[1, -1], [-2, 5]]))),
    P(f"Inverze k $A={m([[0, -1, 1], [1, 0, 3], [1, 0, 2]])}$, pokud existuje. $|A|$, $|A^{{-1}}|$, $|A^T|$.", 'mat', 3, inverse([[0, -1, 1], [1, 0, 3], [1, 0, 2]], ['det', 'detinv', 'detT'])),
    P(f"$L_1={spanq([[1, 2, 3], [2, 3, 1], [-1, -1, 2]])}$, $L_2={spanq([[1, 2, 3], [3, 5, 5], [2, 3, 2]])}$. Dimenze a báze $L_1$, $L_2$, $L_1+L_2$, $L_1\\cap L_2$. Dva vektory v $L_1+L_2$, které neleží ani v $L_1$ ani v $L_2$.",
      'sub', 5, spans_full([[1, 2, 3], [2, 3, 1], [-1, -1, 2]], [[1, 2, 3], [3, 5, 5], [2, 3, 2]])),
    P("$f:\\mathbb R^3\\to\\mathbb R^2$: $f([1,2,1]^T)=[1,3]^T$, $f([1,1,1]^T)=[2,5]^T$, $f([2,3,3]^T)=[2,a]^T$. Určete $a$, aby $f([0,0,-1]^T)=[1,7]^T$.",
      'lin', 8, linmap_param([[1, 2, 1], [1, 1, 1], [2, 3, 3]], [[1, 3], [2, 5], [2, 'a']], [0, 0, -1], [1, 7], 'a')),
    P("Je $M=\\{[a,b,c]\\in\\mathbb R^3;\\ a+b\\le100\\}$ podprostor $V_3(\\mathbb R)$? Zdůvodněte.", 'sub', 5,
      manual("Podprostor musí obsahovat $o$ a být uzavřený na součet a na násobení <b>libovolným</b> reálným číslem. Hledej kontrapříklad.",
             ["$o=[0,0,0]\\in M$ ($0\\le100$), to nestačí.",
              "Násobení skalárem: $\\bar u=[100,0,0]\\in M$, ale $2\\bar u=[200,0,0]$ má $a+b=200>100$, takže $2\\bar u\\notin M$.",
              "<span class='muted'>(Jiný kontrapříklad: $[-1,0,0]\\in M$, ale $-200\\cdot[-1,0,0]=[200,0,0]\\notin M$.) Nerovnost skoro nikdy podprostor nedá, podprostor bývá popsán homogenními <b>rovnicemi</b>.</span>"],
             "<b>Není</b> podprostor: $[100,0,0]\\in M$, ale $2\\cdot[100,0,0]\\notin M$")),
    P("Ortogonální průmět $\\bar v=[-4,7,9]$ do $W=\\langle[2,-1,1],[3,-4,2]\\rangle$.", 'proj', 7, projection([-4, 7, 9], [2, -1, 1], [3, -4, 2])),
    P(f"Vlastní čísla a vektory $A={m([[1, 1, -2], [1, 1, -2], [0, 0, -2]])}$.", 'eig', 9, eig([[1, 1, -2], [1, 1, -2], [0, 0, -2]])),
])

paper('2526-2-B', '2025/26', '2. termín', 'B', 'zkouska25_26.pdf', [
    T("Řešte $x-y=0$, $-x=0$.", "$[0,0]$", "", 2),
    T(f"$B={m([[-1, 2], [-1, 0]])}$. $B^{{-1}}=$?", f"${m([[0, -1], ['\\tfrac12', '-\\tfrac12']])}$", f"$|B|=2$, $\\frac12{m([[0, -2], [1, -1]])}$.", 3),
    T(f"$A={m([[-1, 0, 1], [-1, 1, 4]])}$, $B={m([[-1, 0], [-1, 1], [3, 4]])}$. $A\\cdot B^T=$?", "nelze", "$A$ je $2\\times3$, $B^T$ je $2\\times3$: typy nesedí.", 3),
    T("Tytéž $A,B$. $A\\cdot B=$?", f"${m([[4, 4], [12, 17]])}$", "$2\\times3$ krát $3\\times2$.", 3),
    T("Jaký objekt je $\\langle[1,1,2],[2,2,4]\\rangle$?", "b) přímka", "Násobky, dimenze 1.", 5),
], [
    P(f"$A={m([[0, 1, 0], [-1, 0, 0]])}$, $B={m([[3, 2], [1, 6]])}$. $|A|$ a všechna $X$ s $AX=B^T$.", 'mat', 3,
      (lambda st_res: manual("Obdélníková $A$ nemá determinant. $X$ je $3\\times2$.", ["$|A|$ <b>neexistuje</b> ($2\\times3$)."] + st_res[0], "$|A|$ neexistuje; " + st_res[1]))(mat_solve_general([[0, 1, 0], [-1, 0, 0]], [[3, 1], [2, 6]]))),
    P(f"Inverze k $A={m([[0, 1, -1], [-1, -3, 0], [1, 2, 0]])}$, $|A|$, $|A^{{-1}}|$, $|A^T|$.", 'mat', 3, inverse([[0, 1, -1], [-1, -3, 0], [1, 2, 0]], ['det', 'detinv', 'detT'])),
    P(f"$L_1={spanq([[1, 3, 2], [2, 1, 3], [-1, 2, -1]])}$, $L_2={spanq([[1, 3, 2], [3, 5, 5], [2, 2, 3]])}$. Dimenze a báze $L_1,L_2,L_1+L_2,L_1\\cap L_2$; dva vektory v $L_1+L_2$ mimo $L_1$ i $L_2$.",
      'sub', 5, spans_full([[1, 3, 2], [2, 1, 3], [-1, 2, -1]], [[1, 3, 2], [3, 5, 5], [2, 2, 3]])),
    P("$f([1,2,1]^T)=[1,4]^T$, $f([1,1,0]^T)=[2,3]^T$, $f([2,3,2]^T)=[a,1]^T$. Určete $a$, aby $f([0,0,-1]^T)=[1,6]^T$.", 'lin', 8, linmap_param([[1, 2, 1], [1, 1, 0], [2, 3, 2]], [[1, 4], [2, 3], ['a', 1]], [0, 0, -1], [1, 6], 'a')),
    P("Je $M=\\{[a,b,c];\\ a-b\\le200\\}$ podprostor $V_3(\\mathbb R)$?", 'sub', 5,
      manual("Hledej vektor z $M$, jehož násobek z $M$ vypadne.",
             ["$[200,0,0]\\in M$, ale $2\\cdot[200,0,0]=[400,0,0]$ má $a-b=400>200$.",
              "Uzavřenost na násobení skalárem neplatí."],
             "<b>Není</b> podprostor")),
    P("Ortogonální průmět $\\bar v=[-3,7,-1]$ do $W=\\langle[1,2,-1],[-2,-3,4]\\rangle$.", 'proj', 7, projection([-3, 7, -1], [1, 2, -1], [-2, -3, 4])),
    P(f"Vlastní čísla a vektory $A={m([[2, 0, 0], [2, 1, -2], [2, 1, -2]])}$.", 'eig', 9, eig([[2, 0, 0], [2, 1, -2], [2, 1, -2]])),
])
