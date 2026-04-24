# Certification Navigator Frontend

자격증 네비 서비스의 MVP 프론트엔드입니다. 검색/상세, 북마크, 알림, 프로필, 추천 로드맵 저장은 백엔드 API와 연결되어 있고, 홈/관리자/추천 결과 일부는 시연용 preview 데이터를 사용합니다.

## 스택

- Next.js App Router
- TypeScript
- Tailwind CSS
- TanStack Query
- Zustand
- pnpm 8.15.9

## 환경 변수

`.env.example`을 참고해 `.env.local`을 만듭니다.

```powershell
Copy-Item .env.example .env.local
```

기본값:

```env
NEXT_PUBLIC_API_BASE_URL=http://localhost:4000/api/v1
```

## 로컬 실행

백엔드가 먼저 `http://localhost:4000`에서 실행 중이어야 합니다.

```powershell
corepack prepare pnpm@8.15.9 --activate
corepack pnpm install
corepack pnpm dev
```

브라우저에서 `http://localhost:3000`을 엽니다.

포트 3000이 이미 사용 중이면 기존 FE dev 서버를 종료하거나 다른 터미널에서 실행 중인 프로세스를 확인합니다.

```powershell
netstat -ano | Select-String ':3000'
```

## 검증 명령

```powershell
corepack pnpm typecheck
corepack pnpm build
```

브랜치 전환이나 merge 후 `_next/static` 파일 404가 보이면 FE dev 서버를 재시작합니다. 계속 남아 있으면 `.next`를 삭제한 뒤 다시 실행합니다.

```powershell
Remove-Item -Recurse -Force .next
corepack pnpm dev
```

큰 라우트 변경, App Router 파일 이동, `next build` 실행 후 기존 `next dev` 서버를 계속 켜두면 dev 서버 메모리의 route/chunk manifest와 디스크의 `.next` 산출물이 어긋날 수 있습니다. 이 경우 `/saved/bookmarks` 같은 실제 라우트와 `/_next/static/chunks/...` 파일이 동시에 404로 보일 수 있으므로, FE dev 서버를 종료한 뒤 아래 순서로 재검증합니다.

```powershell
Remove-Item -Recurse -Force .next
corepack pnpm typecheck
corepack pnpm build
corepack pnpm dev
```

`typecheck`와 `build`는 동시에 실행하지 말고 순서대로 실행합니다. 두 명령이 모두 `.next/types`를 참조하거나 갱신할 수 있어 병렬 실행 시 일시적인 파일 없음 오류가 날 수 있습니다.

라우트 파일이 존재하고 build가 통과하는데 dev에서만 404가 반복되면 코드 라우팅 문제보다 HMR/dev cache 문제일 가능성이 큽니다.

`pnpm`이 인식되지 않거나 install이 불안정하면 npm을 섞지 말고 Corepack으로 pnpm 버전을 고정합니다.

```powershell
corepack prepare pnpm@8.15.9 --activate
corepack pnpm install
```

## 테스트 계정

백엔드 seed 후 아래 계정으로 로그인할 수 있습니다.

```text
이메일: demo@certnavi.kr
비밀번호: demo1234!
```

회원가입 화면에서 새 계정을 만들어도 됩니다.

## MVP 시연 순서

1. `/register` 또는 `/login`에서 로그인합니다.
2. `/search`에서 자격증을 탐색합니다.
3. `/certifications/electrical-engineer`에서 상세 정보를 확인합니다.
4. 상세 페이지에서 `북마크 저장` 후 다시 `저장 해제`를 확인합니다.
5. 상세 페이지에서 `접수 시작 알림 설정`을 누르고, 중복 클릭 시 안내 메시지를 확인합니다.
6. `/recommendation`에서 추천 로드맵을 저장합니다.
7. `/my`에서 프로필과 최근 생성한 로드맵을 확인합니다.
8. 로그아웃 후 `/saved/bookmarks`, `/saved/alerts`, `/my`에서 로그인 안내 화면을 확인합니다.

## 데이터 소스 구분

- 실제 API 사용: 검색, 상세, 북마크, 알림, 마이페이지, 로드맵 저장
- preview fixture 사용: 홈 카드/일정 preview, 관리자 ingestion preview, 추천 mock 결과, 네비게이션 구성

## 배포 준비 환경변수

FE 배포 환경에는 아래 값이 필요합니다.

```env
NEXT_PUBLIC_API_BASE_URL=https://your-api-domain.example.com/api/v1
```

Vercel staging 배포 절차는 `docs/staging-deploy.md`를 참고합니다.

## 배포 전 체크리스트

- `package-lock.json` 없이 `pnpm-lock.yaml`만 유지
- `node_modules`, `.next`, `.env`, `.env.local` 커밋 금지
- `corepack pnpm typecheck` 통과
- `corepack pnpm build` 통과
- 배포 환경의 `NEXT_PUBLIC_API_BASE_URL`이 BE `/api/v1` prefix까지 포함하는지 확인
