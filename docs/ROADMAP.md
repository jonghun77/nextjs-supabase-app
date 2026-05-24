# MoiM MVP 개발 로드맵

소규모 정기 모임 주최자의 공지·참여자 관리·정산·카풀 운영 부담을 한 곳에서 해소하는 서비스

## 개요

MoiM은 수영·헬스·친구 모임을 운영하는 주최자(10~50명 규모)를 위한 모임 관리 서비스로 다음 기능을 제공합니다:

- **이벤트 관리**: 모임 생성·수정·삭제 및 6자리 초대 코드/링크 공유 (F001, F002)
- **참여자 관리**: 초대 링크로 참여 신청 접수 및 주최자 승인/거절 (F004)
- **공지사항**: 주최자→참여자 공지 작성·고정·조회 (F003)
- **정산 관리**: 지출 기록 및 승인 인원 균등 분할 자동 계산 (F005)
- **카풀 조율**: 운전자 등록 및 탑승 신청·확정 관리 (F006)

## 개발 워크플로우

1. **작업 계획**
   - 기존 코드베이스를 학습하고 현재 상태를 파악
   - 새로운 작업을 포함하도록 `ROADMAP.md` 업데이트
   - 우선순위 작업은 마지막 완료된 작업 다음에 삽입

2. **작업 생성**
   - 기존 코드베이스를 학습하고 현재 상태를 파악
   - `/tasks` 디렉토리에 새 작업 파일 생성
   - 명명 형식: `XXX-description.md` (예: `002-route-scaffold.md`)
   - 고수준 명세서, 관련 파일, 수락 기준, 구현 단계 포함
   - **API/비즈니스 로직 작업 시 "## 테스트 체크리스트" 섹션 필수 포함 (Playwright MCP 테스트 시나리오 작성)**

3. **작업 구현**
   - 작업 파일의 명세서를 따름
   - 기능과 기능성 구현
   - **API 연동 및 비즈니스 로직 구현 시 Playwright MCP로 테스트 수행 필수**
   - 각 단계 후 작업 파일 내 단계 진행 상황 업데이트
   - 구현 완료 후 Playwright MCP를 사용한 E2E 테스트 실행
   - 테스트 통과 확인 후 다음 단계로 진행
   - 각 단계 완료 후 중단하고 추가 지시를 기다림

4. **로드맵 업데이트**
   - 로드맵에서 완료된 작업을 ✅로 표시

## 개발 단계

### Phase 1: 애플리케이션 골격 구축 ✅

- **Task 001: 프로젝트 구조 및 인증 시스템 구축** ✅ - 완료
  - See: `/tasks/001-auth-setup.md`
  - ✅ Next.js 15 App Router 기반 라우트 구조 설정 (`/auth/*`, `/protected/*`)
  - ✅ 이메일/비밀번호 로그인 및 회원가입 구현 (F010)
  - ✅ 구글 OAuth 로그인/회원가입 구현 (F010)
  - ✅ 세션 관리 미들웨어 (`proxy.ts`) 및 Supabase 클라이언트 패턴 구축
  - ✅ 기본 프로필 페이지 및 Server Actions 패턴 구축

- **Task 002: MoiM 라우트 스캐폴딩 및 타입 정의** ✅ - 완료
  - See: `/tasks/002-route-scaffold.md`
  - ✅ MoiM 전체 라우트 구조 생성
    - ✅ `/protected/events` — 이벤트 목록
    - ✅ `/protected/events/new` — 이벤트 생성
    - ✅ `/protected/events/[eventId]` — 이벤트 개요
    - ✅ `/protected/events/[eventId]/announcements` — 공지사항
    - ✅ `/protected/events/[eventId]/participants` — 참여자 관리
    - ✅ `/protected/events/[eventId]/expenses` — 정산
    - ✅ `/protected/events/[eventId]/carpool` — 카풀
    - ✅ `/protected/events/[eventId]/settings` — 이벤트 설정 (주최자 전용)
    - ✅ `/invite/[code]` — 초대 랜딩 (비인증 허용, 공개)
  - ✅ 모든 이벤트 관련 페이지 빈 껍데기 파일 생성 (기본 레이아웃 + "준비 중" 텍스트)
  - ✅ 이벤트 상세 공통 레이아웃 (`[eventId]/layout.tsx`) — 탭 네비게이션 골격
  - ✅ TypeScript 인터페이스 및 타입 정의 파일 생성 (`lib/types/moim.ts`)
    - ✅ `Event`, `EventParticipant`, `Announcement`, `Expense`, `ExpenseSplit`, `CarpoolDriver`, `CarpoolRequest` 인터페이스 정의

