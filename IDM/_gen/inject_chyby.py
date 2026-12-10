"""Doplní do kapitol IDM cvičení „Najdi chybu“ (konec Procvičování) a box „Na papíře za plné body“ (konec Častých chyb).
Idempotentní (bloky mezi značkami <!--chyby:*-->). Spouštět: python3 IDM/_gen/inject_chyby.py"""
import os, re
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'kapitoly')

PAPIR = {
 1: [r"Negace krok po kroku: každý kvantifikátor otočený ($\forall\leftrightarrow\exists$), obor $\in M$ ponechaný, uvnitř de Morgan.",
     r"Negace implikace jako konjunkce $A\wedge\neg B$, ne jako implikace.",
     r"U pravdivostní hodnoty vyhodnocený každý atom zvlášť a pak složení."],
 2: [r"U každé množiny jasně, co jsou její prvky (číslo, množina, dvojice).",
     r"Mezivýsledky zevnitř závorek ven, ne jen konečná množina.",
     r"U potenční množiny výpis včetně $\emptyset$ a celé množiny a kontrola počtu $2^n$."],
 3: [r"Přeložené podmínky (např. $X\setminus Y=X\iff X\cap Y=\emptyset$) a tabulka „prvek / jen $X$ / jen $Y$ / obě“.",
     r"Výpis <b>všech</b> dvojic $X,Y$ a jejich počet.",
     r"Důkaz rovnosti: „nechť $x$ je libovolný“, řetěz ekvivalencí s pojmenovanými pravidly. Vyvrácení: konkrétní malé množiny."],
 4: [r"$V(n)$, základ s dosazením do obou stran.",
     r"IP „nechť $V(n)$ platí pro nějaké $n$“ a v kroku vyznačené místo, kde se IP použije.",
     r"Správný počet přidaných členů a závěr „podle principu matematické indukce“."],
 5: [r"Výčet relací a u skládání konvence ($R\circ S$: nejdřív $S$).",
     r"Postup skládání (tabulka následníků nebo šipky), ne jen výsledek.",
     r"U konstrukce relací ověření obou stran požadovaného vztahu."],
 6: [r"Všech pět vlastností a) až e) s odpovědí.",
     r"„Ano“: obecné zdůvodnění pro všechna $m,n$. „Ne“: konkrétní protipříklad z dané množiny.",
     r"Tranzitivitu dokazuj obecně (dva předpoklady, jeden závěr), ne na příkladech."],
 7: [r"Ekvivalence: reflexivita, symetrie, tranzitivita, nebo tvar $f(a)=f(b)$.",
     r"Rozklad (faktorová množina) se všemi třídami.",
     r"Zobrazení: každý prvek má právě jeden obraz; u $f^{-1}(B)$ všechny vzory."],
 8: [r"Výčet nebo pokrytí a Hasseův diagram s menšími prvky dole.",
     r"Suprema a infima nesrovnatelných dvojic počítané <b>v dané množině</b>.",
     r"Distributivita: konkrétní $N_5$ nebo $M_5$ s výpočtem; komplementárnost: prvek bez komplementu."],
 9: [r"Tabulka operace a uzavřenost.",
     r"Podgrupoidy systematicky, u odmítnutých konkrétní výsledek mimo množinu.",
     r"Asociativita obecným výpočtem, nebo jedna konkrétní trojice jako protipříklad; neutrální prvek z obou stran."],
 10: [r"Ekvivalence z rozkladu výčtem.",
      r"Navržená operace a ověření podmínky kongruence ($x\sim x'$, $y\sim y'\Rightarrow x\circ y\sim x'\circ y'$).",
      r"Izomorfismus: konkrétní bijekce a ověření $f(x\circ y)=f(x)\ast f(y)$, u „ne“ vlastnost, která se liší."],
 11: [r"Posloupnost stupňů: sudý součet <b>a</b> věta 1.4 krok po kroku.",
      r"Rovinnost: $m\le3n-6$ je jen nutná podmínka, k „ano“ patří nákres bez křížení.",
      r"U izomorfismu invariant (stupně, počet trojúhelníků), který se liší."],
 12: [r"Dijkstra: tabulka dočasných vzdáleností a pořadí uzavírání, cesta zpětně podle předchůdců.",
      r"Kostra: hrany v pořadí přidávání, přeskočené s důvodem (kružnice), $n-1$ hran a celková váha.",
      r"Výsledek vyznačený i do obrázku."],
}

