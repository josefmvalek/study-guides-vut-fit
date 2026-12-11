STEPS = [
 ('Spočítej $\\frac{4}{1+j}$', [
  r'<b>Dělení komplexním číslem:</b> rozšiř komplexně sdruženým jmenovatelem $1-j$.',
  r'<b>Jmenovatel:</b> $(1+j)(1-j)=1-j^2=2$. <b>Čitatel:</b> $4(1-j)$.',
  r'<b>Výsledek:</b> $\dfrac{4(1-j)}{2}=2-2j$.',
  r'<b>Modul a argument:</b> $|2-2j|=\sqrt{4+4}=2\sqrt2\approx2{,}83$, bod je ve 4. kvadrantu, $\varphi=\arctan\frac{-2}{2}=-45°$.',
  r'<b>Kontrola v polárním tvaru:</b> $\dfrac{4\angle0°}{\sqrt2\angle45°}=2\sqrt2\angle-45°$ ✓.'],
  None),
 ('$C=10\\ \\mu\\text{F}$, $f=50\\ \\text{Hz}$. $X_C$', [
  r'<b>$\omega=2\pi f=314{,}2\ \text{rad/s}$.</b>',
  r'<b>$X_C=\dfrac1{\omega C}=\dfrac1{314{,}2\cdot10^{-5}}=318\ \Omega$.</b> Impedance $\hat Z_C=-j318\ \Omega$.'],
  None),
 ('RC: $R=2\\ \\Omega$, $C=0{,}5\\ \\text{F}$, $U=4', [
  r'<b>Impedance kondenzátoru:</b> $\hat Z_C=\dfrac1{j\omega C}=\dfrac{1}{j\cdot0{,}5}=-2j\ \Omega$.',
  r'<b>Celková (série):</b> $\hat Z=R+\hat Z_C=2-2j$.',
  r'<b>Proud:</b> $\hat I=\dfrac{4}{2-2j}=\dfrac{4(2+2j)}{8}=1+j$, tedy $\sqrt2\approx1{,}41\ \text{A}$, $+45°$ (předbíhá napětí).',
  r'<b>Napětí:</b> $\hat U_R=R\hat I=2+2j$; $\hat U_C=-2j(1+j)=-2j+2=2-2j$.',
  r'<b>Kontrola II. KZ:</b> $(2+2j)+(2-2j)=4=\hat U$ ✓. Ve fázorovém diagramu jsou $\hat U_R$ a $\hat U_C$ na sebe kolmé.'],
  r'Psát $\hat Z_C=j\omega C$ nebo $\frac{1}{\omega C}$ bez $-j$. Kondenzátor má zápornou imaginární impedanci.'),
 ('Obvod zk. 2020 #4: $R_1\\|L$', [
  r'<b>Paralelní část:</b> $\hat Z_p=\dfrac{R_1\cdot j\omega L}{R_1+j\omega L}$. Rozšiř $R_1-j\omega L$: $\hat Z_p=\dfrac{\omega^2L^2R_1+j\omega LR_1^2}{R_1^2+\omega^2L^2}$.',
  r'<b>Celek:</b> $\hat Z=\hat Z_p+\dfrac1{j\omega C}+R_2$, kde $\dfrac1{j\omega C}=-\dfrac{j}{\omega C}$.',
  r'<b>Rezonance:</b> $\operatorname{Im}\hat Z=0$: $\dfrac{\omega LR_1^2}{R_1^2+\omega^2L^2}=\dfrac1{\omega C}$.',
  r'<b>Uprav:</b> $\omega^2LR_1^2C=R_1^2+\omega^2L^2\Rightarrow\omega^2(LR_1^2C-L^2)=R_1^2\Rightarrow\omega_r=\dfrac{R_1}{\sqrt{L(R_1^2C-L)}}$.',
  r'<b>Číselně</b> ($R_1=2$, $L=1$, $C=1$): $\omega_r=\dfrac{2}{\sqrt3}=1{,}155\ \text{rad/s}$. Pro $\omega=1$: $\hat Z_p=\dfrac{2j}{2+j}=0{,}4+0{,}8j$, $\hat Z=0{,}4+0{,}8j-j+1=1{,}4-0{,}2j$.'],
  r'Hledat rezonanci jako $\omega=1/\sqrt{LC}$. To platí jen pro čisté sériové LC; s $R_1$ paralelně k $L$ se musí položit $\operatorname{Im}\hat Z=0$.'),
 ('Převeď $3+4j$ na modul', [
  r'<b>Modul:</b> $|z|=\sqrt{3^2+4^2}=5$.',
  r'<b>Argument:</b> bod je v 1. kvadrantu, $\varphi=\arctan\frac43=53{,}13°$ ($0{,}927\ \text{rad}$).',
  r'<b>Zápis:</b> $5\angle53{,}13°=5e^{j0{,}927}$.'],
  r'U záporné reálné části zapomenout přičíst $180°$ (arctan vrací jen 1. a 4. kvadrant).'),
 ('RL v sérii: $R=10\\ \\Omega$, $X_L=10', [
  r'<b>$\hat Z=R+jX_L=10+10j$</b>, $|Z|=\sqrt{200}=14{,}14\ \Omega$, $\varphi=\arctan1=45°$.',
  r'<b>Proud</b> $\hat I=\hat U/\hat Z$: argument proudu = argument napětí $-45°$, proud se <b>zpožďuje</b> (induktivní charakter).'],
  None),
 ('Paralelně $R=1\\ \\Omega$ a $C=1\\ \\text{F}$', [
  r'<b>Paralelně se sčítají admitance:</b> $\hat Y=\dfrac1R+j\omega C=1+j\ \text{S}$.',
  r'<b>Impedance:</b> $\hat Z=\dfrac1{1+j}=\dfrac{1-j}{2}=0{,}5-0{,}5j\ \Omega$.',
  r'<b>Kontrola vzorcem $\frac{Z_1Z_2}{Z_1+Z_2}$:</b> $\dfrac{1\cdot(-j)}{1-j}=\dfrac{-j(1+j)}{2}=\dfrac{1-j}{2}$ ✓.'],
  r'Sečíst impedance $1+(-j)$ jako u série.'),
 ('zk. 2017/18 #4: sériově $R=2', [
  r'<b>Reaktance:</b> $X_L=\omega L=1\ \Omega$, $X_C=\dfrac1{\omega C}=2\ \Omega$. $\hat Z=2+j(1-2)=2-j$.',
  r'<b>Proud:</b> $\hat I=\dfrac{1}{2-j}=\dfrac{2+j}{5}=0{,}4+0{,}2j\ \text{A}$.',
  r'<b>Cívka:</b> $\hat U_L=j\cdot1\cdot\hat I=j(0{,}4+0{,}2j)=-0{,}2+0{,}4j$ (2. kvadrant).',
  r'<b>Kondenzátor:</b> $\hat U_C=-2j\hat I=-0{,}8j+0{,}4=0{,}4-0{,}8j$ (4. kvadrant).',
  r'<b>Kontrola:</b> $\hat U_R=0{,}8+0{,}4j$; součet $(0{,}8-0{,}2+0{,}4)+j(0{,}4+0{,}4-0{,}8)=1$ ✓. $\hat U_L$ a $\hat U_C$ míří opačně.'],
  r'Psát $\hat U_L=j\omega L$ bez násobení proudem.'),
 ('Spotřebič $\\hat Z=40+30j', [
  r'<b>$|Z|=\sqrt{40^2+30^2}=50\ \Omega$.</b>',
  r'<b>Proud (efektivní):</b> $I=230/50=4{,}6\ \text{A}$.',
  r'<b>Činný výkon</b> se tvoří jen na reálné části: $P=RI^2=40\cdot4{,}6^2=846\ \text{W}$.',
  r'<b>Účiník:</b> $\cos\varphi=R/|Z|=0{,}8$. Kontrola: $P=UI\cos\varphi=230\cdot4{,}6\cdot0{,}8=846\ \text{W}$ ✓.'],
  r'Spočítat $P=UI=1058\ \text{W}$. To je zdánlivý výkon (VA), činný je menší o účiník.'),
]

