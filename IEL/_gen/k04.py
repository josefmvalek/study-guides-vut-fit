STEPS = [
 ('Tři kondenzátory 3 µF sériově', [
  r'<b>Kondenzátory v sérii</b> se skládají jako odpory paralelně: $\dfrac1C=\dfrac1{C_1}+\dfrac1{C_2}+\dfrac1{C_3}$.',
  r'<b>Tři stejné:</b> $\dfrac1C=\dfrac33=1\ \mu\text{F}^{-1}$, tedy $C=1\ \mu\text{F}$ (obecně $C/n$).',
  r'<b>Proč:</b> v sérii nese každý stejný náboj $Q$ a napětí se sčítají, $U=Q/C_1+Q/C_2+Q/C_3$.'],
  r'Sečíst kapacity na $9\ \mu\text{F}$. Sčítají se jen paralelně.'),
 ('$R=10\\ \\text{k}\\Omega$, $C=47', [
  r'<b>Časová konstanta</b> RC článku: $\tau=RC$.',
  r'<b>Dosaď v základních jednotkách:</b> $10^4\ \Omega\cdot47\cdot10^{-6}\ \text{F}=0{,}47\ \text{s}$.',
  r'<b>Co znamená:</b> za $\tau$ se kondenzátor nabije na 63 %, za $5\tau\approx2{,}35\ \text{s}$ je prakticky nabitý.'],
  None),
 ('$R_1=2\\ \\text{k}\\Omega$ v sérii s cívkou $L=0{,}5', [
  r'<b>Pravidlo:</b> proud cívkou se nemění skokem. Před sepnutím byl $0$, takže v $0^+$ je cívka jako <b>rozpojení</b>.',
  r'<b>$t=0^+$:</b> proud teče $R_1$ a $R_2$ v sérii: $i=\dfrac{12}{2+6}=1{,}5\ \text{mA}$. Na cívce je napětí paralelního $R_2$: $u_L=6\ \text{k}\Omega\cdot1{,}5\ \text{mA}=9\ \text{V}$.',
  r'<b>$t\to\infty$:</b> ustálený stav, $u_L=L\,di/dt=0$, cívka je <b>zkrat</b> a zkratuje i $R_2$. $i=12/2\text{k}=6\ \text{mA}$, $u_L=0$.',
  r'<b>Časová konstanta:</b> cívka „vidí“ Théveninův odpor zbytku obvodu se zkratovaným zdrojem: $R_1\|R_2=\dfrac{2\cdot6}{8}=1{,}5\ \text{k}\Omega$. $\tau=\dfrac{L}{R}=\dfrac{0{,}5}{1500}=0{,}333\ \text{ms}$.'],
  r'Vzít do $\tau$ odpor $R_1+R_2$ nebo jen $R_1$. Odpor pro $\tau$ je vždy ten, který vidí cívka nebo kondenzátor se zkratovanými zdroji napětí.'),
 ('Kondenzátor 10 µF nabitý na 5 V připojíš', [
  r'<b>Zachovává se náboj</b>, ne energie: $Q=C_1U_1=10\ \mu\text{F}\cdot5\ \text{V}=50\ \mu\text{C}$.',
  r'<b>Po spojení</b> je to jeden kondenzátor $20\ \mu\text{F}$ se stejným nábojem: $U=\dfrac{50}{20}=2{,}5\ \text{V}$.',
  r'<b>Energie před:</b> $\tfrac12\cdot10\mu\cdot25=125\ \mu\text{J}$. <b>Po:</b> $\tfrac12\cdot20\mu\cdot6{,}25=62{,}5\ \mu\text{J}$.',
  r'<b>Polovina chybí:</b> přeměnila se na teplo v odporu vodičů (a vyzářila). Výsledek nezávisí na tom, jak malý odpor vodiče mají.'],
  r'Spočítat napětí ze zachování energie ($U=5/\sqrt2=3{,}54\ \text{V}$). Při spojení kondenzátorů se energie nezachovává, náboj ano.'),
 ('Kondenzátory $10\\ \\mu\\text{F}$ a $22', [
  r'<b>Paralelně</b> mají stejné napětí a náboje se sčítají: $Q=C_1U+C_2U$.',
  r'<b>Tedy $C=C_1+C_2=32\ \mu\text{F}$.</b>'],
  None),
 ('$C_1=2\\ \\mu\\text{F}$ a $C_2=4', [
  r'<b>Celková kapacita:</b> $C=\dfrac{C_1C_2}{C_1+C_2}=\dfrac{8}{6}=1{,}33\ \mu\text{F}$.',
  r'<b>Náboj</b> je v sérii na obou stejný: $Q=CU=1{,}33\ \mu\text{F}\cdot12\ \text{V}=16\ \mu\text{C}$.',
  r'<b>Napětí:</b> $U_1=Q/C_1=16/2=8\ \text{V}$, $U_2=16/4=4\ \text{V}$. Součet $12$ ✓.',
  r'<b>Pozoruj:</b> menší kapacita má větší napětí, poměr napětí je <b>obrácený</b> poměr kapacit (jako kdyby šlo o odpory $1/C$).'],
  r'Dělit napětí v poměru kapacit jako u rezistorů ($U_1=12\cdot\frac{2}{6}=4\ \text{V}$). Je to právě naopak.'),
 ('Kondenzátor $470\\ \\mu\\text{F}$ nabitý na $16', [
  r'<b>Energie v kondenzátoru:</b> $W=\tfrac12CU^2$.',
  r'<b>Dosaď:</b> $\tfrac12\cdot470\cdot10^{-6}\cdot16^2=\tfrac12\cdot470\cdot10^{-6}\cdot256=0{,}0602\ \text{J}=60{,}2\ \text{mJ}$.'],
  r'Zapomenout umocnit napětí nebo vynechat $\frac12$.'),
 ('Na cívce $L=10\\ \\text{mH}$ je po dobu', [
  r'<b>Rovnice cívky:</b> $u=L\dfrac{di}{dt}$. Při konstantním napětí roste proud lineárně.',
  r'<b>Změna proudu:</b> $\Delta i=\dfrac{U\,\Delta t}{L}=\dfrac{5\cdot0{,}002}{0{,}01}=1\ \text{A}$.',
  r'<b>Jednotky:</b> V·s/H = A ✓.'],
  None),
 ('Kondenzátor $10\\ \\mu\\text{F}$ nabíjíš konstantním proudem', [
  r'<b>Rovnice kondenzátoru:</b> $i=C\dfrac{du}{dt}$, při konstantním proudu $\Delta U=\dfrac{I\Delta t}{C}$.',
  r'<b>Dosaď:</b> $\Delta U=\dfrac{0{,}005\cdot0{,}01}{10^{-5}}=5\ \text{V}$.',
  r'<b>Průběh:</b> napětí roste lineárně (rampa). Tak pracuje integrátor s OZ (kap. 10).'],
  None),
 ('Spočítej $X_C$ kondenzátoru $1', [
  r'<b>Úhlová frekvence:</b> $\omega=2\pi f=2\pi\cdot1000=6283\ \text{rad/s}$.',
  r'<b>Kondenzátor:</b> $X_C=\dfrac1{\omega C}=\dfrac1{6283\cdot10^{-6}}=159{,}2\ \Omega$.',
  r'<b>Cívka:</b> $X_L=\omega L=6283\cdot0{,}01=62{,}8\ \Omega$.',
  r'<b>Trend:</b> $X_C\sim1/f$ (pro vysoké frekvence zkrat), $X_L\sim f$ (pro vysoké frekvence rozpojení).'],
  r'Dosadit $f$ místo $\omega$ (vyšlo by $X_C=1\ \text{k}\Omega$). Chybí $2\pi$.'),
]

