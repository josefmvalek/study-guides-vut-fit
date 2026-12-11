"""Doplní do kapitol IEL:
  - „Řešení krok za krokem“ (s řádkem „Typická chyba“) k úlohám v Procvičování,
  - nové úlohy (NEW),
  - cvičení „Najdi chybu“ na konec Procvičování (CHYBY),
  - box „Na papíře za plné body“ na konec Častých chyb (PAPIR).

Spuštění z kořene repozitáře:  python3 IEL/_gen/inject.py [čísla kapitol]
Data jsou v IEL/_gen/kNN.py:
  STEPS = [(unikátní_kus_textu_zadání, [kroky], 'typická chyba' | None), ...]
  NEW   = [dict(lvl=1|2|3, q=..., src=..., res=..., steps=[...], pozor=...), ...]
  CHYBY = [(zadání se studentovým řešením, vysvětlení chyby a správné řešení), ...]
  PAPIR = [co musí být na papíře vidět, ...]
Skript je idempotentní: dřív vložené části nejdřív odstraní.
"""
import importlib.util, os, re, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
KAP = os.path.join(ROOT, 'kapitoly')
CSS = ('ol.kroky{margin:.3em 0;padding-left:1.4em}ol.kroky>li{margin:.5em 0;padding-left:.2em}'
       'ol.kroky>li::marker{color:var(--postup);font-weight:700}'
       'ol.kroky>li.pz{list-style:none;margin-left:-1.4em;padding:8px 12px;border-radius:10px;background:#2a1820;border-left:3px solid var(--past)}'
       'ol.kroky .pr{color:var(--muted)}'
       'ol.kroky table{border-collapse:collapse;margin:.4em 0;font-size:14.5px}ol.kroky td,ol.kroky th{border:1px solid var(--line);padding:3px 9px;text-align:center}')
# Odkazy do archivu zkoušek: kapitola -> [(typ, název, počet úloh, zkoušky)]
ARCH = {
 'hradlo': ('Logická hradla (diody, tranzistory, CMOS)', 9, '1/2023, 2/2023, 2021, 2020, 2017/18, 2015/16'),
 'mereni': ('Měřicí přístroj, dělič', 1, '2025'),
 'ac': ('Střídavý obvod v komplexní rovině', 8, '1/2023, 2/2023, 2025, 2020, 2017/18, 2015/16'),
 'prechod': ('Přechodový děj RC', 5, '2/2023, 2021, 2020, 2017/18, 2015/16'),
 'graf': ('Pracovní bod graficky (dioda, tranzistor)', 7, '1/2023, 2025, 2021, 2020, 2017/18, 2015/16'),
 'oz': ('Operační zesilovač, D/A převodník', 8, '1/2023, 2/2023, 2025, 2021, 2017/18, 2015/16'),
 'sinus': ('Dioda se sinusovým vstupem', 3, '1/2023, 2/2023, 2025'),
}
KAP_ARCH = {1: ['graf', 'hradlo'], 2: ['graf'], 3: ['mereni'], 4: ['prechod', 'ac'], 5: ['prechod'], 6: ['ac'],
            7: ['graf', 'sinus', 'hradlo'], 8: ['hradlo', 'graf'], 9: ['hradlo'], 10: ['oz'], 11: ['sinus']}
KAP_NOTE = {1: 'Kirchhoff, dělič a zjednodušování jsou mezikrokem skoro všech zkouškových úloh, nejvíc těchto:',
            4: 'Kondenzátor a cívka jsou podkladem pro tyto zkouškové typy:',
            11: 'Usměrňovač s filtračním kondenzátorem je část zkouškové otázky:'}


def archiv_box(n):
    li = ''.join(f'<li><a href="../IEL_archiv.html#typ={t}"><b>{ARCH[t][0]}</b></a>: {ARCH[t][1]} '
                 f'{"úloha" if ARCH[t][1] == 1 else "úlohy" if ARCH[t][1] < 5 else "úloh"} ze zkoušek {ARCH[t][2]}</li>' for t in KAP_ARCH[n])
    return ('<!--archiv:odkaz-->\n  <div class="box tip"><div class="lbl">Ze skutečných zkoušek</div><p style="margin:.2em 0 .4em">'
            + KAP_NOTE.get(n, 'Tahle kapitola v archivu zkoušek, každá úloha se schématem, nápovědou, postupem krok za krokem a bodováním:')
            + f'</p><ul>{li}</ul><p class="muted" style="margin:.3em 0 0;font-size:14.5px">Postup: nejdřív úlohy níže, pak 2 až 3 zkouškové stejného typu v archivu. '
            'Další dny už jen v <a href="../IEL_archiv.html#denni">denní dávce</a> napřeskáčku s ostatními typy.</p></div>\n<!--/archiv:odkaz-->')


LVL = {1: 'základ', 2: 'zkouška', 3: 'těžší'}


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


