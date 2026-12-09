"""Nahradí stručná řešení úloh v Procvičování podrobným řešením krok za krokem.
Použití: python3 expand.py 1   (data v reseni_k01.py: PROBS = [dict(hint=?, steps=[...], res=...), ...] v pořadí úloh)
Struktura úlohy zůstává: <div class="prob"><div class="q">…</div> + details.reveal (Nápověda, Výsledek, Řešení krok za krokem)."""
import re, sys, os, importlib
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from notation import conv_text as C

FILES = {1: 'ILG_01_vektory_primky_roviny', 2: 'ILG_02_soustavy_rovnic', 3: 'ILG_03_matice_inverze', 4: 'ILG_04_determinanty',
         5: 'ILG_05_vektorove_prostory', 6: 'ILG_06_souradnice_matice_prechodu', 7: 'ILG_07_skalarni_soucin_gram_schmidt',
         8: 'ILG_08_linearni_zobrazeni', 9: 'ILG_09_vlastni_cisla', 10: 'ILG_10_numericke_metody'}


def block_end(s, i):
    """konec <div …> začínajícího na i (index za odpovídajícím </div>)"""
    d = 0
    for m in re.compile(r'<div\b|</div>').finditer(s, i):
        d += 1 if m.group(0) == '<div' else -1
        if d == 0:
            return m.end()
    raise ValueError


def details(summary, body):
    return f'\n    <details class="reveal"><summary>{summary}</summary><div>{body}</div></details>'


def build(qdiv, old, P):
    hint = P.get('hint')
    if hint is None:
        m = re.search(r'<details class="reveal"><summary>Nápověda</summary><div>([\s\S]*?)</div></details>', old)
        hint = m.group(1) if m else ''
    out = '<div class="prob">' + qdiv
    if hint:
        out += details('Nápověda', C(hint))
    out += details('Výsledek', C(P['res']))
    steps = ''.join(f'<li>{C(x)}</li>' for x in P['steps'])
    out += details('Řešení krok za krokem', f'<ol class="kroky">{steps}</ol>')
    return out + '\n  </div>'


def run(ch):
    data = importlib.import_module(f'reseni_k{ch:02d}')
    path = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'kapitoly', FILES[ch] + '.html')
    s = open(path, encoding='utf-8').read()
    a = s.index('<section id="procvic"')
    b = s.index('<!--archiv:chyby-->', a)
    seg = s[a:b]
    starts = [m.start() for m in re.finditer(r'<div class="prob">', seg)]
    assert len(starts) == len(data.PROBS), (len(starts), len(data.PROBS))
    out, pos = '', 0
    for st, P in zip(starts, data.PROBS):
        en = block_end(seg, st)
        blk = seg[st:en]
        qa = blk.index('<div class="q">')
        qdiv = blk[qa:block_end(blk, qa)]
        if 'expect' in P:
            assert P['expect'] in qdiv, (P['expect'], qdiv[:120])
        out += seg[pos:st] + build(qdiv, blk, P)
        pos = en
    out += seg[pos:]
    out = out.replace('<p class="muted">Řešení odkrývej postupně: nejdřív nápověda, pak postup, nakonec výsledek.</p>',
                      '<p class="muted">Nejdřív počítej sám. Když se zasekneš, otevři nápovědu. Výsledek si porovnej, a pokud nesedí, projdi řešení krok za krokem: u každého kroku je, <b>co</b> se dělá a <b>proč</b>.</p>')
    s = s[:a] + out + s[b:]
    if '.kroky{' not in s:
        s = s.replace('</style>', 'ol.kroky{margin:.3em 0;padding-left:1.4em}ol.kroky>li{margin:.45em 0;padding-left:.2em}ol.kroky>li::marker{color:var(--postup);font-weight:700}ol.kroky .pr{color:var(--muted)}\n</style>', 1)
    open(path, 'w', encoding='utf-8').write(s)
    print('kapitola', ch, 'úloh', len(starts))


if __name__ == '__main__':
    for a in sys.argv[1:]:
        run(int(a))