NEW = [
 dict(lvl=2,
      q=r'Obvod: $U=10\ \text{V}$, sériově $R_1=1\ \text{k}\Omega$, pak uzel A, z A na zem $R_2=4\ \text{k}\Omega$ a paralelně k němu kondenzátor $C=10\ \mu\text{F}$ (vybitý). V $t=0$ zapneš zdroj. Urči $i(0^+)$, $u_C(\infty)$, $i(\infty)$ a $\tau$.',
      hint=r'V $0^+$ je vybitý kondenzátor zkrat, v ustáleném stavu rozpojení. Pro $\tau$ se ze svorek C dívej do obvodu se zkratovaným zdrojem.',
      res=r'$i(0^+)=10\ \text{mA}$, $u_C(\infty)=8\ \text{V}$, $i(\infty)=2\ \text{mA}$, $\tau=8\ \text{ms}$.',
      steps=[r'<b>$t=0^+$:</b> $u_C(0^+)=u_C(0^-)=0$, kondenzátor se chová jako zkrat a zkratuje i $R_2$. Proud ze zdroje $i=10/1\text{k}=10\ \text{mA}$, celý jde do C.',
             r'<b>$t\to\infty$:</b> $i_C=C\,du/dt=0$, kondenzátor je rozpojení. Zbývá dělič: $u_C=10\cdot\frac45=8\ \text{V}$, $i=10/5\text{k}=2\ \text{mA}$.',
             r'<b>$\tau$:</b> zdroj zkratuj, kondenzátor vidí $R_1\|R_2=0{,}8\ \text{k}\Omega$. $\tau=0{,}8\cdot10^3\cdot10\cdot10^{-6}=8\ \text{ms}$.',
             r'<b>Průběh:</b> $u_C(t)=8(1-e^{-t/8\,\text{ms}})\ \text{V}$, proud ze zdroje klesá z $10$ na $2\ \text{mA}$.'],
      pozor=r'Počítat $\tau$ s $R_1$ nebo s $R_1+R_2$. Kondenzátor vidí oba rezistory paralelně.'),
]

