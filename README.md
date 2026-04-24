# Certification Navigator Frontend

자격증 네비 서비스의 1차 MVP 프론트엔드 골격입니다.

## 스택

- Next.js App Router
- TypeScript
- Tailwind CSS
- TanStack Query
- Zustand
- npm

## 시작 방법

```bash
corepack prepare pnpm@8.15.9 --activate
corepack pnpm install
corepack pnpm dev
```

기본 개발 서버 주소는 `http://localhost:3000` 입니다.

## 현재 포함 범위

- 공통 AppShell
- 핵심 라우트 골격
- 홈 / 탐색 / 상세 / 추천 화면의 mock 기반 1차 UI
- 북마크 / 알림 / 마이 / 관리자 화면 골격
- fixtures / types / query key / api client 기본 구조

## 폴더 구조

```text
app/
src/
  components/
  fixtures/
  lib/
  providers/
  stores/
  types/
```

## 다음 단계

1. OpenAPI 기준 실 API 연결
2. 인증과 보호 라우트 연결
3. 북마크 / 알림 mutation 연결
4. 관리자 polling 및 데이터 품질 UI 확장
