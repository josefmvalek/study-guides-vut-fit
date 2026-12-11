STEPS = [
 ('Dělič $U_0=12\\ \\text{V}$, $R_1=R_2=2', [
  r'<b>$U_i$ = napětí naprázdno</b> na svorkách (na $R_2$), nic není připojené: dělič $U_i=12\cdot\dfrac{2}{2+2}=6\ \text{V}$.',
  r'<b>$R_i$:</b> zdroj napětí nahraď zkratem. Ze svorek pak vidíš $R_1$ a $R_2$ paralelně (oba končí na stejných dvou uzlech): $R_i=2\|2=1\ \text{k}\Omega$.',
  r'<b>Kontrola proudem nakrátko:</b> zkratuješ svorky, $R_2$ je vyřazený, $I_k=12/2\text{k}=6\ \text{mA}$. A $U_i/R_i=6/1=6\ \text{mA}$ ✓.'],
  r'Vzít $R_i=R_1+R_2=4\ \text{k}\Omega$. Po zkratování zdroje jsou $R_1$ a $R_2$ paralelně, ne v sérii.'),
 ('Stejný dělič zatížíš $R_z=2', [
  r'<b>Použij Thévenina z předchozí úlohy:</b> $U_i=6\ \text{V}$, $R_i=1\ \text{k}\Omega$. Zátěž je s $R_i$ v sérii.',
  r'<b>Proud:</b> $I=\dfrac{U_i}{R_i+R_z}=\dfrac{6}{1+2}=2\ \text{mA}$.',
  r'<b>Napětí na zátěži:</b> $U_z=R_zI=4\ \text{V}$.',
  r'<b>Kontrola bez Thévenina:</b> dole $R_2\|R_z=1\ \text{k}\Omega$, dělič $12\cdot\frac{1}{3}=4\ \text{V}$ ✓.'],
  None),
 ('$U_0=6\\ \\text{V}$, $R_1=200\\ \\Omega$, $R_3=300', [
  r'<b>Vyjmi diodu</b> (svorky pod $R_2$). Naprázdno $R_2$ nevede proud, takže na něm není úbytek.',
  r'<b>$U_i$</b> = napětí na $R_3$ z děliče $R_1$, $R_3$: $U_i=6\cdot\dfrac{300}{500}=3{,}6\ \text{V}$.',
  r'<b>$R_i$:</b> zkratuj $U_0$. Ze svorek: $R_2$ v sérii s $R_1\|R_3=\dfrac{200\cdot300}{500}=120\ \Omega$. $R_i=80+120=200\ \Omega$.',
  r'<b>Zatěžovací přímka</b> pro grafickou metodu: $(3{,}6\ \text{V};0)$ a $(0;\,3{,}6/200=18\ \text{mA})$.'],
  r'Přičíst $R_2$ do děliče pro $U_i$. Naprázdno jím neteče proud, do $U_i$ nepatří, do $R_i$ ano.'),
 ('$U_2$ otočený (+ dole)', [
  r'<b>Zem je spodní vodič.</b> Otočený zdroj $U_2$ má + dole, takže horní konec $R_2$ je na $-10\ \text{V}$.',
  r'<b>I. KZ pro uzel A</b> (proudy z větví do uzlu = proud do $R_3$): $\dfrac{10-U_A}{10}+\dfrac{-10-U_A}{20}=\dfrac{U_A}{10}$.',
  r'<b>Vynásob 20:</b> $2(10-U_A)+(-10-U_A)=2U_A\Rightarrow 20-2U_A-10-U_A=2U_A\Rightarrow 10=5U_A$.',
  r'<b>$U_A=2\ \text{V}$.</b> Proudy: $I_1=(10-2)/10=0{,}8\ \text{A}$, $I_2=(-10-2)/20=-0{,}6\ \text{A}$ (teče z A ven do zdroje), $I_3=0{,}2\ \text{A}$.',
  r'<b>Kontrola:</b> $0{,}8-0{,}6=0{,}2$ ✓.'],
  r'Přepsat jen znaménko u $U_2$ v čitateli a nechat $U_A$ se špatným znaménkem: $\frac{-10+U_A}{20}$. Proud větví je vždy (napětí konce větve − $U_A$)/R.'),
 ('Dělič $U_0=10\\ \\text{V}$, $R_1=R_2=4', [
  r'<b>$U_i$ naprázdno:</b> $10\cdot\frac{4}{8}=5\ \text{V}$.',
  r'<b>$R_i$:</b> zdroj zkratovat, $R_1\|R_2=4\|4=2\ \text{k}\Omega$.',
  r'<b>Zátěž:</b> $I=\dfrac{5}{2+3}=1\ \text{mA}$, na zátěži $3\ \text{V}$.',
  r'<b>Kontrola:</b> $R_2\|R_z=\frac{12}{7}\ \text{k}\Omega$, $10\cdot\frac{12/7}{4+12/7}=10\cdot\frac{12}{40}=3\ \text{V}$ ✓.'],
  None),
 ('na Nortonův. Kolik je $I_N$', [
  r'<b>Norton = proudový zdroj $I_N$ paralelně s $R_i$.</b> Odpor je stejný jako u Thévenina.',
  r'<b>$I_N$ je proud nakrátko:</b> zkratuj svorky Théveninova zdroje, $I_N=U_i/R_i=5/2\text{k}=2{,}5\ \text{mA}$.',
  r'<b>Kontrola naprázdno:</b> celý $I_N$ teče do $R_i$, napětí $2{,}5\ \text{mA}\cdot2\ \text{k}\Omega=5\ \text{V}=U_i$ ✓.'],
  r'Dát $R_i$ k proudovému zdroji do série. U Nortona je paralelně, jinak by se naprázdno nikam nemohl proud zavřít.'),
 ('Superpozice: $U_1=10\\ \\text{V}$ přes', [
  r'<b>Jen $U_1$</b>, $U_2$ nahraď <b>zkratem</b>: $R_2$ je pak z A na zem, paralelně s $R_3$: $R_2\|R_3=0{,}5\ \text{k}\Omega$.',
  r'<b>Dělič:</b> $U_A^{(1)}=10\cdot\dfrac{0{,}5}{1+0{,}5}=3{,}33\ \text{V}$.',
  r'<b>Jen $U_2$</b> ($U_1$ zkrat): symetricky $U_A^{(2)}=5\cdot\dfrac{0{,}5}{1{,}5}=1{,}67\ \text{V}$.',
  r'<b>Sečti:</b> $U_A=3{,}33+1{,}67=5\ \text{V}$.',
  r'<b>Kontrola uzlovou metodou</b> (kΩ): $(10-U_A)+(5-U_A)=U_A\Rightarrow U_A=5\ \text{V}$ ✓.'],
  r'„Vypnutý“ napěťový zdroj rozpojit. Pak by vyšlo jen $10\cdot\frac{1}{2}=5$ a $5\cdot\frac12=2{,}5$, celkem $7{,}5\ \text{V}$. Napěťový zdroj = zkrat, proudový = rozpojení.'),
 ('Smyčkové proudy: smyčka 1 má', [
  r'<b>Zvol smyčkové proudy</b> $I_1$, $I_2$ ve směru hodinových ručiček. Společná větev $R_3$ jimi teče proti sobě.',
  r'<b>Matice (kΩ, mA):</b> na diagonále součet odporů smyčky ($1+1=2$, $1+2=3$), mimo diagonálu minus společný odpor ($-1$). Vpravo zdroje ve smyčce: $12$ a $0$.',
  r'<b>Rovnice:</b> $2I_1-I_2=12$, $-I_1+3I_2=0$.',
  r'<b>Řeš:</b> z druhé $I_1=3I_2$, do první $6I_2-I_2=12$, $I_2=2{,}4\ \text{mA}$, $I_1=7{,}2\ \text{mA}$.',
  r'<b>Proud $R_3$</b> = rozdíl smyčkových proudů: $7{,}2-2{,}4=4{,}8\ \text{mA}$ (ve směru $I_1$).',
  r'<b>Kontrola:</b> $R_{celk}=1+(1\|2)=\frac53\ \text{k}\Omega$, $I=12/\frac53=7{,}2\ \text{mA}=I_1$ ✓; dělič proudu do $R_2$: $7{,}2\cdot\frac13=2{,}4$ ✓.'],
  r'Napsat proud $R_3$ jako $I_1+I_2$. Smyčkové proudy jdou společnou větví proti sobě, skutečný proud je jejich rozdíl.'),
 ('Jaká zátěž z něj odebere největší výkon', [
  r'<b>Výkon na zátěži:</b> $P=R_zI^2=R_z\left(\dfrac{U_i}{R_i+R_z}\right)^2$.',
  r'<b>Maximum</b> (derivace podle $R_z$ = 0) nastane pro $R_z=R_i=2\ \text{k}\Omega$ (přizpůsobení).',
  r'<b>Proud:</b> $I=5/4\text{k}=1{,}25\ \text{mA}$, na zátěži půlka napětí, $2{,}5\ \text{V}$.',
  r'<b>Výkon:</b> $P=2{,}5\cdot1{,}25\text{m}=3{,}125\ \text{mW}=\dfrac{U_i^2}{4R_i}$.'],
  None),
 ('Most jako v příkladu 5, ale', [
  r'<b>Vyjmi diodu.</b> Zbyde smyčka $U_1$, $R_1$, $R_2$, $R_4$, $R_3$ (bez $U_2$, ten je zkrat): $I_x=\dfrac{6}{100+100+200+200}=10\ \text{mA}$.',
  r'<b>$U_i=U_{AB}$</b> naprázdno: od $U_1$ odečti úbytek na levé straně, $U_i=6-10\text{m}\cdot(100+100)=4\ \text{V}$. Kontrola z pravé strany: $0+10\text{m}\cdot400=4\ \text{V}$ ✓.',
  r'<b>$R_i$:</b> zdroje zkrat, mezi A a B dvě cesty $200\ \Omega$ a $400\ \Omega$ paralelně: $R_i=\dfrac{200\cdot400}{600}=133{,}3\ \Omega$.',
  r'<b>Model diody:</b> $U_i=4\ \text{V}\gt0{,}7\ \text{V}$, dioda vede a má na sobě $0{,}7\ \text{V}$.',
  r'<b>Proud:</b> $I_D=\dfrac{U_i-0{,}7}{R_i}=\dfrac{3{,}3}{133{,}3}=24{,}75\ \text{mA}$.'],
  r'Vzít za $I_D$ proud nakrátko $U_i/R_i=30\ \text{mA}$. Na diodě zůstává $0{,}7\ \text{V}$ a ten se musí odečíst.'),
]

