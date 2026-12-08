"""Řešiče zkouškových typů ILG. Každý vrací dict(hint, steps, res, check)
steps = seznam HTML odstavců (KaTeX v $...$). Všechno se počítá, nic se neopisuje."""
import sympy as sp
from fractions import Fraction as Fr
from itertools import permutations
from functools import reduce
from la import *

lam = sp.Symbol('lambda')


def S(x):
    """Fraction/int -> sympy Rational"""
    if isinstance(x, sp.Basic):
        return x
    x = F(x)
    return sp.Rational(x.numerator, x.denominator)


def toFr(e):
    e = sp.nsimplify(e)
    if e.is_Rational:
        return Fr(int(e.p), int(e.q))
    raise ValueError(f"nerozumné číslo {e}")


def lt(e):
    """sympy -> TeX (desetinná čárka nepotřeba, jen zlomky)"""
    return sp.latex(e).replace('\\left(', '(').replace('\\right)', ')')


def symM(A, syms=()):
    """matice s řetězci 'a','b'... -> sympy Matrix"""
    loc = {s: sp.Symbol(s) for s in syms}
    return sp.Matrix([[sp.sympify(x, locals=loc) if isinstance(x, str) else S(x) for x in r] for r in A])


def stex(A):
    return lt(sp.Matrix(A)).replace('\\left[', '\\begin{pmatrix}').replace('\\right]', '\\end{pmatrix}').replace('\\begin{matrix}', '').replace('\\end{matrix}', '')


def R(hint, steps, res, check=''):
    return dict(hint=hint, steps=steps, res=res, check=check)


def cnt_word(n):
    return {0: 'žádné', 1: 'právě jedno'}.get(n, 'nekonečně mnoho')


# =====================================================================
# DETERMINANTY, INVERZE, MATICOVÉ ROVNICE
# =====================================================================
def det_expand_tex(A):
    """3x3 determinant: Sarrus / rozvoj, vrací (tex postupu, hodnota)"""
    A = M_(A)
    n = len(A)
    if n == 2:
        d = A[0][0] * A[1][1] - A[0][1] * A[1][0]
        return f"{par(A[0][0])}\\cdot{par(A[1][1])}-{par(A[0][1])}\\cdot{par(A[1][0])}={ft(d)}", d
    # Sarrus
    a = A
    pos = [a[0][0] * a[1][1] * a[2][2], a[0][1] * a[1][2] * a[2][0], a[0][2] * a[1][0] * a[2][1]]
    neg = [a[0][2] * a[1][1] * a[2][0], a[0][0] * a[1][2] * a[2][1], a[0][1] * a[1][0] * a[2][2]]
    d = sum(pos) - sum(neg)
    s = "(" + "+".join(par(x) for x in pos) + ")-(" + "+".join(par(x) for x in neg) + f")={ft(d)}"
    return s.replace('+-', '-'), d


def inverse(A, extras=()):
    n = len(A)
    Aug = [list(r) + e for r, e in zip(M_(A), eye(n))]
    d = det(A)
    st = []
    if n == 2:
        a, b, c, e = M_(A)[0] + M_(A)[1]
        I = inv(A)
        st.append(f"$|A|={det_expand_tex(A)[0]}\\neq0$, inverze existuje.")
        st.append(f"Pro 2×2: prohodit diagonálu, změnit znaménka mimo ni, vydělit $|A|$: $A^{{-1}}=\\frac{{1}}{{{ft(d)}}}\\begin{{pmatrix}}{ft(e)}&{ft(-b)}\\\\{ft(-c)}&{ft(a)}\\end{{pmatrix}}={mt(I)}$.")
    else:
        if d == 0:
            st.append(f"$|A|={det_expand_tex(A)[0]}$, matice je singulární, inverze neexistuje.")
            return R("Nejdřív determinant: je-li 0, inverze neexistuje.", st, "Inverze neexistuje ($|A|=0$).")
        steps, Rm = gauss_log(Aug, n, jordan=True)
        I = [r[n:] for r in Rm]
        st.append(f"Gauss-Jordan na $(A\\mid I)$: upravujeme řádky, dokud vlevo nevznikne $I$. Vpravo pak stojí $A^{{-1}}$.")
        st.append(chain(Aug, steps, n))
    st.append(f"<b>Zkouška:</b> $A\\cdot A^{{-1}}={mt(mmul(A, I))}=I$ ✓")
    res = f"$A^{{-1}}={mt(I)}$"
    for ex in extras:
        if ex == 'det':
            st.append(f"$|A|={det_expand_tex(A)[0]}$.")
            res += f", $|A|={ft(d)}$"
        elif ex == 'detinv':
            st.append(f"$|A^{{-1}}|=\\dfrac1{{|A|}}={ft(1 / d)}$ (nemusíš počítat determinant inverze znovu).")
            res += f", $|A^{{-1}}|={ft(1 / d)}$"
        elif ex == 'detT':
            st.append(f"$|A^T|=|A|={ft(d)}$ (transpozice determinant nemění).")
            res += f", $|A^T|={ft(d)}$"
        elif ex == 'detAAT':
            st.append(f"$|A\\cdot A^T|=|A|\\cdot|A^T|=|A|^2={ft(d * d)}$.")
            res += f", $|AA^T|={ft(d * d)}$"
    return R("Gauss-Jordan na $(A\\mid I)$. Před tím si spočítej $|A|$: kontrola, že inverze existuje, a hodí se i do dalších částí.", st, res)


def inverse_param(A, sym, target=-1, extras=()):
    """Určete všechna a∈Z, aby |A|=target. Pro ně A^{-1}."""
    Am = symM(A, (sym,))
    s = sp.Symbol(sym)
    d = sp.expand(Am.det())
    sols = sp.solve(sp.Eq(d, target), s)
    ints = [x for x in sols if x.is_integer]
    st = [f"$|A|={lt(d)}$ (Sarrus nebo rozvoj).",
          f"$|A|={target}$: $\\;{lt(d)}={target}\\iff {lt(sp.factor(d - target))}=0$, kořeny ${', '.join(lt(x) for x in sols)}$."]
    if len(ints) < len(sols):
        st.append(f"Hledáme jen celá čísla, takže ${sym}={', '.join(lt(x) for x in ints)}$.")
    res = []
    for v in ints:
        An = [[toFr(x) for x in r] for r in Am.subs(s, v).tolist()]
        sub = inverse(An)
        st.append(f"<b>${sym}={lt(v)}$:</b> $A={mt(An)}$")
        st.extend(sub['steps'][1:] if len(An) > 2 else sub['steps'])
        res.append(f"${sym}={lt(v)}$: {sub['res']}")
    return R(f"Spočítej $|A|$ jako polynom v ${sym}$, polož rovno {target} a vyber celočíselné kořeny. Pak inverze pro každé z nich.", st, '; '.join(res))


def inv2_tex(A):
    A = M_(A)
    d = det(A)
    a, b, c, e = A[0] + A[1]
    return f"{mt(A)}^{{-1}}=\\frac{{1}}{{{ft(d)}}}\\begin{{pmatrix}}{ft(e)}&{ft(-b)}\\\\{ft(-c)}&{ft(a)}\\end{{pmatrix}}={mt(inv(A))}"


