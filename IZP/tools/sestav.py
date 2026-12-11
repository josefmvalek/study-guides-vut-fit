#!/usr/bin/env python3
"""Sestavení stránek IZP (spouštěj z kořene repozitáře nebo odkudkoli):
   python3 IZP/tools/sestav.py
1. Vloží společné jádro (tools/jadro.js: interpret MiniC, doplňování kódu, sbírka, úložiště)
   jako první inline <script> do všech stránek IZP, které ho používají.
2. Přegeneruje banku úloh (BANK) v trenažéru a v denním tréninku z datových skriptů kapitol.
Kapitoly jsou zdroj pravdy pro úlohy; trenažér a trénink je jen přebírají."""
import glob, os, re

D = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ENGINE = open(os.path.join(D, 'tools', 'jadro.js'), encoding='utf-8').read()
SCRIPT = re.compile(r'<script([^>]*)>(.*?)</script>', re.S)

def scripts(src):
    return [m for m in SCRIPT.finditer(src)]

def put_engine(src):
    for m in scripts(src):
        if m.group(1).strip() == '' and 'const MiniC=' in m.group(2):
            return src[:m.start(2)] + ENGINE + src[m.end(2):]
    return src

def put_sbirka(src, n):
    """Vloží (nebo obnoví) sbírku úloh z tools/src/sbirka_NN.js: data, sekci a odkazy v menu."""
    sp = os.path.join(D, 'tools', 'src', 'sbirka_%02d.js' % n)
    if not os.path.exists(sp):
        return src
    js = open(sp, encoding='utf-8').read()
    rp = os.path.join(D, 'tools', 'src', 'reseni_%02d.js' % n)
    if os.path.exists(rp):
        js = js.rstrip() + '\n' + open(rp, encoding='utf-8').read()
    intro = re.search(r'^// intro: (.*)$', js, re.M)
    intro = intro.group(1) if intro else ''
    m = re.search(r'<script data-sbirka>(.*?)</script>', src, re.S)
    if m:
        src = src[:m.start(1)] + '\n' + js + src[m.end(1):]
    else:
        i = src.index('<script src="../../postup.js"')
        src = src[:i] + '<script data-sbirka>\n' + js + '</script>\n' + src[i:]
    sec = ('<section id="sbirka" class="wrap">\n  <h2><span class="num">00</span>Sbírka úloh</h2>\n'
           '  <p class="muted">%s</p>\n  <div id="sbirka-list"></div>\n</section>\n' % intro)
    m = re.search(r'<section id="sbirka" class="wrap">.*?</section>\n', src, re.S)
    if m:
        src = src[:m.start()] + sec + src[m.end():]
    else:
        i = src.index('<section id="generator"')
        src = src[:i] + sec + '\n' + src[i:]
    if 'href="#sbirka"' not in src:
        src = re.sub(r'(<a href="#procvic">[^<]*</a>)', r'\1<a href="#sbirka">Sbírka úloh</a>', src)
        src = src.replace('<a href="#sbirka">Sbírka úloh</a>\n', '\n  <a href="#sbirka">Sbírka úloh</a>\n')
    # přečíslování nadpisů sekcí
    k = [0]
    def num(mm):
        k[0] += 1
        return '<span class="num">%02d</span>' % k[0]
    src = re.sub(r'<span class="num">\d\d</span>', num, src)
    return src

chapters = sorted(glob.glob(os.path.join(D, 'kapitoly', 'IZP_*.html')))
bank = ['', 'window.BANK={};']
for path in chapters:
    n = int(re.search(r'IZP_(\d\d)_', path).group(1))
    src = open(path, encoding='utf-8').read()
    src = put_sbirka(put_engine(src), n)
    open(path, 'w', encoding='utf-8').write(src)
    data = [m.group(2) for m in scripts(src)
            if m.group(1).strip() in ('', 'data-sbirka') and 'const MiniC=' not in m.group(2) and m.group(2).strip()]
    bank.append('BANK[%d]=(function(){const window={};\n%s\nreturn window;})();' % (n, '\n'.join(data)))
BANK = '\n'.join(bank) + '\n'

for name in ('IZP_trenazer_zkousky.html', 'IZP_dril.html'):
    path = os.path.join(D, name)
    if not os.path.exists(path):
        continue
    src = put_engine(open(path, encoding='utf-8').read())
    for m in scripts(src):
        if m.group(1).strip() == '' and m.group(2).lstrip().startswith('window.BANK={}'):
            src = src[:m.start(2)] + BANK + src[m.end(2):]
            break
    else:
        raise SystemExit('V %s chybí <script> s window.BANK' % name)
    open(path, 'w', encoding='utf-8').write(src)
print('IZP: jádro %d kB, banka %d kB, %d kapitol' % (len(ENGINE) // 1024, len(BANK) // 1024, len(chapters)))
