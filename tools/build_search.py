#!/usr/bin/env python3
"""Sestaví search.json pro hledání napříč všemi stránkami (Ctrl+K).
Spouštěj z kořene repozitáře po každé změně obsahu:  python3 tools/build_search.py"""
import glob, html, json, os, re

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SUBJ = ['ILG', 'IDM', 'IZP', 'IUS', 'IEL']

def clean(fragment):
    fragment = re.sub(r'<(script|style)\b.*?</\1>', ' ', fragment, flags=re.S | re.I)
    fragment = re.sub(r'<br\s*/?>|</(p|div|li|h\d|tr|td|th|summary|details)>', ' ', fragment, flags=re.I)
    text = html.unescape(re.sub(r'<[^>]+>', ' ', fragment))
    return re.sub(r'\s+', ' ', text).strip()

def pages():
    for s in SUBJ:
        yield from sorted(glob.glob(os.path.join(ROOT, s, 'kapitoly', '*.html')))
        for name in ('index.html', f'{s}_tahak.html', f'{s}_trenazer_zkousky.html'):
            p = os.path.join(ROOT, s, name)
            if os.path.exists(p):
                yield p

out = []
for path in pages():
    src = open(path, encoding='utf-8').read()
    rel = os.path.relpath(path, ROOT).replace(os.sep, '/')
    m = re.search(r'<title>(.*?)</title>', src, re.S)
    title = clean(m.group(1)) if m else rel
    subj = rel.split('/')[0]
    body = src[src.find('<body'):]
    secs = list(re.finditer(r'<section\b[^>]*\bid="([^"]+)"[^>]*>', body))
    entries = []
    if secs:
        for i, sm in enumerate(secs):
            chunk = body[sm.start(): secs[i + 1].start() if i + 1 < len(secs) else len(body)]
            nav = re.search(r'data-nav="([^"]+)"', sm.group(0))
            h = re.search(r'<h[12][^>]*>(.*?)</h[12]>', chunk, re.S)
            head = clean(h.group(1)) if h else (nav.group(1) if nav else '')
            head = re.sub(r'^\d\d\s*', '', head)
            txt = clean(chunk)
            if txt:
                entries.append({'h': sm.group(1), 't': head, 'x': txt})
    else:
        txt = clean(body)
        if txt:
            entries.append({'h': '', 't': '', 'x': txt})
    out.append({'p': rel, 's': subj, 'n': title, 'e': entries})

with open(os.path.join(ROOT, 'search.json'), 'w', encoding='utf-8') as f:
    json.dump(out, f, ensure_ascii=False, separators=(',', ':'))
print(f'search.json: {len(out)} stránek, {sum(len(p["e"]) for p in out)} částí, '
      f'{os.path.getsize(os.path.join(ROOT, "search.json")) // 1024} kB')
