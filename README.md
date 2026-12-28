# Smart Tile Designer 1.0.0

Visueller Karteneditor fuer Home Assistant mit individuell gestaltbaren Kacheln.

## Funktionen
- Hintergrundbilder aus Home Assistant Medien, Bild-URL oder Entitaetsbild
- Frei positionierbarer Name, Freitext, Hauptentitaet und zwei zusaetzliche Entitaeten
- Schriftart, Schriftgroesse, Schriftstaerke, Farben, Schatten und Hintergrundradius je Element
- Drag & Drop mit optionalem Magnetraster (Standard: 10 %)
- Tippaktionen und Dashboard-Navigation mit Suche und manueller Pfadeingabe
- Designvorlagen lokal im Browser, Rueckgaengig/Wiederholen
- Deutsche Oberflaeche und englische Uebersetzungen

## Installation
1. Repository-Dateien auf GitHub hochladen: `smart-tile-card.js`, `hacs.json`, `README.md` und `CHANGELOG.md`.
2. Das Repository in HACS als Dashboard-Erweiterung einbinden bzw. vorhandene Installation aktualisieren.
3. Browser-Cache aktualisieren und eine Kachel im Dashboard hinzufuegen.

## Hinweise
- Neue Kacheln erhalten standardmaessig den Namen `Name`.
- Bereits gespeicherte Kacheln behalten ihre Konfiguration.
- Designvorlagen werden im Browser (localStorage) gespeichert und nicht automatisch synchronisiert.
- Einzelne englische Texte koennen noch unvollstaendig sein.
- Ein vollstaendiger Funktionstest in Home Assistant steht noch aus.

## GitHub-Dateien
- `smart-tile-card.js`: Hauptdatei, erforderlich.
- `hacs.json`: HACS-Metadaten, erforderlich.
- `README.md`: Projektbeschreibung.
- `CHANGELOG.md`: Versionsinformationen.
