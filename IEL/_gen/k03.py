STEPS = [
 ('Voltmetr 2 V, $R_V=20', [
  r'<b>Zvětšení rozsahu:</b> $n=\dfrac{20}{2}=10$. Na přístroji smí být nejvýš $2\ \text{V}$, zbylých $18\ \text{V}$ musí být na předřadníku.',
  r'<b>Proud při plné výchylce:</b> $I=\dfrac{2\ \text{V}}{20\ \text{k}\Omega}=0{,}1\ \text{mA}$. Stejný proud teče předřadníkem (série).',
  r'<b>Předřadník:</b> $R_p=\dfrac{18\ \text{V}}{0{,}1\ \text{mA}}=180\ \text{k}\Omega$, tedy vzorec $R_p=R_V(n-1)$.',
  r'<b>Kontrola:</b> celý voltmetr má $200\ \text{k}\Omega$, při $20\ \text{V}$ teče $0{,}1\ \text{mA}$ ✓.'],
  r'$R_p=nR_V=200\ \text{k}\Omega$. Pak by celkový odpor byl $220\ \text{k}\Omega$ a rozsah $22\ \text{V}$.'),
 ('Vstup 0–50 V, přístroj 0–500 mV', [
  r'<b>Náčrt:</b> dělič $R_1$ (nahoře) a $R_2$ (dole), přístroj paralelně k $R_2$. Vnitřní odpor přístroje se zanedbává (je velký).',
  r'<b>Poměr děliče:</b> při $50\ \text{V}$ na vstupu má být na $R_2$ právě $0{,}5\ \text{V}$: $\dfrac{R_2}{R_1+R_2}=\dfrac{0{,}5}{50}=\dfrac{1}{100}$.',
  r'<b>Vstupní odpor</b> zapojení je $R_1+R_2=1\ \text{M}\Omega$.',
  r'<b>Dosaď:</b> $R_2=\dfrac{1\ \text{M}\Omega}{100}=10\ \text{k}\Omega$, $R_1=1\ \text{M}\Omega-10\ \text{k}\Omega=990\ \text{k}\Omega$.'],
  r'Napsat $R_1:R_2=1:100$ a $R_2=1\ \text{M}\Omega/101$. Poměr $1/100$ je mezi $R_2$ a <b>součtem</b> $R_1+R_2$.'),
 ('Přístroj 0–2 V s vnitřním odporem $R_V=100', [
  r'<b>Tady přístroj není ideální</b>: jeho $R_V$ je dolní částí děliče, předřadník horní.',
  r'<b>$n=20/2=10$</b>, na předřadníku $18\ \text{V}$, na přístroji $2\ \text{V}$, poměr $9:1$.',
  r'<b>$R_p=9R_V=900\ \text{k}\Omega$</b> (vzorec $R_V(n-1)$).',
  r'<b>Vstupní odpor</b> celého zapojení: $R_p+R_V=1\ \text{M}\Omega$.'],
  None),
 ('$R_A=0{,}5\\ \\Omega$, $R_V=2', [
  r'<b>Dvě zapojení V-A metody.</b> (1) Voltmetr přímo na $R_x$, ampérmetr před nimi: ampérmetr měří i proud voltmetru, naměříš $R_x\|R_V$. (2) Ampérmetr přímo k $R_x$, voltmetr přes oba: voltmetr měří i úbytek na ampérmetru, naměříš $R_x+R_A$.',
  r'<b>Zapojení (1):</b> $R_x\|R_V=\dfrac{10\cdot2\cdot10^6}{2\cdot10^6+10}\approx9{,}99995\ \Omega$, relativní chyba $\approx-\dfrac{R_x}{R_V}=-5\cdot10^{-6}$.',
  r'<b>Zapojení (2):</b> $R_x+R_A=10{,}5\ \Omega$, chyba $+\dfrac{R_A}{R_x}=+5\ \%$.',
  r'<b>Pravidlo:</b> malé odpory měř zapojením (1), velké (2). Hranice je $\sqrt{R_AR_V}=\sqrt{0{,}5\cdot2\cdot10^6}=1\ \text{k}\Omega$. $10\ \Omega$ je hluboko pod ní.'],
  r'Zaměnit, které zapojení měří $R_x+R_A$. Ampérmetr „uvnitř“ (přímo v sérii s $R_x$, voltmetr přes oba) přičítá $R_A$.'),
 ('Voltmetr má rozsah $1\\ \\text{V}$ a $R_V=10', [
  r'<b>$n=100/1=100$.</b> Na přístroji $1\ \text{V}$, na předřadníku $99\ \text{V}$.',
  r'<b>Proud plné výchylky:</b> $1\ \text{V}/10\ \text{k}\Omega=0{,}1\ \text{mA}$.',
  r'<b>$R_p=99\ \text{V}/0{,}1\ \text{mA}=990\ \text{k}\Omega$</b> $=R_V(n-1)$.'],
  r'$R_p=nR_V=1\ \text{M}\Omega$, pak by byl rozsah $101\ \text{V}$.'),
 ('Ampérmetr má rozsah $1\\ \\text{mA}$ a $R_A=100', [
  r'<b>Bočník je paralelně</b> k ampérmetru a odvede přebytečný proud. Oba mají stejné napětí.',
  r'<b>Při plném rozsahu</b> teče přístrojem $1\ \text{mA}$, napětí na něm $U=1\ \text{mA}\cdot100\ \Omega=0{,}1\ \text{V}$.',
  r'<b>Bočníkem</b> teče zbytek $1000-1=999\ \text{mA}$.',
  r'<b>$R_b=\dfrac{0{,}1\ \text{V}}{0{,}999\ \text{A}}=0{,}1001\ \Omega$</b> $=\dfrac{R_A}{n-1}$ pro $n=1000$.'],
  r'$R_b=R_A/n=0{,}1\ \Omega$. Rozdíl je malý, ale ve zkoušce je to špatně odvozený vzorec. Bočník nese $n-1$ dílů proudu, ne $n$.'),
 ('Na $R_2$ měříš voltmetrem s $R_V=1', [
  r'<b>Bez voltmetru:</b> dělič 1:1, $U_2=5\ \text{V}$ (skutečná hodnota).',
  r'<b>Voltmetr je rezistor</b> $R_V$ paralelně k $R_2$: $R_2\|R_V=\dfrac{100\cdot1000}{1100}=90{,}9\ \text{k}\Omega$.',
  r'<b>Naměřené napětí:</b> $U=10\cdot\dfrac{90{,}9}{100+90{,}9}=4{,}762\ \text{V}$.',
  r'<b>Relativní chyba:</b> $\delta=\dfrac{4{,}762-5}{5}=-4{,}76\ \%$. Záporná: voltmetr obvod zatěžuje, měří vždy méně.'],
  r'Spočítat chybu jako $R_2/R_V=10\ \%$. Odhad $R/R_V$ platí jen pro zdroj s vnitřním odporem $R$; tady je vnitřní odpor $R_1\|R_2=50\ \text{k}\Omega$, $\frac{50}{1050}=4{,}76\ \%$ ✓.'),
 ('V-A metodou naměříš $5', [
  r'<b>Ohmův zákon:</b> $R=\dfrac{U}{I}=\dfrac{5}{0{,}01}=500\ \Omega$.',
  r'<b>Chyba metody:</b> měří-li voltmetr přímo na $R$, ampérmetr započítá i proud voltmetru (výsledek $R\|R_V$, menší).',
  r'<b>Měří-li ampérmetr přímo</b> proud $R$, voltmetr započítá úbytek na ampérmetru (výsledek $R+R_A$, větší).',
  r'<b>Volba:</b> pro $500\ \Omega$ porovnej s $\sqrt{R_AR_V}$; menší odpor → voltmetr přímo na $R$.'],
  None),
 ('Vstup $0$–$50\\ \\text{V}$, přístroj $0$–$2', [
  r'<b>Poměr:</b> $\dfrac{R_2}{R_1+R_2}=\dfrac{2}{50}=0{,}04$.',
  r'<b>Součet</b> $R_1+R_2=1\ \text{M}\Omega$ (vstupní odpor).',
  r'<b>$R_2=0{,}04\cdot1\ \text{M}\Omega=40\ \text{k}\Omega$</b>, $R_1=960\ \text{k}\Omega$.',
  r'<b>Kontrola:</b> při $50\ \text{V}$ teče $50\ \mu\text{A}$, na $R_2$ je $40\text{k}\cdot50\mu=2\ \text{V}$ ✓.'],
  None),
]

