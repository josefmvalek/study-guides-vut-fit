STEPS = [
 ('$R_2=4\\ \\text{k}\\Omega$ v sérii. Kolik je $U_2$', [
  r'<b>Poznej zapojení.</b> Jediná smyčka, oběma rezistory teče tentýž proud $I$. Sériové odpory se sčítají: $R=R_1+R_2=1+4=5\ \text{k}\Omega$.',
  r'<b>Proud z Ohmova zákona:</b> $I=\dfrac{U}{R}=\dfrac{10\ \text{V}}{5\ \text{k}\Omega}=2\ \text{mA}$. Počítej v kΩ a mA, pak V vychází samo.',
  r'<b>Napětí na $R_2$:</b> $U_2=R_2I=4\ \text{k}\Omega\cdot2\ \text{mA}=8\ \text{V}$.',
  r'<b>Totéž vzorcem děliče:</b> $U_2=U\dfrac{R_2}{R_1+R_2}=10\cdot\dfrac45=8\ \text{V}$ ✓.',
  r'<b>Kontrola II. KZ:</b> $U_1+U_2=2+8=10\ \text{V}=U$ ✓. Na větším odporu je větší napětí.'],
  r'Do čitatele děliče dát $R_1$ místo odporu, na kterém napětí hledáš. Vyšlo by $2\ \text{V}$, což je napětí na $R_1$.'),
 ('Dělič proudu: $I=6\\ \\text{mA}$', [
  r'<b>Paralelní větve mají stejné napětí.</b> Celkový odpor $R_1\|R_2=\dfrac{1\cdot2}{1+2}=\dfrac23\ \text{k}\Omega$.',
  r'<b>Napětí na dvojici:</b> $U=I\cdot(R_1\|R_2)=6\ \text{mA}\cdot\tfrac23\ \text{k}\Omega=4\ \text{V}$.',
  r'<b>Proudy větvemi:</b> $I_1=U/R_1=4/1=4\ \text{mA}$, $I_2=U/R_2=4/2=2\ \text{mA}$.',
  r'<b>Vzorec děliče proudu</b> dá totéž přímo: $I_1=I\dfrac{R_2}{R_1+R_2}=6\cdot\dfrac23=4\ \text{mA}$. Pozor, v čitateli je <b>druhý</b> odpor.',
  r'<b>Kontrola I. KZ:</b> $4+2=6\ \text{mA}$ ✓. Menším odporem teče víc.'],
  r'Napsat $I_1=I\frac{R_1}{R_1+R_2}=2\ \text{mA}$, tedy vzorec děliče napětí. U proudu je v čitateli odpor <b>té druhé</b> větve.'),
 ('zatížíme $R_z=10\\ \\text{k}\\Omega$ paralelně', [
  r'<b>Bez zátěže</b> je to obyčejný dělič 1:1: $U_2=12\cdot\dfrac{10}{20}=6\ \text{V}$.',
  r'<b>Se zátěží</b> je dolní část dvojice $R_2\|R_z=\dfrac{10\cdot10}{20}=5\ \text{k}\Omega$. Zátěž je paralelně k $R_2$, takže je počítej spolu.',
  r'<b>Nový dělič:</b> $U_2=12\cdot\dfrac{5}{10+5}=4\ \text{V}$.',
  r'<b>Kontrola proudy:</b> z horního rezistoru teče $(12-4)/10=0{,}8\ \text{mA}$, dole $4/10+4/10=0{,}8\ \text{mA}$ ✓.',
  r'<b>Závěr:</b> zátěž dělič „změkčí“, napětí kleslo o třetinu. Proto se dělič navrhuje s $R_z\gg R_2$, nebo se počítá se zátěží (kap. 3).'],
  r'Spočítat $U_2$ ze vzorce děliče s původním $R_2$, i když je k němu paralelně zátěž. Vyšlo by stále $6\ \text{V}$.'),
 ('$U_{BE}=0{,}7\\ \\text{V}$. Proud báze?', [
  r'<b>Obvod báze:</b> zdroj $U_1$, rezistor $R_B$ a přechod báze-emitor (emitor na zemi). Jedna smyčka.',
  r'<b>II. KZ:</b> $U_1=R_BI_B+U_{BE}$. Otevřený přechod BE se chová jako zdroj $0{,}7\ \text{V}$.',
  r'<b>Napětí na $R_B$:</b> $U_{RB}=5-0{,}7=4{,}3\ \text{V}$.',
  r'<b>Proud:</b> $I_B=\dfrac{4{,}3\ \text{V}}{10\ \text{k}\Omega}=0{,}43\ \text{mA}=430\ \mu\text{A}$.'],
  r'Zapomenout odečíst $U_{BE}$ a napsat $5/10\text{k}=0{,}5\ \text{mA}$. Rezistor má na sobě jen to, co zbude po přechodu.'),
 ('Řetěz R-2R: zdroj $U_0=-4', [
  r'<b>Začni od konce</b>, kde je všechno známé. V uzlu C jsou na zem dva odpory $2R$ paralelně: $2R\|2R=R$.',
  r'<b>O uzel dříve:</b> z B vede $R$ do C a za C je vidět $R$, celkem $R+R=2R$. Paralelně s $2R$ z B na zem: zase $R$.',
  r'<b>Stejně v A:</b> doprava $R+R=2R$, paralelně $2R$, opět $R$. Z každého uzlu tedy „vidíš“ doprava $R$.',
  r'<b>Dělič od zdroje:</b> $U_0$, sériový $R$ a uzel A, za kterým je $R$. Dělič 1:1: $U_A=\dfrac{U_0}{2}=-2\ \text{V}$.',
  r'<b>Uzel B:</b> z A přes $R$ do B, za B je $R$ (zbytek žebříku). Opět 1:1: $U_B=\dfrac{U_A}{2}=-1\ \text{V}$. Stejně $U_C=-0{,}5\ \text{V}$.',
  r'<b>Kontrola v uzlu B</b> (I. KZ, kΩ a mA): z A přitéká $\frac{-2-(-1)}{1}=-1$, odtéká na zem $\frac{-1}{2}=-0{,}5$ a do C $\frac{-1-(-0{,}5)}{1}=-0{,}5$. $-1=-0{,}5-0{,}5$ ✓.'],
  r'Počítat $U_B$ děličem přímo ze zdroje $U_0$. Každý uzel se půlí vůči <b>předchozímu uzlu</b>, ne vůči zdroji.'),
 ('Rezistor $470\\ \\Omega$ je na výkon', [
  r'<b>Výkon na rezistoru</b> má tři tvary: $P=UI=\dfrac{U^2}{R}=RI^2$. Vyber ten, kde neznáš jen jednu veličinu.',
  r'<b>Napětí:</b> $U^2=PR=0{,}25\cdot470=117{,}5\ \text{V}^2$, $U_{max}=\sqrt{117{,}5}=10{,}84\ \text{V}$.',
  r'<b>Proud:</b> $I=U/R=10{,}84/470=23{,}1\ \text{mA}$ (nebo $\sqrt{P/R}$).',
  r'<b>Kontrola:</b> $UI=10{,}84\cdot0{,}0231=0{,}250\ \text{W}$ ✓.'],
  r'Napsat $U=P\cdot R=117{,}5\ \text{V}$. Jednotky: W·Ω je V², musíš odmocnit.'),
 ('Do uzlu přitékají proudy $2', [
  r'<b>I. Kirchhoffův zákon:</b> součet proudů do uzlu = součet proudů z uzlu (náboj se v uzlu nehromadí).',
  r'<b>Dosaď:</b> do uzlu $2+5=7\ \text{mA}$, z uzlu $1+I_x$.',
  r'<b>Vyřeš:</b> $7=1+I_x$, $I_x=6\ \text{mA}$. Kladné číslo: $I_x$ opravdu odtéká, jak bylo zakresleno.'],
  None),
 ('Tři rezistory $6\\ \\text{k}\\Omega$ paralelně', [
  r'<b>Zjednoduš paralelní skupinu:</b> $n$ stejných odporů paralelně je $R/n$: $6/3=2\ \text{k}\Omega$.',
  r'<b>Celkový odpor:</b> v sérii s $1\ \text{k}\Omega$, tedy $R=3\ \text{k}\Omega$.',
  r'<b>Celkový proud:</b> $I=9\ \text{V}/3\ \text{k}\Omega=3\ \text{mA}$.',
  r'<b>Napětí na skupině:</b> $U_p=2\ \text{k}\Omega\cdot3\ \text{mA}=6\ \text{V}$ (na sériovém $1\ \text{k}\Omega$ zbývají $3\ \text{V}$, součet $9$ ✓).',
  r'<b>Proud každou větví:</b> $6\ \text{V}/6\ \text{k}\Omega=1\ \text{mA}$. Kontrola $3\times1=3\ \text{mA}$ ✓.'],
  None),
 ('Ze zdroje $12\\ \\text{V}$ vede $R_1=200', [
  r'<b>Co je kde:</b> $R_1$ je v sérii se zdrojem, $R_2$ a $R_3$ jsou oba mezi A a zemí, tedy paralelně.',
  r'<b>Sluč je:</b> $R_2\|R_3=\dfrac{600\cdot300}{900}=200\ \Omega$.',
  r'<b>Dělič:</b> $U_A=12\cdot\dfrac{200}{200+200}=6\ \text{V}$.',
  r'<b>Proudy:</b> $I_1=\dfrac{12-6}{200}=30\ \text{mA}$, $I_2=\dfrac{6}{600}=10\ \text{mA}$, $I_3=\dfrac{6}{300}=20\ \text{mA}$.',
  r'<b>Kontrola I. KZ v A:</b> $30=10+20$ ✓.'],
  r'Spočítat $U_A$ děličem jen z $R_1$ a $R_2$ ($12\cdot\frac{600}{800}=9\ \text{V}$) a $R_3$ vynechat.'),
 ('Wheatstoneův můstek', [
  r'<b>Dvě nezávislé větve</b> na stejném zdroji $U$. Každá je dělič.',
  r'<b>Napětí středů:</b> levý střed $U\dfrac{R_2}{R_1+R_2}$, pravý $U\dfrac{R_4}{R_3+R_4}$.',
  r'<b>Podmínka nuly:</b> $\dfrac{R_2}{R_1+R_2}=\dfrac{R_4}{R_3+R_4}$, po úpravě $\dfrac{R_1}{R_2}=\dfrac{R_3}{R_4}$ (stejné poměry horní:dolní).',
  r'<b>Dosaď:</b> $R_4=\dfrac{R_2R_3}{R_1}=\dfrac{200\cdot500}{100}=1000\ \Omega$.',
  r'<b>Kontrola</b> pro $U=3\ \text{V}$: levý střed $3\cdot\frac{200}{300}=2\ \text{V}$, pravý $3\cdot\frac{1000}{1500}=2\ \text{V}$ ✓.'],
  r'Prohodit poměr na $\frac{R_1}{R_2}=\frac{R_4}{R_3}$. Vyšlo by $250\ \Omega$ a most by vyvážený nebyl.'),
 ('Z $12\\ \\text{V}$ chceš na zátěži', [
  r'<b>(a) Proud zátěží</b> je dán požadovaným napětím: $I=5\ \text{V}/1\ \text{k}\Omega=5\ \text{mA}$. Stejný proud teče $R_1$.',
  r'<b>Napětí na $R_1$:</b> $12-5=7\ \text{V}$, tedy $R_1=7/5\text{m}=1{,}4\ \text{k}\Omega$.',
  r'<b>(b) Dolní část</b> je teď $R_2\|R_z=500\ \Omega$. Pro $5\ \text{V}$ potřebuje $10\ \text{mA}$, a ten teče i $R_1$: $R_1=7/10\text{m}=700\ \Omega$.',
  r'<b>(c) Proč $R_2$.</b> Když se zátěž změní (např. na $2\ \text{k}\Omega$), v (a) vyjde $12\cdot\frac{2}{3{,}4}=7{,}06\ \text{V}$, v (b) $12\cdot\frac{0{,}667}{1{,}367}=5{,}85\ \text{V}$. S $R_2$ se výstup mění méně.',
  r'<b>Cena:</b> zdroj dodává $10$ místo $5\ \text{mA}$, na $R_2$ se ztrácí výkon. To je obecný kompromis děliče.'],
  None),
]

