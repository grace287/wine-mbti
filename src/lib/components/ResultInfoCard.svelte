<script lang="ts">
	let {
		label,
		title,
		emoji,
		colorClass,
		content,
		fullWidth = false
	}: {
		label: string;
		title: string;
		emoji: string;
		colorClass: string;
		content: string | string[];
		fullWidth?: boolean;
	} = $props();

	const isArray = Array.isArray(content);
</script>

<div
	class="wine-label rounded-3xl p-6 border-2 border-{colorClass}-600/20 shadow-lg hover:shadow-xl transition-all hover:scale-[1.02] duration-300 relative {fullWidth ? 'sm:col-span-3 md:col-span-1' : ''}"
>
	<div class="absolute -top-3 left-1/2 -translate-x-1/2 wine-label px-4 py-1 rounded-full border-2 border-{colorClass}-600/30">
		<span class="text-xs font-bold text-{colorClass}-800 uppercase">{label}</span>
	</div>
	<div class="flex justify-center mb-4 mt-2">
		<div class="w-14 h-14 rounded-full wine-label flex items-center justify-center text-3xl border-2 border-{colorClass}-600/20 shadow-inner">
			{emoji}
		</div>
	</div>
	<h3 class="text-center text-sm font-bold text-{colorClass}-900 mb-3 uppercase tracking-wide wine-serif">{title}</h3>

	{#if isArray}
		<div class="space-y-2">
			{#each content as item}
				<div class="text-center">
					<span class="text-{colorClass}-950/80 font-semibold text-sm wine-serif">{item}</span>
				</div>
			{/each}
		</div>
	{:else}
		<p class="text-{colorClass}-950/80 font-semibold text-sm text-center leading-relaxed wine-serif">{content}</p>
	{/if}
</div>
