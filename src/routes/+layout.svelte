<script lang="ts">
	import '../app.css';
	import '@fontsource/outfit/400.css';
	import '@fontsource/outfit/500.css';
	import '@fontsource/outfit/700.css';
	import '@fontsource/jetbrains-mono/400.css';
	import '@fontsource/jetbrains-mono/500.css';
	import DiscordIcon from '#lib/components/DiscordIcon.svelte';
	import GitHubIcon from '#lib/components/GitHubIcon.svelte';
	import { DISCORD_INVITE, ORG_GITHUB, OMNIBOT_DOCS, OMNIBOT_REPO } from '#lib/content/site';
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();
</script>

<svelte:head>
	<link rel="icon" href="/logo.png" />
	<meta name="theme-color" content="#1c1a19" />
</svelte:head>

<div class="flex min-h-screen flex-col">
	<header class="sticky top-0 z-20 border-b border-edge/60 bg-ink/85 backdrop-blur">
		<nav class="mx-auto flex h-16 w-full max-w-6xl items-center gap-6 px-5 text-sm sm:px-8">
			<a href="/" class="flex items-center gap-2.5">
				<img src="/logo.png" alt="Logo Graven" class="size-8 rounded-lg" />
				<span class="hidden font-display text-lg font-bold tracking-tight text-paper sm:inline">
					Graven<span class="text-graven">Dev</span>
				</span>
			</a>
			<div class="ml-auto flex items-center gap-5">
				<a href="/" class="hidden text-mist transition-colors hover:text-paper sm:block"
					>Le serveur</a
				>
				<a href="/omnibot" class="text-mist transition-colors hover:text-paper">OmniBot</a>
				<a
					href={ORG_GITHUB}
					target="_blank"
					rel="noopener noreferrer"
					class="text-mist transition-colors hover:text-paper"
					aria-label="Organisation GitHub GravenDev"
				>
					<GitHubIcon />
				</a>
				<a
					href={DISCORD_INVITE}
					target="_blank"
					rel="noopener noreferrer"
					class="inline-flex items-center gap-2 rounded-md bg-blurple px-4 py-2 font-medium text-white transition-colors hover:bg-blurple-soft"
				>
					<DiscordIcon class="size-4" />
					Rejoindre
				</a>
			</div>
		</nav>
	</header>

	<main class="flex-1">
		{@render children()}
	</main>

	<footer class="border-t border-edge/60">
		<div
			class="mx-auto flex w-full max-w-6xl flex-col gap-4 px-5 py-8 text-sm text-mist sm:flex-row sm:items-center sm:px-8"
		>
			<p>
				© {new Date().getFullYear()} Graven — Développement · Communauté de programmation
				francophone
			</p>
			<ul class="flex flex-wrap gap-x-5 gap-y-2 sm:ml-auto">
				<li>
					<a href={DISCORD_INVITE} class="transition-colors hover:text-paper" rel="noopener"
						>Discord</a
					>
				</li>
				<li>
					<a href={OMNIBOT_REPO} class="transition-colors hover:text-paper" rel="noopener"
						>OmniBot</a
					>
				</li>
				<li>
					<a href={OMNIBOT_DOCS} class="transition-colors hover:text-paper" rel="noopener"
						>Documentation</a
					>
				</li>
				<li>
					<a href={ORG_GITHUB} class="transition-colors hover:text-paper" rel="noopener"
						>GitHub</a
					>
				</li>
			</ul>
		</div>
	</footer>
</div>
