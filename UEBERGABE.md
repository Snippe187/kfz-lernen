# KFZ Lernen – Übergabe (Stand 2.8.0, 02.12.2026)

Eine einzelne Datei `index.html` mit Vanilla-JS, Hash-Routing und localStorage. Keine Abhängigkeiten.

## Module
- Common Rail
- Benzin-Einspritzung (beide mit Tab „Korrekturen“)
- CAN-Bus
- Bremsen
- Kühlsystem
- Airbag/Gurt
- Elektrik-Grundlagen (Steckwand mit Stromlaufplänen)
- Motor-Grundlagen
- Werkstatt-Technik
- Klimaanlage (Kältekreis mit Manometer-Diagnose, Bauteile, Service, Rechnen, Quiz)
- Fahrwerk (Achsvermessung Spur/Sturz/Nachlauf, Federung, Lenkung EPS, Reifen und RDKS, Rechnen, Quiz)
- Zündung (Zündspule mit Schließzeit, Zündzeitpunkt, Kerzenbild, Aussetzer-Training, Rechnen, Quiz)
- Starter und Generator (Anlassen mit Fehlerbildern, Ladebilanz, Prüfen, Rechnen, Quiz)
- Hochvolt (Systemzustände, Freischalten üben, Isolation, Batterie, Sicherheit, Rechnen, Quiz; Qualifikationsstufen 1S/2S/3S nach DGUV 209-093 nur sinngemäß, Wortlaut noch prüfen)
- Getriebe (Schaltgetriebe mit Übersetzung, Kupplung mit Fehlerbildern, Automatik mit Wandlerkennlinie, Prüfen, Rechnen, Quiz)
- Turbo (Aufbau, Ladedruckregelung mit Fehlern, Ladeluft und Kühler, Fehlersuche, Werkstatt, Rechnen, Quiz; Modul-ID `tu`)
- ADAS (Sensoren, Abstandstempomat, Notbremsassistent, Spurhalten, Kalibrierung, Werkstatt, Rechnen, Quiz; Modul-ID `da`)
- Licht (Leuchtmittel, Scheinwerfer einstellen, Lichtstromkreis mit Fehlersuche, Blinker, Prüfen, Rechnen, Quiz; Modul-ID `li`)
- Abgas und Partikelfilter (Abgasweg, Lambda-Fenster, DPF-Regeneration, Fehler und AU, Rechnen, Quiz; Modul-ID `ag`, nicht `ab`, weil `ab-` der Airbag ist)

## Lehrjahre
In `index.html` die Tabelle `const LJ={...}` (Modul-ID: Lehrjahr 1 bis 4). Startseite hat einen Filter, die Wahl wird in localStorage `cr-lj` gespeichert. Die Einteilung ist ein Vorschlag und sollte mit dem Ausbildungsplan abgeglichen werden. Neue Module dort eintragen.

## Lehrer-Code
Seite `#le-auswahl` (Knopf „Code erstellen“ auf der Startseite). Der Code kodiert die Auswahl als Bitmaske über `LCIDS` in `index.html` (nur hinten erweitern!) mit Prüfzeichen, Format `KFZ-xxxxx`. Schüler geben ihn auf der Startseite ein oder öffnen den Link `?c=CODE`; gespeichert in localStorage `cr-code`. Kein Server, kein Schutz. Neue Module in `LCIDS` anhängen.

## Fortschritt, Üben
Startseite: Karte „Dein Fortschritt“ (Funktion `prog(id)`, Tabelle `MODP` mit den Speicherschlüsseln je Modul – neue Module dort eintragen), Suche (`sText`), Sichern/Laden (Datei oder Code `KFZ-SAVE-…`, Schlüssel nach `BKRE`), Prüfungsmodus und Fehlerliste (Seite `ue-`, Fragen aus allen `QuizMod`-Aufrufen werden in `QALL`/`QORG` gesammelt, Fehler in `kfz-fehler`).

## Motivation
Punkte (richtig +10, falsch −5, nie unter 0), Level 1–20 (`gNeed`, `GTITLE`), Tages-Serie und Tagesziel (`GOAL`), Abzeichen (`BADGES`), Modul-Sterne (`stars`), Freischaltbares (`GUNL`, `ACCX`, `THEMES`, Praxisfälle `PXQ` ab Level 4). Gespeichert in `kfz-game`. Neue Aufgaben-Arten rufen `gameAnswer(ok)` auf.

## Veröffentlichen (GitHub)
Repo: https://github.com/Snippe187/kfz-lernen (öffentlich), Seite: https://snippe187.github.io/kfz-lernen/ (GitHub Pages, Branch main). Ablauf steht im README unter „Updates veröffentlichen“. Vor jedem Hochladen `node tools/check-version.js` ausführen und Neo vorher fragen. Git-Autor ist die GitHub-No-Reply-Adresse, keine echte E-Mail verwenden. Offline-Cache: `sw.js` (Netz zuerst), Icons `icon-192.png` und `icon-512.png`.

## Technik
- Neue Module stehen in dem Block `{ ... }` der Generischen Module (vor `wInit();` bis zur schließenden Klammer), sonst sind `INTRO`, `SEG` usw. nicht sichtbar. Kachel zusätzlich in `TOPICS` und `ICO` eintragen.
- Neue Module werden über `GMod({id,p,title,lead,views,on,stop})` registriert. `views` = `[[key,label,html]]`, der Key beginnt mit dem Präfix `p`, z. B. `el-`.
- Quizze nutzen `QuizMod(el,Q,key)` mit Q = `[frage,[antworten],richtigerIndex,erklaerung]`.
- Rechenaufgaben nutzen `CalcMod(el,[[name,()=>({q,a,u,s,d})]],key)`.
- Update-Check: `APP_VERSION` in index.html muss zu `version.json` passen. GitHub Pages: https://snippe187.github.io/kfz-lernen/

## Offen
1. (erledigt in 1.5.0: Klimaanlage)
2. (erledigt in 1.6.0: Fahrwerk)
3. (erledigt in 2.7.0: Prüfungsmodus)
4. Karteikarten
5. Glossar
6. Tester-Ansicht mit Live-Daten und Zufallsfehler-Spiel
7. Ergänzungen: Injektortausch, Zündaussetzer, Bremsflüssigkeit, Kühlsystem entlüften
8. Startseite: Lernfelder, „Tagesfrage“ (Fortschritt, Suche, zuletzt geöffnet erledigt in 2.7.0)
9. Heller Modus
10. (erledigt in 2.7.0: Export/Import)
11. Installation als App (PWA, offline)
12. (erledigt in 2.6.0: Lehrer-Code für Lehrpläne)
13. Weitere Module (Zündung 1.7.0, Starter/Generator 1.8.0 und Abgas/DPF 1.9.0 und Getriebe 2.0.0 und Hochvolt 2.1.0 und Licht 2.2.0 und ADAS 2.3.0 und Turbo 2.4.0 erledigt): keine mehr offen

## Stil
- PeakTV-Look: dunkel, Glas-Kacheln, Akzentfarbe `--acc`, Manrope, viele Animationen, Klickton
- Kein „PeakTV“-Schriftzug
- Ausführliche Erklärungen auf Deutsch
- Herstellerwerte nur als „Beispiel“ kennzeichnen
