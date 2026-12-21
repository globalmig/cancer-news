# started

새 프로젝트를 시작할 때마다 반복하는 Next.js 를 초기 세팅 해두었습니다. 바로 작업을 시작할 수 있도록 공통 UI 컴포넌트와 디자인 토큰, 기본 폴더 구조를 갖춰뒀습니다.

## 기술 스택

- Next.js (App Router) · TypeScript
- Tailwind CSS v4
- @base-ui/react (헤드리스 UI 프리미티브) + class-variance-authority


## 폴더 구조

```text
app/                 라우트, 전역 스타일(globals.css)
components/
  common/             프로젝트 어디서나 쓰는 공통 UI 컴포넌트 (아래 참고)
  layout/             Header/Footer/Sidebar 등 레이아웃 컴포넌트
apis/                 백엔드 요청 모듈 (apis/_README.md 참고)
hooks/                공통 커스텀 훅 (예: usePagination)
lib/                  utils.ts 등 범용 유틸 (cn 헬퍼 등)
constants/, types/    공통 상수·타입 (현재 비어 있음, 필요할 때 추가)
sql/                  DB 스키마
docs/                 작업 규칙·API·디자인 시스템 메모
```

## 공통 컴포넌트 (`components/common`)

Badge, Button, CheckBox, Dialog, Dropdown, FileUpload, Input, Pagination, RadioGroup, Textarea, Toggle, Skeleton 12종을 제공합니다. 색상·글자 크기를 컴포넌트 안에 하드코딩하지 않고 전부 `app/globals.css`의 CSS 변수를 참조하도록 만들어서, **컴포넌트 코드를 건드리지 않고** 새 프로젝트 디자인에 맞게 바꿀 수 있습니다.

- 각 컴포넌트의 props·사용 예시는 **[components/common/_README.md](components/common/_README.md)** 참고
- 새 프로젝트 브랜드 컬러·폰트·타이포 크기로 바꾸는 방법은 같은 문서의 "새 프로젝트 시작 체크리스트" 섹션 참고 (요약: `app/globals.css`의 `--color-primary`, `--color-gray-*`, `--color-system-*`, `--text-h1~h6` 값만 교체하면 끝)

## 그 외 참고 문서

- [apis/_README.md](apis/_README.md) — API 모듈 구조와 인증 흐름
- `docs/API.md`, `docs/DESIGN_SYSTEM.md` — 아직 비어 있음, 필요할 때 채워서 사용

## 코드 스타일

- Prettier(`.prettierrc`) + ESLint(`eslint-config-next`) 적용
- PR 작성 시 `.github/PR_TEMPLATE.md` 사용
