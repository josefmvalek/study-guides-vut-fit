import re,os
os.chdir(os.path.dirname(os.path.abspath(__file__)))
t=open('../ILG_trenazer_zkousky.html',encoding='utf-8').read()
head=t[:t.index('</style>')+len('</style>')]
head=head.replace('<title>ILG · Zkouškový trenažér</title>','<title>ILG · Archiv zkoušek s řešeními</title>\n<meta name="description" content="Všechna zadání zkoušek ILG 2021–2026 s ověřenými řešeními po krocích, denní dávka s rozloženým opakováním a simulace zkoušky na čas.">')
open('../ILG_archiv.html','w',encoding='utf-8').write(head+'\n'+open('archiv_body.html',encoding='utf-8').read())
