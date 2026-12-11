"""Postupy krok za krokem k úlohám skutečných zkoušek IEL (archiv).
Klíč = zdroj úlohy z EX v IEL_trenazer_zkousky.html bez závorky (např. "zk. 2025 #3").
Každá položka: hint (nápověda), steps (kroky), pozor (typická chyba), typ (filtr).
"""

TYPY = {
    'hradlo': 'Logická hradla (diody, tranzistory, CMOS)',
    'mereni': 'Měřicí přístroj, dělič',
    'ac': 'Střídavý obvod v komplexní rovině',
    'prechod': 'Přechodový děj RC',
    'graf': 'Pracovní bod graficky (dioda, tranzistor)',
    'oz': 'Operační zesilovač, D/A převodník',
    'sinus': 'Dioda se sinusovým vstupem',
}

S = {}

S['zk. 1/2023 #1'] = dict(typ='hradlo',
  hint=r"Rozhodni u každého tranzistoru zvlášť: báze na 0 V = zavřený, báze na 5 V přes $R$ = sepnutý. Tranzistory jsou paralelně na společném $R_C$.",
  steps=[
    r"<b>Rozbor zapojení.</b> Dva NPN tranzistory mají kolektory spojené ve výstupu C a společný $R_C$ na $+5\ \text{V}$, emitory na zemi. Každá báze je přes svůj rezistor na jednom vstupu.",
    r"<b>Kdy je výstup 0:</b> stačí, aby sepnul <b>jeden</b> z tranzistorů a spojil C se zemí. Výstup je 1 jen tehdy, když jsou zavřené oba, tedy A = B = 0. Funkce <b>NOR</b>.",
    r"<b>Tabulka</b> (v pořadí ze zadání): A=1, B=1 → 0; A=0, B=1 → 0; A=1, B=0 → 0; A=0, B=0 → 1.",
    r"<b>$U_A=0$:</b> báze $T_A$ je na 0 V, $U_{BE}=0\lt0{,}7\ \text{V}$, $T_A$ je zavřený.",
    r"<b>$U_B=5\ \text{V}$:</b> $I_B=\dfrac{5-0{,}7}{2400}=1{,}79\ \text{mA}$. To je mnohem víc, než potřebuje proud kolektoru $2\ \text{mA}$ při jakémkoli rozumném $\beta$, tranzistor je v <b>saturaci</b>.",
    r"<b>Výstup:</b> $U_C=U_{CE,sat}=0{,}2\ \text{V}$.",
    r"<b>Proud $R_C$:</b> $I_{RC}=\dfrac{U_{CC}-U_C}{R_C}=\dfrac{5-0{,}2}{2400}=2\ \text{mA}$."],
  pozor=r"Napsat $U_C=0$ a $I_{RC}=5/2400=2{,}08\ \text{mA}$. Zadání dává $U_{CE}\approx0{,}2\ \text{V}$, a to se má použít.")

S['zk. 1/2023 #2'] = dict(typ='ac',
  hint=r"$\hat Z=R+j\left(\omega L-\frac{1}{\omega C}\right)$. V (c) se v rezonanci $L$ a $C$ vyruší.",
  steps=[
    r"<b>(a) Reaktance</b> při $\omega=1$: $X_L=\omega L=1\ \Omega$, $X_C=\dfrac1{\omega C}=\dfrac1{0{,}5}=2\ \Omega$.",
    r"<b>Impedance:</b> $\hat Z=R+jX_L-jX_C=2+j(1-2)=2-j\ \Omega$. Obecný výraz: $\hat Z=R+j\left(\omega L-\dfrac1{\omega C}\right)$.",
    r"<b>Proud:</b> $\hat I=\dfrac{\hat U_1}{\hat Z}=\dfrac{1}{2-j}=\dfrac{2+j}{5}=0{,}4+0{,}2j\ \text{A}$ (předbíhá napětí, obvod je kapacitní).",
    r"<b>Fázor $\hat U_C$:</b> $\hat U_C=-jX_C\hat I=-2j(0{,}4+0{,}2j)=0{,}4-0{,}8j\ \text{V}$, leží ve 4. kvadrantu, kolmo za proudem. $\hat U_1=1$ leží na reálné ose.",
    r"<b>(b) Rezonance:</b> $\omega_rL=\dfrac1{\omega_rC}\Rightarrow\omega_r=\dfrac1{\sqrt{LC}}=\dfrac1{\sqrt{0{,}5}}=\sqrt2\approx1{,}414\ \text{rad/s}$.",
    r"<b>(c)</b> V rezonanci je impedance $L$ a $C$ v sérii nulová, větev $R_2LC$ se chová jako samotný $R_2$. Zbývá dělič $R_1$, $R_2$: $U_2=10\cdot\dfrac{4}{1+4}=8\ \text{V}$."],
  pozor=r"V (c) dát $U_2$ jen jako napětí na $R_2$ a myslet si, že na celé větvi je víc. V rezonanci se napětí na $L$ a $C$ navzájem ruší, napětí větve = napětí na $R_2$.")

S['zk. 1/2023 #3'] = dict(typ='graf',
  hint=r"Vyjmi diodu a obvod, který zbyde, nahraď Théveninovým zdrojem. Pak zatěžovací přímka do grafu.",
  steps=[
    r"<b>Vyjmi diodu</b> (je v sérii s $R_2$). Svorky jsou tam, kde byla dioda.",
    r"<b>$U_i$ naprázdno:</b> $R_2$ nevede proud, na svorkách je napětí na $R_3$ z děliče $R_1$, $R_3$: $U_i=5\cdot\dfrac{400}{100+400}=4\ \text{V}$.",
    r"<b>$R_i$:</b> zdroj zkratuj. Ze svorek vidíš $R_2$ v sérii s $R_1\|R_3=\dfrac{100\cdot400}{500}=80\ \Omega$: $R_i=120+80=200\ \Omega$.",
    r"<b>Zatěžovací přímka</b> $I=\dfrac{U_i-U}{R_i}$: body $(4\ \text{V};0)$ a $(0;\,4/200=20\ \text{mA})$. Zakresli ji do grafu charakteristiky.",
    r"<b>Průsečík</b> s charakteristikou: asi $U_D\approx1{,}5\ \text{V}$, $I_D\approx12\ \text{mA}$.",
    r"<b>Kontrola:</b> $U_D+R_iI_D=1{,}5+200\cdot0{,}012=3{,}9\approx4\ \text{V}$ ✓."],
  pozor=r"Za $I_D$ napsat $20\ \text{mA}$ (bod přímky na ose proudu). Pracovní bod je průsečík s charakteristikou.")

