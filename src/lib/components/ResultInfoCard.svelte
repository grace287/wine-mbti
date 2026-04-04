<script lang="ts">
	// Tailwind JIT는 런타임에 동적으로 조합된 class를 감지하지 못하므로
	// 완성된 class 문자열을 객체로 사전 정의한다.
	const colorMap: Record<string, {
		border: string;
		badgeBorder: string;
		badgeText: string;
		heading: string;
		content: string;
		iconBorder: string;
	}> = {
		rose: {
			border:      'border-rose-600/20',
			badgeBorder: 'border-rose-600/30',
			badgeText:   'text-rose-800',
			heading:     'text-rose-900',
			content:     'text-rose-950/80',
			iconBorder:  'border-rose-600/20',
		},
		purple: {
			border:      'border-purple-600/20',
			badgeBorder: 'border-purple-600/30',
			badgeText:   'text-purple-800',
			heading:     'text-purple-900',
			content:     'text-purple-950/80',
			iconBorder:  'border-purple-600/20',
		},
		amber: {
			border:      'border-amber-600/20',
			badgeBorder: 'border-amber-600/30',
			badgeText:   'text-amber-800',
			heading:     'text-amber-900',
			content:     'text-amber-950/80',
			iconBorder:  'border-amber-600/20',
		},
	};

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
		colorClass: 'rose' | 'purple' | 'amber';
		content: string | string[];
		fullWidth?: boolean;
	} = $props();

	const c = $derived(colorMap[colorClass]);
	const isArray = Array.isArray(content);
</script>

<div
	class="wine-label rounded-3xl p-6 border-2 {c.border} shadow-lg hover:shadow-xl transition-all hover:scale-[1.02] duration-300 relative {fullWidth ? 'sm:col-span-3 md:col-span-1' : ''}"
>
	<div class="absolute -top-3 left-1/2 -translate-x-1/2 wine-label px-4 py-1 rounded-full border-2 {c.badgeBorder}">
		<span class="text-xs font-bold {c.badgeText} uppercase">{label}</span>
	</div>
	<div class="flex justify-center mb-4 mt-2">
		<div class="w-14 h-14 rounded-full wine-label flex items-center justify-center text-3xl border-2 {c.iconBorder} shadow-inner">
			{emoji}
		</div>
	</div>
	<h3 class="text-center text-sm font-bold {c.heading} mb-3 uppercase tracking-wide wine-serif">{title}</h3>

	{#if isArray}
		<div class="space-y-2">
			{#each content as item}
				<div class="text-center">
					<span class="{c.content} font-semibold text-sm wine-serif">{item}</span>
				</div>
			{/each}
		</div>
	{:else}
		<p class="{c.content} font-semibold text-sm text-center leading-relaxed wine-serif">{content}</p>
	{/if}
</div>
