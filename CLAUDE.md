# CLAUDE.md

Ce fichier guide Claude Code (claude.ai/code) lorsqu'il travaille dans ce dépôt.

## Commandes

- `npm run dev` — serveur de développement Vite (http://localhost:5173)
- `npm run build` — build statique : toutes les routes sont pré-rendues dans `build/`
- `npm run preview` — sert le build de production
- `npm run check` — `svelte-kit sync` + `svelte-check` (TypeScript et règles d'accessibilité)

Il n'y a pas de suite de tests. `npm run check` est la porte de qualité : le projet doit rester à zéro erreur, y compris les avertissements d'accessibilité Svelte (par exemple un `<li>` contenant du texte doit envelopper celui-ci dans un `<span>`, pas dans un `<div>`).

## Stack

- SvelteKit 3 avec Svelte 5 en mode runes uniquement — `runes: true` est forcé dans `vite.config.ts`. N'utiliser aucune syntaxe legacy (`export let`, labels `$:`).
- TypeScript strict.
- Tailwind CSS v4 via le plugin Vite `@tailwindcss/vite`. La configuration est CSS-first dans `src/app.css` avec un bloc `@theme` ; il n'y a ni `tailwind.config.js` ni `postcss.config.js`.
- Site 100 % statique : `@sveltejs/adapter-static` avec `fallback: null` et `prerender = true` exporté depuis `src/routes/+layout.ts`. Chaque route doit être pré-rendable au build — pas de `load` serveur dynamique, pas de routes API.

## Architecture

Deux pages : `/` (landing du serveur Discord Graven) et `/omnibot` (page dédiée au bot OmniBot).

- `src/app.css` — design tokens Tailwind v4 (`@theme`) issus de la charte graphique Graven (`static/charte/couleurs.svg`, `polices.svg`) : neutres chauds `ink` `#1c1a19`, `panel` `#242220`, `panel-2` `#2c2a27`, `edge` `#3f3c38`, `mist` `#898887`, `paper` `#eeeeee`. Accents de marque : `graven`/`graven-soft` (orange charte `#ff9142`/`#ffa666`, CTA de marque et filets), `secondary`/`violet` (`#34ace0`/`#aa5ef8`, variantes de filets), `green-code`/`amber-code`/`red-code` (`#21bf61`/`#efce7a`/`#d63838`). Les actions propres à Discord gardent `blurple` `#5f77f2` (liens et boutons Discord). Polices : Outfit en display et body (auto-hébergées via `@fontsource/outfit`, importées dans `+layout.svelte`), JetBrains Mono pour le code.
- `src/lib/content/` — tout le contenu éditorial du site vit ici, typé : `site.ts` (liens externes, statistiques du serveur, topics, liste de dépôts GitHub, échange de chat d'exemple) et `omnibot.ts` (fonctionnalités, stack technique, cycle de vie des modules). Les pages importent ces données ; elles ne portent pas de texte en dur.
- `src/lib/components/` — `LiveStats.svelte` affiche les compteurs membres/en ligne en interrogeant l'API d'invitation Discord (`https://discord.com/api/v10/invites/graven?with_counts=true`) au runtime, avec repli sur `FALLBACK_STATS` si l'appel échoue ; `ChatMock.svelte` rend l'exemple de conversation ; les icônes Discord/GitHub sont des composants SVG.
- `src/routes/+layout.svelte` — chrome global : en-tête collant avec flou d'arrière-plan, pied de page, favicon et `theme-color`.

## Contraintes

- Interface entièrement en français, `<html lang="fr">`.
- Les liens externes (invitation Discord, dépôt OmniBot, documentation, organisation GitHub) sont centralisés dans `src/lib/content/site.ts` (`DISCORD_INVITE`, `OMNIBOT_REPO`, `OMNIBOT_DOCS`, `ORG_GITHUB`). Ne jamais écrire une URL en dur dans une page.
- Les chiffres du serveur (13 184 membres / 1 911 en ligne, relevés le 2026-11-28) et les descriptions d'OmniBot sont des instantanés. `LiveStats` renouvelle les compteurs côté navigateur, mais `FALLBACK_STATS` et le contenu éditorial doivent être revérifiés périodiquement.
- Le thème sombre « éditeur de code » est un choix de design : pas de mode clair à prévoir.