S['zk. 1/2023 #4'] = dict(typ='oz',
  hint=r"Poloha 0 = zem, poloha 1 = virtuální zem; obojí je 0 V, takže žebřík je vždy stejný. Z každého uzlu je doprava vidět $R$.",
  steps=[
    r"<b>Klíčové pozorování:</b> přepínač připojuje spodní konec $2R$ buď na zem, nebo na virtuální zem OZ. Obě jsou $0\ \text{V}$, proto napětí uzlů na poloze přepínačů nezávisí.",
    r"<b>Odpor žebříku odzadu:</b> v posledním uzlu jsou dva $2R$ paralelně $=R$; s předchozím $R$ v sérii $2R$, paralelně s $2R$ zase $R$… Z každého uzlu je doprava vidět $R$.",
    r"<b>Napětí uzlů:</b> každý uzel je dělič 1:1 vůči předchozímu. $U_A=\dfrac{U_0}2=-2\ \text{V}$, $U_B=-1$, $U_C=-0{,}5$, $U_D=-0{,}25$, $U_E=-0{,}125$, $U_F=-0{,}0625\ \text{V}$.",
    r"<b>Proud větví v poloze 1</b> teče do vz: $I_k=\dfrac{U_k}{2R}$. Do vstupu OZ neteče nic, celý součet proteče zpětnou vazbou $2R$: $U_{out}=-2R\sum I_k=-\sum U_k$.",
    r"<b>(a) S1:</b> $U_{out}=-(-2)=2\ \text{V}$. <b>(b) S3:</b> $-(-0{,}5)=0{,}5\ \text{V}$.",
    r"<b>(c) S1 a S4:</b> $U_{out}=-(-2-0{,}25)=2{,}25\ \text{V}$."],
  pozor=r"Ztratit znaménko: záporné $U_0$ a invertující OZ dávají <b>kladný</b> výstup.")

WAVE = {
  'half': r"<b>Jednocestný usměrňovač:</b> dioda v sérii se zátěží. V kladné půlvlně vede, jakmile je vstup nad $0{,}7\ \text{V}$: výstup $u_{in}-0{,}7$, vrchol $5-0{,}7=4{,}3\ \text{V}$. V záporné půlvlně je zavřená, výstup 0. Na diodě je v závěrném směru nejvýš $5\ \text{V}$, průraz ($-120\ \text{V}$) nenastane.",
  'lim': r"<b>Antiparalelní diody (omezovač):</b> při $|u_{in}|\lt0{,}7\ \text{V}$ jsou obě zavřené, přes $R_o$ neteče proud a výstup = vstup. Nad $0{,}7\ \text{V}$ vede $D_1$, pod $-0{,}7\ \text{V}$ vede $D_2$; výstup je oříznutý na $\pm0{,}7\ \text{V}$ a zbytek napětí je na $R_o$.",
  'filt': r"<b>Usměrňovač s filtračním kondenzátorem:</b> v první kladné půlvlně se $C_f$ nabije na vrchol $4{,}3\ \text{V}$. Když vstup klesne, dioda se zavře (katoda je výš než anoda) a $C_f$ se pomalu vybíjí do $R_{z2}$ (exponenciála). Při dalším vrcholu se dobije. Výstup kolísá těsně pod $4{,}3\ \text{V}$ a nikdy neklesne k nule.",
}

S['zk. 1/2023 #5'] = dict(typ='sinus',
  hint=r"U každé diody porovnej napětí anody a katody. Vede, když je anoda aspoň o $0{,}7\ \text{V}$ výš.",
  steps=[r"<b>Vstup:</b> sinus s amplitudou $5\ \text{V}$ (čárkovaný). Výstup kresli do stejného grafu, časově pod sebou.", WAVE['half'], WAVE['lim'],
         r"<b>Do grafu</b> vyznač hodnoty $4{,}3\ \text{V}$, $0$, $\pm0{,}7\ \text{V}$ a okamžiky, kdy vstup prochází $\pm0{,}7\ \text{V}$ (tam se průběh láme)."],
  pozor=r"U omezovače oříznout jen kladnou půlvlnu. Antiparalelní dvojice omezuje obě polarity.")

S['zk. 2/2023 #5'] = dict(typ='sinus',
  hint=r"Bez kondenzátoru výstup sleduje kladné půlvlny. S kondenzátorem dioda dobíjí jen na vrcholech.",
  steps=[r"<b>Vstup:</b> sinus s amplitudou $5\ \text{V}$.", WAVE['half'], WAVE['filt'],
         r"<b>Do grafu</b> vyznač vrchol $4{,}3\ \text{V}$ a u (b) pilovité zvlnění: rychlé dobití na vrcholu, pomalý exponenciální pokles."],
  pozor=r"U (b) nakreslit výstup, který mezi vrcholy klesá na nulu jako bez kondenzátoru, nebo vodorovnou čáru na $5\ \text{V}$ (bez úbytku na diodě).")

S['zk. 2025 #5'] = S['zk. 1/2023 #5']

S['zk. 2/2023 #1'] = dict(typ='hradlo',
  hint=r"Rozděl schéma na dva stupně. U každého čti funkci z dolní sítě NMOS (série = AND, paralelně = OR) a neguj.",
  steps=[
    r"<b>První stupeň:</b> PMOS v sérii (nahoře), NMOS paralelně (dole). Dolní síť stáhne výstup X na 0, když vede aspoň jeden NMOS, tedy A = 1 nebo B = 1: $X=\overline{A+B}$ (NOR).",
    r"<b>Druhý stupeň:</b> jeden PMOS a jeden NMOS se společným hradlem = invertor: $Q=\overline X=A+B$.",
    r"<b>Tabulka:</b> 00 → 0, 01 → 1, 10 → 1, 11 → 1. Funkce <b>OR</b>.",
    r"<b>Kontrola na jednom řádku</b> (A = 1, B = 0): NMOS u A vede, X = 0, invertor dá Q = 1 ✓."],
  pozor=r"Zapomenout na invertor a odpovědět NOR.")

