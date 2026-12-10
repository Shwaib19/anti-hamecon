# Test anti-hameçonnage — Lions & LEO

Quiz de sensibilisation au phishing (9 scénarios) avec suivi des participants et page d'administration.

## Structure

- `packages/shared` — contenu du quiz (scénarios, réflexes), partagé entre le front et l'API
- `apps/web` — frontend Vue 3 + Vite
- `apps/api` — backend Express (Turso/libSQL)

## Démarrage

```bash
npm install
cp .env.example .env   # puis remplir TURSO_DATABASE_URL, TURSO_AUTH_TOKEN, ADMIN_PASSWORD, ADMIN_SESSION_SECRET
npm run migrate -w apps/api
npm run dev:api
npm run dev:web
```

L'API tourne par défaut sur `http://localhost:3000`, le frontend sur `http://localhost:5173`.

## Déploiement

L'API est écrite pour tourner telle quelle sur un VPS (`apps/api/src/server.js`, via `node src/server.js` + PM2/systemd) ou en fonctions serverless sur Vercel (`apps/api/api/index.js`), sans changer la logique métier.

À compléter avant mise en ligne : `apps/web/src/config/people.js` (coordonnées du créateur de la plateforme) et `apps/web/public/images/creator-placeholder.png` (photo).
