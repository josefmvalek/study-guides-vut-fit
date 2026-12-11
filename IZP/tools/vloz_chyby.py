#!/usr/bin/env python3
"""Doplní do kapitol IZP box „Na papíře za plné body“ (konec Častých chyb) a cvičení „Najdi chybu“
(konec sekce Doplň kód). Idempotentní (bloky mezi značkami <!--chyby:*-->).
Spouštět z kořene repozitáře:  python3 IZP/tools/vloz_chyby.py"""
import os, re
ROOT = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'kapitoly')

PAPIR = {
 1: ["Celý výraz v jednom <code>return</code>, bez <code>?:</code> a <code>if</code>, když to zadání zakazuje.",
     "Vedle výrazu tabulka krajních hodnot (pondělí, neděle, 1900, 2000). Ukazuje, že jsi ověřil kraje.",
     "Závorky kolem každé části s <code>||</code>, i když by je přednost nevyžadovala."],
 2: ["Hlavička funkce: návratový typ, <code>const char *</code> u řetězců, které se nemění, žádný parametr navíc.",
     "Průchod řetězcem do <code>'\\0'</code>, znakové konstanty v apostrofech.",
     "U převodu na číslo <code>- '0'</code> a u výstupního parametru zápis přes <code>*</code>."],
 3: ["Směr cyklu (od konce při posunu doprava) a meze ověřené na konkrétním poli.",
     "Krátké trasování: pole před a po, s vyznačenými přesuny.",
     "Okrajové případy: idx = 0, idx = len, prázdný úsek. U <code>unsigned</code> nic jako <code>i &gt;= 0</code>."],
 4: ["U každého přiřazení jasně, jestli měníš ukazatel (<code>p = …</code>) nebo hodnotu (<code>*p = …</code>).",
     "Při trasování tabulka proměnných po každém řádku, ne jen konečné hodnoty.",
     "U matice v 1D poli vzorec <code>row * n + col</code> a jedna dosazená kontrola."],
 5: ["Náčrt matice 3×3 s vyšrafovanou oblastí a podmínkou (<code>row + col &lt; n - 1</code> apod.).",
     "Meze obou cyklů odvozené z podmínky, ne odhadnuté.",
     "Kontrola: který prvek se vypíše první a který poslední."],
 6: ["Ukončovací podmínka jako první věc ve funkci.",
     "Rekurzivní volání se zmenšeným parametrem (<code>n - 1</code>, <code>n / 10</code>).",
     "Pořadí výpisu vůči volání (před = cestou dolů, po = cestou nahoru) a krátké trasování pro n = 2."],
 7: ["<code>NULL</code> pro prázdný seznam ošetřený dřív, než se sáhne na <code>head-&gt;data</code>.",
     "Průchod <code>for (titem *it = list-&gt;head; it != NULL; it = it-&gt;next)</code> až do konce.",
     "Správně <code>-&gt;</code> vs <code>.</code> podle typů a <code>&gt;</code> vs <code>&gt;=</code> podle „první/poslední při shodě“. Řetězce přes <code>strcmp</code>."],
 8: ["U opravy chyby: řádek, vstup, pro který selže, a opravený řádek.",
     "Binární vyhledávání: meze a podmínka cyklu ze stejné varianty (uzavřený ⟨lo, hi⟩ nebo polootevřený [lo, hi)).",
     "U řazení stav pole po prvním průchodu, když je o to žádáno."],
 9: ["Test = příprava, provedení, ověření (porovnání s očekávanou hodnotou), případně úklid.",
     "Očekávanou hodnotu odvozenou ze specifikace a zdůvodnění, proč zrovna tenhle vstup.",
     "U postupu ladění jen nutné kroky ve správném pořadí: reprodukce → lokalizace → oprava → znovu testy."],
 10: ["U numerického výpočtu ukončovací podmínka s tolerancí (relativní změna, velikost členu).",
      "Člen řady počítaný z předchozího, ne přes faktoriál a <code>pow</code>.",
      "U definice algoritmu všech pět vlastností (konečnost, determinovanost, …) s jednou větou ke každé."],
}