S['zk. 2/2023 #2'] = dict(typ='oz',
  hint=r"Postupuj zleva: každý uzel nahraď Théveninovým zdrojem s odporem $R$. Nebo superpozice po bitech.",
  steps=[
    r"<b>Uzel 0:</b> na zem přes $2R$ a na $u_{b0}$ přes $2R$. Thévenin: dělič 1:1, $\dfrac{u_{b0}}2$, odpor $2R\|2R=R$.",
    r"<b>Přes $R$ do uzlu 1:</b> zdroj $\dfrac{u_{b0}}2$ s odporem $R+R=2R$, paralelně $u_{b1}$ přes $2R$. Dva stejné odpory = průměr napětí: $\dfrac{u_{b0}}4+\dfrac{u_{b1}}2$, odpor $R$.",
    r"<b>Uzel 2 (výstup, naprázdno):</b> stejně $u_{out}=\dfrac{u_{b0}}8+\dfrac{u_{b1}}4+\dfrac{u_{b2}}2=\dfrac{4u_{b2}+2u_{b1}+u_{b0}}8$.",
    r"<b>Dosaď</b> $u_{b0}=0$, $u_{b1}=u_{b2}=1\ \text{V}$: $u_{out}=\dfrac{4+2}{8}=0{,}75\ \text{V}$.",
    r"<b>Kontrola smyslu:</b> kód $110_2=6$, plný rozsah $8$ kroků po $\frac18\ \text{V}$: $6/8=0{,}75$ ✓. Hodnota $R$ na výsledku nezávisí."],
  pozor=r"Přiřadit nejvyšší váhu bitu $b_0$. Bit u výstupu ($b_2$) má váhu $\frac12$, ten nejdál $\frac18$.")

S['zk. 2/2023 #3'] = dict(typ='prechod',
  hint=r"II. KZ pro smyčku a $i=Cu_C'$. Pak úsek po úseku: nabíjení k 1 V, vybíjení k 0, každý začíná tam, kde skončil předchozí.",
  steps=[
    r"<b>Rovnice:</b> smyčka $u_0=u_R+u_C=Ri+u_C$, proud kondenzátorem $i=Cu_C'$. Tedy $RCu_C'+u_C-u_0=0$; s $RC=1\ \text{s}$: <b>$u_C'+u_C-u_0=0$</b>.",
    r"<b>Časová konstanta</b> $\tau=RC=1\ \text{s}$ = šířka impulzu. Za každý úsek se rozdíl k cíli zmenší na $e^{-1}=0{,}368$.",
    r"<b>0–1 s</b> ($u_0=1$, start 0): $u_C(1)=1-e^{-1}=0{,}632\ \text{V}$.",
    r"<b>1–2 s</b> ($u_0=0$): $u_C(2)=0{,}632\cdot e^{-1}=0{,}233\ \text{V}$.",
    r"<b>Další úseky pro graf:</b> $u_C(3)=1-(1-0{,}233)e^{-1}=0{,}718$, $u_C(4)=0{,}264$, $u_C(5)=0{,}729$… ustálí se mezi $0{,}27$ a $0{,}73\ \text{V}$.",
    r"<b>Graf:</b> exponenciály nahoru a dolů, které na sebe plynule navazují (napětí kondenzátoru nemá skoky)."],
  pozor=r"Začínat každý nabíjecí úsek od nuly. Kondenzátor si napětí pamatuje.")
S['zk. 2021 #2'] = S['zk. 2/2023 #3']
S['zk. 2020 #7'] = S['zk. 2/2023 #3']

S['zk. 2/2023 #4'] = dict(typ='ac',
  hint=r"$\hat U=2$ (reálné), $\hat Z_C=\frac{1}{j\omega C}=-j$. Amplituda časového průběhu = modul fázoru, fáze = argument.",
  steps=[
    r"<b>Impedance:</b> $\hat Z_C=\dfrac1{j\omega C}=\dfrac1{j}=-j\ \Omega$, $\hat Z=R+\hat Z_C=1-j$.",
    r"<b>Proud:</b> $\hat I=\dfrac{2}{1-j}=\dfrac{2(1+j)}{2}=1+j\ \text{A}$ (modul $\sqrt2$, fáze $+45°$).",
    r"<b>Napětí:</b> $\hat U_R=R\hat I=1+j$, $\hat U_C=-j(1+j)=1-j\ \text{V}$. Kontrola: $\hat U_R+\hat U_C=2$ ✓.",
    r"<b>Fázorový diagram:</b> $\hat U=2$ na reálné ose, $\hat I$ a $\hat U_R$ pod úhlem $+45°$, $\hat U_C$ pod $-45°$, $\hat U_R\perp\hat U_C$.",
    r"<b>Časové průběhy:</b> $i(t)=\sqrt2\sin(t+\tfrac\pi4)=1{,}41\sin(t+\tfrac\pi4)$, $u_C(t)=1{,}41\sin(t-\tfrac\pi4)$.",
    r"<b>$\omega_2=100$:</b> $X_C=\dfrac1{100}=0{,}01\ \Omega\ll R$, téměř celé napětí je na $R$, $U_{C0}\approx2\cdot0{,}01=0{,}02\ \text{V}$. Tedy $U_{C0}(\omega_1)=1{,}41\ \text{V}\gt U_{C0}(\omega_2)$. Kondenzátor je pro vysoké frekvence zkrat."],
  pozor=r"Psát $\hat Z_C=j\omega C$. Pak vyjdou fázory v opačných kvadrantech a porovnání frekvencí obráceně.")

