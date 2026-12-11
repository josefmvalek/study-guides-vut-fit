STEPS = [
 ('Zdroj má naprázdno 12 V, při odběru 2 A', [
  r'<b>Model:</b> skutečný zdroj = ideální $U_i$ v sérii s $R_i$. Svorkové napětí $U=U_i-R_iI$.',
  r'<b>Naprázdno</b> ($I=0$): $U_i=12\ \text{V}$.',
  r'<b>Pokles</b> o $1\ \text{V}$ při $2\ \text{A}$: $R_i=\dfrac{1}{2}=0{,}5\ \Omega$.',
  r'<b>Zkratový proud:</b> $I_k=\dfrac{U_i}{R_i}=24\ \text{A}$.'],
  r'Spočítat $R_i=11/2=5{,}5\ \Omega$ (to je odpor zátěže). $R_i$ se určuje z <b>poklesu</b> napětí.'),
 ('Jednocestný usměrňovač, $U_{ef}=6', [
  r'<b>Amplituda:</b> $U_m=\sqrt2\cdot6=8{,}49\ \text{V}$.',
  r'<b>Vrchol na kondenzátoru:</b> $8{,}49-0{,}7=7{,}8\ \text{V}$.',
  r'<b>Zvlnění:</b> kondenzátor dodává proud $I$ celou periodu $T=1/f=20\ \text{ms}$ (jednocestně): $\Delta U\approx\dfrac{IT}{C}=\dfrac{0{,}1\cdot0{,}02}{0{,}001}=2\ \text{V}$.',
  r'<b>Výstup</b> kolísá zhruba mezi $5{,}8$ a $7{,}8\ \text{V}$. Dvoucestný usměrňovač by zvlnění zmenšil na polovinu ($T/2$).'],
  r'Počítat se zvlněním z $2f=100\ \text{Hz}$ u jednocestného usměrňovače. Dobíjí se jen jednou za periodu.'),
 ('Boost měnič z 3,7 V', [
  r'<b>Zvyšující měnič:</b> $U_{out}=\dfrac{U_{in}}{1-D}$ ($D$ = střída spínače).',
  r'<b>Vyjádři $D$:</b> $1-D=\dfrac{3{,}7}{5}=0{,}74$, $D=0{,}26$ (26 %).'],
  None),
 ('Zdroj $U_i=9\\ \\text{V}$, $R_i=1\\ \\Omega$, zátěž $8', [
  r'<b>Proud:</b> $I=\dfrac{U_i}{R_i+R_z}=\dfrac{9}{9}=1\ \text{A}$.',
  r'<b>Napětí na zátěži:</b> $U=R_zI=8\ \text{V}$.',
  r'<b>Účinnost:</b> $\eta=\dfrac{P_z}{P_{celk}}=\dfrac{R_z}{R_i+R_z}=\dfrac89=88{,}9\ \%$.'],
  None),
 ('Zdroj $U_i=12\\ \\text{V}$, $R_i=2\\ \\Omega$. Největší výkon', [
  r'<b>Výkonové přizpůsobení:</b> maximum výkonu do zátěže pro $R_z=R_i=2\ \Omega$.',
  r'<b>Proud:</b> $12/4=3\ \text{A}$, výkon $P=R_zI^2=2\cdot9=18\ \text{W}=\dfrac{U_i^2}{4R_i}$.',
  r'<b>Účinnost</b> $\dfrac{R_z}{R_i+R_z}=50\ \%$: stejný výkon se ztrácí uvnitř zdroje.'],
  None),
 ('Zenerův stabilizátor: $U=9{,}6', [
  r'<b>Kontrola průrazu:</b> bez diody $9{,}6\cdot\frac{1000}{1100}=8{,}7\ \text{V}\gt5{,}1$, dioda stabilizuje.',
  r'<b>$I_R=\dfrac{9{,}6-5{,}1}{100}=45\ \text{mA}$.</b>',
  r'<b>Zátěž:</b> $5{,}1/1000=5{,}1\ \text{mA}$. <b>Dioda:</b> $45-5{,}1=39{,}9\ \text{mA}$ (výkon $5{,}1\cdot39{,}9\text{m}=0{,}2\ \text{W}$).'],
  None),
 ('Zdroj dává při $1\\ \\text{A}$ napětí $10', [
  r'<b>Dvě rovnice:</b> $10=U_i-R_i\cdot1$, $7{,}5=U_i-R_i\cdot3$.',
  r'<b>Odečti:</b> $2{,}5=2R_i\Rightarrow R_i=1{,}25\ \Omega$.',
  r'<b>Dosaď:</b> $U_i=10+1{,}25=11{,}25\ \text{V}$. Kontrola druhou rovnicí: $11{,}25-3{,}75=7{,}5$ ✓.'],
  None),
 ('Dva články $1{,}5\\ \\text{V}$ s $R_i=0{,}5', [
  r'<b>Série zdrojů:</b> napětí i vnitřní odpory se sčítají: $3\ \text{V}$, $1\ \Omega$.',
  r'<b>Proud:</b> $I=\dfrac{3}{1+5}=0{,}5\ \text{A}$.',
  r'<b>Na zátěži:</b> $5\cdot0{,}5=2{,}5\ \text{V}$ (půl voltu zůstane uvnitř článků).'],
  r'Sečíst napětí a vnitřní odpor nechat $0{,}5\ \Omega$.'),
]

CHYBY = [
 (r'Zdroj $U_i=5\ \text{V}$, $R_i=1\ \Omega$, zátěž $R_z=4\ \Omega$. Student: „Na zátěži je 5 V, proud $5/4=1{,}25\ \text{A}$.“',
  r'Vnitřní odpor je v sérii se zátěží: $I=\frac{5}{1+4}=1\ \text{A}$, na zátěži $4\ \text{V}$. Svorkové napětí je při odběru vždy menší než $U_i$.'),
 (r'Usměrňovač $U_{ef}=12\ \text{V}$, Graetzův můstek. Student: vrchol na kondenzátoru $12-0{,}7=11{,}3\ \text{V}$.',
  r'Dvě chyby: $12\ \text{V}$ je efektivní hodnota, amplituda je $12\sqrt2=17\ \text{V}$; a v můstku jsou v cestě dvě diody. Vrchol $\approx17-1{,}4=15{,}6\ \text{V}$.'),
 (r'Dva články $1{,}5\ \text{V}$, $R_i=0{,}5\ \Omega$ <b>paralelně</b>. Student: náhradní zdroj $3\ \text{V}$, $1\ \Omega$.',
  r'Paralelně zůstává napětí $1{,}5\ \text{V}$ a vnitřní odpor se zmenší na $0{,}25\ \Omega$ ($0{,}5\|0{,}5$). Sčítá se až v sérii.'),
]

PAPIR = [
 r'Náhradní schéma zdroje ($U_i$ v sérii s $R_i$) a zátěž, směr proudu.',
 r'U usměrňovače převod efektivní hodnota → amplituda a počet diod v cestě proudu.',
 r'U stabilizátoru ověření, že Zenerova dioda je v průrazu, a proudová bilance v uzlu.',
]