NEW = [
 dict(lvl=2, src='typ půlsemestrálka',
      q=r'Ze zdroje $U=24\ \text{V}$ vede $R_1=2\ \text{k}\Omega$ do uzlu A. Z A jde $R_2=6\ \text{k}\Omega$ na zem a $R_3=1\ \text{k}\Omega$ do uzlu B, z B jde $R_4=2\ \text{k}\Omega$ na zem. Urči $U_A$, $U_B$ a proud $R_4$.',
      hint=r'Zjednodušuj odzadu: $R_3+R_4$, pak paralelně s $R_2$.',
      res=r'$U_A=12\ \text{V}$, $U_B=8\ \text{V}$, $I_4=4\ \text{mA}$.',
      steps=[r'<b>Odzadu:</b> $R_3+R_4=3\ \text{k}\Omega$ (sériově, stejný proud).',
             r'<b>Paralelně s $R_2$:</b> $6\|3=\dfrac{18}{9}=2\ \text{k}\Omega$. To je vše, co je za uzlem A.',
             r'<b>Dělič ze zdroje:</b> $U_A=24\cdot\dfrac{2}{2+2}=12\ \text{V}$.',
             r'<b>Druhý dělič</b> z A přes $R_3$, $R_4$: $U_B=12\cdot\dfrac{2}{1+2}=8\ \text{V}$.',
             r'<b>Proud $R_4$:</b> $8/2=4\ \text{mA}$. Kontrola v A: z $R_1$ přitéká $(24-12)/2=6$, odtéká $12/6=2$ do $R_2$ a $4$ do $R_3$ ✓.'],
      pozor=r'Počítat $U_B$ děličem přímo z $24\ \text{V}$. Dělič se uplatní dvakrát, jednou do A, jednou z A do B.'),
 dict(lvl=1,
      q=r'Žárovka $12\ \text{V}/6\ \text{W}$ se má svítit z $24\ \text{V}$. Jaký rezistor dáš do série a jaký výkon na něm bude?',
      res=r'$R=24\ \Omega$, $P_R=6\ \text{W}$.',
      steps=[r'<b>Jmenovitý proud žárovky:</b> $I=P/U=6/12=0{,}5\ \text{A}$.',
             r'<b>Rezistor musí „sníst“</b> zbylých $24-12=12\ \text{V}$ při stejném proudu: $R=12/0{,}5=24\ \Omega$.',
             r'<b>Výkon na rezistoru:</b> $P=UI=12\cdot0{,}5=6\ \text{W}$. Musí být dimenzovaný aspoň na $6\ \text{W}$, polovina energie se ztrácí v teple.'],
      pozor=r'Vybrat rezistor jen podle odporu. Obyčejný $0{,}25\ \text{W}$ rezistor by při $6\ \text{W}$ shořel.'),
]