S['zk. 2025 #1'] = dict(typ='mereni',
  hint=r"Dvě podmínky: poměr děliče $\frac{R_2}{R_1+R_2}=\frac{0{,}2}{20}$ a vstupní odpor $R_1+R_2=10\ \text{M}\Omega$.",
  steps=[
    r"<b>Náčrt:</b> vstup → $R_1$ → uzel → $R_2$ → zem; přístroj paralelně k $R_2$. Vnitřní odpor přístroje zanedbáváme (je nekonečný).",
    r"<b>Poměr děliče:</b> při $20\ \text{V}$ na vstupu má být na přístroji $200\ \text{mV}$: $\dfrac{R_2}{R_1+R_2}=\dfrac{0{,}2}{20}=\dfrac1{100}$.",
    r"<b>Vstupní odpor</b> zapojení je odpor, který vidí zdroj: $R_1+R_2=10\ \text{M}\Omega$.",
    r"<b>Vyřeš:</b> $R_2=\dfrac{10\ \text{M}\Omega}{100}=100\ \text{k}\Omega$, $R_1=10\ \text{M}\Omega-100\ \text{k}\Omega=9{,}9\ \text{M}\Omega$.",
    r"<b>Kontrola:</b> při $20\ \text{V}$ teče $2\ \mu\text{A}$, na $R_2$ je $100\text{k}\cdot2\mu=0{,}2\ \text{V}$ ✓."],
  pozor=r"Prohodit $R_1$ a $R_2$, nebo nakreslit přístroj do série. Přístroj měří napětí, patří paralelně k dolnímu rezistoru.")

S['zk. 2025 #2'] = dict(typ='ac',
  hint=r"$\hat Z_L=j\omega L=2j$. Postup je stejný jako u RC ze 2/2023, jen kvadranty jsou opačně.",
  steps=[
    r"<b>Impedance:</b> $\hat Z_L=j\omega L=2j\ \Omega$, $\hat Z=2+2j$.",
    r"<b>Proud:</b> $\hat I=\dfrac{2}{2+2j}=\dfrac{2(2-2j)}{8}=0{,}5-0{,}5j\ \text{A}$ (modul $0{,}707$, fáze $-45°$, zpožďuje se).",
    r"<b>Napětí:</b> $\hat U_L=2j(0{,}5-0{,}5j)=1+j\ \text{V}$, $\hat U_R=2\hat I=1-j\ \text{V}$. Součet $2$ ✓.",
    r"<b>Diagram:</b> $\hat U$ na reálné ose, $\hat I$ a $\hat U_R$ pod $-45°$, $\hat U_L$ pod $+45°$ (předbíhá proud o $90°$).",
    r"<b>Časové průběhy:</b> $i(t)=0{,}707\sin(t-\tfrac\pi4)$, $u_L(t)=1{,}41\sin(t+\tfrac\pi4)$.",
    r"<b>$\omega_2=100$:</b> $X_L=200\ \Omega\gg R$, skoro celé napětí je na cívce, $U_{L0}\approx2\ \text{V}$. Tedy $U_{L0}(\omega_1)=1{,}41\lt U_{L0}(\omega_2)$."],
  pozor=r"Převzít závěr z RC úlohy (2/2023 #4) bez přemýšlení. U cívky je to obráceně: s frekvencí napětí na ní roste.")

S['zk. 2025 #3'] = dict(typ='graf',
  hint=r"(a) Porovnej potenciál báze a emitoru. (b) $I_B$ z obvodu báze, pak zatěžovací přímka do výstupních charakteristik.",
  steps=[
    r"<b>Zapojení:</b> PNP, emitor na $+U_{CC}=10\ \text{V}$, kolektor přes $R_L$ na zem. Báze přes $R_B$ a přepínač buď přes $R_1$ na $+U_{CC}$, nebo přes $R_2$ na zem.",
    r"<b>(a) Horní poloha:</b> báze je přes $R_B+R_1$ připojena na $+10\ \text{V}$, stejný potenciál jako emitor. $U_{EB}=0$, přechod není otevřený, tranzistor je <b>zavřený</b>. Teče jen zbytkový proud: $I_E=I_{CES}=4\ \text{nA}$.",
    r"<b>(b) Spodní poloha:</b> obvod báze: $+10\ \text{V}$ → přechod EB ($0{,}9\ \text{V}$) → $R_B$ → $R_2$ → zem. $I_B=\dfrac{10-0{,}9}{20\text{k}+6\text{k}}=350\ \mu\text{A}$.",
    r"<b>Zatěžovací přímka</b> (absolutní hodnoty): $|U_{CE}|=U_{CC}-R_L|I_C|$, body $(10\ \text{V};0)$ a $(0;\,10/200=50\ \text{mA})$.",
    r"<b>Průsečík</b> s křivkou $I_B=350\ \mu\text{A}$: asi $|U_{CE}|\approx3\ \text{V}$, $I_C\approx34$–$35\ \text{mA}$. Tranzistor je v aktivním režimu.",
    r"<b>Emitorový proud:</b> $I_E=I_C+I_B\approx34{,}8+0{,}35\approx35\ \text{mA}$."],
  pozor=r"V (a) spočítat $I_B=\frac{10-0{,}9}{26\text{k}}$ i pro horní polohu. Napětí na bázi je ale stejné jako na emitoru, přechod se neotevře.")
S['zk. 2017/18 #2'] = S['zk. 2025 #3']

S['zk. 2025 #4'] = dict(typ='oz',
  hint=r"Druhý stupeň je invertor: $U_x=-U_{out}$. V uzlu vz prvního OZ se potkávají <b>tři</b> proudy.",
  steps=[
    r"<b>Pravidla ideálního OZ:</b> vz = 0 V, do vstupů neteče proud.",
    r"<b>Druhý stupeň</b> (invertor $R$, $R$): $U_{out}=-\dfrac RR U_x$, tedy $U_x=-U_{out}$.",
    r"<b>I. KZ ve vz prvního OZ:</b> do uzlu tečou proudy ze vstupu přes $R$, z $U_x$ přes zpětnou vazbu $R$ a z $U_{out}$ přes $4R$; jejich součet je 0: $\dfrac{U_{in}}{R}+\dfrac{U_x}{R}+\dfrac{U_{out}}{4R}=0$.",
    r"<b>Dosaď $U_x=-U_{out}$ a vynásob $R$:</b> $U_{in}-U_{out}+\dfrac{U_{out}}4=0\Rightarrow U_{in}=\dfrac34U_{out}$.",
    r"<b>(a)</b> $U_{out}=\dfrac43\cdot9=12\ \text{V}$, $U_x=-12\ \text{V}$. <b>(b)</b> přenos $\dfrac{U_{out}}{U_{in}}=\dfrac43\approx1{,}33$.",
    r"<b>Kontrola proudů</b> (mA): $9+(-12)+3=0$ ✓."],
  pozor=r"Počítat kaskádu jako dva invertory za sebou a vyjde $U_{out}=9\ \text{V}$. Rezistor $4R$ z výstupu je globální zpětná vazba a mění výsledek.")