def mateq(kind, mats):
    """kind: 'XA=B','AX=B','AXB^-1=C','A^-1XB=C','AXC^-1=B','C=A^-1XB', 'B^-1CA^-1=A^T'"""
    M = {k: M_(v) for k, v in mats.items()}
    st = []
    if kind == 'XA=B':
        A, B = M['A'], M['B']
        st.append("Násobíme rovnici $XA=B$ maticí $A^{-1}$ <b>zprava</b>: $X=BA^{-1}$. (Pořadí je důležité, násobení matic není komutativní.)")
        st.append(f"${inv2_tex(A)}$" if len(A) == 2 else inverse(A)['steps'][1])
        X = mmul(B, inv(A))
        st.append(f"$X=BA^{{-1}}={mt(B)}{mt(inv(A))}={mt(X)}$")
        st.append(f"<b>Zkouška:</b> $XA={mt(mmul(X, A))}=B$ ✓")
    elif kind == 'AX=B':
        A, B = M['A'], M['B']
        st.append("Násobíme $AX=B$ maticí $A^{-1}$ <b>zleva</b>: $X=A^{-1}B$.")
        st.append(f"${inv2_tex(A)}$" if len(A) == 2 else inverse(A)['steps'][1])
        X = mmul(inv(A), B)
        st.append(f"$X=A^{{-1}}B={mt(inv(A))}{mt(B)}={mt(X)}$")
        st.append(f"<b>Zkouška:</b> $AX={mt(mmul(A, X))}=B$ ✓")
    elif kind == 'AXB^-1=C':
        A, B, C = M['A'], M['B'], M['C']
        st.append("Zleva $A^{-1}$, zprava $B$: $A^{-1}(AXB^{-1})B=A^{-1}CB$, tedy $X=A^{-1}CB$.")
        st.append(f"${inv2_tex(A)}$")
        X = mmul(mmul(inv(A), C), B)
        st.append(f"$X=A^{{-1}}CB={mt(inv(A))}{mt(C)}{mt(B)}={mt(mmul(inv(A), C))}{mt(B)}={mt(X)}$")
        st.append(f"<b>Zkouška:</b> $AXB^{{-1}}={mt(mmul(mmul(A, X), inv(B)))}=C$ ✓")
    elif kind == 'AXC^-1=B':
        A, B, C = M['A'], M['B'], M['C']
        st.append("Zleva $A^{-1}$, zprava $C$: $X=A^{-1}BC$.")
        st.append(f"${inv2_tex(A)}$")
        X = mmul(mmul(inv(A), B), C)
        st.append(f"$X=A^{{-1}}BC={mt(mmul(inv(A), B))}{mt(C)}={mt(X)}$")
        st.append(f"<b>Zkouška:</b> $AXC^{{-1}}={mt(mmul(mmul(A, X), inv(C)))}=B$ ✓")
    elif kind in ('A^-1XB=C', 'C=A^-1XB'):
        A, B, C = M['A'], M['B'], M['C']
        st.append("Zleva $A$, zprava $B^{-1}$: $X=ACB^{-1}$. <span class='muted'>(Inverzi $A$ vůbec nepotřebuješ.)</span>")
        st.append(f"${inv2_tex(B)}$")
        X = mmul(mmul(A, C), inv(B))
        st.append(f"$X=ACB^{{-1}}={mt(mmul(A, C))}{mt(inv(B))}={mt(X)}$")
        st.append(f"<b>Zkouška:</b> $A^{{-1}}XB={mt(mmul(mmul(inv(A), X), B))}=C$ ✓")
    elif kind == 'B^-1CA^-1=A^T':
        A, B = M['A'], M['B']
        st.append("Zleva $B$, zprava $A$: $C=BA^TA$. Žádnou inverzi počítat nemusíš.")
        X = mmul(mmul(B, tr(A)), A)
        st.append(f"$A^TA={mt(mmul(tr(A), A))}$, $C=B\\cdot A^TA={mt(B)}{mt(mmul(tr(A), A))}={mt(X)}$")
        st.append(f"<b>Zkouška:</b> $B^{{-1}}CA^{{-1}}={mt(mmul(mmul(inv(B), X), inv(A)))}=A^T$ ✓")
    return R("Nejdřív vyjádři $X$ symbolicky (na kterou stranu násobíš inverzí!), teprve pak počítej.", st, f"$X={mt(X)}$" if kind != 'B^-1CA^-1=A^T' else f"$C={mt(X)}$")


def mat_solve_general(A, Rhs, name='X'):
    """všechna X s A X = Rhs (A obecně obdélníková). Sloupce X řeší soustavy se stejnou maticí."""
    A, Rhs = M_(A), M_(Rhs)
    m, n = len(A), len(A[0])
    k = len(Rhs[0])
    Aug = [A[i] + Rhs[i] for i in range(m)]
    steps, E = gauss_log(Aug, n)
    st = [f"$X$ musí být typu ${n}\\times{k}$. Řešíme {k} soustav se stejnou maticí najednou: $(A\\mid \\text{{pravé strany}})$."]
    st.append(chain(Aug, steps, n) if steps else f"$${augt(Aug, n)}$$")
    Rr, piv = rref(Aug, n)
    free = [j for j in range(n) if j not in piv]
    pn = ['p', 'q', 'r', 's', 't', 'u']
    cols = []
    used = 0
    for c in range(k):
        names = {f: pn[used + i] for i, f in enumerate(free)}
        used += len(free)
        col = []
        for j in range(n):
            if j in free:
                col.append(names[j])
            else:
                row = Rr[piv.index(j)]
                col.append(lin([-row[f] for f in free], [names[f] for f in free], row[n + c]))
        cols.append(col)
    Xt = "\\begin{pmatrix}" + "\\\\".join("&".join(cols[c][j] for c in range(k)) for j in range(n)) + "\\end{pmatrix}"
    pars = pn[:used]
    st.append(f"Volné neznámé (sloupce bez pivota) volíme jako parametry ${','.join(pars)}\\in\\mathbb R$.")
    return st, f"${name}={Xt}$" + (f", ${','.join(pars)}\\in\\mathbb R$" if pars else '')


def abT_det(A, B, kind='ABT'):
    A, B = M_(A), M_(B)
    if kind == 'ABT':
        P = mmul(A, tr(B))
        nm = 'A\\cdot B^T'
        inner = len(A[0])
    else:
        P = mmul(tr(A), B)
        nm = 'A^T\\cdot B'
        inner = len(A)
    n = len(P)
    st = [f"${nm}$ je typu ${n}\\times{n}$, ale vzniká součinem přes jen <b>{inner}</b> sloupce/řádky.",
          f"$h({nm})\\le\\min(h(A),h(B))\\le{inner}<{n}$, takže matice je singulární."]
    st.append(f"Pro kontrolu: ${nm}={mt(P)}$, $|{nm}|={ft(det(P))}$.")
    assert det(P) == 0
    return R(f"Podívej se na typy matic dřív, než začneš násobit. Hodnost součinu je nejvýš hodnost činitelů.", st, f"$|{nm}|=0$")


def det_from_X(X, Y, syms, given):
    Xs, Ys = symM(X, syms), symM(Y, syms)
    dx, dy = sp.expand(Xs.det()), sp.expand(Ys.det())
    ratio = sp.simplify(dy / dx)
    assert not ratio.free_symbols
    g = sp.factor(dx)
    st = [f"Neznáme $a,b$ zvlášť, ale determinant je jen <b>jedno číslo</b>. Rozviň oba determinanty (Sarrus / rozvoj podle řádku s parametry):",
          f"$|X|={lt(dx)}={lt(g)}$, $\\quad|Y|={lt(dy)}={lt(sp.factor(dy))}$.",
          f"Oba závisí jen na stejné kombinaci parametrů, takže $|Y|={lt(ratio)}\\cdot|X|$.",
          f"Ze zadání $|X|={given}$, tedy $|Y|={lt(ratio)}\\cdot({given})={lt(ratio * given)}$.",
          "<span class='muted'>Alternativa: najít řádkové a sloupcové úpravy (transpozice, prohození, vynásobení, přičtení násobku), které převedou $X$ na $Y$, a sledovat, jak mění determinant. Rozvoj je ale spolehlivější.</span>"]
    return R("Spočítej oba determinanty obecně. Vyjdou jako násobky stejného výrazu v $a,b$; odtud poměr $|Y|/|X|$.", st, f"$|Y|={lt(ratio * given)}$")


def line_in_plane(u, W, sym, ask):
    """L1=<u>, L2=<W[0],W[1]> s parametrem. ask: 'sum_full','sub12','dimL2' """
    s = sp.Symbol(sym)
    U = symM([u], (sym,))
    Wm = symM(W, (sym,))
    M = sp.Matrix.vstack(U, Wm)
    d = sp.factor(M.det())
    minors = [Wm[:, [i, j]].det() for i in range(3) for j in range(i + 1, 3)]
    g = sp.factor(reduce(sp.gcd, minors))
    crit2 = set(x for x in sp.solve(g, s) if x.is_real) if g.free_symbols else set()
    critd = set(x for x in sp.solve(d, s) if x.is_real)
    st = []
    if 'dimL2' in ask or crit2:
        st.append(f"$\\dim L_2$: vektory ${lt(Wm.row(0))}$, ${lt(Wm.row(1))}$ jsou závislé, jen když jsou násobky (všechny subdeterminanty 2×2 nulové): " + ", ".join(f"${lt(sp.factor(m))}$" for m in minors) + (f" → společně nulové jen pro ${sym}\\in\\{{{', '.join(lt(c) for c in sorted(crit2, key=float))}\\}}$." if crit2 else " → nikdy současně nulové."))
    st.append(f"Tři vektory $u, w_1, w_2$: $\\det={lt(d)}$, nulový pro ${sym}\\in\\{{{', '.join(lt(c) for c in sorted(critd, key=float))}\\}}$.")
    info = {}
    for c in sorted(crit2 | critd, key=float):
        Wn = [[toFr(x) for x in r] for r in Wm.subs(s, c).tolist()]
        un = [toFr(x) for x in U.subs(s, c).tolist()[0]]
        r2 = rank(Wn)
        inL2 = rank(Wn + [un]) == r2
        info[c] = (r2, inL2, rank(Wn + [un]))
        st.append(f"<b>${sym}={lt(c)}$:</b> $u={vt(un)}$, $L_2=\\langle{vt(Wn[0])},{vt(Wn[1])}\\rangle$, $\\dim L_2={r2}$, $u$ {'leží' if inL2 else 'neleží'} v $L_2$, $\\dim(L_1+L_2)={rank(Wn + [un])}$.")
    out = []
    for lab, a in ask_l(ask):
        if a == 'dimL2':
            out.append(f"({lab}) $\\dim L_2=1$ pro ${sym}\\in\\{{{', '.join(lt(c) for c in sorted(crit2, key=float))}\\}}$, jinak 2" if crit2 else f"({lab}) $\\dim L_2=2$ pro všechna ${sym}$")
        elif a == 'sum_full':
            out.append(f"({lab}) $L_1+L_2=V_3$ právě pro ${sym}\\notin\\{{{', '.join(lt(c) for c in sorted(critd, key=float))}\\}}$")
        elif a == 'sub12':
            good = [c for c in info if info[c][1]]
            out.append(f"({lab}) $L_1\\subseteq L_2$ právě pro ${sym}\\in\\{{{', '.join(lt(c) for c in sorted(good, key=float))}\\}}$" if good else f"({lab}) $L_1\\subseteq L_2$ <b>pro žádné</b> ${sym}$")
    st.append("$L_1\\subseteq L_2$ znamená $u\\in L_2$: nutně $\\det=0$, ale pozor na hodnoty, kde $L_2$ spadne na přímku.")
    return R("Determinant ze všech tří vektorů rozhodne o $L_1+L_2=V_3$. Pro kořeny dosaď a zkontroluj zvlášť, jestli $u$ leží v $L_2$ a jestli $L_2$ nespadne na přímku.", st, '; '.join(out))


