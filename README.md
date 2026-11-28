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
- Hébergement : n'importe quel statique host (GitHub Pages, Netlify, Cloudflare Pages). Servir le dossier `build/`.