S['zk. 2021 #1'] = S['zk. 1/2023 #3']

S['zk. 2021 #3'] = dict(typ='oz',
  hint=r"Sčítačka dá $-R\sum u_i/R_i$, invertor otočí znaménko. Váha vstupu je $R/R_i$.",
  steps=[
    r"<b>Sčítačka</b> (vz = 0 V, KZ v uzlu): $\dfrac{u_1}{R_1}+\dfrac{u_2}{R_2}+\dfrac{u_3}{R_3}+\dfrac{U_x}{R}=0\Rightarrow U_x=-\left(\dfrac{R}{R_1}u_1+\dfrac{R}{R_2}u_2+\dfrac{R}{R_3}u_3\right)$.",
    r"<b>Invertor</b> ($R$, $R$): $U_{out}=-U_x=\dfrac{R}{R_1}u_1+\dfrac{R}{R_2}u_2+\dfrac{R}{R_3}u_3$.",
    r"<b>Porovnej koeficienty</b> s $5u_1+2u_2+u_3$: $\dfrac{R}{R_1}=5$, $\dfrac{R}{R_2}=2$, $\dfrac{R}{R_3}=1$.",
    r"<b>Výsledek:</b> $R_1=200\ \Omega$, $R_2=500\ \Omega$, $R_3=1000\ \Omega$."],
  pozor=r"$R_1=5R=5\ \text{k}\Omega$. Větší váha potřebuje menší vstupní rezistor (větší proud do uzlu).")

S['zk. 2021 #4'] = dict(typ='hradlo',
  hint=r"Dva tranzistory v sérii: výstup je 0, jen když vedou oba. Saturační napětí se sčítají.",
  steps=[
    r"<b>Rozbor:</b> NPN tranzistory v sérii mezi výstupem a zemí, společný $R_C=2200\ \Omega$ na $+5\ \text{V}$.",
    r"<b>Funkce:</b> cesta na zem existuje jen při sepnutí obou, tedy A = B = 1 → výstup 0. Jinak 1. <b>NAND</b>.",
    r"<b>Tabulka:</b> 11 → 0, 01 → 1, 10 → 1, 00 → 1.",
    r"<b>$U_A=U_B=5\ \text{V}$:</b> oba v saturaci, $U_C=2\cdot0{,}2=0{,}4\ \text{V}$.",
    r"<b>Proud:</b> $I_{RC}=\dfrac{5-0{,}4}{2200}=2{,}09\ \text{mA}$."],
  pozor=r"Počítat s jedním $U_{CE}=0{,}2\ \text{V}$. Ve dvou sériových tranzistorech jsou dva úbytky.")

S['zk. 2021 #5'] = dict(typ='hradlo',
  hint=r"Diody anodami na vstupech, katodami ve výstupu, rezistor na zem: vede ta dioda, jejíž vstup je nejvýš.",
  steps=[
    r"<b>Rozbor:</b> výstup C je přes $R$ na zemi. Dioda vede, když je její anoda (vstup) aspoň o $0{,}7\ \text{V}$ nad výstupem.",
    r"<b>Funkce:</b> stačí jeden vstup na 5 V a výstup je $4{,}3\ \text{V}$ (log. 1). Oba na 0: diody nevedou, $C=0$. <b>OR</b>: 00 → 0, 01 → 1, 10 → 1, 11 → 1.",
    r"<b>$U_A=5$, $U_B=0$:</b> $D_A$ vede, $U_C=5-0{,}7=4{,}3\ \text{V}$. $D_B$ má anodu na 0 a katodu na $4{,}3\ \text{V}$, je v závěrném směru.",
    r"<b>Proud:</b> $I_R=\dfrac{4{,}3}{2150}=2\ \text{mA}$."],
  pozor=r"Napsat $U_C=5\ \text{V}$ a $I_R=5/2150=2{,}33\ \text{mA}$, bez úbytku na diodě.")

S['zk. 2020 #1'] = dict(typ='graf',
  hint=r"Vyjmi LED (i s $R_2$ zůstává ve zbytku obvodu). $U_i$ je napětí na $R_3$, $R_i=R_2+R_1\|R_3$.",
  steps=[
    r"<b>Vyjmi LED.</b> Naprázdno $R_2$ nevede, na svorkách je napětí na $R_3$.",
    r"<b>$U_i=U_0\dfrac{R_3}{R_1+R_3}=6\cdot\dfrac{300}{400}=4{,}5\ \text{V}$.</b>",
    r"<b>$R_i$:</b> zdroj zkratovat, $R_i=R_2+R_1\|R_3=82+75=157\ \Omega$.",
    r"<b>Přímka:</b> $(4{,}5\ \text{V};0)$ a $(0;\,4{,}5/157=28{,}7\ \text{mA})$.",
    r"<b>Průsečík</b> s charakteristikou LED: $U_D\approx1{,}6\ \text{V}$, $I_D\approx18{,}8\ \text{mA}$. Kontrola: $1{,}6+157\cdot0{,}0188=4{,}55\approx4{,}5$ ✓."],
  pozor=r"Zapomenout $R_2$ v $R_i$, protože „patří k LED“. Do Théveninova zdroje patří všechno kromě samotné diody.")

S['zk. 2020 #3'] = dict(typ='hradlo',
  hint=r"Sériové tranzistory = NAND. Když je jeden zavřený, $R_C$ neteče proud.",
  steps=[
    r"<b>Funkce:</b> dva NPN v sérii, výstup 0 jen pro A = B = 1. <b>NAND</b>: 11 → 0, ostatní → 1.",
    r"<b>$U_A=5$, $U_B=0$:</b> $T_B$ je zavřený, cesta na zem je přerušená.",
    r"<b>Výstup:</b> $R_C$ neteče proud (výstup naprázdno), úbytek na něm je 0, $U_C=5\ \text{V}$.",
    r"<b>$I_{RC}=0$.</b> Sepnutý $T_A$ na tom nic nezmění, sám proud do výstupu nevede."],
  pozor=r"Spočítat $I_{RC}=\frac{5-0{,}2}{2200}$, protože jeden tranzistor je sepnutý. V sérii musí vést oba.")

