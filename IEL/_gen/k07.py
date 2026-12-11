STEPS = [
 ('Červená LED (1,8 V), zdroj 5 V', [
  r'<b>Smyčka:</b> zdroj, rezistor, LED. II. KZ: $U=RI+U_{LED}$.',
  r'<b>Na rezistoru zbývá</b> $5-1{,}8=3{,}2\ \text{V}$.',
  r'<b>$R=\dfrac{3{,}2}{0{,}015}=213\ \Omega$.</b> V řadě E12 je nejbližší vyšší $220\ \Omega$ (vyšší, ať se LED nepřetíží).',
  r'<b>Skutečný proud</b> s $220\ \Omega$: $3{,}2/220=14{,}5\ \text{mA}$.'],
  r'$R=5/0{,}015=333\ \Omega$, bez odečtení napětí LED.'),
 ('Hradlo OR jako v příkladu 3', [
  r'<b>Obě anody na 5 V</b>, katody spojené ve výstupu, rezistor na zem. Obě diody jsou v propustném směru.',
  r'<b>Výstup:</b> $U_Y=5-0{,}7=4{,}3\ \text{V}$ (stejně jako s jednou diodou).',
  r'<b>Proud rezistorem:</b> $I_R=\dfrac{4{,}3}{2150}=2\ \text{mA}$. Dělí se mezi dvě diody, každou zhruba $1\ \text{mA}$.'],
  r'Sečíst napětí obou vstupů nebo zdvojnásobit proud. Diody jsou paralelně, výstup určuje nejvyšší vstup.'),
 ('Graficky: $U_i=4\\ \\text{V}$, $R_i=400', [
  r'<b>Zatěžovací přímka</b> $I=\dfrac{U_i-U}{R_i}$: dva body, naprázdno $(U_i;0)=(4\ \text{V};0)$ a nakrátko $(0;U_i/R_i)=(0;10\ \text{mA})$.',
  r'<b>Nakresli přímku</b> do grafu charakteristiky diody.',
  r'<b>Průsečík</b> = pracovní bod: asi $U_D\approx1{,}47\ \text{V}$, $I_D\approx6{,}3\ \text{mA}$.',
  r'<b>Kontrola:</b> $U_D+R_iI_D=1{,}47+400\cdot0{,}0063=1{,}47+2{,}52=3{,}99\approx4\ \text{V}$ ✓.'],
  r'Odpovědět $10\ \text{mA}$, což je proud nakrátko na ose, ne průsečík s charakteristikou.'),
 ('Omezovač z přednášky: $R_o$, dioda $D_1$', [
  r'<b>$D_1$</b> má anodu na výstupu a katodu na $+5\ \text{V}$. Vede, když $u_{out}\gt5+0{,}7=5{,}7\ \text{V}$, a pak výstup drží na $5{,}7\ \text{V}$.',
  r'<b>$D_2$</b> má anodu na zemi a katodu na výstupu. Vede, když $u_{out}\lt-0{,}7\ \text{V}$, a drží ho na $-0{,}7\ \text{V}$.',
  r'<b>Mezi tím</b> jsou obě diody zavřené a $u_{out}=u_{in}$ (přes $R_o$ neteče proud).',
  r'<b>Pro vstup ±10 V:</b> výstup je sinus oříznutý nahoře na $5{,}7\ \text{V}$ a dole na $-0{,}7\ \text{V}$. Přebytek napětí je na $R_o$.'],
  r'Zapomenout na $0{,}7\ \text{V}$ diody a napsat meze $0$ až $5\ \text{V}$.'),
 ('LED $2\\ \\text{V}$, zdroj $5', [
  r'<b>Na rezistoru:</b> $5-2=3\ \text{V}$.',
  r'<b>$R=\dfrac{3}{0{,}01}=300\ \Omega$</b> (z E12 $330\ \Omega$, proud $9{,}1\ \text{mA}$).'],
  None),
 ('Zenerův stabilizátor: $U=12', [
  r'<b>Ověř, že Zenerka stabilizuje:</b> bez ní by na zátěži byl dělič $12\cdot\frac{1000}{1220}=9{,}8\ \text{V}\gt5{,}1\ \text{V}$, takže dioda vede v průrazu a drží $5{,}1\ \text{V}$.',
  r'<b>Proud rezistorem:</b> $I_R=\dfrac{12-5{,}1}{220}=31{,}4\ \text{mA}$.',
  r'<b>Proud zátěží:</b> $I_z=\dfrac{5{,}1}{1000}=5{,}1\ \text{mA}$.',
  r'<b>Proud diodou (I. KZ):</b> $I_Z=31{,}4-5{,}1=26{,}3\ \text{mA}$.',
  r'<b>Výkon na diodě:</b> $P_Z=U_ZI_Z=5{,}1\cdot0{,}0263=134\ \text{mW}$.'],
  r'Nekontrolovat, zda dioda vůbec jde do průrazu. Kdyby dělič bez diody dal méně než $U_Z$, dioda nevede a výstup je dělič.'),
 ('Graetzův můstek, sinus s amplitudou $12', [
  r'<b>Kladná půlvlna:</b> proud jde přes jednu diodu do zátěže a druhou zpět. Dvě diody v sérii.',
  r'<b>Záporná půlvlna:</b> vede druhá dvojice, zátěží teče proud stejným směrem (dvoucestné usměrnění).',
  r'<b>Maximum:</b> $12-2\cdot0{,}7=10{,}6\ \text{V}$.'],
  r'Odečíst jen $0{,}7\ \text{V}$, jako u jednocestného usměrňovače.'),
 ('Diodové AND: $R=800\\ \\Omega$ z $+5', [
  r'<b>Zapojení AND:</b> katody na vstupech, anody spojené ve výstupu, rezistor z $+5\ \text{V}$ na výstup.',
  r'<b>$U_A=0$:</b> dioda $D_A$ je propustně (anoda vytažená k 5 V přes R, katoda na 0), vede a drží výstup na $0+0{,}7=0{,}7\ \text{V}$.',
  r'<b>$D_B$:</b> anoda $0{,}7\ \text{V}$, katoda $5\ \text{V}$, závěrný směr, nevede.',
  r'<b>Proud rezistorem:</b> $I_R=\dfrac{5-0{,}7}{800}=5{,}375\ \text{mA}$, celý teče do vstupu A.'],
  r'Napsat $U_C=0$. Na vedoucí diodě je $0{,}7\ \text{V}$, výstup je o ně výš než nejnižší vstup.'),
]

