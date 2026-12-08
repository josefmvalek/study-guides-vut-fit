/* IUS · další celá zadání ER diagramů (otázka 6, 20 b).
   Používá trenažér zkoušky i kapitola 1: obě stránky přidají úlohy do svého pole TASKS.
   Formát textu: [[fráze|KAT|vysvětlení]], KAT: E entitní množina, A atribut, K klíč/diskriminátor,
   R vztah, V atribut vztahu, X nemodelovat. Model: stejný formát jako DG_* v trenažéru.
   kind: 'off' = oficiální vzorové řešení FIT, 'rec' = zadání rekonstruované z komentáře zkoušejícího,
         'own' = oficiální zadání, řešení sestavené podle pravidel zkoušejícího (oficiální není k dispozici). */
(function(){
const R=[];

/* ===================== 2025/26 · rekonstrukce z komentářů zkoušejícího ===================== */
R.push({name:'Emisní povolenky MINUS (2025)',kind:'rec',year:2025,
 src:'Zkouška 16. 12. 2025, 1. termín, otázka 6 (20 b). Přesný text zadání se nedochoval; zadání je sestavené z podrobného komentáře zkoušejícího, takže všechna místa, za která strhával, v něm jsou.',
 minw:820,
 model:{w:1060,h:700,nodes:[
  {id:'kv',x:420,y:16,t:'Konečné využití',a:['<<PK>> kód využití','název','popis'],kind:'er'},
  {id:'po',x:16,y:170,t:'Právnická osoba',a:['<<PK>> IČO','název','sídlo','datová schránka','datum registrace'],kind:'er'},
  {id:'d',x:420,y:200,t:'Dodávka paliva',st:'<<weak>>',weak:1,a:['<<D>> číslo dodávky','datum dodání','název paliva','typ paliva','skupenství','množství','měrná jednotka','množství CO2'],kind:'er'},
  {id:'fo',x:250,y:500,t:'Fyzická osoba',a:['<<PK>> rodné číslo','jméno','příjmení','adresa','telefon'],kind:'er'},
  {id:'ep',x:840,y:200,t:'Emisní povolenka',a:['<<PK>> číslo povolenky','datum vydání','množství CO2'],kind:'er'}],
 links:[{a:'po',b:'kv',n:'dodává pro',ma:'0..*',mb:'0..*',ny:-12},
  {a:'po',b:'d',n:'dodal',ma:'1',mb:'0..*',ident:1,off:-22},
  {a:'po',b:'d',n:'odebrala',ma:'0..1',mb:'0..*',off:22,ny:6},
  {a:'fo',b:'po',n:'jedná za',ma:'0..1',mb:'0..*',nx:-30},
  {a:'fo',b:'d',n:'odebrala',ma:'0..1',mb:'0..*',nx:26},
  {a:'d',b:'kv',n:'pro využití',ma:'0..*',mb:'1',nx:44},
  {a:'ep',b:'d',n:'pokrývá',ma:'0..*',mb:'0..*',ny:-12,attr:{x:640,y:430,t:'pokrývá',a:['použité množství CO2','datum přiřazení']}},
  {a:'ep',b:'po',n:'vlastní',ma:'0..*',mb:'1',pts:[[930,660],[70,660]],nx:0,ny:-10}]},
 notes:['Dodavatel je jen role Právnické osoby: jedna EM, datum registrace u nedodavatelů zůstane prázdné. Dvě EM (Dodavatel a Právnická osoba) jsou duplicita, za kterou zkoušející strhával.',
  'Povolenka ↔ Dodávka je M:N: použité množství CO2 a datum přiřazení patří vztahu, do žádné z obou EM se nevejdou. To byla nejčastější chyba termínu.',
  'Měrná jednotka je atribut Dodávky (litry, m³, tuny, PRMS se liší podle paliva).',
  'Dodávka je slabá EM na dodavateli s diskriminátorem číslo dodávky (zkoušející to nebral jako velkou chybu).',
  'Odběratel je Fyzická nebo Právnická osoba: dva vztahy, oba 0..1. Elegantnější je UNION (Odběratel); dědičnost tu sedí hůř.',
  'Datum registrace může být alternativně atributem vztahu „dodává pro“ (pak víš, kdy se dodavatel přihlásil ke kterému využití). Obojí zkoušející uznal.',
  'Fyzická osoba jednající za dodavatele je vztah, ne atributy Právnické osoby: stejné údaje potřebuješ i u odběratelů.'],
 text:`[[Ministerstvo životního prostředí ČR|X|Zadavatel systému do ERD nepatří.]] Vás požádalo o návrh informačního systému MINUS pro nové [[emisní obchodování|X|Kontext, ne data.]] v sektoru budov a silniční dopravy. Do MINUS se musí [[registrovat dodavatelé paliv|R|Registrace se váže k dodavateli; datum registrace je jeho atribut.]]. Dodavatelem paliv může být pouze [[právnická osoba|E|Jedna EM pro dodavatele i právnické odběratele, dodavatel je jen role.]], o které MINUS eviduje [[IČO|K]], [[název|A]], [[sídlo|A]] a [[datovou schránku|A]], u dodavatelů navíc [[datum registrace|A|Atribut Právnické osoby (u nedodavatelů prázdný), případně atribut vztahu k Konečnému využití.]]. Za dodavatele při registraci [[jedná jedna fyzická osoba|R|Vztah Fyzická osoba jedná za Právnickou osobu, ne atributy.]]. Dodavatel při registraci uvede, [[pro která konečná využití paliv|R|M:N Právnická osoba – Konečné využití.]] dodává; [[seznam konečných využití|E|Pevný číselník daný ministerstvem: EM s kódem.]] (např. vytápění budov, silniční doprava) je pevně daný a každé konečné využití má svůj [[kód|K]], [[název|A]] a [[popis|A]].

Dodavatelé do MINUS hlásí jednotlivé [[dodávky paliva|E|Slabá EM na dodavateli.]], které jsou v rámci dodavatele [[postupně číslovány|K|Číslo jednoznačné jen u dodavatele → diskriminátor.]]. U dodávky se eviduje [[datum dodání|A]], [[název paliva|A|Samostatná EM Palivo by byla nepřehledná; atribut stačí.]], [[typ paliva|A]], [[skupenství|A]], [[dodané množství|A]] a jeho [[měrná jednotka|A|Různá paliva, různé jednotky → atribut dodávky.]], [[množství vyprodukovaného CO2|A]] a [[konečné využití, pro které bylo palivo dodáno|R|Dodávka 0..* — 1 Konečné využití.]]. [[Odběratelem|R|Dva vztahy (k fyzické i právnické osobě) s 0..1, nebo UNION.]] může být [[fyzická|E]] i právnická osoba. O fyzických osobách MINUS eviduje [[rodné číslo|K|Zadání ho dovoluje považovat za unikátní.]], [[jméno|A]], [[příjmení|A]], [[adresu|A]] a [[telefon|A]].

Emise CO2 z dodaných paliv musí dodavatel pokrýt [[emisními povolenkami|E]]. Každá povolenka má [[unikátní číslo|K]], [[datum vydání|A]] a [[množství CO2|A]], které pokrývá, a MINUS eviduje, [[který dodavatel ji vlastní|R|Povolenka 0..* — 1 Právnická osoba.]]. Jedna povolenka může být [[použita pro pokrytí více dodávek|R|M:N Povolenka – Dodávka.]] a jedna dodávka může být pokryta více povolenkami, proto se zaznamenává, [[jaké množství CO2 z které povolenky bylo použito na kterou dodávku|V|Atribut M:N vztahu.]] a [[kdy k tomuto přiřazení došlo|V|Datum přiřazení je také atribut vztahu.]].`});

R.push({name:'Vesmírné civilizace (2026)',kind:'rec',year:2026,
 src:'Zkouška 19. 1. 2026, 3. termín, otázka 6 (20 b). Text zadání sestavený z komentáře zkoušejícího (dva unární vztahy, proměnné vlastnosti civilizace, složení těles, souřadnice jako funkce času).',
 minw:860,
 model:{w:1120,h:720,nodes:[
  {id:'g',x:16,y:70,t:'Galaxie',a:['<<PK>> katalogové označení','název','typ galaxie','SGX(t)','SGY(t)','SGZ(t)'],kind:'er'},
  {id:'t',x:420,y:70,t:'Vesmírné těleso',a:['<<PK>> katalogové označení','název','hmotnost','poloměr','SGX(t)','SGY(t)','SGZ(t)'],kind:'er'},
  {id:'pl',x:250,y:380,t:'Planeta',a:['typ planety'],kind:'er'},
  {id:'hv',x:480,y:380,t:'Hvězda',a:['typ hvězdy'],kind:'er'},
  {id:'ch',x:880,y:40,t:'Chemický prvek',a:['<<PK>> protonové číslo','značka','název'],kind:'er'},
  {id:'c',x:780,y:560,t:'Vesmírná civilizace',a:['<<PK>> kód civilizace','název','forma života','čas vzniku'],kind:'er'},
  {id:'s',x:330,y:570,t:'Stav civilizace',st:'<<weak>>',weak:1,a:['<<D>> lokální čas','počet jedinců','průměrné IQ','technologická úroveň'],kind:'er'}],
 links:[{a:'g',b:'g',self:1,side:'b',n:'gravitačně svázána',ma:'0..*',mb:'0..*',loop:40},
  {a:'t',b:'t',self:1,side:'t',n:'obíhá kolem',ma:'0..*',mb:'0..*',loop:44},
  {a:'t',b:'g',n:'patří do',ma:'0..*',mb:'0..1',ny:-12},
  {a:'pl',b:'t',type:'gen'},{a:'hv',b:'t',type:'gen'},
  {a:'t',b:'ch',n:'složeno z',ma:'0..*',mb:'0..*',ny:-12,attr:{x:900,y:190,t:'složeno z',a:['podíl (%)']}},
  {a:'c',b:'s',n:'měla',ma:'1',mb:'0..*',ident:1,ny:-12},
  {a:'c',b:'t',n:'vznikla na',ma:'0..*',mb:'1',off:-44,nx:24,ny:30},
  {a:'c',b:'t',n:'obývala',ma:'0..*',mb:'0..*',off:0,nx:10,attr:{x:950,y:500,t:'obývala',a:['od','do']}},
  {a:'c',b:'t',n:'navštívila',ma:'0..*',mb:'0..*',off:44,nx:50,attr:{x:930,y:300,t:'navštívila',a:['čas první sondy','čas prvního jedince']}}]},
 notes:['Proměnné vlastnosti civilizace (počet jedinců, průměrné IQ) potřebují neomezený prostor v čase: slabá EM Stav civilizace s diskriminátorem lokální čas. Chybějící EM je drahá chyba.',
  'Dva unární vztahy: těleso obíhá kolem tělesa (i kolem dvojice či trojice → M:N) a galaxie je gravitačně svázána s galaxiemi.',
  'Složení tělesa: EM Chemický prvek a podíl (%) jako atribut M:N vztahu. Text v jednom atributu by nešel filtrovat.',
  'Souřadnice jsou tři atributy-funkce SGX(t), SGY(t), SGZ(t) u Tělesa i Galaxie. Samostatná EM Poloha nedává smysl (vztahy 1:1 byly chyba).',
  'Typ planety a typ hvězdy nemíchat do jednoho atributu: nejlépe generalizace Planeta a Hvězda, nebo dva atributy (pro jiná tělesa prázdné).',
  'Obývala a navštívila lze sloučit do jednoho vztahu, zkoušející uznal obojí. Povinné i nepovinné členství tělesa v galaxii také (mezigalaktické hvězdy).',
  'Čas je všude jeden atribut (lokální čas od Velkého třesku), žádné dny a roky.'],
 text:`[[Mezigalaktická rada|X|Zadavatel do ERD nepatří.]] Vás požádala o návrh ER diagramu pro informační systém, který bude evidovat vesmírné objekty a civilizace. Čas se v systému měří jako [[lokální čas od Velkého třesku|X|Není EM: všude jeden atribut typu čas.]] a polohy objektů se kvůli rozpínání vesmíru popisují [[trojicí funkcí času SGX(t), SGY(t) a SGZ(t)|A|Tři atributy u Galaxie i u Tělesa, ne samostatná EM Poloha.]] v supergalaktických souřadnicích.

Každá [[galaxie|E]] má unikátní [[katalogové označení|K]], [[název|A]], [[typ|A]] (spirální, eliptická, nepravidelná) a polohu svého středu. Galaxie bývají [[gravitačně svázány s jinými galaxiemi|R|Unární vztah na Galaxii, M:N.]]. Také [[vesmírná tělesa|E]] mají unikátní [[katalogové označení|K]], dále [[název|A]], [[hmotnost|A]], [[poloměr|A]] a polohu a [[patří do galaxie|R|Těleso 0..* — 0..1 Galaxie (existují mezigalaktická tělesa).]]. Tělesa často [[obíhají kolem jiného tělesa či těles|R|Unární M:N vztah (planeta může obíhat dvojhvězdu).]] (např. Měsíc kolem Země, planeta kolem dvojhvězdy). U [[hvězd|E|Generalizace z Tělesa s atributem typ hvězdy.]] se eviduje [[typ hvězdy|A]], u [[planet|E|Generalizace z Tělesa s atributem typ planety.]] [[typ planety|A]]. U tělesa se eviduje i jeho složení: které [[chemické prvky|E|Samostatná EM, aby šla tělesa filtrovat podle prvků.]] obsahuje a [[v jakém podílu (%)|V|Atribut M:N vztahu Těleso – Prvek.]]. Chemický prvek je určen [[protonovým číslem|K]], dále se eviduje [[značka|A]] a [[název|A]].

[[Vesmírná civilizace|E]] je tvořena nejinteligentnější formou života dané planety; má [[kód|K]], [[název|A]], [[formu života|A]] a [[čas vzniku|A]] a [[vznikla na určitém tělese|R|Civilizace 0..* — 1 Těleso.]]. Některé vlastnosti civilizace se ale v čase mění: [[aktuální počet jedinců|E|Proměnné hodnoty v čase → slabá EM Stav civilizace s diskriminátorem lokální čas.]], [[průměrné IQ|A]] a [[technologická úroveň|A]] se zaznamenávají vždy k [[lokálnímu času měření|K|Diskriminátor slabé EM.]]. Systém také eviduje, která tělesa civilizace [[obývala|R|M:N Civilizace – Těleso.]] [[(od kdy do kdy)|V|Atributy vztahu obývala.]] a která [[navštívila|R|M:N, lze sloučit s obývala.]], včetně [[času prvního navštívení sondou a času prvního navštívení jedincem civilizace|V|Atributy vztahu navštívila.]].`});

R.push({name:'Fér potraviny RIP (2026)',kind:'rec',year:2026,
 src:'Zkouška 26. 1. 2026, 4. termín, otázka 6 (20 b). Text zadání sestavený z komentáře zkoušejícího (inspirace portálem Fér potravina).',
 minw:860,
 model:{w:1100,h:720,nodes:[
  {id:'f',x:16,y:200,t:'Firma',a:['<<PK>> zkratka státu','<<PK>> IČO','název','sídlo'],kind:'er'},
  {id:'p',x:420,y:200,t:'Potravina',a:['<<PK>> EAN','název','velikost balení','obsah tuku','země výroby','složení','hodnocení'],kind:'er'},
  {id:'k',x:420,y:16,t:'Kategorie',a:['<<PK>> kód kategorie','název'],kind:'er'},
  {id:'al',x:860,y:60,t:'Alergen',a:['<<PK>> číslo alergenu','název','popis'],kind:'er'},
  {id:'e',x:860,y:300,t:'Éčko',a:['<<PK>> E-kód','název','skupina','škodlivost'],kind:'er'},
  {id:'r',x:420,y:540,t:'Recept',a:['<<PK>> číslo receptu','název','postup','doba přípravy'],kind:'er'}],
 links:[{a:'f',b:'p',n:'vyrábí',ma:'1',mb:'0..*',off:-22},
  {a:'f',b:'p',n:'dováží',ma:'0..*',mb:'0..*',off:22,ny:6},
  {a:'p',b:'p',self:1,side:'r',n:'alternativa k',ma:'0..*',mb:'0..*',loop:40},
  {a:'k',b:'k',self:1,side:'r',n:'je součástí',ma:'0..*',mb:'0..1',loop:44},
  {a:'p',b:'k',n:'patří do',ma:'0..*',mb:'1',nx:40},
  {a:'p',b:'al',n:'obsahuje',ma:'0..*',mb:'0..*',nx:-10},
  {a:'p',b:'e',n:'přidáno',ma:'0..*',mb:'0..*',ny:14,attr:{x:700,y:460,t:'přidáno',a:['procento']}},
  {a:'r',b:'p',n:'doporučuje',ma:'0..*',mb:'1..*',nx:44,attr:{x:200,y:470,t:'doporučuje',a:['množství']}}]},
 notes:['Dva unární vztahy: alternativní potraviny (M:N na Potravině) a hierarchie kategorií (je součástí 0..1). Atribut „úroveň“ kategorie je zbytečný: pozná se z unárního vztahu.',
  'Recept NEMÁ vztah k Alergenům ani Éčkům: souhrn se odvodí přes doporučené potraviny. Nadbytečný vztah stojí polovinu bodů chybějícího.',
  'Výrobce a dovozce jsou role jedné EM Firma: dva vztahy s různou kardinalitou (výrobce právě jeden, dovozců 0..*).',
  'IČO si přiděluje každý stát sám: PK = zkratka státu + IČO (nebo Firma slabá na EM Stát).',
  'Procento éčka v potravině je atribut M:N vztahu, ne atribut Éčka ani Potraviny.',
  'Země výroby je atribut Potraviny; nejde odvodit ze sídla výrobce (pobočky v jiných zemích).'],
 text:`[[Spotřebitelská organizace|X|Zadavatel do ERD nepatří.]] Vás požádala o návrh ER diagramu pro portál RIP, který spotřebitelům pomáhá vybírat potraviny. Každá [[potravina|E]] je identifikována [[čárovým kódem (EAN)|K]] a RIP o ní eviduje [[název|A]], [[velikost balení|A]], [[obsah tuku|A]], [[zemi výroby|A|Nejde odvodit ze sídla výrobce.]], [[složení|A]], [[hodnocení portálu|A]], [[výrobce|R|Firma 1 — 0..* Potravina.]] (každou potravinu vyrábí právě jeden výrobce) a [[dodavatele, kteří ji dovážejí do ČR|R|Druhý vztah Firma – Potravina, M:N, členství 0 (výrobce může distribuovat sám).]]. U každé potraviny portál nabízí [[alternativní potraviny|R|Unární M:N vztah na Potravině.]] (např. bílý jogurt jiného výrobce či s jiným obsahem tuku). [[Firmy|E|Jedna EM pro výrobce i dodavatele.]] jsou identifikovány [[IČO, které si každý stát přiděluje sám, takže se uvádí i zkratka státu|K|Složený PK: stát + IČO.]]; dále se eviduje [[název|A]] a [[sídlo|A]].

Potraviny jsou zařazeny do [[kategorií|E]] ([[kód|K]], [[název|A]]), které tvoří [[hierarchii|R|Unární vztah Kategorie je součástí Kategorie (0..1).]] (mléčné výrobky → jogurty → bílé jogurty); potravina [[patří do jedné kategorie|R]]. RIP eviduje [[alergeny|E]] ([[číslo|K]], [[název|A]], [[popis|A]]) [[obsažené v potravině|R|M:N Potravina – Alergen.]] a přidaná [[éčka|E]] ([[E-kód|K]], [[název|A]], [[skupina|A]], [[míra škodlivosti|A]]) včetně [[procenta, v jakém bylo éčko do potraviny přidáno|V|Atribut M:N vztahu Potravina – Éčko.]].

Na portálu jsou i [[recepty|E]] ([[unikátní číslo|K]], [[název|A]], [[postup|A]], [[doba přípravy|A]]), u kterých jsou [[doporučené potraviny|R|M:N Recept – Potravina.]] a jejich [[množství|V]]. U receptu RIP [[zobrazuje souhrn alergenů a éček všech doporučených potravin|X|Odvoditelné přes doporučené potraviny: žádný vztah Recept – Alergen ani Recept – Éčko.]].`});

/* ===================== 2011/12 · oficiální vzorová řešení FIT ===================== */
R.push({name:'Vězeňská služba (2012)',kind:'off',year:2012,
 src:'Zkouška 9. 1. 2012, 8:00, varianta B. Vzorové řešení FIT (Křena, Kočí).',minw:820,
 model:{w:1060,h:660,nodes:[
  {id:'o',x:16,y:16,t:'Osoba',a:['<<PK>> UČO','jméno(a)','příjmení','rodné příjmení','datum narození','pohlaví','místo narození','RČ','státní občanství','rodinný stav'],kind:'er'},
  {id:'ad',x:740,y:16,t:'Adresa',a:['<<PK>> stát','kraj','okres','obec','část obce','<<PK>> PSČ','ulice','<<PK>> číslo popisné','číslo orientační'],kind:'er'},
  {id:'v',x:16,y:330,t:'Výkon',st:'<<weak>>',weak:1,a:['<<D>> pořadí','číslo rozhodnutí','datum vydání','orgán','typ výkonu','typ věznice','doba','datum nástupu','datum propuštění'],kind:'er'},
  {id:'vz',x:740,y:420,t:'Věznice',a:['<<PK>> zkratka','název','účel','typ','kapacita'],kind:'er'}],
 links:[{a:'o',b:'ad',n:'trvalý pobyt',ma:'0..*',mb:'0..*',ny:-12,attr:{x:400,y:220,t:'trvalý pobyt',a:['od','do']}},
  {a:'o',b:'v',n:'nastoupila',ma:'1',mb:'1..*',ident:1,nx:50},
  {a:'v',b:'vz',n:'vykonávala ve',ma:'0..*',mb:'1..*',ny:-12,attr:{x:400,y:560,t:'vykonávala ve',a:['od','do']}},
  {a:'vz',b:'ad',n:'umístěna na',ma:'0..*',mb:'1',nx:50}]},
 notes:['Adresa je EM: slouží jako trvalý pobyt více osob a i věznice jsou na adresách. PK je složený: stát + PSČ + číslo popisné (zadání říká, v čem je co unikátní).',
  'Historie trvalých pobytů je M:N Osoba – Adresa s atributy od a do.',
  'Výkon je slabá EM na Osobě s diskriminátorem pořadí výkonu.',
  'Místo výkonu se může měnit: M:N Výkon – Věznice s atributy od, do (vzorové řešení nepředpokládá opakované umístění do téže věznice v rámci jednoho výkonu).',
  'RČ není unikátní (zadání to říká), proto UČO.'],
 text:`Vytvořte co nejjednodušší ER diagram, který bude základem informačního systému (IS) pro evidenci [[osob|E]] (EO) ve výkonu zabezpečovací detence, ve výkonu vazby a trestu odnětí svobody, kterou musí [[Vězeňská služba ČR|X|Zadavatel do ERD nepatří.]] vést. O jednotlivých osobách je nutné evidovat [[jméno, případně jména|A]], [[příjmení|A]], [[rodné příjmení|A]], [[datum narození|A]], [[pohlaví|A]], [[místo narození|A]], [[rodné číslo|A|Zadání výslovně říká, že RČ nelze považovat za unikátní → jen atribut.]], [[státní občanství|A]], [[rodinný stav|A]], [[adresu místa trvalého pobytu|R|Adresa je EM, osoba k ní má vztah.]], včetně [[předchozích adres místa trvalého pobytu|R|Neomezený počet → M:N vztah Osoba – Adresa.]] (jejich počet je obecně neomezený) a [[počátek a konec každého trvalého pobytu|V|Atributy vztahu trvalý pobyt.]]. Vzhledem k určení systému nelze rodné číslo považovat za unikátní, proto IS každé nově zadané osobě vygeneruje [[unikátní číslo (UČO)|K]]. Stejně tak nestačí vést [[adresu|E|Adresa složená z mnoha částí a sdílená osobami i věznicemi → EM.]] jako jeden atribut, ale je nutné rozlišit [[stát|K|Část složeného PK.]], [[kraj|A]], [[okres|A]], [[obec|A]], [[část obce|A]], [[poštovní směrovací číslo (PSČ)|K|Část složeného PK.]], [[ulici|A]], [[číslo popisné|K|Část složeného PK.]] a [[číslo orientační|A]]. Můžete předpokládat, že stát, PSČ a číslo popisné je vždy známo, přičemž číslo popisné je unikátní pro oblast s daným PSČ a PSČ je unikátní v rámci daného státu. Navrhněte IS EO s ohledem na to, že jedna adresa běžně slouží jako trvalý pobyt pro více osob současně. V IS EO musí být uchováno [[číslo rozhodnutí|A]], na základě kterého osoba do věznice [[nastoupila|R|Osoba 1 — 1..* Výkon, identifikující.]], [[datum vydání rozhodnutí|A]] a [[orgán (soud)|A|Stačí atribut, o soudech nic dalšího nevíme.]], který rozhodnutí vydal, dále pak [[typ výkonu|A]] (zabezpečovací detence, vazba, trest odnětí svobody), případně [[typ věznice|A]], [[doba výkonu|A]], [[pořadí výkonu pro danou osobu|K|Diskriminátor slabé EM Výkon.]], [[datum nástupu|A]] a [[propuštění|A]] a [[místo výkonu (věznice)|R|M:N Výkon – Věznice.]], které se může v průběhu výkonu i opakovaně změnit. [[Přesnou historii umístění|V|Atributy od a do vztahu vykonávala ve.]] jednotlivých osob ve věznicích musí být možné v IS EO vyhledat, přičemž [[umístění osob do jednotlivých cel|X|Zadání výslovně říká, že se nesleduje.]] se v IS EO nesleduje. [[Věznice|E]] má svoji [[zkratku|K]] (v rámci ČR je unikátní), [[název|A]], [[kapacitu|A]] a [[adresu|R|Věznice 0..* — 1 Adresa.]]. Na jedné adrese může být umístěno více věznic různého určení nebo typu. Vězeňské zařízení je určeno pro jeden z následujících [[účelů|A]]: pro výkon trestu odnětí svobody (věznice), pro výkon vazby (vazební věznice) nebo pro výkon zabezpečovací detence (detenční ústav). Každá věznice (určená pro výkon trestu odnětí svobody) je určitého [[typu|A]]: pro mladistvé, s dohledem, s dozorem, s ostrahou nebo se zvýšenou ostrahou.`});

R.push({name:'Politická strana (2012)',kind:'off',year:2012,
 src:'Zkouška 9. 1. 2012, 10:00, varianta C. Vzorové řešení FIT (Křena, Kočí).',minw:860,
 model:{w:1100,h:700,nodes:[
  {id:'fo',x:16,y:110,t:'Fyzická osoba',a:['<<PK>> RČ','jméno','příjmení','tituly','datum narození','adresa','telefon','e-mail'],kind:'er'},
  {id:'pr',x:420,y:110,t:'Příjem',a:['<<PK>> rok','<<PK>> číslo','datum','částka','typ příjmu','druh příspěvku','způsob plnění','popis'],kind:'er'},
  {id:'po',x:860,y:130,t:'Právnická osoba',a:['<<PK>> IČO','název','sídlo'],kind:'er'},
  {id:'cl',x:360,y:480,t:'Člen',a:['<<PK>> členské číslo','členem od','členem do','aktuální funkce'],kind:'er'},
  {id:'vy',x:820,y:440,t:'Výdaj',a:['<<PK>> rok','<<PK>> číslo','datum','částka','typ výdaje','popis'],kind:'er'}],
 links:[{a:'fo',b:'po',n:'jedná za',ma:'1..*',mb:'0..*',pts:[[110,40],[950,40]],ny:-10},
  {a:'fo',b:'pr',n:'darovala',ma:'0..1',mb:'0..*',ny:-12},
  {a:'po',b:'pr',n:'darovala',ma:'0..1',mb:'0..*',ny:-12},
  {a:'fo',b:'cl',n:'je',ma:'1',mb:'0..1'},
  {a:'cl',b:'pr',n:'zajistil',ma:'0..1',mb:'0..*',nx:30},
  {a:'pr',b:'vy',n:'souvisí s',ma:'0..*',mb:'0..*',nx:30},
  {a:'cl',b:'vy',n:'odpovídá za',ma:'1',mb:'0..*',ny:-12},
  {a:'po',b:'vy',n:'pro',ma:'0..1',mb:'0..*',nx:30},
  {a:'fo',b:'vy',n:'pro',ma:'0..1',mb:'0..*',pts:[[90,670],[900,670]],ny:-10}]},
 notes:['Dárce i příjemce výdaje je buď fyzická, nebo právnická osoba: vždy dva vztahy s 0..1 (nebo UNION).',
  'Člen je vztažený k Fyzické osobě 1 : 0..1, údaje o osobě se neopakují.',
  'Příjmy i výdaje jsou číslované v rámci roku: složený PK rok + číslo (dvě nezávislé řady).',
  'Souvislost příjmů a výdajů je M:N bez omezení.',
  'Za právnickou osobu jedná vždy aspoň jedna fyzická osoba: 1..*.'],
 text:`Vytvořte co nejjednodušší ER diagram, který bude základem informačního systému (IS) [[politické strany|X|Strana je provozovatel systému, ne EM.]] (PS), která potřebuje evidovat své členy, příjmy a výdaje. Mezi příjmy strany patří dary, členské příspěvky (tj. dary od členů strany) a příspěvky ze státního rozpočtu (to představuje [[typ příjmu|A]]), přičemž příspěvky ze státního rozpočtu se dělí na stálý příspěvek, příspěvek za volby a na příspěvek za mandáty (to představuje [[druh příspěvku|A]]). Jednotlivé [[příjmy|E]] jsou [[očíslovány v rámci aktuálního kalendářního roku|K|Složený PK rok + číslo.]] a kromě [[data příjmu|A]], [[přijaté částky|A]], typu příjmu, případně druhu příspěvku a [[způsobu plnění|A]] (peněžní nebo nepeněžní) je v IS PS uveden i [[stručný popis příjmu|A]], [[který člen strany příjem zajistil|R|Člen 0..1 — 0..* Příjem.]] a u darů a členských příspěvků též [[dárce|R|Dva vztahy darovala: k fyzické i právnické osobě, 0..1.]]. Dárcem je buď [[fyzická|E]] nebo [[právnická osoba|E]]. O fyzické osobě je třeba evidovat [[jméno|A]], [[příjmení|A]], [[tituly|A]], [[adresu|A]], [[datum narození|A]], [[rodné číslo|K]] (lze považovat za unikátní), [[telefon|A]] a [[e-mail|A]], zatímco o právnické osobě stačí její [[IČO|K]] (lze považovat za unikátní), [[název|A]], [[sídlo|A]] a [[fyzickou osobu nebo osoby, které za ni mohou jednat|R|FO 1..* — 0..* PO.]] (vždy existuje alespoň jedna). [[Výdaje|E]] jsou v daném kalendářním roce [[očíslovány nezávisle na očíslování příjmů|K|Složený PK rok + číslo.]] a zahrnují provozní výdaje, mzdové výdaje, daně a poplatky a výdaje na volby (to představuje [[typ výdaje|A]]). Dále je třeba v IS PS uchovávat [[datum|A]] a [[stručný popis výdaje|A]], [[vydanou částku|A]], [[kdo byl jejím příjemcem|R|Dva vztahy pro: k fyzické i právnické osobě.]] (může to být právnická nebo fyzická osoba) a [[který člen strany za výdaj odpovídá|R|Člen 1 — 0..* Výdaj.]]. Pro řízení financí strany je nutné sledovat, [[které výdaje souvisely se kterými příjmy|R|M:N Příjem – Výdaj.]] (nepředpokládejte žádné omezení na počet vzájemně souvisejících příjmů nebo výdajů). [[Členem strany|E]] může být [[pouze fyzická osoba|R|Fyzická osoba 1 — 0..1 Člen.]], které je přiděleno [[unikátní členské číslo|K]] a je v IS PS poznamenáno, [[od kdy|A]] případně [[do kdy|A]] byla členem strany (pro jednoduchost nepředpokládejte opakovaný vstup do strany), a jakou [[aktuálně zastává ve straně funkci|A|Kumulaci funkcí neřešíme → atribut.]] (kumulaci více funkcí neřešte).`});

R.push({name:'Registr dárců dřeně (2012)',kind:'off',year:2012,
 src:'Zkouška 9. 1. 2012, 10:00, varianta D. Vzorové řešení FIT (Křena, Kočí).',minw:860,
 model:{w:1100,h:900,nodes:[
  {id:'d',x:16,y:250,t:'Dárce',a:['<<PK>> kód dárce','jméno','příjmení','datum narození','adresa','telefon','e-mail','pojišťovna','datum registrace'],kind:'er'},
  {id:'ch',x:420,y:16,t:'Charakteristika dárce',a:['<<PK>> kód dárce','věk','pohlaví','hmotnost','krevní skupina','CMV status','HLA typizace','datum vyšetření'],kind:'er'},
  {id:'c',x:440,y:290,t:'Centrum',a:['<<PK>> zkratka','název','typ','adresa'],kind:'er'},
  {id:'p',x:860,y:250,t:'Pacient',a:['<<PK>> kód pacienta','jméno','příjmení','RČ','pohlaví','hmotnost','krevní skupina','CMV status','HLA typizace','diagnóza'],kind:'er'},
  {id:'o',x:420,y:580,t:'Odběr',a:['<<PK>> kód odběru','datum a čas odběru','datum a čas aplikace','pořadí','typ','důvod druhého odběru','hematologické parametry','test sterility','infekční markery','minimální teplota','maximální teplota','komplikace'],kind:'er'}],
 links:[{a:'d',b:'ch',n:'má',ma:'1',mb:'0..1',pts:[[100,130]],ny:-12},
  {a:'ch',b:'c',n:'zaregistrovalo',ma:'0..*',mb:'1',nx:-50},
  {a:'d',b:'c',n:'zaregistrovalo',ma:'0..*',mb:'1',ny:-12},
  {a:'c',b:'p',n:'pečuje o',ma:'1',mb:'0..*',ny:-12},
  {a:'d',b:'o',n:'od',ma:'1',mb:'0..*',nx:-20},
  {a:'c',b:'o',n:'provedlo',ma:'1',mb:'0..*',off:-36,nx:-74},
  {a:'c',b:'o',n:'aplikovalo',ma:'0..1',mb:'0..*',off:36,nx:80},
  {a:'p',b:'o',n:'pro',ma:'1',mb:'0..*',nx:20}]},
 notes:['Údaje o dárci jsou rozdělené kvůli přístupu: primární identifikace (Dárce) a Charakteristika dárce 1 : 0..1, protože charakteristika vzniká až po vyšetření.',
  'Dárcovská i transplantační centra mají stejné údaje: jedna EM Centrum s atributem typ a různé vztahy (zaregistrovalo, pečuje o, provedlo, aplikovalo).',
  'Odběr zná dárce, příjemce a dvě centra: odběr provede jedno centrum, aplikaci (zatím nemusí proběhnout) jiné → 0..1.',
  'První/druhý odběr je atribut pořadí, důvod druhého odběru je atribut (prázdný u prvního).'],
 text:`Vytvořte co nejjednodušší ER diagram, který bude základem informačního systému (IS) národního registru dárců dřeně (NRDD). Každý [[dárce|E]] má v IS NRDD přiděleno [[unikátní kódové číslo|K]], které znemožňuje jeho identifikaci (lze na jeho základě zjistit pouze to, [[ve kterém dárcovském centru byl zaregistrován|R|Dárce 0..* — 1 Centrum.]]). Protože identita dárce nesmí být přístupná příjemci, jsou informace o dárcích v IS NRDD rozděleny na část primární identifikace ([[jméno|A]], [[příjmení|A]], [[datum narození|A]], [[adresa|A]], [[telefon|A]], [[e-mail|A]], [[zdravotní pojišťovna|A]] a [[datum registrace|A]]), ke které mají přístup výhradně pracovníci dárcovského centra, které dárce zaregistrovalo, a [[charakteristiku dárce|E|Oddělená EM 1 : 0..1 kvůli přístupu.]] ([[věk|A]], [[pohlaví|A]], [[hmotnost|A]], [[krevní skupina|A]], [[CMV status|A]], [[HLA typizace|A]] a [[datum vyšetření|A]]), která je získána do měsíce po registraci dárce a která slouží pro vyhledávání vhodného dárce. O [[pacienty|E]], jejichž diagnóza indikuje transplantaci krvetvorných buněk, [[pečují transplantační centra|R|Centrum 1 — 0..* Pacient.]]. Každý pacient má přiděleno [[unikátní kódové číslo|K]] znemožňující jeho identifikaci. K údajům o pacientovi ([[jméno|A]], [[příjmení|A]], [[rodné číslo|A]], [[pohlaví|A]], [[hmotnost|A]], [[krevní skupina|A]], [[CMV status|A]], [[HLA typizace|A]] a [[diagnóza|A]]) mají přístup pouze pracovníci jeho transplantačního centra. Je-li pro pacienta nalezen vhodný dárce, je proveden [[odběr|E]]. Každý odběr má svůj [[unikátní číselný kód|K]], přičemž se eviduje [[dárce|R|Dárce 1 — 0..* Odběr.]], [[datum a čas odběru|A]], [[příjemce|R|Pacient 1 — 0..* Odběr.]], [[datum a čas aplikace|A]], [[zda se jednalo o odběr první nebo druhý|A]], [[typ odběru|A]] (při prvním se odebírá štěp kostní dřeně nebo krevní krvetvorné buňky, při druhém lze odebrat i krevní lymfocyty, plnou krev či krevní destičky). U druhého odběru se zaznamenává i [[důvod, proč se provádí|A]]. Dále se uchovávají informace jako [[hematologické parametry|A]], [[test sterility|A]], [[infekční markery|A]], [[minimální|A]] a [[maximální teplota při transportu|A]] a [[zaznamenané komplikace|A]]. U [[dárcovských a transplantačních center|E|Jedna EM Centrum s atributem typ.]] stačí znát [[unikátní zkratku|K]], [[název|A]], [[typ|A]] a [[adresu|A]].`});

R.push({name:'Restaurace s kreativní kuchyní (2012)',kind:'off',year:2012,
 src:'Druhý opravný termín 1. 2. 2012. Vzorové řešení FIT (Křena, Kočí).',minw:860,
 model:{w:1100,h:700,nodes:[
  {id:'al',x:16,y:16,t:'Alergen',a:['<<PK>> název','popis','projevy alergie','první pomoc'],kind:'er'},
  {id:'su',x:16,y:250,t:'Surovina',a:['<<PK>> označení','název','MJ','aktuální množství','kategorie'],kind:'er'},
  {id:'pi',x:16,y:520,t:'Přísada',a:['<<PK>> E-kód','název','popis','kategorie','skóre škodlivosti'],kind:'er'},
  {id:'pk',x:420,y:220,t:'Pokrm',a:['<<PK>> jméno','druh','popis přípravy','doba přípravy','datum vytvoření','cena','v nabídce od','vyřazeno z nabídky'],kind:'er'},
  {id:'z',x:860,y:200,t:'Zaměstnanec',a:['<<PK>> osobní číslo','jméno','příjmení','adresa','telefon','e-mail','od','do','funkce'],kind:'er'},
  {id:'j',x:440,y:520,t:'Jídlo',a:['<<PK>> datum','<<PK>> pořadí','stůl','čas objednávky','čas servírování'],kind:'er'}],
 links:[{a:'su',b:'al',n:'obsahuje',ma:'0..*',mb:'0..*',nx:40},
  {a:'su',b:'pi',n:'obsahuje',ma:'0..*',mb:'0..*',nx:40},
  {a:'pk',b:'su',n:'vyžaduje',ma:'0..*',mb:'1..*',ny:-12,attr:{x:250,y:120,t:'vyžaduje',a:['množství']}},
  {a:'pk',b:'z',n:'zavedl',ma:'0..*',mb:'1..*',ny:-12},
  {a:'pk',b:'j',n:'je',ma:'1',mb:'0..*',nx:20},
  {a:'j',b:'z',n:'připravil',ma:'0..*',mb:'1',off:-20,nx:-20},
  {a:'j',b:'z',n:'servíroval',ma:'0..*',mb:'1',off:22,nx:30}]},
 notes:['Pokrm (recept) a Jídlo (konkrétní objednané jídlo) jsou dvě různé EM, stejně jako chemikálie a nádoba nebo zboží a kus.',
  'Jídlo je číslované v rámci dne: složený PK datum + pořadí.',
  'Množství suroviny v pokrmu je atribut M:N vztahu vyžaduje.',
  'Kuchař a číšník jsou role Zaměstnance: dva vztahy, žádné další EM.',
  'Alergeny a přísady patří surovinám, ne pokrmům: u pokrmu se odvodí.'],
 text:`Vytvořte co nejjednodušší ER diagram, který bude základem informačního systému pro restauraci s kreativní kuchyní (IS RKK). Veškeré [[pokrmy|E]], které restaurace nabízí, jsou autorským dílem v ní zaměstnaných kuchařů. Každý pokrm má [[unikátní jméno|K]] a patří mezi jeden z následujících [[druhů pokrmů|A]]: předkrm, polévka, těstoviny, hlavní chod nebo dezert. IS RKK o pokrmu uchovává [[seznam surovin potřebných pro jeho přípravu|R|M:N Pokrm – Surovina.]] včetně jejich [[množství|V]], [[popis|A]] a celkovou [[dobu jeho přípravy|A]], [[kdo pokrm zavedl|R|Pokrm 0..* — 1..* Zaměstnanec.]] (na vymyšlení pokrmu se mohlo podílet i více kuchařů), [[cenu|A]], za kterou je nabízen klientům, [[datum posledního zařazení do jídelního lístku|A]], a u pokrmů, které nejsou aktuálně nabízeny, i to, [[kdy byl z nabídky vyřazen|A]]. Restaurace dbá na kvalitu podávaných jídel, a proto potřebuje vést pečlivou evidenci používaných surovin. Každá [[surovina|E]] má své [[unikátní označení|K]], dále pak [[jméno|A]] a [[měrnou jednotku|A]], která se používá pro její odměřování, a [[aktuálně dostupné množství|A]]. Suroviny se dělí do [[kategorií|A|Výčet hodnot → atribut.]] (maso, ryby, mléko, sýry, ořechy, ovoce, zelenina, koření nebo ostatní). U každé suroviny je dále poznamenáno, [[jaké obsahuje alergeny|R|M:N Surovina – Alergen.]] a [[jaké potravinářské přísady|R|M:N Surovina – Přísada.]]. [[Alergen|E]] je identifikován svým [[názvem|K]] a je třeba znát jeho [[popis|A]], [[projevy alergie|A]] a [[první pomoc|A]]. [[Potravinářské přísady|E]] jsou identifikovány pomocí tzv. [[E-kódů|K]], a kromě [[názvu|A]] bude v IS RKK uchováván i jejich [[popis|A]], [[kategorie|A]] (např. barviva, emulgátory, konzervační látky) a [[skóre škodlivosti|A]] (0 – neškodné, 1 – podezřelé, 2 – zdraví škodlivé, 3 – zakázané). Nepředpokládejte žádná omezení na obsah alergenů nebo přísad v jednotlivých surovinách. IS RKK bude používán nejenom pro uchovávání receptů, ale také pro sledování [[servírovaných jídel|E|Konkrétní objednané jídlo, jiná EM než Pokrm.]]. [[V rámci daného dne budou objednaná jídla postupně očíslována|K|Složený PK datum + pořadí.]] a bude poznačeno, [[kdy bylo jídlo objednáno|A]], [[který kuchař jídlo připravil|R|Jídlo 0..* — 1 Zaměstnanec.]] (pokud se na přípravě jídla podílelo více kuchařů, stačí zaznamenat pouze kuchaře, který přípravu řídil), [[kdy bylo jídlo servírováno|A]], [[na který stůl|A|Stůl stačí jako atribut.]] a [[kterým číšníkem|R|Druhý vztah Jídlo – Zaměstnanec.]]. Každý [[zaměstnanec|E]] restaurace má své [[unikátní osobní číslo|K]] a v IS RKK bude jeho [[jméno|A]], [[příjmení|A]], [[adresa|A]], [[telefon|A]], [[e-mail|A]], [[kdy začal v restauraci pracovat|A]], u bývalých zaměstnanců i [[kdy skončil|A]], a jakou měl [[funkci|A]].`});

/* ===================== 2015/16 · oficiální zadání, řešení podle pravidel zkoušejícího ===================== */
R.push({name:'Elektronická evidence tržeb (2016)',kind:'own',year:2016,
 src:'Zkouška 12. 1. 2016, 12:00, skupina A (sbírka zadání FIT 2015/16, bez vzorového řešení).',minw:820,
 model:{w:1060,h:640,nodes:[
  {id:'s',x:16,y:16,t:'Společnost',a:['<<PK>> DIČ','IČO','název','právní forma','sídlo','datová schránka'],kind:'er'},
  {id:'o',x:440,y:16,t:'Osoba',a:['<<PK>> rodné číslo','jméno','příjmení','adresa','telefon'],kind:'er'},
  {id:'pv',x:16,y:330,t:'Provozovna',st:'<<weak>>',weak:1,a:['<<D>> číslo provozovny','označení','adresa','otevírací doba'],kind:'er'},
  {id:'u',x:440,y:330,t:'Účtenka',a:['<<PK>> číslo dokladu','kód pokladny','datum a čas vystavení','celková cena s DPH','celková výše DPH','zaplaceno','vráceno'],kind:'er'},
  {id:'pl',x:830,y:330,t:'Položka účtenky',st:'<<weak>>',weak:1,a:['<<D>> pořadí položky','název','měrná jednotka','cena za MJ bez DPH','množství','sazba DPH'],kind:'er'}],
 links:[{a:'s',b:'o',n:'jednatel',ma:'0..*',mb:'0..*',ny:-12,attr:{x:250,y:180,t:'jednatel',a:['od','do']}},
  {a:'s',b:'pv',n:'má',ma:'1',mb:'0..*',ident:1,nx:30},
  {a:'u',b:'o',n:'vystavila',ma:'0..*',mb:'1',nx:40},
  {a:'u',b:'pv',n:'vystavena v',ma:'0..*',mb:'1',ny:-12},
  {a:'u',b:'pl',n:'obsahuje',ma:'1',mb:'1..*',ident:1,ny:-12}]},
 notes:['Jednatelství je M:N Společnost – Osoba s obdobím od–do (opakované jednatelství zadání vylučuje, atribut vztahu tedy stačí).',
  'Provozovny jsou číslované v rámci společnosti: slabá EM.',
  'Položka účtenky nemá vlastní identifikátor: slabá EM na Účtence s diskriminátorem pořadí (přidaný). Sazba DPH je výčet → atribut.',
  'Jedna EM Osoba pro jednatele i pokladní: stejné údaje, dvě role.',
  'Vztah Účtenka – Provozovna zadání přímo nezmiňuje, ale bez něj systém nezjistí, čí tržba to je (kód pokladny je jen atribut). Kdo ho vynechá a místo něj má Účtenka – Společnost, je to také obhajitelné. Toto řešení není oficiální.'],
 text:`[[Ministerstvo financí ČR|X|Zadavatel do ERD nepatří.]] Vás požádalo o vytvoření systému pro elektronickou evidenci tržeb (EET). Navrhněte co nejjednodušší ER diagram pro centrální informační systém EET (CIS EET) splňující následující požadavky. CIS EET bude evidovat všechny [[společnosti|E]] působící v ČR, na které se EET vztahuje. O každé společnosti je nutné znát její [[IČO|A]], [[DIČ (lze ho považovat za unikátní)|K]], [[název|A]], [[právní formu|A]], [[sídlo|A]], [[datovou schránku|A]], [[současné i minulé jednatele společnosti|R|M:N Společnost – Osoba.]], a to včetně [[období, kdy za společnost mohli jednat|V|Atributy od, do vztahu jednatel.]], a [[všechny její provozovny|R|Společnost 1 — 0..* Provozovna, identifikující.]]. Společnost může mít v jeden okamžik více jednatelů a jedna osoba může současně jednat za více společností. Pro jednoduchost ale můžete předpokládat, že žádná osoba se nestane jednatelem téže společnosti opakovaně. [[Provozovny|E]] jsou [[v rámci každé společnosti očíslovány|K|Diskriminátor slabé EM.]] a kromě jejich [[označení|A]] a [[adresy|A]] CIS EET eviduje i jejich [[otevírací dobu|A]] (tu stačí uchovávat jako jedno textové pole).

CIS EET bude evidovat všechny vystavené [[účtenky|E]], přičemž každé z nich přiřadí [[unikátní číslo dokladu|K]]. Kromě tohoto čísla bude v CIS EET uložen [[kód elektronické pokladny|A]], ze které byla účtenka vystavena, [[datum a čas vystavení|A]], [[kdo účtenku vystavil|R|Účtenka 0..* — 1 Osoba.]], za jaké zboží či služby byla účtenka vystavena (o každé [[položce účtenky|E|Slabá EM na Účtence.]] je kromě jejího [[názvu|A]] třeba znát i [[měrnou jednotku|A]], [[cenu za jednotku bez DPH|A]], [[množství|A]] a [[sazbu DPH|A|Výčet sazeb → atribut.]] – máme základní sazbu 21 %, první sníženou sazbu 15 %, druhou sníženou sazbu 10 % a zboží a služby nepodléhající DPH), [[celková cena s DPH|A]], [[celková výše DPH|A]], [[kolik bylo zaplaceno|A]] a [[kolik vráceno|A]]. U [[osob|E|Jedna EM pro jednatele i vystavující.]] jednajících za společnost i vystavujících účtenky bude v CIS EET uloženo jejich [[rodné číslo|K]] (které lze považovat za unikátní), [[jméno|A]], [[příjmení|A]], [[adresa|A]] a [[telefon|A]].`});

R.push({name:'Evidence plných mocí (2016)',kind:'own',year:2016,
 src:'Zkouška 12. 1. 2016, 12:00, skupina B (sbírka zadání FIT 2015/16, bez vzorového řešení).',minw:860,
 model:{w:1100,h:760,nodes:[
  {id:'o',x:16,y:16,t:'Osoba',a:['<<PK>> osobní číslo','jméno','příjmení','tituly před','tituly za','pracovní zařazení','datum narození','trvalé bydliště','e-mail','telefonní klapka'],kind:'er'},
  {id:'vf',x:420,y:16,t:'Výkon funkce',st:'<<weak>>',weak:1,a:['<<D>> pořadí','od','do'],kind:'er'},
  {id:'f',x:830,y:16,t:'Funkce',a:['<<PK>> kód funkce','plný název','délka funkčního období','organizační jednotka'],kind:'er'},
  {id:'pm',x:400,y:300,t:'Plná moc',a:['<<PK>> číslo','datum udělení','typ platnosti','platí do','popis oprávnění','datum konce','důvod ukončení'],kind:'er'},
  {id:'tu',x:830,y:330,t:'Typ úkonu',a:['<<PK>> kód typu','název','popis'],kind:'er'},
  {id:'uk',x:420,y:600,t:'Úkon',st:'<<weak>>',weak:1,a:['<<D>> číslo úkonu','datum provedení','popis'],kind:'er'}],
 links:[{a:'o',b:'vf',n:'zastávala',ma:'1',mb:'0..*',ident:1,ny:-12},
  {a:'f',b:'vf',n:'zastávána',ma:'1',mb:'0..*',ident:1,ny:-12},
  {a:'pm',b:'o',n:'udělil',ma:'0..*',mb:'1',off:-22,nx:-30},
  {a:'pm',b:'o',n:'přijal',ma:'0..*',mb:'1',off:22,nx:30},
  {a:'pm',b:'f',n:'váže se na',ma:'0..*',mb:'0..1',nx:30},
  {a:'pm',b:'tu',n:'opravňuje k',ma:'0..*',mb:'1..*',ny:-12},
  {a:'tu',b:'f',n:'implicitně oprávněna',ma:'0..*',mb:'0..*',nx:70},
  {a:'pm',b:'uk',n:'na základě',ma:'1',mb:'0..*',ident:1,nx:40},
  {a:'uk',b:'tu',n:'je typu',ma:'0..*',mb:'1',nx:40}]},
 notes:['Funkci lze zastávat opakovaně a eviduje se, po kolikáté: atribut vztahu nestačí (unese jen jedno období na dvojici osoba–funkce) → EM Výkon funkce identifikovaná Osobou, Funkcí a pořadím.',
  'Zmocnitel i zmocněnec jsou role Osoby: dva vztahy.',
  'Vazba plné moci na funkci je volitelná (jen u typu platnosti „po dobu funkce“) → 0..1.',
  'Úkony jsou číslované v rámci plné moci: slabá EM.',
  'Typ úkonu je číselník (EM s kódem). Plná moc ho má seznam (M:N), úkon právě jeden.',
  'Toto řešení není oficiální; sestavené podle pravidel zkoušejícího.'],
 text:`[[Rektor nejmenované vysoké školy|X|Zadavatel do ERD nepatří.]] Vás požádal o vytvoření informačního systému pro evidenci [[plných mocí|E]] udělovaných na vysoké škole (IS EPM), aby byl přehled, kdo může koho zastupovat na základě plné moci, v jakých úkonech a jaké úkony byly na základě udělené plné moci již uskutečněny. Navrhněte proto co nejjednodušší ER diagram pro IS EPM. Každému zplnomocnění IS EPM přidělí [[unikátní číslo|K]], přičemž o plné moci bude evidovat, [[kdo ji udělil (zmocnitel)|R|Plná moc 0..* — 1 Osoba.]], [[kdo ji přijal (zmocněnec)|R|Druhý vztah Plná moc – Osoba.]], [[datum udělení|A]], [[typ platnosti|A]] (jednorázová; na dobu určitou – v tomto případě je uvedeno, [[do kdy plná moc platí|A]]; po dobu platnosti funkce, kterou zmocněnec zastává – v tomto případě musí být jasné, [[na kterou funkci se plná moc váže|R|Plná moc 0..* — 0..1 Funkce.]]; na dobu neurčitou), [[seznam (typů) úkonů, které lze na jejím základě provádět|R|M:N Plná moc – Typ úkonu.]], [[popis oprávnění|A]] a u již neplatných zplnomocnění i [[datum konce|A]] a [[důvod ukončení platnosti|A]]. [[Úkony|E|Slabá EM na Plné moci.]] provedené na základě určité plné moci budou [[očíslovány|K|Diskriminátor.]], přičemž v IS EPM bude zaznamenáno, [[kdy byl úkon proveden|A]], [[stručný popis daného úkonu|A]] a [[o jaký typ úkonu se jednalo|R|Úkon 0..* — 1 Typ úkonu.]]. Pro [[typy úkonů|E]] bude v IS EPM existovat číselník obsahující [[unikátní kód typu úkonu|K]], [[název typu úkonu|A]], [[popis typu úkonu|A]] a [[funkce, které k tomuto typu úkonu implicitně opravňují|R|M:N Typ úkonu – Funkce.]].

Jednotlivé [[funkce|E]], které lze na vysoké škole nebo na jejích součástech zastávat, mají [[unikátní kód|K]], přičemž v IS EPM je u každé funkce uložen její [[plný název|A]], [[délka funkčního období|A]] a [[organizační jednotka|A]], v rámci které je funkce vykonávána. Je také nutné sledovat, [[kdo jakou funkci od kdy do kdy zastával|E|Opakované zastávání téže funkce → EM Výkon funkce, ne atribut vztahu.]]. Je běžné, že jednu funkci může určitá osoba zastávat i opakovaně. V takovém případě je nutné evidovat, [[po kolikáté tuto funkci daná osoba zastávala|K|Diskriminátor Výkonu funkce.]]. K identifikaci [[osob|E]] slouží jejich [[osobní číslo|K]] a dále se o osobách v IS EPM eviduje [[jméno|A]], [[příjmení|A]], [[tituly před|A]] a [[tituly za jménem|A]], [[pracovní zařazení|A]], [[datum narození|A]], [[trvalé bydliště|A]], [[e-mail|A]] a [[telefonní klapka|A]].`});

R.push({name:'Daňové slevy USDPFO (2016)',kind:'own',year:2016,
 src:'Zkouška 27. 1. 2016, 9:00, skupina A (sbírka zadání FIT 2015/16, bez vzorového řešení).',minw:860,
 model:{w:1100,h:700,nodes:[
  {id:'o',x:16,y:200,t:'Osoba',a:['<<PK>> rodné číslo','jméno','příjmení','tituly','státní příslušnost','adresa','telefon','e-mail'],kind:'er'},
  {id:'zp',x:16,y:530,t:'Zdravotní postižení',st:'<<weak>>',weak:1,a:['<<D>> od','do','stupeň'],kind:'er'},
  {id:'fu',x:440,y:16,t:'Finanční úřad',a:['<<PK>> jméno úřadu','adresa','e-mail','telefon','web'],kind:'er'},
  {id:'dp',x:440,y:250,t:'Daňové přiznání',a:['<<PK>> kód přiznání','rok','pořadí v roce','datum podání','počet příloh','typ přiznání','základ daně','daň před slevou'],kind:'er'},
  {id:'sl',x:840,y:250,t:'Sleva',st:'<<weak>>',weak:1,a:['<<D>> pořadí slevy','typ slevy','počet měsíců','měsíců se ZTP/P','částka slevy'],kind:'er'}],
 links:[{a:'o',b:'zp',n:'má',ma:'1',mb:'0..*',ident:1,nx:30},
  {a:'dp',b:'o',n:'podal',ma:'0..*',mb:'1',off:-20,ny:-8},
  {a:'dp',b:'o',n:'zpracoval',ma:'0..*',mb:'0..1',off:20,ny:10},
  {a:'dp',b:'fu',n:'přijal',ma:'0..*',mb:'1',nx:30},
  {a:'o',b:'fu',n:'spadá pod',ma:'0..*',mb:'0..1',nx:-30},
  {a:'dp',b:'sl',n:'uplatňuje',ma:'1',mb:'0..*',ident:1,ny:-12},
  {a:'sl',b:'o',n:'na osobu',ma:'0..*',mb:'0..1',pts:[[960,560],[290,560],[290,400]],ny:-10}]},
 notes:['Zdravotní postižení se může měnit opakovaně (od, do, stupeň): slabá EM na Osobě. Jeden atribut by unesl jen aktuální stav.',
  'Poplatník, poradce i manžel či dítě jsou role jedné EM Osoba: tři vztahy (podal, zpracoval, na osobu).',
  'Slevy jsou řazené v přiznání: slabá EM s diskriminátorem pořadí; sleva „na sebe“ nemá cílovou osobu → 0..1.',
  'Kód přiznání generuje systém, proto je PK; rok a pořadí v roce jsou jen atributy.',
  'Toto řešení není oficiální; sestavené podle pravidel zkoušejícího.'],
 text:`[[Meziresortní tým Daňový slepýš|X|Zadavatel do ERD nepatří.]] Vás požádal o navržení co nejjednoduššího ER diagramu pro sledování uplatňování slev na dani z příjmů fyzických osob (USDPFO), který by pomáhal [[odhalovat neoprávněné uplatňování slev|X|Činnost systému, ne data.]]. Slevy na dani může poplatník daně uplatnit na sebe (základní sleva případně sleva na zdravotní postižení závisející na stupni postižení), na svou manželku/manžela nemající v daném období příjem přesahující stanovenou výši, a na vyživované děti. [[Slevy|E|Slabá EM na Daňovém přiznání.]] na manželku/manžela a děti se odvíjejí od počtu měsíců, ve kterých byly splněny podmínky pro jejich přiznání, proto je u nich v USDPFO nutné sledovat [[celkový počet měsíců|A]], [[počet měsíců se ZTP/P|A]], [[částku slevy|A]] a [[na jakou osobu byla sleva uplatněna|R|Sleva 0..* — 0..1 Osoba.]].

Poplatník uplatňuje slevy na základě [[daňového přiznání|E]], kde jsou slevy [[řazeny podle svého typu|K|Pořadí slevy v přiznání = diskriminátor; typ slevy je atribut.]] a u dětí od nejstaršího k nejmladšímu. Daňové přiznání se vztahuje vždy ke [[kalendářnímu roku|A]], přičemž poplatník může během roku podat i několik přiznání – jedno řádné a několik opravných či dodatečných ([[typ přiznání|A]]). USDPFO eviduje, [[kdo přiznání podal|R|Přiznání 0..* — 1 Osoba.]], [[kdo ho zpracoval|R|Přiznání 0..* — 0..1 Osoba (poradce).]] (přiznání může být zpracováno daňovým poradcem), pro který rok, [[o kolikáté přiznání během roku šlo|A]], [[datum podání|A]] (podle data podání a času vložení do USDPFO je vygenerován [[unikátní kód přiznání|K]]), [[počet příloh|A]], typ přiznání, [[základ daně|A]], [[daň před slevou|A]] a [[který finanční úřad přiznání přijal|R|Přiznání 0..* — 1 Finanční úřad.]] ([[finanční úřady|E]] jsou odlišeny svým [[jménem|K]] a dále je v USDPFO uvedena jeho [[adresa|A]], [[e-mail|A]], [[telefon|A]] a [[webové stránky|A]]). Jednotlivé [[osoby|E|Jedna EM pro poplatníky, poradce i vyživované osoby.]] budou v USDPFO identifikovány svým [[rodným číslem|K]] a bude u nich zaznamenáno [[jméno|A]], [[příjmení|A]], [[tituly|A]] a [[od kdy do kdy měla osoba přiznáno zdravotní postižení a jakého stupně|E|Opakovaně se mění → slabá EM Zdravotní postižení.]] (to se může měnit i opakovaně). U daňových poradců a poplatníků bude dále uvedena jejich [[státní příslušnost|A]], [[adresa|A]], [[telefon|A]] a [[e-mail|A]], u poplatníků navíc i [[finanční úřad, pod který spadají|R|Osoba 0..* — 0..1 Finanční úřad.]].`});

R.push({name:'Ocelárna (2016)',kind:'own',year:2016,
 src:'Zkouška 3. 2. 2016, 9:00, skupina A (sbírka zadání FIT 2015/16, bez vzorového řešení).',minw:860,
 model:{w:1100,h:720,nodes:[
  {id:'vp',x:16,y:16,t:'Vysoká pec',a:['<<PK>> číslo pece','označení','výška','datum uvedení do provozu'],kind:'er'},
  {id:'vs',x:16,y:280,t:'Vsázka',st:'<<weak>>',weak:1,a:['<<D>> datum a čas (minuta)','množství (kg)'],kind:'er'},
  {id:'od',x:420,y:16,t:'Odpich',st:'<<weak>>',weak:1,a:['<<D>> datum a čas','hmotnost strusky','hmotnost železa'],kind:'er'},
  {id:'pt',x:420,y:250,t:'Polotovar',a:['<<PK>> výrobní číslo','typ zpracování','tvar','průměr','výška','šířka','délka','hmotnost'],kind:'er'},
  {id:'to',x:840,y:250,t:'Typ oceli',a:['<<PK>> kód','obchodní název','tepelné zpracování','tvrdost','kujnost','pružnost','hustota'],kind:'er'},
  {id:'cl',x:420,y:580,t:'Chemická látka',a:['<<PK>> název','chemický vzorec','hustota','teplota tání','pH'],kind:'er'}],
 links:[{a:'vp',b:'od',n:'provedla',ma:'1',mb:'0..*',ident:1,ny:-12},
  {a:'vp',b:'vs',n:'do pece',ma:'1',mb:'0..*',ident:1,nx:44},
  {a:'cl',b:'vs',n:'vsazena',ma:'1',mb:'0..*',ident:1,nx:-10},
  {a:'od',b:'pt',n:'vyroben z',ma:'1',mb:'0..*',nx:40},
  {a:'pt',b:'to',n:'je z',ma:'0..*',mb:'1',ny:-12},
  {a:'pt',b:'cl',n:'legován',ma:'0..*',mb:'0..*',nx:40,attr:{x:190,y:620,t:'legován',a:['množství (kg)']}},
  {a:'to',b:'cl',n:'obsahuje',ma:'0..*',mb:'1..*',nx:20,attr:{x:840,y:560,t:'obsahuje',a:['podíl']}}]},
 notes:['Vsázka v dané minutě může obsahovat více látek: slabá EM identifikovaná Pecí, Látkou a časem (nebo M:N Pec – Látka s atributy čas a množství, pokud by stačila jedna vsázka dané látky za minutu).',
  'Odpich je slabý na Peci (identifikuje ho čas v rámci pece).',
  'Rozměry podle tvaru (průměr, nebo výška a šířka) jsou atributy, nepoužité zůstanou prázdné.',
  'Podíl látek v typu oceli i množství legovací přísady jsou atributy M:N vztahů.',
  'Vlastnosti oceli (tvrdost, kujnost, pružnost, hustota) patří Typu oceli.',
  'Toto řešení není oficiální; sestavené podle pravidel zkoušejícího.'],
 text:`Vytvořte co nejjednodušší ER diagram pro informační systém [[ocelárny|X|Provozovatel systému, ne EM.]] (ISO) splňující následující požadavky. Ocelárna provozuje několik [[vysokých pecí|E]] pro výrobu surového železa. Každá vysoká pec má své [[číslo|K]] a v ISO je dále uchováváno její [[označení|A]], [[výška|A]], [[datum uvedení do provozu|A]], složení veškerého vloženého materiálu (vstup) a [[provedené odpichy|E|Slabá EM na Peci.]] (výstup). Materiál je do vysoké pece, která pracuje nepřetržitě, doplňován ([[vsázen|E|Vsázka: slabá EM identifikovaná pecí, látkou a minutou.]]) průběžně, proto se sleduje, [[kolik (kg)|A]] a [[jakého materiálu|R|Vsázka – Chemická látka.]] se [[v dané minutě|K|Diskriminátor vsázky.]] do vysoké pece doplnilo – vstupními chemickými látkami jsou železná ruda, koks a struskotvorné přísady. O odpichu, který se u každé pece provádí 8 až 10 krát za den, se v ISO zaznamenává, [[kdy byl proveden (datum a čas)|K|Diskriminátor odpichu v rámci pece.]], [[hmotnost vypuštěné strusky|A]], [[hmotnost získaného surového železa|A]] a [[jaké polotovary z něj byly vyrobeny|R|Odpich 1 — 0..* Polotovar.]] (polotovar je vyroben ze surového železa z jednoho odpichu).

Do surového železa mohou být přidány další přísady (legování) a může být i tepelně zpracováno, čímž se dosahují požadované vlastnosti vyrobené oceli (tvrdost, kujnost, pružnost a hustota). Každému vyrobenému [[polotovaru|E]] je v ISO přiděleno [[výrobní číslo|K]], zaznamená se [[typ zpracování|A]] (lití či válcování), [[tvar|A]] (kruhový nebo obdélníkový), u kruhového tvaru [[průměr|A]], u obdélníkového [[výška|A]] a [[šířka|A]], u obou tvarů [[délka|A]] a [[hmotnost|A]] polotovaru, a pokud bylo provedeno legování, i [[kolik (kg)|V]] a [[jakých přísad bylo přidáno|R|M:N Polotovar – Chemická látka.]]. Materiál polotovaru je typizovaný – každý [[typ oceli|E]] má svůj [[unikátní kód|K]] a [[obchodní název|A]] a v ISO je dále uveden [[podíl obsažených látek|V|Atribut M:N vztahu Typ oceli – Látka.]], [[způsob tepelného zpracování|A]] a [[obvyklé vlastnosti|A|Tvrdost, kujnost, pružnost, hustota: čtyři atributy.]]. [[Chemické látky|E|Jedna EM pro vsázku, legování i složení oceli.]], ať se používají pro vsázku, pro legování nebo jako informace o složení určitého typu oceli, jsou v ISO identifikovány svým [[názvem|K]] a je u nich uveden [[chemický vzorec|A]], [[hustota|A]], [[teplota tání|A]] a [[PH|A]].`});

R.push({name:'Řízení dokumentů VUT (2016)',kind:'own',year:2016,
 src:'Zkouška 12. 1. 2016, 14:00, skupina D (sbírka zadání FIT 2015/16, bez vzorového řešení).',minw:860,
 model:{w:1100,h:780,nodes:[
  {id:'td',x:16,y:80,t:'Typ dokumentu',a:['<<PK>> kód typu','název','právní síla','rozsah působnosti','typ vydávající součásti','veřejně dostupný'],kind:'er'},
  {id:'d',x:420,y:80,t:'Dokument',a:['<<PK>> číslo jednací','označení','název','počet stran','datum vydání','vydávající součást','URI','konec platnosti'],kind:'er'},
  {id:'f',x:16,y:380,t:'Funkce',a:['<<PK>> kód funkce','plný název','délka funkčního období','organizační jednotka'],kind:'er'},
  {id:'vf',x:660,y:580,t:'Výkon funkce',st:'<<weak>>',weak:1,a:['<<D>> pořadí','od','do'],kind:'er'},
  {id:'o',x:860,y:60,t:'Osoba',a:['<<PK>> osobní číslo','jméno','příjmení','tituly před','tituly za','pracovní zařazení','datum narození','trvalé bydliště','e-mail','telefonní klapka'],kind:'er'}],
 links:[{a:'d',b:'td',n:'je typu',ma:'0..*',mb:'1',ny:-12},
  {a:'td',b:'f',n:'informovat',ma:'0..*',mb:'0..*',nx:50},
  {a:'d',b:'d',self:1,side:'t',n:'doplňuje',ma:'0..*',mb:'0..*',loop:44},
  {a:'d',b:'d',self:1,side:'b',n:'ruší',ma:'0..*',mb:'0..*',loop:44},
  {a:'d',b:'o',n:'zpracovala',ma:'0..*',mb:'1..*',off:-34,ny:-10},
  {a:'d',b:'o',n:'vydala',ma:'0..*',mb:'1',ny:-10},
  {a:'d',b:'o',n:'informována',ma:'0..*',mb:'0..*',off:34,ny:12,attr:{x:560,y:400,t:'informována',a:['kdy','způsob']}},
  {a:'o',b:'vf',n:'zastávala',ma:'1',mb:'0..*',ident:1,nx:20},
  {a:'f',b:'vf',n:'zastávána',ma:'1',mb:'0..*',ident:1,ny:-12}]},
 notes:['Dva unární vztahy na Dokumentu: doplňuje a ruší (oba M:N).',
  'Typ dokumentu → které funkce informovat (M:N), Dokument → kdo, kdy a jak byl skutečně informován (M:N Dokument – Osoba s atributy).',
  'Zpracovatel a vydavatel jsou role Osoby: dva vztahy s různou kardinalitou.',
  'Opakované zastávání funkce s pořadím: EM Výkon funkce (stejné jako v zadání plných mocí).',
  'Toto řešení není oficiální; sestavené podle pravidel zkoušejícího.'],
 text:`Toto zadání bylo inspirováno [[Směrnicí rektora VUT v Brně|X|Zdroj zadání, ne data.]]. Navrhněte co nejjednodušší ER diagram pro informační systém pro řízení dokumentů (IS ŘD). IS ŘD bude sloužit pro přehlednou evidenci vnitřních předpisů, vnitřních norem a zápisů VUT a jeho součástí. Každý [[typ dokumentu|E]] bude v IS ŘD identifikován [[kódem|K]] a dále u něj bude uveden [[název|A]], [[právní síla|A]] (vnitřní předpis, vnitřní norma či zápis), [[rozsah působnosti|A]] (u dokumentů, které neplatí pro celé VUT, i [[typ součásti|A]], která tento typ dokumentů může vydávat), [[zda má být dokument veřejně dostupný|A]] a [[které funkce (resp. osoby zastávající tyto funkce) je třeba o vydání dokumentu informovat|R|M:N Typ dokumentu – Funkce.]].

Každý řízený [[dokument|E]] bude mít [[unikátní číslo jednací|K]], [[označení|A]], [[název|A]], [[počet stran|A]], [[datum vydání|A]], u dokumentů platných pouze pro určitou součást [[vydávající součást|A]], [[které dokumenty byly tímto dokumentem doplněny|R|Unární M:N doplňuje.]], [[které dokumenty byly tímto dokumentem zrušeny|R|Unární M:N ruší.]], [[kdo dokument zpracoval|R|Dokument 0..* — 1..* Osoba.]] (jeden dokument může připravit i více osob), [[kdo dokument vydal|R|Dokument 0..* — 1 Osoba.]], [[kdo|R|M:N Dokument – Osoba (informována).]], [[kdy a jakým způsobem byl o vydání dokumentu informován|V|Atributy vztahu informována.]], kde se dokument nachází ([[URI|A]]), a u již neplatných dokumentů i [[konec platnosti|A]].

Jednotlivé [[funkce|E]], které lze na vysoké škole nebo na jejích součástech zastávat, mají [[unikátní kód|K]], přičemž v IS ŘD je u každé funkce uložen její [[plný název|A]], [[délka funkčního období|A]] a [[organizační jednotka|A]], v rámci které je funkce vykonávána. Je také nutné sledovat, [[kdo jakou funkci od kdy do kdy zastával|E|EM Výkon funkce (opakování s pořadím).]]. Je běžné, že jednu funkci může určitá osoba zastávat i opakovaně. V takovém případě je nutné evidovat, [[po kolikáté tuto funkci daná osoba zastávala|K|Diskriminátor.]]. K identifikaci [[osob|E]] slouží [[osobní číslo|K]] a dále se o osobách v IS ŘD eviduje [[jméno|A]], [[příjmení|A]], [[tituly před|A]] a [[tituly za jménem|A]], [[pracovní zařazení|A]], [[datum narození|A]], [[trvalé bydliště|A]], [[e-mail|A]] a [[telefonní klapka|A]].`});

R.push({name:'Pohádkové postavy (2016)',kind:'own',year:2016,
 src:'Zkouška 27. 1. 2016, 9:00, skupina B (sbírka zadání FIT 2015/16, bez vzorového řešení).',minw:860,
 model:{w:1100,h:740,nodes:[
  {id:'p',x:420,y:16,t:'Postava',a:['<<PK>> jméno','kategorie bytostí','typ tvora','smrtelná','v reálném světě','pohlaví'],kind:'er'},
  {id:'k',x:16,y:250,t:'Kniha',a:['<<PK>> ISBN','název','vydavatel','rok vydání','počet stran','minimální věk'],kind:'er'},
  {id:'fi',x:840,y:250,t:'Film',a:['<<PK>> název','<<PK>> rok vzniku','délka','žánr','minimální věk'],kind:'er'},
  {id:'t',x:420,y:560,t:'Tvůrce',a:['<<PK>> astrální signatura','pseudonym','občanské jméno','národnost','datum narození','datum skonu'],kind:'er'},
  {id:'uk',x:16,y:560,t:'Účast na knize',st:'<<weak>>',weak:1,a:['<<D>> role'],kind:'er'},
  {id:'uf',x:840,y:560,t:'Účast na filmu',st:'<<weak>>',weak:1,a:['<<D>> role'],kind:'er'}],
 links:[{a:'p',b:'k',n:'vystupuje v',ma:'0..*',mb:'0..*',nx:-40,attr:{x:110,y:40,t:'vystupuje v',a:['hlavní / vedlejší','charakter']}},
  {a:'p',b:'fi',n:'vystupuje v',ma:'0..*',mb:'0..*',nx:40,attr:{x:810,y:40,t:'vystupuje ve filmu',a:['hlavní / vedlejší','charakter']}},
  {a:'fi',b:'k',n:'inspirován',ma:'0..*',mb:'0..*',ny:-12},
  {a:'k',b:'uk',n:'má',ma:'1',mb:'0..*',ident:1,nx:30},
  {a:'t',b:'uk',n:'podílel se',ma:'1',mb:'0..*',ident:1,ny:-12},
  {a:'fi',b:'uf',n:'má',ma:'1',mb:'0..*',ident:1,nx:30},
  {a:'t',b:'uf',n:'podílel se',ma:'1',mb:'0..*',ident:1,ny:-12}]},
 notes:['Role postavy (hlavní/vedlejší, charakter) se liší podle knihy či filmu: atributy M:N vztahů.',
  'Tvůrce může mít na jednom díle více rolí: atribut vztahu by unesl jen jednu → slabá EM Účast identifikovaná dílem, tvůrcem a rolí.',
  'Film je identifikován složeným klíčem název + rok vzniku.',
  'Kategorie bytostí je zde atribut (nic dalšího o ní nevíme); EM s jediným atributem by zkoušející nejspíš toleroval.',
  'Knihy a filmy bez pohádkové postavy se neevidují: členství 1..* by to vyjádřilo přesněji, 0..* je běžná zjednodušená volba.',
  'Toto řešení není oficiální; sestavené podle pravidel zkoušejícího.'],
 text:`[[Král říše pohádek|X|Zadavatel do ERD nepatří.]] pro děti i dospělé zjistil, že bez informačního systému se dnes nedá vládnout ani pohádkové říši. Požádal Vás proto, abyste pro něj navrhli co nejjednodušší ER diagram pro Evidenci pohádkových postav (EPP). Každou [[postavu|E]] z říše pohádek dostatečně identifikuje její [[jméno|K]], přičemž pro snadnější organizaci je postava zařazena do právě jedné [[kategorie bytostí|A|Bez dalších údajů stačí atribut.]] (např. čerti, ježibaby, princezny, draci). V EPP bude dále o postavě evidováno, [[o jaký typ tvora se jedná|A]] (člověk, humanoid, zvíře, nižší živočich, rostlina, věc, či nehmotný duch), [[zda je smrtelná|A]], [[jestli se vyskytuje v reálném světě|A]], její [[pohlaví|A]], [[v jakých knihách se o ní píše|R|M:N Postava – Kniha.]] a [[v jakých filmech se objevuje|R|M:N Postava – Film.]]. V EPP musí být zjistitelné, zda postava v určité knize či filmu vystupovala jako [[hlavní nebo vedlejší|V|Atribut vztahu.]] a zda měla [[kladný, záporný či neutrální charakter|V|Atribut vztahu.]]. EPP nebude uchovávat informace o knihách a filmech, ve kterých se neobjevuje žádná pohádková postava.

Předpokládejte, že každá [[kniha|E]] je identifikovatelná pomocí [[ISBN|K]]. V EPP se o ní dále eviduje její [[název|A]], [[vydavatel|A]], [[rok vydání|A]], [[počet stran|A]], [[minimální věk čtenáře|A]] a [[tvůrci, kteří se na jejím vzniku podíleli včetně jejich role|E|Více rolí na jednom díle → slabá EM Účast.]]. U [[filmů|E]] můžete předpokládat, že je lze jednoznačně určit pomocí [[názvu a roku vzniku|K|Složený PK.]]. O každém filmu je potřeba uchovávat jeho [[délku|A]], [[převažující žánr|A]], [[minimální věk diváka|A]], všechny tvůrce, kteří se na jeho vzniku podíleli včetně jejich rolí, případně [[knihu či knihy, které byly pro film inspirací|R|M:N Film – Kniha.]]. EPP musí být připraven i na situaci, že se na jedné knize nebo filmu určitý tvůrce podílel [[ve více rolích|K|Role je diskriminátor Účasti.]]. [[Tvůrce|E]] má v pohádkové říši přidělenu svoji [[astrální signaturu|K]]. Z reálného světa pak EPP u tvůrce zaznamená [[umělecký pseudonym|A]], [[občanské jméno|A]], [[národnost|A]], [[datum narození|A]] a u již zemřelých tvůrců i [[datum jejich skonu|A]].`});

window.IUS_ERD_EXTRA=R;

/* ===================== hodnocení ER diagramu podle bodování zkoušejícího =====================
   Z komentářů 2025/26: chybějící EM je „poměrně drahý problém“, chybějící vztah „levnější, ale také stojí body“,
   nadbytečný vztah = polovina ztráty za chybějící, neoznačená slabá EM = malá chyba, kardinalita a členství = nejmenší ztráta,
   nepojmenované vztahy = „bodová ztráta je velice citelná“. */
function nm(x){return String(x).replace(/<<(PK|D)>>\s*/,'');}
window.IUS_ERD_RUBRIC=function(T){
  const M=T.model,N={};M.nodes.forEach(n=>N[n.id]=n);const raw=[];
  M.nodes.forEach(n=>{const pk=(n.a||[]).filter(a=>/<<(PK|D)>>/.test(a)).map(nm);
    raw.push([3,`EM <b>${n.t}</b>`+(pk.length?` s klíčem ${pk.join(' + ')}`:'')]);
    if(n.weak)raw.push([0.6,`${n.t} označená jako slabá EM, ${pk.join(' + ')} jako diskriminátor`]);
    const at=(n.a||[]).filter(a=>!/<<(PK|D)>>/.test(a)).map(nm);
    if(at.length)raw.push([at.length>=4?1:0.6,`atributy ${n.t}: ${at.join(', ')}`]);});
  (M.links||[]).forEach(L=>{const A=N[L.a],B=N[L.b];
    if(L.type==='gen'){raw.push([1.5,`generalizace: ${A.t} je ${B.t}`]);return;}
    const self=L.a===L.b;
    raw.push([2,`vztah <b>${L.n}</b> ${self?'(unární) na '+A.t:A.t+' – '+B.t}`]);
    raw.push([0.35,`… kardinalita a členství ${L.ma||'?'} : ${L.mb||'?'}`]);
    if(L.attr)raw.push([1,`atribut vztahu ${L.n}: ${L.attr.a.join(', ')}`]);});
  const tot=raw.reduce((s,r)=>s+r[0],0);const k=20/tot;
  /* zaokrouhlení na 0,1 b metodou největších zbytků, součet přesně 20 */
  const ex=raw.map(r=>r[0]*k*10),fl=ex.map(Math.floor);let rest=200-fl.reduce((a,b)=>a+b,0);
  ex.map((v,i)=>[v-fl[i],i]).sort((a,b)=>b[0]-a[0]).forEach(([_,i])=>{if(rest>0){fl[i]++;rest--;}});
  const out=raw.map((r,i)=>[Math.max(1,fl[i])/10,r[1]]);
  const extra=[];(T.text.match(/\[\[([^|\]]+)\|X/g)||[]).forEach(m=>extra.push(m.slice(2,-2)));
  out.push([-4,'odečti, pokud vztahy <b>nejsou pojmenované</b> („diagram nepoužitelný“)']);
  out.push([-1.5,'odečti za EM navíc, kterou zadání nepotřebuje'+(extra.length?` (tady past: ${extra.slice(0,4).map(x=>esc2(x)).join('; ')})`:'')]);
  out.push([-1,'odečti za nadbytečný či odvoditelný vztah (polovina ztráty za chybějící)']);
  out.push([-0.5,'odečti za cizí klíče jako atributy místo vztahů']);
  return out;};
function esc2(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');}
window.IUS_ERD_VERDICT=function(p){p=Math.max(0,p);
  return p>=15?'15–20 b: zkoušející „opravdu spokojen“.':p>=10?'10–14 b: „s klidným svědomím nechal zkouškou projít“.':p>=7?'7–9 b: projdeš, když ti téma sedne. Zaměř se na chybějící EM a vztahy.':'6 b a méně: na ER diagramech je potřeba „ještě významně zapracovat“. Projdi si kapitolu 1, sekci Časté chyby.';};
/* Panel s hodnocením pro kapitolu 1 (trenažér má vlastní bodovací šablonu). */
window.IUS_ERD_PANEL=function(T,box){const R=window.IUS_ERD_RUBRIC(T);
  box.innerHTML=`<div class="box tip" style="margin-top:12px"><div class="lbl">Ohodnoť se jako zkoušející</div><p class="muted" style="margin:.2em 0 .6em;font-size:14px">Polož svůj papír vedle vzorového řešení a zaškrtni, co máš. Váhy podle komentářů zkoušejícího: chybějící EM je nejdražší, chybějící vztah levnější, nadbytečný vztah stojí polovinu, kardinalita a členství nejméně. Jiné, ale obhajitelné řešení počítej jako správné.</p>`+
   R.map((r,i)=>`<label style="display:flex;gap:10px;align-items:flex-start;font-size:15px;margin:5px 0;cursor:pointer"><input type="checkbox" data-p="${r[0]}"${r[0]<0?' data-neg="1"':''}><span><b style="color:${r[0]<0?'var(--past)':'var(--postup)'}">${r[0]>0?'+':''}${String(r[0]).replace('.',',')} b</b> · ${r[1]}</span></label>`).join('')+
   `<div style="margin-top:8px;font-size:18px"><b>Odhad: <span class="erdpts">0</span> / 20 b</b></div><div class="muted erdver" style="font-size:14px"></div></div>`;
  const upd=()=>{const s=[...box.querySelectorAll('input:checked')].reduce((x,c)=>x+parseFloat(c.dataset.p),0);const v=Math.max(0,Math.round(s*10)/10);
    box.querySelector('.erdpts').textContent=String(v).replace('.',',');box.querySelector('.erdver').textContent=window.IUS_ERD_VERDICT(v);
    try{const k='ius-erd-best';const d=JSON.parse(localStorage.getItem(k)||'{}');if(!d[T.name]||d[T.name]<v){d[T.name]=v;localStorage.setItem(k,JSON.stringify(d));}}catch(e){}};
  box.querySelectorAll('input').forEach(c=>c.onchange=upd);upd();};
})();
