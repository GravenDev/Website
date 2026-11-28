<script lang="ts">
	import { CHAT_EXAMPLE } from '#lib/content/site';
	import type { Message } from '#lib/content/site';

	let { messages }: { messages: Message[] } = $props();
</script>

<div
	class="overflow-hidden rounded-xl border border-edge bg-panel shadow-2xl shadow-black/40"
	role="img"
	aria-label="Exemple d'échange sur le salon d'aide : un membre pose une question Python, un autre identifie le bug, la question est résolue en trois messages."
>
	<div class="flex items-center gap-2 border-b border-edge/70 bg-panel-2 px-4 py-2.5">
		<span class="font-mono text-sm text-mist">#</span>
		<span class="text-sm font-semibold text-paper">❔︱python︱pygame</span>
		<span class="ml-auto font-mono text-xs text-mist">salon d'aide · Graven</span>
	</div>
	<ul class="space-y-5 px-4 py-5 sm:px-5">
		{#each messages as m}
			<li class="flex gap-3">
				<span
					class="mt-0.5 grid size-9 shrink-0 select-none place-items-center rounded-full font-display text-sm font-bold text-ink"
					style="background-color: {m.color}"
				>
					{m.author.slice(0, 1)}
				</span>
				<div class="min-w-0">
					<p class="flex items-baseline gap-2">
						<span class="text-sm font-semibold" style="color: {m.color}">{m.author}</span>
						<span class="font-mono text-[10px] text-mist">{m.time}</span>
					</p>
					<p class="mt-1 text-sm leading-relaxed text-paper/90">
						{#each m.content as part}
							{#if typeof part === 'string'}
								{part}
							{:else}
								<code class="rounded bg-ink px-1.5 py-0.5 font-mono text-xs text-amber-code">{part.code}</code>
							{/if}
						{/each}
					</p>
				</div>
			</li>
		{/each}
	</ul>
</div>
