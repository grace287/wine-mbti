# Changelog

모든 주요 변경 사항이 이 파일에 기록됩니다.

형식은 [Keep a Changelog](https://keepachangelog.com/ko/1.0.0/)를 따르며,
이 프로젝트는 [Semantic Versioning](https://semver.org/lang/ko/)을 따릅니다.

---

## [Unreleased]

### Added
- `src/lib/constants.ts` — MBTI 타입 목록, 애니메이션 타이밍, 질문 수 상수 추가
- `src/lib/components/BackgroundBlobs.svelte` — 배경 블롭 재사용 컴포넌트
- `src/lib/components/Toast.svelte` — 토스트 알림 컴포넌트
- `src/lib/components/ResultInfoCard.svelte` — 결과 정보 카드 컴포넌트
- `src/routes/result/[type]/+page.ts` — SvelteKit load 함수로 URL 파라미터 검증
- `src/routes/+error.svelte` — 커스텀 에러 페이지 (404, 500)
- `src/lib/calc.test.ts` — MBTI 계산 로직 단위 테스트 (8개)
- `src/lib/results.test.ts` — 결과 데이터 검증 테스트 (6개)
- Vitest 테스트 프레임워크 설정
- OG/Twitter 카드 메타태그 (결과 공유 SEO 최적화)
- `docs/ARCHITECTURE.md` — 시스템 설계 문서
- `docs/DEVELOPMENT.md` — 개발 가이드
- `CONTRIBUTING.md` — 기여 가이드
- `CHANGELOG.md` — 변경 이력 문서

### Changed
- `src/lib/calc.ts` — 답변 수 유효성 검사 추가
- `src/routes/+page.svelte` — BackgroundBlobs 컴포넌트 사용으로 중복 제거
- `src/routes/test/+page.svelte` — BackgroundBlobs 컴포넌트 사용, ANIMATION 상수 적용
- `src/routes/result/[type]/+page.svelte` — 전체 리팩토링:
  - BackgroundBlobs, Toast, ResultInfoCard 컴포넌트 사용
  - load 함수 데이터(`data.mbtiType`) 사용
  - 인라인 animation-delay 스타일 → Tailwind arbitrary value
  - 클립보드 API 폴백 처리 추가
  - `loadCharacterImage()`: HEAD+GET 이중 요청 → Image 객체 단일 요청으로 최적화
  - `saveImage()`: `toDataURL` → `toBlob` 전환, `useCORS: true` 추가, Blob URL 자동 해제
  - `shareKakao()`: Web Share API로 구현 (모바일 네이티브 공유 시트, 미지원 시 링크 복사 폴백)
- `src/lib/components/ResultInfoCard.svelte` — Tailwind JIT dynamic class 버그 수정 (color map 객체로 완성된 클래스명 사전 정의)
- `README.md` — 프로젝트 전체 README 재작성

### Fixed
- 잘못된 MBTI URL(`/result/INVALID`)에서 빈 페이지 대신 404 에러 페이지 표시
- 배경 블롭 HTML이 3개 페이지에 중복되던 문제 해결
- 결과 카드 구조가 3회 반복되던 코드 중복 해결
- 매직 넘버(300ms, 200ms, 2500ms)를 상수로 추출
- 클립보드 API 미지원 브라우저에서 링크 복사 실패하던 문제
- `ResultInfoCard`에서 동적으로 조합된 Tailwind 클래스가 프로덕션 빌드에서 누락되던 버그
- 이미지 로딩 시 불필요한 HEAD 요청으로 인한 이중 네트워크 요청
- `saveImage()`에서 DataURL 메모리 누수 (Blob URL + `revokeObjectURL`로 대체)

---

## [0.0.1] - 2025-xx-xx

### Added
- 초기 프로젝트 설정 (SvelteKit + TypeScript + Tailwind CSS 4)
- 홈페이지 (`/`)
- MBTI 테스트 페이지 (`/test`) — 12개 질문
- 결과 페이지 (`/result/[type]`) — 16개 MBTI 유형
- 와인 테마 UI (glassmorphism, 와인 라벨 스타일)
- 결과 이미지 저장 (html2canvas)
- 링크 복사 기능
- 카카오톡 공유 UI (기능 구현 예정)
- 16개 MBTI 캐릭터 이미지 추가

[Unreleased]: https://github.com/your-username/wine-mbti/compare/v0.0.1...HEAD
[0.0.1]: https://github.com/your-username/wine-mbti/releases/tag/v0.0.1
