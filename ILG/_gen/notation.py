"""Středoškolské značení: vektory v kulatých závorkách u=(1,2,3), body v hranatých A=[1,2,3].
conv_text(s): převede matematiku ($…$, $$…$$) v textu/HTML.
conv_html_file(s): navíc převede matematiku v řetězcích uvnitř <script> (JS), kód nechá být.
Body se poznají podle kontextu: velké písmeno před '=' (A=[…], X=[…], P_0=[…]), slovo „bod“ před
výrazem, nebo začátek parametrického zápisu ([…]+t…)."""
import re

MASK = '\x00'
POINT_WORDS = re.compile(r'(?:\bbod(?:u|em|y|ů|ě|ech|ům|ech)?|\bbodů|\bprůsečík(?:u|em)?|\bstřed(?:u|em)?|\bvrchol(?:u|em|y)?)\s*(?:<[^>]*>\s*)*$', re.I)
LOG = []


def _match(s, i):
    """index párové ']' k '[' na pozici i (s ohledem na vnořené závorky)"""
    d = 0
    br = 0
    for j in range(i, len(s)):
        c = s[j]
        if c == '\\':
            continue
        if c == '{':
            br += 1
        elif c == '}':
            br -= 1
        elif c == '[':
            d += 1
        elif c == ']':
            d -= 1
            if d == 0:
                return j
    return -1


def _toplevel_comma(c):
    d = 0
    for ch in c:
        if ch in '{([':
            d += 1
        elif ch in '})]':
            d -= 1
        elif ch == ',' and d == 0:
            return True
    return False


def _is_point(math_before, text_before, after, inner=''):
    L = math_before.replace(MASK, '')
    if '\\dots' in inner or '\\ldots' in inner:
        return False  # báze (a_1,…,a_n)
    if re.search(r"[-+]\s*[A-Z](?:\(t\))?(?:_\{?\w+\}?)?'?\s*=\s*$", L):
        return False  # rozdíl bodů je vektor (X-A=…)
    if re.search(r"\]\s*=\s*$", L):
        return False  # [x,y,z]=… je řešení soustavy, vektor
    if re.search(r"(?<![_\]\\\w{}^])[A-Z]\((?:t|s|\d+|t_0)\)\s*=\s*$", L):
        return True  # X(t)=[…] obecný bod přímky
    # A=[…], X=[…], P_0=[…], P'=[…]; ne ]_B=[…], ne f(…)=
    if re.search(r"(?<![_\]\\\w{}^])[A-Z](?:_\{?[\w,]+\}?)?'?\s*(?:=|\\equiv)\s*$", L):
        return True
    if re.search(r"(?<![_\]\\\w{}^])[A-Z](?:_\{?[\w,]+\}?)?'?\s*$", L) and re.match(r"\s*=", after) is None and re.search(r"[A-Z]\s*$", L) and False:
        return True
    if not (L.strip() == '' or re.search(r"[A-Z](?:\(t\))?\s*=\s*$", L)):
        return False
    if re.match(r"\s*\+\s*(?:[ts]|\\lambda)\b", after.replace(MASK, '')) or re.match(r"\s*\+\s*[ts]\s*(?:\\cdot)?\s*[\[(]", after.replace(MASK, '')):
        return True
    if L.strip() == '' and POINT_WORDS.search(text_before):
        return True
    return False


def conv_math(m, text_before='', ctx='', js=False):
    """m = obsah math segmentu (bez $). Převádí '[…, …]' na '(…, …)' kromě bodů."""
    out = []
    i = 0
    s = m
    res = ''
    pos = 0
    last_point = None
    while True:
        k = s.find('[', pos)
        if k < 0:
            res += s[pos:]
            break
        j = _match(s, k)
        if j < 0:
            res += s[pos:]
            break
        inner = s[k + 1:j]
        pre = s[:k]
        sized = re.search(r'\\(left|big|Big|bigg|Bigg)\s*$', pre)
        rowsep = r'\\\\\\\\' if js else r'\\\\'
        ok = (_toplevel_comma(inner)
              and not re.search(r'\\begin|&|' + rowsep, inner)
              and (not sized or re.search(r'\\(right|big|Big|bigg|Bigg)\s*$', inner)))
        if ok:
            inner2 = conv_math(inner, '', ctx, js)
            prevp = last_point is not None and re.fullmatch(r"\s*,\s*(?:\\[ ,;]\s*)*|\s*\\text\{\s*a\s*\}\s*|\s*=\s*", s[last_point:k]) is not None
            if prevp or _is_point(pre, text_before, s[j + 1:], inner):
                last_point = j + 1
                LOG.append(('P', ctx, s[max(0, k - 25):j + 1], text_before[-50:] + ' ‖ ' + s[:k][-60:] + ' ‖ ' + s[j+1:j+30]))
                res += s[pos:k] + '[' + inner2 + ']'
            else:
                LOG.append(('V', ctx, s[max(0, k - 25):j + 1], text_before[-40:] + ' ‖ ' + s[:k][-40:]))
                res += s[pos:k] + '(' + inner2 + ')'
            pos = j + 1
        else:
            # vnořené zpracuj zvlášť
            res += s[pos:k + 1] + conv_math(inner, '', ctx, js) + ']'
            pos = j + 1
    return res


