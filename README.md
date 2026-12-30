# K-Bridge Digest

> **글로벌에서 이미 월 $10K+ 검증됐지만 한국엔 아직 경쟁자가 없는 마이크로 SaaS 기회를 매주 발굴하는 데이터 리포트 & DB**

- **라이브 서비스**: https://k-bridge-digest-970958191749.asia-east1.run.app
- **타겟 독자**: 사이드프로젝트·마이크로 SaaS 아이템을 찾는 한국 1인 개발자, PM, 1인 스튜디오, 초기 VC/액셀러레이터

---

## 주요 기능

### 1. 무료 공개 (비로그인 접근 · 바이럴 최적화)
- **창간 제1호 심층 리포트 전문 (`/reports/issue-01`)**: 글로벌 월 $10K+ 검증 모델 중 한국 고유 인프라(홈택스·스마트스토어·카카오 알림톡·토스페이먼츠) 공백을 공략하는 TOP 3 심층 분석 및 GeekNews·디스콰이엇·링크드인 공유문 원클릭 복사
- **대표 3건 전체 스코어카드 & 예상 수익 시뮬레이터**: 한국어 월간 검색량, 국내 경쟁 공백, 결제/법령 체크, 월 구독 단가·고객 수·전환 계수 기반 KRW MRR/ARR 계산기
- **검증 기회 데이터베이스 탐색 (`/database`)**: 카테고리·난이도·경쟁 강도·열람 범위 필터 및 기회 점수/글로벌 MRR/한국 검색량/1인 실행성 정렬
- **주간 브리핑 무료 구독 & B2B 테크 스폰서십 문의**: 이메일 구독자 DB 저장 및 스폰서 미디어킷/문의 접수

### 2. Pro DB 멤버십 (₩19,000/월 · 서버 측 권한 검증)
- **전체 14건+ 검증 기회 DB 심층 분석**: 한국어 키워드별 월간 검색량·경쟁도·추정 CPC, 국내 경쟁사 빈틈, PG/세금계산서 과금 전략, 한국 법령 규제 체크포인트 (미구독 요청 시 백엔드에서 Pro 전용 필드를 제거해 반환)
- **14일 한국 현지화 실행 체크리스트 & 워크스페이스 (`/workspace`)**: 항목별 완료 진행률, 북마크, 개인 실행 메모를 사용자별로 Firestore에 실시간 영구 저장
- **기회 나란히 비교(Compare) & CSV 내보내기**: 관심 아이템 2~3개 정량 비교 매트릭스 및 한글 Excel 호환 UTF-8 BOM CSV 다운로드
- **결제 어댑터 (`/pricing`)**: 토스페이먼츠·LemonSqueezy 어댑터 구조, 상점 키 연결 전 즉시 체험 가능한 테스트 결제/초대 코드(`KBRIDGE2026`), 정식 오픈 얼리버드 대기열 지원

### 3. 운영 어드민 콘솔 (`/admin`)
- **실시간 글로벌 피드 수집**: Hacker News (Show HN) 및 GitHub 인기 SaaS/DevTools 리포지토리 실시간 수집
- **한국 현지화 스코어러 & DB 발행**: 수집 항목 자동 채점(규칙 기반 + `GEMINI_API_KEY` 설정 시 LLM 정밀 평가) 및 기회 DB 즉시 발행
- **주간 TOP 3 HTML 뉴스레터 조립·발송**: 에디토리얼 HTML 이메일 자동 생성·미리보기·복사/다운로드·발송 (`RESEND_API_KEY` 연결 시 실발송) 및 외부 스케줄러용 웹훅(`POST /api/cron/weekly-digest`)
- **CRM 현황**: 구독자 목록/CSV 내보내기, B2B 스폰서 문의 상태 관리, 결제/대기 이벤트 로그 및 외부 어댑터 연동 상태 확인

---

## 기술 스택 & 아키텍처

| 영역 | 기술 |
| --- | --- |
| **Frontend** | React 19, TypeScript, Vite 6, Tailwind CSS v4, Lucide Icons |
| **Backend** | Node.js 22+, Express 4 (SPA 서빙 + REST API + 서버 측 Paywall 검증) |
| **Auth** | Firebase Authentication (Google Sign-In + Admin SDK `verifyIdToken`) |
| **Database** | Cloud Firestore Enterprise (`k-bridge-digest-db`), `firebase-blueprint.json`, `firestore.rules` |
| **Hosting** | Google Cloud Run (`asia-east1`) |

---

## 프로젝트 구조

