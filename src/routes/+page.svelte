<script lang="ts">
	import ChatMock from '#lib/components/ChatMock.svelte';
	import LiveStats from '#lib/components/LiveStats.svelte';
	import DiscordIcon from '#lib/components/DiscordIcon.svelte';
	import DiscordWidget from '#lib/components/DiscordWidget.svelte';
	import { CHAT_EXAMPLE, DISCORD_INVITE, SITE_URL, SOCIAL_PREVIEW, TOPICS } from '#lib/content/site';

	const toneClasses: Record<string, string> = {
		primary: 'border-l-graven',
		green: 'border-l-green-code',
		secondary: 'border-l-secondary',
		violet: 'border-l-violet'
	};
</script>

<svelte:head>
	<title>Graven — Développement · Communauté Discord de programmation</title>
	<meta
		name="description"
		content="Graven est une communauté francophone de développeurs sur Discord : entraide, partage de projets et discussion technique. Rejoignez-nous."
	/>
	<meta property="og:title" content="Graven — Développement" />
	<meta
		property="og:description"
		content="Communauté de programmation et de développeurs francophones sur Discord."
	/>
	<meta property="og:type" content="website" />
	<meta property="og:image" content={SITE_URL + SOCIAL_PREVIEW} />
	<meta property="og:image:alt" content="Bannière Graven : logo, nom et accroche du serveur." />
	<meta property="og:image:width" content="1200" />
	<meta property="og:image:height" content="630" />
	<meta property="og:url" content={SITE_URL + '/'} />
</svelte:head>

<!-- Hero -->
<section class="relative overflow-hidden">
	<div
		class="pointer-events-none absolute inset-0"
		style="background: radial-gradient(60rem 30rem at 80% -10%, rgba(255,145,66,.16), transparent 70%)"
	></div>
	<div class="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-12 px-5 pb-20 pt-16 sm:px-8 lg:grid-cols-2 lg:pt-24">
		<div>
			<img src="/logo.png" alt="" aria-hidden="true" class="mb-6 size-16 rounded-2xl" />
			<h1 class="font-display text-4xl font-bold leading-[1.1] tracking-tight text-paper sm:text-5xl">
				Développer ne devrait pas être un sport solitaire.
			</h1>
			<p class="mt-5 max-w-xl text-lg leading-relaxed text-mist">
				Graven est une communauté francophone de développeurs et de programmeurs, sur Discord. On y
				pose des questions, on y corrige du code, on y partage des projets — et on y apprend tous les
				jours.
			</p>
			<div class="mt-9">
				<LiveStats />
			</div>
			<div class="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
				<a
					href={DISCORD_INVITE}
					target="_blank"
					rel="noopener noreferrer"
					class="inline-flex w-full items-center justify-center gap-2.5 rounded-md bg-blurple px-6 py-3 font-medium text-white transition-colors hover:bg-blurple-soft sm:w-auto"
				>
					<DiscordIcon class="size-5" />
					Rejoindre le serveur
				</a>
				<a
					href="/omnibot"
					class="inline-flex w-full items-center justify-center gap-2 rounded-md border border-edge px-6 py-3 font-medium text-paper transition-colors hover:border-blurple hover:text-blurple-soft sm:w-auto"
				>
					Découvrir OmniBot
				</a>
			</div>
		</div>
		<div class="lg:pl-6">
			<ChatMock messages={CHAT_EXAMPLE} />
		</div>
	</div>
</section>

