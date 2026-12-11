STEPS = [
 ('$I_B=40\\ \\mu\\text{A}$, $I_C=6', [
  r'<b>Proudový zesilovací činitel:</b> $\beta=\dfrac{I_C}{I_B}=\dfrac{6\ \text{mA}}{0{,}04\ \text{mA}}=150$.',
  r'<b>Emitorový proud</b> (I. KZ pro tranzistor): $I_E=I_B+I_C=6{,}04\ \text{mA}$.'],
  None),
 ('Hradlo NOR z příkladu 2, ale $U_A=U_B=5', [
  r'<b>Oba vstupy 5 V:</b> $I_B=\dfrac{5-0{,}7}{2400}=1{,}79\ \text{mA}$ do každé báze, oba tranzistory v saturaci.',
  r'<b>Výstup:</b> $U_C=U_{CE,sat}=0{,}2\ \text{V}$.',
  r'<b>Proud $R_C$:</b> $\dfrac{5-0{,}2}{2400}=2\ \text{mA}$, rozdělí se mezi oba sepnuté tranzistory (zhruba po 1 mA).',
  r'<b>Oba vstupy 0:</b> oba zavřené, $R_C$ neteče proud (výstup naprázdno), $U_C=5\ \text{V}$, $I_{RC}=0$.'],
  r'Myslet si, že při dvou sepnutých tranzistorech teče $R_C$ dvojnásobný proud. Proud omezuje $R_C$, ne počet tranzistorů.'),
 ('Stejné jako zk. 2025 #3b, ale $R_L=400', [
  r'<b>Proud báze</b> se nemění: $I_B=\dfrac{10-0{,}9}{20\text{k}+6\text{k}}=350\ \mu\text{A}$.',
  r'<b>Zatěžovací přímka:</b> $|U_{CE}|=U_{CC}-R_L|I_C|$, body $(10\ \text{V};0)$ a $(0;10/400=25\ \text{mA})$.',
  r'<b>Porovnej:</b> křivka $350\ \mu\text{A}$ leží v aktivní oblasti kolem $35\ \text{mA}$, ale přímka nedosáhne výš než $25\ \text{mA}$.',
  r'<b>Průsečík</b> je proto v saturační oblasti (strmá část vlevo): $|U_{CE}|\approx0{,}5\ \text{V}$, $I_C\approx23{,}5\ \text{mA}$.',
  r'<b>$I_E=I_C+I_B\approx23{,}9\ \text{mA}$.</b> Tranzistor je sepnutý jako spínač.'],
  r'Napsat $I_C=\beta I_B$ nebo odečíst $35\ \text{mA}$ z křivky. Přímka určuje, kolik proudu obvod vůbec pustí.'),
 ('Hradlo NAND: dva NPN v sérii', [
  r'<b>A = B = 1:</b> oba tranzistory sepnuté, cesta z výstupu na zem vede přes oba $U_{CE}$ v sérii.',
  r'<b>Výstup:</b> $U_C=0{,}2+0{,}2=0{,}4\ \text{V}$ (log. 0).',
  r'<b>Proud:</b> $I=\dfrac{5-0{,}4}{1000}=4{,}6\ \text{mA}$.',
  r'<b>Ostatní kombinace:</b> stačí jeden zavřený a cesta je přerušená, výstup $5\ \text{V}$. Funkce NAND.'],
  None),
 ('$I_B=40\\ \\mu\\text{A}$, $I_C=2{,}2', [
  r'<b>$\beta=\dfrac{2{,}2}{0{,}04}=55$</b>, $I_E=2{,}2+0{,}04=2{,}24\ \text{mA}$.'],
  None),
 ('$U_{CC}=5\\ \\text{V}$, $R_C=1\\ \\text{k}\\Omega$, $R_B=10', [
  r'<b>Proud báze:</b> $I_B=\dfrac{5-0{,}7}{10\ \text{k}\Omega}=0{,}43\ \text{mA}$.',
  r'<b>Kdyby byl aktivní:</b> $I_C=\beta I_B=43\ \text{mA}$.',
  r'<b>Maximum, které obvod pustí</b> (saturace): $I_{C,sat}=\dfrac{U_{CC}-U_{CE,sat}}{R_C}=\dfrac{4{,}8}{1\text{k}}=4{,}8\ \text{mA}$.',
  r'<b>Porovnej:</b> $43\gt4{,}8$, tranzistor je v <b>saturaci</b>, $I_C=4{,}8\ \text{mA}$, $U_{CE}=0{,}2\ \text{V}$.'],
  r'Napsat $I_C=43\ \text{mA}$ a dopočítat $U_{CE}=5-43=-38\ \text{V}$. Záporné $U_{CE}$ u NPN je signál, že předpoklad aktivního režimu neplatí.'),
 ('$R_B=1\\ \\text{M}\\Omega$ z $U_{CC}$ do báze', [
  r'<b>Proud báze:</b> $I_B=\dfrac{12-0{,}7}{1\ \text{M}\Omega}=11{,}3\ \mu\text{A}$.',
  r'<b>Předpokládej aktivní režim:</b> $I_C=\beta I_B=200\cdot11{,}3\ \mu\text{A}=2{,}26\ \text{mA}$.',
  r'<b>Napětí:</b> $U_{CE}=U_{CC}-R_CI_C=12-2{,}2\cdot2{,}26=7{,}03\ \text{V}$.',
  r'<b>Ověř předpoklad:</b> $U_{CE}=7\ \text{V}\gt0{,}2\ \text{V}$, aktivní režim platí. Pracovní bod $(7{,}03\ \text{V};\ 2{,}26\ \text{mA})$, blízko středu přímky, vhodné pro zesilovač.'],
  None),
 ('Navrhni $R_B$ pro spínání', [
  r'<b>Proud, který má spínač vést:</b> $I_{C,sat}=\dfrac{5-0{,}2}{470}=10{,}2\ \text{mA}$.',
  r'<b>Minimální proud báze:</b> $I_{B,min}=\dfrac{I_{C,sat}}{\beta}=0{,}102\ \text{mA}$; s dvojnásobnou rezervou $0{,}204\ \text{mA}$.',
  r'<b>Rezistor:</b> $R_B=\dfrac{3{,}3-0{,}7}{0{,}204\ \text{mA}}=12{,}7\ \text{k}\Omega$.',
  r'<b>Volba z řady:</b> <b>menší</b> hodnota, tedy $12\ \text{k}\Omega$ (dá víc proudu báze, rezerva se zvětší). $15\ \text{k}\Omega$ by rezervu snížila.'],
  r'Zaokrouhlit $R_B$ nahoru. U spínače se zaokrouhluje dolů, aby proud báze neklesl pod požadovanou rezervu.'),
]

