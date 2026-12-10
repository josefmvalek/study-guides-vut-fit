"""Sběr postupů z kapitol IDM: řešené příklady (.steps/.step) a úlohy v Procvičování (ol.kroky).
Klíč: (kapitola, text odznaku src). Používá build_archiv.py."""
import re, glob, os
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'kapitoly')


def harvest():
    out = {}
    for f in sorted(glob.glob(os.path.join(ROOT, '*.html'))):
        ch = int(re.search(r'IDM_(\d+)', f).group(1))
        s = open(f, encoding='utf-8').read()
        for m in re.finditer(r'<div class="steps">([\s\S]*?)\n  </div>', s):
            blk = m.group(1)
            b = re.search(r'badge src">([^<]*)<', blk)
            if not b:
                continue
            steps = re.findall(r'<div class="step[^"]*" data-n="\d+">([\s\S]*?)</div>(?=\s*<div class="step|\s*$)', blk)
            title = re.search(r'<div class="title">([\s\S]*?)</div>', blk)
            task = re.search(r'<div class="task">([\s\S]*?)</div>', blk)
            out.setdefault((ch, b.group(1).strip()), []).append(dict(kind='ex', title=title.group(1) if title else '', task=task.group(1) if task else '', steps=steps))
        a = s.find('id="procvic"'); e = s.find('</section>', a)
        for p in re.split(r'(?=<div class="prob">)', s[a:e])[1:]:
            b = re.search(r'badge src">([^<]*)<', p)
            if not b:
                continue
            q = re.search(r'<div class="q">([\s\S]*?)</div>', p).group(1)
            steps = re.findall(r'<li>([\s\S]*?)</li>', p)
            hint = re.search(r'<summary>Nápověda</summary><div>([\s\S]*?)</div></details>', p)
            out.setdefault((ch, b.group(1).strip()), []).append(dict(kind='prob', task=q, steps=steps, hint=hint.group(1) if hint else None))
    return out
