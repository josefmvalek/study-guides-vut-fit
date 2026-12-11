STEPS = [
 ('$\\tau=2\\ \\text{ms}$, nabíjení z 0 na 5 V', [
  r'<b>Nabíjení z nuly:</b> $u_C(t)=U\left(1-e^{-t/\tau}\right)$.',
  r'<b>$t=2\ \text{ms}=\tau$:</b> $u_C=5(1-e^{-1})=5\cdot0{,}632=3{,}16\ \text{V}$.',
  r'<b>$t=10\ \text{ms}=5\tau$:</b> $u_C=5(1-e^{-5})=5\cdot0{,}9933=4{,}97\ \text{V}$. Po $5\tau$ se bere jako nabitý.'],
  None),
 ('$R=2\\ \\Omega$, $C=0{,}5\\ \\text{F}$, $U_0$ impulzy', [
  r'<b>II. KZ:</b> $u_0=Ri+u_C$, a proud kondenzátorem $i=Cu_C^{\prime}$. Tedy $u_0=RCu_C^{\prime}+u_C$.',
  r'<b>Tvar $f(u_C^{\prime},u_C)=0$:</b> $RCu_C^{\prime}+u_C-u_0=0$, s $RC=2\cdot0{,}5=1\ \text{s}$: $u_C^{\prime}+u_C-u_0=0$.',
  r'<b>$0$–$1\ \text{s}$</b> (vstup 1 V, start z 0): $u_C(1)=1-e^{-1}=0{,}632\ \text{V}$.',
  r'<b>$1$–$2\ \text{s}$</b> (vstup 0, vybíjení z 0,632): $u_C(2)=0{,}632\,e^{-1}=0{,}233\ \text{V}$.',
  r'<b>Pozoruj:</b> čísla jsou stejná jako pro $R=1$, $C=1$. Rozhoduje jen součin $RC$.'],
  r'Napsat rovnici bez $u_0$ ($u_C^{\prime}+u_C=0$). Ta platí jen ve vybíjecím úseku; obecná rovnice musí obsahovat vstup.'),
 ('$R=1\\ \\Omega$, $C=2\\ \\text{F}$, impulzy', [
  r'<b>Rovnice:</b> $RCu_C^{\prime}+u_C-u_0=0$, tedy $2u_C^{\prime}+u_C-u_0=0$, $\tau=2\ \text{s}$.',
  r'<b>Nabíjení 1 s</b> $=\tau/2$: $u_C(1)=1-e^{-0{,}5}=1-0{,}607=0{,}393\ \text{V}$.',
  r'<b>Vybíjení 1 s</b> z $0{,}393$: $u_C(2)=0{,}393\cdot e^{-0{,}5}=0{,}239\ \text{V}$.',
  r'<b>Graf:</b> s delším $\tau$ jsou exponenciály plošší, $u_C$ se drží blíž průměru $0{,}5\ \text{V}$.'],
  r'Dosadit do exponentu $t/\tau=1$ ze zvyku. Tady je $\tau=2\ \text{s}$ a za 1 s je exponent jen $0{,}5$.'),
 ('Na jakých hodnotách se ustálí maximum a minimum', [
  r'<b>Ustálený stav:</b> každý nabíjecí úsek začíná na stejném $u_{min}$ a končí na stejném $u_{max}$, vybíjecí naopak.',
  r'<b>Nabíjení</b> z $u_{min}$ k 1 V po dobu $T=\tau$: $u_{max}=1+(u_{min}-1)e^{-1}$.',
  r'<b>Vybíjení</b> z $u_{max}$ k 0: $u_{min}=u_{max}e^{-1}$.',
  r'<b>Dosaď druhou do první:</b> $u_{max}=1-e^{-1}+u_{max}e^{-2}\Rightarrow u_{max}(1-e^{-2})=1-e^{-1}\Rightarrow u_{max}=\dfrac{1}{1+e^{-1}}=0{,}731\ \text{V}$.',
  r'<b>$u_{min}=0{,}731\cdot0{,}368=0{,}269\ \text{V}$.</b> Symetricky kolem $0{,}5\ \text{V}$, což je střední hodnota vstupu.'],
  None),
 ('$\\tau=1\\ \\text{ms}$, nabíjení z 0 na $5', [
  r'<b>$t/\tau=2$:</b> $u_C=5(1-e^{-2})=5(1-0{,}135)=4{,}32\ \text{V}$.'],
  None),
 ('Za jak dlouho se kondenzátor nabije na 90 %', [
  r'<b>Podmínka:</b> $1-e^{-t/\tau}=0{,}9\Rightarrow e^{-t/\tau}=0{,}1$.',
  r'<b>Logaritmuj:</b> $-t/\tau=\ln0{,}1=-\ln10\Rightarrow t=\tau\ln10=2{,}303\tau$.',
  r'<b>Pro $\tau=10\ \text{ms}$:</b> $t=23\ \text{ms}$. (Pro 63 % je to $\tau$, pro 99 % asi $4{,}6\tau$.)'],
  None),
 ('Cívkou $L=2\\ \\text{H}$ teče $1', [
  r'<b>Spojitost proudu cívkou:</b> $i(0^+)=i(0^-)=1\ \text{A}$. Proud teče dál, teď přes $R$.',
  r'<b>Napětí na $R$ hned po přepnutí:</b> $u_R(0^+)=Ri=2\ \text{V}$ (napětí na cívce skočí na $-2\ \text{V}$, aby smyčka seděla).',
  r'<b>Časová konstanta RL:</b> $\tau=\dfrac LR=\dfrac22=1\ \text{s}$.',
  r'<b>Pokles:</b> $i(t)=1\cdot e^{-t/\tau}$, $i(1\ \text{s})=e^{-1}=0{,}368\ \text{A}$.'],
  r'Vzít $\tau=RL=4\ \text{s}$. U cívky je $\tau=L/R$: velká indukčnost děj prodlužuje, velký odpor zkracuje.'),
 ('$u_C(0)=2\\ \\text{V}$, kondenzátor se nabíjí k $10', [
  r'<b>Univerzální vzorec:</b> $u(t)=u(\infty)+\big(u(0^+)-u(\infty)\big)e^{-t/\tau}$.',
  r'<b>Dosaď:</b> $u(\infty)=10$, $u(0)=2$: $u_C(t)=10-8e^{-t}$.',
  r'<b>$t=1\ \text{s}$:</b> $10-8\cdot0{,}368=7{,}06\ \text{V}$.'],
  r'Použít $10(1-e^{-1})=6{,}32\ \text{V}$ a zapomenout, že kondenzátor nestartuje z nuly.'),
 ('Derivační článek: $R=1\\ \\Omega$', [
  r'<b>Výstup na rezistoru:</b> $u_R=u_0-u_C$. Kondenzátor si napětí v hranách drží (spojitost $u_C$), takže skok vstupu se celý přenese do $u_R$.',
  r'<b>Těsně před $t=1$:</b> $u_C=1-e^{-1}=0{,}632\ \text{V}$, $u_R=1-0{,}632=0{,}368\ \text{V}$.',
  r'<b>Těsně po $t=1$:</b> vstup spadne na 0, $u_C$ je stále $0{,}632$, takže $u_R=0-0{,}632=-0{,}632\ \text{V}$.',
  r'<b>Skok $u_R$</b> je $-1\ \text{V}$, přesně jako skok vstupu. Pak $u_R$ exponenciálně roste k nule.'],
  r'Myslet si, že po sestupné hraně je $u_R=0$, protože vstup je 0. Záporný překmit je typický pro derivační článek.'),
]

