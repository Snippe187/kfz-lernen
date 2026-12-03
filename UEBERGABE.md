# KFZ Lernen – Übergabe (Stand 3.0.0, 03.12.2026)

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

## Neu in 3.0.0 (für neue Module)
- Baukasten `TMod({...})` im Generik-Block erzeugt ein Modul aus Themen, Simulationen (`sims`), Fehlern (`faults`), Werkstatt (`werk`), Rechnen (`calc`) und Quiz. Neue Module werden vor dem Marker `/*@@NEUE-MODULE@@*/` eingefügt und müssen in `ICO`, `TOPICS`, `LJ`, `MODP` und hinten in `LCIDS` eingetragen werden.
- Neue Präfixe: di, ol, ba, kp, re, kr, se, hy, ea, wa, gs, ka, pa, sa, wk, vb, ft, tz, hu, gw, kg, kv, um, ms, lh (Lernhilfen).
- Lehrer-Code (`lcEnc`/`lcDec`) nutzt BigInt, damit mehr als 50 Module passen.
- Neue Speicher-Schlüssel: `ke-hell` (heller Modus), `ke-eigen` (eigene Karteikarten), `lp-termine` (Prüfungstermine). `BKRE` (Sichern) kennt alle Präfixe.
- Lernhilfen-Block (`LHM`): Karteikarten, Glossar `GL` (Begriffe ergänzen), Formeln `FO`, Tester `TSC`, Lernplan. Heller Modus über `html.lt`.
- Technische Werte und Inhalte zu HU/AU, Recht und Hochvolt sind vereinfacht und nicht geprüft.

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

## Sicherungen und Kompatibilität (ab 3.0.0)
- Sicherungsdatei: `{app:'kfz-lernen', v:<Version>, d:{Schlüssel:Wert}}`. Der Leser `bkRead` versteht Datei-JSON, rohe Schlüssel-Maps und Codes `KFZ-SAVE-…` (auch ältere Versionen ohne `v`).
- Einspielen (`bkApply`) überschreibt nur die Schlüssel der Sicherung, alles andere bleibt. Fehlende neue Schlüssel schaden nicht.
- Regel: Speicher-Schlüssel nie umbenennen oder löschen. Neue Präfixe nur in `BKRE` ergänzen, alte nie entfernen. Ändert sich ein Format, ein Migrationsschritt in `bkApply` anhand von `d`/`v`.
- `store` hat einen Arbeitsspeicher-Ersatz (`MEM`), falls der Browser localStorage sperrt. Dann zeigt die Startseite einen Kasten zum Speichern und Einspielen.

## Neue Startseite (ab 3.0.0)
- Startseite: Gruß, Fortschrittskopf (`progDraw`), Empfehlung „Für dein N. Lehrjahr“ (`cr-mylj`, Abfrage beim ersten Start), Gruppen (`GRP`, Modul-IDs je Gruppe), Bereich „Vom Lehrer“ bei aktivem Code (`lcSel`, öffnet Auswahl nur oben, nichts wird ausgeblendet), Lupe unten rechts für die Suche.
- Neue Module in die passende Gruppe in `GRP` eintragen und bei neuen Modulen in `NEUIDS` (Markierung „Neu“, gemerkt in `cr-seen`).
- Seitenmenü `SIDE` und neue Seiten über `NP(...)`: Meine Erfolge (er), Lehrer-Code (lc), Sichern und Laden (si), Einstellungen (ei), Lehrer-Bereich (lb).
- Lehrer-Bereich listet Animationen und Simulationen automatisch aus den Tabs der Modulseiten (ohne Quiz, Rechnen usw., siehe `lbLeave`). Vorführ-Modus (`cr-vorf`, Klasse `vorf`) zählt keine Punkte und schreibt keine Fortschrittswerte. Große Darstellung = Klasse `tafel`.

## Lehrer-Bereich (erweitert, 3.0.0)
- Versteckt, bis man in Einstellungen 7 Mal auf die Version tippt (`cr-lehrer`). Erneut 7 Mal tippen oder „Wieder verstecken“ blendet ihn aus.
- Reiter: Vorführen (Große Darstellung, Vollbild, Vorführ-Modus), Stunden (Ablaufpläne), Test (Zufallstest), Klassenquiz, Lösungen, Arbeitsblatt (Druck/PDF), Klassen (Code je Klasse).
- Daten lokal in `cr-lb` (`plans`, `cls`, `test`). Ein Plan besteht aus Schritten `sim`, `quiz`, `note`, `pause`; Abspielen über `lbPlay` (Leiste unten, Pfeiltasten/Leertaste).
- Klassen-Code `KFZL-` + base64url-JSON (`n`, `m`, `p`, `t`). Alte `KFZ-…`-Codes bleiben gültig. Link-Parameter `?c=`. Schüler-Daten in `cr-lcx`, Anzeige im Block „Vom Lehrer“ auf der Startseite (Stunden starten, Test starten). Eingelesene Codes werden bereinigt (`lbCleanPlan`, `lcxParse`).
- Zufallstest nutzt den Prüfungsmodus mit `exCfg` (Module, Lehrjahr, Anzahl, Zeitlimit, Bestehensgrenze).
- Arbeitsblatt: echte PDF-Datei (eigener PDF-Writer `lbPdf`, Text, Helvetica) und Einzelauswahl der Fragen (`lbBl.sel`, modulübergreifend).
- Klassen-Code: QR-Code (eingebettete MIT-Bibliothek qrcode-generator, `lbQR`), Link nutzt die öffentliche Adresse (`lbBase`), Klasse nur mit Modulen bekommt den kurzen Code `KFZ-…`.
- QR scannen in der App (Lehrer-Code-Seite, `scanStart`, eingebettete Apache-2.0-Bibliothek jsQR). Teacher-QR "nur Code" (`lbkqc`) oder mit Link (`lbkqr`). Kamera braucht https oder localhost, Kamera am Handy nicht getestet.

## Update-Funktion (3.0.1)
- Online-Seite: „Update durchführen“ leert Service Worker und Cache und lädt neu, der Fortschritt bleibt (gleiche Adresse).
- Lokale Datei: lädt `index.html` von `UPD_URL`, prüft Version, Größe und SHA-256 (aus `version.json`), baut den Fortschritt als `window.__KFZ_EMB` direkt hinter `<head>` ein und speichert `KFZ-Lernen-<Version>.html` plus Sicherung. Zwei Versuche, bei Fehler bleibt alles unverändert.
- Beim ersten Öffnen der neuen Datei übernimmt `mergeV` den Fortschritt: höhere Zahlen gewinnen, Listen werden vereint, Texte aus der neuen Datei bleiben, leere werden gefüllt. Marker `kfz-embed`, Info `kfz-embed-info` (Einstellungen zeigt „alte Datei löschen“).
- Hinweis auf der Startseite (`#updhome`) und in den Einstellungen. Ohne Internet fragt die App, ob das Internet vergessen wurde.
- Klassen-Code enthält `av` (App-Version). Ist sie neuer als die App: Dialog mit Knopf zu den Update-Einstellungen, Code gemerkt in `cr-lcpend`, nach dem Update automatisch eingelöst. Alte `KFZ-`-Codes haben keine Version und gelten immer.
- **Vor jedem Hochladen** `node tools/stamp.js` ausführen (nach der letzten Änderung an `index.html`), dann `node tools/check-version.js`.
- Testhilfe: nur auf localhost gilt `kfz-updtest` (Adresse) statt der Online-Seite.