NEW = [
 dict(lvl=2, src='typ zk. 2/2023 #4 a 2025 #2',
      q=r'$u(t)=U\sin(\omega t)$, $U=4\ \text{V}$, sériově $R=2\ \Omega$ a $L=2\ \text{H}$, $\omega_1=1\ \text{rad/s}$. Určete $\hat I$, $\hat U_R$, $\hat U_L$, zapište $i(t)$ a $u_L(t)$ a rozhodněte, zda se $U_{L0}$ při $\omega_2=100\ \text{rad/s}$ zvětší, nebo zmenší.',
      hint=r'Fázor napětí ber jako reálné číslo $4$ (sinus s nulovou fází). $\hat Z_L=j\omega L$.',
      res=r'$\hat I=1-j$, $\hat U_R=2-2j$, $\hat U_L=2+2j$; $i(t)=1{,}41\sin(t-\pi/4)$, $u_L(t)=2{,}83\sin(t+\pi/4)$; $U_{L0}$ se zvětší (skoro na 4 V).',
      steps=[r'<b>Impedance:</b> $\hat Z_L=j\omega L=2j$, $\hat Z=2+2j$, $|Z|=2\sqrt2$, $\arg=45°$.',
             r'<b>Proud:</b> $\hat I=\dfrac{4}{2+2j}=\dfrac{4(2-2j)}{8}=1-j$, modul $\sqrt2$, fáze $-45°$.',
             r'<b>Napětí:</b> $\hat U_R=2(1-j)=2-2j$, $\hat U_L=2j(1-j)=2+2j$. Kontrola: součet $4$ ✓.',
             r'<b>Časové průběhy</b> (amplituda = modul, fáze = argument): $i(t)=\sqrt2\sin(t-\tfrac\pi4)$, $u_L(t)=2\sqrt2\sin(t+\tfrac\pi4)$.',
             r'<b>$\omega_2=100$:</b> $X_L=200\ \Omega\gg R$, téměř celé napětí je na cívce: $U_{L0}=4\cdot\frac{200}{\sqrt{200^2+4}}\approx4\ \text{V}\gt2{,}83\ \text{V}$. Cívka je pro vysoké frekvence „rozpojení“.'],
      pozor=r'Spočítat fázory správně, ale do časového průběhu napsat $\sin(t)$ bez fáze, nebo zapsat reálnou část místo amplitudy.'),
]

