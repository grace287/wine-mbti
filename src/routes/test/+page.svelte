<script lang="ts">
	import { questions } from '$lib/questions';
	import { calculateMBTI } from '$lib/calc';
	import { goto } from '$app/navigation';
	import { onMount } from 'svelte';

	let currentQuestion = $state(0);
	let answers: ('E' | 'I' | 'S' | 'N' | 'T' | 'F' | 'J' | 'P')[] = $state([]);
	let progress = $derived((currentQuestion / questions.length) * 100);
	let isTransitioning = $state(false);
	let mounted = $state(false);

	onMount(() => {
		mounted = true;
	});

	function selectAnswer(type: 'E' | 'I' | 'S' | 'N' | 'T' | 'F' | 'J' | 'P') {
		isTransitioning = true;
		answers = [...answers, type];
		
		setTimeout(() => {
			if (currentQuestion < questions.length - 1) {
				currentQuestion++;
				isTransitioning = false;
			} else {
				const mbtiType = calculateMBTI(answers);
				goto(`/result/${mbtiType}`);
			}
		}, 300);
	}

	function goBack() {
		if (currentQuestion > 0) {
			isTransitioning = true;
			setTimeout(() => {
				currentQuestion--;
				answers = answers.slice(0, -1);
				isTransitioning = false;
			}, 200);
		}
	}
</script>

<svelte:head>
	<title>테스트 진행 중 - DMBTI</title>
</svelte:head>

<div class="min-h-screen p-4 sm:p-6 lg:p-8 flex items-center justify-center relative overflow-hidden">
	<!-- Background decorative elements -->
	<div class="absolute inset-0 overflow-hidden pointer-events-none">
		<div class="absolute top-20 left-10 w-64 h-64 bg-purple-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-float"></div>
		<div class="absolute bottom-20 right-10 w-64 h-64 bg-rose-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-float" style="animation-delay: 1s;"></div>
	</div>

	<div class="max-w-4xl w-full relative z-10">
		<!-- Progress Bar -->
		<div class="mb-6 sm:mb-8 {mounted ? 'animate-fade-in' : 'opacity-0'}">
			<div class="flex justify-between items-center text-sm font-medium text-gray-700 mb-3">
				<span class="flex items-center gap-2">
					<span class="inline-flex items-center justify-center w-8 h-8 rounded-full bg-gradient-to-r from-purple-600 to-rose-600 text-white text-xs font-bold">
						{currentQuestion + 1}
					</span>
					<span class="hidden sm:inline">/ {questions.length} 질문</span>
				</span>
				<span class="text-gradient font-bold">{Math.round(progress)}%</span>
			</div>
			<div class="relative w-full h-3 bg-white/50 rounded-full overflow-hidden shadow-inner">
				<div 
					class="absolute inset-0 bg-gradient-to-r from-purple-600 via-pink-600 to-rose-600 transition-all duration-700 ease-out rounded-full"
					style="width: {progress}%"
				></div>
				<div 
					class="absolute inset-0 bg-gradient-to-r from-white/40 to-transparent rounded-full"
					style="width: {progress}%"
				></div>
			</div>
		</div>

		<!-- Question Card -->
		<div class="glass-dark rounded-3xl sm:rounded-[2.5rem] p-6 sm:p-10 lg:p-14 shadow-2xl {mounted ? 'animate-slide-up' : 'opacity-0'}" style="animation-delay: 0.2s;">
			<div class="text-center mb-8 sm:mb-10">
				<div class="text-5xl sm:text-6xl mb-4 animate-float">🍷</div>
				
				<div class="inline-block px-4 py-1.5 bg-gradient-to-r from-purple-100 to-rose-100 rounded-full mb-6">
					<span class="text-xs font-bold text-gradient uppercase tracking-wider">Question {currentQuestion + 1}</span>
				</div>
			</div>
			
			<h2 class="text-2xl sm:text-3xl lg:text-4xl font-bold text-center mb-10 sm:mb-14 text-gray-800 leading-tight px-4 transition-opacity duration-300 {isTransitioning ? 'opacity-0' : 'opacity-100'}">
				{questions[currentQuestion].question}
			</h2>

			<div class="space-y-3 sm:space-y-4 mb-8">
				{#each questions[currentQuestion].answers as answer, i}
					<button
						onclick={() => selectAnswer(answer.type)}
						class="group w-full p-5 sm:p-6 text-left text-base sm:text-lg bg-white/80 hover:bg-white rounded-2xl hover:shadow-xl transition-all duration-300 border-2 border-transparent hover:border-purple-300 hover:scale-[1.02] active:scale-[0.98] {isTransitioning ? 'pointer-events-none opacity-50' : ''}"
						style="animation: slideUp 0.4s ease-out forwards; animation-delay: {0.1 + i * 0.1}s; opacity: 0;"
					>
						<div class="flex items-start gap-4">
							<div class="flex-shrink-0 w-10 h-10 rounded-full bg-gradient-to-br from-purple-100 to-rose-100 flex items-center justify-center font-bold text-purple-600 group-hover:from-purple-200 group-hover:to-rose-200 transition-colors">
								{String.fromCharCode(65 + i)}
							</div>
							<span class="flex-1 text-gray-700 group-hover:text-gray-900 font-medium leading-relaxed">
								{answer.text}
							</span>
						</div>
					</button>
				{/each}
			</div>

			{#if currentQuestion > 0}
				<button
					onclick={goBack}
					class="flex items-center justify-center gap-2 w-full py-4 text-gray-600 hover:text-gray-900 font-medium rounded-xl hover:bg-white/50 transition-all duration-200"
				>
					<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
						<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"></path>
					</svg>
					<span>이전 질문</span>
				</button>
			{/if}
		</div>

		<!-- Tips -->
		<div class="mt-6 text-center">
			<p class="text-sm text-gray-500">💡 직관적으로 느껴지는 답변을 선택해주세요</p>
		</div>
	</div>
</div>
