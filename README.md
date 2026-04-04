# 🍷 DMBTI - 와인 MBTI 테스트

> **D**rinker **MBTI** — 당신의 성격을 와인으로 표현한다면?

12개의 질문으로 알아보는 나만의 와인 성격 유형 테스트. 16가지 MBTI 타입을 각각의 와인 캐릭터로 재해석한 재미있는 성격 테스트 앱입니다.

---

## ✨ 주요 기능

- **12개 와인 테마 질문** — 직관적이고 재미있는 한국어 질문
- **16가지 MBTI 유형** — 각 유형별 와인 캐릭터, 추천 와인, 음식 페어링
- **결과 이미지 저장** — 내 결과를 PNG 이미지로 저장
- **링크 공유** — URL 복사로 손쉬운 공유
- **네이티브 공유** — Web Share API 기반, 모바일에서 카카오톡 등 앱으로 바로 공유
- **반응형 디자인** — 모바일/태블릿/데스크톱 완벽 지원

---

## 🛠 기술 스택

| 분류 | 기술 |
|------|------|
| 프레임워크 | [SvelteKit 2](https://kit.svelte.dev/) + [Svelte 5](https://svelte.dev/) |
| 언어 | [TypeScript 5](https://www.typescriptlang.org/) |
| 스타일링 | [Tailwind CSS 4](https://tailwindcss.com/) |
| 이미지 내보내기 | [html2canvas](https://html2canvas.hertzen.com/) |
| 빌드 | [Vite 7](https://vitejs.dev/) |
| 테스트 | [Vitest](https://vitest.dev/) |

---

## 🚀 빠른 시작

### 요구사항

- Node.js 18 이상
- npm 9 이상

### 설치 및 실행

```bash
# 1. 저장소 클론
git clone https://github.com/your-username/wine-mbti.git
cd wine-mbti

# 2. 의존성 설치
npm install

# 3. 개발 서버 실행
npm run dev
```

브라우저에서 `http://localhost:5173` 접속

### 빌드

```bash
# 프로덕션 빌드
npm run build

# 빌드 결과 미리보기
npm run preview
```

### 테스트

```bash
# 단위 테스트 실행
npm run test

# 감시 모드로 테스트
npm run test:watch

# TypeScript 타입 검사
npm run check
```

---

## 📁 프로젝트 구조

```
wine-mbti/
├── src/
│   ├── lib/
│   │   ├── components/          # 재사용 Svelte 컴포넌트
│   │   │   ├── BackgroundBlobs.svelte  # 배경 장식 블롭
│   │   │   ├── ResultInfoCard.svelte   # 결과 정보 카드
│   │   │   └── Toast.svelte            # 토스트 알림
│   │   ├── calc.ts              # MBTI 계산 로직
│   │   ├── calc.test.ts         # calc 단위 테스트
│   │   ├── constants.ts         # 앱 전역 상수
│   │   ├── index.ts             # 라이브러리 내보내기
│   │   ├── questions.ts         # 12개 테스트 질문 데이터
│   │   ├── results.ts           # 16개 MBTI 결과 데이터
│   │   └── results.test.ts      # results 데이터 검증 테스트
│   ├── routes/
│   │   ├── +error.svelte        # 커스텀 에러 페이지
│   │   ├── +layout.svelte       # 전역 레이아웃
│   │   ├── +page.svelte         # 홈페이지 (/)
│   │   ├── test/
│   │   │   └── +page.svelte     # 테스트 페이지 (/test)
│   │   └── result/[type]/
│   │       ├── +page.ts         # URL 파라미터 검증
│   │       └── +page.svelte     # 결과 페이지 (/result/ENFP 등)
│   ├── app.css                  # 전역 스타일 (Tailwind + 커스텀)
│   └── app.html                 # HTML 템플릿
├── static/
│   └── characters/              # 16개 MBTI 캐릭터 이미지 (PNG)
├── docs/
│   ├── ARCHITECTURE.md
│   └── DEVELOPMENT.md
├── CONTRIBUTING.md
└── CHANGELOG.md
```

---

## 🌐 배포

### Vercel (권장)

```bash
npm install -g vercel
vercel
```

### Netlify

```bash
npm run build
# dist/ 폴더를 Netlify에 드래그 앤 드롭
```

### 일반 정적 호스팅

`svelte.config.js`에서 어댑터를 `@sveltejs/adapter-static`으로 변경:

```js
import adapter from '@sveltejs/adapter-static';
export default { kit: { adapter: adapter() } };
```

---

## 🎨 캐릭터 이미지

`static/characters/` 폴더에 각 MBTI 타입명으로 PNG 이미지를 추가하면 결과 페이지에 표시됩니다.

- 예시: `ENFP.png`, `INTJ.png`
- 지원 확장자: `.png`, `.jpg`, `.jpeg`, `.webp`
- 이미지가 없어도 앱이 정상 작동하며 이모지가 대신 표시됩니다

자세한 이미지 가이드: [`static/characters/README.md`](static/characters/README.md)

---

## 📋 환경변수

이 앱은 순수 프론트엔드 앱으로 **환경변수가 필요하지 않습니다.**

---

## 🤝 기여하기

[CONTRIBUTING.md](CONTRIBUTING.md)를 참고해주세요.

---

## 📄 라이선스

MIT License

---

## 📬 문의

문제가 있으신가요? [GitHub Issues](https://github.com/your-username/wine-mbti/issues)에 등록해주세요.

---

<div align="center">
  <p>🍷 Made with love for wine lovers 🍷</p>
  <p>© 2025 DMBTI - Drinker MBTI</p>
</div>
