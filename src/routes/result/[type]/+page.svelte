<script lang="ts">
	import { results } from '$lib/results';
	import { page } from '$app/stores';
	import html2canvas from 'html2canvas';
	import { onMount } from 'svelte';

	const mbtiType = $derived($page.params.type);
	const r = $derived(results[mbtiType]);
	let mounted = $state(false);
	let showToast = $state(false);
	let toastMessage = $state('');
	let imageError = $state(false);

	onMount(() => {
		mounted = true;
	});

	function handleImageError(event: Event) {
		imageError = true;
	}

	async function saveImage() {
		const target = document.getElementById('resultCard');
		if (!target) return;

		try {
			showToastMessage('이미지 생성 중...');
			const canvas = await html2canvas(target, {
				scale: 2,
				backgroundColor: '#ffffff',
				logging: false
			});

			const dataURL = canvas.toDataURL('image/png');
			const link = document.createElement('a');
			link.href = dataURL;
			link.download = `DMBTI_${r.type}_와인MBTI.png`;
			link.click();
			showToastMessage('✅ 이미지가 저장되었습니다!');
		} catch (error) {
			console.error('이미지 저장 실패:', error);
			showToastMessage('❌ 이미지 저장에 실패했습니다.');
		}
	}

	function shareKakao() {
		showToastMessage('💬 카카오톡 공유 준비 중입니다.');
	}

	function copyLink() {
		const url = window.location.href;
		navigator.clipboard.writeText(url).then(() => {
			showToastMessage('🔗 링크가 복사되었습니다!');
		});
	}

	function showToastMessage(msg: string) {
		toastMessage = msg;
		showToast = true;
		setTimeout(() => {
			showToast = false;
		}, 2500);
	}
</script>

<svelte:head>
	<title>{r?.name || 'DMBTI 결과'} - DMBTI</title>
	<meta name="description" content={r?.desc || '당신의 와인 성격 유형'} />
</svelte:head>

