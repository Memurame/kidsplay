# Spielwiese

Kleine Lernspiele für Kinder ab etwa 3 Jahren, direkt im Browser.
Ohne Login, ohne Werbung und ohne Tracking.

**Jetzt spielen:** [kinderspielwiese.ch](https://kinderspielwiese.ch)

![Startseite mit den sechs Spielen und Tieren auf einer Wiese](docs/startseite.webp)

## Spiele

| | |
|---|---|
| **Memory**<br>Tierpaare finden, mit 3, 6 oder 10 Paaren<br><br>![Memory](docs/memory.webp) | **Puzzle**<br>Bilder mit 4, 9 oder 16 Teilen zusammensetzen<br><br>![Puzzle](docs/puzzle.webp) |
| **Füttern**<br>Bär, Hase oder Affe geben, was sie sich wünschen<br><br>![Füttern](docs/fuettern.webp) | **Bilderrätsel**<br>3, 6 oder 9 Unterschiede zwischen zwei Bildern finden<br><br>![Bilderrätsel](docs/bilderraetsel.webp) |
| **Buchstaben**<br>Den gesprochenen Buchstaben auf den Anhängern des Traktors finden, mit 6 bis 9 Buchstaben<br><br>![Buchstaben](docs/buchstaben.webp) | **Lesen**<br>Das Wort hinter dem Flugzeug lesen und das passende Bild unter vier antippen, mit kurzen bis langen Wörtern<br><br>![Lesen](docs/lesen.webp) |

## Gut zu wissen

- **Geräte:** läuft auf Tablet, Handy und Notebook, mit Touch oder Maus, im Hoch- und Querformat.
- **Ohne Lesen spielbar:** Die Kinder bedienen alles über Bilder und Symbole. Nur im Spiel «Lesen» geht es um geschriebene Wörter, die sie sich auch vorlesen lassen können.
- **Schwierigkeit:** Jedes Spiel beginnt leicht und wird nach geschafften Runden schwerer. Das lässt sich ausschalten, und jede Stufe ist auch direkt wählbar.
- **Einstellungen:** Das Zahnrad öffnet sich erst nach 2 Sekunden Halten, damit Kinder nichts aus Versehen verstellen.
- **Startbildschirm:** In den Einstellungen lässt sich die App auf den Startbildschirm legen. Von dort startet sie ohne Adressleiste. Auf Android braucht es dafür HTTPS mit einem Zertifikat, dem das Gerät vertraut.

## Selbst betreiben

Benötigt werden Git, npm und Node.js 22.12 oder neuer.

```
git clone https://github.com/Memurame/kidsplay.git
cd kidsplay
npm install
npm run build
```

Das Ergebnis liegt in `dist/`. Es besteht nur aus statischen Dateien und läuft auf jedem Webserver im Hauptverzeichnis einer Domain.

### Eigene Angaben

Diese Variablen lassen sich beim Bauen mitgeben, alle sind freiwillig:

| Variable | Wirkung | Ohne Angabe |
|---|---|---|
| `APP_NAME` | Name auf der Startseite, im Browser-Tab und auf dem Startbildschirm | Tab und Startbildschirm zeigen «kidsplay», die Startseite keinen Namen |
| `KONTAKT_NAME` | Verantwortliche Person auf der Seite «Für Eltern» | Seite fehlt |
| `KONTAKT_EMAIL` | E-Mail-Adresse auf der Seite «Für Eltern» | Seite fehlt |
| `HOSTING` | Firma und Land des Hostings auf der Seite «Für Eltern» | Seite fehlt |

Die Seite «Für Eltern» enthält Datenschutz und Kontakt. Sie erscheint nur, wenn die letzten drei Angaben alle gesetzt sind.

```
APP_NAME="Spielwiese" KONTAKT_NAME="Vorname Name" KONTAKT_EMAIL="kontakt@example.com" HOSTING="Firma, Land" npm run build
```

Die Werte werden fest eingebaut und sind auf der Seite öffentlich sichtbar. Nach einer Änderung muss neu gebaut werden.

## Entwickeln

| Befehl | Wirkung |
|---|---|
| `npm run dev` | Startet die App lokal, mit `npm run dev -- --host` auch für andere Geräte im Netzwerk |
| `npm run testseite` | Dasselbe im Netzwerk mit Beispielangaben für alle Variablen |
| `npm test` | Führt die Tests aus |
| `npm run build` | Prüft die Typen und baut nach `dist/` |

Die App ist in TypeScript geschrieben und kommt im Browser ohne Framework aus. Gebaut wird mit Vite.

```
src/
  core/      Gemeinsames: Klang, Stimme, Musik, Einstellungen, Stufen, Tiere
  spiele/    ein Ordner pro Spiel, dazu die Liste aller Spiele
  klaenge/   Effekte, Tierlaute, gesprochene Buchstaben und Wörter
  musik/     Hintergrundmusik
tests/       Tests der Spiellogik
```

### Erweitern

- **Neues Spiel:** eigener Ordner unter `src/spiele/` und ein Eintrag in `src/spiele/liste.ts`
- **Neues Puzzlebild:** Datei im Format 4:3 (SVG, PNG, JPG oder WebP) in `src/spiele/puzzle/bilder/` legen
- **Neues Rätselbild:** Szene mit neun Unterschieden in `src/spiele/bilderraetsel/szenen/` zeichnen und dort in `index.ts` eintragen

## Datenschutz

Die App speichert nur die Einstellungen und das zuletzt gezeigte Bild, und zwar im Browser auf dem Gerät. Sie setzt keine Cookies und bindet keine fremden Dienste ein.
Der Webserver, auf dem sie läuft, kann wie üblich Zugriffe protokollieren.

## Lizenz

Copyright (C) 2026 Thomas Hirter

Der Code und die darin gezeichneten Grafiken stehen unter der GNU Affero General Public License, Version 3 oder neuer. Der vollständige Text steht in [LICENSE](LICENSE).

Davon ausgenommen sind diese Dateien. Ihre Nutzungsrechte sind noch nicht geklärt, sie dürfen deshalb nicht ohne Erlaubnis weiterverwendet werden:

- Musik in `src/musik/`
- Klänge in `src/klaenge/`
- Puzzlebilder in `src/spiele/puzzle/bilder/`, auch dort, wo sie in `docs/` zu sehen sind
