# IZP: sestavení stránek

- `jadro.js`: společné jádro všech stránek IZP (interpret MiniC, doplňování a kontrola kódu, sbírka úloh, ukládání výsledků a opakování).
- `src/sbirka_NN.js`: sbírka úloh kapitoly NN. Každá úloha má vzorové řešení a testy.

Po změně jádra nebo sbírky spusť z kořene repozitáře:

```
python3 IZP/tools/sestav.py
python3 tools/build_search.py
node tools/build_bank.js
```

`sestav.py` vloží jádro do všech stránek IZP, sbírky do kapitol a obnoví banku úloh v trenažéru.
