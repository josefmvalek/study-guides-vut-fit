"""Vygeneruje ILG/archiv_data.js z data.py.  Spouštět: cd ILG/_gen && python3 build.py"""
import json, os, data
from notation import conv_text as C  # vektory (…), body […]
types = {k: dict(name=n, kap=c) for k, (n, c) in data.TYPES.items()}
papers = []
for p in data.PAPERS:
    q = dict(p)
    q['pis'] = [dict(q=C(x['q']), typ=x['typ'], kap=x['kap'], hint=C(x.get('hint', '')), steps=[C(t) for t in x.get('steps', [])],
                     res=C(x.get('res', '')), check=C(x.get('check', ''))) for x in p['pis']]
    q['test'] = [dict(x, q=C(x['q']), a=C(x['a']), why=C(x.get('why', ''))) for x in p['test']]
    papers.append(q)
out = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'archiv_data.js')
with open(out, 'w', encoding='utf-8') as f:
    f.write('/* Vygenerováno ILG/_gen/build.py – needitovat ručně. Všechny dostupné zkoušky ILG 2021/22–2025/26. */\n')
    f.write('window.ILG_ARCHIV=' + json.dumps(dict(types=types, papers=papers), ensure_ascii=False, separators=(',', ':')) + ';\n')
n = sum(len(p['pis']) for p in papers); t = sum(len(p['test']) for p in papers)
print('papers', len(papers), 'pis', n, 'test', t, 'bytes', os.path.getsize(out))
from collections import Counter
print(Counter(x['typ'] for p in papers for x in p['pis']))