def put(s, tag, sec_id, content):
    s0, s1 = f'<!--{tag}-->', f'<!--/{tag}-->'
    s = re.sub(r'\n?' + re.escape(s0) + r'[\s\S]*?' + re.escape(s1) + r'\n?', '\n', s)
    if not content:
        return s
    m = re.search(r'<section id="' + sec_id + r'"[\s\S]*?</section>', s)
    i = m.end() - len('</section>')
    return s[:i].rstrip() + '\n' + s0 + content + s1 + '\n' + s[i:]


def run(n):
    m = load(n)
    if not m:
        return
    f = [x for x in os.listdir(KAP) if x.startswith(f'IEL_{n:02d}_')][0]
    path = os.path.join(KAP, f)
    s = open(path, encoding='utf-8').read()
    s = re.sub(r'<!--kroky-->.*?<!--/kroky-->', '', s, flags=re.S)
    s = re.sub(r'\n?<!--nove-->.*?<!--/nove-->\n?', '\n', s, flags=re.S)
    s = re.sub(r'<!--archiv:odkaz-->.*?<!--/archiv:odkaz-->\n?', '', s, flags=re.S)
    s = re.sub(r'(<section id="procvic"[^>]*>\s*<h2>.*?</h2>)', lambda mm: mm.group(1) + archiv_box(n), s, count=1, flags=re.S)
    if 'ol.kroky{' not in s:
        s = s.replace('</style>', CSS + '\n</style>', 1)
    a = s.index('id="procvic"')
    b = s.index('</section>', a)
    sec = s[a:b]
    for key, steps, pozor in getattr(m, 'STEPS', []):
        cut = sec.find('<!--chyby:najdi-->')
        cut = len(sec) if cut < 0 else cut
        i = sec.find(key)
        assert 0 <= i < cut and sec.find(key, i + 1) < 0, (f, key)
        st = sec.rfind('<div class="prob"', 0, i)
        nx = sec.find('<div class="prob"', i)
        end = nx if nx >= 0 else len(sec)
        blk = sec[st:end]
        j = blk.rfind('</details>') + len('</details>')
        blk = blk[:j] + kroky(steps, pozor) + blk[j:]
        sec = sec[:st] + blk + sec[end:]
    new = ''
    for p in getattr(m, 'NEW', []):
        hint = f'\n    <details class="reveal"><summary>Nápověda</summary><div>{p["hint"]}</div></details>' if p.get('hint') else ''
        new += (f'  <div class="prob"><div class="q"><span class="lvl l{p["lvl"]}">{LVL[p["lvl"]]}</span>{p["q"]}'
                + (f' <span class="badge src">{p["src"]}</span>' if p.get('src') else '') + '</div>'
                + hint +
                f'\n    <details class="reveal"><summary>Výsledek</summary><div>{p["res"]}</div></details>'
                f'{kroky(p["steps"], p.get("pozor"))}</div>\n')
    if new:
        k = sec.find('<!--chyby:najdi-->')
        if k < 0:
            sec = sec.rstrip() + '\n<!--nove-->\n' + new + '<!--/nove-->\n'
        else:
            sec = sec[:k].rstrip() + '\n<!--nove-->\n' + new + '<!--/nove-->\n' + sec[k:]
    s = s[:a] + sec + s[b:]
    ch = getattr(m, 'CHYBY', [])
    cb = ''
    if ch:
        cb = ('\n  <h3 id="najdi-chybu">Najdi chybu</h3>\n  <p class="muted" style="font-size:15px">Takové chyby se v písemkách IEL opravdu objevují. '
              'Nejdřív sám najdi, kde řešení selhalo, teprve pak rozbal. Hledání cizí chyby trénuje přesně tu kontrolu, kterou potřebuješ na konci písemky.</p>'
              + ''.join(f'\n  <div class="prob"><div class="q"><span class="lvl l2">Najdi chybu</span>{q} Kde je chyba a jak je to správně?</div>'
                        f'\n    <details class="reveal"><summary>Chyba a správné řešení</summary><div>{x}</div></details></div>' for q, x in ch) + '\n')
    s = put(s, 'chyby:najdi', 'procvic', cb)
    pp = getattr(m, 'PAPIR', [])
    pb = ''
    if pp:
        pb = ('\n  <div class="box postup"><div class="lbl">Na papíře za plné body</div>'
              '<p style="margin:.2em 0">Opravující boduje postup, ne jen číslo v odpovědní tabulce. U příkladů z této kapitoly musí být vidět:</p><ul>'
              + ''.join(f'<li>{x}</li>' for x in pp) + '</ul></div>\n')
    s = put(s, 'chyby:papir', 'pasti', pb)
    open(path, 'w', encoding='utf-8').write(s)
    print(f, 'kroky:', s.count('<!--kroky-->'), '/', s[s.index('id="procvic"'):].count('<div class="prob"'),
          'nové:', len(getattr(m, 'NEW', [])), 'chyby:', len(ch))


if __name__ == '__main__':
    for n in (map(int, sys.argv[1:]) if len(sys.argv) > 1 else range(1, 12)):
        run(n)
