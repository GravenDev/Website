<script lang="ts">
	// Widget officiel Discord du serveur Graven (id 763846236766732368), thème sombre.
	// Tant que l'iframe n'a pas chargé, on affiche un repli pour éviter une zone vide.
	import { DISCORD_INVITE } from '#lib/content/site';

	let loaded = $state(false);
</script>

<div
	class="relative mx-auto w-full max-w-[350px] overflow-hidden rounded-xl border border-edge bg-panel shadow-2xl shadow-black/40"
>
	{#if !loaded}
		<div class="absolute inset-0 flex flex-col items-center justify-center gap-3 p-6 text-center">
			<span class="font-display text-sm font-medium text-paper">Membres en ligne</span>
			<p class="text-xs leading-relaxed text-mist">
				Le widget Discord affiche ici les membres connectés, en direct du serveur.
			</p>
			<a
				href={DISCORD_INVITE}
				target="_blank"
				rel="noopener noreferrer"
				class="rounded-md bg-blurple px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-blurple-soft"
			>
				Rejoindre le serveur
			</a>
		</div>
	{/if}
	<iframe
		title="Widget Discord du serveur Graven — membres en ligne"
		src="https://discord.com/widget?id=763846236766732368&theme=dark"
		width="350"
		height="500"
		allowtransparency={true}
		frameborder="0"
		sandbox="allow-popups allow-popups-to-escape-sandbox allow-same-origin allow-scripts"
		class="relative block w-full"
		onload={() => (loaded = true)}
	></iframe>
</div>