S['zk. 2020 #4'] = dict(typ='ac',
  hint=r"Spočítej $R_1\|j\omega L$ přes $\frac{Z_1Z_2}{Z_1+Z_2}$ a rozšiř sdruženým číslem. Rezonance: $\operatorname{Im}\hat Z=0$.",
  steps=[
    r"<b>(a) Paralelní část</b> při $\omega=1$: $\dfrac{R_1\cdot j\omega L}{R_1+j\omega L}=\dfrac{2j}{2+j}=\dfrac{2j(2-j)}{5}=\dfrac{2+4j}{5}=0{,}4+0{,}8j$.",
    r"<b>Kondenzátor:</b> $\dfrac{1}{j\omega C}=-j$. <b>Celkem:</b> $\hat Z=0{,}4+0{,}8j-j+1=1{,}4-0{,}2j\ \Omega$.",
    r"<b>(b) Imaginární část paralely obecně:</b> $\dfrac{\omega LR_1^2}{R_1^2+\omega^2L^2}=\dfrac{4\omega}{4+\omega^2}$.",
    r"<b>Rezonance:</b> $\dfrac{4\omega}{4+\omega^2}=\dfrac1{\omega C}=\dfrac1\omega\Rightarrow4\omega^2=4+\omega^2\Rightarrow\omega_r=\dfrac{2}{\sqrt3}\approx1{,}155\ \text{rad/s}$.",
    r"<b>Kontrola:</b> pro $\omega=1$ vyšlo $\operatorname{Im}\hat Z=-0{,}2\lt0$ (kapacitní), rezonance musí být nad $1$ ✓."],
  pozor=r"Použít $\omega_r=1/\sqrt{LC}=1$. Ten vzorec platí jen pro sériové $L$ a $C$ bez dalších prvků.")

S['zk. 2020 #6'] = dict(typ='hradlo',
  hint=r"Rezistor z $+5\ \text{V}$, diody katodami na vstupech: vede dioda u nejnižšího vstupu.",
  steps=[
    r"<b>Rozbor:</b> výstup C je přes $R$ vytažený na $+5\ \text{V}$, diody mají anody ve výstupu a katody na vstupech.",
    r"<b>Funkce:</b> stačí jeden vstup na 0 a jeho dioda stáhne výstup na $0{,}7\ \text{V}$ (log. 0). Výstup 1 jen pro oba vstupy 5 V. <b>AND</b>.",
    r"<b>$U_A=0$, $U_B=5$:</b> $D_A$ vede, $U_C=0+0{,}7=0{,}7\ \text{V}$; $D_B$ má anodu $0{,}7$ a katodu $5\ \text{V}$, je zavřená.",
    r"<b>Proud:</b> $I_R=\dfrac{5-0{,}7}{800}=5{,}375\ \text{mA}$, teče do vstupu A."],
  pozor=r"Napsat $U_C=0$. Na vedoucí diodě zůstává $0{,}7\ \text{V}$.")

S['zk. 2017/18 #1'] = dict(typ='graf',
  hint=r"Vyjmi diodu: zbyde jedna smyčka se dvěma zdroji. $U_i=U_{AB}$ naprázdno, $R_i$ = dvě cesty mezi A a B paralelně.",
  steps=[
    r"<b>Vyjmi diodu.</b> Zbyde smyčka $U_1$, $R_1$, $R_3$, $U_2$, $R_4$, $R_2$; zdroje působí proti sobě: $I_x=\dfrac{U_1-U_2}{R_1+R_2+R_3+R_4}=\dfrac{3}{900}=3{,}33\ \text{mA}$.",
    r"<b>$U_i=U_{AB}$:</b> od $U_1$ odečti úbytky levé strany: $4-3{,}33\text{m}\cdot300=3\ \text{V}$. Kontrola z pravé strany: $1+3{,}33\text{m}\cdot600=3\ \text{V}$ ✓.",
    r"<b>$R_i$:</b> zdroje zkratovat, mezi A a B jsou dvě cesty $R_1+R_2=300\ \Omega$ a $R_3+R_4=600\ \Omega$ paralelně: $R_i=200\ \Omega$.",
    r"<b>Přímka:</b> $(3\ \text{V};0)$ a $(0;15\ \text{mA})$.",
    r"<b>Průsečík:</b> $U_D\approx1{,}48\ \text{V}$, $I_D\approx7{,}6\ \text{mA}$."],
  pozor=r"$I_D=15\ \text{mA}$. Přesně tuhle chybu má student na fotce písemky: proud nakrátko není pracovní bod.")

S['zk. 2017/18 #3'] = dict(typ='hradlo',
  hint=r"Vstup v log. 1: přechod BE tranzistoru T1 se zavře a proud z $R_1$ jde přes přechod BC do báze T2.",
  steps=[
    r"<b>T1 (víceemitorový):</b> emitor A je na $+5\ \text{V}$, přechod BE je zavřený. Proud z $R_1$ teče přes přechod báze-kolektor do báze T2. Mezi C a E v obvyklém směru nic neteče: <b>Z</b>.",
    r"<b>T2:</b> má proud do báze, <b>O</b>. Jeho emitorový proud teče do báze T4.",
    r"<b>T4:</b> dostane proud báze, <b>O</b>, výstup Y je na $U_{CE}\approx0{,}2\ \text{V}$ (log. 0, NAND s jedním vstupem v 1 → výstup 0).",
    r"<b>T3:</b> jeho báze je na kolektoru T2, který je sepnutý a nízko. Spolu s diodou D nestačí napětí na otevření: <b>Z</b>.",
    r"<b>Proud $R_Z$</b> (z $U_{CC}$ do výstupu v log. 0): $I_{RZ}=\dfrac{5-0{,}2}{240}=20\ \text{mA}$, teče do T4."],
  pozor=r"Označit T1 za otevřený, protože „je na něm napětí“. Otevřený tranzistor znamená proud C–E; tady T1 pracuje v inverzním režimu a proud jde přes přechod BC.")