CHYBY = [
 (r'$R_1=1\ \text{k}\Omega$ a $R_2=3\ \text{k}\Omega$ paralelně. Student: $R=\dfrac{1}{1}+\dfrac{1}{3}=1{,}33\ \text{k}\Omega$.',
  r'Sečetl převrácené hodnoty, ale zapomněl výsledek převrátit zpátky. $\frac1R=\frac11+\frac13=\frac43$, tedy $R=0{,}75\ \text{k}\Omega$. Rychlá kontrola: paralelní kombinace je vždy <b>menší</b> než nejmenší z odporů.'),
 (r'Dělič $U=10\ \text{V}$, $R_1=2\ \text{k}\Omega$ nahoře, $R_2=3\ \text{k}\Omega$ dole, hledá se $U_2$. Student: $U_2=10\cdot\frac{2}{5}=4\ \text{V}$.',
  r'V čitateli musí být odpor, na kterém napětí hledáš, tedy $R_2$: $U_2=10\cdot\frac35=6\ \text{V}$. Kontrola: na větším odporu je větší napětí.'),
 (r'Uzel: přitéká $3\ \text{mA}$, odtékají $1\ \text{mA}$ a $I_x$ (šipka ven). Student: $I_x=3+1=4\ \text{mA}$.',
  r'I. KZ: do uzlu $=$ z uzlu, $3=1+I_x$, takže $I_x=2\ \text{mA}$. Proudy se sčítají jen na stejné straně rovnice.'),
]

PAPIR = [
 r'Překreslené (zjednodušené) schéma s vyznačenými uzly a šipkami proudů a napětí.',
 r'U každého zjednodušení, co je sériově a co paralelně, a mezivýsledek ($R_2\|R_3=\dots$).',
 r'Výsledek s jednotkou a kontrola I. nebo II. KZ (jeden řádek, ale zachrání znaménko).',
]
