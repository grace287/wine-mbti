# 아키텍처 문서

## 개요

DMBTI는 순수 프론트엔드 SvelteKit 앱입니다. 백엔드 서버, 데이터베이스, 외부 API가 없으며 모든 데이터는 TypeScript 모듈에 정적으로 정의되어 있습니다.

---

## 라우팅 구조

```
/                    → src/routes/+page.svelte          홈페이지
/test                → src/routes/test/+page.svelte     MBTI 테스트
/result/[type]       → src/routes/result/[type]/        결과 페이지
                         ├── +page.ts   (URL 검증)
                         └── +page.svelte
```

### 사용자 플로우

```
홈 (/) ──[테스트 시작]──▶ 테스트 (/test) ──[12개 질문 완료]──▶ 결과 (/result/ENFP)
  ▲                                                                     │
  └─────────────────────────[다시 테스트하기]────────────────────────────┘
```

---

## 컴포넌트 트리

```
+layout.svelte
├── +page.svelte (홈)
│   └── BackgroundBlobs
├── test/+page.svelte
│   └── BackgroundBlobs
└── result/[type]/+page.svelte
    ├── BackgroundBlobs
    ├── Toast
    └── ResultInfoCard (×3)
        ├── 대표 와인 카드
        ├── 음식 페어링 카드
        └── 닮은 연예인 카드
```

---

## 데이터 흐름

```
questions.ts ──▶ test/+page.svelte
                        │ (사용자 답변 수집: 12개)
                        │
                  calculateMBTI()  ← calc.ts
                        │ (MBTI 타입 문자열: e.g., "ENFP")
                        │
               goto('/result/ENFP')
                        │
              result/[type]/+page.ts  ← constants.ts
                        │ (URL 검증: MBTI_TYPES에 포함되는지)
                        │
              result/[type]/+page.svelte
                        │
                   results.ts  (결과 데이터 조회)
```

---

## 핵심 모듈

### `src/lib/constants.ts`
앱 전역에서 사용하는 상수를 정의합니다.

```typescript
MBTI_TYPES    // 16개 MBTI 타입 코드 배열 (readonly)
MBTICode      // MBTI 타입 유니온 타입
ANIMATION     // 애니메이션 타이밍 상수 (ms)
QUESTION_COUNT // 질문 수 (12)
```

### `src/lib/calc.ts`
MBTI 점수 계산 로직입니다.

**알고리즘:**
1. 12개 답변 배열을 받아 `E/I`, `S/N`, `T/F`, `J/P` 각 차원의 개수를 집계
2. 각 차원에서 더 많이 선택된 쪽을 결과로 선택 (동수 시 E, S, T, J 우선)
3. 4자리 MBTI 타입 문자열 반환

```typescript
calculateMBTI(['E','E','E','I','S','N','N','N','T','F','J','P'])
// → 'INTJ' (I:1<E:3이므로 E, 하지만 N:3>S:1이므로 N, F:1<T:1 동수→T, P:1=J:1 동수→J)
// 실제: E:3, I:1 → E, S:1, N:3 → N, T:1, F:1 → T(동수), J:1, P:1 → J(동수) → ENTJ
```

### `src/lib/questions.ts`
12개 테스트 질문 데이터입니다.

**구조:**
```typescript
interface Question {
  id: number;
  question: string;
  answers: {
    text: string;
    type: 'E' | 'I' | 'S' | 'N' | 'T' | 'F' | 'J' | 'P';
  }[];
}
```

**분배:** 각 MBTI 차원(E/I, S/N, T/F, J/P)에 3개 질문씩 배정

### `src/lib/results.ts`
16개 MBTI 결과 프로파일입니다.

```typescript
interface WineResult {
  type: string;      // MBTI 코드 (e.g., "ENFP")
  name: string;      // 와인 캐릭터 이름 (e.g., "샴페인 파티스타")
  emoji: string;     // 대표 이모지
  desc: string;      // 한 줄 설명
  detail: string;    // 성격 상세 분석
  wines: string[];   // 추천 와인 목록 (3개)
  pairing: string;   // 음식 페어링
  celeb: string;     // 닮은 유명인
}
```