### Phase 2: UI/UX 완성 (더미 데이터 활용)

- **Task 003: MoiM 공통 컴포넌트 라이브러리 구현**
  - See: `/tasks/003-common-components.md`
  - `EventCard` — 이벤트 목록 카드 (제목·일시·장소·상태 배지)
  - `EventTabNav` — 이벤트 상세 탭 네비게이션 (개요·공지·참여자·정산·카풀·설정)
  - `StatusBadge` — 범용 상태 배지 (승인대기·승인됨·거절됨·진행중·완료 등)
  - `ParticipantItem` — 참여자 목록 아이템 (이름·상태·승인/거절 버튼)
  - `InviteCodeBox` — 초대 코드 표시 + 코드 복사/링크 복사 버튼
  - 더미 데이터 생성 유틸리티 (`lib/mock-data.ts`)

- **Task 004: 이벤트 목록·생성·개요·설정 페이지 UI 구현**
  - See: `/tasks/004-event-pages-ui.md`
  - 이벤트 목록 페이지 UI — 주최한 이벤트/참여 중인 이벤트 탭, "새 이벤트 만들기" 버튼 (F011)
  - 이벤트 생성 페이지 UI — 제목·카테고리·일시·장소·설명·정원 입력 폼 (F001)
  - 이벤트 개요 페이지 UI — 이벤트 정보 표시, `InviteCodeBox` 섹션, 승인 대기 안내 배너 (F001, F002)
  - 이벤트 설정 페이지 UI — 정보 수정 폼, 이벤트 삭제 확인 다이얼로그 (F001)
  - 반응형 디자인 적용 (모바일 우선)

- **Task 005: 공지·참여자·정산·카풀 페이지 UI 구현**
  - See: `/tasks/005-detail-pages-ui.md`
  - 공지사항 페이지 UI — 고정 공지 상단 표시, 최신순 목록, 공지 작성 폼 (F003)
  - 참여자 관리 페이지 UI — 상태별 탭(승인대기·승인됨·거절됨), 승인/거절 버튼, 정원 현황 (F004)
  - 정산 페이지 UI — 지출 목록, 1인당 정산 금액 요약, 지출 추가 폼, 정산 완료 체크 (F005)
  - 카풀 페이지 UI — 카풀 목록(출발지·시간·잔여 좌석), 운전자 등록 폼, 탑승 신청 버튼 (F006)

- **Task 006: 초대 랜딩 페이지 UI 구현**
  - See: `/tasks/006-invite-landing-ui.md`
  - 이벤트 미리보기 표시 (제목·일시·장소·주최자 — 공지·정산·카풀 내용 비공개)
  - "참여 신청" 버튼 (비로그인 시 로그인 페이지로 이동, `next` 파라미터 전달)
  - 중복 신청 안내 메시지 UI
  - 신청 완료 후 승인 대기 안내 화면 UI

### Phase 3: 핵심 기능 구현

- **Task 007: Supabase 데이터베이스 스키마 및 RLS 정책 구현** - 우선순위
  - See: `/tasks/007-database-schema.md`
  - 7개 테이블 마이그레이션 적용
    - `events`, `event_participants`, `announcements`
    - `expenses`, `expense_splits`
    - `carpool_drivers`, `carpool_requests`
  - Row Level Security 정책 설계 및 적용
    - 비인증: 초대 코드로 `events` 조회만 허용
    - pending 참여자: 이벤트 개요만 접근 가능
    - approved 참여자: 공지·정산·카풀 읽기/쓰기 허용
    - host(주최자): 전체 CRUD 권한
  - `npx supabase gen types typescript`로 `lib/database.types.ts` 재생성
  - Playwright MCP로 RLS 권한 경계 테스트

- **Task 008: 이벤트 CRUD 및 초대 코드 기능 구현 (F001, F002, F011)**
  - See: `/tasks/008-event-crud.md`
  - 이벤트 목록 조회 Server Action (주최한 이벤트 + 참여 중인 이벤트)
  - 이벤트 생성 Server Action — 6자리 `invite_code` 자동 발급 (충돌 재시도 포함)
  - 이벤트 수정 Server Action (주최자 전용 권한 검증)
  - 이벤트 삭제 Server Action (주최자 전용, 연관 데이터 cascade 삭제)
  - 클라이언트 사이드 초대 코드/링크 복사 (`navigator.clipboard`)
  - Playwright MCP로 이벤트 생성→개요 이동→초대 코드 복사 플로우 테스트