NEW = [
 dict(lvl=2, src='typ zk. 2025 #3 a 2017/18 #2',
      q=r'NPN tranzistor, $U_{CC}=10\ \text{V}$, $R_C=200\ \Omega$, báze ze zdroje $U_1=5\ \text{V}$ přes $R_B=20\ \text{k}\Omega$, $U_{BE}=0{,}7\ \text{V}$, $\beta\approx100$ (charakteristiky lineární). Určete $I_B$, pracovní bod a režim. Co když $R_B=2\ \text{k}\Omega$?',
      hint=r'Nejdřív $I_B$ z obvodu báze, pak porovnej $\beta I_B$ s $I_{C,sat}$.',
      res=r'$I_B=215\ \mu\text{A}$, $I_C=21{,}5\ \text{mA}$, $U_{CE}=5{,}7\ \text{V}$ (aktivní). S $2\ \text{k}\Omega$: $I_B=2{,}15\ \text{mA}$, saturace, $I_C=49\ \text{mA}$.',
      steps=[r'<b>Obvod báze:</b> $I_B=\dfrac{5-0{,}7}{20\ \text{k}\Omega}=215\ \mu\text{A}$.',
             r'<b>Maximum kolektoru:</b> $I_{C,sat}=\dfrac{10-0{,}2}{200}=49\ \text{mA}$. Zatěžovací přímka $(10\ \text{V};0)$–$(0;50\ \text{mA})$.',
             r'<b>Aktivní režim?</b> $\beta I_B=21{,}5\ \text{mA}\lt49\ \text{mA}$, ano. $U_{CE}=10-200\cdot0{,}0215=5{,}7\ \text{V}$.',
             r'<b>$R_B=2\ \text{k}\Omega$:</b> $I_B=2{,}15\ \text{mA}$, $\beta I_B=215\ \text{mA}\gg49\ \text{mA}$. Saturace: $I_C=49\ \text{mA}$, $U_{CE}=0{,}2\ \text{V}$.',
             r'<b>V grafu:</b> průsečík přímky s křivkou pro dané $I_B$. V saturaci křivka nad přímkou „není“, bod sjede do strmé oblasti u osy proudu.'],
      pozor=r'Bez kontroly saturace napsat $I_C=215\ \text{mA}$ a $U_{CE}=-33\ \text{V}$.'),
]

CHYBY = [
 (r'PNP tranzistor, emitor na $+10\ \text{V}$, báze přes $R_1$ také na $+10\ \text{V}$. Student: $I_B=\frac{10-0{,}9}{R_B+R_1}$, tranzistor vede.',
  r'Báze a emitor mají stejný potenciál, $U_{EB}=0$, přechod není otevřený a tranzistor je zavřený. Teče jen zbytkový proud $I_{CES}$ (ve zk. 2025 #3a $4\ \text{nA}$). Vzorec pro $I_B$ platí jen ve druhé poloze přepínače.'),
 (r'Hradlo NOR se dvěma NPN, $U_A=5$, $U_B=0$. Student: „Výstup 0 V, protože tranzistor je zkrat.“',
  r'Sepnutý tranzistor v saturaci má $U_{CE}\approx0{,}2\ \text{V}$, výstup je $0{,}2\ \text{V}$ a proud $R_C$ se počítá z $5-0{,}2$. Opravující chce číslo podle zadaných hodnot.'),
 (r'$I_B=50\ \mu\text{A}$, $\beta=100$, $R_C=1\ \text{k}\Omega$, $U_{CC}=5\ \text{V}$. Student: $I_C=5\ \text{mA}$, $U_{CE}=0$.',
  r'$\beta I_B=5\ \text{mA}$, ale obvod pustí nejvýš $\frac{5-0{,}2}{1\text{k}}=4{,}8\ \text{mA}$. Tranzistor je (těsně) v saturaci: $I_C=4{,}8\ \text{mA}$, $U_{CE}=0{,}2\ \text{V}$, ne 0.'),
]

PAPIR = [
 r'Obvod báze zvlášť: $I_B$ z napětí na $R_B$ (s odečteným $U_{BE}$) a rozhodnutí, zda je přechod BE vůbec otevřený.',
 r'Zatěžovací přímka v grafu výstupních charakteristik s oběma body a vyznačeným průsečíkem s křivkou pro dané $I_B$.',
 r'Pojmenovaný režim (zavřený / aktivní / saturace) s důvodem a u hradla celá pravdivostní tabulka.',
]