```text
.
├── server.js                      # Express API 서버, Firebase Admin SDK, 시드 부트스트랩, Paywall 검증
├── server/
│   ├── seedData.js                # 검증 마이크로 SaaS 기회 14건 + 제1~2호 리포트 시드 데이터
│   ├── feedCollector.js           # Hacker News / GitHub 실시간 피드 수집기 & 현지화 스코어러
│   └── newsletterTemplate.js      # 주간 TOP 3 에디토리얼 HTML 뉴스레터 생성기 & Resend 어댑터
├── src/
│   ├── App.tsx                    # 에디토리얼 마스트헤드, SPA 라우팅, 글로벌 드로어/모달
│   ├── context/AuthContext.tsx    # Google 로그인, 실시간 유저 프로필 & 14일 실행 플랜 동기화
│   ├── lib/
│   │   ├── firebase.ts            # Firebase Web SDK 초기화 & 구조화 Firestore 오류 처리
│   │   └── api.ts                 # Firebase ID Token 자동 첨부 API 클라이언트 & CSV 다운로더
│   ├── components/
│   │   ├── ScorecardDrawer.tsx    # 기회 상세 스코어카드, 키워드 표, 14일 실행 체크리스트
│   │   ├── MrrSimulator.tsx       # 한국 시장 예상 매출(MRR/ARR) 시뮬레이터
│   │   ├── CompareModal.tsx       # Pro 전용 2~3개 아이템 나란히 비교 매트릭스
│   │   ├── SponsorModal.tsx       # B2B 테크 스폰서십 미디어킷 및 문의 모달
│   │   └── SubscribeBox.tsx       # 주간 뉴스레터 이메일 구독 폼
│   └── pages/
│       ├── HomePage.tsx           # 브로드시트 홈 (구독 폼, 제1호 프리뷰, 무료 3선, Pro 미리보기)
│       ├── DatabasePage.tsx       # 검색/필터/정렬/비교/CSV 내보내기 DB 뷰
│       ├── ReportPage.tsx         # 창간 제1호 전문 및 이슈 아카이브
│       ├── WorkspacePage.tsx      # 내 북마크 및 14일 실행 트래커
│       ├── PricingPage.tsx        # Free vs Pro 요금제, 테스트 결제, 초대 코드, 얼리버드 대기열
│       └── AdminPage.tsx          # 피드 수집기, 스코어러/발행기, 뉴스레터 발송, CRM
├── firebase-blueprint.json        # 8개 Firestore 컬렉션 데이터 모델 명세
├── firestore.rules                # 최소 권한 Firestore 보안 규칙
├── eslint.config.js               # Firestore 보안 규칙 ESLint 설정
├── vite.config.ts
└── package.json
```

---

## 로컬 실행 및 빌드

```bash
# 1. 의존성 설치 (bun 또는 npm)
bun install

# 2. 프로덕션 프론트엔드 빌드
bun run build

# 3. 서버 실행 (기본 포트 8080)
npm start
```

개발 모드(프론트엔드 HMR + API 프록시):
```bash
# 터미널 1: 백엔드 API (http://localhost:8080)
npm start

# 터미널 2: Vite 개발 서버 (http://localhost:5173)
bun run dev
```

---

## 환경변수 설정 (선택 확장 어댑터)

기본 MVP는 별도 외부 키 없이도 시드 데이터·HN/GitHub 피드 수집·테스트 결제·뉴스레터 미리보기 로그로 완전하게 동작합니다. 아래 환경변수를 추가하면 실서비스 어댑터가 자동 활성화됩니다.

| 변수명 | 용도 |
| --- | --- |
| `ADMIN_EMAILS` | 추가 관리자 이메일 (쉼표 구분, 기본값에 초기 운영자 계정 포함) |
| `PRO_PROMO_CODES` | 추가 Pro 프로모션 코드 (쉼표 구분, 기본 `KBRIDGE2026` 등 포함) |
| `RESEND_API_KEY` | Resend 기반 주간 뉴스레터 실발송 활성화 |
| `RESEND_FROM_EMAIL` | 발신자 주소 (예: `K-Bridge Digest <digest@yourdomain.kr>`) |
| `CRON_SECRET` | 외부 Cron(`POST /api/cron/weekly-digest`, 헤더 `x-cron-secret`) 보호 키 |
| `TOSS_CLIENT_KEY` / `TOSS_SECRET_KEY` | 토스페이먼츠 실결제 어댑터 활성화 |
| `TOSS_WEBHOOK_SECRET` | 토스페이먼츠 결제 웹훅 검증 시크릿 |
| `LEMONSQUEEZY_API_KEY` / `LEMONSQUEEZY_CHECKOUT_URL` | LemonSqueezy 실결제 링크 및 웹훅 활성화 |
| `GEMINI_API_KEY` | 어드민 현지화 드래프트 자동 정밀 스코어링 (미설정 시 규칙 기반 스코어러 사용) |
| `GITHUB_TOKEN` | GitHub 피드 수집 API 레이트 리밋 상향 |

---

## Firestore 데이터 모델 & 보안 규칙

- **클라이언트 직접 접근 허용 컬렉션 (최소 권한)**:
  - `users/{uid}`: 본인 조회(`get`)만 허용, 쓰기 전면 차단 (Pro 등급 승격은 서버 Admin SDK 전용)
  - `userPlans/{uid}_{opportunityId}`: 본인(`ownerId == request.auth.uid`)만 생성/조회/수정/삭제 가능, 스키마·길이·중복·불변 필드(`ownerId`, `opportunityId`) 검증 적용
- **서버 전용 컬렉션 (클라이언트 접근 전면 차단)**:
  - `opportunities`, `reports`, `subscribers`, `sponsorInquiries`, `newsletterDispatches`, `billingEvents` — 백엔드 Express 서버가 Firebase ID 토큰 및 Pro/관리자 권한을 검증한 뒤 Admin SDK로만 접근

보안 규칙 린트 및 배포:
```bash
npm run lint:rules
gcloud alpha firebase security-rules release "cloud.firestore/k-bridge-digest-db" \
  --source=firestore.rules --project="<PROJECT_ID>" --quiet
```

---

## 외부 스케줄러로 매주 월요일 뉴스레터 자동 발송 예시

GitHub Actions 등에서 매주 월요일 오전 7시(KST, 일요일 22:00 UTC)에 아래 요청을 호출하면 최신 TOP 3 기회 뉴스레터가 자동 조립·발송됩니다.

```bash
curl -X POST "https://k-bridge-digest-970958191749.asia-east1.run.app/api/cron/weekly-digest" \
  -H "x-cron-secret: ${CRON_SECRET}"
```