# (popis, chybný kód, vysvětlení chyby, opravený kód)
CHYBY = {
 1: [("Funkce má pro dny 1 (pondělí) až 7 (neděle) vrátit včerejšek.",
      "int getYesterday(int today)\n{\n    return (today - 1) % 7;\n}",
      "Pro úterý až neděli vrací správně, ale pro pondělí vrátí 0 místo 7 (neděle). Výsledek modula je v rozsahu 0–6, chybí převod zpět do 1–7. Kdo testuje jen „prostřední“ dny, chybu nenajde.",
      "int getYesterday(int today)\n{\n    return (today + 5) % 7 + 1;\n}"),
     ("Funkce má vrátit true, když je číslo dělitelné 3 nebo 5, ale ne 15.",
      "bool f(unsigned n)\n{\n    return n % 3 == 0 || n % 5 == 0 && n % 15 != 0;\n}",
      "<code>&amp;&amp;</code> se váže silněji než <code>||</code>, výraz je <code>n % 3 == 0 || (n % 5 == 0 &amp;&amp; n % 15 != 0)</code>. Pro n = 15 vrátí true.",
      "bool f(unsigned n)\n{\n    return (n % 3 == 0 || n % 5 == 0) && n % 15 != 0;\n}"),
     ("Výpočet průměru dvou známek.",
      "int a = 1, b = 2;\ndouble prumer = (a + b) / 2;",
      "<code>(a + b) / 2</code> jsou dva inty, dělení je celočíselné a výsledek 1 se teprve potom převede na 1.0.",
      "double prumer = (a + b) / 2.0;   /* nebo (double)(a + b) / 2 */")],
 2: [("Funkce má vrátit true, když řetězec obsahuje jen číslice.",
      "bool allDigits(const char *s)\n{\n    for (int i = 0; s[i] != '\\0'; i++)\n        if (isdigit(s[i]))\n            return true;\n    return false;\n}",
      "Vrací true hned u první číslice, takže \"1abc\" projde. „Všechny“ se ověřuje hledáním protipříkladu: první nečíslice → false, po celém cyklu true. (Jestli má prázdný řetězec vrátit true, rozhoduje zadání.)",
      "bool allDigits(const char *s)\n{\n    for (int i = 0; s[i] != '\\0'; i++)\n        if (!isdigit(s[i]))\n            return false;\n    return true;\n}"),
     ("Porovnání hesla zadaného uživatelem.",
      "char heslo[32];\nscanf(\"%31s\", heslo);\nif (heslo == \"tajne\")\n    printf(\"OK\\n\");",
      "<code>==</code> porovná adresu pole s adresou řetězcové konstanty, to nikdy neplatí. Řetězce porovnává <code>strcmp</code>.",
      "if (strcmp(heslo, \"tajne\") == 0)\n    printf(\"OK\\n\");"),
     ("Kopie řetězce do pole.",
      "char kopie[5];\nstrcpy(kopie, \"ahoj!\");",
      "\"ahoj!\" má 5 znaků a k nim ukončovací <code>'\\0'</code>, potřebuje tedy 6 bajtů. Zápis přeteče za konec pole.",
      "char kopie[6];\nstrcpy(kopie, \"ahoj!\");")],
 3: [("Vložení prvku na index idx (kapacita len + 1).",
      "for (int i = idx; i < len; i++)\n    arr[i + 1] = arr[i];\narr[idx] = item;",
      "Posun doprava jde zepředu, takže <code>arr[idx]</code> se rozkopíruje do celého zbytku pole: {1, 2, 3}, idx 0 → {X, 1, 1, 1}.",
      "for (int i = len - 1; i >= idx; i--)\n    arr[i + 1] = arr[i];\narr[idx] = item;"),
     ("Součet prvků pole.",
      "int sum = 0;\nfor (int i = 0; i <= len; i++)\n    sum += arr[i];",
      "<code>i &lt;= len</code> přečte i <code>arr[len]</code>, který do pole nepatří (valgrind: Invalid read). Výsledek obsahuje náhodnou hodnotu.",
      "for (int i = 0; i < len; i++)\n    sum += arr[i];"),
     ("Funkce dostane pole a má vrátit počet jeho prvků.",
      "int count(int arr[])\n{\n    return sizeof(arr) / sizeof(arr[0]);\n}",
      "Pole se do funkce předá jako ukazatel, <code>sizeof(arr)</code> je velikost ukazatele (8), výsledek je vždy 2. Délku pole musí funkce dostat jako parametr.",
      "/* délku pole předává volající */\nint count(int arr[], int len) { return len; }")],
 4: [("Funkce má zvětšit hodnotu proměnné volajícího o 1.",
      "void inc(int *p)\n{\n    *p++;\n}",
      "<code>*p++</code> je <code>*(p++)</code>: posune ukazatel a hodnotu jen přečte. Proměnná volajícího se nezmění.",
      "void inc(int *p)\n{\n    (*p)++;\n}"),
     ("Načtení čísla do proměnné.",
      "int n;\nscanf(\"%d\", n);",
      "<code>scanf</code> potřebuje adresu, kam má číslo zapsat. Předaná hodnota <code>n</code> (neinicializovaná) se použije jako adresa a program zapíše bůhvíkam.",
      "int n;\nscanf(\"%d\", &n);"),
     ("Ukazatel na prvek matice n × n uložené po řádcích v 1D poli.",
      "int *at(int *m, int n, int row, int col)\n{\n    return m + col * n + row;\n}",
      "Prohozené role: po řádcích je prvek [row][col] na indexu <code>row * n + col</code>. Tenhle vzorec vrací prvek [col][row], u nesymetrické matice jiný.",
      "return m + row * n + col;")],
 5: [("Výpis vedlejší diagonály shora dolů.",
      "for (int i = 0; i < n; i++)\n    printf(\"%d \", a[i][n - i]);",
      "Pro i = 0 je sloupec n, ten neexistuje. Na vedlejší diagonále platí <code>row + col == n - 1</code>.",
      "for (int i = 0; i < n; i++)\n    printf(\"%d \", a[i][n - 1 - i]);"),
     ("Transpozice čtvercové matice na místě.",
      "for (int r = 0; r < n; r++)\n    for (int c = 0; c < n; c++)\n        swap(&a[r][c], &a[c][r]);",
      "Každá dvojice se prohodí dvakrát (jednou pro [r][c], podruhé pro [c][r]) a matice zůstane stejná. Stačí prvky nad diagonálou.",
      "for (int r = 0; r < n; r++)\n    for (int c = r + 1; c < n; c++)\n        swap(&a[r][c], &a[c][r]);"),
     ("Struktura bodu a funkce, která ho posune.",
      "typedef struct { int x, y; } Bod;\n\nvoid posun(Bod b, int dx)\n{\n    b.x += dx;\n}",
      "Struktura se předává hodnotou, funkce mění kopii. Volající nic nepozná. Předej ukazatel a pracuj přes <code>-&gt;</code>.",
      "void posun(Bod *b, int dx)\n{\n    b->x += dx;\n}")],
 6: [("Rekurzivní součet číslic.",
      "int cif(int n)\n{\n    return n % 10 + cif(n / 10);\n}",
      "Chybí ukončovací podmínka. Po dosažení 0 se volá <code>cif(0)</code> pořád dokola, až přeteče zásobník.",
      "int cif(int n)\n{\n    if (n == 0)\n        return 0;\n    return n % 10 + cif(n / 10);\n}"),
     ("Výpis 1 2 … n rekurzí.",
      "void vypis(int n)\n{\n    if (n == 0)\n        return;\n    printf(\"%d \", n);\n    vypis(n - 1);\n}",
      "printf je před rekurzivním voláním, takže se vypisuje cestou dolů: n … 1. Pro vzestupné pořadí patří výpis až za volání.",
      "void vypis(int n)\n{\n    if (n == 0)\n        return;\n    vypis(n - 1);\n    printf(\"%d \", n);\n}"),
     ("Maximum z prvních n prvků pole rekurzí.",
      "int maxr(int a[], int n)\n{\n    if (n == 1)\n        return a[0];\n    if (a[n - 1] > maxr(a, n - 1))\n        return a[n - 1];\n    return maxr(a, n - 1);\n}",
      "Výsledek správný, ale <code>maxr(a, n - 1)</code> se volá dvakrát a každé z nich zase dvakrát: počet volání roste jako 2ⁿ. Pro n = 40 program prakticky neskončí. Výsledek rekurze si ulož.",
      "int maxr(int a[], int n)\n{\n    if (n == 1)\n        return a[0];\n    int m = maxr(a, n - 1);\n    return a[n - 1] > m ? a[n - 1] : m;\n}")],
 7: [("Hledání položky s nejvyšším pay. Zadání: při shodě vrať tu, která je <b>nejdál</b> v pořadí; prázdný seznam → NULL.",
      "titem *findMax(tlist *list)\n{\n    titem *max = list->head;\n    for (titem *it = list->head; it != NULL; it = it->next)\n        if (it->data->pay > max->data->pay)\n            max = it;\n    return max;\n}",
      "Ostrá nerovnost <code>&gt;</code> ponechá při shodě <b>první</b> položku. Pro pay {5, 9, 9} vrátí druhou místo třetí. Podle zadání musí být <code>&gt;=</code>. Prázdný seznam je v pořádku: max je NULL a cyklus neproběhne.",
      "if (it->data->pay >= max->data->pay)\n    max = it;"),
     ("Vložení nové položky na začátek seznamu.",
      "titem *it = malloc(sizeof(titem));\nit->data = data;\nlist->head = it;\nit->next = list->head;",
      "Dvě chyby. (1) Chybí kontrola <code>it == NULL</code> po malloc. (2) Špatné pořadí: po <code>list-&gt;head = it</code> ukazuje <code>it-&gt;next</code> sám na sebe a zbytek seznamu je ztracený (únik paměti, cyklus).",
      "titem *it = malloc(sizeof(titem));\nif (it == NULL)\n    return false;\nit->data = data;\nit->next = list->head;\nlist->head = it;"),
     ("Uvolnění celého seznamu.",
      "for (titem *it = list->head; it != NULL; it = it->next)\n    free(it);\nlist->head = NULL;",
      "Krok cyklu <code>it = it-&gt;next</code> se provede až po <code>free(it)</code>, čte se z uvolněné paměti (use after free). Následníka si ulož předem.",
      "titem *it = list->head;\nwhile (it != NULL) {\n    titem *next = it->next;\n    free(it);\n    it = next;\n}\nlist->head = NULL;")],
 8: [("Binární vyhledávání.",
      "int lo = 0, hi = n;\nwhile (lo <= hi) {\n    int mid = (lo + hi) / 2;\n    if (a[mid] == x) return mid;\n    if (a[mid] < x) lo = mid + 1;\n    else hi = mid - 1;\n}\nreturn -1;",
      "Smíchané varianty: <code>hi = n</code> patří k polootevřenému intervalu, ale podmínka <code>lo &lt;= hi</code> k uzavřenému. Pro x větší než všechny prvky dojde k <code>mid = n</code> a čte se <code>a[n]</code>.",
      "int lo = 0, hi = n - 1;\nwhile (lo <= hi) { … }"),
     ("Řazení výběrem.",
      "for (int i = 0; i < n - 1; i++) {\n    int min = i;\n    for (int j = i + 1; j < n; j++) {\n        if (a[j] < a[min])\n            min = j;\n        swap(&a[i], &a[min]);\n    }\n}",
      "swap je uvnitř vnitřního cyklu, takže se prohazuje při každém j, ne jednou po nalezení minima. Navíc po prohození už <code>min</code> neukazuje na minimum. Pro {3, 1, 2} vyjde {2, 1, 3}. Prohoď až po dokončení hledání.",
      "for (int j = i + 1; j < n; j++) {\n    if (a[j] < a[min])\n        min = j;\n}\nswap(&a[i], &a[min]);"),
     ("Lineární vyhledávání s návratem indexu.",
      "int find(int a[], int n, int x)\n{\n    int i;\n    for (i = 0; i < n; i++)\n        if (a[i] == x)\n            break;\n    return i;\n}",
      "Když prvek v poli není, cyklus skončí s <code>i == n</code> a funkce vrátí n, ne −1. Volající pak použije neplatný index.",
      "    for (i = 0; i < n; i++)\n        if (a[i] == x)\n            return i;\n    return -1;")],
 9: [("Jednotkový test funkce abs_val.",
      "int main(void)\n{\n    printf(\"%d\\n\", abs_val(-5));\n    return 0;\n}",
      "Test nic neověřuje: vypíše výsledek, ale neporovná ho s očekávanou hodnotou. A testuje jen jednu třídu vstupů. Chybí kladné číslo a nula.",
      "printf(\"%d\\n\", abs_val(-5) == 5);\nprintf(\"%d\\n\", abs_val(7) == 7);\nprintf(\"%d\\n\", abs_val(0) == 0);"),
     ("Postup ladění, který student napsal k úloze „program pro některé vstupy padá“.",
      "1. přepsat funkci celou znovu\n2. spustit program\n3. pokud nepadá, hotovo",
      "Chybí reprodukce (konkrétní vstup, pro který program padá), lokalizace (debugger, valgrind, výpisy) a ověření opravy celou sadou testů. Přepsání „naslepo“ chybu neodhalí ani nezaručí opravu.",
      "1. najít vstup, který pád vyvolá (reprodukce)\n2. spustit pod valgrindem / v debuggeru, najít řádek\n3. opravit příčinu\n4. spustit všechny testy znovu"),
     ("Test s assert.",
      "int a[] = {3, 1, 2};\nassert(sort(a, 3));\nassert(a[0] < a[1] < a[2]);",
      "(1) <code>sort</code> je void, nemá návratovou hodnotu, kterou by šlo ověřovat. (2) <code>a[0] &lt; a[1] &lt; a[2]</code> se vyhodnotí jako <code>(a[0] &lt; a[1]) &lt; a[2]</code>, tedy 0 nebo 1 &lt; a[2], skoro vždy pravda.",
      "int a[] = {3, 1, 2};\nsort(a, 3);\nassert(a[0] == 1 && a[1] == 2 && a[2] == 3);")],
 10: [("Výpočet řady s přesností eps.",
       "double s = 0, term = 1;\nint k = 0;\nwhile (term != 0) {\n    s += term;\n    k++;\n    term = term / k;\n}",
       "Podmínka <code>term != 0</code> spoléhá na podtečení do nuly, cyklus jede zbytečně dlouho (stovky iterací) a eps se vůbec nepoužije. Ukonči, když je člen menší než požadovaná přesnost.",
       "while (fabs(term) > eps) { … }"),
      ("Test, zda je výsledek výpočtu roven 0,3.",
       "double x = 0.1 + 0.2;\nif (x == 0.3)\n    printf(\"rovno\\n\");",
       "0,1 a 0,2 nemají přesný dvojkový zápis, <code>x</code> je 0,30000000000000004. Porovnání <code>==</code> neplatí. Porovnávej s tolerancí.",
       "if (fabs(x - 0.3) < 1e-9)\n    printf(\"rovno\\n\");"),
      ("Faktoriál pro výpočet členu řady xⁿ / n!.",
       "int fact = 1;\nfor (int i = 1; i <= n; i++)\n    fact *= i;\ndouble term = pow(x, n) / fact;",
       "13! se do <code>int</code> nevejde a přeteče, pro n ≥ 13 je člen nesmyslný. Člen se počítá z předchozího (<code>term *= x / i</code>), pak žádné velké číslo nevzniká.",
       "double term = 1;\nfor (int i = 1; i <= n; i++)\n    term *= x / i;")],
}

