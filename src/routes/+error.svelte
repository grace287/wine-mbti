<script lang="ts">
	import { page } from '$app/stores';
</script>

<svelte:head>
	<title>오류 - DMBTI</title>
</svelte:head>

<div class="min-h-screen flex items-center justify-center p-6 relative overflow-hidden">
	<div class="absolute inset-0 overflow-hidden pointer-events-none">
		<div class="absolute top-20 left-10 w-72 h-72 bg-purple-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-float"></div>
		<div class="absolute -bottom-8 right-10 w-72 h-72 bg-rose-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-float [animation-delay:1s]"></div>
	</div>

	<div class="text-center glass-dark rounded-3xl p-12 max-w-md w-full relative z-10 animate-fade-in">
		<div class="text-7xl mb-6">🍷</div>
		<div class="inline-block px-4 py-1.5 bg-gradient-to-r from-purple-100 to-rose-100 rounded-full mb-4">
			<span class="text-xs font-bold text-gradient uppercase tracking-wider">{$page.status} Error</span>
		</div>
		<h1 class="text-2xl font-bold text-gray-800 mb-3">
			{$page.status === 404 ? '페이지를 찾을 수 없습니다' : '오류가 발생했습니다'}
		</h1>
		{#if $page.error?.message}
			<p class="text-gray-600 mb-8 leading-relaxed">{$page.error.message}</p>
		{/if}
		<a
			href="/"
			class="inline-flex items-center gap-2 bg-gradient-to-r from-purple-600 via-pink-600 to-rose-600 text-white py-3 px-8 rounded-full font-bold hover:shadow-xl hover:scale-105 transition-all duration-300"
		>
			<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
				<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"></path>
			</svg>
			홈으로 돌아가기
		</a>
	</div>
</div>