S['zk. 2017/18 #4'] = dict(typ='ac',
  hint=r"Stejný obvod jako 1/2023 #2. $\hat U_L=jX_L\hat I$, $\hat U_C=-jX_C\hat I$.",
  steps=[
    r"<b>(a)</b> $X_L=1\ \Omega$, $X_C=2\ \Omega$: $\hat Z=2+j(1-2)=2-j$.",
    r"<b>Proud:</b> $\hat I=\dfrac1{2-j}=\dfrac{2+j}{5}=0{,}4+0{,}2j\ \text{A}$.",
    r"<b>Fázory:</b> $\hat U_L=j(0{,}4+0{,}2j)=-0{,}2+0{,}4j$ (2. kvadrant), $\hat U_C=-2j(0{,}4+0{,}2j)=0{,}4-0{,}8j$ (4. kvadrant). Míří opačně, $|U_C|=2|U_L|$.",
    r"<b>(b)</b> $\omega_r=\dfrac1{\sqrt{LC}}=\sqrt2\ \text{rad/s}$.",
    r"<b>(c)</b> V rezonanci se $L$ a $C$ ve větvi vyruší, dělič $R_1$, $R_2$: $U_2=1\cdot\dfrac{4}{5}=0{,}8\ \text{V}$."],
  pozor=r"Psát $\hat U_L=j\omega L$ bez proudu (to je impedance, ne napětí).")

S['zk. 2017/18 #5'] = dict(typ='oz',
  hint=r"Stejné jako 2021 #3: $R_i=R/\text{váha}$.",
  steps=[
    r"<b>Sčítačka + invertor:</b> $u_{out}=\dfrac{R}{R_1}u_1+\dfrac{R}{R_2}u_2+\dfrac{R}{R_3}u_3$.",
    r"<b>Porovnej s $10u_1+5u_2+2u_3$:</b> $R_1=\dfrac{1000}{10}=100\ \Omega$, $R_2=200\ \Omega$, $R_3=500\ \Omega$."],
  pozor=r"Váhy obráceně ($R_1=10\ \text{k}\Omega$).")

S['zk. 2017/18 #6'] = dict(typ='hradlo',
  hint=r"První stupeň: NMOS v sérii = NAND. Za ním invertor.",
  steps=[
    r"<b>První stupeň:</b> PMOS paralelně, NMOS v sérii. Výstup X je 0 jen pro A = B = 1: $X=\overline{AB}$ (NAND).",
    r"<b>Druhý stupeň:</b> invertor (Q5, Q6): $Q=\overline X=AB$.",
    r"<b>Tabulka:</b> 00 → 0, 01 → 0, 10 → 0, 11 → 1. Funkce <b>AND</b>."],
  pozor=r"Číst funkci z horní sítě (paralelně → OR) a odpovědět OR nebo NOR.")

S['zk. 2017/18 #7'] = dict(typ='prechod',
  hint=r"Rovnice jako vždy, jen $RC=0{,}1\ \text{s}$. Porovnej $5\tau$ se šířkou impulzu.",
  steps=[
    r"<b>Rovnice:</b> $u_0=Ri+u_C$, $i=Cu_C'$ → $RCu_C'+u_C-u_0=0$, tedy $0{,}1u_C'+u_C-u_0=0$.",
    r"<b>Časová konstanta</b> $\tau=0{,}1\ \text{s}$, $5\tau=0{,}5\ \text{s}$ je polovina impulzu.",
    r"<b>Hodnoty:</b> $u_C(1)=1-e^{-10}\approx1\ \text{V}$, $u_C(2)=u_C(1)\,e^{-10}\approx0\ \text{V}$.",
    r"<b>Graf:</b> skoro obdélník se zaoblenými hranami (exponenciála doběhne za $0{,}5\ \text{s}$)."],
  pozor=r"Nakreslit pomalé exponenciály jako pro $\tau=1\ \text{s}$. Tvar průběhu určuje poměr $\tau$ a šířky impulzu.")

S['zk. 2017/18 #8'] = dict(typ='oz',
  hint=r"$u_{out}=\frac{4u_{b2}+2u_{b1}+u_{b0}}{8}$, na $R$ nezáleží.",
  steps=[
    r"<b>Thévenin uzel po uzlu</b> (stejně jako 2/2023 #2): $u_{out}=\dfrac{u_{b2}}2+\dfrac{u_{b1}}4+\dfrac{u_{b0}}8$.",
    r"<b>Dosaď:</b> $u_{out}=\dfrac{4}{2}=2\ \text{V}$.",
    r"<b>Kontrola:</b> kód $100_2=4$, $\frac48\cdot4\ \text{V}=2\ \text{V}$ ✓."],
  pozor=r"Počítat s $R=10\ \Omega$ v čitateli. Poměry v žebříku jsou bezrozměrné.")

S['zk. 2015/16 #2'] = dict(typ='graf',
  hint=r"Dioda je za děličem $R_1$, $R_2$: $U_i=U\frac{R_2}{R_1+R_2}$, $R_i=R_1\|R_2$.",
  steps=[
    r"<b>$U_i$</b> = napětí naprázdno na $R_2$: $7{,}5\cdot\dfrac{100}{250}=3\ \text{V}$.",
    r"<b>$R_i=R_1\|R_2=\dfrac{150\cdot100}{250}=60\ \Omega$.</b>",
    r"<b>Přímka:</b> $(3\ \text{V};0)$ a $(0;50\ \text{mA})$.",
    r"<b>Průsečík</b> s charakteristikou: asi $1{,}57\ \text{V}$, $i_D\approx24\ \text{mA}$."],
  pozor=None)

S['zk. 2015/16 #5'] = dict(typ='ac',
  hint=r"V rezonanci je $\hat Z=R$, proud $U/R$; napětí na C je $X_C\cdot I$ a může být mnohem větší než $U$.",
  steps=[
    r"<b>(a)</b> $\hat Z=R+j\left(\omega L-\dfrac1{\omega C}\right)$.",
    r"<b>(b)</b> $\omega_r=\dfrac1{\sqrt{LC}}=\dfrac1{\sqrt{100\cdot10^{-4}}}=10\ \text{rad/s}$.",
    r"<b>(c)</b> V rezonanci $\hat Z=R=10\ \Omega$, $I=\dfrac{1}{10}=0{,}1\ \text{A}$. $X_C=\dfrac1{10\cdot10^{-4}}=1000\ \Omega$, $U_C=X_CI=100\ \text{V}$.",
    r"<b>(d)</b> $R=1\ \Omega$: $I=1\ \text{A}$, $U_C=1000\ \text{V}$, desetkrát víc (činitel jakosti $Q=X_C/R$)."],
  pozor=r"Myslet si, že napětí na součástce nemůže být větší než zdroj. V sériové rezonanci se $U_L$ a $U_C$ navzájem ruší, ale každé zvlášť může být obrovské.")