CHYBY = [
 (r'$C_1=1\ \mu\text{F}$ a $C_2=1\ \mu\text{F}$ v sérii. Student: $C=2\ \mu\text{F}$.',
  r'V sérii se sčítají převrácené hodnoty: $\frac1C=1+1$, $C=0{,}5\ \mu\text{F}$. Kapacity se pravidly chovají obráceně než odpory.'),
 (r'Cívka bez proudu, v $t=0$ sepnutí $U=10\ \text{V}$ přes $R=1\ \text{k}\Omega$. Student: $i(0^+)=10\ \text{mA}$, cívka je na začátku zkrat.',
  r'Proud cívkou se nemůže změnit skokem: $i(0^+)=i(0^-)=0$. Na začátku je cívka <b>rozpojení</b> (celé napětí je na ní), zkratem je až v ustáleném stavu, kdy $i=10\ \text{mA}$.'),
 (r'$X_C$ pro $C=10\ \mu\text{F}$ při $f=50\ \text{Hz}$. Student: $X_C=\omega C=2\pi\cdot50\cdot10^{-5}=3{,}14\cdot10^{-3}\ \Omega$.',
  r'Reaktance kondenzátoru je převrácená: $X_C=\frac{1}{\omega C}=\frac{1}{3{,}14\cdot10^{-3}}=318\ \Omega$. Kontrola smyslem: malý kondenzátor na nízké frekvenci má velkou reaktanci.'),
]

PAPIR = [
 r'Náčrt obvodu v $0^+$ (C jako zdroj napětí $u_C(0)$ nebo zkrat, L jako zdroj proudu nebo rozpojení) a v ustáleném stavu.',
 r'U sériových/paralelních C a L vzorec, ze kterého počítáš, a dosazení v základních jednotkách ($\mu$ jako $10^{-6}$).',
 r'U $\tau$ jaký odpor kondenzátor nebo cívka vidí (se zkratovanými zdroji).',
]
