<script lang="ts">
	import GitHubIcon from '#lib/components/GitHubIcon.svelte';
	import DiscordIcon from '#lib/components/DiscordIcon.svelte';
	import { DISCORD_INVITE, OMNIBOT_DOCS, OMNIBOT_LOGO, OMNIBOT_REPO, SITE_URL } from '#lib/content/site';
	import { BOT_FEATURES, BOT_STACK, MODULE_LIFECYCLE } from '#lib/content/omnibot';
</script>

<svelte:head>
	<title>OmniBot — Bot Discord modulaire de Graven</title>
	<meta
		name="description"
		content="OmniBot est le bot Discord open source de la communauté Graven : modules autonomes, commandes slash, configuration typée, internationalisation FR/EN."
	/>
	<meta property="og:title" content="OmniBot — Bot Discord modulaire" />
	<meta
		property="og:description"
		content="Le bot Discord de la communauté Graven : modules installables par serveur, commandes slash, configuration typée."
	/>
	<meta property="og:image" content={SITE_URL + OMNIBOT_LOGO} />
	<meta property="og:image:alt" content="Logo OmniBot" />
</svelte:head>

<div class="mx-auto w-full max-w-6xl px-5 sm:px-8">
	<!-- Hero -->
	<section class="pb-16 pt-16 sm:pt-20">
		<div class="max-w-3xl">
			<img src={OMNIBOT_LOGO} alt="" aria-hidden="true" class="mb-6 size-16 rounded-2xl" />
			<div class="flex items-center gap-3">
				<h1 class="font-display text-4xl font-bold tracking-tight text-paper sm:text-5xl">
					Omni<span class="text-graven">Bot</span>
				</h1>
				<span class="rounded-full border border-edge px-3 py-1 font-mono text-xs text-mist"
					>GPL-3.0</span
				>
			</div>
			<p class="mt-5 text-lg leading-relaxed text-mist">
				Le bot Discord de la communauté Graven, pensé comme une plateforme : chaque fonctionnalité
				est un module indépendant qu'un administrateur active sur son serveur, sans redéploiement et
				sans toucher au cœur du bot.
			</p>
			<div class="mt-8 flex flex-col gap-3 sm:flex-row sm:gap-4">
				<a
					href={OMNIBOT_DOCS}
					target="_blank"
					rel="noopener noreferrer"
					class="inline-flex w-full items-center justify-center gap-2.5 rounded-md bg-graven px-6 py-3 font-medium text-ink transition-colors hover:bg-graven-soft sm:w-auto"
				>
					Consulter la documentation
				</a>
				<a
					href={OMNIBOT_REPO}
					target="_blank"
					rel="noopener noreferrer"
					class="inline-flex w-full items-center justify-center gap-2 rounded-md border border-edge px-6 py-3 font-medium text-paper transition-colors hover:border-blurple hover:text-blurple-soft sm:w-auto"
				>
					<GitHubIcon class="size-4" />
					Code source
				</a>
			</div>
		</div>
	</section>

	<!-- Fonctionnalités -->
	<section class="border-t border-edge/60 py-16">
		<h2 class="font-display text-2xl font-bold tracking-tight text-paper">Ce qu'OmniBot apporte</h2>
		<ul class="mt-8 grid gap-x-10 gap-y-7 sm:grid-cols-2">
			{#each BOT_FEATURES as f}
				<li class="sm:odd:border-r sm:odd:border-edge/50 sm:odd:pr-10">
					<h3 class="font-display text-lg font-medium text-paper">{f.title}</h3>
					<p class="mt-1.5 text-sm leading-relaxed text-mist">{f.description}</p>
				</li>
			{/each}
		</ul>
	</section>

	<!-- Cycle de vie -->
	<section class="border-t border-edge/60 py-16">
		<div class="grid gap-10 lg:grid-cols-2 lg:items-center">
			<div>
				<h2 class="font-display text-2xl font-bold tracking-tight text-paper">
					D'un dossier à un serveur actif
				</h2>
				<p class="mt-3 max-w-md text-mist">
					Ajouter une fonctionnalité tient en quatre étapes. La structure est volontairement simple :
					un module, un dossier.
				</p>
			</div>
			<ol class="space-y-0">
				{#each MODULE_LIFECYCLE as step, i}
					<li class="relative flex gap-4 pb-6 last:pb-0">
						{#if i < MODULE_LIFECYCLE.length - 1}
							<span class="absolute left-3 top-7 bottom-0 w-px bg-edge" aria-hidden="true"></span>
						{/if}
						<span
							class="relative grid size-6 shrink-0 place-items-center rounded-full border border-blurple/60 font-mono text-xs text-blurple-soft"
							>{i + 1}</span
						>
						<code class="pt-0.5 font-mono text-sm leading-relaxed text-paper/90">{step}</code>
					</li>
				{/each}
			</ol>
		</div>
	</section>

	<!-- Stack -->
	<section class="border-t border-edge/60 py-16">
		<h2 class="font-display text-2xl font-bold tracking-tight text-paper">Stack technique</h2>
		<dl class="mt-8 grid gap-x-10 gap-y-4 sm:grid-cols-2">
			{#each BOT_STACK as s}
				<div class="flex items-baseline justify-between gap-4 border-b border-edge/40 pb-3">
					<dt class="font-mono text-sm text-green-code">{s.name}</dt>
					<dd class="text-right text-sm text-mist">{s.note}</dd>
				</div>
			{/each}
		</dl>
		<p class="mt-6 max-w-xl text-sm text-mist">
			Le projet est ouvert aux contributions : lisez le guide « Créer un module » dans la
			documentation, puis ouvrez une pull request sur le dépôt.
		</p>
	</section>

	<!-- CTA -->
	<section class="border-t border-edge/60 py-16">
		<div class="flex flex-wrap items-center gap-4">
			<p class="font-display text-xl font-medium text-paper">
				OmniBot tourne sur le serveur Graven. Venez le voir en action.
			</p>
			<a
				href={DISCORD_INVITE}
				target="_blank"
				rel="noopener noreferrer"
				class="inline-flex items-center gap-2.5 rounded-md bg-blurple px-6 py-3 font-medium text-white transition-colors hover:bg-blurple-soft sm:ml-auto"
			>
				<DiscordIcon class="size-5" />
				Rejoindre le Discord
			</a>
		</div>
	</section>
</div>
