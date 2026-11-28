<script lang="ts">
	import '../app.css';
	import favicon from '#lib/assets/favicon.svg';
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
	<title>GravenDev</title>
	<meta name="description" content="Site de GravenDev — présentez OmniBot et rejoignez le Discord." />
</svelte:head>

<div class="min-h-screen bg-slate-950 text-slate-100 antialiased">
	<header class="border-b border-slate-800">
		<nav class="mx-auto flex max-w-5xl items-center gap-6 px-6 py-4 text-sm font-medium">
			<a href="/" class="mr-auto text-base font-bold tracking-tight text-white">
				Graven<span class="text-indigo-400">Dev</span>
			</a>
			<a href="/" class="text-slate-300 transition-colors hover:text-white">Accueil</a>
			<a href="/omnibot" class="text-slate-300 transition-colors hover:text-white">OmniBot</a>
			<a
				href="https://discord.gg/graven"
				target="_blank"
				rel="noopener noreferrer"
				class="rounded-full bg-indigo-500 px-4 py-1.5 text-white transition-colors hover:bg-indigo-400"
			>
				Discord
			</a>
		</nav>
	</header>

	<main class="mx-auto max-w-5xl px-6 py-16">
		{@render children()}
	</main>

	<footer class="border-t border-slate-800">
		<div class="mx-auto max-w-5xl px-6 py-6 text-xs text-slate-500">
			© {new Date().getFullYear()} GravenDev —
			<a href="https://discord.gg/graven" class="hover:text-slate-300">Discord</a>
		</div>
	</footer>
</div>
