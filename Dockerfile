# syntax=docker/dockerfile:1

# ── Étape 1 : build statique SvelteKit ───────────────────────────────
# Vite 8 / SvelteKit 3 exigent Node >= 20.19 ; on fige la 24 LTS.
FROM node:24-alpine AS build
WORKDIR /app

# Installe les dépendances d'abord pour mettre en cache cette couche.
COPY package.json package-lock.json ./
RUN npm ci

# Copie le source et pré-rend toutes les routes dans /app/build.
COPY . .
RUN npm run build

# ── Étape 2 : serveur d'origine nginx (statique) ─────────────────────
# Traefik reste le reverse proxy / routeur TLS sur l'hôte ; ce nginx ne
# fait que servir les fichiers du dossier build/ sur le port 80 interne.
FROM nginx:alpine AS runtime

COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/build /usr/share/nginx/html

EXPOSE 80
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
    CMD wget --quiet --tries=1 --spider http://localhost:80/ || exit 1
