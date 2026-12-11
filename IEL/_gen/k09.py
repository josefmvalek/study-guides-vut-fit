STEPS = [
 ('Kolik tranzistorů má CMOS NAND se 3 vstupy', [
  r'<b>Každý vstup</b> ovládá jeden PMOS (horní síť) a jeden NMOS (dolní síť), tedy 2 tranzistory na vstup.',
  r'<b>NAND3:</b> dolní síť vede, když A·B·C = 1, tedy 3 NMOS v sérii. Horní síť je duální, 3 PMOS paralelně. Celkem 6.',
  r'<b>AND3:</b> CMOS stupeň vždy neguje, AND = NAND + invertor (2 tranzistory). Celkem 8.'],
  None),
 ('PMOS paralelně nahoře, NMOS v sérii dole, pak invertor', [
  r'<b>Dolní síť</b> (NMOS v sérii) stáhne výstup na 0, jen když vedou oba, tedy A = B = 1.',
  r'<b>Horní síť</b> (PMOS paralelně) vytáhne výstup na 1, když vede aspoň jeden, tedy A = 0 nebo B = 0. První stupeň je NAND.',
  r'<b>Invertor</b> obrátí: Q = AND.',
  r'<b>Tabulka</b> (A B → Q): 00 → 0, 01 → 0, 10 → 0, 11 → 1.'],
  r'Číst funkci podle horní sítě jako „paralelně = OR“. Funkce se čte z dolní (NMOS) sítě: série = AND, paralelně = OR, a pak se neguje.'),
 ('PMOS ($U_t=2\\ \\text{V}$) má source na +5 V', [
  r'<b>PMOS se otevírá zápornou</b> $U_{GS}$, když $U_{GS}\lt-|U_t|=-2\ \text{V}$.',
  r'<b>Hradlo 0 V:</b> $U_{GS}=0-5=-5\ \text{V}\lt-2\ \text{V}$, sepnutý.',
  r'<b>Hradlo 4 V:</b> $U_{GS}=4-5=-1\ \text{V}$, to je nad $-2\ \text{V}$, zavřený.'],
  r'Počítat $U_{GS}$ vůči zemi ($U_G=0$ → „0 V, nevede“). Rozhoduje napětí mezi gate a source a source PMOS je na $+5\ \text{V}$.'),
 ('Dolní síť: $N_A$ v sérii s paralelní dvojicí', [
  r'<b>Kdy dolní síť vede:</b> série = AND, paralelně = OR, takže $A\cdot(B+C)=1$.',
  r'<b>Výstup</b> je pak 0, tedy $Y=\overline{A(B+C)}$.',
  r'<b>Horní síť je duální:</b> série ↔ paralelně. $P_A$ <b>paralelně</b> se <b>sériovou</b> dvojicí $P_B$–$P_C$.',
  r'<b>Kontrola</b> pro A = 0: dolní síť nevede (přerušená na $N_A$), horní vede přes $P_A$, $Y=1$ ✓.'],
  None),
 ('Kolik tranzistorů má CMOS AND se dvěma vstupy', [
  r'<b>Jeden CMOS stupeň</b> realizuje jen negované funkce (NAND, NOR, AOI), protože vstup 1 zapíná NMOS a ten táhne k nule.',
  r'<b>AND2 = NAND2 (4 tranzistory) + invertor (2).</b> Celkem 6.'],
  None),
 ('Nahoře dva PMOS v sérii, dole dva NMOS paralelně', [
  r'<b>Dolní síť</b> paralelně: vede, když A = 1 nebo B = 1, výstup 0. První stupeň je NOR.',
  r'<b>Horní síť</b> v sérii vede jen pro A = B = 0, výstup 1 ✓ (duální).',
  r'<b>S invertorem</b>: OR. Tabulka 00 → 0, 01 → 1, 10 → 1, 11 → 1 (to bylo ve zk. 2/2023 #1).'],
  None),
 ('kapacitou zátěže $1\\ \\text{nF}$ přepíná', [
  r'<b>Dynamický příkon</b> CMOS: při každém cyklu se kapacita nabije a vybije, energie $CU^2$ za periodu. $P=CU^2f$.',
  r'<b>Dosaď:</b> $10^{-9}\cdot3{,}3^2\cdot10^6=10^{-3}\cdot10{,}89=10{,}9\ \text{mW}$.',
  r'<b>Důsledek:</b> snížení napájení z 5 na 3,3 V sníží příkon na $(3{,}3/5)^2=44\ \%$.'],
  r'Zapomenout napětí umocnit, nebo použít $\frac12CU^2f$. Polovina energie se ztratí při nabíjení a polovina při vybíjení, celkem $CU^2$ za cyklus.'),
 ('Navrhni CMOS hradlo pro $Q=\\overline{A+B\\cdot C}$', [
  r'<b>Dolní síť vede, když $A+BC=1$:</b> OR → paralelně, AND → série. Tedy $N_A$ paralelně se sérií $N_B$–$N_C$.',
  r'<b>Horní síť duálně:</b> $P_A$ v sérii s paralelní dvojicí $P_B\|P_C$.',
  r'<b>Kontrola</b> A = 0, B = 1, C = 0: dolní síť nevede ($N_A$ zavřený, série $N_B$–$N_C$ přerušená v $N_C$), horní vede ($P_A$ a $P_C$ sepnuté), $Q=1$. A $\overline{0+0}=1$ ✓.',
  r'<b>Celkem 6 tranzistorů</b>, bez invertoru, protože funkce je už negovaná.'],
  r'Navrhnout obě sítě stejně (obě paralelní). Horní síť musí vést přesně tehdy, když dolní nevede, jinak vznikne zkrat nebo plovoucí výstup.'),
]

