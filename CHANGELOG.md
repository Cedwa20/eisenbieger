# Versionshistorie – Eisenbieger

Alle wichtigen Änderungen an der Fitness-App werden hier dokumentiert. Die Versionsnummern wurden am 23.11.2026 rückwirkend für die bisherigen Veröffentlichungen eingeführt.

Die produktive App liegt unter [Eisenbieger](https://cedwa20.github.io/eisenbieger/), die getrennte Testversion unter [Eisenbieger DEV](https://cedwa20.github.io/eisenbieger/dev/).

## [1.8.5-dev] – 2026-12-15 (nur DEV)
- 14 zusätzliche individuelle Übungsmedien aus vorhandenen Illustrationen; sechs mit 8-Frame-WebP-Animation, acht mit statischem Titelbild.
- Neue Kategorie-Vorschaubilder für die drei Kraftkategorien entsprechen der Übungsbibliothek.
- Vorläufige Doppel-Kabelzug-Motive gekennzeichnet; statische Bilder als solche gekennzeichnet. Alle neuen Dateien offline verfügbar (DEV-Cache v36). Trainingsdaten und Trainingslogik unverändert.
- Vollständige Medien-Bestandsübersicht in EXERCISE_MEDIA.md; Smartphone-/Offline-Test und Produktivfreigabe ausstehend.

## [1.8.4-dev] – 2026-12-15 (nur DEV)
- Zentrierte Überschriftenschilder mit vorhandenen Metallrahmen und Ledertexturen für die Hauptansichten und Statistikabschnitte; Startseitenmotiv unverändert.
- Aktuelles Training ohne laufende Einheit: zentrierter Hinweis und Schaltfläche. Bibliotheks- und Planaktionen separat mittig.
- JavaScript-Syntax und gezielte Ausgabeprüfungen; DEV-Cache v35. Visuelle Prüfung ausstehend.

## [1.8.3-dev] – 2026-12-15 (nur DEV)
- Größere Satzüberschriften, kompakte Zahlenfelder mit mehr Platz für Plus-/Minus-Schaltflächen und einheitliche Metallrahmen.
- Wiederholungen, Gewicht und Haltezeit mit jeweils passender Feldbreite; Band-Auswahl und individuelle Schrittweiten bleiben erhalten. Keine neuen Werteobergrenzen oder Rundungsregeln.
- Technische Tests der Satzsteuerung bestanden, DEV-Cache v34; visuelle Smartphone-Prüfung ausstehend.

## [1.8.2-dev] – 2026-12-15 (nur DEV)
- Einheitliche Serifenschrift in allen Ansichten, Eingaben und Hinweisen. Tagesempfehlung und Rühl-Zitat wieder oberhalb der Trainingskategorien.
- Neu illustriertes feststehendes Dungeon-Hintergrundbild für die gesamte App, mit scrollenden Inhalten und Offline-Cache v33.
- Metallgerahmte Schaltflächen im Navigationsstil, einheitliche Übungsüberschriften, getrennte Werkzeugleiste und Satzsteuerung.
- Ein Trainingsabschlussdialog mit standardmäßig aktivierter Planübernahme, OK, Abbrechen und Verwerfen mit separater Sicherheitsbestätigung. Rekorde und Backup-Hinweise erscheinen in der Statistik statt in weiteren automatischen Dialogen.
- Technische Tests der sieben Ansichten und Abschlussvarianten einschließlich Untätigkeitsbeendigung bestanden. Visueller Smartphone-/Offline-Test ausstehend; Trainingsdaten und Übungsmedien unverändert.

## [1.8.1-dev] – 2026-12-15 (nur DEV)
- Originale Grafikelemente der freigegebenen Vorlage für Startseite, Steinwände, Rahmen, Kategorieillustrationen, Boden und Navigation übernommen; echte Trainingsdaten bleiben dynamisch.
- LWS-Phasen unter gemeinsamem Einstieg gruppiert; Planverwaltung, Trainingsübersicht und bestehende Timer weiterhin erreichbar.
- Nicht ausreichend genaue generierte Übungsfiguren aus der Anzeige entfernt. Vorhandene individuelle Medien für 13 Übungseinträge erhalten, zwei statische Vorschauen ergänzt; 83 Einträge bis zur individuellen Neugestaltung mit Textanleitung.
- DEV-Cache v32. Syntaxprüfung und DOM-Stub-Tests aller sieben Ansichten und 98 Übungsdialoge bestanden; visueller Browser-/Smartphone-Test und vollständige Medienüberarbeitung ausstehend.

## [1.8.0-dev] – 2026-12-15 (nur DEV)
- Freigegebener detaillierter Kerker-/Dark-Fantasy-Stil mit illustriertem Titelmotiv, Steintexturen, Metallrahmen, Kategorie-Vorschaubildern und aufklappbaren Plänen.
- Bankdrücken und Bizeps-Curls: originale Referenzbilder und animierte WebP-Sequenzen; vorhandene LWS-Bilder und GIFs erhalten.
- Übrige Übungsbilder und Animationen nutzen einen gemeinsamen aus der Referenzfigur abgeleiteten, texturierten Sprite-Renderer. Individuelle anatomische Prüfung steht noch aus.
- Technische Prüfung von 365 Posen, JavaScript-Syntax und grundlegenden Ansichten; DEV-Cache v31, bestehende Datenstruktur unverändert. Kein unabhängiger Smartphone-/Offline-Test.

## [1.7.0-dev] – 2026-12-14 (nur DEV)
- Feineres Kerkerdesign mit warmen Farben, filigraneren Symbolen, Fackeln, Mauerwerk und lesbarer Typografie.
- Programmatisch generierte farbige Übungsbilder und Animationen mit höherer Rasterauflösung; vorhandene LWS-PNG/GIF-Dateien bleiben unverändert.
- DEV-Cache v30; technische Prüfung erfolgt, visuelle und praktische Prüfung ausstehend.

## [1.6.1] – 2026-12-14
### Verbessert
- Zusätzliche LWS-Übungen mit detaillierterer farbiger Pixel-Figur, sichtbaren Bändern und Befestigungspunkten sowie einheitlichem quadratischem Bildformat.
- Vorhandene LWS-PNG/GIF-Illustrationen und reguläre Krafttrainingsgrafiken unverändert.
- 18 Übungsvarianten mit programmatisch erzeugten Bewegungsbildern; JavaScript-Syntax und 54 SVG-Posen technisch geprüft.
- Nach Nutzerfreigabe in Haupt-App übernommen; getrennte Offline-Caches v29. Anatomische Sichtprüfung und erneuter Smartphone-Test nicht unabhängig durchgeführt.

## [1.6.0] – 2026-12-14
### Neu
- Drei LWS-Kategorien mit je drei Trainingsplänen à sieben Übungen: Mobilisation/Stabilisation, weiterführende Stabilisation/Kräftigung, langfristiger Aufbau/Erhalt.
- Resistance-Bänder mit 10, 15, 20, 30 und 40 kg Nennwiderstand; Auswahl je Satz, Ausführungshinweise, Haltezeiten und Satzpausen.
- Reha-Übungen auch in allgemeinen Krafttrainingsplänen verfügbar; keine 1RM-Rekorde für diese Übungen.
- Schmerzdokumentation und Verlauf bleiben erhalten; lokale Datenspeicher unverändert.

## [1.5.x] – Vor Version 1.6.0 (rückwirkend dokumentiert)
- LWS-Rehabilitation mit zwei Phasen, Schmerzdokumentation sowie ersten detaillierten PNG/GIF-Übungsillustrationen.

## [1.4.0] – 2026-11-27
### Neu
- Retro-Animationen für Gewichts- und Wiederholungsänderungen, Satzabschluss, persönliche Rekorde und vollständige Übungen.
- Unter Mehr: Animationen mit Systemstandard, Immer aktiviert oder Deaktiviert.
- App-Version und Kanal (Haupt-App/DEV) sowie manuelle Update-Prüfung mit bestätigtem Neuladen.
### Verbessert
- Getrennte Service-Worker-Caches auf v25 aktualisiert; Update-Abfrage ohne Offline-Cache.
- Bestehende Datenspeicher unverändert; Update-Prüfung während laufender Trainings gesperrt.
- Animationen vom Nutzer nach Aktualisierung auf Android bestätigt; neue Einstellungs- und Update-Funktionen noch nicht praktisch getestet.

## [1.3.0] – 2026-11-23
### Neu
- Im Menü **Statistik → Verlauf** besitzt jedes gespeicherte Training einen eigenen Options-Button (`⋮`).
- Detailansicht mit Übungen, Sätzen, Gewichten, Wiederholungen, Datum und Trainingsdauer.
- Gespeicherte Trainings können nachträglich bearbeitet werden: Name, Datum, Dauer, Übungs- und Satzwerte.
- Einzelne Trainings lassen sich nach Sicherheitsabfrage löschen.
### Verbessert
- Gesamtstatistiken und persönliche Rekorde werden nach Änderungen am Verlauf neu berechnet.
- Die App erinnert nach nachträglichen Änderungen an eine neue Datensicherung.

## [1.2.0] – 2026-11-23
### Darstellung
- Übungsbilder mit **1,5-facher Auflösung pro Bildachse** (klein: 72 × 51 statt 48 × 34 Pixel; groß und animiert: 144 × 102 statt 96 × 68 Pixel).
- Feinere Konturen bei beibehaltenem Retro-/Pixel-Art-Stil.
- Die globale Pixel-Darstellung wurde auf relevante Grafiken begrenzt, damit Schrift nicht unnötig grob erscheint.
### Bedienung
- **„Verlauf löschen“** im Menü **Mehr** an das Ende der Einstellungen verschoben.

## [1.1.0] – 2026-11-23
### Stabilität und Datensicherung
- Der Untätigkeitszeitpunkt eines aktiven Trainings bleibt nach einem Neustart erhalten.
- Gewichte und Wiederholungen können während einer Trainingspause nicht mehr verändert werden.
- Ein Backup wird erst nach Bestätigung des gespeicherten Downloads beziehungsweise erfolgreichem Teilen als erledigt markiert.
- Service Worker: Offline-Fallback auf Seitennavigationen begrenzt; erfolgreiche gleichursprüngliche Ressourcen werden zwischengespeichert und Cache-Fehler besser abgefangen.

## [1.0.0] – 2026-11-18
### Ausgangsversion
- Fitness-Tracker als installierbare, offlinefähige Web-App mit lokal gespeicherten Trainingsdaten.
- Trainingspläne, Übungsbibliothek und laufende Workouts mit Satz-, Gewichts- und Wiederholungserfassung.
- Pausentimer, Trainingshistorie, Statistiken und persönliche Rekorde.
- Pixel-Art-Oberfläche mit Übungsillustrationen und Bewegungsanimationen.
- JSON-Datensicherung und Import.

---

## Entwicklungs- und Veröffentlichungsablauf
- `development`: Weiterentwicklung und Funktionstests.
- `gh-pages/dev/`: separat installierbare DEV-Version mit getrenntem lokalen Datenspeicher.
- `main`: freigegebener Quellstand der Haupt-App.
- `gh-pages/`: Veröffentlichung der Haupt-App; enthält zugleich die DEV-Version im Unterordner `dev/`.

Neue Versionen werden künftig **nach Freigabe** mit Datum, Versionsnummer und den wesentlichen Änderungen hier ergänzt. Einträge zur Ausgangsversion beschreiben den Funktionsumfang des vorhandenen Releases, nicht zwingend den Zeitpunkt jeder einzelnen Funktionsentwicklung.