NEW = [
 dict(lvl=2, src='typ zk. 2025 #1',
      q=r'Přístroj s rozsahem $0$–$200\ \text{mV}$ a vstupním odporem $R_V=1\ \text{M}\Omega$ (už nezanedbatelný) chceš použít pro $0$–$20\ \text{V}$ děličem $R_1$, $R_2$ tak, aby vstupní odpor celého zapojení byl $10\ \text{M}\Omega$. Urči $R_1$, $R_2$.',
      hint=r'Dolní část děliče je $R_2\|R_V$. Nejdřív spočítej, kolik musí být ta kombinace, pak z ní $R_2$.',
      res=r'$R_1=9{,}9\ \text{M}\Omega$, $R_2\|R_V=100\ \text{k}\Omega$, tedy $R_2=111{,}1\ \text{k}\Omega$.',
      steps=[r'<b>Dolní část děliče</b> je teď $R_d=R_2\|R_V$. Poměr $\dfrac{R_d}{R_1+R_d}=\dfrac{0{,}2}{20}=\dfrac1{100}$, vstupní odpor $R_1+R_d=10\ \text{M}\Omega$.',
             r'<b>$R_d=100\ \text{k}\Omega$</b>, $R_1=9{,}9\ \text{M}\Omega$ (stejně jako v zadání 2025).',
             r'<b>$R_2$ z paralelní kombinace:</b> $\dfrac1{R_2}=\dfrac1{R_d}-\dfrac1{R_V}=\dfrac1{100\text{k}}-\dfrac1{1000\text{k}}=\dfrac{9}{1000\text{k}}$, $R_2=111{,}1\ \text{k}\Omega$.',
             r'<b>Kontrola:</b> $111{,}1\|1000=\frac{111{,}1\cdot1000}{1111{,}1}=100\ \text{k}\Omega$ ✓.'],
      pozor=r'Spočítat $R_2=100\ \text{k}\Omega$ a vstupní odpor přístroje ignorovat, i když zadání říká, že zanedbatelný není.'),
]

