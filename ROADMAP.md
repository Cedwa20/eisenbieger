# Eisenbieger – Roadmap

Stand: 15.12.2026. Diese Datei unterscheidet vorhandene Funktionen, laufende Arbeiten und unverbindliche Vorschläge. Sie stellt keine Freigabe für neue Funktionen dar.

## Vorhandener Produktivstand
Siehe CHANGELOG.md (zuletzt dokumentierte Version 1.6.1).
- Trainingspläne und Übungsbibliothek, anpassbare Reihenfolge und Satzwerte.
- Laufendes Training mit Pausentimern, Trainingshistorie und persönlichen Rekorden.
- Offline-PWA, lokale Datenspeicherung, JSON-Backup und Import.
- Bearbeiten und Löschen einzelner gespeicherter Trainings.
- Dark Mode und feinere Retro-Pixel-Art-Grafiken.

## Version 1.4.0 – freigegeben / noch zu prüfen
- [x] Visuelle Rückmeldung für Gewichts- und Wiederholungsänderungen.
- [x] Grüner Satzeffekt mit pulsierendem Haken.
- [x] Goldene Pixelfunken bei persönlichen Rekorden.
- [x] Erfolgsanimation bei vollständigem Abschluss einer Übung.
- [x] Animationen in DEV veröffentlicht und auf Android nach Aktualisierung bestätigt.
- [ ] Animationen auf Android testen (auch schnelle Eingaben, gleichzeitiger Rekord und Übungsabschluss, reduzierte Bewegung).
- [x] Nach Nutzerfreigabe in Haupt-App übernommen; beide Cache-Versionen v25 und CHANGELOG aktualisiert.
- [x] Animationseinstellungen, Versionsanzeige und manuelle Update-Prüfung in beiden Apps implementiert.
- [ ] Neue Einstellungen und Update-Prüfung praktisch testen; öffentliche Auslieferung bestätigen.

## Version 1.6.0 – freigegeben
- [x] Drei LWS-Phasen, neun Trainingspläne und fünf Bandwiderstände in DEV und Haupt-App integriert.
- [x] Nutzer meldet grundsätzlich erfolgreiche Funktion.

## Version 1.6.1 – freigegeben
- [x] Farbige, detailliertere Pixel-Figur für die zusätzlichen LWS-Übungen; vorhandene PNG/GIF-Illustrationen bleiben erhalten.
- [x] JavaScript-Syntax und 54 generierte SVG-Posen auf ungültige Koordinaten geprüft.
- [x] DEV-Veröffentlichungsdateien und Cache v29 aktualisiert.
- [x] Nach Nutzerfreigabe in Haupt-App übernommen; Produktiv-Cache v29 und Versionshistorie aktualisiert.
- [ ] Unabhängige anatomische Sichtprüfung, Smartphone- und Offline-Test; öffentliche Auslieferung bestätigen.

## Version 1.7.0 – DEV, nicht produktiv freigegeben
- [x] Feinere Auflösung der programmatisch erzeugten Übungsbilder und Animationsframes (128/256 Pixel, quadratisch), farbige Figur für reguläre Übungen und LWS.
- [x] Dunkle Kerkeroptik mit warmen Stein- und Eisenfarben, detaillierteren Fackeln, Mauerwerk, feineren Symbolen und lesbarer Typografie.
- [x] DEV veröffentlicht, Cache v30; JavaScript-Syntax und 219 SVG-Posen technisch geprüft.
- [ ] Visuelle Prüfung sämtlicher Übungsdarstellungen, Smartphone-Test und Freigabe für Haupt-App.
- [ ] Austausch der prozeduralen Figuren durch individuell illustrierte Assets in der Qualität der Bildvorlagen, falls erforderlich.

## Version 1.8.0 – DEV, nicht produktiv freigegeben
- [x] Freigegebene 32-Bit-Dark-Fantasy-Vorlage als Designbasis: originales illustriertes Titelmotiv, Mauerwerk, Eisenrahmen, Lederflächen, Kategorien mit Vorschaubildern und aufklappbaren Plänen.
- [x] Alle sechs Kategorien und 18 Standardpläne einschließlich neun LWS-Plänen erhalten; Daten, Navigation und Trainingslogik unverändert.
- [x] Freigegebene Einzelbilder und Bewegungssequenzen für Bankdrücken und Kurzhantel-Bizeps-Curls integriert; vorhandene detaillierte LWS-Assets auch für identische Kraftübungen genutzt.
- [x] Übrige integrierte Übungen über gemeinsamen, aus der Referenzgrafik abgeleiteten Sprite-Renderer mit Körpertexturen und übungsspezifischen Bewegungsposen dargestellt.
- [x] Syntaxprüfung, Startseiten-/Plan-/Bibliothek-Smoke-Test und technische Prüfung von 365 SVG-Posen aus 73 Bewegungsfamilien.
- [x] DEV-Veröffentlichungsdateien und Cache v31 aktualisiert; Grafiken offline mitgeliefert.
- [ ] Visuelle Einzelprüfung aller Bewegungsabläufe und Gerätepositionen, Android-/Offline-Test und Produktivfreigabe. Die übrigen Animationen sind keine individuell gezeichneten GIFs in der Qualität der beiden Referenzsequenzen.

## Mögliche spätere Verbesserungen (nicht beauftragt)
- Übungsillustrationen weiter auf anatomische Konsistenz und Verständlichkeit prüfen.
- Statistiken und Fortschrittsdarstellung weiterentwickeln.
- Bedienbarkeit, Offline-Verhalten und Backup-Import regelmäßig prüfen.

## Veröffentlichungsablauf
1. Änderungen auf development.
2. DEV-App veröffentlichen und testen.
3. Ausdrückliche Freigabe einholen.
4. Haupt-App aktualisieren und Versionshistorie ergänzen.