def ask_l(ask):
    return [(chr(97 + i), a) for i, a in enumerate(ask)] if isinstance(ask[0], str) else ask


def manual(hint, steps, res):
    return R(hint, steps, res)


# =====================================================================
# SOUSTAVY
# =====================================================================
VN = lambda n: ['x', 'y', 'z'][:n] if n <= 3 else (['x', 'y', 'z', 't'] if n == 4 else [f"x_{i+1}" for i in range(n)])


def system(Aug, names=None, check=True):
    Aug = M_(Aug)
    n = len(Aug[0]) - 1
    names = names or VN(n)
    steps, E = gauss_log(Aug, n)
    st = ["Rozšířená matice soustavy a Gaussova eliminace na schodovitý tvar:", chain(Aug, steps, n) if steps else f"$${augt(Aug, n)}$$"]
    Rr, piv = rref(Aug, n)
    hA = len(piv)
    hAb = hA + (1 if any(all(x == 0 for x in r[:n]) and r[n] != 0 for r in Rr) else 0)
    if hAb > hA:
        st.append(f"Poslední nenulový řádek je $0=\\text{{nenula}}$: $h(A)={hA}<h(A|b)={hAb}$, soustava <b>nemá řešení</b> (Frobeniova věta).")
        return R("Gauss na rozšířenou matici; pozor na řádek tvaru $0\\;0\\;0\\mid c$.", st, "Soustava nemá řešení.")
    free = [j for j in range(n) if j not in piv]
    pn = ['t', 's', 'r', 'u']
    pname = {f: pn[i] for i, f in enumerate(free)}
    vals = []
    for j in range(n):
        if j in free:
            vals.append(pname[j])
        else:
            row = Rr[piv.index(j)]
            vals.append(lin([-row[f] for f in free], [pname[f] for f in free], row[n]))
    homog = all(r[n] == 0 for r in Aug)
    st.append(f"$h(A)=h(A|b)={hA}$, neznámých {n}: " + ("<b>právě jedno řešení</b>." if not free else f"<b>nekonečně mnoho řešení</b> s {len(free)} parametr{'em' if len(free)==1 else 'y'}."))
    if free:
        st.append(f"Volné neznámé (bez pivota): " + ", ".join(f"${names[f]}={pname[f]}$" for f in free) + ". Ostatní dopočítáme zpětným dosazením (zdola nahoru).")
    # zpětné dosazení v textu
    eqs = []
    for i in reversed(range(len(piv))):
        j = piv[i]
        eqs.append(f"${names[j]}={vals[j]}$")
    st.append("Zpětně: " + ", ".join(eqs) + ".")
    vec = '[' + ',\\ '.join(vals) + ']'
    if free:
        res = f"$[{','.join(names)}]={vec}$, ${','.join(pname[f] for f in free)}\\in\\mathbb R$"
    else:
        res = f"$[{','.join(names)}]={vec}$"
    if check:
        # zkouška pro t=0 (nebo jediné řešení)
        x0 = [Rr[piv.index(j)][n] if j in piv else Fr(0) for j in range(n)]
        A = [r[:n] for r in Aug]
        st.append(f"<b>Zkouška</b>{' (pro parametry = 0)' if free else ''}: $A\\cdot{vt(x0, True)}={vt(mv(A, x0), True)}$ = pravá strana ✓")
    return R("Rozšířená matice → schodovitý tvar → hodnosti → zpětné dosazení. Na konci zkouška dosazením.", st, res)


def param_system(Aug, sym, questions=(), homog=None):
    """Aug s parametrem (řetězce). questions = [(label, 'one'|'none'|'inf'|'atmost',k|'atleast',k)]"""
    s = sp.Symbol(sym)
    A = symM([r[:-1] for r in Aug], (sym,))
    b = symM([[r[-1]] for r in Aug], (sym,))
    n = A.shape[1]
    d = sp.factor(A.det())
    homog = all(x == 0 for x in b) if homog is None else homog
    crit = sorted(set(sp.solve(sp.Eq(d, 0), s)), key=lambda x: float(x))
    st = [f"Čtvercová soustava: začni determinantem matice soustavy. $|A|={lt(d)}$" + (f" (po roznásobení ${lt(sp.expand(A.det()))}$)." if sp.expand(A.det()) != d else ".")]
    st.append(f"$|A|\\neq0\\iff {sym}\\notin\\{{{', '.join(lt(c) for c in crit)}\\}}$: matice je regulární, soustava má <b>právě jedno řešení</b>" + (" (jen nulové, je homogenní)." if homog else " (Cramer)."))
    cls = {}
    for c in crit:
        An = [[toFr(x) for x in r] for r in sp.Matrix.hstack(A, b).subs(s, c).tolist()]
        steps, E = gauss_log(An, n)
        Rr, piv = rref(An, n)
        hA = len(piv)
        hAb = hA + (1 if any(all(x == 0 for x in r[:n]) and r[n] != 0 for r in Rr) else 0)
        kind = 'none' if hAb > hA else 'inf'
        cls[c] = kind
        st.append(f"<b>${sym}={lt(c)}$:</b> " + chain(An, steps, n) + f" $h(A)={hA}$, $h(A|b)={hAb}$ → " + ("<b>žádné řešení</b>." if kind == 'none' else "<b>nekonečně mnoho řešení</b>."))
    summ = {"one": f"${sym}\\notin\\{{{', '.join(lt(c) for c in crit)}\\}}$"}
    nones = [c for c in crit if cls[c] == 'none']
    infs = [c for c in crit if cls[c] == 'inf']
    def setstr(L):
        return '\\{' + ', '.join(lt(c) for c in L) + '\\}'
    out = []
    for lab, kind, *k in questions:
        if kind == 'one':
            ans = summ['one']
        elif kind == 'none':
            ans = f"${sym}\\in{setstr(nones)}$" if nones else "pro <b>žádné</b> " + f"${sym}$"
        elif kind == 'inf':
            ans = f"${sym}\\in{setstr(infs)}$" if infs else "pro <b>žádné</b> " + f"${sym}$"
        elif kind == 'atmost':   # nanejvýš k (k>=1): žádné nebo jedno = ne nekonečně
            ans = (f"${sym}\\notin{setstr(infs)}$" if infs else f"všechna ${sym}\\in\\mathbb R$")
        elif kind == 'atleast':  # aspoň k (k>=2): nekonečně
            ans = f"${sym}\\in{setstr(infs)}$" if infs else "pro <b>žádné</b> " + f"${sym}$"
        out.append(f"({lab}) {ans}")
    expl = "Počet řešení soustavy je vždy 0, 1, nebo ∞. Takže „nanejvýš $k$“ ($k\\ge1$) = 0 nebo 1 řešení, „aspoň $k$“ ($k\\ge2$) = nekonečně mnoho."
    if homog:
        expl += " Homogenní soustava má vždy aspoň nulové řešení, žádné řešení nastat nemůže."
    st.append(expl)
    return R("Determinant matice soustavy jako funkce parametru. Kritické hodnoty (kde $|A|=0$) dosaď a rozhodni Gaussem podle hodností.", st, '; '.join(out))


# =====================================================================
# PODPROSTORY
# =====================================================================
def basis_rows(V):
    """Gauss na řádky = vektory, vrací (kroky, echelon nenulové řádky)"""
    steps, E = gauss_log(V)
    nz = [r for r in E if any(x != 0 for x in r)]
    return steps, nz