<!-- Le serveur -->
<section id="serveur" class="mx-auto w-full max-w-6xl scroll-mt-20 px-5 py-20 sm:px-8">
	<div class="max-w-2xl">
		<h2 class="font-display text-2xl font-bold tracking-tight text-paper sm:text-3xl">
			Une communauté technique qui répond vraiment
		</h2>
		<p class="mt-3 text-mist">
				Ici, pas de fantômes : des développeurs actifs, tous langages et tous niveaux, réunis par
			l'envie de comprendre et de faire.
		</p>
	</div>
	<ul class="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2">
		{#each TOPICS as t}
			<li class="border-l-2 pl-5 {toneClasses[t.tone]}">
				<h3 class="font-display text-lg font-medium text-paper">{t.title}</h3>
				<p class="mt-1.5 text-sm leading-relaxed text-mist">{t.description}</p>
			</li>
		{/each}
	</ul>
</section>

<!-- OmniBot -->
<section class="border-y border-edge/60 bg-panel/40">
	<div class="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-10 px-5 py-20 sm:px-8 lg:grid-cols-5">
		<div class="lg:col-span-3">
			<p class="font-mono text-sm text-graven">OmniBot</p>
			<h2 class="mt-2 font-display text-2xl font-bold tracking-tight text-paper sm:text-3xl">
				Le bot de la communauté, construit par elle
			</h2>
			<p class="mt-3 max-w-lg text-mist">
				Un bot Discord modulaire : chaque fonctionnalité est un module indépendant, installable par
				serveur et configurable sans toucher au code. C'est aussi notre projet open source phare —
				votre premier module est bienvenu.
			</p>
			<a
				href="/omnibot"
				class="mt-6 inline-flex items-center gap-2 font-medium text-blurple-soft transition-colors hover:text-paper"
			>
				Voir la page OmniBot
			</a>
		</div>
		<div class="min-w-0 lg:col-span-2">
			<pre class="max-w-full overflow-x-auto rounded-xl border border-edge bg-ink p-5 font-mono text-sm leading-relaxed"><code><span class="text-mist">src/modules/</span>
<span class="text-mist">  welcome/</span>
    <span class="text-green-code">index.ts</span>   <span class="text-mist"># commandes, événements, config</span>
<span class="text-mist">  leveling/</span>
    <span class="text-green-code">index.ts</span>
<span class="text-mist">  jeux/</span>
    <span class="text-green-code">index.ts</span>
<span class="text-mist">  </span><span class="text-amber-code">mon-module/</span>  <span class="text-mist"># le vôtre, bientôt ?</span></code></pre>
		</div>
	</div>
</section>

<!-- Le serveur -->
<section class="mx-auto w-full max-w-6xl px-5 py-20 sm:px-8">
	<div class="grid grid-cols-1 items-center gap-10 lg:grid-cols-5">
		<div class="lg:col-span-3">
			<h2 class="font-display text-2xl font-bold tracking-tight text-paper sm:text-3xl">
				Graven — Développement | Programmation & Informatique
			</h2>
			<p class="mt-4 max-w-xl text-mist">
				Plus de 13 000 personnes qui codent en français. Des débutants qui posent leurs premières
				questions, des développeurs qui dépannent, des pros qui partagent leur métier. Personne
				n'y est jugé sur son niveau — seulement sur sa curiosité.
			</p>
			<ul class="mt-8 space-y-3 text-sm text-mist">
				<li class="flex items-baseline gap-3">
					<span class="font-mono text-graven">#</span>
					Des salons par techno : Python, Java, C/C++, Web, bases de données, systèmes
				</li>
				<li class="flex items-baseline gap-3">
					<span class="font-mono text-graven">#</span>
					Tout en français : entraide, partage d'idées, support sur vos projets
				</li>
				<li class="flex items-baseline gap-3">
					<span class="font-mono text-graven">#</span>
					Des bots développés par l'équipe : leveling, jeux, outils du quotidien
				</li>
				<li class="flex items-baseline gap-3">
					<span class="font-mono text-graven">#</span>
					Toujours quelqu'un en ligne pour vous répondre, quelle que soit l'heure
				</li>
			</ul>
		</div>
		<div class="min-w-0 lg:col-span-2">
			<DiscordWidget />
		</div>
	</div>
</section>

<!-- CTA final -->
<section class="mx-auto w-full max-w-6xl px-5 pb-24 pt-4 sm:px-8">
	<div
		class="relative overflow-hidden rounded-2xl border border-blurple/40 bg-panel px-8 py-14 text-center"
	>
		<div
			class="pointer-events-none absolute inset-0"
			style="background: radial-gradient(40rem 18rem at 50% 120%, rgba(255,145,66,.20), transparent 70%)"
		></div>
		<h2 class="relative font-display text-2xl font-bold tracking-tight text-paper sm:text-3xl">
			Le prochain message utile vous attend sur Graven
		</h2>
		<p class="relative mx-auto mt-3 max-w-md text-mist">
			Une invitation, un salon, une réponse. Rejoignez plus de 13 000 développeurs francophones.
		</p>
		<a
			href={DISCORD_INVITE}
			target="_blank"
			rel="noopener noreferrer"
			class="relative mt-8 inline-flex items-center gap-2.5 rounded-md bg-blurple px-7 py-3 font-medium text-white transition-colors hover:bg-blurple-soft"
		>
			<DiscordIcon class="size-5" />
			discord.gg/graven
		</a>
	</div>
</section>