NEW = [
 dict(lvl=2, src='typ zk. 1/2023 #5, 2/2023 #5, 2025 #5',
      q=r'Jednocestný usměrňovač: zdroj $u_{in}=5\sin(2\pi t)\ \text{V}$, dioda v sérii, zátěž $R_z$. Dioda: $U_F=0{,}7\ \text{V}$, průrazné napětí $10\ \text{V}$. (a) Nakreslete $u_{z}(t)$ a určete maximum. (b) Co se změní, když paralelně k $R_z$ připojíte velký filtrační kondenzátor $C_f$?',
      hint=r'Dioda vede jen tehdy, když je vstup víc než $0{,}7\ \text{V}$ nad výstupem.',
      res=r'(a) půlvlny s vrcholem $4{,}3\ \text{V}$, záporná část 0; (b) výstup se vyhladí na zhruba $4{,}3\ \text{V}$ s malým zvlněním.',
      steps=[r'<b>Kladná půlvlna:</b> dioda vede, pokud $u_{in}\gt0{,}7\ \text{V}$. Pak $u_z=u_{in}-0{,}7$, vrchol $5-0{,}7=4{,}3\ \text{V}$.',
             r'<b>Pod $0{,}7\ \text{V}$ a v záporné půlvlně</b> je dioda zavřená, $u_z=0$. Na diodě je v závěrném směru až $-5\ \text{V}$, což je méně než průrazných $10\ \text{V}$, takže průraz nenastane.',
             r'<b>Graf:</b> kopečky výšky $4{,}3\ \text{V}$ o něco užší než půlperiody (začínají a končí při $0{,}7\ \text{V}$ vstupu), mezi nimi nula.',
             r'<b>S $C_f$:</b> kondenzátor se nabije na vrchol $4{,}3\ \text{V}$. Když vstup klesne, dioda se zavře a $C_f$ se pomalu vybíjí do $R_z$ ($\tau=R_zC_f$ je mnohem delší než perioda).',
             r'<b>Výsledek:</b> téměř stejnosměrné napětí kolem $4{,}3\ \text{V}$ s pilovitým zvlněním. Dioda teď vede jen krátce na vrcholech.'],
      pozor=r'Nakreslit výstup i v záporné půlvlně (zápornou půlvlnu „otočit“). To dělá až Graetzův můstek, jednocestný usměrňovač ji zahodí.'),
]

CHYBY = [
 (r'Grafická metoda, $U_i=3\ \text{V}$, $R_i=200\ \Omega$. Student: „$I_D=U_i/R_i=15\ \text{mA}$.“ (skutečná písemka 2017/18)',
  r'$15\ \text{mA}$ je jen bod přímky na ose proudu (dioda nahrazená zkratem). Pracovní bod je <b>průsečík</b> přímky s charakteristikou, kde je na diodě asi $1{,}5\ \text{V}$: $I_D\approx7{,}6\ \text{mA}$.'),
 (r'Diodové OR, $U_A=5\ \text{V}$, $U_B=0$, $R=2150\ \Omega$ na zem. Student: „$U_C=5\ \text{V}$, výstup je log. 1.“',
  r'Logická hodnota je správně, ale napětí ne: na vedoucí diodě zůstane $0{,}7\ \text{V}$, $U_C=4{,}3\ \text{V}$ a $I_R=2\ \text{mA}$. V zadání se ptají na čísla.'),
 (r'Zenerka $U_Z=6{,}2\ \text{V}$, zdroj $9\ \text{V}$, $R=1\ \text{k}\Omega$, zátěž $R_z=1\ \text{k}\Omega$. Student: výstup $6{,}2\ \text{V}$.',
  r'Bez Zenerky by na zátěži byl dělič $9\cdot\frac12=4{,}5\ \text{V}\lt6{,}2\ \text{V}$, dioda do průrazu nejde a nevede. Výstup je $4{,}5\ \text{V}$. Stabilizace funguje jen při dost velkém $R_z$.'),
]

PAPIR = [
 r'U každé diody rozhodnutí „vede / nevede“ s důvodem (porovnání napětí anody a katody).',
 r'U grafické metody Théveninův zdroj ($U_i$, $R_i$), oba body přímky a vyznačený průsečík v grafu ze zadání.',
 r'U sinusového vstupu výstupní průběh zakreslený do stejného grafu, s vyznačenými úrovněmi ($U_m-0{,}7$, $\pm0{,}7$ …).',
]