- **Task 009: 참여 신청·승인 관리 및 초대 랜딩 기능 구현 (F002, F004)**
  - See: `/tasks/009-participant-management.md`
  - 초대 코드로 이벤트 미리보기 조회 Server Action (비인증 허용)
  - 참여 신청 Server Action — pending 상태 저장, 중복 신청 방지
  - 비로그인 사용자 → 로그인 후 `next=/invite/코드` 복귀 처리
  - 주최자 승인/거절 Server Action — 정원(capacity) 초과 시 승인 차단
  - Playwright MCP로 초대 링크→비로그인 신청→로그인→신청 완료→주최자 승인 전체 플로우 테스트

- **Task 010: 공지사항 CRUD 구현 (F003)**
  - See: `/tasks/010-announcements.md`
  - 공지 목록 조회 Server Action (고정 공지 상단, 나머지 최신순)
  - 공지 작성·수정·삭제 Server Action (주최자 전용)
  - 공지 고정/해제 토글 Server Action (`is_pinned`)
  - Playwright MCP로 공지 작성→고정→참여자 조회 플로우 테스트

- **Task 011: 정산 기능 구현 (F005)**
  - See: `/tasks/011-expenses.md`
  - 지출 내역 조회 Server Action (결제자·금액·항목·날짜 포함)
  - 지출 추가 Server Action — 승인 인원 수로 균등 분할 → `expense_splits` 자동 생성
  - 1인당 총 부담액·미정산 금액 계산 쿼리
  - 정산 완료 체크 토글 Server Action (`is_settled`)
  - Playwright MCP로 지출 추가→균등 분할 확인→정산 완료 체크 플로우 테스트

- **Task 012: 카풀 기능 구현 (F006)**
  - See: `/tasks/012-carpool.md`
  - 카풀 목록 조회 Server Action (확정된 탑승자 수 기반 잔여 좌석 계산)
  - 운전자 등록 Server Action (출발지·출발시간·좌석 수·메모)
  - 탑승 신청 Server Action — 잔여 좌석 0이면 차단
  - 운전자·주최자 탑승 확정/거절 Server Action
  - Playwright MCP로 운전자 등록→탑승 신청→확정 플로우 테스트

- **Task 013: Phase 3 통합 테스트**
  - See: `/tasks/013-integration-tests.md`
  - Playwright MCP로 **주최자 전체 여정** 테스트
    - 로그인 → 이벤트 생성 → 초대 코드 공유 → 참여자 승인 → 공지 작성 → 지출 추가 → 카풀 등록
  - Playwright MCP로 **참여자 전체 여정** 테스트
    - 초대 링크 진입 → 비로그인 → 회원가입 → 참여 신청 → 승인 대기 → 승인 후 공지 확인 → 정산 내역 확인 → 카풀 탑승 신청
  - RLS 정책 검증 (비인증·pending·approved·host 권한 경계)
  - 엣지 케이스 테스트 (정원 초과 승인 시도, 중복 참여 신청, 잔여 좌석 0 탑승 신청 등)

### Phase 4: 고급 기능 및 최적화

- **Task 014: 성능 최적화 및 사용자 경험 향상**
  - See: `/tasks/014-optimization.md`
  - `loading.tsx`, `error.tsx` 페이지 구현 (Suspense 경계 적용)
  - 승인/정산 완료 체크에 낙관적 업데이트(Optimistic Update) 적용
  - 모바일 접근성(a11y) 검토 및 키보드 네비게이션 개선
  - 이미지 최적화 및 번들 크기 분석

- **Task 015: 배포 및 CI/CD 파이프라인 구축**
  - See: `/tasks/015-deployment.md`
  - Vercel 프로덕션 환경 설정 (환경변수 등록: `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`)
  - GitHub Actions CI 파이프라인 구성 (`npm run check` — typecheck + lint + format)
  - Supabase 프로덕션 프로젝트 마이그레이션 적용
  - 에러 모니터링 설정 (Vercel Analytics 또는 Sentry)