CHYBY = [
 (r'Ampérmetr $10\ \text{mA}$, $R_A=5\ \Omega$, chceme rozsah $1\ \text{A}$. Student: bočník $R_b=R_A(n-1)=5\cdot99=495\ \Omega$ do série.',
  r'Pro ampérmetr se dává <b>bočník paralelně</b> a $R_b=\frac{R_A}{n-1}=\frac{5}{99}=0{,}0505\ \Omega$. Vzorec $R_V(n-1)$ do série patří k předřadníku voltmetru.'),
 (r'Voltmetr $R_V=10\ \text{M}\Omega$ měří napětí na $R_2=10\ \text{k}\Omega$ děliče $R_1=R_2$. Student: „Voltmetr ovlivní měření o 50 %.“',
  r'Zátěž voltmetru závisí na poměru $R_V$ k vnitřnímu odporu měřeného místa ($R_1\|R_2=5\ \text{k}\Omega$). Chyba $\approx-\frac{5\text{k}}{10\text{M}}=-0{,}05\ \%$, ne 50 %.'),
 (r'Dělič pro vstup $0$–$10\ \text{V}$ a přístroj $0$–$1\ \text{V}$, vstupní odpor $1\ \text{M}\Omega$. Student: $R_1=100\ \text{k}\Omega$, $R_2=900\ \text{k}\Omega$.',
  r'Prohodil horní a dolní rezistor. Přístroj je paralelně k $R_2$ a na něm má být jen desetina: $R_2=100\ \text{k}\Omega$, $R_1=900\ \text{k}\Omega$. Kontrola: při $10\ \text{V}$ je na $R_2$ $10\cdot\frac{100}{1000}=1\ \text{V}$ ✓.'),
]

PAPIR = [
 r'Náčrt zapojení: kam je připojen přístroj (paralelně k $R_2$ / do série) a kde je předřadník nebo bočník.',
 r'Rovnice poměru děliče a rovnice vstupního odporu zvlášť, z nich $R_1$, $R_2$.',
 r'Výsledné odpory s jednotkou a kontrola: při maximálním vstupu je na přístroji přesně jeho rozsah.',
]
