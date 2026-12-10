# syntax=docker/dockerfile:1
#
# Image unique : l'API Express sert aussi le front Vue (même origine, pas de CORS à gérer).
# Build :  docker build -t anti-hameconnage .
# Run   :  docker run -p 3000:3000 --env-file .env -v quiz-data:/data anti-hameconnage

# ---------- 1. Build du front ----------
FROM node:22-bookworm-slim AS web-build
WORKDIR /app

# Manifestes d'abord : le cache des dépendances survit tant que package-lock.json ne change pas
COPY package.json package-lock.json ./
COPY apps/web/package.json apps/web/
COPY apps/api/package.json apps/api/
COPY packages/shared/package.json packages/shared/
# --include=dev : Vite et le plugin Vue sont des devDependencies, nécessaires au build. Sans ce flag,
# un NODE_ENV=production transmis par la plateforme (Coolify...) les ferait ignorer par npm.
RUN npm ci --include=dev

COPY packages/shared packages/shared
COPY apps/web apps/web
# VITE_API_URL volontairement non défini : en production le front appelle /api sur sa propre origine.
# On écarte aussi tout .env de dev copié par erreur, et la variable VITE_API_URL si la plateforme de
# déploiement (Coolify...) la transmet au build : Vite l'intégrerait au code du front.
# NODE_ENV est forcé : un NODE_ENV=development transmis par la plateforme activerait le mode dev de Vite.
RUN rm -f apps/web/.env apps/web/.env.* && env -u VITE_API_URL NODE_ENV=production npm run build -w apps/web

# ---------- 2. Dépendances de production de l'API ----------
FROM node:22-bookworm-slim AS api-deps
WORKDIR /app
COPY package.json package-lock.json ./
COPY apps/web/package.json apps/web/
COPY apps/api/package.json apps/api/
COPY packages/shared/package.json packages/shared/
RUN npm ci --omit=dev -w apps/api

# ---------- 3. Image finale ----------
FROM node:22-bookworm-slim AS runtime
ENV NODE_ENV=production \
    PORT=3000 \
    WEB_DIST_DIR=/app/apps/web/dist \
    TURSO_DATABASE_URL=file:/data/quiz.db

WORKDIR /app
COPY --from=api-deps /app/node_modules ./node_modules
COPY package.json ./
COPY packages/shared packages/shared
COPY apps/api apps/api
COPY --from=web-build /app/apps/web/dist apps/web/dist

# Dossier de la base locale (volume), utilisable par l'utilisateur non-root
RUN mkdir -p /data && chown node:node /data
VOLUME ["/data"]
USER node
# Répertoire de travail = volume : une URL de base relative (ex. file:local-dev.db copiée du .env de dev)
# atterrit dans /data, inscriptible et persistant, au lieu de /app
WORKDIR /data

EXPOSE 3000

HEALTHCHECK --interval=30s --timeout=5s --start-period=15s --retries=3 \
  CMD node -e "fetch('http://127.0.0.1:'+process.env.PORT+'/api/health').then(r=>process.exit(r.ok?0:1)).catch(()=>process.exit(1))"

# La migration est idempotente (CREATE TABLE IF NOT EXISTS) : on l'applique à chaque démarrage
CMD ["sh", "-c", "node /app/apps/api/src/db/migrate.js && node /app/apps/api/src/server.js"]
