"""Lineární algebra nad zlomky + výstup do KaTeXu pro generátor archivu ILG.
Vše počítá přesně (fractions.Fraction); sympy jen na polynomy s parametrem."""
from fractions import Fraction as Fr
from math import gcd
from functools import reduce

ROM = ['I', 'II', 'III', 'IV', 'V', 'VI']


def F(x):
    return x if isinstance(x, Fr) else Fr(x)


def M_(A):
    return [[F(x) for x in r] for r in A]


# ---------- TeX ----------
def ft(x):
    """zlomek do TeXu"""
    x = F(x)
    if x.denominator == 1:
        return str(x.numerator)
    s = '-' if x < 0 else ''
    return f"{s}\\tfrac{{{abs(x.numerator)}}}{{{x.denominator}}}"


def fdec(x, nd=4):
    """desetinné číslo s čárkou (pro iterační metody)"""
    x = F(x)
    if x.denominator == 1:
        return str(x.numerator)
    v = round(float(x), nd)
    s = f"{v:.{nd}f}".rstrip('0').rstrip('.')
    return s.replace('.', '{,}')


def mt(A, env='pmatrix'):
    return f"\\begin{{{env}}}" + "\\\\".join("&".join(ft(x) for x in r) for r in A) + f"\\end{{{env}}}"


def augt(A, split):
    """matice s čarou za sloupcem split (počet sloupců vlevo)"""
    n = len(A[0])
    spec = 'c' * split + '|' + 'c' * (n - split) if split < n else 'c' * n
    return "\\left(\\begin{array}{" + spec + "}" + "\\\\".join("&".join(ft(x) for x in r) for r in A) + "\\end{array}\\right)"


def vt(v, T=False):
    s = "[" + ",\\,".join(ft(x) for x in v) + "]"
    return s + ("^T" if T else "")


def cvt(v):
    return "\\begin{pmatrix}" + "\\\\".join(ft(x) for x in v) + "\\end{pmatrix}"


def lin(coefs, names, const=None):
    """lineární výraz: coefs*names (+const)"""
    s = ''
    for c, nme in zip(coefs, names):
        c = F(c)
        if c == 0:
            continue
        a = abs(c)
        co = '' if a == 1 else ft(a)
        if s:
            s += (' - ' if c < 0 else ' + ') + co + nme
        else:
            s += ('-' if c < 0 else '') + co + nme
    if const is not None and F(const) != 0:
        c = F(const)
        if s:
            s += (' - ' if c < 0 else ' + ') + ft(abs(c))
        else:
            s = ft(c)
    return s or '0'


def fs(x):
    x = F(x)
    return str(x.numerator) if x.denominator == 1 else f"{x.numerator}/{x.denominator}"


def par(x):
    """číslo do součinu: záporné v závorce"""
    x = F(x)
    return f"({ft(x)})" if x < 0 else ft(x)


# ---------- základní operace ----------
def dot(u, v):
    return sum((F(a) * F(b) for a, b in zip(u, v)), Fr(0))


def mmul(A, B):
    A, B = M_(A), M_(B)
    return [[sum((A[i][k] * B[k][j] for k in range(len(B))), Fr(0)) for j in range(len(B[0]))] for i in range(len(A))]


def mv(A, v):
    return [dot(r, v) for r in A]


def tr(A):
    return [list(r) for r in zip(*A)]


def eye(n):
    return [[Fr(int(i == j)) for j in range(n)] for i in range(n)]


def det(A):
    A = M_(A)
    n = len(A)
    d = Fr(1)
    for c in range(n):
        p = next((r for r in range(c, n) if A[r][c] != 0), None)
        if p is None:
            return Fr(0)
        if p != c:
            A[p], A[c] = A[c], A[p]
            d = -d
        d *= A[c][c]
        for r in range(c + 1, n):
            k = A[r][c] / A[c][c]
            A[r] = [x - k * y for x, y in zip(A[r], A[c])]
    return d


def rref(A, ncols=None):
    A = M_(A)
    m, n = len(A), len(A[0])
    nc = n if ncols is None else ncols
    piv = []
    pr = 0
    for c in range(nc):
        if pr >= m:
            break
        p = next((r for r in range(pr, m) if A[r][c] != 0), None)
        if p is None:
            continue
        A[pr], A[p] = A[p], A[pr]
        pv = A[pr][c]
        A[pr] = [x / pv for x in A[pr]]
        for r in range(m):
            if r != pr and A[r][c] != 0:
                k = A[r][c]
                A[r] = [x - k * y for x, y in zip(A[r], A[pr])]
        piv.append(c)
        pr += 1
    return A, piv


def rank(A):
    return len(rref(A)[1])


def inv(A):
    n = len(A)
    R, piv = rref([list(r) + e for r, e in zip(M_(A), eye(n))], n)
    if len(piv) < n:
        return None
    return [r[n:] for r in R]


