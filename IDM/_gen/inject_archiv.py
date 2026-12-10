"""Do Procvičování každé kapitoly IDM vloží box „Ze skutečných zkoušek“ s odkazy do archivu. Idempotentní (značky <!--archiv:odkaz-->).
Spouštět po build_archiv.py: python3 IDM/_gen/inject_archiv.py"""
import os, re, json
H = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.join(H, '..', 'kapitoly')
src = open(os.path.join(H, '..', 'archiv_data.js'), encoding='utf-8').read()
A = json.loads(src[src.index('=') + 1:src.rindex(';')])
EXTRA = {11: ['graf']}  # rovinnost a stupně jsou části b) grafových příkladů
cnt, inp, tq = {}, {}, {}
for p in A['papers']:
    for x in p['pis']:
        cnt[x['typ']] = cnt.get(x['typ'], 0) + 1
    for t in set(x['typ'] for x in p['pis']):
        inp[t] = inp.get(t, 0) + 1
    for x in p['test']:
        tq[x['kap']] = tq.get(x['kap'], 0) + 1
N = len(A['papers'])
tqw = lambda n: 'testová otázka' if n == 1 else 'testové otázky' if 2 <= n <= 4 else 'testových otázek'
for fn in sorted(os.listdir(ROOT)):
    ch = int(fn[4:6])
    path = os.path.join(ROOT, fn)
    s = open(path, encoding='utf-8').read()
    types = [k for k, t in A['types'].items() if t['kap'] == ch] + EXTRA.get(ch, [])
    lis = ''.join(f'<li><a href="../IDM_archiv.html#typ={k}"><b>{A["types"][k]["name"]}</b></a>: {cnt.get(k, 0)} příkladů z písemek, byl v {inp.get(k, 0)} z {N} zkoušek</li>' for k in types)
    n = tq.get(ch, 0)
    if n:
        lis += f'<li>{n} {tqw(n)} k této kapitole: <a href="../IDM_archiv.html#testy">archiv, část Testové otázky</a></li>'
    if not lis:
        continue
    box = ('\n  <div class="box tip"><div class="lbl">Ze skutečných zkoušek</div>'
           '<p style="margin:.2em 0 .4em">Tahle kapitola v archivu zkoušek 2024–2026, každý příklad s nápovědou, postupem po krocích a sebehodnocením:</p>'
           f'<ul>{lis}</ul><p class="muted" style="margin:.3em 0 0;font-size:14.5px">Postup: nejdřív úlohy níže, pak 2 až 3 zkouškové stejného typu v archivu. '
           'Další dny už jen v <a href="../IDM_archiv.html#denni">denní dávce</a> napřeskáčku s ostatními typy.</p></div>\n')
    s0, s1 = '<!--archiv:odkaz-->', '<!--/archiv:odkaz-->'
    if s0 in s:
        s = re.sub(re.escape(s0) + r'[\s\S]*?' + re.escape(s1), lambda m: s0 + box + s1, s)
    else:
        m = re.search(r'<section id="procvic"[^>]*>\s*<h2>[\s\S]*?</h2>', s)
        s = s[:m.end()] + s0 + box + s1 + s[m.end():]
    open(path, 'w', encoding='utf-8').write(s)
    print(fn, len(types), n)
