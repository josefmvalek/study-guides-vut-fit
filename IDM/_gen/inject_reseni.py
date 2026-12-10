"""Doplní do úloh v Procvičování kapitol IDM rozbalovací „Řešení krok za krokem“.
Data: reseni_kNN.py (PROBS = [dict(expect=..., hint=..., steps=[...], res=...)]).
expect = podřetězec zadání (.q), který úlohu jednoznačně určí.
hint   = nová nápověda (jen když úloha žádnou nemá, nebo replace_hint=True)
res    = nový text výsledku (volitelně; jinak zůstane původní)
Idempotentní: existující „Řešení krok za krokem“ se přepíše.
Spouštět: python3 IDM/_gen/inject_reseni.py [čísla kapitol]"""
import os, re, sys, importlib
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
ROOT = os.path.join(HERE, '..', 'kapitoly')
CSS = 'ol.kroky{margin:.3em 0;padding-left:1.4em}ol.kroky>li{margin:.45em 0;padding-left:.2em}ol.kroky>li::marker{color:var(--postup);font-weight:700}ol.kroky .pr{color:var(--muted)}'


def det(summary, body):
    return f'<details class="reveal"><summary>{summary}</summary><div>{body}</div></details>'


def run(ch):
    mod = importlib.import_module(f'reseni_k{ch:02d}')
    fn = [f for f in os.listdir(ROOT) if f.startswith(f'IDM_{ch:02d}_')][0]
    path = os.path.join(ROOT, fn)
    src = open(path, encoding='utf-8').read()
    if 'ol.kroky{' not in src:
        src = src.replace('</style>', CSS + '\n</style>', 1)
    a = src.index('<section id="procvic"')
    b = src.index('</section>', a)
    sec = src[a:b]
    parts = re.split(r'(?=<div class="prob">)', sec)
    used = set()
    for i in range(1, len(parts)):
        p = parts[i]
        q = re.search(r'<div class="q">([\s\S]*?)</div>', p).group(1)
        hits = [k for k, d in enumerate(mod.PROBS) if d['expect'] in q]
        if not hits:
            print(f'  ! k{ch} P{i}: bez řešení: {re.sub("<[^>]+>", "", q)[:70]}')
            continue
        assert len(hits) == 1, (ch, i, hits)
        k = hits[0]
        assert k not in used, (ch, k, 'expect sedí na víc úloh')
        used.add(k)
        d = mod.PROBS[k]
        # konec úlohy: vše za poslední </details> patří k obalu
        m = re.search(r'([\s\S]*</details>)([\s\S]*)$', p)
        head, tail = m.group(1), m.group(2)
        dets = re.findall(r'<details class="reveal"><summary>([^<]*)</summary><div>([\s\S]*?)</div></details>', head)
        qpart = head[:head.index('<details')]
        dd = {s: body for s, body in dets}
        hint = dd.get('Nápověda')
        if d.get('hint') and (hint is None or d.get('replace_hint')):
            hint = d['hint']
        res = d.get('res') or dd.get('Výsledek')
        steps = ''.join(f'<li>{s}</li>' for s in d['steps'])
        new = qpart
        pad = '\n    '
        if hint:
            new += det('Nápověda', hint) + pad
        new += det('Řešení krok za krokem', f'<ol class="kroky">{steps}</ol>')
        if res:
            new += pad + det('Výsledek', res)
        for s, body in dets:
            if s not in ('Nápověda', 'Řešení krok za krokem', 'Výsledek', 'Postup'):
                new += pad + det(s, body)
        parts[i] = new + tail
    for k, d in enumerate(mod.PROBS):
        if k not in used:
            print(f'  ! k{ch}: nepoužité řešení {d["expect"]!r}')
    src = src[:a] + ''.join(parts) + src[b:]
    open(path, 'w', encoding='utf-8').write(src)
    print(fn, f'{len(used)}/{len(parts) - 1}')


if __name__ == '__main__':
    chs = [int(x) for x in sys.argv[1:]] or [c for c in range(1, 13) if os.path.exists(os.path.join(HERE, f'reseni_k{c:02d}.py'))]
    for c in chs:
        run(c)
