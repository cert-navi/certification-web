# Frontend Staging Deploy Guide

Next.js 프론트엔드를 Vercel에 staging 배포하기 위한 체크리스트입니다.

## Vercel 프로젝트 설정

- Framework Preset: Next.js
- Branch: `main`
- Package manager: pnpm
- Install command:

```bash
corepack prepare pnpm@8.15.9 --activate && corepack pnpm install --frozen-lockfile
```

- Build command:

```bash
corepack pnpm build
```

- Output directory: Vercel 기본값 사용

## Staging 환경변수

| Key | Example | Required | Note |
| --- | --- | --- | --- |
| `NEXT_PUBLIC_API_BASE_URL` | `https://certification-backend-staging.onrender.com/api/v1` | Yes | `/api/v1` prefix까지 포함 |

`NEXT_PUBLIC_API_BASE_URL`은 브라우저 번들에 포함되는 public 값입니다. secret을 넣지 않습니다.

## 배포 전 확인

```bash
corepack prepare pnpm@8.15.9 --activate
corepack pnpm install
corepack pnpm typecheck
corepack pnpm build
```

`typecheck`와 `build`는 동시에 실행하지 말고 순서대로 실행합니다.

## 배포 후 라우트 QA

- `/`
- `/search`
- `/certifications/electrical-engineer`
- `/recommendation`
- `/saved/bookmarks`
- `/saved/alerts`
- `/my`
- `/login`
- `/register`
- `/admin/ingestion`

## 배포 후 기능 QA

1. 비로그인 상태에서 `/search`, `/certifications/electrical-engineer` 접근
2. 비로그인 상태에서 상세 북마크/알림 클릭 시 로그인 안내 확인
3. `/register`에서 회원가입
4. `/login`에서 로그인
5. 상세 페이지에서 북마크 저장/해제
6. 상세 페이지에서 접수 시작 알림 설정
7. 같은 알림 중복 설정 시 중복 안내 확인
8. `/recommendation`에서 로드맵 저장
9. `/my`에서 최근 로드맵 확인
10. `/saved/bookmarks`, `/saved/alerts` 확인
11. 로그아웃 후 보호 화면에서 로그인 안내 확인

## CORS 연결 확인

Vercel staging 도메인을 BE의 `CORS_ORIGINS`에 등록해야 합니다.

```env
CORS_ORIGINS=https://certification-web-staging.vercel.app
```

preview deployment까지 허용해야 한다면 Render 환경변수에 콤마로 origin을 추가하거나, 배포 정책에 맞춰 preview 도메인 허용 방식을 별도로 결정합니다.

## 자주 발생하는 문제

- `_next/static` 404: Vercel 재배포 또는 로컬 dev 서버 캐시 문제입니다. 로컬에서는 `.next` 삭제 후 `corepack pnpm dev`를 재실행합니다.
- API 401: 로그인 토큰이 없거나 만료된 상태입니다. 다시 로그인합니다.
- API CORS 에러: FE 배포 도메인이 BE `CORS_ORIGINS`에 포함되어 있는지 확인합니다.
- API 404: `NEXT_PUBLIC_API_BASE_URL`에 `/api/v1` prefix가 포함되어 있는지 확인합니다.