NEW = [
 dict(lvl=2, src='typ zk. 2/2023 #1',
      q=r'CMOS hradlo: nahoře $P_A$ a $P_B$ paralelně, dole $N_A$ a $N_B$ v sérii, výstup X. Za ním druhý stupeň: nahoře $P_X$ v sérii s $P_C$, dole $N_X\|N_C$, výstup Q. Určete funkci Q(A, B, C) a hodnotu Q pro A = 1, B = 1, C = 0.',
      hint=r'Rozděl na dva stupně. První je NAND, druhý NOR se vstupy X a C.',
      res=r'$Q=\overline{\overline{AB}+C}=AB\cdot\overline C$; pro A = B = 1, C = 0 je Q = 1.',
      steps=[r'<b>První stupeň:</b> NMOS v sérii, PMOS paralelně → NAND: $X=\overline{AB}$.',
             r'<b>Druhý stupeň:</b> NMOS paralelně, PMOS v sérii → NOR: $Q=\overline{X+C}$.',
             r'<b>Dosaď a uprav de Morganem:</b> $Q=\overline{\overline{AB}+C}=AB\cdot\overline C$.',
             r'<b>A = 1, B = 1, C = 0:</b> $X=0$, $Q=\overline{0+0}=1$.',
             r'<b>Tranzistorů:</b> 4 + 4 = 8.'],
      pozor=r'Zapomenout, že každý stupeň neguje, a napsat $Q=AB+C$.'),
]

CHYBY = [
 (r'Horní síť dva PMOS paralelně, dolní dva NMOS v sérii. Student: „Paralelně je OR, takže hradlo je OR.“',
  r'Funkce se čte z dolní sítě, která výstup stahuje k nule: NMOS v sérii vedou pro A·B, výstup je $\overline{AB}$, tedy <b>NAND</b>. Paralelní PMOS jsou jen duální doplněk.'),
 (r'NMOS s $U_t=1\ \text{V}$, source na zemi, gate na $0{,}5\ \text{V}$. Student: „Na hradle je kladné napětí, tranzistor vede.“',
  r'NMOS vede až pro $U_{GS}\gt U_t$. $0{,}5\ \text{V}\lt1\ \text{V}$, kanál nevznikne, tranzistor je zavřený.'),
 (r'Student: „CMOS hradlo v klidu odebírá proud, protože jedna síť vždy vede.“',
  r'V klidu vede vždy jen jedna síť, a ta spojuje výstup s napájením nebo se zemí, ne napájení se zemí. Mezi $V_{dd}$ a GND cesta není, klidový proud je téměř nulový. Příkon vzniká hlavně při přepínání ($CU^2f$).'),
]

PAPIR = [
 r'Rozdělení schématu na stupně a u každého, které tranzistory jsou v sérii a které paralelně.',
 r'Celá pravdivostní tabulka pro všechny kombinace vstupů, ne jen pojmenovaná funkce.',
 r'U PMOS/NMOS napětí $U_{GS}$ vůči source a porovnání s $U_t$.',
]
