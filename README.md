# Vivid-Webseite

One-Pager für **Vivid**, gebaut mit [Astro](https://astro.build).

## Loslegen

```bash
npm install      # Abhängigkeiten installieren
npm run dev      # Entwicklungsserver auf http://localhost:4321
npm run build    # Fertige Seite nach dist/ bauen
npm run preview  # Gebaute Seite lokal ansehen
```

## Struktur

| Pfad | Inhalt |
| --- | --- |
| `src/data/content.ts` | **Alle Texte** (Platzhalter in `[eckigen Klammern]` ersetzen) |
| `src/pages/index.astro` | Startseite: Hero, Leistungen, Über uns, Ablauf, Kontakt |
| `src/pages/impressum.astro`, `datenschutz.astro` | Pflichtseiten (Inhalte noch ergänzen) |
| `src/styles/global.css` | Farben, Schriften, Grundlayout (Variablen oben in `:root`) |
| `public/` | Bilder, Favicon, Logo |

## Offene Punkte

- [ ] Echte Texte und Leistungen in `content.ts`
- [ ] Logo und Bilder in `public/`
- [ ] Markenfarben in `global.css` anpassen
- [ ] Impressum & Datenschutz vervollständigen
- [ ] Domain in `astro.config.mjs` eintragen
- [ ] Hosting wählen (z. B. Netlify, Vercel, GitHub Pages)