S['zk. 2015/16 #6'] = dict(typ='oz',
  hint=r"I. KZ ve vz: $\sum\frac{u_i}{R_i}+\frac{u_0}{R_0}=0$. Rozepnuté spínače nepřispívají.",
  steps=[
    r"<b>Odvození:</b> vz = 0 V, do OZ neteče proud. KZ: $\sum\dfrac{u_i}{R_i}+\dfrac{u_0}{R_0}=0\Rightarrow u_0=-R_0\sum\dfrac{u_i}{R_i}$.",
    r"<b>Sepnuté větve:</b> $S_1$ ($R$) a $S_3$ ($4R$), obě na $-100\ \text{V}$.",
    r"<b>$u_0=-R\left(\dfrac{-100}{R}+\dfrac{-100}{4R}\right)=100+25=125\ \text{V}$.</b>"],
  pozor=r"Ztratit minus u $U_{REF}$ a dostat $-125\ \text{V}$.")

S['zk. 2015/16 #7'] = dict(typ='oz',
  hint=r"Vyjádři $u_5$ přes $u_3$ a $u_3$ přes $u_1+\beta u_5$. Vznikne rovnice s $u_5$ na obou stranách.",
  steps=[
    r"<b>Sčítačka:</b> $u_2=-(u_1+u_\beta)$; <b>invertor:</b> $u_3=u_1+u_\beta$.",
    r"<b>Dva stupně $R$/$2R$:</b> každý $-2$, tedy $u_5=4u_3$.",
    r"<b>Zpětná vazba:</b> $u_\beta=\beta u_5$, takže $u_5=4(u_1+\beta u_5)\Rightarrow u_5(1-4\beta)=4u_1$.",
    r"<b>$u_5=\dfrac{4\cdot0{,}3}{1-0{,}5}=2{,}4\ \text{V}$.</b> (Pro $\beta\ge0{,}25$ by výstup šel do saturace.)"],
  pozor=r"$u_5=4u_1=1{,}2\ \text{V}$, zpětná vazba vynechaná.")

S['zk. 2015/16 #10'] = dict(typ='prechod',
  hint=r"Řešení rovnice $RCu_C'+u_C=U_0$ je $U_0(1-e^{-t/RC})$. Porovnej exponent.",
  steps=[
    r"<b>Rovnice:</b> $RCu_C'+u_C-U_0=0$, tedy $2Cu_C'+u_C-4=0$.",
    r"<b>Řešení</b> se startem z nuly: $u_C=4\left(1-e^{-t/(RC)}\right)$.",
    r"<b>Porovnej s $4(1-e^{-0{,}5t})$:</b> $\dfrac1{RC}=0{,}5\Rightarrow RC=2\ \text{s}\Rightarrow C=1\ \text{F}$."],
  pozor=r"Položit $RC=0{,}5$ (převrátit).")

S['zk. 2015/16 #11'] = dict(typ='ac',
  hint=r"Amplituda je modul fázoru, ne reálná část.",
  steps=[
    r"<b>Impedance:</b> $\hat Z=2-j$ ($X_C=1\ \Omega$).",
    r"<b>Proud:</b> $\hat I=\dfrac{10}{2-j}=\dfrac{10(2+j)}{5}=4+2j$, amplituda $|\hat I|=\sqrt{20}=4{,}47\ \text{A}$.",
    r"<b>Napětí:</b> $\hat U_R=8+4j$, $U_R=8{,}94\ \text{V}$; $\hat U_C=-j(4+2j)=2-4j$, $U_C=4{,}47\ \text{V}$.",
    r"<b>Kontrola:</b> $U_R^2+U_C^2=80+20=100=U^2$ ✓ (napětí se sčítají fázorově, ne aritmeticky)."],
  pozor=r"Napsat amplitudu proudu $4\ \text{A}$ (reálná část).")

S['zk. 2015/16 #12'] = dict(typ='ac',
  hint=r"$\hat Z_i=\hat Z_1\|\hat Z_2$, $\hat U_i$ = napětí A-B naprázdno ze smyčkového proudu.",
  steps=[
    r"<b>Impedance větví:</b> $\hat Z_1=\hat Z_2=4+j\ \Omega$.",
    r"<b>$\hat Z_i$</b> (zdroje zkrat): $\hat Z_1\|\hat Z_2=\dfrac{4+j}2=2+0{,}5j\ \Omega$.",
    r"<b>Smyčkový proud naprázdno:</b> $\hat I_x=\dfrac{80-12}{8+2j}=\dfrac{68(8-2j)}{68}=8-2j\ \text{A}$.",
    r"<b>$\hat U_i$:</b> $80-\hat I_x\hat Z_1=80-(8-2j)(4+j)=80-34=46\ \text{V}$ (pro stejné větve průměr $\frac{80+12}2$ ✓)."],
  pozor=None)

S['zk. 2015/16 #15'] = dict(typ='hradlo',
  hint=r"$R_L$ z napětí, které zbude na rezistoru při sepnutém tranzistoru. $R_B$ má horní mez (saturace) a dolní mez (proud pinu).",
  steps=[
    r"<b>$R_L$:</b> na rezistoru zbývá $5-1{,}7-0{,}2=3{,}1\ \text{V}$ při $20\ \text{mA}$: $R_L=155\ \Omega$.",
    r"<b>Minimální proud báze</b> pro saturaci: $I_B\ge\dfrac{20\ \text{mA}}{50}=0{,}4\ \text{mA}$, tedy $R_B\le\dfrac{5-0{,}7}{0{,}4\ \text{mA}}=10{,}75\ \text{k}\Omega$.",
    r"<b>Omezení pinu</b> $5\ \text{mA}$: $R_B\ge\dfrac{4{,}3}{5\ \text{mA}}=860\ \Omega$.",
    r"<b>Volba</b> s rezervou na saturaci: např. $2{,}2\ \text{k}\Omega$ ($I_B\approx2\ \text{mA}$)."],
  pozor=r"Zapomenout úbytek LED nebo $U_{CE,sat}$ v $R_L$, nebo zvolit $R_B$ přesně na hranici $10{,}75\ \text{k}\Omega$ bez rezervy.")
