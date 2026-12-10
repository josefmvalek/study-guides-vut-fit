"""Vloží do kapitol IUS „Řešení krok za krokem“ k úlohám v Procvičování a nové úlohy.

Spuštění z kořene repozitáře:  python3 IUS/_gen/inject.py [čísla kapitol]
Data jsou v IUS/_gen/kNN.py:
  STEPS = [(unikátní_kus_textu_zadání, [kroky], 'pozor' | None), ...]   doplní existující úlohy
  NEW   = [dict(lvl=1|2|3, q=..., src=..., res=..., steps=[...], pozor=...), ...]   nové úlohy
Skript je idempotentní: staré vložené části nejdřív odstraní.
"""
import importlib.util, os, re, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
KAP = os.path.join(ROOT, 'kapitoly')
CSS = ('ol.kroky{margin:.3em 0;padding-left:1.4em}ol.kroky>li{margin:.5em 0;padding-left:.2em}'
       'ol.kroky>li::marker{color:var(--postup);font-weight:700}'
       'ol.kroky>li.pz{list-style:none;margin-left:-1.4em;padding:8px 12px;border-radius:10px;background:#2a1820;border-left:3px solid var(--past)}'
       'ol.kroky .pr{color:var(--muted)}ol.kroky code{white-space:normal}'
       'ol.kroky table{border-collapse:collapse;margin:.4em 0;font-size:14.5px}ol.kroky td,ol.kroky th{border:1px solid var(--line);padding:3px 9px;text-align:left}')
LVL = {1: 'Základ', 2: 'Zkouškový standard', 3: 'Těžší'}


def kroky(steps, pozor):
    li = ''.join(f'<li>{s}</li>' for s in steps)
    if pozor:
        li += f'<li class="pz"><b>Typická chyba.</b> {pozor}</li>'
    return (f'<!--kroky--><details class="reveal"><summary>Řešení krok za krokem</summary>'
            f'<div><ol class="kroky">{li}</ol></div></details><!--/kroky-->')


def load(n):
    p = os.path.join(ROOT, '_gen', f'k{n:02d}.py')
    if not os.path.exists(p):
        return None
    spec = importlib.util.spec_from_file_location(f'k{n:02d}', p)
    m = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(m)
    return m


def run(n):
    m = load(n)
    if not m:
        return
    f = [x for x in os.listdir(KAP) if x.startswith(f'IUS_{n:02d}_')][0]
    path = os.path.join(KAP, f)
    s = open(path, encoding='utf-8').read()
    s = re.sub(r'<!--kroky-->.*?<!--/kroky-->', '', s, flags=re.S)
    s = re.sub(r'\n?<!--nove-->.*?<!--/nove-->', '', s, flags=re.S)
    if 'ol.kroky{' not in s:
        s = s.replace('</style>', CSS + '\n</style>', 1)
    a = s.index('id="procvic"')
    b = s.index('</section>', a)
    sec = s[a:b]
    for key, steps, pozor in getattr(m, 'STEPS', []):
        i = sec.find(key)
        assert i >= 0 and sec.find(key, i + 1) < 0, (f, key)
        st = sec.rfind('<div class="prob">', 0, i)
        nx = sec.find('<div class="prob">', i)
        end = nx if nx >= 0 else len(sec)
        blk = sec[st:end]
        j = blk.rfind('</details>') + len('</details>')
        blk = blk[:j] + kroky(steps, pozor) + blk[j:]
        sec = sec[:st] + blk + sec[end:]
    new = ''
    for p in getattr(m, 'NEW', []):
        new += (f'  <div class="prob"><div class="q"><span class="lvl l{p["lvl"]}">{p.get("lbl", LVL[p["lvl"]])}</span>{p["q"]} '
                f'<span class="badge src">{p["src"]}</span></div>\n'
                f'    <details class="reveal"><summary>{p.get("sum", "Výsledek")}</summary><div>{p["res"]}</div></details>'
                f'{kroky(p["steps"], p.get("pozor"))}</div>\n')
    if new:
        sec = sec.rstrip() + '\n<!--nove-->\n' + new + '<!--/nove-->\n'
    s = s[:a] + sec + s[b:]
    open(path, 'w', encoding='utf-8').write(s)
    print(f, 'kroky:', s.count('<!--kroky-->'), 'nové:', len(getattr(m, 'NEW', [])))


if __name__ == '__main__':
    for n in (map(int, sys.argv[1:]) if len(sys.argv) > 1 else range(1, 11)):
        run(n)
