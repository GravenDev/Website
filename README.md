# Site Graven — Développement

Site vitrine statique de la communauté Discord [Graven — Développement | Programmation & Informatique](https://discord.gg/graven), avec une page dédiée à [OmniBot](https://github.com/GravenDev/OmniBot), le bot Discord open source de l'organisation.

## Stack

- [SvelteKit](https://svelte.dev/docs/kit) 3 + Svelte 5 (runes) + TypeScript
- Tailwind CSS v4 (plugin Vite, configuration CSS-first)
- Sortie statique via `@sveltejs/adapter-static` — toutes les routes sont pré-rendues au build, aucun backend

## Développement

```sh
npm install
npm run dev      # http://localhost:5173
npm run build    # génère build/ (site statique prêt à héberger)
npm run check    # svelte-check : TypeScript + accessibilité
```

## Structure

```
src/
├─ app.css                 # design tokens Tailwind (@theme) + base
├─ lib/
│  ├─ components/          # LiveStats, ChatMock, icônes
│  └─ content/             # tout le contenu éditorial (site.ts, omnibot.ts)
└─ routes/
   ├─ +layout.svelte       # header, footer, polices
   ├─ +layout.ts           # prerender = true
   ├─ +page.svelte         # landing Graven
   └─ omnibot/+page.svelte # page OmniBot
```

## Notes

- Les compteurs de membres sont mis à jour côté navigateur via l'API d'invitation publique de Discord, avec des valeurs de repli figées dans `src/lib/content/site.ts`.
- Le site est servi par une image Docker (build statique SvelteKit → nginx:alpine) derrière Traefik, déployée par Portainer.

## Déploiement

Pipeline : **push sur `main` → GitHub Action construit l'image et la pousse sur GHCR → webhook Portainer → la stack re-tire l'image `:latest` et redémarre.**

Fichiers :

- `Dockerfile` — multi-stage : `node:24-alpine` (`npm ci && npm run build`) → `nginx:alpine` (sert `build/`).
- `nginx.conf` — clean URLs (`/omnibot` → `omnibot.html`), cache 1 an sur `/_app/immutable/**`, HTML en `no-cache`.
- `compose.yml` — stack Portainer avec les labels Traefik (`gravendev.com` + redirection `www` + HTTP→HTTPS).
- `.github/workflows/deploy.yml` — build & push GHCR, puis POST sur le webhook.

Mise en place (une seule fois) :

1. Le dépôt GitHub doit être dans l'organisation `GravenDev` ; l'image est poussée sur `ghcr.io/gravendev/site-gravendev` (doit correspondre à `env.IMAGE` dans le workflow et `image:` dans `compose.yml`). Rendre le package **public** sur GHCR (ou créer un credential dans Portainer) pour que le serveur puisse le tirer.
2. Adapter `compose.yml` si votre Traefik n'utilise pas le réseau `traefik`, les entrypoints `web`/`websecure` ou le resolver `letsencrypt`.
3. Dans Portainer, créer une stack « site-gravendev » à partir du contenu de `compose.yml`, puis cocher/activer le **webhook de stack** et copier son URL.
4. Dans GitHub → Settings → Secrets → Actions : ajouter `PORTAINER_WEBHOOK_URL` contenant cette URL.
5. Pousser sur `main` : l'action se déclenche et redéploie automatiquement.

Vérification locale de l'image (nécessite Docker) :

```powershell
docker build -t site-gravendev-test .
docker run --rm -p 8888:80 site-gravendev-test
```

Puis ouvrir http://localhost:8888/ et http://localhost:8888/omnibot.