<!-- Toast Notification -->
{#if showToast}
	<div class="fixed top-6 left-1/2 -translate-x-1/2 z-50 animate-slide-up">
		<div class="glass-dark px-6 py-3 rounded-2xl shadow-2xl">
			<p class="text-sm font-medium text-gray-800">{toastMessage}</p>
		</div>
	</div>
{/if}

{#if !r}
	<div class="min-h-screen flex items-center justify-center p-6">
		<div class="text-center glass-dark rounded-3xl p-12">
			<div class="text-6xl mb-6">😢</div>
			<p class="text-2xl font-bold text-gray-800 mb-4">결과를 찾을 수 없습니다</p>
			<a href="/" class="inline-block text-gradient hover:underline font-semibold">처음으로 돌아가기</a>
		</div>
	</div>
{:else}
	<div class="min-h-screen p-4 sm:p-6 lg:p-8 relative overflow-hidden">
		<!-- Background decorative elements -->
		<div class="absolute inset-0 overflow-hidden pointer-events-none">
			<div class="absolute top-20 left-10 w-72 h-72 bg-purple-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-float"></div>
			<div class="absolute top-40 right-10 w-72 h-72 bg-rose-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-float" style="animation-delay: 1s;"></div>
			<div class="absolute -bottom-8 left-1/2 w-72 h-72 bg-amber-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-float" style="animation-delay: 2s;"></div>
		</div>

		<div class="max-w-4xl mx-auto relative z-10">
			<!-- Result Card -->
			<div id="resultCard" class="glass-dark rounded-3xl sm:rounded-[2.5rem] p-8 sm:p-12 relative overflow-hidden mb-6 {mounted ? 'animate-slide-up' : 'opacity-0'}">
				<!-- Character Background -->
				<div class="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-purple-200 via-pink-200 to-rose-200 rounded-full opacity-10 blur-3xl"></div>
				<div class="absolute bottom-0 left-0 w-64 h-64 bg-gradient-to-tr from-amber-200 to-orange-200 rounded-full opacity-10 blur-3xl"></div>

				<!-- Character Image Section -->
				<div class="relative z-10 mb-8">
					<div class="flex flex-col lg:flex-row items-center gap-8 lg:gap-12">
						<!-- Character Image -->
						<div class="flex-shrink-0 w-full lg:w-auto flex justify-center">
							<div class="relative group">
								<div class="absolute -inset-4 bg-gradient-to-r from-purple-400 via-pink-400 to-rose-400 rounded-full blur-2xl opacity-30 group-hover:opacity-50 transition-opacity duration-300 animate-float"></div>
								<div class="relative w-56 h-56 sm:w-64 sm:h-64 lg:w-72 lg:h-72 rounded-full overflow-hidden bg-gradient-to-br from-purple-50 to-rose-50 shadow-2xl ring-4 ring-white/50 flex items-center justify-center">
									{#if !imageError}
										<img 
											src="/characters/{r.type}.png" 
											alt={r.name}
											class="w-full h-full object-cover"
											onerror={handleImageError}
										/>
									{:else}
										<div class="text-9xl animate-float">{r.emoji}</div>
									{/if}
								</div>
							</div>
						</div>

						<!-- Title Section -->
						<div class="flex-1 text-center lg:text-left">
							<!-- Badge -->
							<div class="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-100 to-rose-100 rounded-full mb-4">
								<svg class="w-4 h-4 text-purple-600" fill="currentColor" viewBox="0 0 20 20">
									<path fill-rule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"></path>
								</svg>
								<span class="text-sm font-bold text-gradient uppercase tracking-wider">Your Type</span>
							</div>

							<!-- MBTI Type Badge -->
							<div class="mb-4">
								<div class="inline-block px-6 py-2 bg-gradient-to-r from-purple-600 via-pink-600 to-rose-600 rounded-xl shadow-lg">
									<span class="text-xl sm:text-2xl font-black text-white tracking-wider">{r.type}</span>
								</div>
							</div>

							<!-- Title -->
							<h1 class="text-3xl sm:text-4xl lg:text-5xl font-black mb-3 text-gradient leading-tight">
								{r.name}
							</h1>

							<!-- Subtitle -->
							<p class="text-base sm:text-lg text-gray-600 mb-0 font-medium">{r.desc}</p>
						</div>
					</div>
				</div>

				<div class="relative z-10">

					<!-- Main Analysis -->
					<div class="bg-gradient-to-br from-purple-50 via-pink-50 to-rose-50 rounded-3xl p-6 sm:p-8 mb-6 text-left shadow-inner border border-purple-100/50">
						<div class="flex items-start gap-3 mb-4">
							<div class="flex-shrink-0 w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-white text-xl shadow-lg">
								🎯
							</div>
							<h3 class="text-xl sm:text-2xl font-bold text-gray-800">성격 분석</h3>
						</div>
						<p class="leading-relaxed text-gray-700 text-base sm:text-lg pl-13">{r.detail}</p>
					</div>

					<!-- Info Grid -->
					<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
						<!-- Wines -->
						<div class="bg-white/80 backdrop-blur rounded-3xl p-6 shadow-lg hover:shadow-xl transition-all hover:scale-[1.02] duration-300">
							<div class="flex items-center gap-3 mb-4">
								<div class="w-12 h-12 rounded-xl bg-gradient-to-br from-rose-400 to-pink-500 flex items-center justify-center text-2xl shadow-lg">
									🍷
								</div>
								<h3 class="text-base font-bold text-gray-800">대표 와인</h3>
							</div>
							<div class="space-y-2.5">
								{#each r.wines as w}
									<div class="flex items-center gap-2.5 text-gray-700 group">
										<div class="w-2 h-2 rounded-full bg-gradient-to-r from-rose-400 to-pink-400 group-hover:scale-125 transition-transform"></div>
										<span class="font-medium text-sm">{w}</span>
									</div>
								{/each}
							</div>
						</div>

						<!-- Pairing -->
						<div class="bg-white/80 backdrop-blur rounded-3xl p-6 shadow-lg hover:shadow-xl transition-all hover:scale-[1.02] duration-300">
							<div class="flex items-center gap-3 mb-4">
								<div class="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-400 to-indigo-500 flex items-center justify-center text-2xl shadow-lg">
									🍽️
								</div>
								<h3 class="text-base font-bold text-gray-800">페어링</h3>
							</div>
							<p class="text-gray-700 font-medium leading-relaxed text-sm">{r.pairing}</p>
						</div>

						<!-- Celebrity Match -->
						<div class="bg-white/80 backdrop-blur rounded-3xl p-6 shadow-lg hover:shadow-xl transition-all hover:scale-[1.02] duration-300 sm:col-span-2 lg:col-span-1">
							<div class="flex items-center gap-3 mb-4">
								<div class="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center text-2xl shadow-lg">
									✨
								</div>
								<h3 class="text-base font-bold text-gray-800">닮은 연예인</h3>
							</div>
							<p class="text-gray-700 font-bold text-sm">{r.celeb}</p>
						</div>
					</div>

					<!-- Share Stats Banner -->
					<div class="bg-gradient-to-r from-indigo-50 via-purple-50 to-pink-50 rounded-2xl p-5 mb-6 border border-purple-100">
						<div class="flex flex-wrap items-center justify-center gap-6 text-sm">
							<div class="flex items-center gap-2 text-gray-700">
								<svg class="w-5 h-5 text-purple-500" fill="currentColor" viewBox="0 0 20 20">
									<path d="M2 6a2 2 0 012-2h6a2 2 0 012 2v8a2 2 0 01-2 2H4a2 2 0 01-2-2V6zM14.553 7.106A1 1 0 0014 8v4a1 1 0 00.553.894l2 1A1 1 0 0018 13V7a1 1 0 00-1.447-.894l-2 1z"></path>
								</svg>
								<span class="font-semibold">결과 공유하기</span>
							</div>
							<div class="flex items-center gap-2 text-gray-600">
								<svg class="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
									<path d="M10 12a2 2 0 100-4 2 2 0 000 4z"></path>
									<path fill-rule="evenodd" d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clip-rule="evenodd"></path>
								</svg>
								<span class="text-xs">2,847명이 이 결과를 받았어요</span>
							</div>
						</div>
					</div>

					<!-- DMBTI Branding in image -->
					<div class="text-center">
						<div class="inline-flex items-center gap-2 px-4 py-2 bg-white/50 rounded-full">
							<div class="w-2 h-2 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 animate-pulse"></div>
							<span class="text-xs font-bold text-gray-500 uppercase tracking-wider">DMBTI</span>
						</div>
					</div>
				</div>
			</div>

			<!-- Action Buttons -->
			<div class="space-y-3 sm:space-y-4 {mounted ? 'animate-fade-in' : 'opacity-0'}" style="animation-delay: 0.3s;">
				<button
					onclick={saveImage}
					class="group w-full bg-gradient-to-r from-amber-400 via-orange-400 to-amber-500 py-5 px-6 text-amber-900 font-bold rounded-2xl hover:shadow-2xl hover:scale-[1.02] transition-all duration-300 flex items-center justify-center gap-3"
				>
					<svg class="w-6 h-6 group-hover:scale-110 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
						<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
					</svg>
					<span>결과 이미지 저장하기</span>
				</button>

				<div class="grid grid-cols-2 gap-3 sm:gap-4">
					<button
						onclick={copyLink}
						class="group bg-white/90 backdrop-blur py-5 px-6 text-purple-600 font-bold rounded-2xl hover:bg-white hover:shadow-xl transition-all duration-300 border-2 border-purple-200 flex items-center justify-center gap-2"
					>
						<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
							<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"></path>
						</svg>
						<span class="hidden sm:inline">링크 복사</span>
						<span class="sm:hidden">링크</span>
					</button>

					<button
						onclick={shareKakao}
						class="group bg-yellow-400 py-5 px-6 text-yellow-900 font-bold rounded-2xl hover:bg-yellow-500 hover:shadow-xl transition-all duration-300 flex items-center justify-center gap-2"
					>
						<svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
							<path d="M12 3c5.799 0 10.5 3.664 10.5 8.185 0 4.52-4.701 8.184-10.5 8.184a13.5 13.5 0 01-1.727-.11l-4.408 2.883c-.501.265-.678.236-.472-.413l.892-3.678c-2.88-1.46-4.785-3.99-4.785-6.866C1.5 6.665 6.201 3 12 3z"></path>
						</svg>
						<span class="hidden sm:inline">카톡 공유</span>
						<span class="sm:hidden">카톡</span>
					</button>
				</div>

				<a
					href="/"
					class="group flex items-center justify-center gap-3 w-full bg-gradient-to-r from-purple-600 via-pink-600 to-rose-600 text-white py-5 px-6 rounded-2xl font-bold hover:shadow-2xl hover:scale-[1.02] transition-all duration-300"
				>
					<svg class="w-5 h-5 group-hover:rotate-180 transition-transform duration-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
						<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"></path>
					</svg>
					<span>다시 테스트하기</span>
				</a>
			</div>

			<!-- Footer -->
			<div class="text-center mt-8 text-sm text-gray-500">
				<p>© 2025 DMBTI - Drinker MBTI</p>
			</div>
		</div>
	</div>
{/if}
