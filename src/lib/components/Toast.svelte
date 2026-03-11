<script lang="ts">
	let { message, visible }: { message: string; visible: boolean } = $props();
</script>

{#if visible}
	<div class="fixed top-6 left-1/2 -translate-x-1/2 z-50 animate-slide-up">
		<div class="glass-dark px-6 py-3 rounded-2xl shadow-2xl">
			<p class="text-sm font-medium text-gray-800">{message}</p>
		</div>
	</div>
{/if}
