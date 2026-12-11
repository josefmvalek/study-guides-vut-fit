"""Složí IEL/IEL_archiv.html.

  hlavička a styly  ← IEL_trenazer_zkousky.html (+ styly archivu z IDM/_gen/archiv_body.html)
  knihovny a zkoušky ← skripty trenažéru až po „běh zkoušky“ (schémata, grafy, EX)
  postupy           ← IEL/_gen/archiv_data.py
  aplikace          ← IEL/_gen/archiv_app.js, tělo IEL/_gen/archiv_body.html

Spouštět z kořene repozitáře: python3 IEL/_gen/assemble_archiv.py
Po změně zkoušek v trenažéru stačí spustit znovu.
"""
import json, os, re, sys

H = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, H)
import archiv_data as D

ROOT = os.path.join(H, '..')
t = open(os.path.join(ROOT, 'IEL_trenazer_zkousky.html'), encoding='utf-8').read()

head = t[:t.index('</style>')]
head = re.sub(r'<title>[^<]*</title>', '<title>IEL · Archiv zkoušek s řešeními</title>', head, count=1)
head = re.sub(r'<meta name="description"[^>]*>\n?', '', head)
head = head.replace('</title>', '</title>\n<meta name="description" content="Úlohy ze 7 zkoušek IEL (2015/16–2025) se schématy, nápovědou, postupem krok za krokem, výsledkem, bodováním a typickou chybou. Denní dávka s rozloženým opakováním.">', 1)

idm = open(os.path.join(ROOT, '..', 'IDM', '_gen', 'archiv_body.html'), encoding='utf-8').read()
css = idm[idm.index('<style>') + len('<style>'):idm.index('</style>')]
css += '\n.pc .steps2 .stp{display:none}.pc .steps2 .stp.on{display:block}\n.pc .qq .fig{margin:10px 0}\n'

body = open(os.path.join(H, 'archiv_body.html'), encoding='utf-8').read()

i1 = t.index('<script>', t.index('</main>'))
end = t.index('/* ---------- běh zkoušky')
show = re.search(r'^const showAns=.*$', t, re.M).group(0)
lib = t[i1:end].rstrip() + '\n' + show + '\n</script>\n'

data = {'TYPY': D.TYPY, 'S': D.S}
app = open(os.path.join(H, 'archiv_app.js'), encoding='utf-8').read()

out = (head + css + '\n</style>\n</head>\n' + body + '\n' + lib +
       '<script>\n/* Vygenerováno IEL/_gen/assemble_archiv.py z archiv_data.py. Needitovat ručně. */\nconst ARCH=' +
       json.dumps(data, ensure_ascii=False) + ';\n</script>\n<script>\n' + app + '</script>\n'
       '<script src="../postup.js" data-page="IEL/archiv"></script>\n</body>\n</html>\n')
open(os.path.join(ROOT, 'IEL_archiv.html'), 'w', encoding='utf-8').write(out)

# kontrola: má každá úloha zkoušek postup?
srcs = re.findall(r"src:'(zk\.[^']*)'", t[:end])
miss = sorted({re.sub(r'\s*\(.*$', '', s) for s in srcs} - set(D.S))
print('IEL_archiv.html ok,', len(out) // 1024, 'kB; bez postupu:', miss or 'nic')
