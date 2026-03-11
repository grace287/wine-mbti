# 기여 가이드

DMBTI 프로젝트에 기여해주셔서 감사합니다! 🍷

---

## 기여 방법

### 1. 이슈 확인 또는 생성

- 기존 [이슈 목록](https://github.com/your-username/wine-mbti/issues)을 확인해 중복을 방지하세요.
- 새 기능이나 버그를 발견했다면 이슈를 먼저 생성해주세요.

### 2. 저장소 포크

```bash
# GitHub에서 포크 후
git clone https://github.com/your-username/wine-mbti.git
cd wine-mbti
git remote add upstream https://github.com/original-owner/wine-mbti.git
```

### 3. 브랜치 생성

```bash
# 최신 main 브랜치에서 시작
git checkout main
git pull upstream main

# 새 브랜치 생성
git checkout -b feat/your-feature-name
# 또는
git checkout -b fix/bug-description
```

### 4. 코드 작성

- [`docs/DEVELOPMENT.md`](docs/DEVELOPMENT.md) 개발 가이드를 참조하세요.
- 변경 사항에 맞는 테스트를 작성해주세요.

### 5. 테스트 및 검사

```bash
npm run check   # TypeScript 타입 검사
npm run test    # 단위 테스트
npm run build   # 빌드 성공 확인
```

### 6. 커밋

```bash
git add .
git commit -m "feat: 새 기능 설명"
```

### 7. Pull Request 제출

```bash
git push origin feat/your-feature-name
```

GitHub에서 PR을 생성해주세요.

---

## 브랜치 네이밍 규칙

| 접두사 | 용도 | 예시 |
|--------|------|------|
| `feat/` | 새 기능 | `feat/kakao-share` |
| `fix/` | 버그 수정 | `fix/image-loading-error` |
| `docs/` | 문서 수정 | `docs/update-readme` |
| `refactor/` | 코드 개선 (기능 변경 없음) | `refactor/extract-component` |
| `test/` | 테스트 추가/수정 | `test/add-calc-tests` |
| `style/` | 스타일/CSS 수정 | `style/fix-mobile-layout` |

---

## 커밋 메시지 규칙

[Conventional Commits](https://www.conventionalcommits.org/) 형식을 따릅니다.

```
<type>(<scope>): <description>

[optional body]
[optional footer]
```

**타입:**
- `feat`: 새 기능
- `fix`: 버그 수정
- `docs`: 문서 변경
- `style`: 포맷, 세미콜론 등 (코드 로직 변경 없음)
- `refactor`: 리팩토링
- `test`: 테스트 추가/수정
- `chore`: 빌드 설정, 의존성 업데이트 등

**예시:**
```
feat(result): 트위터 공유 버튼 추가
fix(calc): 동수 시 타입 선택 로직 수정
docs: CONTRIBUTING.md 초안 작성
refactor: BackgroundBlobs 컴포넌트로 분리
test(calc): 엣지 케이스 테스트 추가
```

---

## PR 가이드라인

### PR 제목
커밋 메시지와 동일한 형식을 사용하세요.

### PR 설명 템플릿

```markdown
## 변경 내용
<!-- 무엇을 변경했는지 간략히 설명 -->

## 변경 이유
<!-- 왜 이 변경이 필요한지 -->

## 테스트
- [ ] `npm run check` 통과
- [ ] `npm run test` 통과
- [ ] 브라우저에서 수동 테스트 완료

## 스크린샷 (UI 변경 시)
```

### PR 리뷰 프로세스
1. 자동 체크 (타입 검사, 테스트) 통과 확인
2. 최소 1명의 리뷰어 승인 필요
3. main 브랜치에는 squash merge 사용

---

## 이슈 보고

버그를 발견하셨나요? 아래 정보와 함께 이슈를 등록해주세요:

- **브라우저 및 버전** (예: Chrome 120)
- **운영체제** (예: macOS 14, Windows 11)
- **재현 단계** (step-by-step)
- **예상 동작** vs **실제 동작**
- **스크린샷** (가능하면)

---

## 행동 강령

- 서로를 존중하고 건설적인 피드백을 제공해주세요.
- 다양한 배경과 경험을 가진 기여자를 환영합니다.
- 모든 기여, 크건 작건, 소중하게 여깁니다. 🙏