def spans(L1, L2, claims, vec=None):
    L1, L2 = M_(L1), M_(L2)
    s1, b1 = basis_rows(L1)
    s2, b2 = basis_rows(L2)
    d1, d2 = len(b1), len(b2)
    sumV = L1 + L2
    ds = rank(sumV)
    di = d1 + d2 - ds
    n = len(L1[0])
    st = [f"$L_1$: vektory do řádků a Gauss: " + (chain(L1, s1) if s1 else f"${mt(L1)}$") + f" → $\\dim L_1={d1}$.",
          f"$L_2$: " + (chain(L2, s2) if s2 else f"${mt(L2)}$") + f" → $\\dim L_2={d2}$."]
    ss, _ = basis_rows(sumV)
    st.append(f"$L_1+L_2$ generují všechny vektory dohromady: " + chain(sumV, ss) + f" → $\\dim(L_1+L_2)={ds}$.")
    st.append(f"Věta o dimenzi: $\\dim(L_1\\cap L_2)=\\dim L_1+\\dim L_2-\\dim(L_1+L_2)={d1}+{d2}-{ds}={di}$.")
    sub12 = ds == d2
    sub21 = ds == d1
    ans = []
    for lab, c in claims:
        if c == 'eq':
            v = sub12 and sub21
            why = f"$\\dim L_1={d1}$, $\\dim L_2={d2}$" + (", a $L_1+L_2$ má stejnou dimenzi, tedy splývají." if v else (", různé dimenze." if d1 != d2 else ", ale $\\dim(L_1+L_2)>\\dim L_1$."))
        elif c == 'sub12':
            v = sub12
            why = "$\\dim(L_1+L_2)=\\dim L_2$: přidáním $L_1$ se $L_2$ nezvětší." if v else f"$\\dim(L_1+L_2)={ds}>\\dim L_2={d2}$."
        elif c == 'sub21':
            v = sub21
            why = "$\\dim(L_1+L_2)=\\dim L_1$." if v else f"$\\dim(L_1+L_2)={ds}>\\dim L_1={d1}$."
        elif c == 'zero_in':
            v = True
            why = "Nulový vektor leží v každém podprostoru, tedy i v průniku."
        elif c == 'zero_eq':
            v = di == 0
            why = f"$\\dim(L_1\\cap L_2)={di}$" + (", průnik je jen $\\{o\\}$." if v else ", průnik obsahuje i nenulové vektory.")
        elif c == 'sum_full':
            v = ds == n
            why = f"$\\dim(L_1+L_2)={ds}$" + ("$=\\dim V_3$." if v else f"$<{n}$.")
        elif c == 'vec_in_cap':
            in1 = rank(L1 + [vec]) == d1
            in2 = rank(L2 + [vec]) == d2
            v = in1 and in2
            why = f"${vt(vec)}\\in L_1$: {'ano' if in1 else 'ne'}, ${vt(vec)}\\in L_2$: {'ano' if in2 else 'ne'} (přidání vektoru {'ne' if in1 else ''}zvýší hodnost)."
        ans.append(f"{lab}) {'<b class=ok>platí</b>' if v else '<b class=bad>neplatí</b>'}: {why}")
    st.append('<br>'.join(ans))
    return R("Spočítej dimenze $L_1$, $L_2$ a $L_1+L_2$ (Gauss na vektory v řádcích). Všechny inkluze pak plynou z porovnání dimenzí.", st,
             '; '.join(a.split(':')[0] for a in ans).replace('<b class=ok>', '').replace('<b class=bad>', '').replace('</b>', ''))


def intersection_basis(L1, L2):
    L1, L2 = M_(L1), M_(L2)
    b1 = [r for r in rref(L1)[0] if any(r)]
    b2 = [r for r in rref(L2)[0] if any(r)]
    # a·b1 = c·b2 -> [b1^T | -b2^T] null
    Mx = tr(b1 + [[-x for x in r] for r in b2])
    N = null_basis(Mx)
    vecs = []
    for w in N:
        v = [sum(w[i] * b1[i][j] for i in range(len(b1))) for j in range(len(L1[0]))]
        vecs.append(intscale(v))
    return vecs


def spans_full(L1, L2):
    """dimenze a báze L1, L2, L1+L2, L1∩L2 + dva vektory v L1+L2 mimo L1, L2"""
    L1, L2 = M_(L1), M_(L2)
    s1, b1 = basis_rows(L1)
    s2, b2 = basis_rows(L2)
    ss, bs = basis_rows(L1 + L2)
    d1, d2, ds = len(b1), len(b2), len(bs)
    cap = intersection_basis(L1, L2)
    st = [f"$L_1$: " + chain(L1, s1) + f" → $\\dim L_1={d1}$, báze např. ${', '.join(vt(intscale(v)) for v in b1)}$.",
          f"$L_2$: " + chain(L2, s2) + f" → $\\dim L_2={d2}$, báze ${', '.join(vt(intscale(v)) for v in b2)}$.",
          f"$L_1+L_2$: " + chain(L1 + L2, ss) + f" → $\\dim(L_1+L_2)={ds}$" + (" $=\\dim V_3$, tedy $L_1+L_2=V_3(\\mathbb R)$, báze např. standardní." if ds == 3 else ".")]
    st.append(f"$\\dim(L_1\\cap L_2)={d1}+{d2}-{ds}={len(cap)}$. Společný vektor: hledáme $\\alpha_1u_1+\\alpha_2u_2=\\beta_1w_1+\\beta_2w_2$ (homogenní soustava). Vyjde $L_1\\cap L_2=\\langle {', '.join(vt(c) for c in cap)}\\rangle$.")
    # ověř, že cap je v obou
    for c in cap:
        assert rank(L1 + [c]) == d1 and rank(L2 + [c]) == d2
    # dva vektory mimo L1 i L2
    cands = [[1, 0, 0], [0, 1, 0], [0, 0, 1], [1, 1, 0], [1, 0, 1], [0, 1, 1]]
    good = [c for c in cands if rank(L1 + [c]) > d1 and rank(L2 + [c]) > d2][:2]
    st.append(f"Vektor z $L_1+L_2=V_3$, který neleží v $L_1$ ani v $L_2$: stačí, aby přidáním zvýšil hodnost obou. Např. {', '.join('$' + vt(g) + '$' for g in good)} (ověř Gaussem / determinantem s bází).")
    return R("Báze každého prostoru Gaussem (vektory do řádků). Průnik: hledej vektor, který jde zapsat jako kombinace obou bází.", st,
             f"$\\dim L_1={d1}$, $\\dim L_2={d2}$, $\\dim(L_1+L_2)={ds}$, $L_1\\cap L_2=\\langle {', '.join(vt(c) for c in cap)}\\rangle$; mimo $L_1$ i $L_2$ např. {', '.join('$' + vt(g) + '$' for g in good)}")


def dim_param(V, sym, ask=('3', '2')):
    """dimenze lin. obalu 3 vektorů v R3 v závislosti na parametru"""
    s = sp.Symbol(sym)
    M = symM(V, (sym,))
    d = sp.factor(M.det())
    crit = sorted(set(x for x in sp.solve(sp.Eq(d, 0), s) if x.is_real), key=lambda x: float(x))
    st = [f"Tři vektory v $V_3$ mají dimenzi 3, právě když determinant matice z nich je nenulový: $$\\begin{{vmatrix}}{' \\\\ '.join('&'.join(lt(x) for x in M.row(i)) for i in range(3))}\\end{{vmatrix}}={lt(d)}.$$"]
    res = {}
    for c in crit:
        Mn = [[toFr(x) for x in r] for r in M.subs(s, c).tolist()]
        steps, E = gauss_log(Mn)
        r = rank(Mn)
        res[c] = r
        st.append(f"<b>${sym}={lt(c)}$:</b> " + chain(Mn, steps) + f" → hodnost {r}, dimenze {r}.")
    d3 = f"${sym}\\notin\\{{{', '.join(lt(c) for c in crit)}\\}}$" if crit else f"všechna ${sym}$"
    two = [c for c in crit if res[c] == 2]
    d2 = (f"${sym}\\in\\{{{', '.join(lt(c) for c in two)}\\}}$" if two else f"<b>pro žádné</b> ${sym}$ (pro kritické hodnoty vyjde dimenze {', '.join(str(res[c]) for c in crit)})")
    out = []
    for a in ask:
        if a == '3':
            out.append(f"dimenze 3: {d3}")
        elif a == '2':
            out.append(f"dimenze 2: {d2}")
        elif a == 'max2':
            out.append(f"dimenze nejvýš 2: " + (f"${sym}\\in\\{{{', '.join(lt(c) for c in crit)}\\}}$" if crit else "pro žádné"))
    return R("Determinant matice z vektorů jako polynom v parametru. Kde je nenulový, je dimenze 3; kořeny dosaď a urči hodnost Gaussem.", st, '; '.join(out))


def complete_basis(V, n=None):
    V = M_(V)
    n = n or len(V[0])
    steps, E = gauss_log(V)
    nz = [r for r in E if any(x != 0 for x in r)]
    pivc = [next(j for j, x in enumerate(r) if x != 0) for r in nz]
    add = [j for j in range(n) if j not in pivc]
    e = [[Fr(int(i == j)) for i in range(n)] for j in add]
    st = ["Vektory dáme do řádků a Gaussem upravíme na schodovitý tvar:", chain(V, steps) if steps else f"${mt(V)}$"]
    st.append(f"Hodnost {len(nz)}, tedy dimenze obalu je {len(nz)}" + (f" (vektory jsou závislé, jeden je navíc a do báze nepatří)" if len(nz) < len(V) else " (vektory jsou nezávislé)") + ".")
    st.append(f"Pivoty jsou ve sloupcích {', '.join(str(j + 1) for j in pivc)}. Chybějící schody doplníme jednotkovými vektory " + ", ".join(f"$e_{j + 1}={vt(e[i])}$" for i, j in enumerate(add)) + ".")
    Bm = (nz + e)
    Bm_sorted = sorted(Bm, key=lambda r: next(j for j, x in enumerate(r) if x != 0))
    st.append(f"Kontrola: matice ze schodovitých řádků a doplněných $e_j$ je po přerovnání trojúhelníková s nenulovou diagonálou, takže $\\det\\neq0$ ✓")
    orig = [r for r in V]
    basis = (V if len(nz) == len(V) else None)
    if len(nz) == len(V):
        assert rank(V + e) == n
        res = f"Báze: ${', '.join(vt(v) for v in V)}, {', '.join(vt(x) for x in e)}$ (doplněné vektory nejsou jediná možnost)"
    else:
        # vyber nezávislé původní
        keep = []
        for v in V:
            if rank(keep + [v]) > len(keep):
                keep.append(v)
        assert rank(keep + e) == n
        res = f"$\\dim={len(nz)}$; báze např. ${', '.join(vt(v) for v in keep)}, {', '.join(vt(x) for x in e)}$"
    return R("Vektory do řádků → schodovitý tvar. Kde chybí schod (pivot), doplň jednotkový vektor s jedničkou v tom sloupci.", st, res)


