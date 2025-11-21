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
	let imageSrc = $state('');

	onMount(() => {
		mounted = true;
		loadCharacterImage();
	});

	async function loadCharacterImage() {
		const extensions = ['png', 'jpg', 'jpeg', 'webp'];
		for (const ext of extensions) {
			const url = `/characters/${r.type}.${ext}`;
			try {
				const response = await fetch(url, { method: 'HEAD' });
				if (response.ok) {
					imageSrc = url;
					return;
				}
			} catch (e) {
				continue;
			}
		}
		imageError = true;
	}

	function handleImageError(event: Event) {
		imageError = true;
	}

	// MBTI 타입별 컬러 테마
	const colorThemes: Record<string, { from: string; via: string; to: string; ring: string }> = {
		ENFP: { from: 'from-pink-400/20', via: 'via-rose-300/10', to: 'to-purple-300/10', ring: 'ring-pink-500/20' },
		INFP: { from: 'from-purple-400/20', via: 'via-indigo-300/10', to: 'to-blue-300/10', ring: 'ring-purple-500/20' },
		ENFJ: { from: 'from-emerald-400/20', via: 'via-green-300/10', to: 'to-teal-300/10', ring: 'ring-emerald-500/20' },
		INFJ: { from: 'from-violet-400/20', via: 'via-purple-300/10', to: 'to-fuchsia-300/10', ring: 'ring-violet-500/20' },
		ENTP: { from: 'from-orange-400/20', via: 'via-amber-300/10', to: 'to-yellow-300/10', ring: 'ring-orange-500/20' },
		INTP: { from: 'from-cyan-400/20', via: 'via-blue-300/10', to: 'to-indigo-300/10', ring: 'ring-cyan-500/20' },
		ENTJ: { from: 'from-red-400/20', via: 'via-rose-300/10', to: 'to-pink-300/10', ring: 'ring-red-500/20' },
		INTJ: { from: 'from-slate-400/20', via: 'via-gray-300/10', to: 'to-zinc-300/10', ring: 'ring-slate-500/20' },
		ESFP: { from: 'from-fuchsia-400/20', via: 'via-pink-300/10', to: 'to-rose-300/10', ring: 'ring-fuchsia-500/20' },
		ISFP: { from: 'from-teal-400/20', via: 'via-cyan-300/10', to: 'to-sky-300/10', ring: 'ring-teal-500/20' },
		ESFJ: { from: 'from-lime-400/20', via: 'via-green-300/10', to: 'to-emerald-300/10', ring: 'ring-lime-500/20' },
		ISFJ: { from: 'from-amber-400/20', via: 'via-yellow-300/10', to: 'to-orange-300/10', ring: 'ring-amber-500/20' },
		ESTP: { from: 'from-sky-400/20', via: 'via-blue-300/10', to: 'to-cyan-300/10', ring: 'ring-sky-500/20' },
		ISTP: { from: 'from-stone-400/20', via: 'via-neutral-300/10', to: 'to-gray-300/10', ring: 'ring-stone-500/20' },
		ESTJ: { from: 'from-rose-400/20', via: 'via-red-300/10', to: 'to-pink-300/10', ring: 'ring-rose-500/20' },
		ISTJ: { from: 'from-indigo-400/20', via: 'via-blue-300/10', to: 'to-violet-300/10', ring: 'ring-indigo-500/20' }
	};

	const theme = $derived(colorThemes[mbtiType] || colorThemes.ENFP);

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
		navigator.clipboard.writeText(url);
		showToastMessage('✅ 링크가 복사되었습니다!');
	}

	function showToastMessage(message: string) {
		toastMessage = message;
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
		<div class="absolute inset-0 overflow-hidden pointer-events-none">
			<div class="absolute top-20 left-10 w-72 h-72 bg-purple-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-float"></div>
			<div class="absolute top-40 right-10 w-72 h-72 bg-rose-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-float" style="animation-delay: 1s;"></div>
			<div class="absolute -bottom-8 left-1/2 w-72 h-72 bg-amber-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-float" style="animation-delay: 2s;"></div>
		</div>

		<div class="max-w-4xl mx-auto relative z-10">
			<div class="wine-label-outer rounded-[3rem] p-4 sm:p-6 mb-6 {mounted ? 'animate-slide-up' : 'opacity-0'}">
				<div id="resultCard" class="wine-label rounded-[2.5rem] p-6 sm:p-10 relative overflow-hidden">
					<div class="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-amber-400/30 to-transparent"></div>
					<div class="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-amber-400/30 to-transparent"></div>
					<div class="absolute top-6 left-6 text-amber-600/20 text-2xl">🍇</div>
					<div class="absolute top-6 right-6 text-amber-600/20 text-2xl">🍇</div>
					<div class="absolute bottom-6 left-6 text-amber-600/20 text-2xl">🍇</div>
					<div class="absolute bottom-6 right-6 text-amber-600/20 text-2xl">🍇</div>

					<div class="relative z-10 mb-8">
						<div class="flex flex-col items-center gap-6">
							<div class="relative">
								<div class="wine-label px-8 py-3 rounded-full border-2 border-amber-500/20 shadow-lg wine-shimmer">
									<div class="flex items-center gap-3">
										<svg class="w-5 h-5 text-amber-600" fill="currentColor" viewBox="0 0 20 20">
											<path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path>
										</svg>
										<span class="text-sm font-bold text-gradient-gold uppercase tracking-widest">Your Wine Type</span>
										<svg class="w-5 h-5 text-amber-600" fill="currentColor" viewBox="0 0 20 20">
											<path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path>
										</svg>
									</div>
								</div>
							</div>

							<div class="relative group">
								<div class="absolute -inset-4 sm:-inset-8 bg-gradient-to-b {theme.from} {theme.via} {theme.to} rounded-full blur-2xl sm:blur-3xl group-hover:opacity-100 opacity-70 transition-all duration-500"></div>
								<div class="relative w-48 h-48 sm:w-56 sm:h-56 md:w-64 md:h-64 rounded-full overflow-hidden wine-label shadow-2xl ring-2 sm:ring-4 {theme.ring} transition-all">
									{#if !imageError && imageSrc}
										<img 
											src={imageSrc}
											alt={r.name}
											class="w-full h-full object-cover"
											onerror={handleImageError}
										/>
									{:else}
										<div class="w-full h-full flex items-center justify-center bg-gradient-to-br {theme.from} {theme.via}">
											<span class="text-6xl sm:text-7xl md:text-8xl animate-float">{r.emoji}</span>
										</div>
									{/if}
								</div>
							</div>

							<div class="wine-label px-6 sm:px-8 py-2 sm:py-3 rounded-xl sm:rounded-2xl border-2 border-amber-600/30 shadow-lg">
								<span class="text-3xl sm:text-4xl md:text-5xl font-black text-wine tracking-wider wine-font">{r.type}</span>
							</div>

							<div class="text-center px-4">
								<h1 class="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black mb-3 sm:mb-4 text-wine leading-tight wine-font">
									{r.name}
								</h1>
								<p class="text-base sm:text-lg md:text-xl text-amber-900/90 font-semibold italic wine-serif">{r.desc}</p>
							</div>
						</div>
					</div>

					<div class="wine-divider my-8"></div>

					<div class="wine-label rounded-3xl p-6 sm:p-8 mb-6 border-2 border-amber-500/20 shadow-lg relative">
						<div class="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2">
							<div class="wine-label px-6 py-2 rounded-full border-2 border-amber-500/30">
								<span class="text-sm font-bold text-gradient-gold uppercase tracking-wider wine-serif">Tasting Note</span>
							</div>
						</div>
						<div class="flex items-start gap-3 mb-4 mt-4">
							<div class="text-3xl">🍷</div>
							<h3 class="text-xl sm:text-2xl font-bold text-amber-900 wine-font">성격 분석</h3>
						</div>
						<p class="leading-relaxed text-amber-950/90 text-base sm:text-lg font-medium wine-serif">{r.detail}</p>
					</div>

					<div class="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
						<div class="wine-label rounded-3xl p-6 border-2 border-rose-600/20 shadow-lg hover:shadow-xl transition-all hover:scale-[1.02] duration-300 relative group">
							<div class="absolute -top-3 left-1/2 -translate-x-1/2 wine-label px-4 py-1 rounded-full border-2 border-rose-600/30">
								<span class="text-xs font-bold text-rose-800 uppercase">Varietal</span>
							</div>
							<div class="flex justify-center mb-4 mt-2">
								<div class="w-14 h-14 rounded-full wine-label flex items-center justify-center text-3xl border-2 border-rose-600/20 shadow-inner">
									🍷
								</div>
							</div>
							<h3 class="text-center text-sm font-bold text-rose-900 mb-3 uppercase tracking-wide wine-serif">대표 와인</h3>
							<div class="space-y-2">
								{#each r.wines as w}
									<div class="text-center">
										<span class="text-rose-950/80 font-semibold text-sm wine-serif">{w}</span>
									</div>
								{/each}
							</div>
						</div>

						<div class="wine-label rounded-3xl p-6 border-2 border-purple-600/20 shadow-lg hover:shadow-xl transition-all hover:scale-[1.02] duration-300 relative">
							<div class="absolute -top-3 left-1/2 -translate-x-1/2 wine-label px-4 py-1 rounded-full border-2 border-purple-600/30">
								<span class="text-xs font-bold text-purple-800 uppercase">Pairing</span>
							</div>
							<div class="flex justify-center mb-4 mt-2">
								<div class="w-14 h-14 rounded-full wine-label flex items-center justify-center text-3xl border-2 border-purple-600/20 shadow-inner">
									🍽️
								</div>
							</div>
							<h3 class="text-center text-sm font-bold text-purple-900 mb-3 uppercase tracking-wide wine-serif">음식 페어링</h3>
							<p class="text-purple-950/80 font-semibold text-sm text-center leading-relaxed wine-serif">{r.pairing}</p>
						</div>

						<div class="wine-label rounded-3xl p-6 border-2 border-amber-600/20 shadow-lg hover:shadow-xl transition-all hover:scale-[1.02] duration-300 relative sm:col-span-3 md:col-span-1">
							<div class="absolute -top-3 left-1/2 -translate-x-1/2 wine-label px-4 py-1 rounded-full border-2 border-amber-600/30">
								<span class="text-xs font-bold text-amber-800 uppercase">Celebrity</span>
							</div>
							<div class="flex justify-center mb-4 mt-2">
								<div class="w-14 h-14 rounded-full wine-label flex items-center justify-center text-3xl border-2 border-amber-600/20 shadow-inner">
									⭐
								</div>
							</div>
							<h3 class="text-center text-sm font-bold text-amber-900 mb-3 uppercase tracking-wide wine-serif">닮은 연예인</h3>
							<p class="text-amber-950/90 font-bold text-sm text-center wine-serif">{r.celeb}</p>
						</div>
					</div>

					<div class="wine-divider my-6"></div>

					<div class="text-center mb-4">
						<div class="inline-flex items-center gap-3 px-6 py-2 wine-label rounded-full border border-amber-500/20">
							<span class="text-xl">🍇</span>
							<span class="text-sm font-bold text-gradient-gold uppercase tracking-widest wine-font">DMBTI</span>
							<span class="text-xl">🍇</span>
						</div>
					</div>
				</div>
			</div>

			<div class="space-y-3 sm:space-y-4 {mounted ? 'animate-fade-in' : 'opacity-0'}" style="animation-delay: 0.3s;">
				<button
					onclick={saveImage}
					class="group w-full bg-gradient-to-r from-[#FFD57E] via-[#FDB931] to-[#FF8C00] py-5 sm:py-6 px-6 rounded-2xl font-bold shadow-xl hover:shadow-2xl hover:scale-[1.02] transition-all duration-300 flex items-center justify-center gap-3 relative overflow-hidden wine-shimmer"
					style="color: #5D3700;"
				>
					<div class="flex items-center gap-3 relative z-10">
						<svg class="w-6 h-6 group-hover:scale-110 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
							<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
						</svg>
						<span class="text-base sm:text-lg">🍷 결과 이미지 저장하기 ⭐</span>
					</div>
				</button>

				<div class="grid grid-cols-2 gap-3 sm:gap-4">
					<button
						onclick={copyLink}
						class="group py-5 px-4 rounded-2xl font-bold transition-all duration-300 flex items-center justify-center gap-2 relative overflow-hidden"
						style="background: rgba(255, 255, 255, 0.6); backdrop-filter: blur(20px); border: 2px solid rgba(255, 255, 255, 0.4); box-shadow: 0 4px 16px rgba(139, 92, 246, 0.1);"
					>
						<svg class="w-5 h-5 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
							<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"></path>
						</svg>
						<span class="text-purple-600 font-bold text-sm sm:text-base hidden sm:inline">링크 복사</span>
						<span class="text-purple-600 font-bold text-sm sm:inline sm:hidden">링크</span>
					</button>

					<button
						onclick={shareKakao}
						class="group py-5 px-4 rounded-2xl font-bold transition-all duration-300 flex items-center justify-center gap-2"
						style="background: #FEE500; box-shadow: 0 4px 12px rgba(254, 229, 0, 0.3);"
					>
						<svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
							<path d="M12 3c5.799 0 10.5 3.664 10.5 8.185 0 4.52-4.701 8.184-10.5 8.184a13.5 13.5 0 01-1.727-.11l-4.408 2.883c-.501.265-.678.236-.472-.413l.892-3.678c-2.88-1.46-4.785-3.99-4.785-6.866C1.5 6.665 6.201 3 12 3z"></path>
						</svg>
						<span class="text-[#3C1E1E] font-bold text-sm sm:text-base hidden sm:inline">카톡 공유</span>
						<span class="text-[#3C1E1E] font-bold text-sm sm:inline sm:hidden">카톡</span>
					</button>
				</div>

				<a
					href="/"
					class="group flex items-center justify-center gap-3 w-full bg-gradient-to-r from-fuchsia-600 via-purple-600 to-purple-700 text-white py-5 sm:py-6 px-6 rounded-2xl font-bold shadow-xl hover:shadow-2xl hover:from-fuchsia-500 hover:via-purple-500 hover:to-purple-600 hover:scale-[1.02] transition-all duration-300"
				>
					<svg class="w-5 h-5 group-hover:rotate-180 transition-transform duration-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
						<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"></path>
					</svg>
					<span class="text-base sm:text-lg">다시 테스트하기</span>
				</a>
			</div>

			<div class="text-center mt-8 text-sm text-gray-500">
				<p>© 2025 DMBTI - Drinker MBTI</p>
			</div>
		</div>
	</div>
{/if}