NEW = [
 dict(lvl=2, src='typ zk. 2/2023 #3, 2021 #2',
      q=r'$R=1\ \Omega$, $C=1\ \text{F}$, vstup: obdélníkové impulzy 1 V v intervalech 0–1, 2–3, 4–5 s, jinak 0; $u_C(0)=0$. Určete $u_C$ v časech 1, 2, 3 a 4 s a nakreslete průběh $u_C$ i $u_R$.',
      hint=r'Každý úsek je jedna exponenciála se začátkem, kde skončil předchozí. Nabíjí se k 1 V, vybíjí k 0.',
      res=r'$u_C(1)=0{,}632$, $u_C(2)=0{,}233$, $u_C(3)=0{,}718$, $u_C(4)=0{,}264\ \text{V}$.',
      steps=[r'<b>$\tau=RC=1\ \text{s}$</b>, každý úsek trvá právě $\tau$, takže $e^{-1}=0{,}368$ v každém kroku.',
             r'<b>0–1 s</b> (nabíjení z 0): $u_C(1)=1-0{,}368=0{,}632\ \text{V}$.',
             r'<b>1–2 s</b> (vybíjení): $u_C(2)=0{,}632\cdot0{,}368=0{,}233\ \text{V}$.',
             r'<b>2–3 s</b> (nabíjení z 0,233): $u_C(3)=1+(0{,}233-1)\cdot0{,}368=1-0{,}282=0{,}718\ \text{V}$.',
             r'<b>3–4 s:</b> $u_C(4)=0{,}718\cdot0{,}368=0{,}264\ \text{V}$. Blíží se ustáleným $0{,}731$ / $0{,}269$.',
             r'<b>$u_R=u_0-u_C$:</b> v náběžných hranách skočí nahoru o 1 V (na $1-u_C$), v sestupných dolů o 1 V (na $-u_C$), mezi hranami exponenciálně k nule.'],
      pozor=r'Začínat každý nabíjecí úsek znovu od nuly. Kondenzátor si pamatuje, kde skončil.'),
 dict(lvl=3,
      q=r'Zdroj $U=12\ \text{V}$ nabíjí přes $R_1=2\ \text{k}\Omega$ kondenzátor $C=100\ \mu\text{F}$, paralelně ke kterému je $R_2=6\ \text{k}\Omega$. $u_C(0)=0$. Sestavte diferenciální rovnici a určete $u_C(t)$.',
      res=r"$R_1Cu_C^{\prime}+u_C\left(1+\frac{R_1}{R_2}\right)-U=0$, tedy $0{,}2u_C^{\prime}+\frac43u_C-12=0$; $u_C(t)=9\left(1-e^{-t/0{,}15}\right)$ V.",
      steps=[r'<b>I. KZ v horním uzlu C:</b> proud z $R_1$ = proud do C + proud do $R_2$: $\dfrac{U-u_C}{R_1}=Cu_C^{\prime}+\dfrac{u_C}{R_2}$.',
             r'<b>Vynásob $R_1$:</b> $R_1Cu_C^{\prime}+u_C\left(1+\dfrac{R_1}{R_2}\right)-U=0$. Čísla: $0{,}2u_C^{\prime}+\tfrac43u_C-12=0$.',
             r'<b>Ustálený stav</b> ($u_C^{\prime}=0$): $u_C(\infty)=12\cdot\frac34=9\ \text{V}$, což je dělič $R_1$, $R_2$ ✓.',
             r'<b>$\tau$</b> z rovnice: vyděl koeficientem u $u_C$: $\tau=\dfrac{0{,}2}{4/3}=0{,}15\ \text{s}$. Kontrola Théveninem: $(R_1\|R_2)C=1{,}5\text{k}\cdot100\mu=0{,}15\ \text{s}$ ✓.',
             r'<b>Řešení:</b> $u_C(t)=9\left(1-e^{-t/0{,}15\,\text{s}}\right)\ \text{V}$.'],
      pozor=r'Vzít $\tau=R_1C=0{,}2\ \text{s}$ a $u_C(\infty)=12\ \text{V}$, jako by $R_2$ nebyl.'),
]

