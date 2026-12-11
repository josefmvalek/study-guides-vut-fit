STEPS = [
 ('Invertující zesilovač $R_1=2\\ \\text{k}\\Omega$, $R_2=10', [
  r'<b>Ideální OZ:</b> $u_-=u_+=0$ (virtuální zem), do vstupů neteče proud.',
  r'<b>Proud vstupním rezistorem:</b> $i=\dfrac{u_{in}-0}{R_1}=\dfrac{0{,}5}{2\text{k}}=0{,}25\ \text{mA}$. Celý teče dál přes $R_2$.',
  r'<b>Výstup:</b> $u_{out}=0-R_2i=-10\text{k}\cdot0{,}25\text{m}=-2{,}5\ \text{V}$, tedy $A=-\dfrac{R_2}{R_1}=-5$.',
  r'<b>Vstupní odpor:</b> zdroj vidí $R_1$ do virtuální země, $R_{in}=2\ \text{k}\Omega$.'],
  r'Zapomenout minus. Invertující zapojení výstup otáčí.'),
 ('ale $U_{out}=3u_1+u_2+4u_3$, $R=1200', [
  r'<b>Sčítačka + invertor:</b> $U_{out}=\dfrac{R}{R_1}u_1+\dfrac{R}{R_2}u_2+\dfrac{R}{R_3}u_3$ (dvě inverze se vyruší).',
  r'<b>Váha $k_i=R/R_i$</b>, tedy $R_i=R/k_i$.',
  r'<b>Dosaď:</b> $R_1=1200/3=400\ \Omega$, $R_2=1200/1=1200\ \Omega$, $R_3=1200/4=300\ \Omega$.'],
  r'$R_i=k_i\cdot R$ (váha 4 → $4{,}8\ \text{k}\Omega$). Větší váha potřebuje <b>menší</b> vstupní rezistor.'),
 ('místo $4R$ je $2R$ a $U_{in}=3', [
  r'<b>Druhý stupeň</b> je invertor 1:1: $U_x=-U_{out}$.',
  r'<b>KZ ve virtuální zemi prvního OZ</b> se třemi proudy: $\dfrac{U_{in}}{R}+\dfrac{U_x}{R}+\dfrac{U_{out}}{2R}=0$.',
  r'<b>Dosaď $U_x=-U_{out}$, krát $R$:</b> $U_{in}-U_{out}+\dfrac{U_{out}}2=0\Rightarrow U_{out}=2U_{in}$.',
  r'<b>$U_{out}=6\ \text{V}$</b>, přenos 2, $U_x=-6\ \text{V}$.'],
  r'Vynechat proud přes $2R$ z výstupu celé kaskády. Do uzlu prvního OZ patří tři proudy.'),
 ('R-2R ze zk. 1/2023, přepínače S2, S3 a S6', [
  r'<b>Napětí uzlů</b> (žebřík se nemění, přepínače jsou vždy na 0 V): $U_A=-2$, $U_B=-1$, $U_C=-0{,}5$, $U_D=-0{,}25$, $U_E=-0{,}125$, $U_F=-0{,}0625\ \text{V}$.',
  r'<b>S2 = uzel B, S3 = uzel C, S6 = uzel F.</b> Proudy do virtuální země: $\dfrac{U_B+U_C+U_F}{2R}$.',
  r'<b>Se ZV $2R$:</b> $U_{out}=-2R\cdot\dfrac{U_B+U_C+U_F}{2R}=-(U_B+U_C+U_F)$.',
  r'<b>$U_{out}=-(-1-0{,}5-0{,}0625)=1{,}5625\ \text{V}$.</b>'],
  None),
 ('SAR, 4 bity, $U_{ref}=1', [
  r'<b>Princip SAR:</b> od nejvyššího bitu zkusmo nastav 1, D/A převod porovnej se vstupem; je-li odhad větší než vstup, bit vynuluj.',
  r'<b>Krok 1:</b> 1000 → $8/16=0{,}5\ \text{V}\lt0{,}6$, bit nech.',
  r'<b>Krok 2:</b> 1100 → $0{,}75\gt0{,}6$, shoď → 1000.',
  r'<b>Krok 3:</b> 1010 → $0{,}625\gt0{,}6$, shoď → 1000.',
  r'<b>Krok 4:</b> 1001 → $0{,}5625\lt0{,}6$, nech. Výsledek <b>1001 = 9</b> ($0{,}5625\ \text{V}$, chyba pod 1 LSB $=62{,}5\ \text{mV}$).'],
  None),
 ('chceš $u_{out}=10u_1+5u_2+2u_3$', [
  r'<b>Stejný princip jako 2021 #3:</b> $R_i=R/k_i$.',
  r'<b>$R_1=1000/10=100\ \Omega$, $R_2=200\ \Omega$, $R_3=500\ \Omega$.</b>',
  r'<b>Kontrola:</b> $\frac{1000}{100}=10$ ✓, invertor za sčítačkou vrátí kladné znaménko.'],
  None),
 ('Smyčka z příkladu 6, ale $\\beta=0{,}2', [
  r'<b>Rovnice smyčky:</b> $u_5=4(u_1+\beta u_5)\Rightarrow u_5=\dfrac{4u_1}{1-4\beta}$.',
  r'<b>$\beta=0{,}2$:</b> $u_5=\dfrac{1{,}2}{1-0{,}8}=6\ \text{V}$.',
  r'<b>$\beta=0{,}25$:</b> jmenovatel $1-1=0$. Kladná zpětná vazba má zesílení smyčky 1, obvod se rozkmitá nebo zůstane v saturaci.'],
  r'Napsat $u_5=4u_1=1{,}2\ \text{V}$ a zpětnou vazbu vynechat.'),
 ('Dva invertující zesilovače za sebou', [
  r'<b>Každý stupeň:</b> $A=-\dfrac{R_2}{R_1}=-3$.',
  r'<b>Kaskáda</b> (výstup prvního je vstupem druhého): $A=(-3)(-3)=9$.',
  r'<b>$u_{out}=9\ \text{V}$</b>, pokud napájení dovolí (pro ±12 V ano).'],
  None),
 ('Integrátor $R=10\\ \\text{k}\\Omega$, $C=1', [
  r'<b>Proud do virtuální země:</b> $i=u_{in}/R=0{,}5/10\text{k}=50\ \mu\text{A}$, teče do kondenzátoru ve ZV.',
  r'<b>Kondenzátor nabíjený konstantním proudem:</b> $\Delta u_C=\dfrac{i\Delta t}{C}=\dfrac{50\mu\cdot0{,}01}{10^{-6}}=0{,}5\ \text{V}$.',
  r'<b>Polarita:</b> levá deska je na 0 V, proud teče zleva doprava, výstup klesá: $u_{out}=-0{,}5\ \text{V}$.',
  r'<b>Vzorec:</b> $u_{out}=-\dfrac1{RC}\int u_{in}\,dt=-\dfrac{0{,}5\cdot0{,}01}{0{,}01}=-0{,}5\ \text{V}$ ✓ ($RC=10\ \text{ms}$).'],
  None),
 ('Invertující zesilovač se zesílením $-10$, napájení', [
  r'<b>Ideální výpočet:</b> $-10\cdot1{,}5=-15\ \text{V}$.',
  r'<b>Napájení ±12 V</b>: výstup nemůže překročit napájecí napětí (reálně je o 1–2 V níž).',
  r'<b>Výsledek:</b> OZ je v saturaci, $u_{out}\approx-12\ \text{V}$ (reálně asi $-10{,}5$ až $-11\ \text{V}$). Virtuální nula v saturaci neplatí.'],
  r'Napsat $-15\ \text{V}$ bez kontroly proti napájení.'),
]

