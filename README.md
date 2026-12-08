# Study guides VUT FIT

Statický web se studijními materiály k předmětům 1. ročníku VUT FIT: IDM, IEL, ILG, IUS a IZP.
Ke každému předmětu jsou kapitoly s výkladem a řešenými příklady, tahák a trenažér zkoušky.

Začni na `index.html`. Web nepotřebuje žádný build, stačí otevřít v prohlížeči nebo přes GitHub Pages.

## Po změně obsahu

Hledání (Ctrl+K nebo `/`) čte rejstřík `search.json`. Po úpravě textu stránek ho přegeneruj:

```
python3 tools/build_search.py
```

Denní trénink (`opakovani.html`) bere karty z `bank.js`: otázky kvízů, úlohy z Procvičování, boxy z Taháku kapitoly a z Častých chyb. Po úpravě kapitol ji přegeneruj (potřebuje Node.js):

```
node tools/build_bank.js
```

Plánování opakování používá model FSRS (požadovaná zapamatovatelnost 90 %) a zkracuje intervaly podle termínů zkoušek zadaných na rozcestníku.