MATH = re.compile(r'\$\$([\s\S]+?)\$\$|\$([^$]+?)\$')


def conv_text(t, ctx='', js=False):
    def rep(m):
        before = t[max(0, m.start() - 60):m.start()]
        before = re.sub(r'<[^>]*>', ' ', before)
        if m.group(1) is not None:
            return '$$' + conv_math(m.group(1), before, ctx, js) + '$$'
        return '$' + conv_math(m.group(2), before, ctx, js) + '$'
    return MATH.sub(rep, t)


# ---------- JS ----------
def _mask_template(body):
    """nahradí ${…} maskou, vrátí (maskovaný text, seznam vložených)"""
    out, subs = '', []
    i = 0
    while i < len(body):
        if body.startswith('${', i):
            d = 0
            j = i + 1
            while j < len(body):
                if body[j] == '{':
                    d += 1
                elif body[j] == '}':
                    d -= 1
                    if d == 0:
                        break
                elif body[j] == '`':  # vnořená šablona: přeskoč
                    q = body.index('`', j + 1)
                    j = q
                j += 1
            subs.append(body[i:j + 1])
            out += MASK + str(len(subs) - 1) + MASK
            i = j + 1
        else:
            out += body[i]
            i += 1
    return out, subs


def _unmask(t, subs):
    return re.sub(MASK + r'(\d+)' + MASK, lambda m: subs[int(m.group(1))], t)


def conv_js(code, ctx=''):
    out = []
    i = 0
    n = len(code)
    prev_sig = ''
    while i < n:
        c = code[i]
        if code.startswith('//', i):
            j = code.find('\n', i)
            j = n if j < 0 else j
            out.append(code[i:j]); i = j; continue
        if code.startswith('/*', i):
            j = code.find('*/', i) + 2
            out.append(code[i:j]); i = j; continue
        if c in '\'"`':
            j = i + 1
            while j < n:
                if code[j] == '\\':
                    j += 2; continue
                if code[j] == c:
                    break
                if c == '`' and code.startswith('${', j):
                    d = 0
                    while j < n:
                        if code[j] == '{': d += 1
                        elif code[j] == '}':
                            d -= 1
                            if d == 0: break
                        elif code[j] == '`':
                            j = code.index('`', j + 1)
                        j += 1
                j += 1
            body = code[i + 1:j]
            if '$' in body.replace('${', ''):
                if c == '`':
                    mb, subs = _mask_template(body)
                    # math v JS řetězci: \\ je jedno zpětné lomítko TeXu, na detekci to nevadí
                    body = _unmask(conv_text(mb, ctx, True), subs)
                else:
                    body = conv_text(body, ctx, True)
            out.append(c + body + c)
            i = j + 1
            prev_sig = c
            continue
        if c == '/' and prev_sig and prev_sig in '(,=:[!&|?{};+-*%<>~^':
            # regex literál
            j = i + 1
            inc = False
            while j < n:
                if code[j] == '\\':
                    j += 2; continue
                if code[j] == '[': inc = True
                elif code[j] == ']': inc = False
                elif code[j] == '/' and not inc: break
                elif code[j] == '\n': break
                j += 1
            out.append(code[i:j + 1]); i = j + 1; prev_sig = ')'; continue
        if not c.isspace():
            prev_sig = c
        out.append(c)
        i += 1
    return ''.join(out)


def conv_html_file(s, ctx=''):
    parts = re.split(r'(<script\b[^>]*>[\s\S]*?</script>|<style\b[^>]*>[\s\S]*?</style>)', s)
    res = []
    for p in parts:
        if p.startswith('<script'):
            m = re.match(r'(<script\b[^>]*>)([\s\S]*?)(</script>)$', p)
            res.append(m.group(1) + conv_js(m.group(2), ctx) + m.group(3))
        elif p.startswith('<style'):
            res.append(p)
        else:
            res.append(conv_text(p, ctx))
    return ''.join(res)
