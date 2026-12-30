export const SEED_OPPORTUNITIES = [
  {
    id: 'taxbill-auto-kr',
    slug: 'taxbill-auto-kr',
    name: '홈택스 전자세금계산서·PG 정산 자동 대사 봇',
    globalReference: 'Quaderno / Chargekeep',
    globalUrl: 'https://quaderno.io',
    category: '운영/컴플라이언스',
    oneLiner: '토스페이먼츠·포트원·스트라이프 매출과 홈택스 전자세금계산서·현금영수증을 1클릭 대사해 1인 법인·SaaS의 부가세 신고 공수를 90% 절감',
    globalMrrUsd: 48000,
    globalMrrLabel: '$48K/mo',
    opportunityScore: 96,
    trendVelocity: 94,
    painClarity: 97,
    soloFeasibility: 91,
    krFitScore: 98,
    difficulty: '솔로 개발 2주',
    buildTime: '2주 (MVP)',
    competitionLevel: '공백',
    monetizationModel: 'B2B 월 구독 (₩29,000~₩79,000)',
    estKrMrrMinKrw: 4200000,
    estKrMrrMaxKrw: 12500000,
    krMonthlySearchVolume: 18400,
    isFeaturedFree: true,
    sourceChannel: 'IndieHackers · GeekNews',
    publishedAt: '2026-12-28T07:00:00+09:00',
    tags: ['홈택스', 'PG정산', '세금계산서', 'B2B자동화'],
    defaultPriceKrw: 39000,
    defaultTargetUsers: 180,
    whyNow: '국내 1인 법인·마이크로 SaaS·스마트스토어 셀러가 급증했지만, 해외 결제(Stripe/LemonSqueezy)와 국내 PG(토스페이먼츠·포트원) 정산 내역을 홈택스 증빙과 대조하는 초경량 도구는 전무합니다.',
    globalProof: 'Quaderno는 글로벌 소규모 SaaS의 VAT/세금 인보이스 자동화만으로 $48K+ MRR을 달성했고, 인보이스 대사 특화 틈새 도구들은 연 95% 이상의 유지율을 기록 중입니다.',
    targetIcp: '연매출 1억~30억 규모의 1인 법인, SaaS 창업자, 에이전시 대표, 이커머스 멀티채널 셀러',
    krKeywords: [
      { keyword: '전자세금계산서 자동발행', monthlyVolume: 8200, competition: '중간', cpcKrw: 1450 },
      { keyword: 'PG 정산 대사 엑셀', monthlyVolume: 4600, competition: '낮음', cpcKrw: 890 },
      { keyword: '토스페이먼츠 세금계산서 연동', monthlyVolume: 3400, competition: '공백', cpcKrw: 620 },
      { keyword: '해외매출 부가세 영세율 증빙', monthlyVolume: 2200, competition: '공백', cpcKrw: 540 }
    ],
    krCompetitionGap: {
      existingPlayers: ['자비스(세무기장 패키지)', '볼타(세금계산서 발행 특화)', '경리나라(중소기업 ERP)'],
      gapSummary: '기존 서비스는 월 15~30만 원대 풀 ERP이거나 단순 발행기뿐입니다. 개발자·SaaS·셀러가 쓰는 PG 웹훅/정산 CSV와 세금계산서를 자동 대사하고 누락분만 알림톡으로 짚어주는 경량 도구가 비어 있습니다.',
      unfairAdvantage: '팝빌/바로빌 API + 토스페이먼츠/포트원 정산 API 연동을 10분 온보딩으로 묶어 "부가세 시즌 3일 야근을 5분으로" 포지셔닝'
    },
    krPaymentStrategy: {
      recommendedPg: '토스페이먼츠 정기결제(빌링키) + 사업자 지출증빙 세금계산서 자동 발행',
      pricingTiers: ['Starter ₩29,000/월 (월 200건 대사)', 'Growth ₩69,000/월 (멀티 PG + 알림톡)', 'Tax Partner ₩149,000/월 (세무사 공유뷰)'],
      billingNotes: 'B2B 비용 처리가 필수이므로 결제 즉시 전자세금계산서 자동 발행 또는 카드 매출전표 이메일 첨부가 전환율의 핵심입니다.'
    },
    krRegulationCheck: {
      riskLevel: '보통',
      laws: ['부가가치세법(전자세금계산서 전송 기한)', '신용정보법 및 개인정보보호법(금융/정산 데이터 암호화)'],
      actionItems: ['홈택스 직접 스크래핑 대신 공인 API(팝빌·바로빌·코드f) 사용해 안정성 확보', '세무 자문 행위로 오인되지 않도록 "정산 대사 보조 도구" 면책 고지 명시']
    },
    checklist14d: [
      { id: 't1', week: 1, category: '검증', title: '1인 법인·셀러 10명 정산 엑셀 샘플 수집', detail: '토스페이먼츠·스마트스토어·홈택스 실제 CSV 포맷 차이를 확보합니다.', done: false },
      { id: 't2', week: 1, category: '결제/법령', title: '팝빌/바로빌 테스트 API 계정 발급 및 전송 테스트', detail: '샌드박스 환경에서 세금계산서 조회·발행 응답 스키마를 확인합니다.', done: false },
      { id: 't3', week: 1, category: '개발', title: 'PG 정산 CSV ↔ 홈택스 매입/매출 자동 매칭 엔진 구현', detail: '승인번호·결제일·공급가액 기준으로 불일치 건을 빨간색으로 하이라이트합니다.', done: false },
      { id: 't4', week: 1, category: '개발', title: '누락/중복 건 원클릭 리포트 및 엑셀 내보내기 구현', detail: '세무사에게 바로 전달 가능한 표준 양식 다운로드를 제공합니다.', done: false },
      { id: 't5', week: 2, category: '결제/법령', title: '토스페이먼츠 빌링키 구독 결제 + 영수증 자동 발송 연결', detail: '무료 14일 체험 후 자동 전환 플로우를 구축합니다.', done: false },
      { id: 't6', week: 2, category: '개발', title: '매월 10일 세금계산서 마감 D-3 카카오 알림톡/이메일 경보 추가', detail: '가산세 방지 리마인더로 구독 해지율(Churn)을 획기적으로 낮춥니다.', done: false },
      { id: 't7', week: 2, category: '런칭', title: '부가세 시즌 타겟 무료 계산기 랜딩페이지 공개', detail: '무료 PG 수수료·영세율 검증 도구로 SEO와 리드를 확보합니다.', done: false },
      { id: 't8', week: 2, category: '런칭', title: 'GeekNews·디스콰이엇·셀러 카페에 실제 절감 사례 배포', detail: '"3시간 걸리던 부가세 정산을 30초로 줄인 사이드프로젝트" 스토리로 초기 50명 확보', done: false }
    ],
    launchChannels: ['GeekNews', '디스콰이엇', '셀러오션/네이버 스마트스토어 카페', '1인 법인 창업 오픈채팅']
  },
  {
    id: 'smartstore-review-ai',
    slug: 'smartstore-review-ai',
    name: '스마트스토어·쿠팡 CS 반품 방어 & 리뷰 자동응대 코파일럿',
    globalReference: 'Richpanel / Gorgias Solo',
    globalUrl: 'https://www.richpanel.com',
    category: '커머스/크리에이터',
    oneLiner: '네이버 스마트스토어·쿠팡 윙의 반복 배송/교환 문의와 악성 리뷰를 브랜드 톤앤매너로 3초 만에 초안 작성하고 반품률을 낮추는 경량 CS 도구',
    globalMrrUsd: 62000,
    globalMrrLabel: '$62K/mo',
    opportunityScore: 94,
    trendVelocity: 98,
    painClarity: 93,
    soloFeasibility: 93,
    krFitScore: 95,
    difficulty: '노코드/로코드',
    buildTime: '주말 (48시간 MVP)',
    competitionLevel: '낮음',
    monetizationModel: '구독 + 건수 종량제 (₩19,000~₩59,000)',
    estKrMrrMinKrw: 3500000,
    estKrMrrMaxKrw: 11000000,
    krMonthlySearchVolume: 24200,
    isFeaturedFree: true,
    sourceChannel: 'Product Hunt · Google Trends KR',
    publishedAt: '2026-12-28T07:00:00+09:00',
    tags: ['스마트스토어', '쿠팡윙', 'CS자동화', '크롬확장'],
    defaultPriceKrw: 29000,
    defaultTargetUsers: 220,
    whyNow: 'Shopify 생태계에서는 월 $50K+ 솔로 CS 코파일럿이 이미 검증됐지만, 한국 50만+ 스마트스토어·쿠팡 셀러는 여전히 엑셀 매크로와 복붙으로 리뷰와 톡톡 문의를 처리하고 있습니다.',
    globalProof: 'Richpanel과 소규모 Shopify CS 크롬 확장 도구들은 셀프서비스 반품 방어 기능만으로 소상공인 대상 월 $40K~$62K MRR을 유지합니다.',
    targetIcp: '월 주문 300~5,000건 규모의 1~3인 스마트스토어·쿠팡·에이블리 셀러 및 구매대행 운영자',
    krKeywords: [
      { keyword: '스마트스토어 리뷰 자동답글', monthlyVolume: 11200, competition: '낮음', cpcKrw: 780 },
      { keyword: '쿠팡 CS 답변 매크로', monthlyVolume: 6400, competition: '낮음', cpcKrw: 640 },
      { keyword: '네이버 톡톡 자동응답', monthlyVolume: 4800, competition: '중간', cpcKrw: 920 },
      { keyword: '쇼핑몰 반품 방어 멘트', monthlyVolume: 1800, competition: '공백', cpcKrw: 410 }
    ],
    krCompetitionGap: {
      existingPlayers: ['채널톡(자사몰 중심·고가)', '해피톡(중대형 콜센터)', '단순 복붙 매크로 프로그램'],
      gapSummary: '오픈마켓(스마트스토어·쿠팡) 판매자 센터 UI 위에 바로 얹히는 크롬 확장(Chrome Extension) 형태의 AI 톤앤매너 답변·반품 방어 코파일럿은 절대 강자가 없습니다.',
      unfairAdvantage: '복잡한 API 심사 없이 크롬 확장 프로그램으로 1분 설치 → 주문 정보 자동 인식 → 브랜드 말투/교환 규정 반영 답변 원클릭 삽입'
    },
    krPaymentStrategy: {
      recommendedPg: '토스페이먼츠 카드 정기결제 + 네이버페이 간편결제',
      pricingTiers: ['무료 (월 30건 답변)', '셀러 Pro ₩19,000/월 (월 1,000건 + 악성리뷰 방어)', '브랜드 팀 ₩49,000/월 (멀티 스토어 + 통계)'],
      billingNotes: '셀러는 투자 대비 시간 절감 체감이 빠르므로 무료 30건 소진 직후 인앱 업그레이드 배너가 매우 잘 먹힙니다.'
    },
    krRegulationCheck: {
      riskLevel: '낮음',
      laws: ['전자상거래법(청약철회 방해 금지 조항 준수)', '개인정보보호법(고객 연락처/주소 서버 미저장 원칙)'],
      actionItems: ['고객 개인정보(이름·전화번호·주소)는 마스킹 후 LLM에 전달하고 서버 DB에 원문을 보관하지 않음', '반품 방어 멘트가 법정 청약철회권을 침해하지 않도록 공정위 가이드 기반 템플릿 제공']
    },
    checklist14d: [
      { id: 's1', week: 1, category: '검증', title: '스마트스토어·쿠팡 셀러 커뮤니티서 CS 고충 TOP 20 수집', detail: '배송 지연, 사이즈 교환, 별점 1점 리뷰 등 실제 문의 패턴을 분류합니다.', done: false },
      { id: 's2', week: 1, category: '개발', title: '크롬 확장(Manifest V3) 사이드패널 프로토타입 제작', detail: '판매자센터 리뷰/문의 DOM 텍스트를 읽어 초안을 생성하는 핵심 루프를 완성합니다.', done: false },
      { id: 's3', week: 1, category: '개발', title: '스토어별 정책(배송일·교환비·말투) 프리셋 저장 기능 구현', detail: '친절형/격식형/캐주얼형 말투와 상품별 FAQ를 주입합니다.', done: false },
      { id: 's4', week: 1, category: '결제/법령', title: '개인정보 자동 마스킹 필터 적용(전화번호·송장·주소)', detail: '브라우저 단에서 PII를 치환해 보안 신뢰도를 높입니다.', done: false },
      { id: 's5', week: 2, category: '개발', title: '악성 리뷰 감지 & 감정 점수 대시보드 추가', detail: '반복 불만 키워드(포장 파손, 배송 지연 등)를 주간 리포트로 요약합니다.', done: false },
      { id: 's6', week: 2, category: '결제/법령', title: '구독 플랜 및 월간 크레딧 차감 결제 연동', detail: '크롬 확장 내 로그인 및 Pro 플랜 상태 동기화를 연결합니다.', done: false },
      { id: 's7', week: 2, category: '런칭', title: '30초 시연 GIF 제작(답변 10건 20초 컷)', detail: '셀러가 즉각 가치를 이해하는 비포/애프터 짧은 영상을 제작합니다.', done: false },
      { id: 's8', week: 2, category: '런칭', title: '유튜브 셀러 크리에이터 5명 제휴(수익 쉐어 30%)', detail: '스마트스토어 강의 유튜버에게 무료 쿠폰과 어필리에이트 링크를 제공합니다.', done: false }
    ],
    launchChannels: ['네이버 셀러 카페(셀러오션·신사임당 커뮤니티)', '크롬 웹스토어 한국어 SEO', '셀러 유튜브 제휴', '디스콰이엇']
  },
  {
    id: 'kakao-webhook-monitor',
    slug: 'kakao-webhook-monitor',
    name: '카카오톡·슬랙 기반 1인 SaaS 결제·장애 실시간 알림 파이프',
    globalReference: 'LogSnag / BetterStack Solo',
    globalUrl: 'https://logsnag.com',
    category: 'DevTools',
    oneLiner: '신규 회원가입, 토스 결제 성공/실패, 서버 500 에러를 코드 3줄 웹훅으로 카카오톡 나에게 보내기·알림톡·슬랙에 즉시 쏴주는 한국 개발자용 이벤트 허브',
    globalMrrUsd: 28000,
    globalMrrLabel: '$28K/mo',
    opportunityScore: 92,
    trendVelocity: 95,
    painClarity: 86,
    soloFeasibility: 97,
    krFitScore: 94,
    difficulty: '노코드/로코드',
    buildTime: '주말 (48시간 MVP)',
    competitionLevel: '공백',
    monetizationModel: '개발자 월 구독 (₩9,900~₩39,000)',
    estKrMrrMinKrw: 1900000,
    estKrMrrMaxKrw: 6400000,
    krMonthlySearchVolume: 9800,
    isFeaturedFree: true,
    sourceChannel: 'Hacker News · GitHub Trending',
    publishedAt: '2026-12-28T07:00:00+09:00',
    tags: ['웹훅', '카카오알림톡', '인디해커', '모니터링'],
    defaultPriceKrw: 14900,
    defaultTargetUsers: 240,
    whyNow: 'LogSnag가 글로벌 인디해커 사이에서 "결제 울림(Cha-ching) 이벤트 트래커"로 월 $28K+를 벌지만, 한국 개발자·운영자는 슬랙보다 카카오톡/알림톡 수신을 압도적으로 선호하며 카카오 비즈메시지 승인 절차를 매번 구축하기 번거로워합니다.',
    globalProof: 'LogSnag는 1인 개발자가 만든 이벤트 알림 SaaS로 단순 API POST 한 번에 푸시 알림과 타임라인을 제공해 월 $28K+ MRR을 기록했습니다.',
    targetIcp: '사이드프로젝트·마이크로 SaaS 한국 개발자, 외주 에이전시, 노코드(버블·아임웹·프레이머) 운영자',
    krKeywords: [
      { keyword: '웹훅 카카오톡 알림', monthlyVolume: 3900, competition: '공백', cpcKrw: 420 },
      { keyword: '토스페이먼츠 결제 슬랙 알림', monthlyVolume: 2700, competition: '공백', cpcKrw: 380 },
      { keyword: '서버 장애 카톡 알림', monthlyVolume: 1900, competition: '낮음', cpcKrw: 510 },
      { keyword: '카카오 알림톡 API 대행', monthlyVolume: 1300, competition: '중간', cpcKrw: 1200 }
    ],
    krCompetitionGap: {
      existingPlayers: ['솔라피/알리고(대량 마케팅 문자 중심)', 'Datadog/Sentry(개발자 모니터링 과잉 스펙)', 'Make/Zapier(한국 결제·카톡 네이티브 미지원)'],
      gapSummary: '국내 알림톡 대행사는 템플릿 검수·사업자 서류 진입장벽이 높고, 글로벌 모니터링 툴은 카톡·토스페이먼츠·포트원 웹훅 프리셋이 전혀 없습니다.',
      unfairAdvantage: '사전 검수된 공용 운영 알림톡 템플릿 12종(신규가입, 결제완료, 결제실패, 서버장애, 문의접수)을 제공해 API 키 발급 30초 만에 카톡 알림 수신'
    },
    krPaymentStrategy: {
      recommendedPg: '토스페이먼츠 월 정기결제 + 알림톡 발송 크레딧 자동 충전',
      pricingTiers: ['Hobby 무료 (월 100건 웹훅 + 슬랙/디스코드)', 'Indie ₩9,900/월 (월 5,000건 + 카톡 알림 300건)', 'Team ₩39,000/월 (팀원 5명 + 장애 에스컬레이션)'],
      billingNotes: '알림톡 건당 원가가 약 8~13원이므로 월 구독료에 기본 300~1,000건을 포함하면 85% 이상 높은 매출총이익률(Gross Margin)이 나옵니다.'
    },
    krRegulationCheck: {
      riskLevel: '낮음',
      laws: ['정보통신망법(광고성 정보 야간 발송 제한 — 운영/장애 알림은 정보성으로 예외)', '카카오 비즈메시지 템플릿 검수 가이드'],
      actionItems: ['마케팅 문구 주입을 차단하는 정보성 변수 템플릿 화이트리스트 운영', '장애 폭주(Alert Storm) 시 과금 폭탄을 막는 분당 Rate Limit & 중복 합치기(Debounce) 기본 탑재']
    },
    checklist14d: [
      { id: 'k1', week: 1, category: '결제/법령', title: '솔라피/NHN Cloud 카카오 알림톡 공용 운영 템플릿 8종 검수 승인', detail: '가입·결제·오류·문의 등 범용 정보성 알림 템플릿을 사전 승인받습니다.', done: false },
      { id: 'k2', week: 1, category: '개발', title: 'POST /v1/events 웹훅 수신 API & API 키 관리 구축', detail: 'curl·Node·Python·Next.js 3줄 스니펫과 중복 요청 방지(Idempotency)를 구현합니다.', done: false },
      { id: 'k3', week: 1, category: '개발', title: '토스페이먼츠·포트원·아임웹 원클릭 웹훅 어댑터 제작', detail: '별도 코딩 없이 웹훅 URL만 붙여넣으면 결제 알림이 오게 만듭니다.', done: false },
      { id: 'k4', week: 1, category: '개발', title: '실시간 이벤트 타임라인 & 일간 요약 리포트 뷰 구현', detail: '오늘의 신규가입/매출 합계를 매일 밤 9시 카톡으로 요약 발송합니다.', done: false },
      { id: 'k5', week: 2, category: '결제/법령', title: '월 ₩9,900 Indie 구독 및 발송 한도 가드레일 연동', detail: '초과 발송 전 사전 경고와 슬랙 자동 폴백을 제공합니다.', done: false },
      { id: 'k6', week: 2, category: '개발', title: 'URL 업타임 5분 주기 헬스체크(HTTP 200 감시) 추가', detail: '사이드프로젝트 서버 다운 시 1분 내 카톡으로 경고해 유지율을 높입니다.', done: false },
      { id: 'k7', week: 2, category: '런칭', title: 'npm 패키지(k-ping) 및 Next.js 스타터 연동 문서 작성', detail: '한국 개발자 검색 유입을 위한 한글 가이드를 공개합니다.', done: false },
      { id: 'k8', week: 2, category: '런칭', title: 'GeekNews Show HN 스타일 런칭 포스트 발행', detail: '"사이드프로젝트 결제 알림을 30초 만에 카톡으로 받는 도구"로 초기 개발자 200명 확보', done: false }
    ],
    launchChannels: ['GeekNews', '디스콰이엇', '개발자 오픈채팅/디스코드', '노코드 코리아 커뮤니티']
  },
  {
    id: 'k-academy-alimtalk-crm',
    slug: 'k-academy-alimtalk-crm',
    name: '소형 학원·필라테스 출결·수강료 카카오 알림톡 자동화 CRM',
    globalReference: 'Mindbody Lite / ClassBento',
    globalUrl: 'https://classbento.com',
    category: 'B2B SaaS',
    oneLiner: '1~2인 음악·미술·영어 교습소와 필라테스 스튜디오의 출결 체크, 수강료 납부 안내, 보강 예약을 카카오 알림톡 하나로 자동화',
    globalMrrUsd: 41000,
    globalMrrLabel: '$41K/mo',
    opportunityScore: 93,
    trendVelocity: 88,
    painClarity: 96,
    soloFeasibility: 89,
    krFitScore: 97,
    difficulty: '솔로 개발 2주',
    buildTime: '2주',
    competitionLevel: '낮음',
    monetizationModel: '매장당 월 구독 (₩29,000~₩59,000)',
    estKrMrrMinKrw: 4500000,
    estKrMrrMaxKrw: 14000000,
    krMonthlySearchVolume: 29500,
    isFeaturedFree: false,
    sourceChannel: 'IndieHackers · Naver Trends',
    publishedAt: '2026-12-27T07:00:00+09:00',
    tags: ['교습소', '필라테스', '알림톡', '수강료청구'],
    defaultPriceKrw: 35000,
    defaultTargetUsers: 200,
    whyNow: '전국 13만 개 소형 교습소·공방·필라테스 스튜디오는 기존 대형 학원 ERP가 너무 복잡하고 비싸 여전히 수기 엑셀과 원장 개인 카톡으로 미납 수강료를 독촉하고 있습니다.',
    globalProof: '영미권 버티컬 소형 스튜디오 전용 청구/예약 마이크로 SaaS들은 낮은 이탈률(월 2% 미만)로 $41K+ MRR을 안정적으로 유지합니다.',
    targetIcp: '원생 20~120명 규모의 1인 교습소, 보습/예체능 학원, 소형 필라테스/PT 스튜디오 원장님',
    krKeywords: [
      { keyword: '학원 출결 알림톡 무료', monthlyVolume: 12400, competition: '중간', cpcKrw: 1650 },
      { keyword: '교습소 수강료 결제링크', monthlyVolume: 7800, competition: '낮음', cpcKrw: 1120 },
      { keyword: '필라테스 회원권 만료 알림', monthlyVolume: 5900, competition: '낮음', cpcKrw: 980 },
      { keyword: '소형 학원 관리 프로그램 추천', monthlyVolume: 3400, competition: '중간', cpcKrw: 1380 }
    ],
    krCompetitionGap: {
      existingPlayers: ['통통통/아카2000(설치형·구식 UI)', '결제선생(결제 특화)', '바디코디(중대형 센터용 고가)'],
      gapSummary: '모바일 웹에서 5분 만에 세팅해 "출결 태블릿 + 만료 D-3 알림톡 + 비대면 카드결제 링크"를 한 번에 해결하는 초경량 도구가 부족합니다.',
      unfairAdvantage: '복잡한 설치 없이 원장님 폰에서 원생 명단 엑셀만 올리면 즉시 카카오 비대면 수강료 청구 링크와 자동 출결 알림이 작동'
    },
    krPaymentStrategy: {
      recommendedPg: '토스페이먼츠/페이앱 비대면 결제 링크 + 원장님 월 구독료 정기결제',
      pricingTiers: ['교습소 베이직 ₩29,000/월 (원생 80명)', '스튜디오 프로 ₩59,000/월 (무제한 + 보강예약)'],
      billingNotes: '수강료 비대면 결제 수수료는 학원 가맹점 직연동 구조를 취해 PG 재판매 리스크를 제거합니다.'
    },
    krRegulationCheck: {
      riskLevel: '보통',
      laws: ['학원법(수강료 게시 및 반환 기준)', '개인정보보호법(만 14세 미만 아동 법정대리인 동의)'],
      actionItems: ['학부모 동의 체크박스 링크를 최초 등록 알림톡에 포함', '수강료 결제 영수증에 교습소 사업자 정보 자동 표기']
    },
    checklist14d: [
      { id: 'a1', week: 1, category: '검증', title: '동네 교습소·필라테스 원장님 5명 인터뷰 및 청구 플로우 확인', detail: '가장 귀찮은 미납 안내와 보강 일정 조율 포인트를 확정합니다.', done: false },
      { id: 'a2', week: 1, category: '개발', title: '아이패드/공기계용 전화번호 뒤 4자리 출결 키오스크 화면 구현', detail: '입력 즉시 학부모에게 등·하원 알림톡을 전송합니다.', done: false },
      { id: 'a3', week: 1, category: '개발', title: '수강권 잔여 횟수/만료일 자동 차감 및 D-3 갱신 알림 구현', detail: '재등록률을 높이는 핵심 리텐션 기능입니다.', done: false },
      { id: 'a4', week: 1, category: '결제/법령', title: '학부모 개인정보 동의서 웹 링크 생성기 구현', detail: '종이 등록카드 없이 링크로 동의를 받습니다.', done: false },
      { id: 'a5', week: 2, category: '개발', title: '비대면 결제 링크 일괄 발송 & 미납자 자동 리마인더 구현', detail: '매월 1일 원클릭으로 미납 원생에게만 정중한 안내를 발송합니다.', done: false },
      { id: 'a6', week: 2, category: '결제/법령', title: '월 ₩29,000 구독 결제 및 현금영수증/세금계산서 연동', detail: '학원 경비 처리 증빙을 자동화합니다.', done: false },
      { id: 'a7', week: 2, category: '런칭', title: '네이버 블로그/원장님 카페용 "미납 수강료 0원 만들기" 가이드 발행', detail: '검색 유입형 콘텐츠로 체험 신청을 확보합니다.', done: false },
      { id: 'a8', week: 2, category: '런칭', title: '초기 파일럿 학원 10곳 무료 온보딩 & 추천인 1개월 무료 이벤트', detail: '지역 원장님 단톡방 입소문 루프를 설계합니다.', done: false }
    ],
    launchChannels: ['네이버 학원장 커뮤니티(학관노)', '필라테스 강사·원장 오픈채팅', '네이버 검색광고(롱테일)', '지역별 파일럿 추천']
  },
  {
    id: 'kr-b2b-proposal-track',
    slug: 'kr-b2b-proposal-track',
    name: '한글 B2B 제안서·견적서 열람 추적 & 전자승인 링크',
    globalReference: 'DocSend Micro / Qwilr',
    globalUrl: 'https://www.qwilr.com',
    category: '마테크/세일즈',
    oneLiner: 'PDF 제안서와 견적서를 웹 링크로 보내면 고객사가 어느 페이지(특히 가격표)를 몇 초 봤는지 카톡으로 알려주고 원클릭 견적 승인을 받는 도구',
    globalMrrUsd: 85000,
    globalMrrLabel: '$85K/mo',
    opportunityScore: 91,
    trendVelocity: 89,
    painClarity: 92,
    soloFeasibility: 90,
    krFitScore: 92,
    difficulty: '솔로 개발 2주',
    buildTime: '2주',
    competitionLevel: '낮음',
    monetizationModel: '시트당 월 구독 (₩25,000~₩69,000)',
    estKrMrrMinKrw: 3200000,
    estKrMrrMaxKrw: 9800000,
    krMonthlySearchVolume: 14100,
    isFeaturedFree: false,
    sourceChannel: 'Product Hunt · LinkedIn',
    publishedAt: '2026-12-26T07:00:00+09:00',
    tags: ['B2B세일즈', '제안서추적', '견적서', '에이전시'],
    defaultPriceKrw: 29000,
    defaultTargetUsers: 160,
    whyNow: '국내 웹·마케팅 에이전시와 B2B 스타트업은 여전히 무거운 PDF를 이메일로 보내고 회신만 기다립니다. DocSend는 영문 전용·고가($45+/월)이며 한국형 견적서(부가세 별도·법인인감) 포맷이 없습니다.',
    globalProof: 'DocSend와 Qwilr은 B2B 영업 제안서 열람 분석과 인터랙티브 견적서만으로 수백만 달러 ARR을 검증했습니다.',
    targetIcp: 'B2B 영업팀, 외주 개발/디자인/마케팅 에이전시, 초기 스타트업 IR 담당자',
    krKeywords: [
      { keyword: '제안서 열람 확인', monthlyVolume: 5100, competition: '공백', cpcKrw: 720 },
      { keyword: 'B2B 견적서 웹 링크', monthlyVolume: 3800, competition: '낮음', cpcKrw: 850 },
      { keyword: 'IR 자료 조회수 추적', monthlyVolume: 3200, competition: '공백', cpcKrw: 690 },
      { keyword: 'DocSend 한국어 대안', monthlyVolume: 2000, competition: '공백', cpcKrw: 540 }
    ],
    krCompetitionGap: {
      existingPlayers: ['DocSend(영문·비싼 달러 결제)', '모두싸인(계약서 서명 중심)', '구글 드라이브(페이지별 체류시간 미제공)'],
      gapSummary: '페이지별 체류시간 분석 + 워터마크 보안 + 한국형 견적서(공급가액/부가세 자동 계산 + 법인인감 도장) + 카톡 실시간 열람 알림의 결합이 비어 있습니다.',
      unfairAdvantage: '고객이 견적서 페이지를 2회 이상 열람하는 순간 영업 담당자에게 카톡 알림 발송 → 골든타임 팔로업'
    },
    krPaymentStrategy: {
      recommendedPg: '토스페이먼츠 법인카드 정기결제 + 전자세금계산서',
      pricingTiers: ['Solo ₩25,000/월 (문서 30개 + 열람 알림)', 'Agency ₩69,000/월 (커스텀 도메인 + 법인인감 견적서)'],
      billingNotes: '에이전시 대표 법인카드로 결제되므로 연간 결제 20% 할인 시 현금흐름 확보에 유리합니다.'
    },
    krRegulationCheck: {
      riskLevel: '낮음',
      laws: ['전자문서 및 전자거래 기본법(견적 합의 로그 보관)', '개인정보보호법(열람자 이메일 수집 시 고지)'],
      actionItems: ['열람자 이메일 게이트 사용 시 간단한 개인정보 수집 안내 문구 노출', '문서 만료일 설정 및 다운로드 차단 옵션 제공']
    },
    checklist14d: [
      { id: 'p1', week: 1, category: '개발', title: 'PDF 업로드 → 웹 뷰어 렌더링 & 페이지별 체류시간 트래킹 구현', detail: 'PDF.js 기반으로 페이지 전환과 체류 초를 정확히 기록합니다.', done: false },
      { id: 'p2', week: 1, category: '개발', title: '고객사별 전용 링크 + 비밀번호·워터마크 보안 옵션 구현', detail: '대외비 제안서 유출을 방지합니다.', done: false },
      { id: 'p3', week: 1, category: '개발', title: '한국형 인터랙티브 견적서(옵션 체크 + VAT 자동 합산) 빌더 제작', detail: '고객이 옵션을 선택하면 즉시 총액이 반영되고 승인 버튼을 누를 수 있습니다.', done: false },
      { id: 'p4', week: 1, category: '개발', title: '열람 즉시 슬랙·카톡 실시간 알림 연동', detail: '"OO기업 담당자가 7페이지(견적)를 1분 20초 열람 중" 알림을 보냅니다.', done: false },
      { id: 'p5', week: 2, category: '결제/법령', title: '승인 타임스탬프·IP 감사 로그 PDF 자동 생성', detail: '견적 승인 내역을 증빙용 PDF로 저장합니다.', done: false },
      { id: 'p6', week: 2, category: '결제/법령', title: '구독 플랜 및 커스텀 로고 브랜딩 잠금 해제 연동', detail: '무료 링크 하단 "Powered by" 배지로 바이럴 유입을 유도합니다.', done: false },
      { id: 'p7', week: 2, category: '런칭', title: '스타트업 IR 피치덱·에이전시 제안서 템플릿 5종 무료 제공', detail: '링크드인 코리아 바이럴용 리드 마그넷으로 활용합니다.', done: false },
      { id: 'p8', week: 2, category: '런칭', title: 'LinkedIn 코리아·디스콰이엇 B2B 세일즈 그룹 배포', detail: '에이전시 대표 20명에게 1개월 무료 코드 제공 후 후기 확보', done: false }
    ],
    launchChannels: ['LinkedIn 코리아', '디스콰이엇', 'B2B 세일즈 커뮤니티', '문서 하단 Powered-by 바이럴']
  },
  {
    id: 'kr-gov-grant-radar',
    slug: 'kr-gov-grant-radar',
    name: '정부지원사업(K-Startup·TIPS) 맞춤 공고 필터 & 합격 체크리스트',
    globalReference: 'Instrumentl / Grantable',
    globalUrl: 'https://www.instrumentl.com',
    category: 'AI 워크플로우',
    oneLiner: '기업마당·K-Startup·지자체 3,000+ 공고 중 우리 회사 업력·업종·지역에 맞는 지원금만 매일 필터링하고 PSST 사업계획서 목차별 근거를 점검',
    globalMrrUsd: 38000,
    globalMrrLabel: '$38K/mo',
    opportunityScore: 91,
    trendVelocity: 96,
    painClarity: 91,
    soloFeasibility: 88,
    krFitScore: 99,
    difficulty: '솔로 개발 2주',
    buildTime: '2주',
    competitionLevel: '낮음',
    monetizationModel: '연간/시즌 패스 + 월 구독 (₩29,000/월)',
    estKrMrrMinKrw: 3800000,
    estKrMrrMaxKrw: 12000000,
    krMonthlySearchVolume: 42000,
    isFeaturedFree: false,
    sourceChannel: 'Google Trends KR · GeekNews',
    publishedAt: '2026-12-25T07:00:00+09:00',
    tags: ['정부지원사업', '예비창업패키지', 'PSST', '공공API'],
    defaultPriceKrw: 29000,
    defaultTargetUsers: 210,
    whyNow: '매년 1~4월 예비/초기창업패키지·청창사·R&D 시즌에 검색량이 폭증하지만, 공고가 기업마당·K-Startup·테크노파크·지자체로 파편화돼 자격 요건 대조만 매주 수 시간이 걸립니다.',
    globalProof: 'Instrumentl과 Grantable은 보조금 매칭 + 신청서 작성 워크플로우만으로 연 수백만 달러 규모의 구독 시장을 만들었습니다.',
    targetIcp: '예비 창업자, 업력 3~7년 미만 스타트업 대표, 중소기업 R&D·경영지원 담당자, 창업 컨설턴트',
    krKeywords: [
      { keyword: '2026 정부지원사업 일정', monthlyVolume: 21500, competition: '높음', cpcKrw: 1320 },
      { keyword: '예비창업패키지 PSST 예시', monthlyVolume: 11800, competition: '중간', cpcKrw: 980 },
      { keyword: '우리회사 지원가능 정부지원금', monthlyVolume: 5600, competition: '낮음', cpcKrw: 1150 },
      { keyword: '초기창업패키지 가점 체크리스트', monthlyVolume: 3100, competition: '공백', cpcKrw: 640 }
    ],
    krCompetitionGap: {
      existingPlayers: ['기업마당/K-Startup(단순 게시판)', '정부지원금 알림 앱(광고 위주)', '컨설팅 업체(건당 수백만 원)'],
      gapSummary: '단순 공고 목록을 넘어 "우리 법인 프로필(업력·매출·소재지·벤처인증) 기반 적합도 점수 + 마감 캘린더 + PSST 평가표 자가진단"까지 묶은 깔끔한 SaaS가 부족합니다.',
      unfairAdvantage: '공공데이터포털(기업마당·창업진흥원) 공식 Open API로 매일 무료 수집 + PSST 심사기준 루브릭 기반 사업계획서 자가 채점'
    },
    krPaymentStrategy: {
      recommendedPg: '토스페이먼츠 시즌 패스(3개월/연간) + 월 구독',
      pricingTiers: ['무료 (주간 공고 요약)', '창업가 패스 ₩29,000/월 또는 ₩69,000/3개월', '컨설턴트/AC 플랜 ₩99,000/월 (포트폴리오 20사 일괄 매칭)'],
      billingNotes: '지원사업은 계절성(1~5월 집중)이 크므로 3개월 시즌 패스나 연간 구독을 기본 추천으로 두면 LTV가 2.4배 높아집니다.'
    },
    krRegulationCheck: {
      riskLevel: '낮음',
      laws: ['공공데이터 이용 허락 범위(출처 표기 의무)', '행정사법(대리 작성 금지 — 자가진단 및 정보 제공 도구로 명확화)'],
      actionItems: ['공공데이터 출처(기업마당·K-Startup) 명시 및 원문 공고 링크 필수 연결', '"대필/대리 신청 서비스가 아닌 자가 점검·공고 탐색 도구" 명확히 고지']
    },
    checklist14d: [
      { id: 'g1', week: 1, category: '개발', title: '공공데이터포털 기업마당·K-Startup Open API 연동 수집기 구축', detail: '매일 새벽 신규 공고와 첨부 요약 데이터를 자동 동기화합니다.', done: false },
      { id: 'g2', week: 1, category: '개발', title: '기업 프로필(업력·지역·업종·인증) 매칭 스코어링 엔진 개발', detail: '지원 불가 공고를 자동 제외하고 예상 지원금 규모순으로 정렬합니다.', done: false },
      { id: 'g3', week: 1, category: '개발', title: '마감 D-7 / D-3 캘린더 동기화 및 이메일 알림 구현', detail: '서류 준비 기간을 고려한 사전 리마인더를 제공합니다.', done: false },
      { id: 'g4', week: 1, category: '검증', title: '예창패·초창패 공식 평가표 기반 PSST 24항목 체크리스트 작성', detail: '문제인식·실현가능성·성장전략·팀구성별 누락 항목을 점검합니다.', done: false },
      { id: 'g5', week: 2, category: '개발', title: '가점(여성·청년·특허·벤처기업·소재지) 자동 계산기 추가', detail: '창업자들이 가장 헷갈리는 우대 가점을 한눈에 정리합니다.', done: false },
      { id: 'g6', week: 2, category: '결제/법령', title: '3개월 시즌 패스 & 월 구독 결제 연동', detail: '시즌성 이탈을 방어하는 3개월 패스를 대표 상품으로 배치합니다.', done: false },
      { id: 'g7', week: 2, category: '런칭', title: '2026 연간 정부지원사업 타임라인 무료 웹 시트 공개', detail: 'SNS 공유용 캘린더로 초기 창업자 트래픽을 유입합니다.', done: false },
      { id: 'g8', week: 2, category: '런칭', title: '창업 커뮤니티·디스콰이엇·대학 창업지원단 제휴 홍보', detail: '창업 보육센터 입주사 단체 할인 코드로 B2B 초기 매출을 만듭니다.', done: false }
    ],
    launchChannels: ['디스콰이엇', '네이버 창업 카페(아프니까 사장이다·스타트업 모임)', 'LinkedIn 코리아', '대학 창업지원단 제휴']
  },
  {
    id: 'toss-churn-recovery',
    slug: 'toss-churn-recovery',
    name: '토스페이먼츠·포트원 정기결제 실패(Dunning) 자동 복구 위젯',
    globalReference: 'Churnkey / Baremetrics Recover',
    globalUrl: 'https://churnkey.co',
    category: 'B2B SaaS',
    oneLiner: '한도 초과·카드 만료로 조용히 해지되는 국내 정기결제 실패 건을 카카오 알림톡 + 원클릭 카드 변경 링크로 자동 복구해 MRR 5~9%를 되살리는 툴',
    globalMrrUsd: 64000,
    globalMrrLabel: '$64K/mo',
    opportunityScore: 90,
    trendVelocity: 87,
    painClarity: 94,
    soloFeasibility: 88,
    krFitScore: 93,
    difficulty: '솔로 개발 2주',
    buildTime: '2주',
    competitionLevel: '공백',
    monetizationModel: '기본료 + 복구 매출 연동 (₩49,000~₩149,000)',
    estKrMrrMinKrw: 3900000,
    estKrMrrMaxKrw: 13000000,
    krMonthlySearchVolume: 6400,
    isFeaturedFree: false,
    sourceChannel: 'IndieHackers · Hacker News',
    publishedAt: '2026-12-24T07:00:00+09:00',
    tags: ['구독복구', 'Dunning', '토스페이먼츠', '리텐션'],
    defaultPriceKrw: 59000,
    defaultTargetUsers: 110,
    whyNow: 'Stripe 생태계에서는 Churnkey·Recover 같은 비자발적 이탈(Involuntary Churn) 복구 툴이 필수지만, 한국 구독 SaaS·멤버십·콘텐츠 플랫폼이 쓰는 토스페이먼츠·포트원에는 카톡 기반 자동 재결제·카드교체 플로우가 없습니다.',
    globalProof: 'Churnkey는 결제 실패 복구와 해지 방어 오퍼만으로 월 $64K+ MRR을 넘겼으며, ROI가 명확해 B2B 영업 전환율이 매우 높습니다.',
    targetIcp: '월 구독 매출 1,000만 원 이상인 국내 SaaS, 유료 뉴스레터, 온라인 클래스, 정기배송 커머스 운영팀',
    krKeywords: [
      { keyword: '정기결제 실패 재시도', monthlyVolume: 2600, competition: '공백', cpcKrw: 680 },
      { keyword: '구독 해지 방어 팝업', monthlyVolume: 1900, competition: '공백', cpcKrw: 740 },
      { keyword: '토스 빌링키 카드 변경', monthlyVolume: 1200, competition: '공백', cpcKrw: 520 },
      { keyword: 'SaaS 이탈률 줄이기', monthlyVolume: 700, competition: '낮음', cpcKrw: 810 }
    ],
    krCompetitionGap: {
      existingPlayers: ['Stripe Smart Retries(해외 전용)', '자체 개발(개발팀 리소스 부족으로 방치)'],
      gapSummary: '국내 PG 실패 사유(한도 초과, 분실 신고, 유효기간 만료)를 한글로 번역해 급여일(25일/1일)에 맞춰 자동 재시도하고, 10초 카드 교체 링크를 카톡으로 보내는 전문 도구가 없습니다.',
      unfairAdvantage: '"복구된 매출이 월 구독료보다 적으면 무료" ROI 보장 오퍼로 국내 SaaS 대표 설득 장벽을 0으로 낮춤'
    },
    krPaymentStrategy: {
      recommendedPg: '토스페이먼츠 B2B 정기결제',
      pricingTiers: ['Growth ₩49,000/월 (월 복구액 500만 원 이하)', 'Scale ₩149,000/월 (해지 방어 설문·일시정지 오퍼 포함)'],
      billingNotes: '카드 정보는 직접 저장하지 않고 고객사 PG 빌링키 재발급 플로우만 중계해 PCI-DSS 부담을 없앱니다.'
    },
    krRegulationCheck: {
      riskLevel: '보통',
      laws: ['전자금융거래법(카드 정보 미보관·PG 위탁 준수)', '전자상거래법(구독 해지 버튼 은폐·다크패턴 금지)'],
      actionItems: ['해지 방어 모달 제공 시에도 "즉시 해지" 버튼이 명확히 보이도록 공정위 다크패턴 가이드 준수', '결제 재시도 및 카드 교체 페이지에 고객사 공식 도메인/브랜드 표시']
    },
    checklist14d: [
      { id: 'c1', week: 1, category: '개발', title: '토스페이먼츠·포트원 결제 실패 웹훅 수신 & 사유 코드 한글 매핑', detail: '일시적 잔액부족과 영구 카드정지를 자동 구분합니다.', done: false },
      { id: 'c2', week: 1, category: '개발', title: '스마트 재시도 스케줄러(D+1, D+3, 급여일 25일) 구현', detail: '실패 유형별 최적 재결제 타이밍을 자동 설정합니다.', done: false },
      { id: 'c3', week: 1, category: '개발', title: '호스팅형 10초 카드 교체 미니페이지 & 카톡 알림톡 발송 연결', detail: '로그인 없이 토큰 링크로 안전하게 빌링키를 갱신합니다.', done: false },
      { id: 'c4', week: 1, category: '개발', title: '해지 방어 임베드 위젯(1개월 일시정지 / 30% 할인 오퍼) 구현', detail: '스크립트 1줄로 고객사 마이페이지에 삽입합니다.', done: false },
      { id: 'c5', week: 2, category: '개발', title: '복구된 매출(KRW) 실시간 ROI 대시보드 구축', detail: '고객사가 "이번 달 180만 원 복구"를 눈으로 보게 해 해지율을 0에 가깝게 만듭니다.', done: false },
      { id: 'c6', week: 2, category: '결제/법령', title: '공정위 다크패턴 준수 체크 및 고객사 웹훅 보안 서명 검증', detail: 'HMAC 서명 검증으로 안전한 API 연동을 보장합니다.', done: false },
      { id: 'c7', week: 2, category: '런칭', title: '국내 구독 SaaS·정기배송 30곳 대상 ROI 무료 진단 콜드메일', detail: '비자발적 이탈 손실 계산기 링크와 함께 1:1 데모를 제안합니다.', done: false },
      { id: 'c8', week: 2, category: '런칭', title: 'GeekNews·스타트업 대표 커뮤니티에 실제 복구율 케이스스터디 공개', detail: '파일럿 3곳의 평균 42% 복구 데이터를 공개해 인바운드 리드를 창출합니다.', done: false }
    ],
    launchChannels: ['국내 SaaS 파운더 커뮤니티', 'LinkedIn 코리아 콜드 아웃리치', '디스콰이엇', 'GeekNews']
  },
  {
    id: 'naver-place-seo-pulse',
    slug: 'naver-place-seo-pulse',
    name: '네이버 플레이스·배민 순위 변동 감지 & 경쟁사 키워드 브리핑',
    globalReference: 'BrightLocal',
    globalUrl: 'https://www.brightlocal.com',
    category: '마테크/세일즈',
    oneLiner: '오프라인 매장·병원·로컬 마케팅 대행사를 위해 네이버 플레이스 핵심 키워드 순위, 경쟁 매장 리뷰 변화, 유입 키워드를 매주 카톡 리포트로 자동 보고',
    globalMrrUsd: 74000,
    globalMrrLabel: '$74K/mo',
    opportunityScore: 90,
    trendVelocity: 91,
    painClarity: 93,
    soloFeasibility: 86,
    krFitScore: 98,
    difficulty: '솔로 개발 2주',
    buildTime: '2주',
    competitionLevel: '보통',
    monetizationModel: '매장/대행사 구독 (₩29,000~₩129,000)',
    estKrMrrMinKrw: 4000000,
    estKrMrrMaxKrw: 13500000,
    krMonthlySearchVolume: 33600,
    isFeaturedFree: false,
    sourceChannel: 'Google Trends KR · Naver',
    publishedAt: '2026-12-23T07:00:00+09:00',
    tags: ['네이버플레이스', '로컬SEO', '대행사리포트', '자영업'],
    defaultPriceKrw: 49000,
    defaultTargetUsers: 150,
    whyNow: '구글 마이비즈니스용 BrightLocal은 글로벌에서 $74K+ MRR을 기록하지만, 한국 로컬 비즈니스의 90%는 네이버 플레이스 순위에 매출이 직결되며 대행사들은 매주 수동 캡처 보고서에 시달립니다.',
    globalProof: 'BrightLocal은 로컬 검색 순위 추적과 화이트라벨 클라이언트 리포트 기능만으로 수천 개 대행사의 필수 SaaS가 됐습니다.',
    targetIcp: '로컬 마케팅 대행사, 병원/치과/미용실/프랜차이즈 마케팅 담당자, 다점포 자영업자',
    krKeywords: [
      { keyword: '네이버 플레이스 순위 조회', monthlyVolume: 18900, competition: '높음', cpcKrw: 1850 },
      { keyword: '플레이스 키워드 순위 추적', monthlyVolume: 8200, competition: '중간', cpcKrw: 1420 },
      { keyword: '병원 마케팅 보고서 자동화', monthlyVolume: 3900, competition: '공백', cpcKrw: 1180 },
      { keyword: '경쟁사 리뷰 분석 툴', monthlyVolume: 2600, competition: '낮음', cpcKrw: 940 }
    ],
    krCompetitionGap: {
      existingPlayers: ['단순 무료 순위 조회기(광고 과다·리포트 없음)', '블랙키위(블로그 SEO 중심)'],
      gapSummary: '대행사가 고객사 로고를 붙여 매주 월요일 PDF/링크로 자동 발송하는 "화이트라벨 로컬 SEO 리포트 + 급락 경보" 특화 SaaS가 비어 있습니다.',
      unfairAdvantage: '자영업자 개인(객단가 낮음) 대신 20~50개 매장을 관리하는 로컬 마케팅 대행사를 타겟팅해 객단가 ₩129,000+ 확보'
    },
    krPaymentStrategy: {
      recommendedPg: '토스페이먼츠 법인카드 정기결제',
      pricingTiers: ['단일 매장 ₩29,000/월', '대행사 프로 ₩129,000/월 (매장 30개 + 화이트라벨 PDF 리포트)'],
      billingNotes: '대행사 리포트 자동화 시간 절감(매장당 주 30분)으로 월 12.9만 원 결제가 매우 합리적으로 느껴집니다.'
    },
    krRegulationCheck: {
      riskLevel: '보통',
      laws: ['정보통신망법 및 서비스 이용약관(과도한 비인가 크롤링 지양)', '표시광고법(리뷰 조작 기능 배제)'],
      actionItems: ['네이버 공식 검색 API + 사용자 입력 지표/합법적 공개 메타데이터 중심으로 수집 설계', '어뷰징·트래픽 작업이 아닌 순수 분석/보고서 도구로 포지셔닝']
    },
    checklist14d: [
      { id: 'n1', week: 1, category: '검증', title: '로컬 마케팅 대행사 AE 5명 주간 보고서 포맷 수집', detail: '원장님·점주가 매주 보고 싶어하는 지표 6개를 확정합니다.', done: false },
      { id: 'n2', week: 1, category: '개발', title: '키워드별 순위 변동 추이 & 경쟁 매장 비교 대시보드 구현', detail: '지난주 대비 순위 등락과 리뷰 증가량을 시각화합니다.', done: false },
      { id: 'n3', week: 1, category: '개발', title: '화이트라벨 PDF/웹 공유 리포트 생성기 구현', detail: '대행사 로고와 담당자 코멘트가 포함된 깔끔한 리포트를 자동 생성합니다.', done: false },
      { id: 'n4', week: 1, category: '개발', title: '순위 5계단 이상 급락 시 즉시 슬랙/카톡 경보 구현', detail: '대행사가 고객사보다 먼저 대응할 수 있게 합니다.', done: false },
      { id: 'n5', week: 2, category: '개발', title: '리뷰 긍정/부정 키워드 워드클라우드 요약 추가', detail: '신규 리뷰에서 칭찬/불만 포인트를 자동 추출합니다.', done: false },
      { id: 'n6', week: 2, category: '결제/법령', title: '매장 수 구간별 구독 결제 및 세금계산서 연동', detail: '대행사 확장 시 매장 슬롯을 셀프 업그레이드하게 합니다.', done: false },
      { id: 'n7', week: 2, category: '런칭', title: '무료 "우리 매장 플레이스 건강검진" 1회 진단 툴 공개', detail: 'SEO 트래픽을 유료 구독으로 전환하는 퍼널을 구축합니다.', done: false },
      { id: 'n8', week: 2, category: '런칭', title: '마케팅 대행사·병원 마케터 오픈채팅에 자동 리포트 샘플 배포', detail: '초기 대행사 10곳 파일럿 온보딩을 진행합니다.', done: false }
    ],
    launchChannels: ['마케터 오픈채팅(아이보스)', '네이버 검색 SEO', '병원/프랜차이즈 마케팅 커뮤니티', 'LinkedIn 코리아']
  },
  {
    id: 'kr-privacy-policy-autopilot',
    slug: 'kr-privacy-policy-autopilot',
    name: '한국 개인정보처리방침·이용약관 자동 생성 & 개보법 개정 추적기',
    globalReference: 'Termly / Iubenda',
    globalUrl: 'https://termly.io',
    category: '운영/컴플라이언스',
    oneLiner: '국내 스타트업·SaaS·앱이 사용하는 SDK(GA4, 토스, 카카오, OpenAI 등)만 체크하면 최신 개인정보보호법 기준 처리방침 HTML/임베드를 자동 생성·업데이트',
    globalMrrUsd: 82000,
    globalMrrLabel: '$82K/mo',
    opportunityScore: 89,
    trendVelocity: 84,
    painClarity: 90,
    soloFeasibility: 94,
    krFitScore: 96,
    difficulty: '노코드/로코드',
    buildTime: '주말 (48시간 MVP)',
    competitionLevel: '공백',
    monetizationModel: '연간/월 구독 (₩15,000~₩49,000)',
    estKrMrrMinKrw: 2400000,
    estKrMrrMaxKrw: 7800000,
    krMonthlySearchVolume: 19600,
    isFeaturedFree: false,
    sourceChannel: 'Product Hunt · GeekNews',
    publishedAt: '2026-12-22T07:00:00+09:00',
    tags: ['개인정보처리방침', '개보법', '스타트업필수', '임베드위젯'],
    defaultPriceKrw: 19000,
    defaultTargetUsers: 190,
    whyNow: '개인정보보호위원회(개보위)의 국외 이전·처리위탁·라벨링(기호) 고지 규정이 매년 강화되는데, 대부분의 1인 개발자와 스타트업은 남의 사이트 약관을 복붙하다 과태료 리스크에 노출됩니다.',
    globalProof: 'Termly와 Iubenda는 "사용 중인 서드파티 체크 → 최신 법령 호스팅 약관 임베드" 모델만으로 월 $80K~$300K+ MRR을 달성했습니다.',
    targetIcp: '1인 개발자, 앱/웹 런칭 앞둔 초기 스타트업, 외주 개발 에이전시(납품 시 필수), 소규모 쇼핑몰',
    krKeywords: [
      { keyword: '개인정보처리방침 작성기', monthlyVolume: 9800, competition: '중간', cpcKrw: 620 },
      { keyword: '앱스토어 개인정보처리방침 URL', monthlyVolume: 5400, competition: '낮음', cpcKrw: 480 },
      { keyword: '국외이전 개인정보처리방침 예시', monthlyVolume: 2600, competition: '공백', cpcKrw: 590 },
      { keyword: '개인정보 라벨링 기호 생성', monthlyVolume: 1800, competition: '공백', cpcKrw: 430 }
    ],
    krCompetitionGap: {
      existingPlayers: ['개인정보포털 무료 작성지원(복잡한 UI·호스팅 없음)', '법무법인 자문(건당 150만 원+)'],
      gapSummary: 'Vercel/AWS/OpenAI/토스페이먼츠/GA4/카카오 로그인 등 한국 개발자가 실제 쓰는 스택을 체크하면 국외이전·위탁 표와 개보위 표준 라벨링 아이콘까지 자동 완성·호스팅해주는 서비스가 없습니다.',
      unfairAdvantage: '호스팅 URL + script 임베드를 제공해 개보법 개정 시 대시보드에서 버튼 한 번으로 약관 버전 이력(구버전 아카이브)까지 자동 관리'
    },
    krPaymentStrategy: {
      recommendedPg: '토스페이먼츠 연간 결제 중심 (₩120,000/년) + 월 ₩15,000',
      pricingTiers: ['무료 (기본 1개 텍스트 복사)', 'Startup ₩15,000/월 (호스팅 URL + 국외이전 표 + 개정 알림)', 'Agency ₩49,000/월 (클라이언트 20개 사이트 관리)'],
      billingNotes: '앱스토어/플레이스토어 심사 제출용 호스팅 URL 수요가 매우 높아 연간 결제로 자연스럽게 전환됩니다.'
    },
    krRegulationCheck: {
      riskLevel: '보통',
      laws: ['변호사법(개별 법률 자문이 아닌 표준 서식 자동화 도구 명시)', '개인정보보호법 및 개보위 작성지침'],
      actionItems: ['초기 표준 템플릿은 IT 전문 변호사 1회 감수를 거쳐 신뢰도 확보', '"법률 자문이 아닌 개보위 표준 지침 기반 작성 보조 툴" 면책 문구 명시']
    },
    checklist14d: [
      { id: 'pr1', week: 1, category: '검증', title: '개보위 최신 개인정보처리방침 작성지침 및 라벨링 14종 정리', detail: '국외이전, 제3자 제공, 처리위탁 필수 표기 항목을 구조화합니다.', done: false },
      { id: 'pr2', week: 1, category: '개발', title: '한국 SaaS 인기 서드파티 40종 DB(AWS·Vercel·토스·카카오·OpenAI 등) 구축', detail: '체크박스 선택만으로 위탁업체·국외이전 국가/항목 표가 자동 생성됩니다.', done: false },
      { id: 'pr3', week: 1, category: '개발', title: '호스팅 URL(/p/my-app) 및 버전별 변경 이력 아카이브 구현', detail: '개정 전/후 비교 보기 링크를 자동으로 유지합니다.', done: false },
      { id: 'pr4', week: 1, category: '개발', title: '개보위 표준 라벨링 아이콘 상단 요약 카드 자동 렌더링', detail: '모바일·앱스토어 심사 통과에 최적화된 깔끔한 디자인을 제공합니다.', done: false },
      { id: 'pr5', week: 2, category: '개발', title: '서비스 이용약관·마케팅 수신동의 체크박스 스니펫 생성기 추가', detail: '회원가입 폼에 바로 붙이는 React/HTML 코드를 제공합니다.', done: false },
      { id: 'pr6', week: 2, category: '결제/법령', title: '연간/월간 구독 결제 및 에이전시 멀티 프로젝트 플랜 연동', detail: '외주 에이전시가 납품 사이트마다 쓰는 B2B 수요를 공략합니다.', done: false },
      { id: 'pr7', week: 2, category: '런칭', title: '무료 "내 사이트 처리방침 과태료 리스크 진단" 체크 툴 공개', detail: 'URL 입력 시 누락 항목(라벨링·국외이전·고충처리부서)을 점검해줍니다.', done: false },
      { id: 'pr8', week: 2, category: '런칭', title: 'GeekNews·인디해커·외주 개발자 커뮤니티에 무료 진단 툴 배포', detail: '앱 런칭 직전 개발자들의 필수 북마크 도구로 자리잡습니다.', done: false }
    ],
    launchChannels: ['GeekNews', '디스콰이엇', 'iOS/안드로이드 개발자 커뮤니티', '구글/네이버 SEO']
  },
  {
    id: 'kr-freelance-contract-guard',
    slug: 'kr-freelance-contract-guard',
    name: '프리랜서·에이전시용 한글 표준계약서 + 잔금 에스크로 알림',
    globalReference: 'Bonsai Solo',
    globalUrl: 'https://www.hellobonsai.com',
    category: '운영/컴플라이언스',
    oneLiner: 'IT 프리랜서·1인 디자이너의 프로젝트 계약서, 수정 횟수 명시, 착수금·잔금 일정 및 원천징수(3.3%) 계산·청구 알림을 올인원으로 자동화',
    globalMrrUsd: 55000,
    globalMrrLabel: '$55K/mo',
    opportunityScore: 89,
    trendVelocity: 85,
    painClarity: 92,
    soloFeasibility: 91,
    krFitScore: 94,
    difficulty: '솔로 개발 2주',
    buildTime: '2주',
    competitionLevel: '낮음',
    monetizationModel: '프리랜서 월 구독 (₩14,900~₩29,000)',
    estKrMrrMinKrw: 2200000,
    estKrMrrMaxKrw: 7400000,
    krMonthlySearchVolume: 17300,
    isFeaturedFree: false,
    sourceChannel: 'IndieHackers · Disquiet',
    publishedAt: '2026-12-21T07:00:00+09:00',
    tags: ['프리랜서', '표준계약서', '원천징수3.3', '잔금독촉'],
    defaultPriceKrw: 14900,
    defaultTargetUsers: 230,
    whyNow: '크몽·숨고 수수료(15~20%)를 피해 직거래로 넘어오는 한국 IT·디자인 프리랜서가 늘고 있지만, 직거래 시 가장 큰 공포인 "무한 수정 요구와 잔금 미지급"을 막아주는 한국 특화 도구가 없습니다.',
    globalProof: 'Hello Bonsai는 프리랜서 계약·인보이스·시간추적 번들만으로 수천만 달러 규모로 성장했습니다.',
    targetIcp: '연매출 4,000만~2억 원 규모의 프리랜서 개발자, UI/UX 디자이너, 영상 편집자, 1~3인 부티크 스튜디오',
    krKeywords: [
      { keyword: '프리랜서 용역계약서 양식', monthlyVolume: 8900, competition: '중간', cpcKrw: 740 },
      { keyword: '프리랜서 3.3 계산기', monthlyVolume: 5200, competition: '낮음', cpcKrw: 520 },
      { keyword: '외주 잔금 미지급 대응', monthlyVolume: 2100, competition: '낮음', cpcKrw: 890 },
      { keyword: '디자인 수정 횟수 계약서', monthlyVolume: 1100, competition: '공백', cpcKrw: 430 }
    ],
    krCompetitionGap: {
      existingPlayers: ['모두싸인(범용 서명·프리랜서 워크플로우 부재)', '크몽(수수료 15~20%)'],
      gapSummary: '계약서 서명 이후 마일스톤(착수금 40% → 중간 30% → 잔금 30%) 일정에 맞춰 시스템이 대신 정중한 청구서·입금 확인 요청을 발송하는 도구가 없습니다.',
      unfairAdvantage: '프리랜서 본인이 직접 돈 달라고 말하기 껄끄러운 심리를 해결하는 "시스템 자동 청구 비서" 포지셔닝'
    },
    krPaymentStrategy: {
      recommendedPg: '토스페이먼츠 월 구독 + 선택형 클라이언트 카드결제 링크',
      pricingTiers: ['무료 (프로젝트 1건)', 'Pro ₩14,900/월 (무제한 계약·청구·3.3% 정산)', 'Studio ₩29,000/월 (팀원 3명 + 세금계산서 발행 연동)'],
      billingNotes: '크몽 수수료 1건만 아껴도 1년 치 구독료가 뽑히는 명확한 가격 앵커링이 가능합니다.'
    },
    krRegulationCheck: {
      riskLevel: '낮음',
      laws: ['전자서명법(간편 전자서명 효력 및 감사추적증명서)', '소득세법(사업소득 3.3% 원천징수 안내)'],
      actionItems: ['문체부·과기정통부 공개 표준계약서를 베이스로 수정 횟수/저작권 귀속 옵션 제공', '실제 자금 예치(에스크로) 대신 1단계에서는 마일스톤 청구·입금 확인 자동화로 전자금융업 등록 부담 회피']
    },
    checklist14d: [
      { id: 'f1', week: 1, category: '검증', title: '개발·디자인·영상 분야별 직거래 표준계약서 핵심 조항 10개 정리', detail: '수정 횟수 제한, 검수 기간(7일 미응답 시 자동 승인), 저작권 이전 시점을 포함합니다.', done: false },
      { id: 'f2', week: 1, category: '개발', title: '3분 계약서 마법사 & 링크 기반 간편 전자서명 구현', detail: '클라이언트가 회원가입 없이 30초 만에 서명할 수 있게 합니다.', done: false },
      { id: 'f3', week: 1, category: '개발', title: '3.3% 원천징수 / VAT 10% 자동 계산 인보이스 생성기 구현', detail: '개인/간이/일반과세자 유형에 맞춰 입금액을 자동 산출합니다.', done: false },
      { id: 'f4', week: 1, category: '개발', title: '마일스톤별 자동 청구 이메일·카톡 알림 스케줄러 개발', detail: '잔금 기한 D-3, 당일, D+3 정중한 시스템 알림을 발송합니다.', done: false },
      { id: 'f5', week: 2, category: '개발', title: '수정 요청 카운터(예: 2/3회 사용) 클라이언트 공유 포털 추가', detail: '추가 수정 시 자동 추가견적 안내를 띄워 스코프 크립을 막습니다.', done: false },
      { id: 'f6', week: 2, category: '결제/법령', title: '감사추적증명서 PDF 및 월 ₩14,900 구독 결제 연동', detail: '계약 완료 시 양측에 서명본 PDF를 자동 이메일 발송합니다.', done: false },
      { id: 'f7', week: 2, category: '런칭', title: '무료 "프리랜서 3.3% vs 법인 세금·견적 계산기" 웹 툴 공개', detail: '검색 유입과 북마크 트래픽을 확보합니다.', done: false },
      { id: 'f8', week: 2, category: '런칭', title: '프리랜서 개발자·디자이너 커뮤니티(서핏·디스콰이엇·오픈채팅) 런칭', detail: '직거래 경험담 스레드와 함께 초기 100명 무료 체험을 모집합니다.', done: false }
    ],
    launchChannels: ['디스콰이엇', '서핏/디자이너 커뮤니티', '개발자 프리랜서 오픈채팅', '네이버 검색 SEO']
  },
  {
    id: 'kr-changelog-widget',
    slug: 'kr-changelog-widget',
    name: '한국어 제품 업데이트(체인지로그)·고객 피드백 보드 위젯',
    globalReference: 'Featurebase / Canny',
    globalUrl: 'https://featurebase.app',
    category: 'DevTools',
    oneLiner: '국내 SaaS·웹앱에 1줄 스크립트로 붙이는 한국어 고객 기능요청 투표 보드, 공개 로드맵, 인앱 업데이트 알림 배지(체인지로그)',
    globalMrrUsd: 52000,
    globalMrrLabel: '$52K/mo',
    opportunityScore: 88,
    trendVelocity: 86,
    painClarity: 87,
    soloFeasibility: 95,
    krFitScore: 90,
    difficulty: '노코드/로코드',
    buildTime: '주말 (48시간 MVP)',
    competitionLevel: '공백',
    monetizationModel: 'SaaS 팀 구독 (₩19,000~₩59,000)',
    estKrMrrMinKrw: 1800000,
    estKrMrrMaxKrw: 5800000,
    krMonthlySearchVolume: 5200,
    isFeaturedFree: false,
    sourceChannel: 'Product Hunt · GitHub',
    publishedAt: '2026-12-20T07:00:00+09:00',
    tags: ['피드백보드', '체인지로그', 'SaaS위젯', 'PM도구'],
    defaultPriceKrw: 24000,
    defaultTargetUsers: 140,
    whyNow: 'Canny($79+/월)와 Featurebase는 비싸고 한국어 UX·카카오 로그인·노션 연동이 어색해, 국내 스타트업 PM들은 여전히 구글폼과 노션 페이지로 고객 피드백을 수동 관리합니다.',
    globalProof: 'Featurebase는 2인 팀으로 Canny의 경량 대안을 만들어 월 $52K+ MRR에 도달했습니다.',
    targetIcp: '국내 B2B/B2C SaaS PM, 1인 SaaS 메이커, 프로덕트 스튜디오',
    krKeywords: [
      { keyword: '고객 피드백 보드 툴', monthlyVolume: 1800, competition: '공백', cpcKrw: 510 },
      { keyword: '체인지로그 위젯', monthlyVolume: 1400, competition: '공백', cpcKrw: 420 },
      { keyword: 'Canny 한국어 대안', monthlyVolume: 1100, competition: '공백', cpcKrw: 380 },
      { keyword: 'SaaS 공개 로드맵 만들기', monthlyVolume: 900, competition: '공백', cpcKrw: 460 }
    ],
    krCompetitionGap: {
      existingPlayers: ['Canny(월 $79~·영문)', '채널톡(1:1 상담 중심·투표/로드맵 부재)', '노션 공개 페이지(투표·상태변경 알림 불가)'],
      gapSummary: '국내 고객이 별도 회원가입 없이 SSO 또는 카카오/구글 1클릭으로 기능 투표하고, 상태가 "출시 완료"로 바뀌면 자동 알림을 받는 한국어 네이티브 위젯이 없습니다.',
      unfairAdvantage: '채널톡·슬랙·리니어·노션 양방향 연동 + 한국어 릴리즈노트 AI 다듬기 기능 내장'
    },
    krPaymentStrategy: {
      recommendedPg: '토스페이먼츠 정기결제',
      pricingTiers: ['무료 (피드백 50건 + 브랜딩 배지)', 'Startup ₩19,000/월 (커스텀 도메인 + 인앱 위젯)', 'Growth ₩59,000/월 (SSO + Linear/Notion 동기화)'],
      billingNotes: '무료 위젯 하단의 "Powered by" 배지가 SaaS → SaaS로 자연 확산되는 PLG 구조입니다.'
    },
    krRegulationCheck: {
      riskLevel: '낮음',
      laws: ['개인정보보호법(투표자 이메일 최소 수집)'],
      actionItems: ['고객사 SSO 토큰 연동으로 불필요한 이중 계정 생성 최소화', '스팸/욕설 필터링 및 관리자 승인 모드 제공']
    },
    checklist14d: [
      { id: 'ch1', week: 1, category: '개발', title: '공개 피드백 보드(투표·댓글·상태 태그) 및 커스텀 서브도메인 구축', detail: '계획중·개발중·출시완료 칸반 뷰를 제공합니다.', done: false },
      { id: 'ch2', week: 1, category: '개발', title: '1줄 스크립트 인앱 체인지로그 팝오버 위젯(Shadow DOM) 구현', detail: '새 업데이트 시 빨간 배지로 사용자 참여를 유도합니다.', done: false },
      { id: 'ch3', week: 1, category: '개발', title: '상태 변경 시 투표자 자동 이메일/웹훅 알림 구현', detail: '"요청하신 기능이 출시되었습니다" 자동 발송으로 고객 감동을 만듭니다.', done: false },
      { id: 'ch4', week: 1, category: '개발', title: '슬랙 신규 피드백 알림 & 노션 DB 동기화 연동', detail: '한국 PM 팀의 기존 워크플로우에 매끄럽게 녹아듭니다.', done: false },
      { id: 'ch5', week: 2, category: '개발', title: 'GitHub PR/커밋 기반 한국어 체인지로그 초안 생성기 추가', detail: '개발자 커밋 메시지를 고객 친화적 한국어 공지로 변환합니다.', done: false },
      { id: 'ch6', week: 2, category: '결제/법령', title: '브랜딩 제거 & 커스텀 도메인 Pro 구독 결제 연결', detail: '월 ₩19,000 플랜과 연간 2개월 무료 옵션을 제공합니다.', done: false },
      { id: 'ch7', week: 2, category: '런칭', title: '자사 제품 로드맵을 직접 위젯으로 띄워 라이브 데모 제공', detail: '방문자가 직접 투표하며 제품 완성도를 체감하게 합니다.', done: false },
      { id: 'ch8', week: 2, category: '런칭', title: '디스콰이엇·프로덕트 매니저 커뮤니티·GeekNews 런칭', detail: '초기 한국 SaaS 30팀에 평생 50% 얼리버드 오퍼로 Powered-by 배지를 확산합니다.', done: false }
    ],
    launchChannels: ['디스콰이엇', 'GeekNews', 'PM/PO 오픈채팅', '위젯 Powered-by PLG 루프']
  },
  {
    id: 'korean-meeting-crm-sync',
    slug: 'korean-meeting-crm-sync',
    name: '한국어 영업 미팅 녹취록 → 노션·슬랙·CRM 자동 구조화 파이프',
    globalReference: 'Fathom / Fireflies Niche',
    globalUrl: 'https://fathom.video',
    category: 'AI 워크플로우',
    oneLiner: '클로바노트·Zoom·Google Meet 한국어 미팅 녹음 파일을 올리면 B2B 영업 프레임워크(BANT/MEDDIC)로 요약해 노션 DB·슬랙·세일즈맵에 자동 기입',
    globalMrrUsd: 95000,
    globalMrrLabel: '$95K/mo',
    opportunityScore: 87,
    trendVelocity: 93,
    painClarity: 88,
    soloFeasibility: 84,
    krFitScore: 91,
    difficulty: '솔로 개발 2주',
    buildTime: '2~3주',
    competitionLevel: '보통',
    monetizationModel: '시트당 월 구독 (₩25,000~₩49,000)',
    estKrMrrMinKrw: 3100000,
    estKrMrrMaxKrw: 9500000,
    krMonthlySearchVolume: 15800,
    isFeaturedFree: false,
    sourceChannel: 'Product Hunt · HN',
    publishedAt: '2026-12-19T07:00:00+09:00',
    tags: ['클로바노트연동', '영업자동화', '노션CRM', 'AI회의록'],
    defaultPriceKrw: 29000,
    defaultTargetUsers: 160,
    whyNow: '한국 영업팀은 이미 클로바노트나 다글로로 녹취를 뜨지만, 그 텍스트를 다시 노션 CRM·슬랙·팔로업 메일로 옮겨 적는 수작업에 미팅당 20분을 씁니다.',
    globalProof: 'Fathom과 영업 특화 미팅 인텔리전스 도구들은 단순 전사를 넘어 "CRM 필드 자동 입력 + 팔로업 메일 초안"으로 $95K+ MRR을 돌파했습니다.',
    targetIcp: 'B2B 스타트업 영업(AE/SDR)팀, 채용 헤드헌터, 컨설팅/에이전시 PM',
    krKeywords: [
      { keyword: '클로바노트 노션 자동화', monthlyVolume: 6400, competition: '낮음', cpcKrw: 780 },
      { keyword: '영업 미팅 요약 AI', monthlyVolume: 4200, competition: '낮음', cpcKrw: 920 },
      { keyword: '회의록 CRM 자동 입력', monthlyVolume: 2900, competition: '공백', cpcKrw: 640 },
      { keyword: 'B2B 미팅 팔로업 메일 자동화', monthlyVolume: 2300, competition: '공백', cpcKrw: 580 }
    ],
    krCompetitionGap: {
      existingPlayers: ['클로바노트(전사·단순 요약 중심)', '티로/다글로(범용 녹취)', 'Gong(엔터프라이즈 초고가)'],
      gapSummary: '클로바노트 TXT/오디오를 붙여넣거나 Meet 봇을 연결하면 "예산·의사결정권자·일정·반대의견·다음 액션"을 노션/세일즈맵/허브스팟 필드에 자동 매핑하는 후처리 파이프가 비어 있습니다.',
      unfairAdvantage: '음성인식(STT) 자체 경쟁을 피하고, 한국인이 이미 쓰는 클로바노트/다글로 텍스트 입력 + 노션/슬랙/CRM 자동 구조화에 100% 집중'
    },
    krPaymentStrategy: {
      recommendedPg: '토스페이먼츠 팀 시트 구독',
      pricingTiers: ['Solo AE ₩19,000/월 (월 40회 구조화)', 'Sales Team ₩39,000/시트 (노션·허브스팟·세일즈맵 양방향 동기화)'],
      billingNotes: '영업팀장 법인카드로 팀 단위(5~15시트) 도입이 많아 객단가가 빠르게 올라갑니다.'
    },
    krRegulationCheck: {
      riskLevel: '보통',
      laws: ['통신비밀보호법(당사자 간 녹음 적법성 안내)', '개인정보보호법(AI 학습 미사용 API 계약 명시)'],
      actionItems: ['Zero-Data-Retention API 옵션 사용 및 미팅 원문 30일 자동 파기 옵션 제공', '녹음 시 상대방 사전 고지 가이드 팝업 제공']
    },
    checklist14d: [
      { id: 'm1', week: 1, category: '개발', title: '클로바노트 텍스트/음성 업로드 → BANT 영업 카드 자동 추출 엔진 구축', detail: '예산·권한·니즈·타임라인과 고객 반대의견을 구조화 JSON으로 추출합니다.', done: false },
      { id: 'm2', week: 1, category: '개발', title: '노션 데이터베이스 OAuth 연동 및 원클릭 행(Row) 생성 구현', detail: '한국 스타트업이 가장 많이 쓰는 노션 영업 파이프라인에 즉시 저장합니다.', done: false },
      { id: 'm3', week: 1, category: '개발', title: '미팅 종료 1분 내 보낼 한국어 팔로업 이메일 초안 생성기 구현', detail: '약속한 자료·다음 미팅 일정을 반영한 격식체 메일을 생성합니다.', done: false },
      { id: 'm4', week: 1, category: '개발', title: '슬랙 영업 채널 주간 미팅 인사이트 요약 봇 연결', detail: '이번 주 고객들이 가장 많이 제기한 가격/기능 반대의견 TOP 3를 정리합니다.', done: false },
      { id: 'm5', week: 2, category: '개발', title: '채용 면접·고객 인터뷰 템플릿 프리셋 2종 추가', detail: '영업 외 PM/HR 팀으로도 확장 가능하게 만듭니다.', done: false },
      { id: 'm6', week: 2, category: '결제/법령', title: '원문 자동 삭제 보안 설정 및 시트당 구독 결제 연동', detail: '기업 보안 검토 통과용 데이터 미학습 보증 페이지를 작성합니다.', done: false },
      { id: 'm7', week: 2, category: '런칭', title: '무료 "클로바노트 → 노션 영업 CRM" 템플릿 배포', detail: '노션 템플릿 마켓과 링크드인에서 리드를 확보합니다.', done: false },
      { id: 'm8', week: 2, category: '런칭', title: 'B2B 세일즈 오픈채팅·링크드인 코리아 30초 시연 영상 공개', detail: '초기 스타트업 영업팀 10곳 파일럿을 모집합니다.', done: false }
    ],
    launchChannels: ['LinkedIn 코리아', 'B2B 세일즈 커뮤니티', '노션 한국 사용자 모임', '디스콰이엇']
  },
  {
    id: 'youtube-kr-shorts-repurpose',
    slug: 'youtube-kr-shorts-repurpose',
    name: '한국어 팟캐스트·웨비나 → 릴스/쇼츠 자막·뉴스레터 원클릭 변환기',
    globalReference: 'Castmagic / OpusClip Niche',
    globalUrl: 'https://www.castmagic.io',
    category: '커머스/크리에이터',
    oneLiner: '1시간짜리 한국어 유튜브·웨비나·강의 링크를 넣으면 쇼츠 하이라이트 타임스탬프, 한국식 예능/정보 자막, 블로그·스레드·링크드인 글 5종을 동시 생성',
    globalMrrUsd: 78000,
    globalMrrLabel: '$78K/mo',
    opportunityScore: 86,
    trendVelocity: 92,
    painClarity: 85,
    soloFeasibility: 87,
    krFitScore: 89,
    difficulty: '솔로 개발 2주',
    buildTime: '2주',
    competitionLevel: '보통',
    monetizationModel: '크리에이터 월 구독 (₩19,000~₩49,000)',
    estKrMrrMinKrw: 2500000,
    estKrMrrMaxKrw: 8200000,
    krMonthlySearchVolume: 21400,
    isFeaturedFree: false,
    sourceChannel: 'Product Hunt · YouTube KR',
    publishedAt: '2026-12-18T07:00:00+09:00',
    tags: ['콘텐츠재가공', '유튜브쇼츠', '스레드', '크리에이터'],
    defaultPriceKrw: 25000,
    defaultTargetUsers: 170,
    whyNow: '국내 지식 크리에이터·1인 강사·B2B 웨비나 팀은 유튜브·네이버 블로그·스레드·링크드인을 동시에 운영해야 하지만, 해외 툴(Castmagic)은 한국어 띄어쓰기·구어체·네이버 블로그 SEO 문법을 전혀 이해하지 못합니다.',
    globalProof: 'Castmagic은 팟캐스트·유튜브 오디오 1개에서 쇼노트·트윗·뉴스레터를 뽑아주는 모델로 1년 만에 $78K+ MRR을 달성했습니다.',
    targetIcp: '지식/비즈니스 유튜버, 온라인 클래스 강사, B2B 웨비나 마케터, 1인 퍼스널 브랜딩 운영자',
    krKeywords: [
      { keyword: '유튜브 블로그 자동 변환', monthlyVolume: 9200, competition: '중간', cpcKrw: 860 },
      { keyword: '유튜브 쇼츠 대본 추출', monthlyVolume: 6100, competition: '낮음', cpcKrw: 640 },
      { keyword: '영상 텍스트 요약 스레드', monthlyVolume: 3800, competition: '낮음', cpcKrw: 520 },
      { keyword: '웨비나 콘텐츠 재가공 AI', monthlyVolume: 2300, competition: '공백', cpcKrw: 690 }
    ],
    krCompetitionGap: {
      existingPlayers: ['Castmagic(영문 중심·네이버 블로그/스레드 문법 미지원)', '브루/캡컷(영상 편집 중심·멀티채널 글 생성 부재)'],
      gapSummary: '한국 고유 플랫폼 문법(네이버 블로그 체류시간 구조, 스레드(Threads) 짧은 훅 문체, 링크드인 코리아 인사이트 포맷, 뉴스레터)을 한 번에 뽑아주는 도구가 비어 있습니다.',
      unfairAdvantage: '내 기존 블로그/스레드 글 3편을 넣으면 본인 고유 말투를 학습해 "AI 티 안 나는" 멀티채널 패키지 5종을 1분 만에 생성'
    },
    krPaymentStrategy: {
      recommendedPg: '토스페이먼츠 카드 정기결제',
      pricingTiers: ['Creator ₩19,000/월 (월 300분 처리)', 'Agency/Team ₩49,000/월 (월 1,200분 + 브랜드 톤 프리셋 5개)'],
      billingNotes: '유튜브 URL만 입력해 첫 1회 무료 체험을 주면 결과물 퀄리티를 보고 즉시 전환됩니다.'
    },
    krRegulationCheck: {
      riskLevel: '낮음',
      laws: ['저작권법(본인 소유 영상·허가된 콘텐츠 변환 원칙 고지)'],
      actionItems: ['타인 저작물 무단 복제 방지를 위한 이용약관 고지 및 본인 채널/파일 업로드 권장 UX 구성']
    },
    checklist14d: [
      { id: 'y1', week: 1, category: '개발', title: '유튜브 자막/오디오 추출 + 한국어 화자/문단 정제 파이프라인 구현', detail: '불필요한 추임새를 제거하고 핵심 논지 단위로 분할합니다.', done: false },
      { id: 'y2', week: 1, category: '개발', title: '한국 4대 채널(네이버 블로그·스레드·링크드인·쇼츠 대본) 전용 프롬프트 팩 구축', detail: '각 플랫폼 알고리즘에 맞는 글자 수와 훅 구조를 적용합니다.', done: false },
      { id: 'y3', week: 1, category: '개발', title: '내 말투(Tone of Voice) 샘플 3개 학습·저장 기능 구현', detail: '천편일률적인 AI 말투를 제거해 유료 유지율을 높입니다.', done: false },
      { id: 'y4', week: 1, category: '개발', title: '쇼츠 하이라이트 구간(시작~종료 초) 및 SRT 자막 파일 내보내기', detail: '편집자에게 바로 넘길 수 있는 타임코드 시트를 제공합니다.', done: false },
      { id: 'y5', week: 2, category: '개발', title: '유튜브 신규 영상 업로드 감지 자동 재가공 워크플로우 추가', detail: '새 영상이 올라오면 자동으로 초안 패키지가 이메일로 도착합니다.', done: false },
      { id: 'y6', week: 2, category: '결제/법령', title: '분 단위 크레딧 차감 및 월 ₩19,000 구독 결제 연결', detail: '무료 15분 체험 후 즉시 업그레이드 플로우를 연결합니다.', done: false },
      { id: 'y7', week: 2, category: '런칭', title: '인기 테크/비즈니스 강연 1편 재가공 비포/애프터 쇼케이스 제작', detail: '스레드와 링크드인에서 바이럴될 실전 결과물을 공개합니다.', done: false },
      { id: 'y8', week: 2, category: '런칭', title: '스레드 크리에이터·1인 지식창업가 커뮤니티 론칭 및 제휴', detail: '구독자 1만+ 크리에이터 10명에게 무료 프로 계정을 제공합니다.', done: false }
    ],
    launchChannels: ['스레드(Threads) 코리아', 'LinkedIn 코리아', '유튜버·강사 커뮤니티', '디스콰이엇']
  },
  {
    id: 'api-cost-guard-kr',
    slug: 'api-cost-guard-kr',
    name: 'OpenAI·Claude API 팀별 토큰 예산 캡 & 원화(KRW) 청구서 리포트',
    globalReference: 'Helicone / Portkey Solo',
    globalUrl: 'https://www.helicone.ai',
    category: 'DevTools',
    oneLiner: '국내 AI 스타트업·에이전시가 쓰는 OpenAI·Anthropic·Gemini API 비용을 실시간 원화(KRW) 환율로 집계하고 프로젝트별 일일 한도 초과 시 카톡 경보·자동 차단',
    globalMrrUsd: 31000,
    globalMrrLabel: '$31K/mo',
    opportunityScore: 85,
    trendVelocity: 94,
    painClarity: 83,
    soloFeasibility: 89,
    krFitScore: 88,
    difficulty: '솔로 개발 2주',
    buildTime: '2주',
    competitionLevel: '공백',
    monetizationModel: '팀 구독 (₩29,000~₩79,000)',
    estKrMrrMinKrw: 2100000,
    estKrMrrMaxKrw: 6900000,
    krMonthlySearchVolume: 7600,
    isFeaturedFree: false,
    sourceChannel: 'GitHub Trending · Hacker News',
    publishedAt: '2026-12-17T07:00:00+09:00',
    tags: ['LLM비용관리', 'API프록시', '원화청구서', 'AI스타트업'],
    defaultPriceKrw: 39000,
    defaultTargetUsers: 120,
    whyNow: '국내 AI 에이전트·외주 개발팀이 클라이언트별로 API 키를 쪼개 쓰면서 무한 루프로 밤새 수백만 원이 터지거나, 매달 말 달러 청구서를 원화 프로젝트별로 수동 정산하는 고통이 커지고 있습니다.',
    globalProof: 'Helicone과 Portkey는 Base URL 한 줄만 바꾸는 경량 LLM 게이트웨이·비용 분석으로 수천 팀을 확보해 $31K+ MRR을 넘겼습니다.',
    targetIcp: 'AI 기능 탑재 스타트업 CTO, AI 외주 개발 에이전시, 기업 내 AI TF 팀장',
    krKeywords: [
      { keyword: 'OpenAI API 비용 제한', monthlyVolume: 3400, competition: '낮음', cpcKrw: 620 },
      { keyword: 'Claude API 요금 계산기', monthlyVolume: 2100, competition: '낮음', cpcKrw: 490 },
      { keyword: 'AI API 비용 폭탄 방지', monthlyVolume: 1300, competition: '공백', cpcKrw: 540 },
      { keyword: 'LLM 토큰 모니터링 한국어', monthlyVolume: 800, competition: '공백', cpcKrw: 410 }
    ],
    krCompetitionGap: {
      existingPlayers: ['Helicone/Langfuse(영문·원화 환율/프로젝트 청구서 없음)', '각 사 콘솔(통합 대시보드·일일 하드캡 부재)'],
      gapSummary: 'OpenAI·Claude·Gemini를 한 화면에서 원화(KRW)로 합산하고, 클라이언트/프로젝트별 마진율 계산 + 이상 급증 카톡 알림 + 원화 정산 PDF를 뽑아주는 한국 팀 특화 도구가 없습니다.',
      unfairAdvantage: '에이전시가 클라이언트에게 매달 청구할 "AI API 실비 사용 내역서(KRW)" PDF 원클릭 발급 기능으로 B2B 락인'
    },
    krPaymentStrategy: {
      recommendedPg: '토스페이먼츠 법인카드 정기결제',
      pricingTiers: ['Indie 무료 (월 10만 요청)', 'Team ₩29,000/월 (하드 예산 캡 + 카톡 알림)', 'Agency ₩79,000/월 (클라이언트별 원화 정산 PDF + 마크업 계산)'],
      billingNotes: 'API 비용 사고 1번만 막아도 수년 치 구독료를 회수하므로 CTO/팀장 결재가 매우 빠릅니다.'
    },
    krRegulationCheck: {
      riskLevel: '낮음',
      laws: ['개인정보보호법(프롬프트 본문 미저장 메타데이터 전용 로깅 옵션)'],
      actionItems: ['기본 설정을 "토큰 수·모델·비용·지연시간만 저장(프롬프트 원문 저장 OFF)"으로 두어 기업 보안 우려 해소']
    },
    checklist14d: [
      { id: 'ai1', week: 1, category: '개발', title: 'Base URL 1줄 교체형 경량 프록시(OpenAI·Anthropic·Gemini) 구축', detail: '응답 지연 15ms 이하로 토큰 사용량만 비동기 집계합니다.', done: false },
      { id: 'ai2', week: 1, category: '개발', title: '실시간 환율 반영 원화(KRW) 비용 대시보드 & 모델별 단가표 유지', detail: '프로젝트·사용자·기능 태그별 원화 지출을 시각화합니다.', done: false },
      { id: 'ai3', week: 1, category: '개발', title: '일일/월간 예산 80% 경고(카톡/슬랙) 및 100% 하드캡 차단 구현', detail: '새벽 무한 루프 과금 폭탄을 원천 봉쇄합니다.', done: false },
      { id: 'ai4', week: 1, category: '개발', title: '프롬프트 미저장(Privacy-First) 모드 기본 활성화', detail: '민감한 기업 데이터가 프록시 DB에 남지 않게 보장합니다.', done: false },
      { id: 'ai5', week: 2, category: '개발', title: '클라이언트 청구용 월간 AI 실비 정산서(KRW PDF) 생성기 추가', detail: 'AI 외주 에이전시의 정산 시간을 0으로 줄입니다.', done: false },
      { id: 'ai6', week: 2, category: '결제/법령', title: '팀/에이전시 구독 결제 및 세금계산서 연동', detail: '법인카드 결제와 월말 증빙 발송을 자동화합니다.', done: false },
      { id: 'ai7', week: 2, category: '런칭', title: '무료 "한국어 토큰 기준 LLM 모델별 원화 비용 비교 계산기" 공개', detail: '한국어 토큰화 효율 차이를 반영한 실전 계산기로 개발자 트래픽을 확보합니다.', done: false },
      { id: 'ai8', week: 2, category: '런칭', title: 'GeekNews·AI 개발자 커뮤니티에 프록시 벤치마크 & 계산기 공유', detail: '초기 AI 스타트업 20팀 도입을 달성합니다.', done: false }
    ],
    launchChannels: ['GeekNews', 'AI 개발자 오픈채팅/디스코드', 'LinkedIn 코리아 CTO 네트워크', 'GitHub 오픈소스 SDK']
  },
  {
    id: 'kr-hr-onboarding-kit',
    slug: 'kr-hr-onboarding-kit',
    name: '5~30인 스타트업 입사 서류·4대보험·근로계약 원클릭 온보딩 키트',
    globalReference: 'Talmundo Lite / Rippling Micro',
    globalUrl: 'https://www.rippling.com',
    category: '운영/컴플라이언스',
    oneLiner: 'HR 전담자가 없는 소규모 법인이 신규 입사자 1명 뽑을 때마다 반복하는 근로계약서·보안서약서·초본/통장사본 수거·세무사 4대보험 전달을 링크 하나로 5분 컷',
    globalMrrUsd: 44000,
    globalMrrLabel: '$44K/mo',
    opportunityScore: 88,
    trendVelocity: 82,
    painClarity: 91,
    soloFeasibility: 87,
    krFitScore: 95,
    difficulty: '솔로 개발 2주',
    buildTime: '2주',
    competitionLevel: '낮음',
    monetizationModel: '회사당 월 구독 (₩29,000~₩59,000)',
    estKrMrrMinKrw: 2600000,
    estKrMrrMaxKrw: 8400000,
    krMonthlySearchVolume: 16200,
    isFeaturedFree: false,
    sourceChannel: 'IndieHackers · Naver',
    publishedAt: '2026-12-16T07:00:00+09:00',
    tags: ['근로계약서', '입사서류', '4대보험', '소규모HR'],
    defaultPriceKrw: 29000,
    defaultTargetUsers: 150,
    whyNow: '플렉스(flex) 같은 풀 HR SaaS는 인당 과금과 방대한 기능 때문에 5~20인 초기 법인·카페/매장 본사에 부담스럽지만, 근로기준법상 입사 서류 누락은 즉시 과태료 대상입니다.',
    globalProof: '소규모 팀 전용 입사 온보딩 체크리스트·서류 수집 마이크로 SaaS는 $44K+ MRR과 극도로 낮은 이탈률을 보입니다.',
    targetIcp: 'HR 전담자 없는 5~30인 스타트업 대표, 디자인/개발 에이전시, 다점포 F&B 법인 경영지원팀',
    krKeywords: [
      { keyword: '신규 입사자 서류 체크리스트', monthlyVolume: 7400, competition: '중간', cpcKrw: 680 },
      { keyword: '표준근로계약서 전자서명', monthlyVolume: 5100, competition: '중간', cpcKrw: 1120 },
      { keyword: '4대보험 취득신고 서류 전달', monthlyVolume: 2400, competition: '낮음', cpcKrw: 740 },
      { keyword: '소규모 회사 온보딩 툴', monthlyVolume: 1300, competition: '공백', cpcKrw: 590 }
    ],
    krCompetitionGap: {
      existingPlayers: ['flex/시프티(풀 HR·인당 과금)', '모두싸인(서명만 가능·입사서류 수거/세무사 패키지 부재)'],
      gapSummary: '입사자가 링크 하나에서 근로계약서+비밀유지서약서 서명 후 통장사본·등본을 찍어 올리면, 세무대리인 이메일로 4대보험 취득신고 패키지가 자동 전달되는 초경량 흐름이 없습니다.',
      unfairAdvantage: '인당 과금이 아닌 "회사당 월 ₩29,000 정액제"로 직원 수가 늘어도 부담 없는 가격 정책'
    },
    krPaymentStrategy: {
      recommendedPg: '토스페이먼츠 법인카드 월 정액제',
      pricingTiers: ['무료 (입사자 2명 체험)', 'Company ₩29,000/월 (무제한 입사·퇴사 서류 패키지 + 세무사 전달)'],
      billingNotes: '퇴사 시 필수 서류(사직서·퇴직정산 확인서·보안서약)까지 포함하면 연중 지속 구독 이유가 생깁니다.'
    },
    krRegulationCheck: {
      riskLevel: '주의',
      laws: ['근로기준법(근로계약서 필수 기재사항 교부 의무)', '개인정보보호법(주민등록번호 암호화 및 최소 보관)'],
      actionItems: ['주민등록번호·통장사본은 세무사 전달 후 7일 내 자동 파기(단기 암호화 보관) 정책 적용', '고용노동부 표준근로계약서 최신 양식 유지']
    },
    checklist14d: [
      { id: 'hr1', week: 1, category: '검증', title: '고용노동부 정규직·계약직·단시간 표준근로계약서 3종 템플릿화', detail: '수습기간·포괄/비포괄·연차 조항을 선택형으로 구성합니다.', done: false },
      { id: 'hr2', week: 1, category: '개발', title: '입사자 전용 모바일 원스톱 링크(서명 + 증빙사진 업로드) 구현', detail: '카톡으로 링크만 보내면 5분 만에 입사 서류가 완료됩니다.', done: false },
      { id: 'hr3', week: 1, category: '결제/법령', title: '민감 서류 암호화 ZIP 생성 및 세무사 원클릭 전달·7일 자동파기 구현', detail: '개인정보 보관 리스크를 최소화합니다.', done: false },
      { id: 'hr4', week: 1, category: '개발', title: '온보딩 D-1 / D+1 / 수습종료 D-14 대표 알림 체크리스트 구축', detail: '수습 평가 시점을 놓치지 않게 자동 알림합니다.', done: false },
      { id: 'hr5', week: 2, category: '개발', title: '퇴사 패키지(사직서·계정회수 체크리스트·장비반납) 추가', detail: '입사부터 퇴사까지 HR 컴플라이언스 구멍을 막습니다.', done: false },
      { id: 'hr6', week: 2, category: '결제/법령', title: '회사당 정액제 ₩29,000 구독 결제 및 전자세금계산서 연동', detail: '초기 대표들이 바로 법인카드로 결제할 수 있게 합니다.', done: false },
      { id: 'hr7', week: 2, category: '런칭', title: '무료 "2026 4대보험·실수령액·연차 계산기 + 입사 서류 체크리스트" 공개', detail: '검색 유입을 확보합니다.', done: false },
      { id: 'hr8', week: 2, category: '런칭', title: '세무기장 사무소 10곳 파트너십 제안(고객사 무료 쿠폰 제공)', detail: '세무사가 제일 귀찮아하는 "고객사 입사서류 취합"을 해결해 B2B2B 채널을 엽니다.', done: false }
    ],
    launchChannels: ['세무대리인 파트너십', '스타트업 대표 커뮤니티', '네이버 경영지원 검색 SEO', 'LinkedIn 코리아']
  },
  {
    id: 'kr-testimonial-wall',
    slug: 'kr-testimonial-wall',
    name: '카카오톡·네이버 블로그 후기 자동 수집 & 랜딩페이지 임베드 월',
    globalReference: 'Testimonial.to / Senja',
    globalUrl: 'https://senja.io',
    category: '마테크/세일즈',
    oneLiner: '카카오톡 캡처·네이버 블로그·스마트스토어·인스타 후기를 한 곳에 모아 깔끔한 한국어 후기 카드 월(Wall of Love)로 웹사이트·노션·아임웹에 1줄 임베드',
    globalMrrUsd: 68000,
    globalMrrLabel: '$68K/mo',
    opportunityScore: 89,
    trendVelocity: 90,
    painClarity: 88,
    soloFeasibility: 96,
    krFitScore: 95,
    difficulty: '노코드/로코드',
    buildTime: '주말 (48시간 MVP)',
    competitionLevel: '공백',
    monetizationModel: '구독 (₩15,000~₩39,000)',
    estKrMrrMinKrw: 2300000,
    estKrMrrMaxKrw: 7600000,
    krMonthlySearchVolume: 11200,
    isFeaturedFree: false,
    sourceChannel: 'IndieHackers · Product Hunt',
    publishedAt: '2026-12-15T07:00:00+09:00',
    tags: ['후기위젯', '소셜프루프', '아임웹', '전환율최적화'],
    defaultPriceKrw: 19000,
    defaultTargetUsers: 210,
    whyNow: 'Senja와 Testimonial.to는 X(트위터)·G2·Trustpilot 후기를 긁어와 월 $68K+ MRR을 벌지만, 한국 고객 후기의 90%는 카카오톡 대화, 네이버 블로그, 스마트스토어, 스레드에 흩어져 있습니다.',
    globalProof: 'Senja는 2인 창업자가 소셜프루프 수집·임베드 위젯만으로 월 $68K+ MRR을 돌파했으며 1인 제작 난이도가 매우 낮습니다.',
    targetIcp: '온라인 강의/코칭 운영자, 1인 SaaS 메이커, 아임웹/카페24 자사몰, 병원/컨설팅 랜딩페이지 운영자',
    krKeywords: [
      { keyword: '웹사이트 후기 위젯', monthlyVolume: 3800, competition: '공백', cpcKrw: 540 },
      { keyword: '아임웹 리뷰 슬라이더', monthlyVolume: 3200, competition: '낮음', cpcKrw: 610 },
      { keyword: '카톡 후기 정리 이미지', monthlyVolume: 2600, competition: '낮음', cpcKrw: 420 },
      { keyword: '랜딩페이지 전환율 후기', monthlyVolume: 1600, competition: '공백', cpcKrw: 580 }
    ],
    krCompetitionGap: {
      existingPlayers: ['Senja/Testimonial.to(카카오·네이버·아임웹 미지원)', '크리마/알파리뷰(대형 커머스 전용·고가)'],
      gapSummary: '카톡 캡처에서 자동으로 개인정보(프로필·이름)를 블러 처리하고 핵심 문장을 하이라이트해, 아임웹·프레이머·노션·Next.js에 10초 만에 임베드하는 도구가 없습니다.',
      unfairAdvantage: '카톡 캡처 OCR 자동 텍스트 추출 + 개인정보 블러 + "전환율 높은 한국형 후기 카드" 템플릿 8종'
    },
    krPaymentStrategy: {
      recommendedPg: '토스페이먼츠 월 구독 + 연간 30% 할인',
      pricingTiers: ['무료 (후기 15개 + 배지 표시)', 'Maker ₩15,000/월 (무제한 후기 + 카톡 OCR + 배지 제거)', 'Brand ₩39,000/월 (팀 5명 + A/B 전환 추적)'],
      billingNotes: '무료 위젯 하단 링크가 다른 랜딩페이지 방문자에게 노출되는 최강의 바이럴 PLG 모델입니다.'
    },
    krRegulationCheck: {
      riskLevel: '낮음',
      laws: ['개인정보보호법(후기 작성자 초상/실명 비식별화)', '표시광고법(실제 고객 후기만 등록 권장)'],
      actionItems: ['카톡 캡처 업로드 시 이름·프로필 사진 자동 모자이크/이니셜 변환 기능 기본 제공', '후기 수집 폼에 "마케팅 활용 동의" 체크박스 기본 탑재']
    },
    checklist14d: [
      { id: 'tw1', week: 1, category: '개발', title: '1분 고객 후기 수집 폼(텍스트·별점·직함) 생성기 구현', detail: '카톡으로 링크만 보내면 고객이 30초 만에 후기를 남깁니다.', done: false },
      { id: 'tw2', week: 1, category: '개발', title: '카톡 캡처 업로드 → 핵심 문구 하이라이트 & 자동 이니셜 마스킹 구현', detail: '한국 실무자가 가장 많이 가진 카톡 후기를 즉시 웹 카드로 바꿉니다.', done: false },
      { id: 'tw3', week: 1, category: '개발', title: '아임웹·프레이머·노션·HTML 1줄 임베드 위젯(마키/그리드/캐러셀) 제작', detail: '모바일 반응형으로 깨지지 않는 가벼운 임베드 코드를 제공합니다.', done: false },
      { id: 'tw4', week: 1, category: '개발', title: '인스타·상세페이지용 후기 카드 이미지 PNG 내보내기 추가', detail: '웹사이트뿐 아니라 SNS 홍보에도 바로 쓰게 합니다.', done: false },
      { id: 'tw5', week: 2, category: '개발', title: '스레드·네이버 블로그 URL 붙여넣기 메타 임포트 구현', detail: '흩어진 공개 리뷰를 1클릭으로 모아옵니다.', done: false },
      { id: 'tw6', week: 2, category: '결제/법령', title: '배지 제거 & 무제한 임베드 Pro 구독 결제 연결', detail: '월 ₩15,000 부담 없는 가격으로 빠른 결제를 유도합니다.', done: false },
      { id: 'tw7', week: 2, category: '런칭', title: '아임웹·프레이머 한국 커뮤니티용 "전환율 2배 높이는 후기 섹션" 가이드 발행', detail: '노코드 빌더 유저층을 핵심 초기 고객으로 공략합니다.', done: false },
      { id: 'tw8', week: 2, category: '런칭', title: '디스콰이엇·1인 지식창업가 오픈채팅 런칭 및 위젯 바이럴 가동', detail: '초기 50개 사이트에 무료 위젯을 심어 자연 유입 루프를 완성합니다.', done: false }
    ],
    launchChannels: ['아임웹·프레이머 한국 커뮤니티', '디스콰이엇', '1인 강사/코칭 커뮤니티', '위젯 Powered-by 바이럴']
  },
  {
    id: 'kr-b2b-coldmail-warmup',
    slug: 'kr-b2b-coldmail-warmup',
    name: '한국 B2B 법인 이메일 도달률 진단 & 도메인 SPF/DKIM 자동 설정 도우미',
    globalReference: 'Mailreach / Warmy',
    globalUrl: 'https://www.mailreach.co',
    category: '마테크/세일즈',
    oneLiner: '네이버웍스·하이웍스·구글워크스페이스 발송 메일이 스팸함에 빠지는 원인을 진단하고 DNS(SPF/DKIM/DMARC) 설정 가이드와 도달률 모니터링을 제공',
    globalMrrUsd: 46000,
    globalMrrLabel: '$46K/mo',
    opportunityScore: 85,
    trendVelocity: 84,
    painClarity: 86,
    soloFeasibility: 88,
    krFitScore: 89,
    difficulty: '솔로 개발 2주',
    buildTime: '2주',
    competitionLevel: '공백',
    monetizationModel: '도메인당 월 구독 (₩29,000~₩69,000)',
    estKrMrrMinKrw: 2000000,
    estKrMrrMaxKrw: 6500000,
    krMonthlySearchVolume: 8900,
    isFeaturedFree: false,
    sourceChannel: 'IndieHackers · Hacker News',
    publishedAt: '2026-12-14T07:00:00+09:00',
    tags: ['이메일도달률', 'DMARC', '하이웍스', 'B2B아웃바운드'],
    defaultPriceKrw: 29000,
    defaultTargetUsers: 130,
    whyNow: '구글·야후·네이버 메일의 대량 발송자 DMARC·SPF 인증 요건이 엄격해지면서, 국내 중소기업·스타트업의 뉴스레터와 세금계산서·견적서 메일이 대거 스팸함으로 직행하고 있습니다.',
    globalProof: 'Mailreach·Warmy 같은 이메일 딜리버빌리티(도달률) SaaS는 B2B 팀의 필수 인프라로 $46K+ MRR을 안정적으로 창출합니다.',
    targetIcp: 'B2B 아웃바운드 영업팀, 뉴스레터 발행인, 하이웍스·가비아·카페24 도메인 관리 담당자',
    krKeywords: [
      { keyword: '회사 메일 스팸함 해결', monthlyVolume: 3600, competition: '낮음', cpcKrw: 780 },
      { keyword: '가비아 SPF DKIM 설정', monthlyVolume: 2400, competition: '공백', cpcKrw: 520 },
      { keyword: '네이버 메일 스팸 차단 해제', monthlyVolume: 1800, competition: '공백', cpcKrw: 640 },
      { keyword: 'DMARC 레코드 검사', monthlyVolume: 1100, competition: '낮음', cpcKrw: 490 }
    ],
    krCompetitionGap: {
      existingPlayers: ['MXToolbox(영문·복잡한 기술 용어)', 'Warmy(한국 네이버·다음·하이웍스 수신 테스트 부재)'],
      gapSummary: '가비아·카페24·호스팅케이알 DNS 화면 스크린샷별 한글 설정 가이드 + 네이버/다음/구글 한국 주요 포털 스팸함 실제 도달 테스트를 제공하는 도구가 없습니다.',
      unfairAdvantage: '도메인 입력 5초 만에 SPF/DKIM/DMARC 점수화 + "가비아에서 복사-붙여넣기 할 정확한 TXT 값" 생성'
    },
    krPaymentStrategy: {
      recommendedPg: '토스페이먼츠 월 구독 + 단발성 설정 점검 패스',
      pricingTiers: ['무료 (DNS 1회 진단)', 'Pro ₩29,000/월 (주간 네이버·구글 수신함 테스트 + 블랙리스트 감시)', 'Agency ₩69,000/월 (도메인 10개 통합 관제)'],
      billingNotes: '무료 DNS 점수 진단 도구로 강력한 SEO 유입을 만들고, 블랙리스트 실시간 감시와 도달률 리포트로 구독 전환합니다.'
    },
    krRegulationCheck: {
      riskLevel: '낮음',
      laws: ['정보통신망법(불법 스팸 발송 악용 방지 — 정상 발신 도메인 인증·진단 도구로 한정)'],
      actionItems: ['불법 스팸 대량 발송 기능이 아닌 공식 DNS 보안 인증(SPF/DKIM/DMARC) 및 도달률 진단으로 명확히 범위 제한']
    },
    checklist14d: [
      { id: 'em1', week: 1, category: '개발', title: '도메인 입력 5초 DNS(SPF·DKIM·DMARC·MX) 실시간 진단 엔진 구현', detail: 'Node dns/promises 모듈로 실시간 레코드를 분석해 100점 점수를 산출합니다.', done: false },
      { id: 'em2', week: 1, category: '개발', title: '가비아·카페24·Cloudflare별 복붙용 레코드 수정 처방전 생성', detail: '비개발자 마케터도 3분 만에 DNS 오류를 고칠 수 있게 안내합니다.', done: false },
      { id: 'em3', week: 1, category: '개발', title: '네이버·다음·지메일 테스트 수신함 도달(받은편지함 vs 스팸함) 체크기 구축', detail: '한국 실사용 포털 기준 스팸 판정 여부를 확인합니다.', done: false },
      { id: 'em4', week: 1, category: '개발', title: 'IP/도메인 블랙리스트(Spamhaus 등) 일간 감시 & 경보 구현', detail: '발신 평판 하락 시 즉시 슬랙/이메일로 경고합니다.', done: false },
      { id: 'em5', week: 2, category: '개발', title: 'DMARC 집계 리포트(XML) 한글 시각화 대시보드 추가', detail: '우리 도메인을 사칭해 피싱 메일을 보내는 IP를 한눈에 잡아냅니다.', done: false },
      { id: 'em6', week: 2, category: '결제/법령', title: '도메인 모니터링 구독 결제 및 법인 증빙 연동', detail: '월 ₩29,000 자동 결제를 연결합니다.', done: false },
      { id: 'em7', week: 2, category: '런칭', title: '무료 "우리 회사 이메일 스팸 점수 5초 검사기" 배포', detail: 'B2B 마케터와 뉴스레터 운영자의 필수 진단 툴로 확산합니다.', done: false },
      { id: 'em8', week: 2, category: '런칭', title: '스티비/뉴스레터 운영자 커뮤니티·링크드인·GeekNews 공유', detail: '"DMARC 미설정으로 뉴스레터 40%가 스팸함으로 간 사례" 아티클로 리드 확보', done: false }
    ],
    launchChannels: ['뉴스레터 발행인 커뮤니티', 'LinkedIn 코리아 B2B 마케터', 'GeekNews', '네이버 검색 SEO']
  },
  {
    id: 'kr-youtube-sponsor-kit',
    slug: 'kr-youtube-sponsor-kit',
    name: '한국 크리에이터·뉴스레터 실시간 자동 미디어킷 & 광고 슬롯 예약 캘린더',
    globalReference: 'Passionfroot / Beacons Media Kit',
    globalUrl: 'https://www.passionfroot.me',
    category: '커머스/크리에이터',
    oneLiner: '구독자·조회수·오픈율이 자동 갱신되는 한국어 미디어킷 페이지와 브랜드 광고주용 슬롯 예약·견적·세금계산서 정산 요청 워크플로우를 원클릭 제공',
    globalMrrUsd: 34000,
    globalMrrLabel: '$34K/mo',
    opportunityScore: 87,
    trendVelocity: 88,
    painClarity: 86,
    soloFeasibility: 93,
    krFitScore: 91,
    difficulty: '노코드/로코드',
    buildTime: '주말 (48시간 MVP)',
    competitionLevel: '공백',
    monetizationModel: '크리에이터 월 구독 (₩14,900~₩39,000)',
    estKrMrrMinKrw: 1800000,
    estKrMrrMaxKrw: 5600000,
    krMonthlySearchVolume: 7100,
    isFeaturedFree: false,
    sourceChannel: 'Product Hunt · Disquiet',
    publishedAt: '2026-12-13T07:00:00+09:00',
    tags: ['미디어킷', '스폰서예약', '크리에이터이코노미', '뉴스레터'],
    defaultPriceKrw: 19000,
    defaultTargetUsers: 160,
    whyNow: '국내 유튜브·인스타·뉴스레터·스레드 크리에이터가 브랜드 협찬을 받을 때 매번 PDF 소개서를 수동 업데이트하고 카톡/메일로 일정과 원고료를 조율하지만, 한국형 광고 예약 스토어프론트(Passionfroot)가 없습니다.',
    globalProof: 'Passionfroot는 크리에이터 스폰서 슬롯 예약 캘린더와 자동 미디어킷만으로 글로벌 B2B 크리에이터 시장을 장악했습니다.',
    targetIcp: '구독자 5,000~30만 명 규모의 유튜브·뉴스레터·인스타·블로그 1인 크리에이터 및 소형 MCN 매니저',
    krKeywords: [
      { keyword: '유튜브 미디어킷 양식', monthlyVolume: 3100, competition: '낮음', cpcKrw: 540 },
      { keyword: '인플루언서 단가표 템플릿', monthlyVolume: 2200, competition: '낮음', cpcKrw: 610 },
      { keyword: '뉴스레터 광고 문의 페이지', monthlyVolume: 1100, competition: '공백', cpcKrw: 430 },
      { keyword: '브랜드 협찬 일정 관리', monthlyVolume: 700, competition: '공백', cpcKrw: 390 }
    ],
    krCompetitionGap: {
      existingPlayers: ['리틀리/인포크링크(단순 링크트리)', '노션 PDF(실시간 수치 미반영·예약 불가)'],
      gapSummary: '실시간 채널 지표 + 광고 슬롯 캘린더 예약 + 브랜드 브리프 수집 + 한국형 원천징수(3.3%)/세금계산서 정산서류 자동 교환을 묶은 도구가 없습니다.',
      unfairAdvantage: '광고주가 크리에이터 링크로 들어와 슬롯을 예약하면 자연스럽게 다른 크리에이터·브랜드 마케터에게 노출되는 양면 바이럴'
    },
    krPaymentStrategy: {
      recommendedPg: '토스페이먼츠 월 구독 (수수료 0% 강조)',
      pricingTiers: ['무료 (미디어킷 1개 + 문의 폼)', 'Creator Pro ₩14,900/월 (슬롯 캘린더 + 자동 지표 갱신 + 커스텀 도메인)', 'MCN/Agency ₩59,000/월 (소속 크리에이터 20명 통합 미디어킷)'],
      billingNotes: '협찬 중개 수수료를 떼지 않는 정액제 구독으로 MCN과 전업 크리에이터의 거부감을 없앱니다.'
    },
    krRegulationCheck: {
      riskLevel: '낮음',
      laws: ['표시광고법(유료광고/협찬 표기 안내 체크리스트 포함)'],
      actionItems: ['협찬 확정 시 공정위 추천보증심사지침(유료광고 표기) 리마인더를 캠페인 체크리스트에 자동 포함']
    },
    checklist14d: [
      { id: 'mk1', week: 1, category: '개발', title: '유튜브 Data API 연동 실시간 구독자·평균 조회수 미디어킷 빌더 구현', detail: '항상 최신 수치와 독자 연령/성별 비중을 깔끔한 에디토리얼 레이아웃으로 보여줍니다.', done: false },
      { id: 'mk2', week: 1, category: '개발', title: '스폰서 슬롯 캘린더 & 광고주 브리프 신청 폼 구현', detail: '가능한 발행 주차와 단가 패키지를 광고주가 직접 선택해 요청합니다.', done: false },
      { id: 'mk3', week: 1, category: '개발', title: '협찬 진행 상태 보드(문의 → 확정 → 원고검수 → 발행 → 정산) 구축', detail: '이메일/카톡에 흩어진 협찬 히스토리를 한 곳에서 관리합니다.', done: false },
      { id: 'mk4', week: 1, category: '개발', title: '광고주 제출용 사업자등록증·통장사본·견적서 원클릭 패키지 공유', detail: '협찬마다 반복하는 정산 서류 발송을 5초로 줄입니다.', done: false },
      { id: 'mk5', week: 2, category: '개발', title: '발행 후 성과 리포트(조회수·클릭수·CPM) 자동 공유 링크 추가', detail: '브랜드 담당자의 재집행률을 높이는 킬러 기능입니다.', done: false },
      { id: 'mk6', week: 2, category: '결제/법령', title: 'Pro 구독 결제 및 MCN 멀티 크리에이터 로스터 기능 연동', detail: 'MCN 매니저용 통합 카탈로그 링크를 제공합니다.', done: false },
      { id: 'mk7', week: 2, category: '런칭', title: '테크/경제 뉴스레터·유튜버 15명 무료 맞춤 미디어킷 제작 제공', detail: '실제 유명 크리에이터 바이오 링크에 걸리며 자연 홍보됩니다.', done: false },
      { id: 'mk8', week: 2, category: '런칭', title: '스레드·유튜브 크리에이터 커뮤니티·디스콰이엇 런칭', detail: '협찬 단가 계산기 무료 툴과 함께 초기 유입을 극대화합니다.', done: false }
    ],
    launchChannels: ['스레드(Threads) 크리에이터', '뉴스레터 발행인 네트워크', '유튜버 오픈채팅', '브랜드 마케터 양면 바이럴']
  }
];

