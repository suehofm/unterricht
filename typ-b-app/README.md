# Lern-App „Produktionsfunktion Typ B“ (Bürodesign GmbH)

LK Wirtschaft · Q1.3 · Stand 13.12.2026 (Grundgerüst, Station 1 fertig)

## Aufbau
- `index.html` – Startschirm (Frau Becker, Werkhalle mit Stationskacheln, Werksausweis zum Umdrehen), Stationen
- `js/data.js` – Kann-Liste K1–K12, Stationen, Aufgaben (Format siehe Projekt-Dokument „Rückgrat“)
- `js/app.js` – App-Logik, Fortschritt, Kompetenzampel, Berichtsheft
- `css/app.css` – Stil „Comic-Werkstatt“, Palette „Werkhalle hell“
- `stationen/mission1.html` – Mission 1 Intensität
- `skript.html` – Skript zum Nachlesen (handytauglich). Jeder Abschnitt hat eine Sprungmarke: `skript.html#k2-3` = Abschnitt 2.3. Diagramme in `img/skript/`.
  Nachlesen-Hinweise in `data.js`/`aufgaben-pool.js` im Format „Skript 2.3 …“ werden automatisch zu Links.

## Datenschutz
Der Fortschritt wird nur im Browser des jeweiligen Geräts gespeichert (localStorage).
Es werden keine Schülerdaten an einen Server geschickt. Der Berichtsheft ist ein Bild,
das die Schüler selbst speichern und zeigen bzw. in IServ hochladen.

## Veröffentlichen mit GitHub Pages
1. Neues Repository anlegen (z. B. `typ-b-app`), alle Dateien dieses Ordners hochladen.
2. Settings → Pages → Branch `main`, Ordner `/ (root)` → Save.
3. Nach ca. 1 Minute ist die App unter `https://<benutzername>.github.io/typ-b-app/` erreichbar.
4. Link bzw. QR-Code in IServ teilen.

## Neue Aufgaben
Aufgaben in `js/data.js` ergänzen. Nur Aufgaben mit Feld `geprueft` (Datum der Prüfung) werden angezeigt.

## Schriften und Icons
- Schriften (Baloo 2, Nunito) liegen lokal in `fonts/` – es werden keine Google-Server abgerufen (Datenschutz, offline-fähig). Lizenz: SIL Open Font License.
- `js/icons.js` enthält einheitliche Linien-Icons und ersetzt Emojis im Text automatisch durch diese Icons (App, Missionen, Skript).
