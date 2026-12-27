# kidsplay

Kleine Spiele für Kleinkinder im Browser, ohne Login, Werbung und Tracking.
Für Tablet und Touch-Notebook gemacht, läuft auch mit der Maus.

## Spiele

- **Memory**: Tierpaare finden, mit 3, 6 oder 10 Paaren
- **Puzzle**: 4, 9 oder 16 Teile, Konturen der Teile ein- und ausschaltbar
- **Füttern**: Bär, Hase oder Affe geben, was sie sich wünschen
- **Bilderrätsel**: 3, 6 oder 9 Unterschiede zwischen zwei Bildern finden

## Entwickeln

Benötigt Node.js und npm.

```
npm install
npm run dev -- --host
npm test
```

## Veröffentlichen

```
npm run build
```

Das Ergebnis liegt in `dist/` und läuft auf jedem Webserver im Hauptverzeichnis einer Domain.
Der angezeigte Name lässt sich dabei ändern:

```
APP_NAME="Neuer Name" npm run build
```

## Erweitern

- **Neues Spiel**: eigener Ordner unter `src/spiele/` und ein Eintrag in `src/spiele/liste.ts`
- **Neues Puzzlebild**: Datei im Format 4:3 (SVG, PNG, JPG oder WebP) in `src/spiele/puzzle/bilder/` legen
- **Neues Rätselbild**: Szene mit neun Unterschieden in `src/spiele/bilderraetsel/szenen/` zeichnen und dort in `index.ts` eintragen

## Lizenz

Copyright (C) 2026 Memurame

Code, Grafiken und Klänge stehen unter der GNU Affero General Public License,
Version 3 oder neuer. Der vollständige Text steht in [LICENSE](LICENSE).