export const SEED_REPORTS = [
  {
    id: 'issue-01',
    issueNumber: 1,
    slug: 'issue-01',
    title: '제1호: 글로벌 월 $10K+ 검증 완료, 한국엔 아직 경쟁자가 없는 1인 SaaS 기회 TOP 3',
    subtitle: '홈택스·PG 자동 대사부터 스마트스토어 CS 코파일럿, 카카오 웹훅 알림 파이프까지 — 한국 로컬 인프라(홈택스·네이버·카카오·토스) 갭을 파고드는 실행형 데이터 브리핑',
    publishedDate: '2026-12-28',
    readTimeMinutes: 7,
    isFreePublic: true,
    featuredOpportunityIds: ['taxbill-auto-kr', 'smartstore-review-ai', 'kakao-webhook-monitor'],
    editorNote: '해외 인디해커와 마이크로 SaaS 시장에서 이미 월 $20K~$80K 매출이 검증된 제품을 한국으로 가져올 때, 단순 번역은 실패합니다. 성공하는 한국 현지화 마이크로 SaaS의 공통점은 단 하나입니다. 글로벌 툴이 절대 구현하지 않는 "한국 고유 인프라(홈택스 세금계산서, 스마트스토어·쿠팡, 카카오 알림톡, 토스페이먼츠 빌링키)"와의 접점을 2주 안에 해결하는 것입니다.',
    marketSignals: [
      {
        channel: 'GeekNews',
        title: '체스를 다섯 판씩 둬 보니 Astra는 2승, Fable은 전패 — AI 모델 실전 평가 및 경량 에이전트 워크플로우 수요 급증',
        takeaway: '범용 AI 챗봇보다 "특정 도메인(CS 반품 방어·정산 대사)"에서 실패율을 줄인 수직형 코파일럿에 지갑이 열리고 있습니다.'
      },
      {
        channel: 'GeekNews',
        title: 'SELECT FOR UPDATE 없이, UPDATE 위치만 바꿔서 중복 요청 막기 — 1인 개발자의 결제·웹훅 안정성 관심 폭증',
        takeaway: '사이드프로젝트 유료화 단계에서 결제 웹훅, 중복 알림 방지, 실시간 장애 감지에 대한 실무 페인이 매우 선명합니다.'
      },
      {
        channel: 'Google Trends (KR)',
        title: '연말·연초 부가세 신고 & 2026 정부지원사업 시즌 검색량 동반 급등',
        takeaway: '1~4월은 세무·정산 자동화와 B2B 생산성 도구의 연간 최고 전환 시즌입니다.'
      }
    ],
    keyTakeaways: [
      '글로벌 $48K MRR(Quaderno) 모델은 한국에서 "PG 정산 CSV ↔ 홈택스 전자세금계산서 대사"로 재해석할 때 경쟁 공백이 가장 큽니다.',
      '스마트스토어·쿠팡 50만 셀러 시장은 API 심사 없이 크롬 확장 프로그램(Manifest V3)만으로 주말 48시간 내 첫 유료 고객을 검증할 수 있습니다.',
      '개발자 대상 LogSnag($28K MRR) 모델은 "사전 검수된 카카오 알림톡 공용 템플릿 + 토스페이먼츠 웹훅 프리셋"을 얹는 순간 한국 인디해커의 필수 도구가 됩니다.'
    ],
    launchPlaybook: [
      { step: 'Day 1~3', title: '무료 진단/계산기 리드 마그넷 선출시', detail: '완성된 SaaS를 기다리지 말고 부가세 대사 체크·리뷰 답변 생성기 등 1분 체감 미니 툴로 이메일 100개를 먼저 모읍니다.' },
      { step: 'Day 4~9', title: '한국 고유 인프라 1개에 깊게 연동', detail: '홈택스(팝빌)·스마트스토어 크롬 확장·카카오 알림톡 중 딱 1개 핵심 접점을 완성해 글로벌 툴이 못 따라오는 해자를 만듭니다.' },
      { step: 'Day 10~14', title: 'GeekNews·디스콰이엇·버티컬 카페 3단 배포', detail: '제품 홍보 글이 아닌 "내가 겪은 3시간 노가다를 30초로 줄인 과정" 스토리로 첫 20명의 유료 결제자를 확보합니다.' }
    ],
    shareSummary: '[K-Bridge Digest 제1호 무료 공개] 글로벌에서 이미 월 $28K~$62K 검증됐지만 한국엔 아직 경쟁자가 없는 1인 SaaS 기회 TOP 3 (홈택스·PG 정산 대사, 스마트스토어 CS 코파일럿, 카카오 웹훅 알림 파이프). 한국 검색량·경쟁 공백·결제/규제 체크리스트와 예상 수익 계산기까지 전문 공개했습니다.'
  },
  {
    id: 'issue-02',
    issueNumber: 2,
    slug: 'issue-02',
    title: '제2호(Pro 아카이브): 한국 B2B 구독·로컬 시장에서 이탈률 2% 미만을 만드는 버티컬 SaaS 3선',
    subtitle: '소형 교습소·필라테스 알림톡 CRM, 토스페이먼츠 정기결제 실패(Dunning) 자동 복구, 한글 B2B 제안서 열람 추적기 심층 분석',
    publishedDate: '2026-12-21',
    readTimeMinutes: 8,
    isFreePublic: false,
    featuredOpportunityIds: ['k-academy-alimtalk-crm', 'toss-churn-recovery', 'kr-b2b-proposal-track'],
    editorNote: 'B2C 사이드프로젝트의 최대 적은 높은 해지율(Churn)입니다. 반면 매달 수강료·구독료·제안서를 처리하는 버티컬 B2B 도구는 한 번 도입되면 1년 이상 유지됩니다. 제2호에서는 객단가 ₩29,000~₩149,000을 받을 수 있는 고리텐션 한국형 버티컬 SaaS 3건을 해부했습니다.',
    marketSignals: [
      {
        channel: 'Naver Search',
        title: '교습소·필라테스 비대면 결제 및 출결 알림톡 월간 검색량 29,500건 돌파',
        takeaway: '기존 설치형 학원 ERP에 지친 1~2인 원장님들의 모바일 웹 전환 수요가 뚜렷합니다.'
      },
      {
        channel: 'IndieHackers',
        title: '결제 실패 자동 복구(Churnkey) 모델의 ROI 기반 B2B 영업 사례 확산',
        takeaway: '국내 정기결제 SaaS가 급증하면서 토스페이먼츠·포트원 기반 Dunning 자동화 공백이 커지고 있습니다.'
      }
    ],
    keyTakeaways: [
      '소형 교습소·스튜디오 시장은 원장님 단톡방 입소문으로 CAC(고객획득비용)를 거의 0에 가깝게 유지할 수 있습니다.',
      '정기결제 복구 툴은 "복구된 매출이 구독료보다 적으면 무료" 보장으로 B2B 세일즈 저항을 제거할 수 있습니다.',
      'B2B 제안서 열람 추적기는 무료 링크 하단 브랜딩 배지를 통한 자연 확산(PLG)이 가장 강력합니다.'
    ],
    launchPlaybook: [
      { step: 'Day 1~4', title: '파일럿 고객 5곳의 실제 현업 양식 확보', detail: '원장님 수강료 안내문, 에이전시 견적서 PDF, PG 실패 로그를 직접 받아 설계합니다.' },
      { step: 'Day 5~10', title: '알림톡·웹훅 기반 자동화 코어 구현', detail: '사용자가 매일 로그인하지 않아도 백그라운드에서 돈을 벌어다 주는 알림 루프를 완성합니다.' },
      { step: 'Day 11~14', title: '세무사·대행사·원장 커뮤니티 파트너 배포', detail: '직접 1:1 영업 대신 B2B2B 허브 채널을 통해 초기 15개 유료 계약을 확보합니다.' }
    ],
    shareSummary: '[K-Bridge Digest 제2호] 이탈률 2% 미만 고리텐션 한국 버티컬 SaaS 3선 — 교습소 알림톡 CRM, 토스페이먼츠 Dunning 복구, 한글 B2B 제안서 추적기.'
  }
];