def esc_script(code):
    return code.replace('</', '<\\/')

for fn in sorted(os.listdir(ROOT)):
    if not fn.endswith('.html'):
        continue
    ch = int(fn[4:6])
    path = os.path.join(ROOT, fn)
    s = open(path, encoding='utf-8').read()
    items = ''
    for i, (q, bad, why, good) in enumerate(CHYBY[ch], 1):
        items += (f'\n  <div class="prob"><div class="q"><span class="lvl l2">Najdi chybu {i}</span>{q} Kde je chyba a jak ji opravíš?'
                  f'<script type="text/x-c" data-cls="bad">{esc_script(bad)}</script></div>'
                  f'\n    <details class="reveal"><summary>Chyba a oprava</summary><div>{why}'
                  f'<script type="text/x-c">{esc_script(good)}</script></div></details></div>')
    cb = ('\n  <h3 id="najdi-chybu">Najdi chybu</h3>\n  <p class="muted" style="font-size:15px">Úlohy typu „oprav chybu v kódu“ jsou ve zkoušce IZP pravidelně (binary_search, rodné číslo, remove_duplicates). '
          'Nejdřív sám najdi, kde kód selže, a vymysli konkrétní vstup, který to ukáže. Teprve pak rozbal.</p>' + items + '\n')
    s0, s1 = '<!--chyby:najdi-->', '<!--/chyby:najdi-->'
    if s0 in s:
        s = re.sub(re.escape(s0) + r'[\s\S]*?' + re.escape(s1), lambda m: s0 + cb + s1, s)
    else:
        sec = re.search(r'<section id="procvic"[\s\S]*?</section>', s)
        i = sec.end() - len('</section>')
        s = s[:i] + s0 + cb + s1 + '\n' + s[i:]
    pb = ('\n  <div class="box postup"><div class="lbl">Na papíře za plné body</div>'
          '<p style="margin:.2em 0">Zkoušku opravuje člověk a boduje i postup. U úloh z této kapitoly ať je v odpovědi vidět:</p><ul>'
          + ''.join(f'<li>{x}</li>' for x in PAPIR[ch]) + '</ul></div>\n')
    s0, s1 = '<!--chyby:papir-->', '<!--/chyby:papir-->'
    if s0 in s:
        s = re.sub(re.escape(s0) + r'[\s\S]*?' + re.escape(s1), lambda m: s0 + pb + s1, s)
    else:
        sec = re.search(r'<section id="pasti"[\s\S]*?</section>', s)
        i = sec.end() - len('</section>')
        s = s[:i] + s0 + pb + s1 + '\n' + s[i:]
    open(path, 'w', encoding='utf-8').write(s)
    print(fn, len(CHYBY[ch]))
