# IZP: sestavení stránek

- `jadro.js`: společné jádro všech stránek IZP (interpret MiniC, doplňování a kontrola kódu, sbírka úloh, ukládání výsledků a opakování, zobrazení postupu krok za krokem).
- `src/sbirka_NN.js`: sbírka úloh kapitoly NN. Každá úloha má vzorové řešení a testy.
- `src/reseni_NN.js`: postup krok za krokem, typická chyba a „na papíře za plné body“ ke každé úloze kapitoly NN (klíč = id úlohy `fN` nebo `sN`). Zobrazí se pod vzorovým řešením.
- `vloz_chyby.py`: do kapitol vloží cvičení „Najdi chybu“ a box „Na papíře za plné body“.
- `src/archiv_data.js` + `archiv.js`: archiv skutečných zkoušek `IZP_archiv.html` (zadání, rozbor, řešení krok za krokem) a odkazy „Ze skutečných zkoušek“ v kapitolách.
- `src/archiv_starsi.js`: starší zkoušky 2013–2023 (dřívější formát, 10 úloh / 50 b) z fotek oficiálních vzorových řešení a přepisů. Výstupy kódu ověřené v gcc, chyby přepisů opravené a označené.

Po změně jádra, sbírky, postupů nebo archivu spusť z kořene repozitáře:

```
python3 IZP/tools/sestav.py
python3 IZP/tools/vloz_chyby.py
node IZP/tools/archiv.js
python3 tools/build_search.py
node tools/build_bank.js
```

`sestav.py` vloží jádro do všech stránek IZP, sbírky a postupy do kapitol a obnoví banku úloh v trenažéru.