def vec_in_span_param(u, v, w, sym):
    s = sp.Symbol(sym)
    M = symM([u, v, w], (sym,))
    d = sp.factor(M.det())
    crit = sorted(set(x for x in sp.solve(sp.Eq(d, 0), s) if x.is_real), key=lambda x: float(x))
    st = [f"$\\bar v,\\bar w$ nejsou násobky, $\\langle\\bar v,\\bar w\\rangle$ je rovina ($\\dim 2$). $\\bar u$ v ní leží, právě když $\\bar u,\\bar v,\\bar w$ jsou závislé, tj. $\\det=0$.",
          f"$$\\begin{{vmatrix}}{' \\\\ '.join('&'.join(lt(x) for x in M.row(i)) for i in range(3))}\\end{{vmatrix}}={lt(sp.expand(M.det()))}={lt(d)}.$$"]
    st.append(f"$\\det=0\\iff {sym}\\in\\{{{', '.join(lt(c) for c in crit)}\\}}$.")
    for c in crit:
        un = [toFr(x) for x in M.row(0).subs(s, c)]
        st.append(f"Kontrola ${sym}={lt(c)}$: $\\bar u={vt(un)}$, hodnost $\\{{\\bar u,\\bar v,\\bar w\\}}$ je {rank([un, M_([v])[0], M_([w])[0]])} ✓")
    return R("Leží v obalu ⇔ přidání vektoru nezvýší hodnost ⇔ (pro 3 vektory v $V_3$) determinant je nula.", st,
             f"a) neleží pro ${sym}\\notin\\{{{', '.join(lt(c) for c in crit)}\\}}$; b) leží pro ${sym}\\in\\{{{', '.join(lt(c) for c in crit)}\\}}$")


# =====================================================================
# LINEÁRNÍ ZOBRAZENÍ
# =====================================================================
def linmap_param(pre, img, tpre, timg, sym):
    s = sp.Symbol(sym)
    pre = M_(pre)
    n = len(pre)
    Aug = [[pre[j][i] for j in range(n)] + [F(tpre[i])] for i in range(len(tpre))]
    steps, E = gauss_log(Aug, n)
    c = solve_unique([r[:n] for r in Aug], [r[n] for r in Aug])
    st = [f"Vyjádříme ${vt(tpre, True)}$ jako kombinaci vzorů: $c_1{vt(pre[0], True)}+c_2{vt(pre[1], True)}" + (f"+c_3{vt(pre[2], True)}" if n > 2 else '') + f"={vt(tpre, True)}$.",
          chain(Aug, steps, n), f"$c={vt(c)}$, tedy ${vt(tpre, True)}=" + lin(c, [vt(p, True) for p in pre]) + "$."]
    imgs = [symM([r], (sym,)).row(0) for r in img]
    total = sum((S(ci) * im for ci, im in zip(c, imgs)), sp.zeros(1, len(img[0])))
    st.append(f"Linearita: $f({vt(tpre, True)})=" + lin(c, [f"f({vt(p, True)})" for p in pre]) + f"={lt(total.T)}$.".replace('\\left[', '[').replace('\\right]', ']^T').replace('\\begin{matrix}', '').replace('\\end{matrix}', '').replace('\\\\', ','))
    pairs = [(total[i], S(timg[i])) for i in range(len(timg))]
    eqs = [a - b for a, b in pairs]
    sol = sp.solve(eqs, s, dict=True)
    st.append("Porovnáme se zadaným obrazem $" + vt(timg, True) + "$: " + ", ".join(f"${lt(a)}={lt(b)}$" for a, b in pairs) + ".")
    assert len(sol) == 1
    val = sol[0][s]
    st.append(f"Odtud ${sym}={lt(val)}$ (a ostatní složky souhlasí).")
    return R("Zapiš cílový vektor jako lineární kombinaci vektorů, jejichž obrazy znáš. Stejná kombinace obrazů musí dát zadaný obraz.", st, f"${sym}={lt(val)}$")


def linmap_matrix(pre, img, v=None, kernel=False, formula=True, find_pre=None):
    pre, img = M_(pre), M_(img)
    n = len(pre)
    P = tr(pre)
    Fm = tr(img)
    Pi = inv(P)
    A = mmul(Fm, Pi)
    st = [f"Do sloupců: $P={mt(P)}$ (vzory), $F={mt(Fm)}$ (obrazy). Platí $A\\cdot P=F$, tedy $A=F\\cdot P^{{-1}}$."]
    if n == 2:
        st.append(f"${inv2_tex(P)}$")
    else:
        st.append(inverse(P)['steps'][1])
    st.append(f"$A=FP^{{-1}}={mt(Fm)}{mt(Pi)}={mt(A)}$")
    st.append(f"<b>Kontrola:</b> $A\\cdot{vt(pre[0], True)}={vt(mv(A, pre[0]), True)}$ ✓")
    res = f"$A={mt(A)}$"
    if formula:
        nm = VN(len(A[0]))
        fx = "[" + ",\\ ".join(lin(r, nm) for r in A) + "]^T"
        st.append(f"Předpis: $f([{','.join(nm)}]^T)={fx}$.")
        res += f", $f([{','.join(nm)}]^T)={fx}$"
    if v is not None:
        st.append(f"$f({vt(v, True)})=A{vt(v, True)}={vt(mv(A, v), True)}$.")
        res += f", $f({vt(v, True)})={vt(mv(A, v), True)}$"
    if kernel:
        N = null_basis(A)
        st.append(f"Jádro: $A x=o$. " + chain([r + [Fr(0)] for r in A], gauss_log([r + [Fr(0)] for r in A], len(A[0]))[0], len(A[0])) + f" → $\\operatorname{{Ker}}f=\\langle {', '.join(vt(x, True) for x in N)}\\rangle$" + (" (dimenze 1: obraz má dimenzi 1, celá rovina se slisuje do přímky)." if len(N) == 1 and len(A[0]) == 2 else "."))
        res += f", $\\operatorname{{Ker}}f=\\langle {', '.join(vt(x, True) for x in N)}\\rangle$"
    if find_pre is not None:
        Aug = [A[i] + [F(find_pre[i])] for i in range(len(A))]
        steps, E = gauss_log(Aug, len(A[0]))
        sub = system(Aug, check=False)
        st.append(f"Vektor s obrazem ${vt(find_pre, True)}$: řešíme $Ax={vt(find_pre, True)}$. " + sub['steps'][1] + ' ' + sub['res'])
        res += f"; vzor ${vt(find_pre, True)}$: {sub['res']}"
    return R("Matice zobrazení má ve sloupcích obrazy bázových vektorů. Ze zadaných dvojic: $A\\cdot P=F$, tedy $A=FP^{-1}$.", st, res)


def compose(A1, A2, a, n1=('x', 'y'), n2=('x', 'y', 'z'), comp21_ok=True, comp12_ok=False):
    A1, A2 = M_(A1), M_(A2)
    b = mv(A1, a)
    c = mv(A2, b)
    A21 = mmul(A2, A1)
    st = [f"Matice (obrazy $e_1,e_2,\\dots$ do sloupců): $A_1={mt(A1)}$ (typ ${len(A1)}\\times{len(A1[0])}$), $A_2={mt(A2)}$ (typ ${len(A2)}\\times{len(A2[0])}$).",
          f"$\\bar b=f_1(\\bar a)=A_1{vt(a, True)}={vt(b, True)}$, $\\;\\bar c=f_2(\\bar b)=A_2{vt(b, True)}={vt(c, True)}$.",
          f"$f_2\\circ f_1$ (nejdřív $f_1$, pak $f_2$) má matici $A_2A_1={mt(A21)}$, tedy $(f_2\\circ f_1)([x,y]^T)=[" + ",\\ ".join(lin(r, list(n1)) for r in A21) + f"]^T$. Pro $\\bar a$: ${vt(mv(A21, a), True)}=\\bar c$ ✓"]
    st.append("$f_1\\circ f_2$: $f_2$ vrací vektor z $\\mathbb R^3$, ale $f_1$ bere jen $\\mathbb R^2$. Typy nesedí ($A_1A_2$ je $3\\times2$ krát $3\\times3$), složení <b>neexistuje</b>.")
    return R("Složení $f_2\\circ f_1$ = matice $A_2A_1$ (pořadí obráceně proti zápisu). Hlídej typy matic.", st,
             f"$\\bar b={vt(b, True)}$, $\\bar c={vt(c, True)}$, $f_2\\circ f_1=[" + ",\\ ".join(lin(r, list(n1)) for r in A21) + "]^T$, $f_1\\circ f_2$ nelze")


