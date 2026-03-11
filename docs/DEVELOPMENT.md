# 개발 가이드

## 개발 환경 설정

### 요구사항

- Node.js 18 이상 ([다운로드](https://nodejs.org/))
- npm 9 이상 (Node.js에 포함)
- Git

### 초기 설정

```bash
git clone https://github.com/your-username/wine-mbti.git
cd wine-mbti
npm install
npm run dev
```

`http://localhost:5173` 에서 확인

---

## 스크립트 정리

| 명령어 | 설명 |
|--------|------|
| `npm run dev` | 개발 서버 실행 (HMR 지원) |
| `npm run build` | 프로덕션 빌드 |
| `npm run preview` | 빌드 결과 미리보기 |
| `npm run check` | TypeScript 타입 검사 |
| `npm run check:watch` | 타입 검사 감시 모드 |
| `npm run test` | 단위 테스트 실행 |
| `npm run test:watch` | 테스트 감시 모드 |

---

## 새 MBTI 프로파일 추가 방법

새로운 타입을 추가하거나 기존 데이터를 수정하려면 `src/lib/results.ts`를 편집합니다.

```typescript
// src/lib/results.ts
export const results: Record<string, WineResult> = {
  // 기존 타입들...

  // 새 타입 추가 예시:
  NEWTYPE: {
    type: 'NEWTYPE',
    name: '타입 이름',
    emoji: '🍾',
    desc: '한 줄 설명 (결과 카드 부제목)',
    detail: '성격 상세 분석 문장 (2-3문장)',
    wines: ['와인1', '와인2', '와인3'],
    pairing: '음식1, 음식2, 음식3',
    celeb: '유명인1, 유명인2'
  }
};
```

**참고:** 현재 앱은 16개의 표준 MBTI 타입만 처리합니다. `constants.ts`의 `MBTI_TYPES` 배열에 없는 타입은 결과 페이지에서 404 오류를 발생시킵니다.

---

## 캐릭터 이미지 추가

`static/characters/` 폴더에 MBTI 타입 코드명으로 이미지를 저장합니다.

```
static/characters/
├── ENFP.png     ← 대문자 타입 코드
├── INFP.png
├── ENFJ.png
...
```

**지원 확장자:** `.png`, `.jpg`, `.jpeg`, `.webp` (앱이 자동으로 순서대로 시도)

**권장 이미지 규격:**
- 해상도: 512×512 이상
- 비율: 1:1 (정사각형)
- 투명 배경 권장 (PNG)

이미지 프롬프트 가이드는 [`static/characters/README.md`](../static/characters/README.md) 참조.

---

## 스타일 가이드

### Tailwind CSS 사용법

이 프로젝트는 Tailwind CSS 4를 사용합니다. 인라인 스타일 대신 Tailwind 클래스를 사용하세요.

**Animation delay:**
```svelte
<!-- ❌ 하지 마세요 -->
<div style="animation-delay: 1s;"></div>

<!-- ✅ 이렇게 하세요 -->
<div class="[animation-delay:1s]"></div>
```

**Dynamic width (progress bar 등):**
```svelte
<!-- ✅ 동적 값은 인라인 스타일 허용 -->
<div style="width: {progress}%"></div>
```

### 커스텀 CSS 클래스 (`app.css`)

| 클래스 | 용도 |
|--------|------|
| `.glass` | 유리 효과 (배경 70% 불투명) |
| `.glass-dark` | 진한 유리 효과 (95% 불투명) |
| `.wine-label` | 와인 라벨 스타일 (크림색 배경 + 금색 테두리) |
| `.wine-label-outer` | 와인 라벨 외부 컨테이너 |
| `.text-gradient` | 퍼플-핑크-로즈 그라데이션 텍스트 |
| `.text-gradient-gold` | 황금색 그라데이션 텍스트 |
| `.text-wine` | 와인색 그라데이션 텍스트 |
| `.wine-font` | Playfair Display 세리프 폰트 |
| `.wine-serif` | Noto Serif KR 세리프 폰트 |
| `.wine-divider` | 미묘한 구분선 |
| `.animate-float` | 위아래 둥실 애니메이션 (3s) |
| `.animate-fade-in` | 페이드인 애니메이션 |
| `.animate-slide-up` | 슬라이드업 애니메이션 |
| `.wine-shimmer` | shimmer 효과 (버튼용) |

---

## TypeScript & Svelte 5 규약

### Svelte 5 Runes 사용

```typescript
// ✅ 상태 변수
let count = $state(0);

// ✅ 파생 값 (계산 프로퍼티)
let double = $derived(count * 2);

// ✅ 부모로부터 받는 props
let { title, content }: { title: string; content: string } = $props();

// ✅ 사이드 이펙트
$effect(() => {
  console.log('count changed:', count);
});
```

### TypeScript 타입

새 컴포넌트에는 명시적 타입을 사용하세요:

```typescript
// ✅ props 타입 명시
let { items, onSelect }: {
  items: string[];
  onSelect: (item: string) => void;
} = $props();
```

---

## 테스트 작성 가이드

### 단위 테스트 (Vitest)

테스트 파일은 소스 파일 옆에 `.test.ts` 확장자로 작성합니다:

```
src/lib/calc.ts
src/lib/calc.test.ts   ← 테스트 파일
```

**기본 패턴:**
```typescript
import { describe, it, expect } from 'vitest';
import { yourFunction } from './your-module';

describe('yourFunction', () => {
  it('expected behavior description', () => {
    expect(yourFunction(input)).toBe(expectedOutput);
  });
});
```

**테스트 실행:**
```bash
npm run test          # 한 번 실행
npm run test:watch    # 파일 변경 감지 모드
```

---

## 코드 변경 시 체크리스트

- [ ] `npm run check` 통과 (TypeScript 오류 없음)
- [ ] `npm run test` 통과 (모든 테스트 통과)
- [ ] `npm run build` 성공
- [ ] 브라우저에서 수동 테스트 (`/`, `/test`, `/result/ENFP`)
- [ ] 잘못된 URL 테스트 (`/result/INVALID` → 404 에러 페이지)

---

## 자주 묻는 질문

**Q: 새 질문을 추가하려면?**
A: `src/lib/questions.ts`에 질문을 추가하고 `constants.ts`의 `QUESTION_COUNT`를 업데이트하세요. 계산 로직은 자동으로 반영됩니다.

**Q: 애니메이션을 수정하려면?**
A: `src/app.css`의 `@keyframes` 섹션을 수정하세요. 커스텀 애니메이션 클래스도 이 파일에 있습니다.

**Q: 색상 테마를 변경하려면?**
A: `result/[type]/+page.svelte`의 `colorThemes` 객체를 수정하세요. 각 MBTI 타입별 Tailwind 색상 클래스를 지정할 수 있습니다.

**Q: 이미지 저장이 안 되는 경우?**
A: `html2canvas`는 Cross-Origin 이미지를 처리하지 못합니다. 캐릭터 이미지는 반드시 `static/characters/` 폴더에 로컬로 저장해야 합니다.
