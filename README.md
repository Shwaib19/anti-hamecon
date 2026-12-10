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

### Docker (VPS)

Une seule image contient tout : l'API Express sert aussi le front Vue (même origine, aucun CORS à configurer).

```bash
cp .env.example .env          # puis renseigner ADMIN_PASSWORD et ADMIN_SESSION_SECRET
docker compose up -d --build  # application sur http://localhost:3000
```

- **Base de données** : par défaut un fichier SQLite dans le volume `quiz-data` (`/data/quiz.db`), conservé entre les redémarrages. Pour utiliser Turso, renseigner `TURSO_DATABASE_URL` (`libsql://...`) et `TURSO_AUTH_TOKEN` dans `.env`.
- **Migration** : appliquée automatiquement à chaque démarrage (idempotente).
- **HTTPS** : le cookie admin est marqué `Secure` automatiquement quand la connexion est en HTTPS (le reverse proxy doit transmettre `X-Forwarded-Proto`, ce que font Coolify/Traefik, Caddy et Nginx configuré en conséquence). En HTTP simple la connexion admin fonctionne aussi, mais le mot de passe circule en clair : à réserver aux tests, et à remplacer par un domaine en HTTPS pour un usage réel.
- **Sauvegarde** (base locale) : `docker run --rm -v <projet>_quiz-data:/data -v "$PWD":/backup busybox cp /data/quiz.db /backup/`.
- **Sans Docker** : `npm run build -w apps/web`, puis `WEB_DIST_DIR=apps/web/dist node apps/api/src/server.js`.

À compléter avant mise en ligne : `apps/web/src/config/people.js` (coordonnées du formateur et du créateur de la plateforme, photos facultatives).