NEW = [
 dict(lvl=2, src='typ zk. 2021 #3 a 2025 #4',
      q=r'Rozdílový zesilovač: $u_1$ přes $R_1=10\ \text{k}\Omega$ do invertujícího vstupu, ZV $R_2=40\ \text{k}\Omega$; $u_2$ přes $R_3=10\ \text{k}\Omega$ na neinvertující vstup, ten je přes $R_4=40\ \text{k}\Omega$ na zemi. Odvoďte $u_{out}$ a spočítejte pro $u_1=1\ \text{V}$, $u_2=1{,}5\ \text{V}$.',
      hint=r'Nejdřív $u_+$ z děliče $R_3$, $R_4$. Pak KZ v uzlu $u_-=u_+$.',
      res=r'$u_{out}=\frac{R_2}{R_1}(u_2-u_1)=4(u_2-u_1)=2\ \text{V}$.',
      steps=[r'<b>Neinvertující vstup:</b> do OZ neteče proud, takže $u_+=u_2\dfrac{R_4}{R_3+R_4}=0{,}8u_2=1{,}2\ \text{V}$.',
             r'<b>Virtuální zkrat:</b> $u_-=u_+=1{,}2\ \text{V}$ (už to není nula!).',
             r'<b>KZ v uzlu $u_-$:</b> $\dfrac{u_1-u_-}{R_1}=\dfrac{u_--u_{out}}{R_2}$, tedy $\dfrac{1-1{,}2}{10}=\dfrac{1{,}2-u_{out}}{40}$.',
             r'<b>Vyřeš:</b> $-0{,}8=1{,}2-u_{out}\Rightarrow u_{out}=2\ \text{V}$.',
             r'<b>Obecně</b> pro $R_4/R_3=R_2/R_1$: $u_{out}=\dfrac{R_2}{R_1}(u_2-u_1)=4\cdot0{,}5=2\ \text{V}$ ✓.'],
      pozor=r'Počítat s $u_-=0$ jako u invertujícího zesilovače. Virtuální nula platí, jen když je $u_+$ na zemi.'),
 dict(lvl=3, src='typ zk. 2/2023 #2',
      q=r'Napěťový žebřík R-2R se 4 bity (naprázdno, $R=1\ \text{k}\Omega$), bity $u_{b3}u_{b2}u_{b1}u_{b0}=1010$ s úrovní 1 = 5 V. Výstupní napětí?',
      res=r'$u_{out}=\frac{8\cdot5+0+2\cdot5+0}{16}=3{,}125\ \text{V}$.',
      steps=[r'<b>Uzel po uzlu</b> (Thévenin): každý další uzel půlí předchozí příspěvek a přidá polovinu svého bitu.',
             r'<b>Obecně pro $n$ bitů:</b> $u_{out}=\dfrac{2^{n-1}u_{b,n-1}+\dots+2u_{b1}+u_{b0}}{2^n}$.',
             r'<b>4 bity:</b> $u_{out}=\dfrac{8u_{b3}+4u_{b2}+2u_{b1}+u_{b0}}{16}$.',
             r'<b>Dosaď 1010:</b> $\dfrac{8\cdot5+2\cdot5}{16}=\dfrac{50}{16}=3{,}125\ \text{V}$, tedy $\frac{10}{16}$ z 5 V ✓ ($1010_2=10$).'],
      pozor=r'Dělit $2^{n}-1=15$ místo $2^n=16$. Výstup žebříku naprázdno je $\frac{D}{2^n}U$.'),
]