CHYBY = [
 (r'$\hat I=\dfrac{2}{1+j}$. Student: $\hat I=\dfrac{2}{1}+\dfrac{2}{j}=2-2j$.',
  r'Zlomek se nesmí rozdělit podle jmenovatele. Správně rozšířit sdruženým: $\frac{2(1-j)}{2}=1-j$. Kontrola: $(1-j)(1+j)=2$ ✓, kdežto $(2-2j)(1+j)=4$.'),
 (r'RC, $\hat I=1+j$. Student zapsal $i(t)=1\sin(t)+1\cos(t)$ a „amplituda je 1 A“.',
  r'Amplituda je modul fázoru $|1+j|=\sqrt2=1{,}41\ \text{A}$ a fáze $+45°$: $i(t)=1{,}41\sin(t+\frac\pi4)$. Zápis se sinem a kosinem je matematicky totéž, ale amplituda není 1.'),
 (r'Sériové RLC na $\omega=1$, $L=1\ \text{H}$, $C=0{,}5\ \text{F}$. Student: $\hat Z=R+j(\omega L+\omega C)=R+1{,}5j$.',
  r'$\hat Z_C=\frac{1}{j\omega C}=-\frac{j}{\omega C}=-2j$. Celkem $\hat Z=R+j(1-2)=R-j$. Reaktance kondenzátoru se odečítá a je převrácená.'),
]

PAPIR = [
 r'Impedance každého prvku zvlášť ($\hat Z_L=j\omega L$, $\hat Z_C=\frac{1}{j\omega C}$) s dosazenými čísly.',
 r'Komplexní výpočet s rozšířením sdruženým číslem a výsledek ve tvaru $a+jb$ i jako modul a fáze.',
 r'Fázorový diagram se zakreslenými $\hat U$, $\hat I$, $\hat U_R$, $\hat U_C$ (nebo $\hat U_L$) a časové průběhy $X_0\sin(\omega t+\varphi)$.',
]
