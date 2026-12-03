# KFZ Lernen

Interaktives Lernmodul für die Kfz-Mechatroniker-Ausbildung.

**Online öffnen:** https://snippe187.github.io/kfz-lernen/

## Module
- **Common Rail:** Schema mit Drehzahlregler und Fehlern, Schnittbilder (Injektor, HD-Pumpe, DRV), Prüfungen, Fehlersuche, Fehlercodes, Quiz
- **Benzin-Einspritzung (mit Kraftstoffkorrekturen):** Saugrohr und Direkt, Lambda-Regelung mit Gemischanpassung und Sondensignal, Schnittbilder (Einspritzventil, Lambdasonde, HD-Pumpe), Prüfungen, P-Codes, Quiz
- **CAN-Bus:** Netzwerk, Arbitrierung, Oszilloskop, Simulator (Diagnosetester, OBD-Messplatz, Botschaft bauen), Prüfungen, U-Codes, Quiz
- **Bremsen:** Hydraulik-Schema mit Pedal, Schnittbilder (Faustsattel, Tandem-HBZ, ABS), Prüfungen, Fehlerbilder, Quiz
- **Airbag und Gurt:** Crash-Simulation von oben mit Zeitlupe, Schnittbilder (Airbagmodul, Gurtstraffer, Wickelfeder, Sensoren), Prüfungen, Fehlerbilder, Quiz, Sicherheit Pyrotechnik
- **Kühlsystem:** Kreislauf-Simulation, Schnittbilder (Thermostat, Wasserpumpe, Kühler), Bimetall, Prüfungen, Quiz

- **Klimaanlage:** Kältekreis mit Manometer-Diagnose, Bauteile, Kältemittel und Service, Rechenaufgaben, Quiz

- **Fahrwerk:** Achsvermessung mit Spur, Sturz und Nachlauf, Federung und Dämpfer, Servolenkung EPS, Reifenkennzeichnung und RDKS, Rechenaufgaben, Quiz

- **Zündung:** Zündspule und Schließzeit, Zündzeitpunkt, Kerzenbild lesen, Aussetzer-Training, Rechenaufgaben, Quiz

- **Starter und Generator:** Anlassen mit Fehlerbildern und Spannungsfall, Ladebilanz des Generators, Prüfen, Rechenaufgaben, Quiz

- **Abgas und Partikelfilter:** Abgasweg für Benziner und Diesel, Lambda-Fenster des Dreiwege-Kat, DPF-Regeneration, Fehler und AU, Rechenaufgaben, Quiz

- **Getriebe:** Schaltgetriebe und Übersetzung, Kupplung mit Fehlerbildern, Automatik mit Drehmomentwandler, DSG und CVT, Rechenaufgaben, Quiz

- **Hochvolt:** Systemzustände, Freischalten üben, Isolationswiderstand, Batterie und Laden, Sicherheit, Rechenaufgaben, Quiz

- **Licht:** Leuchtmittel im Vergleich, Scheinwerfer einstellen, Lichtstromkreis mit Fehlersuche, Blinker, Rechenaufgaben, Quiz

- **ADAS:** Sensoren im Vergleich, Abstandstempomat, Notbremsassistent, Spurhalten, Kalibrierung mit Winkelfehler, Rechenaufgaben, Quiz

- **Turbo:** Aufbau des Abgasturboladers, Ladedruckregelung mit Fehlern, Ladeluftkühlung, Fehlersuche, Rechenaufgaben, Quiz

### Neu in 3.0.0
24 weitere Module: Motormanagement/Diagnose, Schmierung/Öl, Kupplung, Karosserie, Reifen/Räder, Klimaregelung, Batterie/Bordnetz, Sensoren/Aktoren, Hybrid, Elektroantrieb, Wasserstoff, Gas, Praxisabläufe (Injektortausch, Zündaussetzer, Bremsflüssigkeit, Kühlsystem entlüften), Arbeitsschutz, Werkstoffkunde, Verbindungstechnik, Technisches Zeichnen, Fertigungstechnik, HU/AU, Gewährleistung/Recht, Kundengespräch, Kostenvoranschlag, Umwelt/Entsorgung, Messgeräte.

## Lernhilfen
Eigene Seite „Lernhilfen“ auf der Startseite: Karteikarten (auch eigene), Glossar mit Suche (Fachbegriffe in den Texten sind anklickbar), Formelsammlung, Fehlersuche-Training mit Zufallsfehlern und Lernplan mit Prüfungsterminen. Oben gibt es einen Schalter für den hellen Modus. Der Prüfungsmodus kennt auch Teil 1 und Teil 2.

## Motivation
Punkte, Level, Tages-Serie, Tagesziel, Abzeichen, Modul-Sterne, freischaltbare Farben und Designs, Praxisfälle.

## Fortschritt und Üben
Fortschritt je Modul, Gesamtübersicht, Weitermachen, Suche, Sichern und Laden per Datei oder Code, Fehlerliste und Prüfungsmodus.

## Lehrer-Code
Lehrer wählen unter „Code erstellen“ Module aus und bekommen einen Code oder Link. Schüler geben den Code auf der Startseite ein oder öffnen den Link und sehen dann nur diese Module. Ohne Server, kein Schutz.

## Lehrjahre
Auf der Startseite lassen sich die Module nach Lehrjahr filtern (Vorschlag, in `index.html` unter `LJ` änderbar).

## Offline und als App
Die Seite funktioniert nach dem ersten Öffnen auch ohne Internet (Service Worker `sw.js`). Sie lässt sich auf dem Handy über das Browsermenü „Zum Startbildschirm hinzufügen“ als App installieren. Ist man online, lädt sie immer die neueste Version.

## Updates veröffentlichen
1. In `index.html` die Zeile `const APP_VERSION='…'` hochzählen.
2. In `version.json` dieselbe Nummer, das Datum und unter `neu` die Änderungen eintragen.
3. Prüfen: `node tools/check-version.js` (Versionen gleich, Skript ohne Syntaxfehler).
4. Hochladen: `git add -A`, `git commit`, `git push`. GitHub Pages veröffentlicht die Seite automatisch.
5. Release: `git tag vX.Y.Z` und `git push origin vX.Y.Z`. Eine GitHub-Action prüft nochmal und legt ein Release mit der Datei `KFZ-Lernen.html` an.

Wer die Seite online öffnet, hat sofort die neue Version. Wer die HTML-Datei nutzt, sieht beim nächsten Öffnen (mit Internet) den Hinweis „Neue Version verfügbar“ mit einem Knopf zur Online-Version.

## Hinweis
Messwerte, Grenzwerte, IDs und Simulationen sind vereinfachte Übungsbeispiele. Am Fahrzeug gelten immer die Herstellerdaten.
