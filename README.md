# Medienspiegel

Täglicher politischer Medienspiegel als kleine Web-App (GitHub Pages).

- `index.html` – die App
- `data/index.json` – Liste der Ausgaben (Datumsangaben, neueste zuerst)
- `data/YYYY-MM-DD.json` – eine Ausgabe: `{"date","generatedAt","items":[{"region","title","summary","sources":[{"name","lean","url"}],"einordnung","dreh"}]}`

Neue Ausgaben werden täglich gegen 12 Uhr von einer geplanten Claude-Aufgabe hinzugefügt.