# =====================================================================
# SOUŘADNICE
# =====================================================================
def coords(bases, tasks, trans=False):
    """bases: {'A': [vektory], 'B': [...]} ; tasks: list (label, src, vec, targets) src in bases or 'E'"""
    st = []
    Pm = {k: tr(M_(v)) for k, v in bases.items()}
    for k, v in bases.items():
        d = det(Pm[k])
        st.append(f"Matice báze ${k}$ (vektory do sloupců): $P_{k}={mt(Pm[k])}$, $\\det={ft(d)}\\neq0$, je to báze.")
    res = []
    if trans and len(bases) == 2:
        a, b = list(bases)
        TAB = mmul(inv(Pm[b]), Pm[a])  # [x]_B = TAB [x]_A
        TBA = inv(TAB)
        st.append(f"Matice přechodu od ${a}$ k ${b}$ (sloupce = souřadnice vektorů ${a}$ v bázi ${b}$): $T_{{{a}\\to {b}}}=P_{b}^{{-1}}P_{a}={mt(TAB)}$, $[x]_{b}=T_{{{a}\\to {b}}}[x]_{a}$.")
        st.append(f"Opačně $T_{{{b}\\to {a}}}=(T_{{{a}\\to {b}}})^{{-1}}={mt(TBA)}$. Kontrola: součin je $I$ ✓")
        res.append(f"$T_{{{a}\\to {b}}}={mt(TAB)}$, $T_{{{b}\\to {a}}}={mt(TBA)}$")
    for lab, src, vec, targets in tasks:
        vec = M_([vec])[0]
        if src == 'E':
            u = vec
            line = (f"{lab}) " if lab else "") + f"$\\bar u={vt(u, True)}$."
        else:
            u = mv(Pm[src], vec)
            bv = bases[src]
            line = (f"{lab}) " if lab else "") + f"$\\bar u={ft(vec[0])}\\cdot{vt(bv[0], True)}" + ''.join(f"{'+' if vec[i] >= 0 else ''}{ft(vec[i])}\\cdot{vt(bv[i], True)}" for i in range(1, len(vec))) + f"={vt(u, True)}$."
        outs = []
        if src != 'E':
            outs.append(f"$\\bar u={vt(u, True)}$")
        for t in targets:
            if t == 'E':
                continue
            cvec = solve_unique(Pm[t], u)
            bv = bases[t]
            n = len(u)
            Aug = [Pm[t][i] + [u[i]] for i in range(n)]
            steps, E = gauss_log(Aug, n)
            line += f" Souřadnice v ${t}$: řešíme $P_{t}\\,c=\\bar u$: " + chain(Aug, steps, n) + f" → $[\\bar u]_{t}={vt(cvec, True)}$. Kontrola: " + lin(cvec, [vt(b, True) for b in bv]) + f"$={vt(u, True)}$ ✓".replace('$=', '=')
            line = line.replace("Kontrola: ", "Kontrola: $")
            outs.append(f"$[\\bar u]_{t}={vt(cvec, True)}$")
        st.append(line)
        res.append((f"{lab}) " if lab else "") + ', '.join(outs))
    st.append("<span class='muted'>Náčrt: nakresli bázové vektory jako šipky z počátku a vektor jako součet jejich násobků (rovnoběžník). Stejný bod dostaneš z obou bází.</span>")
    return R("Ze souřadnic v bázi do standardní: $\\bar u=c_1b_1+c_2b_2$. Opačně: řeš soustavu $P_B\\,c=\\bar u$.", st, '; '.join(res))


# =====================================================================
# SKALÁRNÍ SOUČIN
# =====================================================================
def gram_schmidt(V, normalize=False):
    V = M_(V)
    W = []
    st = [f"$v_1=u_1={vt(V[0])}$."]
    raw = []
    for k, u in enumerate(V[1:], start=2):
        terms = []
        w = u[:]
        for i, wi in enumerate(W + [V[0]] if not W else W):
            pass
        w = u[:]
        coeffs = []
        for i, wi in enumerate(W if W else []):
            pass
        W_ = W if W else [V[0]]
        if not W:
            W = [V[0]]
        w = u[:]
        parts = []
        for i, wi in enumerate(W):
            c = dot(u, wi) / dot(wi, wi)
            parts.append(f"\\frac{{u_{k}\\cdot v_{i + 1}}}{{v_{i + 1}\\cdot v_{i + 1}}}v_{i + 1}")
            coeffs.append((i, dot(u, wi), dot(wi, wi), c))
            w = [x - c * y for x, y in zip(w, wi)]
        ws = intscale(w)
        num = ", ".join(f"$\\frac{{u_{k}\\cdot v_{i + 1}}}{{v_{i + 1}\\cdot v_{i + 1}}}=\\frac{{{ft(a)}}}{{{ft(b)}}}" + (f"={ft(c)}$" if c.denominator != 1 or True else '$') for i, a, b, c in coeffs)
        st.append(f"$v_{k}'=u_{k}-" + "-".join(parts) + f"$: {num}, $v_{k}'={vt(u)}" + ''.join(f"{'-' if c >= 0 else '+'}{ft(abs(c)) if abs(c) != 1 else ''}{vt(W[i])}" for i, a, b, c in coeffs if c != 0) + f"={vt(w)}$." + (f" Přeškálujeme (směr se nemění): $v_{k}={vt(ws)}$." if ws != w else f" $v_{k}={vt(ws)}$."))
        W.append(ws)
    chk = ", ".join(f"$v_{i + 1}\\cdot v_{j + 1}={ft(dot(W[i], W[j]))}$" for i in range(len(W)) for j in range(i + 1, len(W)))
    assert all(dot(W[i], W[j]) == 0 for i in range(len(W)) for j in range(i + 1, len(W)))
    st.append(f"<b>Kontrola kolmosti:</b> {chk} ✓")
    res = f"ortogonální báze ${', '.join(vt(w) for w in W)}$"
    if normalize:
        nt = []
        for w in W:
            n2 = dot(w, w)
            r = sp.sqrt(S(n2))
            nt.append(f"\\frac{{1}}{{{lt(r)}}}{vt(w)}")
        st.append("Normalizace (dělíme normou): " + ", ".join(f"$\\|v_{i + 1}\\|=\\sqrt{{{ft(dot(w, w))}}}={lt(sp.sqrt(S(dot(w, w))))}$" for i, w in enumerate(W)) + ".")
        res = f"ortonormální báze ${', '.join(nt)}$"
    return R("$v_1=u_1$, pak od každého dalšího $u_k$ odečti průměty do už hotových $v_i$. Mezivýsledky klidně přeškáluj na celá čísla. Na konci kontrolní skalární součiny" + (" a normalizace." if normalize else "."), st, res)


def projection(v, a, b):
    v, a, b = M_([v])[0], M_([a])[0], M_([b])[0]
    G = [[dot(a, a), dot(b, a)], [dot(a, b), dot(b, b)]]
    rhs = [dot(v, a), dot(v, b)]
    al = solve_unique(G, rhs)
    p = [al[0] * x + al[1] * y for x, y in zip(a, b)]
    r = [x - y for x, y in zip(v, p)]
    st = [f"Hledáme $p=\\alpha_1\\bar a+\\alpha_2\\bar b$ s $(\\bar v-p)\\perp\\bar a$, $(\\bar v-p)\\perp\\bar b$. Skalární součiny: $\\bar a\\cdot\\bar a={ft(G[0][0])}$, $\\bar a\\cdot\\bar b={ft(G[0][1])}$, $\\bar b\\cdot\\bar b={ft(G[1][1])}$, $\\bar v\\cdot\\bar a={ft(rhs[0])}$, $\\bar v\\cdot\\bar b={ft(rhs[1])}$.",
          f"Soustava: $\\begin{{aligned}}{ft(G[0][0])}\\alpha_1{'+' if G[0][1] >= 0 else '-'}{ft(abs(G[0][1]))}\\alpha_2&={ft(rhs[0])}\\\\{ft(G[1][0])}\\alpha_1{'+' if G[1][1] >= 0 else '-'}{ft(abs(G[1][1]))}\\alpha_2&={ft(rhs[1])}\\end{{aligned}}$ → $\\alpha_1={ft(al[0])}$, $\\alpha_2={ft(al[1])}$." + (" (Vektory $\\bar a\\perp\\bar b$, soustava se rozpadla.)" if G[0][1] == 0 else ''),
          f"$p={ft(al[0])}\\cdot{vt(a)}{'+' if al[1] >= 0 else '-'}{ft(abs(al[1]))}\\cdot{vt(b)}={vt(p)}$.",
          f"<b>Kontrola:</b> $\\bar v-p={vt(r)}$, $(\\bar v-p)\\cdot\\bar a={ft(dot(r, a))}$, $(\\bar v-p)\\cdot\\bar b={ft(dot(r, b))}$ ✓"]
    assert dot(r, a) == 0 and dot(r, b) == 0
    return R("Průmět $p=\\alpha_1\\bar a+\\alpha_2\\bar b$, podmínka: $\\bar v-p$ je kolmý na $\\bar a$ i $\\bar b$ → soustava 2×2 s Gramovou maticí.", st, f"$p={vt(p)}$")


