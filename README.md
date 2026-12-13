# Site vitrine d'Alexandre Cardin

Site en français et en anglais, en React et TypeScript avec Vite. Chaque page est générée en HTML au build, puis prise en charge par React dans le navigateur.

## Structure

```
src/
├── content/          Textes : fr.tsx et en.tsx, même structure (types.ts)
├── components/       Sections de la page, en-tête, pied de page, balises <head>
├── pages/            Accueil, mentions légales, page 404
├── assets/           Illustrations SVG et polices (licence OFL)
├── routes.ts         Adresses du site
├── style.css         Tous les styles, couleurs et polices en tête
├── main.tsx          Démarrage dans le navigateur
└── entry-server.tsx  Rendu HTML pour le build
public/               CV, favicon, image de partage, sitemap, licences des polices
scripts/prerender.mjs Écrit les pages HTML dans dist/
```

## Lancer en local

Node 22.12 ou plus récent.

```bash
npm install
npm run dev
```

| Commande | Effet |
|---|---|
| `npm test` | Vérifie les pages, les liens internes et les deux langues |
| `npm run build` | Contrôle les types et génère `dist/` |

Pour tester comme en production :

```bash
docker build -t vitrine .
docker run --rm -p 8080:80 vitrine
```

## Modifier

- **Un texte** : `src/content/fr.tsx` et `src/content/en.tsx`. TypeScript signale un texte manquant.
- **Un CV** : remplacer le PDF dans `public/` en gardant son nom.
- **Une nouvelle page** : l'ajouter dans `src/routes.ts`, `src/App.tsx` et `public/sitemap.xml`.

## Déployer

Le déploiement automatique n'est pas configuré dans ce dépôt.