NEW = [
 dict(lvl=2, src='typ projekt / půlsemestrálka',
      q=r'Uzlová metoda se dvěma uzly: $U_1=12\ \text{V}$ přes $R_1=2\ \Omega$ do uzlu A, z A na zem $R_2=4\ \Omega$, z A do uzlu B $R_3=2\ \Omega$, z B na zem $R_4=4\ \Omega$ a z B přes $R_5=4\ \Omega$ na zdroj $U_2=6\ \text{V}$ (+ nahoře). Urči $U_A$, $U_B$.',
      hint=r'Dvě rovnice, každá „součet proudů z uzlu = 0“. Vynásob 4, ať zmizí zlomky.',
      res=r'$U_A=6{,}75\ \text{V}$, $U_B=4{,}875\ \text{V}$.',
      steps=[r'<b>Uzel A</b> (proudy ven): $\dfrac{U_A-12}{2}+\dfrac{U_A}{4}+\dfrac{U_A-U_B}{2}=0$. Krát 4: $2U_A-24+U_A+2U_A-2U_B=0\Rightarrow5U_A-2U_B=24$.',
             r'<b>Uzel B:</b> $\dfrac{U_B-U_A}{2}+\dfrac{U_B}{4}+\dfrac{U_B-6}{4}=0$. Krát 4: $2U_B-2U_A+U_B+U_B-6=0\Rightarrow-2U_A+4U_B=6$.',
             r'<b>Soustava:</b> z druhé rovnice $U_A=2U_B-3$. Dosaď do první: $5(2U_B-3)-2U_B=24\Rightarrow8U_B=39\Rightarrow U_B=4{,}875\ \text{V}$, $U_A=2\cdot4{,}875-3=6{,}75\ \text{V}$.',
             r'<b>Totéž Cramerem:</b> $D=\begin{vmatrix}5&-2\\-2&4\end{vmatrix}=16$, $D_A=24\cdot4-(-2)\cdot6=108$, $D_B=5\cdot6-(-2)\cdot24=78$, $U_A=\frac{108}{16}$, $U_B=\frac{78}{16}$ ✓.',
             r'<b>Ověř v uzlu A:</b> $\frac{6{,}75-12}{2}+\frac{6{,}75}{4}+\frac{6{,}75-4{,}875}{2}=-2{,}625+1{,}6875+0{,}9375=0$ ✓.'],
      pozor=r'Ve vlastní rovnici každého uzlu psát proudy jako (vlastní − cizí)/R. Kdo mísí „do uzlu“ a „z uzlu“, ztratí znaménko.'),
]

