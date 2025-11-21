<script lang="ts">
	import { onMount } from 'svelte';
	
	let mounted = $state(false);
	
	onMount(() => {
		mounted = true;
	});
</script>

<svelte:head>
	<title>DMBTI - 와인 MBTI 테스트</title>
	<meta name="description" content="당신의 성격을 와인에 비유한다면? 12개 질문으로 알아보는 나만의 와인 타입" />
</svelte:head>

<div class="min-h-screen flex items-center justify-center p-4 sm:p-6 lg:p-8 relative overflow-hidden">
	<!-- Background decorative elements -->
	<div class="absolute inset-0 overflow-hidden pointer-events-none">
		<div class="absolute top-20 left-10 w-72 h-72 bg-purple-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-float"></div>
		<div class="absolute top-40 right-10 w-72 h-72 bg-rose-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-float" style="animation-delay: 1s;"></div>
		<div class="absolute -bottom-8 left-1/2 w-72 h-72 bg-amber-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-float" style="animation-delay: 2s;"></div>
	</div>

	<div class="max-w-4xl w-full relative z-10">
		<div class="glass-dark rounded-3xl sm:rounded-[2.5rem] p-8 sm:p-12 lg:p-16 text-center shadow-2xl {mounted ? 'animate-fade-in' : 'opacity-0'}">
			<!-- Logo/Icon -->
			<div class="text-7xl sm:text-8xl lg:text-9xl mb-6 sm:mb-8 animate-float">🍷</div>
			
			<!-- Title -->
			<div class="mb-6 sm:mb-8">
				<div class="inline-block px-4 sm:px-6 py-2 bg-gradient-to-r from-purple-100 to-rose-100 rounded-full mb-4">
					<span class="text-xs sm:text-sm font-bold text-gradient uppercase tracking-wider">Drinker MBTI</span>
				</div>
				<h1 class="text-5xl sm:text-6xl lg:text-7xl font-black mb-4 text-gradient leading-tight">
					와인 MBTI
				</h1>
				<p class="text-xl sm:text-2xl lg:text-3xl text-gray-700 font-medium">
					당신을 와인에 비유한다면?
				</p>
			</div>
			
			<!-- Description -->
			<div class="max-w-2xl mx-auto mb-10 sm:mb-14">
				<p class="text-gray-600 text-base sm:text-lg leading-relaxed mb-6">
					12개의 질문으로 알아보는 나의 와인 성격 유형
				</p>
				
				<div class="grid grid-cols-3 gap-3 sm:gap-4 mb-8">
					<div class="bg-white/50 rounded-2xl p-3 sm:p-4">
						<div class="text-2xl sm:text-3xl mb-2">🎯</div>
						<p class="text-xs sm:text-sm font-semibold text-gray-700">정확한 분석</p>
					</div>
					<div class="bg-white/50 rounded-2xl p-3 sm:p-4">
						<div class="text-2xl sm:text-3xl mb-2">✨</div>
						<p class="text-xs sm:text-sm font-semibold text-gray-700">16가지 유형</p>
					</div>
					<div class="bg-white/50 rounded-2xl p-3 sm:p-4">
						<div class="text-2xl sm:text-3xl mb-2">⚡</div>
						<p class="text-xs sm:text-sm font-semibold text-gray-700">3분 완성</p>
					</div>
				</div>
			</div>
			
			<!-- CTA Button -->
			<a 
				href="/test"
				class="group inline-flex items-center gap-3 bg-gradient-to-r from-purple-600 via-pink-600 to-rose-600 text-white py-5 sm:py-6 px-10 sm:px-16 rounded-full text-lg sm:text-xl font-bold hover:shadow-2xl hover:scale-105 transition-all duration-300 mb-8"
			>
				<span>테스트 시작하기</span>
				<svg class="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
					<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7l5 5m0 0l-5 5m5-5H6"></path>
				</svg>
			</a>
			
			<!-- Stats -->
			<div class="flex items-center justify-center gap-6 sm:gap-8 text-xs sm:text-sm text-gray-500">
				<div class="flex items-center gap-2">
					<svg class="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
						<path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clip-rule="evenodd"></path>
					</svg>
					<span>약 3분 소요</span>
				</div>
				<div class="flex items-center gap-2">
					<svg class="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
						<path d="M9 6a3 3 0 11-6 0 3 3 0 016 0zM17 6a3 3 0 11-6 0 3 3 0 016 0zM12.93 17c.046-.327.07-.66.07-1a6.97 6.97 0 00-1.5-4.33A5 5 0 0119 16v1h-6.07zM6 11a5 5 0 015 5v1H1v-1a5 5 0 015-5z"></path>
					</svg>
					<span>10,000+ 참여</span>
				</div>
			</div>
		</div>
		
		<!-- Footer -->
		<div class="text-center mt-8 text-xs sm:text-sm text-gray-500">
			<p>© 2025 DMBTI - Drinker MBTI</p>
		</div>
	</div>
</div>