CHYBY = [
 (r"Zadání: $R=1\ \Omega$, $C=1\ \text{F}$, vstup $u_0$. Student napsal rovnici $u_C^{\prime}-u_C+u_0=0$.",
  r"Ze smyčky $u_0=Ri+u_C$ a $i=Cu_C^{\prime}$ vychází $u_C^{\prime}+u_C-u_0=0$. Studentova rovnice má opačná znaménka u $u_C$ i $u_0$; pro $u_0=0$ by dala rostoucí exponenciálu $e^{+t}$, a kondenzátor se přece vybíjí."),
 (r'Impulzy 1 V/0 V po 1 s, $\tau=1\ \text{s}$. Student: $u_C(1)=0{,}63$, $u_C(2)=0{,}37\ \text{V}$ („vybije se o 63 %“).',
  r'Vybíjení z $0{,}632$ trvá $\tau$, takže napětí klesne na $36{,}8\ \%$ <b>počáteční hodnoty</b>: $0{,}632\cdot0{,}368=0{,}233\ \text{V}$. Student vzal $36{,}8\ \%$ z amplitudy vstupu ($1\ \text{V}$), ne z napětí, na kterém vybíjení začalo.'),
 (r'RL obvod, $L=0{,}1\ \text{H}$, $R=10\ \Omega$. Student: $\tau=RL=1\ \text{s}$.',
  r'U cívky $\tau=\frac LR=\frac{0{,}1}{10}=10\ \text{ms}$. Kontrola jednotek: H/Ω = s, kdežto Ω·H = Ω²·s.'),
]

PAPIR = [
 r'Rovnice z Kirchhoffova zákona a dosazení $i=Cu_C^{\prime}$ (nebo $u=Li^{\prime}$), výsledek přesně v požadovaném tvaru $f(u_C^{\prime},u_C)=0$.',
 r'Počáteční podmínka, konečná hodnota a $\tau$ u každého úseku, pak dosazení do $u(\infty)+(u(0)-u(\infty))e^{-t/\tau}$.',
 r'Graf s popsanými osami, hodnotami v hranách a exponenciálami, které na sebe navazují (spojitost $u_C$).',
]