CHYBY = {
 1: [(r"Znegujte „Jestliže prší, je mokro.“ Student: „Jestliže neprší, není mokro.“",
      r"Negace implikace není implikace: $\neg(A\Rightarrow B)\equiv A\wedge\neg B$. Správně: „Prší a není mokro.“ Studentova věta je jen obrácená obměna a s původní může platit současně."),
     (r"Znegujte $\forall x\in\mathbb R\ \exists y\in\mathbb R: y\gt x$. Student: $\forall x\in\mathbb R\ \exists y\in\mathbb R: y\le x$.",
      r"Negace musí otočit i oba kvantifikátory: $\exists x\in\mathbb R\ \forall y\in\mathbb R: y\le x$. Studentova formule je navíc pravdivá stejně jako původní, takže negací být nemůže."),
     (r"Znegujte „Alespoň dvě relace jsou symetrické.“ Student: „Nejvýše dvě relace nejsou symetrické.“",
      r"Neguje se počet, vlastnost zůstává: $\ge2\leftrightarrow\le1$. Správně: „Nejvýše jedna relace je symetrická.“")],
 2: [(r"Určete $\mathcal P(\{1,2\})$. Student: $\{\emptyset,\{1\},\{2\}\}$.",
      r"Chybí celá množina $\{1,2\}$, která je také svou podmnožinou. Správně $\{\emptyset,\{1\},\{2\},\{1,2\}\}$, kontrola $2^2=4$."),
     (r"Platí $\{1\}\subseteq\{\{1\}\}$? Student: „Ano, $\{1\}$ v té množině je.“",
      r"„Je v ní“ znamená $\in$: $\{1\}\in\{\{1\}\}$ platí. Inkluze by chtěla, aby každý prvek $\{1\}$, tedy číslo $1$, byl prvkem $\{\{1\}\}$, a to není. $\{1\}\not\subseteq\{\{1\}\}$."),
     (r"$A=\{1,2\}$, $B=\{1,3\}$, $C=\{1,4\}$. Student: $A\triangle B\triangle C=\{2,3,4\}$ („prvky jen v jedné množině“).",
      r"$A\triangle B\triangle C$ obsahuje prvky v <b>lichém</b> počtu množin, tedy i ty ve všech třech. $1$ je ve třech, patří tam. Správně $\{1,2,3,4\}$ (po krocích $A\triangle B=\{2,3\}$, $\triangle C=\{1,2,3,4\}$).")],
 3: [(r"Kolik je dvojic $X,Y$ s $X\cup Y=\{1,2\}$? Student: „Každý prvek je v $X$ nebo v $Y$, tedy $2^2=4$.“",
      r"Prvek může být i v obou. Tři přihrádky (jen $X$, jen $Y$, obě), takže $3^2=9$ dvojic. Dvě přihrádky by platily jen s podmínkou $X\cap Y=\emptyset$."),
     (r"Dokažte nebo vyvraťte $(A\setminus B)\cup B=A$. Student: „Pro $A=\{1,2\}$, $B=\{1\}$: $\{2\}\cup\{1\}=\{1,2\}=A$ ✓, tedy platí.“",
      r"Jeden příklad rovnost nedokazuje. A tady dokonce neplatí: $A=\emptyset$, $B=\{1\}$ dá vlevo $\{1\}$, vpravo $\emptyset$. Obecně $(A\setminus B)\cup B=A\cup B$, což je $A$ jen pro $B\subseteq A$.")],
 4: [(r"Krok pro $1+3+\dots+(4n+1)=(2n+1)^2$. Student: $(2n+1)^2+(4n+5)=4n^2+8n+6$, „to se nerovná $(2n+3)^2$, tvrzení neplatí“.",
      r"Řada roste po $2$ a poslední člen se zvětší o $4$, takže přibudou <b>dva</b> členy $(4n+3)+(4n+5)=8n+8$. Pak $(2n+1)^2+8n+8=4n^2+12n+9=(2n+3)^2$ ✓. Tvrzení platí."),
     (r"Student píše: „IP: předpokládejme, že $V(n)$ platí pro všechna $n\in\mathbb N$. Pak platí i $V(n+1)$.“",
      r"To je předpoklad toho, co se má dokázat (kruh). IP zní: „nechť $V(n)$ platí pro <b>nějaké</b> (pevné) $n$“, a z toho se odvodí $V(n+1)$.")],
 5: [(r"$R=\{[1,2]\}$, $S=\{[2,3]\}$. Student: $R\circ S=\{[1,3]\}$.",
      r"$R\circ S$ znamená nejdřív $S$, pak $R$. $S$ vede $2\to3$ a z $3$ relace $R$ nikam nevede, takže $R\circ S=\emptyset$. Dvojici $[1,3]$ dá $S\circ R$ (nejdřív $R$: $1\to2$, pak $S$: $2\to3$)."),
     (r"Pro stejné $R,S$ student tvrdí $(S\circ R)^{-1}=S^{-1}\circ R^{-1}$.",
      r"Při inverzi se pořadí otáčí: $(S\circ R)^{-1}=R^{-1}\circ S^{-1}$. Kontrola: $(S\circ R)^{-1}=\{[3,1]\}$; $R^{-1}\circ S^{-1}$: $3\to2\to1$, tedy $\{[3,1]\}$ ✓; studentovo $S^{-1}\circ R^{-1}$: $R^{-1}$ vede $2\to1$ a z $1$ $S^{-1}$ nikam, vyjde $\emptyset$."),
     (r"$R=\{[1,2],[2,1]\}$. Student: $R^+=R$, „nic nového nevznikne“.",
      r"$1\to2\to1$ je cesta délky $2$, takže $[1,1]\in R^+$, stejně $[2,2]$. $R^+=\{[1,1],[1,2],[2,1],[2,2]\}$. Smyčky do $R^+$ přidávají cykly.")],
 6: [(r"Student: „Relace nemůže být zároveň symetrická a antisymetrická.“",
      r"Může: každá relace obsahující jen dvojice $[a,a]$, např. $\{[1,1]\}$ nebo $\emptyset$. Symetrie i antisymetrie se týkají jen dvojic s $a\ne b$, a ty tam nejsou."),
     (r"$R=\{[1,2],[2,1]\}$ na $\{1,2\}$. Student: „Tranzitivní, protože z $[1,2]$ a $[2,1]$ nic nechybí.“",
      r"Z $[1,2]$ a $[2,1]$ plyne požadavek $[1,1]\in R$, a ten v $R$ není. Relace tranzitivní <b>není</b>. Typická past: navazující dvojice, které se vracejí zpět."),
     (r"$A=\{10,\dots,158\}$, $a\sim b\iff$ mají společného dělitele $\gt1$. Student: „Není reflexivní: $1$ a $1$ nemají společného dělitele většího než $1$.“",
      r"$1\notin A$. Protipříklad musí být z dané množiny. Pro $a\ge10$ je $a$ společný dělitel $a$ a $a$, relace je reflexivní.")],
 7: [(r"$f(x)=x^2$ na $\mathbb R$. Student: $f^{-1}(\{0,1\})=\{0,1\}$.",
      r"$f^{-1}(B)$ jsou <b>všechny</b> vzory: $x^2=1$ má řešení $\pm1$. Správně $\{-1,0,1\}$."),
     (r"Ekvivalence z rozkladu $\{\{a,b,c\},\{d\}\}$ má podle studenta $3+1=4$ dvojice.",
      r"Třída s $k$ prvky dá $k^2$ dvojic (všechny $[x,y]$ uvnitř třídy, i $[x,x]$). Správně $9+1=10$."),
     (r"Je $\{[1,2],[1,3]\}$ zobrazení? Student: „Ano, druhé složky jsou různé.“",
      r"Rozhoduje první složka: prvek $1$ má dva obrazy, $2$ a $3$. <b>Není</b> zobrazení. Různé druhé složky by naopak byly potřeba pro prostotu.")],
 8: [(r"$A=\{1,2,3,5,6,15,30\}$ s dělitelností. Student: $2\vee5=10$.",
      r"Supremum se hledá <b>v množině $A$</b>, a $10\notin A$. Horní závory $2$ a $5$ v $A$ jsou jen $30$, takže $2\vee5=30$."),
     (r"Hasseův diagram $\{1,2,4\}$ s dělitelností: student nakreslí hrany $1-2$, $2-4$ a $1-4$.",
      r"Hasseův diagram obsahuje jen pokrytí. $1\mid4$ plyne z $1\mid2\mid4$, hrana $1-4$ tam nepatří."),
     (r"$\{2,3,6\}$ s dělitelností. Student: „Nejmenší prvky jsou $2$ a $3$.“",
      r"$2$ a $3$ jsou <b>minimální</b> (nic pod nimi). Nejmenší prvek musí být pod všemi, ale $2\nmid3$. Nejmenší prvek tu neexistuje.")],
 9: [(r"Na $\{a,b\}$ je $x\circ y=x$. Student: „$a$ je neutrální, protože $a\circ a=a$ a $b\circ a=b$.“",
      r"Neutrální prvek musí fungovat z obou stran. $a\circ b=a\ne b$, takže zleva $a$ neutrální není. Stejně $b$. Grupoid neutrální prvek nemá (každý prvek je jen pravý neutrální)."),
     (r"Student: „Ověřil jsem $(a\circ a)\circ a=a\circ(a\circ a)$ a $(b\circ b)\circ b=b\circ(b\circ b)$, operace je asociativní.“",
      r"Asociativita je tvrzení pro <b>všechny</b> trojice (na 4 prvcích $64$). Buď obecný důkaz (vzorec), nebo ověření všech. K vyvrácení naopak stačí jedna trojice.")],
 10: [(r"Rozklad $\{\{1,2\},\{3\}\}$ na $\{1,2,3\}$. Student: „$x\circ y=\min(x+y,3)$, $R$ je kongruence.“",
       r"Chybí ověření, a neplatí: $1\sim2$, ale $1\circ1=2$ a $2\circ1=3$, přičemž $2\not\sim3$. Funguje třeba $x\circ y=\max(x,y)$ (třídy jsou úseky)."),
      (r"$(\mathbb Z_2,\oplus)$ a $(\{0,1\},\cdot)$. Student: „Izomorfní, oba mají 2 prvky a jsou komutativní.“",
       r"Stejný počet prvků a komutativita nestačí. $(\mathbb Z_2,\oplus)$ je grupa, v $(\{0,1\},\cdot)$ nemá $0$ inverzi, takže grupa to není. Izomorfní <b>nejsou</b>.")],
 11: [(r"Existuje graf se stupni $3,3,3,1$? Student: „Součet $10$ je sudý, tedy ano.“",
       r"Sudý součet je jen nutná podmínka. Na 4 vrcholech je vrchol stupně $3$ spojený se všemi, takže tři takové vrcholy dají čtvrtému stupeň $3$, ne $1$. Věta 1.4: $(3,3,3,1)\to(2,2,0)\to(1,-1)$. <b>Neexistuje.</b>"),
      (r"Je $K_{3,3}$ rovinný? Student: „$m=9\le3\cdot6-6=12$, tedy ano.“",
       r"$m\le3n-6$ je jen nutná podmínka, rovinnost nedokazuje. $K_{3,3}$ nemá trojúhelníky, pro takové rovinné grafy platí $m\le2n-4=8\lt9$. $K_{3,3}$ rovinný <b>není</b>.")],
 12: [(r"Graf $AB=1$, $BC=5$, $AC=2$. Jarník z $A$, student: $AB$ (1), pak z $B$: $BC$ (5), váha $6$.",
       r"Jarník bere nejlevnější hranu ze <b>celého</b> dosavadního stromu $\{A,B\}$, ne jen z posledního vrcholu. Druhá hrana je $AC$ (2), váha $3$."),
      (r"$AB=4$, $AC=1$, $CB=2$, Dijkstra z $A$ do $B$. Student po uzavření $A$: „$d(B)=4$, hotovo.“",
       r"$d(B)=4$ je jen dočasná hodnota. Dál se uzavře $C$ ($1$) a $B$ se zlepší na $1+2=3$. Končí se, až je $B$ uzavřený. Výsledek $3$, cesta $A\,C\,B$.")],
}