def closest(P0, d, A, dist=True, names=('x', 'y', 'z')):
    P0, d, A = M_([P0])[0], M_([d])[0], M_([A])[0]
    t = dot([a - p for a, p in zip(A, P0)], d) / dot(d, d)
    X = [p + t * x for p, x in zip(P0, d)]
    AX = [a - x for a, x in zip(A, X)]
    st = [f"Bod přímky $X(t)={vt(P0)}+t\\,{vt(d)}$. Nejbližší je ten, pro který $\\overrightarrow{{XA}}\\perp\\vec s$, kde $\\vec s={vt(d)}$.",
          f"$\\overrightarrow{{XA}}=A-X(t)=[" + ",\\ ".join(lin([-x], ['t'], a - p) for a, p, x in zip(A, P0, d)) + "]$.",
          f"$\\overrightarrow{{XA}}\\cdot\\vec s=0$: $\\;{ft(dot([a - p for a, p in zip(A, P0)], d))}-{ft(dot(d, d))}t=0\\Rightarrow t={ft(t)}$.",
          f"$X={vt(X)}$. Kontrola: $\\overrightarrow{{XA}}={vt(AX)}$, $\\overrightarrow{{XA}}\\cdot\\vec s={ft(dot(AX, d))}$ ✓"]
    res = f"$X={vt(X)}$ ($t={ft(t)}$)"
    if dist:
        dd = sp.sqrt(S(dot(AX, AX)))
        st.append(f"Vzdálenost $|AX|=\\|{vt(AX)}\\|=\\sqrt{{{ft(dot(AX, AX))}}}={lt(dd)}$.")
        res += f", vzdálenost ${lt(dd)}$"
    return R("Obecný bod přímky $X(t)$. Vektor $\\overrightarrow{XA}$ musí být kolmý na směrový vektor: skalární součin = 0 dá $t$.", st, res)


# =====================================================================
# VLASTNÍ ČÍSLA
# =====================================================================
def eig(A, extras=()):
    A = M_(A)
    n = len(A)
    As = sp.Matrix([[S(x) for x in r] for r in A])
    p = sp.factor((As - lam * sp.eye(n)).det())
    roots = sp.roots(sp.Poly((As - lam * sp.eye(n)).det(), lam))
    st = []
    if n == 2:
        trA, dA = A[0][0] + A[1][1], det(A)
        st.append(f"$|A-\\lambda I|=\\begin{{vmatrix}}{ft(A[0][0])}-\\lambda&{ft(A[0][1])}\\\\{ft(A[1][0])}&{ft(A[1][1])}-\\lambda\\end{{vmatrix}}=\\lambda^2-(\\operatorname{{tr}}A)\\lambda+|A|=" + lt(sp.expand(As.charpoly(lam).as_expr())) + f"={lt(sp.factor(As.charpoly(lam).as_expr()))}$.")
    else:
        # vyber řádek/sloupec s nejvíc nulami mimo diagonálu
        best = None
        for i in range(n):
            zr = sum(1 for j in range(n) if j != i and A[i][j] == 0)
            zc = sum(1 for j in range(n) if j != i and A[j][i] == 0)
            for z, kind in ((zr, 'řádku'), (zc, 'sloupce')):
                if best is None or z > best[0]:
                    best = (z, kind, i)
        how = f"rozvoj podle {best[2] + 1}. {best[1]} (nejvíc nul)" if best[0] > 0 else "Sarrusovo pravidlo"
        M = "\\begin{vmatrix}" + "\\\\".join("&".join((f"{ft(A[i][j])}-\\lambda" if i == j else ft(A[i][j])) for j in range(n)) for i in range(n)) + "\\end{vmatrix}"
        st.append(f"$|A-\\lambda I|={M}$, {how}: $\\;|A-\\lambda I|={lt(p)}$.")
    ev = sorted(roots.items(), key=lambda kv: -float(kv[0]))
    for k in roots:
        assert k.is_Rational, f"iracionální vl. číslo {k}"
    st.append("Vlastní čísla: " + ", ".join(f"$\\lambda={lt(k)}$" + (f" ({m}-násobné)" if m > 1 else '') for k, m in ev) +
              f". Kontrola: součet ${lt(sum(k * m for k, m in ev))}=\\operatorname{{tr}}A$ ✓" + (f", součin ${lt(sp.prod([k ** m for k, m in ev]))}=|A|$ ✓" if True else ''))
    res = []
    vecs = {}
    for k, m in ev:
        kf = toFr(k)
        B = [[A[i][j] - (kf if i == j else 0) for j in range(n)] for i in range(n)]
        steps, E = gauss_log(B)
        N = null_basis(B)
        vecs[k] = N
        txt = f"<b>$\\lambda={lt(k)}$:</b> $A{'-' if kf >= 0 else '+'}{ft(abs(kf)) if abs(kf) != 1 else ''}I$" if kf != 0 else f"<b>$\\lambda=0$:</b> $A$"
        txt += " a Gauss (musí vyjít singulární): " + (chain(B, steps) if steps else f"${mt(B)}$")
        txt += f" → hodnost {n - len(N)}, " + ("vlastní vektor " if len(N) == 1 else f"{len(N)} nezávislé vlastní vektory ") + ", ".join(f"${vt(v, True)}$" for v in N)
        if m > len(N):
            txt += f" <span class='bad'>(číslo je {m}-násobné, ale vektor jen {len(N)}: defektní)</span>"
        st.append(txt + ".")
        for v in N:
            assert mv(A, v) == [kf * x for x in v]
        if len(N) == 1:
            res.append(f"$\\lambda={lt(k)}$: $t{vt(N[0], True)}$")
        else:
            res.append(f"$\\lambda={lt(k)}$: " + "$" + "+".join(f"{pn}{vt(v, True)}" for pn, v in zip('pqr', N)) + "$")
    v0 = vecs[ev[0][0]][0]
    st.append(f"<b>Kontrola</b> (aspoň jedna): $A{vt(v0, True)}={vt(mv(A, v0), True)}={lt(ev[0][0])}\\cdot{vt(v0, True)}$ ✓ Vlastní vektory jsou všechny nenulové násobky / kombinace.")
    for ex in extras:
        kind, c = ex
        if kind == 'shift':
            st.append(f"$A{'+' if c >= 0 else '-'}{abs(c)}I$: $(A+cI)v=Av+cv=(\\lambda+c)v$ → vlastní čísla " + ", ".join(f"${lt(k + c)}$" for k, m in ev) + ", <b>stejné</b> vlastní vektory.")
            res.append(f"$A{'+' if c >= 0 else '-'}{abs(c)}I$: " + ", ".join(f"${lt(k + c)}$" for k, m in ev))
        elif kind == 'pow':
            st.append(f"$A^{{{c}}}$: $A^{{{c}}}v=\\lambda^{{{c}}}v$ → " + ", ".join(f"${lt(k ** c)}$" for k, m in ev) + ", stejné vektory.")
            res.append(f"$A^{{{c}}}$: " + ", ".join(f"${lt(k ** c)}$" for k, m in ev))
        elif kind == 'inv':
            if any(k == 0 for k, m in ev):
                st.append("$A^{-1}$ neexistuje ($0$ je vlastní číslo).")
            else:
                st.append("$A^{-1}$: z $Av=\\lambda v$ plyne $A^{-1}v=\\frac1\\lambda v$ → " + ", ".join(f"${lt(1 / k)}$" for k, m in ev) + ", stejné vektory. Inverzi počítat nemusíš.")
                res.append("$A^{-1}$: " + ", ".join(f"${lt(1 / k)}$" for k, m in ev))
    return R("$|A-\\lambda I|=0$ → vlastní čísla. Pro každé řeš $(A-\\lambda I)v=o$ Gaussem. U 3×3 rozvíjej podle řádku/sloupce s nulami, ať polynom vyjde rozložený.", st, '; '.join(res))


