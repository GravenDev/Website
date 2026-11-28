<script lang="ts">
	import { FALLBACK_STATS } from '#lib/content/site';

	// L'API d'invitation Discord expose les compteurs publics du serveur.
	// En cas d'échec (réseau, blocage), on garde les valeurs de repli.
	let members = $state<number | null>(FALLBACK_STATS.members);
	let online = $state<number | null>(FALLBACK_STATS.online);
	let live = $state(false);

	$effect(() => {
		const controller = new AbortController();
		const timer = setTimeout(() => controller.abort(), 6000);

		fetch('https://discord.com/api/v10/invites/graven?with_counts=true', {
			signal: controller.signal
		})
			.then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
			.then((d: { approximate_member_count: number; approximate_presence_count: number }) => {
				if (d.approximate_member_count > 0) {
					members = d.approximate_member_count;
					online = d.approximate_presence_count;
					live = true;
				}
			})
			.catch(() => {
				/* repli conservé */
			})
			.finally(() => clearTimeout(timer));

		return () => controller.abort();
	});

	const fmt = (n: number | null) => (n === null ? '—' : n.toLocaleString('fr-FR'));
</script>

<div class="flex items-end gap-8">
	<div>
		<p class="font-display text-3xl font-bold tracking-tight text-paper sm:text-4xl">
			{fmt(members)}
		</p>
		<p class="mt-1 text-sm text-mist">membres</p>
	</div>
	<div>
		<p class="font-display text-3xl font-bold tracking-tight text-green-code sm:text-4xl">
			{fmt(online)}
		</p>
			<p class="mt-1 text-sm text-mist">
			{#if live}
				en ligne
				<span class="ml-1.5 inline-block size-1.5 rounded-full bg-green-code align-middle"></span>
				maintenant
			{:else}
				en ligne · dernier relevé
			{/if}
		</p>
	</div>
</div>