CHYBY = [
 (r'Sčítačka se ZV $R_f=10\ \text{k}\Omega$, vstupy $u_1=1\ \text{V}$ přes $10\ \text{k}\Omega$ a $u_2=2\ \text{V}$ přes $5\ \text{k}\Omega$. Student: $u_{out}=-(1+2)=-3\ \text{V}$.',
  r'Váhy nejsou 1: $u_{out}=-R_f\left(\frac{u_1}{R_1}+\frac{u_2}{R_2}\right)=-(1\cdot1+2\cdot2)=-5\ \text{V}$.'),
 (r'Neinvertující zesilovač, $R_1=9\ \text{k}\Omega$ ve ZV, $R_2=1\ \text{k}\Omega$ na zem, $u_{in}=0{,}2\ \text{V}$. Student: $u_{out}=-9\cdot0{,}2=-1{,}8\ \text{V}$.',
  r'Použil vzorec invertujícího zapojení. Neinvertující má $A=1+\frac{R_1}{R_2}=10$ a kladné znaménko: $u_{out}=2\ \text{V}$.'),
 (r'Kaskáda ze zk. 2025 #4 ($U_{in}=9\ \text{V}$, ZV $4R$ z výstupu do prvního uzlu). Student: první stupeň je invertor $-1$, druhý $-1$, tedy $U_{out}=9\ \text{V}$.',
  r'Rezistor $4R$ z $U_{out}$ do vz prvního OZ přidává třetí proud: $\frac{U_{in}}R+\frac{U_x}R+\frac{U_{out}}{4R}=0$ s $U_x=-U_{out}$ dává $U_{out}=12\ \text{V}$. Globální zpětnou vazbu nelze vynechat.'),
]

PAPIR = [
 r'Zapsaná pravidla ideálního OZ ($u_+=u_-$, do vstupů neteče proud) a hodnota $u_-$ (vz nebo z děliče).',
 r'I. KZ v uzlu invertujícího vstupu se <b>všemi</b> proudy, které do něj vedou, a mezivýstupy kaskády ($U_x$).',
 r'Výsledek se znaménkem a kontrola proti napájení (saturace).',
]