def block(s0, s1, content):
    return s0 + content + s1


for fn in sorted(os.listdir(ROOT)):
    ch = int(fn[4:6])
    path = os.path.join(ROOT, fn)
    s = open(path, encoding='utf-8').read()
    probs = ''.join(
        f'\n  <div class="prob"><div class="q"><span class="lvl l2">Najdi chybu</span>{q} Kde je chyba a jak je to správně?</div>'
        f'\n    <details class="reveal"><summary>Chyba a správné řešení</summary><div>{a}</div></details></div>' for q, a in CHYBY[ch])
    cb = ('\n  <h3 id="najdi-chybu">Najdi chybu</h3>\n  <p class="muted" style="font-size:15px">Tyhle chyby se na zkouškách IDM opakují. '
          'Nejdřív sám najdi, kde řešení selhalo, teprve pak rozbal. Hledání cizí chyby trénuje přesně tu kontrolu, kterou potřebuješ na konci písemky. '
          'Další najdeš v <a href="../IDM_dukazy.html#chyby">Dílně důkazů</a>.</p>' + probs + '\n')
    s0, s1 = '<!--chyby:najdi-->', '<!--/chyby:najdi-->'
    if s0 in s:
        s = re.sub(re.escape(s0) + r'[\s\S]*?' + re.escape(s1), lambda m: s0 + cb + s1, s)
    else:
        sec = re.search(r'<section id="procvic"[\s\S]*?</section>', s)
        i = sec.end() - len('</section>')
        s = s[:i] + s0 + cb + s1 + '\n' + s[i:]
    pb = ('\n  <div class="box postup"><div class="lbl">Na papíře za plné body</div>'
          '<p style="margin:.2em 0">Zkoušející boduje postup, ne jen výsledek. U příkladů z této kapitoly musí být vidět:</p><ul>'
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