CHYBY = [
 (r'Thévenin pro dělič $U_0=10\ \text{V}$, $R_1=1\ \text{k}\Omega$, $R_2=4\ \text{k}\Omega$ (svorky na $R_2$). Student: $U_i=8\ \text{V}$, $R_i=R_1+R_2=5\ \text{k}\Omega$.',
  r'$U_i$ je správně. U $R_i$ se zdroj nahradí zkratem a $R_1$, $R_2$ jsou pak mezi svorkami paralelně: $R_i=\frac{1\cdot4}{5}=0{,}8\ \text{k}\Omega$. Kontrola: proud nakrátko $10/1\text{k}=10\ \text{mA}=8/0{,}8$ ✓.'),
 (r'Superpozice, obvod se zdrojem napětí $U=6\ \text{V}$ a zdrojem proudu $I=2\ \text{mA}$. Student při výpočtu vlivu $U$ nahradil proudový zdroj zkratem.',
  r'Vypnutý proudový zdroj dává nulový proud, tedy <b>rozpojení</b>. Zkratem se nahrazuje jen napěťový zdroj (nulové napětí). Se zkratem by vliv $U$ vyšel úplně jinak.'),
 (r'Smyčkové proudy, společná větev $R_3=1\ \text{k}\Omega$, vyšlo $I_1=5\ \text{mA}$, $I_2=-2\ \text{mA}$ (oba po směru hodinových ručiček). Student: proud $R_3$ je $5-2=3\ \text{mA}$.',
  r'Skutečný proud je rozdíl smyčkových proudů <b>se znaménkem</b>: $I_1-I_2=5-(-2)=7\ \text{mA}$. Záporné $I_2$ jen říká, že druhá smyčka teče opačně, a tím se proudy v $R_3$ sčítají.'),
]

PAPIR = [
 r'U Thévenina dva oddělené náčrty: obvod naprázdno (pro $U_i$) a obvod se zkratovanými zdroji (pro $R_i$).',
 r'Zvolené směry smyčkových proudů nebo zem a označení uzlů přímo ve schématu.',
 r'Sestavené rovnice v obecném tvaru, teprve potom čísla. Na konci kontrola v jednom uzlu nebo jinou metodou.',
]