def intscale(v):
    """vektor zlomků -> nejmenší celočíselný násobek se stejným směrem (první nenulová složka kladná, pokud to jde)"""
    v = [F(x) for x in v]
    L = reduce(lambda a, b: a * b // gcd(a, b), [x.denominator for x in v], 1)
    w = [int(x * L) for x in v]
    g = reduce(gcd, [abs(x) for x in w], 0) or 1
    return [Fr(x // g) for x in w]


def null_basis(A, nice=True):
    R, piv = rref(A)
    n = len(A[0])
    free = [j for j in range(n) if j not in piv]
    out = []
    for f in free:
        v = [Fr(0)] * n
        v[f] = Fr(1)
        for i, c in enumerate(piv):
            v[c] = -R[i][f]
        out.append(intscale(v) if nice else v)
    return out


def solve_unique(A, b):
    R, piv = rref([list(r) + [x] for r, x in zip(M_(A), b)], len(A[0]))
    return [R[i][-1] for i in range(len(A[0]))]


# ---------- Gaussova eliminace s krokovým zápisem ----------
def _rowgcd(r):
    if any(x.denominator != 1 for x in r):
        return 1
    return reduce(gcd, [abs(int(x)) for x in r], 0)


def gauss_log(A, ncols=None, jordan=False, normalize_sign=True, reduce_rows=True):
    """Vrátí (kroky, výsledná matice). Krok = (popis operací, matice po kroku).
    Celočíselné kombinace řádků jako na papíře: k·R - l·P."""
    A = M_(A)
    m, n = len(A), len(A[0])
    nc = n if ncols is None else ncols
    steps = []
    pr = 0
    pivots = []

    def push(lbl):
        steps.append((lbl, [r[:] for r in A]))

    # počáteční zjednodušení řádků
    if reduce_rows:
        lbl = []
        for i in range(m):
            g = _rowgcd(A[i])
            if g > 1:
                A[i] = [x / g for x in A[i]]
                lbl.append(f"{ROM[i]} : {g}")
        if lbl:
            push(', '.join(lbl))
    for c in range(nc):
        if pr >= m:
            break
        nz = [r for r in range(pr, m) if A[r][c] != 0]
        if not nz:
            continue
        best = pr if A[pr][c] != 0 else nz[0]
        if abs(A[best][c]) != 1:
            one = [r for r in nz if abs(A[r][c]) == 1]
            if one:
                best = one[0]
        if best != pr:
            A[pr], A[best] = A[best], A[pr]
            push(f"{ROM[pr]} ↔ {ROM[best]}")
        p = A[pr][c]
        lbl = []
        rows = [r for r in range(pr + 1, m) if A[r][c] != 0]
        if jordan:
            rows = [r for r in range(m) if r != pr and A[r][c] != 0 and r > pr]
        for r in rows:
            a = A[r][c]
            if p.denominator == 1 and a.denominator == 1 and all(x.denominator == 1 for x in A[r] + A[pr]):
                g = gcd(int(p), int(a))
                cr, cp = int(p) // g, int(a) // g
                if cr < 0:
                    cr, cp = -cr, -cp
                A[r] = [cr * x - cp * y for x, y in zip(A[r], A[pr])]
                s = ('' if cr == 1 else f"{cr}·") + ROM[r] + (' − ' if cp > 0 else ' + ') + ('' if abs(cp) == 1 else f"{abs(cp)}·") + ROM[pr]
            else:
                k = a / p
                A[r] = [x - k * y for x, y in zip(A[r], A[pr])]
                ak = abs(k)
                s = ROM[r] + (' − ' if k > 0 else ' + ') + ('' if ak == 1 else f"{ak}·".replace('/', '/')) + ROM[pr]
            lbl.append(s)
        if lbl:
            if reduce_rows:
                for i in range(m):
                    g = _rowgcd(A[i])
                    if g > 1 and i != pr:
                        A[i] = [x / g for x in A[i]]
                        lbl.append(f"{ROM[i]} : {g}")
            push(', '.join(lbl))
        pivots.append((pr, c))
        pr += 1
    # odstranění nulových řádků se neprovádí; jordan: zpětná fáze
    if jordan:
        for (pr_, c) in reversed(pivots):
            lbl = []
            p = A[pr_][c]
            for r in range(pr_ - 1, -1, -1):
                a = A[r][c]
                if a == 0:
                    continue
                if all(x.denominator == 1 for x in A[r] + A[pr_]):
                    g = gcd(int(p), int(a))
                    cr, cp = int(p) // g, int(a) // g
                    if cr < 0:
                        cr, cp = -cr, -cp
                    A[r] = [cr * x - cp * y for x, y in zip(A[r], A[pr_])]
                    s = ('' if cr == 1 else f"{cr}·") + ROM[r] + (' − ' if cp > 0 else ' + ') + ('' if abs(cp) == 1 else f"{abs(cp)}·") + ROM[pr_]
                else:
                    k = a / p
                    A[r] = [x - k * y for x, y in zip(A[r], A[pr_])]
                    s = ROM[r] + (' − ' if k > 0 else ' + ') + ('' if abs(k) == 1 else f"{abs(k)}·") + ROM[pr_]
                lbl.append(s)
            if lbl:
                if reduce_rows:
                    for i in range(m):
                        g = _rowgcd(A[i])
                        if g > 1:
                            A[i] = [x / g for x in A[i]]
                            lbl.append(f"{ROM[i]} : {g}")
                push(', '.join(lbl))
        lbl = []
        for (pr_, c) in pivots:
            p = A[pr_][c]
            if p != 1:
                A[pr_] = [x / p for x in A[pr_]]
                lbl.append(f"{ROM[pr_]} : {fs(p) if p > 0 else '(' + fs(p) + ')'}")
        if lbl:
            push(', '.join(lbl))
    return steps, A


def chain(A0, steps, split=None):
    """HTML řetízek matic s popisy operací"""
    def T(M):
        return augt(M, split) if split is not None else "\\begin{pmatrix}" + "\\\\".join("&".join(ft(x) for x in r) for r in M) + "\\end{pmatrix}"
    out = [f"<span>${T(M_(A0))}$</span>"]
    for lbl, M in steps:
        out.append(f'<span class="lab">∼<br>{lbl}</span><span>${T(M)}$</span>')
    return '<div class="chain">' + ''.join(out) + '</div>'
