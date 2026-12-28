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

`npm run testseite` startet dasselbe mit Beispielangaben für Name, Kontakt und Hosting.

## Veröffentlichen

```
npm run build
```

Das Ergebnis liegt in `dist/` und läuft auf jedem Webserver im Hauptverzeichnis einer Domain.
Diese Angaben lassen sich dabei als Variablen mitgeben, alle sind freiwillig:

| Variable | Wirkung |
|---|---|
| `APP_NAME` | Name der App. Ohne Angabe steht auf der Startseite kein Name. |
| `KONTAKT_NAME`, `KONTAKT_EMAIL`, `HOSTING` | Für die Seite «Für Eltern» mit Datenschutz und Kontakt. Sie erscheint nur, wenn alle drei gesetzt sind. |

```
APP_NAME="Neuer Name" KONTAKT_NAME="Vorname Name" KONTAKT_EMAIL="kontakt@example.com" HOSTING="Firma, Land" npm run build
```

## Auf dem Startbildschirm

In den Einstellungen lässt sich die App auf den Startbildschirm legen. Von dort startet sie ohne Adressleiste.
Auf Android braucht es dafür HTTPS mit einem Zertifikat, dem das Gerät vertraut.

## Erweitern

- **Neues Spiel**: eigener Ordner unter `src/spiele/` und ein Eintrag in `src/spiele/liste.ts`
- **Neues Puzzlebild**: Datei im Format 4:3 (SVG, PNG, JPG oder WebP) in `src/spiele/puzzle/bilder/` legen
- **Neues Rätselbild**: Szene mit neun Unterschieden in `src/spiele/bilderraetsel/szenen/` zeichnen und dort in `index.ts` eintragen

## Lizenz

Copyright (C) 2026 Thomas Hirter

Code, Grafiken und Klänge stehen unter der GNU Affero General Public License,
Version 3 oder neuer. Der vollständige Text steht in [LICENSE](LICENSE).
