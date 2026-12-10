"""Složí IDM/IDM_archiv.html: hlavička a styly z trenažéru + tělo archiv_body.html. Spouštět: python3 IDM/_gen/assemble_archiv.py"""
import os, re
H = os.path.dirname(os.path.abspath(__file__))
t = open(os.path.join(H, '..', 'IDM_trenazer_zkousky.html'), encoding='utf-8').read()
head = t[:t.index('</style>') + len('</style>')]
head = re.sub(r'<title>[^<]*</title>', '<title>IDM · Archiv zkoušek s řešeními</title>', head, 1)
head = re.sub(r'<meta name="description"[^>]*>', '', head)
head = head.replace('</title>', '</title>\n<meta name="description" content="Všech 9 zkoušek IDM 2024–2026: 60 příkladů z písemek s postupem po krocích, 60 testových otázek, denní dávka s rozloženým opakováním a simulace zkoušky na čas.">', 1)
open(os.path.join(H, '..', 'IDM_archiv.html'), 'w', encoding='utf-8').write(head + '\n' + open(os.path.join(H, 'archiv_body.html'), encoding='utf-8').read())
print('IDM_archiv.html ok')