def eigparam(A, v, syms, rest=False):
    Am = symM(A, syms)
    loc = {q: sp.Symbol(q) for q in syms}
    vv = sp.Matrix([sp.sympify(x, locals=loc) if isinstance(x, str) else S(x) for x in v])
    Av = Am * vv
    L = sp.Symbol('lambda')
    st = [f"Spočítáme $A\\bar v$ s parametry ($\\bar v={lt(vv.T)}^T$)".replace('\\left[', '[').replace('\\right]', ']').replace('\\begin{matrix}', '').replace('\\end{matrix}', '').replace('&', ',\\ ') + f": $A\\bar v: $A\\bar v={lt(Av.T)}^T$.".replace('\\left[', '[').replace('\\right]', ']').replace('\\begin{matrix}', '').replace('\\end{matrix}', '').replace('&', ',\\ ')]
    pairs = [(Av[i], L * vv[i]) for i in range(len(v))]
    eqs = [a - b for a, b in pairs]
    st.append("Má platit $A\\bar v=\\lambda\\bar v$, po složkách: " + ", ".join(f"${lt(a)}={lt(b)}$" for a, b in pairs) + ".")
    psy = {sp.Symbol(q) for q in syms}
    free = [i for i in range(len(v)) if not (Av[i].free_symbols & psy) and not (vv[i].free_symbols & psy) and vv[i] != 0]
    allsym = [sp.Symbol(s) for s in syms] + [L]
    sol = sp.solve(eqs, allsym, dict=True)
    assert len(sol) == 1, sol
    sol = sol[0]
    i0 = free[0]
    st.append(f"Řádek {i0 + 1} je bez parametru: ${lt(Av[i0])}={lt(vv[i0])}\\lambda\\Rightarrow\\lambda={lt(sol[L])}$." + (" Řádky s nulovou složkou $v_i$ musí dát 0, " + ", ".join(f"{i + 1}." for i in range(len(v)) if vv[i] == 0) + " ✓" if any(x == 0 for x in vv) else ''))
    st.append("Z ostatních řádků: " + ", ".join(f"${s}={lt(sol[sp.Symbol(s)])}$" for s in syms) + ".")
    sub = {sp.Symbol(s): sol[sp.Symbol(s)] for s in syms}
    An = Am.subs(sub)
    vv = vv.subs(sub)
    assert An * vv == sol[L] * vv
    st.append(f"<b>Kontrola:</b> pro tyto hodnoty $A\\bar v={lt((An * vv).T)}^T={lt(sol[L])}\\bar v$ ✓".replace('\\left[', '[').replace('\\right]', ']').replace('\\begin{matrix}', '').replace('\\end{matrix}', '').replace('&', ',\\ '))
    res = ", ".join(f"${s}={lt(sol[sp.Symbol(s)])}$" for s in syms) + f", $\\lambda={lt(sol[L])}$"
    if rest:
        trA = An.trace()
        dA = An.det()
        l1 = sol[L]
        ssum = trA - l1
        sprod = dA / l1
        t = sp.Symbol('t')
        rr = sp.solve(t ** 2 - ssum * t + sprod, t)
        st.append(f"Zbylá vlastní čísla bez polynomu: $\\operatorname{{tr}}A={lt(trA)}$, $|A|={lt(dA)}$. Pro $\\lambda_2,\\lambda_3$: součet ${lt(trA)}-{lt(l1)}={lt(ssum)}$, součin ${lt(dA)}/{lt(l1)}={lt(sprod)}$ → kořeny $t^2-{lt(ssum)}t+{lt(sprod)}$: ${', '.join(lt(x) for x in rr)}$.")
        cp = sp.factor((An - lam * sp.eye(An.shape[0])).det())
        st.append(f"<span class='muted'>Ověření: $|A-\\lambda I|={lt(cp)}$ ✓</span>")
        res += f"; zbylá vlastní čísla {', '.join('$' + lt(x) + '$' for x in rr)}"
    return R("Nepočítej charakteristický polynom! Spočítej $A\\bar v$ a porovnej s $\\lambda\\bar v$ po složkách. Řádek bez parametru dá $\\lambda$.", st, res)


# =====================================================================
# NUMERICKÉ METODY
# =====================================================================
def lu(A, b):
    A = M_(A)
    n = len(A)
    U = [r[:] for r in A]
    L = eye(n)
    st = ["Doolittle: $L$ má na diagonále jedničky, pod ní <b>multiplikátory</b> z Gaussovy eliminace (bez prohazování řádků), $U$ je výsledný schodovitý tvar."]
    for c in range(n - 1):
        parts = []
        for r in range(c + 1, n):
            k = U[r][c] / U[c][c]
            L[r][c] = k
            U[r] = [x - k * y for x, y in zip(U[r], U[c])]
            parts.append(f"$\\ell_{{{r + 1}{c + 1}}}=\\frac{{{ft(A[r][c]) if c == 0 else ''}{'' if c == 0 else 'a'}}}{{}}$")
        st.append(f"Sloupec {c + 1}: " + ", ".join(f"$\\ell_{{{r + 1}{c + 1}}}={ft(L[r][c])}$ ({ROM[r]} $-$ $\\ell_{{{r + 1}{c + 1}}}\\cdot$ {ROM[c]})" for r in range(c + 1, n)) + f" → ${mt(U)}$")
    assert mmul(L, U) == A
    st.append(f"$L={mt(L)}$, $U={mt(U)}$. <b>Zkouška:</b> $LU={mt(mmul(L, U))}=A$ ✓")
    b = [F(x) for x in b]
    y = []
    ys = []
    for i in range(n):
        val = b[i] - sum(L[i][j] * y[j] for j in range(i))
        y.append(val)
        ys.append(f"y_{i + 1}={ft(val)}")
    st.append(f"$Ly=b$ shora dolů: ${',\\ '.join(ys)}$.")
    x = [Fr(0)] * n
    xs = []
    for i in reversed(range(n)):
        x[i] = (y[i] - sum(U[i][j] * x[j] for j in range(i + 1, n))) / U[i][i]
        xs.append(f"{['x', 'y', 'z'][i]}={ft(x[i])}")
    st.append(f"$Ux=y$ zdola nahoru: ${',\\ '.join(xs)}$.")
    assert mv(A, x) == b
    st.append(f"<b>Zkouška:</b> $A{vt(x, True)}={vt(mv(A, x), True)}=b$ ✓")
    return R("Eliminuj sloupec po sloupci; multiplikátor $\\ell_{ij}=$ (prvek, který nuluješ) / pivot jde do $L$. Pak $Ly=b$ a $Ux=y$.", st,
             f"$L={mt(L)}$, $U={mt(U)}$, řešení $[x,y,z]={vt(x)}$")


def iterate(A, b, x0, method='GS', nsteps=1, check_only=False):
    A, b, x0 = M_(A), [F(x) for x in b], [F(x) for x in x0]
    n = len(A)
    best = None
    for perm in permutations(range(n)):
        ok = all(abs(A[perm[i]][i]) > sum(abs(A[perm[i]][j]) for j in range(n) if j != i) for i in range(n))
        if ok:
            best = perm
            break
    assert best is not None
    vn = ['x', 'y', 'z']
    st = []
    if list(best) != list(range(n)):
        st.append(f"Zadaná soustava není diagonálně dominantní. Přerovnáme rovnice v pořadí {', '.join(str(p + 1) for p in best)} (v každém řádku musí být největší koeficient na diagonále).")
    else:
        st.append("Soustava už je (řádkově ostře) diagonálně dominantní, nic přerovnávat nemusíme.")
    A2 = [A[p] for p in best]
    b2 = [b[p] for p in best]
    chk = ", ".join(f"$|{ft(A2[i][i])}|>{'+'.join('|' + ft(A2[i][j]) + '|' for j in range(n) if j != i)}$" for i in range(n))
    st.append(f"Kontrola dominance po řádcích: {chk} ✓ Metoda tedy konverguje.")
    up = 'n+1' if method == 'GS' else 'n'
    forms = []
    for i in range(n):
        terms = []
        for j in range(n):
            if j == i:
                continue
            idx = 'n+1' if (method == 'GS' and j < i) else 'n'
            c = -A2[i][j]
            if c == 0:
                continue
            terms.append((c, f"{vn[j]}_{{{idx}}}"))
        expr = ft(b2[i]) + ''.join(f"{'+' if c > 0 else '-'}{ft(abs(c)) if abs(c) != 1 else ''}{nm}" for c, nm in terms)
        forms.append(f"{vn[i]}_{{n+1}}=\\frac{{1}}{{{ft(A2[i][i])}}}\\left({expr}\\right)")
    st.append("Iterační vztahy" + (" (Gauss-Seidel: hned používáme nové hodnoty):" if method == 'GS' else " (Jacobi: vpravo jen hodnoty z minulého kroku):") + " $$\\begin{aligned}" + "\\\\".join(f.replace('=', '&=', 1) for f in forms) + "\\end{aligned}$$")
    x = x0[:]
    res = []
    for k in range(1, nsteps + 1):
        new = x[:]
        parts = []
        for i in range(n):
            src = new if method == 'GS' else x
            val = (b2[i] - sum(A2[i][j] * src[j] for j in range(n) if j != i)) / A2[i][i]
            num = ft(b2[i]) + ''.join(f"{'-' if A2[i][j] >= 0 else '+'}{ft(abs(A2[i][j])) if abs(A2[i][j]) != 1 else ''}\\cdot{par(src[j])}" for j in range(n) if j != i and A2[i][j] != 0)
            parts.append(f"{vn[i]}_{k}=\\frac{{1}}{{{ft(A2[i][i])}}}({num})={ft(val)}" + (f"\\doteq{fdec(val)}" if val.denominator != 1 else ''))
            new[i] = val
        x = new
        st.append(f"<b>Krok {k}</b> (z ${tuple_t(x0 if k == 1 else prev)}$): $" + ",\\quad ".join(parts) + "$.")
        prev = x[:]
        res.append(f"$x^{{({k})}}={tuple_t(x)}$")
    sol = solve_unique(A, b)
    st.append(f"<span class='muted'>Pro představu: přesné řešení je ${tuple_t(sol)}$, iterace se k němu blíží.</span>")
    return R("Nejdřív přerovnej rovnice na diagonální dominanci (a napiš, co ověřuješ). Pak z $i$-té rovnice vyjádři $i$-tou neznámou a dosazuj.", st, f"pořadí rovnic {', '.join(str(p + 1) for p in best)}; " + ', '.join(res))


def tuple_t(x):
    return "(" + ";\\ ".join(ft(v) if F(v).denominator == 1 else f"{ft(v)}" for v in x) + ")"
