# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev           # 개발 서버 실행 (localhost:3000)
npm run build         # 프로덕션 빌드
npm run lint          # ESLint 실행
npm run lint:fix      # ESLint 자동 수정
npm run format        # Prettier 전체 포맷
npm run format:check  # Prettier 포맷 검사 (수정 없음, CI용)
npm run typecheck     # TypeScript 타입 오류 검사
npm run check         # typecheck + lint + format:check 전체 검사
```

테스트 설정 없음.

**pre-commit hook**: 커밋 시 lint-staged가 자동으로 staged 파일에 ESLint fix + Prettier 적용.

## Environment Variables

`.env.local`에 아래 두 값이 필요:

```
NEXT_PUBLIC_SUPABASE_URL=...
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=...
```

Supabase 대시보드 → Project API Settings에서 확인. 기존 anon key도 `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`로 사용 가능.

`lib/utils.ts`의 `hasEnvVars`는 이 두 값이 설정됐는지 확인하는 유틸리티. 환경변수 미설정 시 인증 UI 대신 경고를 보여주는 데 사용.

## Architecture

Next.js 15 App Router + Supabase 인증 스타터킷. 강의용 학습 프로젝트.

### Supabase 클라이언트 패턴

Supabase 클라이언트는 사용 위치에 따라 **반드시 다른 파일**에서 import:

| 사용 위치                                      | import 경로             |
| ---------------------------------------------- | ----------------------- |
| Server Component, Server Action, Route Handler | `@/lib/supabase/server` |
| Client Component (`"use client"`)              | `@/lib/supabase/client` |

두 클라이언트 모두 전역 변수에 저장 금지 (Fluid compute 호환성). 매번 함수 내에서 새로 생성.

### 프록시 / 미들웨어

`proxy.ts` (루트) — Next.js proxy 파일. 표준 `middleware.ts`가 아님.  
`lib/supabase/proxy.ts`의 `updateSession()`을 호출하여 모든 요청에서 세션을 갱신하고, 인증되지 않은 사용자를 `/auth/login`으로 리다이렉트.

`updateSession()` 내부에서 `supabase.auth.getClaims()` 호출과 다른 코드 사이에 코드를 삽입하면 안 됨 — 세션이 무작위로 만료되는 문제 발생.

### 라우트 구조

- `/` — 랜딩 페이지
- `/auth/*` — 인증 페이지들 (login, sign-up, forgot-password, update-password, error, sign-up-success)
- `/auth/confirm` — 이메일 OTP 확인 Route Handler (`supabase.auth.verifyOtp()`)
- `/protected/*` — 로그인 필요 영역 (프록시가 자동으로 보호)
- `/protected/profile` — 프로필 조회·수정 (Server Actions 사용)

### 데이터베이스 타입

`lib/database.types.ts` — Supabase에서 자동 생성된 TypeScript 타입 파일.  
자주 쓰는 타입 단축키가 맨 아래에 export되어 있음: `Profile`, `ProfileInsert`, `ProfileUpdate`.

타입 재생성 명령:

```bash
npx supabase gen types typescript --project-id <project-id> > lib/database.types.ts
```

### UI 컴포넌트

shadcn/ui (New York 스타일, neutral 색상, CSS 변수 방식).  
컴포넌트 추가: `npx shadcn@latest add <component-name>`  
아이콘: `lucide-react`, 다크모드: `next-themes`.  
조건부 클래스 병합: `cn()` from `@/lib/utils`.

## Next.js 15 주의사항

### params / searchParams는 Promise

Next.js 15에서 `params`와 `searchParams`는 비동기:

```typescript
// ✅ 올바른 방법
export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
}

// ❌ 금지 (15.x에서 에러 발생)
export default function Page({ params }: { params: { id: string } }) {
  const user = getUser(params.id);
}
```

`cookies()`, `headers()`도 동일하게 `await` 필요 (이미 `lib/supabase/server.ts`에 반영됨).

### Server Component 우선 원칙

모든 컴포넌트는 기본적으로 Server Component. `'use client'`는 `useState`, `useEffect`, 이벤트 핸들러가 필요한 경우에만 추가.

## 코드 컨벤션

### 파일 및 컴포넌트 네이밍

- 파일명: `kebab-case` (예: `user-profile.tsx`)
- 컴포넌트명: `PascalCase` (예: `export function UserProfile()`)
- 폴더명: `kebab-case` 또는 소문자

### Path Aliases

```typescript
import { Button } from "@/components/ui/button"; // ✅
import { cn } from "@/lib/utils"; // ✅
import { Button } from "../../../components/..."; // ❌
```

정의된 별칭: `@/components`, `@/lib`, `@/hooks`, `@/ui` (`@/components/ui`).

### Server Action 패턴

인증이 필요한 Server Action은 `app/protected/profile/actions.ts`를 참고:

```typescript
"use server";

import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";

export async function someAction(formData: FormData) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/auth/login");
  // ...
}
```