---

## 공유 컴포넌트

### `BackgroundBlobs`
배경 장식용 블러 원형 요소. 모든 페이지에서 동일하게 사용.

```svelte
<BackgroundBlobs />
```

### `Toast`
사용자 피드백을 위한 토스트 알림 컴포넌트.

```svelte
<Toast message={toastMessage} visible={showToast} />
```

### `ResultInfoCard`
결과 페이지에서 와인/페어링/연예인 정보를 표시하는 카드 컴포넌트.

```svelte
<ResultInfoCard
  label="Varietal"
  title="대표 와인"
  emoji="🍷"
  colorClass="rose"
  content={r.wines}
/>
```

**Props:**
| 이름 | 타입 | 필수 | 설명 |
|------|------|------|------|
| `label` | `string` | ✅ | 카드 상단 레이블 (영문, 대문자로 표시됨) |
| `title` | `string` | ✅ | 카드 제목 (한글) |
| `emoji` | `string` | ✅ | 카드 아이콘 이모지 |
| `colorClass` | `string` | ✅ | Tailwind 색상 이름 (e.g., `rose`, `purple`, `amber`) |
| `content` | `string \| string[]` | ✅ | 표시할 내용 (배열이면 목록, 문자열이면 단락) |
| `fullWidth` | `boolean` | ❌ | `sm:col-span-3 md:col-span-1` 적용 여부 (기본: `false`) |

---

## 상태 관리

Svelte 5의 Runes 시스템을 사용합니다. 별도의 상태 관리 라이브러리가 없습니다.

### `test/+page.svelte` 상태

```typescript
let currentQuestion = $state(0);          // 현재 질문 인덱스
let answers = $state([]);                  // 수집된 답변 배열
let progress = $derived(...);              // 진행률 (%)
let isTransitioning = $state(false);       // 질문 전환 중 여부
let mounted = $state(false);               // SSR/hydration 완료 여부
```

### `result/[type]/+page.svelte` 상태

```typescript
const mbtiType = data.mbtiType;            // load 함수에서 주입된 타입
const r = $derived(results[mbtiType]);     // 결과 데이터
const theme = $derived(colorThemes[...]);  // 타입별 색상 테마
let showToast = $state(false);             // 토스트 표시 여부
let toastMessage = $state('');             // 토스트 메시지
let imageError = $state(false);            // 이미지 로드 실패 여부
let imageSrc = $state('');                 // 로드된 이미지 URL
```

---

## 에러 처리

### URL 파라미터 검증
`result/[type]/+page.ts`에서 SvelteKit load 함수로 처리:
- 잘못된 MBTI 타입 → `error(404)` → `+error.svelte` 렌더링

### 이미지 로드 실패
`loadCharacterImage()` 함수에서 4가지 확장자를 순서대로 시도:
- 모든 확장자 실패 → `imageError = true` → 이모지 폴백

### 이미지 내보내기 실패
`saveImage()` 함수에서 try-catch:
- html2canvas 오류 → 토스트로 사용자에게 알림

### 클립보드 복사 실패
`copyLink()` 함수에서 `navigator.clipboard` 미지원 시:
- 레거시 `execCommand('copy')` 폴백 처리

---

## 빌드 및 배포

**개발:** Vite 개발 서버 (`npm run dev`)

**프로덕션 빌드:** `npm run build` → SvelteKit이 어댑터에 따라 출력

**기본 어댑터:** `@sveltejs/adapter-auto` (Vercel, Netlify 등 플랫폼 자동 감지)

**정적 사이트로 배포 시:** `adapter-static`으로 교체하면 순수 정적 파일로 빌드 가능 (이 앱은 서버 기능이 없으므로 완전 호환)
