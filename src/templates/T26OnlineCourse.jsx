// 26 — 코드리프트(CodeLift) 온라인 부트캠프 / 커리어 교육 랜딩페이지 / 메인 컬러 #4F46E5 (인디고+바이올렛 그라디언트)
import { useEffect, useMemo, useRef, useState } from 'react'

export const meta = {
  id: '26',
  name: '온라인 부트캠프',
  brand: '코드리프트 (CodeLift)',
  category: '교육·이벤트',
  color: 'linear-gradient(120deg, #4F46E5 0%, #7C3AED 55%, #A78BFA 100%)',
  concept: '인디고+바이올렛 그라디언트의 14주 개발자 부트캠프 — 주차별 커리큘럼 아코디언·취업 수치 카운트업·얼리버드 가격표',
}

/* ---------- 재사용 아이콘 ---------- */
const Chevron = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
    <path d="m6 9 6 6 6-6" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)
const Check = ({ color = '#4F46E5' }) => (
  <svg width="17" height="17" viewBox="0 0 24 24" fill="none">
    <path d="M20 6 9 17l-5-5" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)
const Star = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="#FBBF24">
    <path d="M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1L12 2z" />
  </svg>
)
const LogoMark = ({ gradId }) => (
  <svg className="logo-mark" viewBox="0 0 40 40" fill="none" aria-hidden="true">
    <rect x="2" y="2" width="36" height="36" rx="11" fill={`url(#${gradId})`} />
    <path d="M14 25.5 20 12l6 13.5" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M20 20v8" stroke="#C7D2FE" strokeWidth="3" strokeLinecap="round" />
    <defs>
      <linearGradient id={gradId} x1="2" y1="2" x2="38" y2="38">
        <stop stopColor="#6366F1" />
        <stop offset="1" stopColor="#7C3AED" />
      </linearGradient>
    </defs>
  </svg>
)

/* ---------- 데이터: 커리큘럼 14주 ---------- */
const WEEKS = [
  {
    phase: 'p1', num: '01', title: '웹의 동작 원리와 개발 환경', sub: 'HTML · CSS · 개발자 도구 · Git 기초',
    items: [
      { b: '브라우저가 화면을 그리는 과정', t: ' — 요청/응답, 렌더링 파이프라인 이해' },
      { b: '시맨틱 HTML과 모던 CSS', t: ' — Flexbox, Grid, 반응형 레이아웃 실습' },
      { b: 'Git & GitHub 협업 기초', t: ' — 커밋 컨벤션, 브랜치 전략, 첫 PR 올리기' },
      { b: '페어 프로그래밍 온보딩', t: ' — 팀 배정, 데일리 스크럼 시작' },
    ],
    output: '산출물 · 나만의 반응형 프로필 페이지',
  },
  {
    phase: 'p1', num: '02', title: 'JavaScript 핵심 문법', sub: '변수 · 함수 · 배열/객체 · DOM 조작',
    items: [
      { b: '자료형과 스코프, 클로저', t: ' — 면접 단골 개념을 코드로 체득' },
      { b: '고차 함수와 배열 메서드', t: ' — map/filter/reduce 실전 패턴 40제' },
      { b: 'DOM 이벤트 아키텍처', t: ' — 이벤트 위임으로 투두리스트 구현' },
      { b: '일일 알고리즘 스프린트 시작', t: ' — 매일 아침 30분 문제 풀이 루틴' },
    ],
    output: '산출물 · 바닐라 JS 투두 애플리케이션',
  },
  {
    phase: 'p1', num: '03', title: '비동기 프로그래밍과 API', sub: 'Promise · async/await · fetch · TypeScript 입문',
    items: [
      { b: '이벤트 루프와 비동기 모델', t: ' — 콜백 → Promise → async/await 진화 과정' },
      { b: 'REST API 소비하기', t: ' — 공공데이터 API로 실시간 대시보드 제작' },
      { b: 'TypeScript 타입 시스템 입문', t: ' — 제네릭 전까지 핵심 문법 완주' },
      { b: 'Phase 1 평가', t: ' — 라이브 코딩 테스트 + 멘토 1:1 피드백' },
    ],
    output: '산출물 · 오픈 API 날씨/미세먼지 대시보드',
  },
  {
    phase: 'p2', num: '04', title: 'React 기초와 컴포넌트 사고법', sub: 'JSX · Props/State · 훅 기초',
    items: [
      { b: '컴포넌트로 UI 분해하기', t: ' — 디자인 시안을 컴포넌트 트리로 설계' },
      { b: 'useState / useEffect 딥다이브', t: ' — 렌더링 사이클과 의존성 배열' },
      { b: '제어 컴포넌트와 폼 검증', t: ' — 회원가입 폼 UX 완성도 높이기' },
      { b: '스타일링 전략', t: ' — CSS Modules vs Tailwind 비교 실습' },
    ],
    output: '산출물 · React 컴포넌트 라이브러리 미니 킷',
  },
  {
    phase: 'p2', num: '05', title: '상태 관리와 데이터 페칭', sub: 'Context · Zustand · TanStack Query',
    items: [
      { b: '전역 상태의 판단 기준', t: ' — 어떤 상태를 어디에 둘 것인가' },
      { b: '서버 상태와 클라이언트 상태 분리', t: ' — TanStack Query 캐싱 전략' },
      { b: '낙관적 업데이트 구현', t: ' — 좋아요/장바구니 UX 실습' },
      { b: '커스텀 훅 설계 패턴', t: ' — 로직 재사용 리팩토링 워크숍' },
    ],
    output: '산출물 · 무한 스크롤 커머스 상품 리스트',
  },
  {
    phase: 'p2', num: '06', title: 'Next.js와 렌더링 전략', sub: 'App Router · SSR/SSG · SEO',
    items: [
      { b: 'CSR/SSR/SSG/ISR 비교', t: ' — 서비스 특성별 렌더링 전략 선택법' },
      { b: 'App Router 파일 컨벤션', t: ' — 레이아웃, 로딩, 에러 바운더리' },
      { b: '서버 컴포넌트 실전', t: ' — 데이터 페칭 위치 결정 훈련' },
      { b: 'SEO와 웹 성능 기초', t: ' — 메타데이터, Lighthouse 90점 만들기' },
    ],
    output: '산출물 · SEO 최적화 블로그 플랫폼',
  },
  {
    phase: 'p2', num: '07', title: '팀 프로젝트 1 — 프론트엔드 스프린트', sub: '기획 · 협업 · 배포 · 회고',
    items: [
      { b: '애자일 스프린트 운영', t: ' — 백로그 작성, 스토리 포인트 산정' },
      { b: '4인 팀 협업', t: ' — 브랜치 전략, 코드 리뷰 필수 규칙 적용' },
      { b: 'Vercel 배포와 CI 기초', t: ' — PR 프리뷰 배포 파이프라인 구축' },
      { b: '스프린트 회고와 시니어 총평', t: ' — KPT 회고 방법론' },
    ],
    output: '산출물 · 팀 프로젝트 1 (실서비스 배포)',
  },
  {
    phase: 'p3', num: '08', title: 'Node.js 서버와 REST API 설계', sub: 'Express · 라우팅 · 미들웨어',
    items: [
      { b: 'HTTP 프로토콜 정밀 해부', t: ' — 상태 코드, 헤더, 쿠키의 실제 쓰임' },
      { b: 'RESTful API 설계 원칙', t: ' — 리소스 모델링과 URL 설계 워크숍' },
      { b: 'Express 미들웨어 체인', t: ' — 로깅, 검증, 에러 핸들링 계층화' },
      { b: 'API 문서화', t: ' — Swagger로 프론트와 협업하는 계약 문서 작성' },
    ],
    output: '산출물 · 게시판 REST API 서버',
  },
  {
    phase: 'p3', num: '09', title: '데이터베이스와 ORM', sub: 'PostgreSQL · 모델링 · Prisma',
    items: [
      { b: '관계형 데이터 모델링', t: ' — ERD 설계, 정규화를 실무 감각으로' },
      { b: 'SQL 핵심 쿼리', t: ' — JOIN, 집계, 인덱스와 실행 계획 읽기' },
      { b: 'Prisma ORM 실전', t: ' — 스키마 마이그레이션, 트랜잭션 처리' },
      { b: 'N+1 문제 진단과 해결', t: ' — 쿼리 성능 튜닝 실습' },
    ],
    output: '산출물 · DB 연동 커뮤니티 백엔드',
  },
  {
    phase: 'p3', num: '10', title: '인증·보안과 테스트', sub: 'JWT · OAuth · Jest · 보안 기초',
    items: [
      { b: '세션 vs 토큰 인증', t: ' — JWT 액세스/리프레시 토큰 설계' },
      { b: '소셜 로그인 구현', t: ' — 카카오/구글 OAuth 2.0 플로우' },
      { b: '웹 보안 필수 지식', t: ' — XSS, CSRF, SQL Injection 방어 실습' },
      { b: '테스트 코드 입문', t: ' — Jest 단위 테스트, Supertest API 테스트' },
    ],
    output: '산출물 · 소셜 로그인 인증 시스템',
  },
  {
    phase: 'p3', num: '11', title: 'AWS 배포와 팀 프로젝트 2', sub: 'EC2 · RDS · S3 · CI/CD',
    items: [
      { b: '클라우드 인프라 기초', t: ' — EC2, RDS, S3, 도메인/HTTPS 연결' },
      { b: 'GitHub Actions CI/CD', t: ' — 테스트 → 빌드 → 배포 자동화' },
      { b: 'Docker 컨테이너 입문', t: ' — 개발/운영 환경 일치시키기' },
      { b: '팀 프로젝트 2 스프린트', t: ' — 풀스택 서비스 기획과 개발 착수' },
    ],
    output: '산출물 · CI/CD 파이프라인 + 풀스택 서비스 배포',
  },
  {
    phase: 'p4', num: '12', title: '파이널 프로젝트 킥오프', sub: '기획 검증 · 아키텍처 설계 · MVP 개발',
    items: [
      { b: '문제 정의와 기획 검증', t: ' — 현직 PM 멘토의 기획 리뷰' },
      { b: '시스템 아키텍처 설계', t: ' — 기술 선택의 근거를 문서로 남기기' },
      { b: 'AI 코딩 도구 워크플로', t: ' — Copilot·Claude를 팀 개발에 통합' },
      { b: 'MVP 스프린트 1', t: ' — 핵심 기능부터 빠르게 검증' },
    ],
    output: '산출물 · 파이널 프로젝트 설계 문서 + MVP',
  },
  {
    phase: 'p4', num: '13', title: '파이널 프로젝트 완성과 데모데이', sub: 'QA · 성능 최적화 · 발표',
    items: [
      { b: 'QA와 버그 바운티 데이', t: ' — 기수 전체가 서로의 서비스를 테스트' },
      { b: '성능 최적화 스프린트', t: ' — 번들 사이즈, 쿼리, 이미지 최적화' },
      { b: '기술 발표 트레이닝', t: ' — "왜 이렇게 만들었는가"를 말하는 법' },
      { b: '데모데이', t: ' — 파트너사 21곳 초청 라이브 발표' },
    ],
    output: '산출물 · 실사용자 배포 완료된 파이널 프로젝트',
  },
  {
    phase: 'p4', num: '14', title: '커리어 위크 — 취업 집중 트랙', sub: '이력서 · 포트폴리오 · 모의면접 · 채용 연계',
    items: [
      { b: '개발자 이력서 첨삭', t: ' — 현직 채용 담당자 관점의 1:1 첨삭' },
      { b: '포트폴리오 스토리텔링', t: ' — 프로젝트를 성과 중심으로 재구성' },
      { b: '모의 기술면접 3회', t: ' — CS 지식 + 라이브 코딩 + 컬처핏' },
      { b: '파트너사 채용 연계 시작', t: ' — 128개사 인재풀 등록, 우선 서류 검토' },
    ],
    output: '산출물 · 지원 가능한 완성형 취업 패키지',
  },
]

/* ---------- 데이터: 핵심 가치 ---------- */
const VALUES = [
  {
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
        <path d="m8 9-4 3 4 3M16 9l4 3-4 3M13.5 5l-3 14" stroke="#4F46E5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    title: '실전 프로젝트 4개, 코드 리뷰 112회',
    desc: '강의 시청은 전체의 30%뿐입니다. 나머지 70%는 팀 프로젝트와 페어 프로그래밍으로 채워지고, 매주 현직 시니어가 여러분의 코드에 리뷰를 남깁니다. 실무의 협업 방식 그대로 Git, 코드 컨벤션, PR 문화를 몸에 익힙니다.',
    tag: '주 2회 라이브 코드 리뷰',
  },
  {
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
        <path d="M17 21v-2a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v2" stroke="#7C3AED" strokeWidth="2" strokeLinecap="round" />
        <circle cx="10" cy="7" r="4" stroke="#7C3AED" strokeWidth="2" />
        <path d="M21 11.5c0 2-3 4.5-3 4.5s-3-2.5-3-4.5a3 3 0 0 1 6 0Z" stroke="#7C3AED" strokeWidth="2" strokeLinejoin="round" />
      </svg>
    ),
    title: '1:8 소수정예 전담 멘토링',
    desc: '멘토 한 명이 수강생 8명만 담당합니다. 막히는 부분은 슬랙에서 평균 27분 안에 답변을 받고, 격주 1:1 면담으로 학습 속도를 개인별로 조정합니다. 뒤처지는 사람 없이 완주율 89%를 만든 비결입니다.',
    tag: '질문 평균 응답 27분',
  },
  {
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
        <rect x="3" y="7" width="18" height="13" rx="2" stroke="#4F46E5" strokeWidth="2" />
        <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 12h18" stroke="#4F46E5" strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
    title: '취업까지 끝나지 않는 커리어 트랙',
    desc: '수료가 끝이 아닙니다. 이력서·포트폴리오 첨삭 무제한, 모의 기술면접 3회, 파트너사 128곳 채용 연계까지. 취업 확정 시점까지 전담 커리어 코치가 함께 달립니다.',
    tag: '모의 기술면접 3회 포함',
  },
  {
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
        <path d="M12 3v3m0 12v3M3 12h3m12 0h3M5.6 5.6l2.1 2.1m8.6 8.6 2.1 2.1m0-12.8-2.1 2.1M7.7 16.3l-2.1 2.1" stroke="#7C3AED" strokeWidth="2" strokeLinecap="round" />
        <circle cx="12" cy="12" r="3.5" stroke="#7C3AED" strokeWidth="2" />
      </svg>
    ),
    title: '100% 온라인, 그러나 느슨하지 않게',
    desc: '전국 어디서든 참여할 수 있는 라이브 온라인 과정입니다. 매일 아침 데일리 스크럼, 팀별 몹 프로그래밍, 출석·과제 트래킹 시스템으로 오프라인보다 밀도 높은 몰입 환경을 만듭니다.',
    tag: '평일 10:00–19:00 풀타임',
  },
  {
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
        <path d="M12 2 3 7v6c0 5 3.8 8.4 9 9 5.2-.6 9-4 9-9V7l-9-5Z" stroke="#4F46E5" strokeWidth="2" strokeLinejoin="round" />
        <path d="m8.5 12 2.3 2.3L15.5 9.5" stroke="#4F46E5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    title: '취업 미확정 시 50% 환급 보장',
    desc: '커리큘럼과 커리어 트랙을 모두 이수하고도 수료 후 6개월 내 취업이 확정되지 않으면 수강료의 50%를 환급합니다. 결과에 책임지는 교육이라는 자신감의 표현입니다.',
    tag: '환급 규정 명문화',
  },
  {
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
        <path d="M12 20v-6m0 0 3 3m-3-3-3 3" stroke="#7C3AED" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M20 16.7A5 5 0 0 0 18 7h-1.3A8 8 0 1 0 4 15.3" stroke="#7C3AED" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    title: 'AI 시대에 맞춘 최신 스택',
    desc: 'TypeScript, React 19, Next.js, Node.js, AWS 배포는 기본. Copilot·Claude 같은 AI 코딩 도구를 실무 워크플로에 녹여 쓰는 법까지 다룹니다. 커리큘럼은 매 기수 파트너사 기술 수요 조사로 갱신됩니다.',
    tag: '매 기수 커리큘럼 개정',
  },
]

/* ---------- 데이터: 강사진 · 후기 · 일정 ---------- */
const MENTORS = [
  {
    avatar: 'a1', initials: 'DH', name: '이도현', role: '리드 멘토 · 前 네이버 프론트엔드 테크리드',
    bio: '네이버에서 9년간 검색 프론트엔드를 만들며 신입 온보딩 프로그램을 설계했습니다. "코드보다 사고 과정을 먼저 고친다"는 원칙으로 지금까지 640명 이상의 주니어를 현업에 안착시켰습니다.',
    tags: ['React', 'TypeScript', '웹 성능', '테크리딩'],
  },
  {
    avatar: 'a2', initials: 'SJ', name: '박서진', role: '백엔드 멘토 · 前 토스 서버 개발자',
    bio: '토스에서 결제 트래픽을 견디는 서버를 운영했고, 스타트업 CTO로 0→1 서비스 런칭을 두 번 경험했습니다. 장애 대응과 시스템 설계 인터뷰 코칭이 전문이며, 백엔드 파트 커리큘럼 전체를 설계했습니다.',
    tags: ['Node.js', 'PostgreSQL', 'AWS', '시스템 설계'],
  },
  {
    avatar: 'a3', initials: 'YR', name: '김유라', role: '커리어 코치 · 前 카카오 개발직군 채용 리드',
    bio: '카카오에서 6년간 개발자 서류 1만 2천 건을 검토한 채용 전문가입니다. "탈락하는 이력서에는 공통점이 있다"는 데이터를 기반으로 이력서 첨삭과 모의면접, 연봉 협상 코칭까지 책임집니다.',
    tags: ['이력서 첨삭', '기술면접', '연봉 협상', '커리어 설계'],
  },
]

const REVIEWS = [
  {
    avatar: 'r1', initial: '지', name: '김지원', info: '14기 수료 · 前 호텔리어', badge: '채널코퍼레이션 입사',
    quote: (
      <>호텔리어로 5년 일하다가 서른에 코딩을 시작했습니다. 솔직히 3주 차까지는 매일 그만두고 싶었는데, 멘토님이 격주 면담 때마다 제 속도에 맞춰 학습 플랜을 다시 짜주셨어요. <b>수료 후 두 달 만에 시리즈 B 스타트업 프론트엔드 개발자로 입사</b>했고, 지금은 제가 만든 화면을 수십만 명이 씁니다.</>
    ),
  },
  {
    avatar: 'r2', initial: '민', name: '박민재', info: '15기 수료 · 타 부트캠프 재수강', badge: '무신사 입사',
    quote: (
      <>다른 부트캠프 수료 후에도 취업이 안 돼서 재수강한 케이스입니다. 차이는 명확했어요. 여기는 <b>코드 리뷰가 진짜 혹독합니다.</b> 변수명 하나까지 "왜?"를 물어보는데, 그 덕에 기술면접에서 제 코드의 모든 결정을 설명할 수 있었습니다. 면접관이 "주니어답지 않다"고 했던 게 최고의 칭찬이었어요.</>
    ),
  },
  {
    avatar: 'r3', initial: '수', name: '정수빈', info: '16기 수료 · 前 기계설비 엔지니어', badge: '두나무 입사',
    quote: (
      <>지방에 살아서 온라인 과정을 골랐는데, 오프라인보다 빡셉니다(웃음). 아침 스크럼에 1분만 늦어도 팀원들에게 미안해지는 구조라 14주 내내 긴장감이 유지됐어요. 데모데이 때 발표한 프로젝트를 보고 <b>참관하셨던 파트너사에서 먼저 면접 제안</b>이 왔습니다. 연봉도 전 직장보다 1,100만 원 올랐고요.</>
    ),
  },
]

const TIMELINE = [
  {
    date: '06.30 (화) ~ 07.27 (월)', title: '서류 접수', dday: '진행 중', done: true,
    desc: '지원서 작성에는 10분이면 충분합니다. 코딩 경험이 없어도 지원할 수 있으며, 학력·전공·나이 제한이 없습니다.',
  },
  {
    date: '07.29 (수) ~ 08.04 (화)', title: '사전 학습 과제',
    desc: '합격자에게 온라인 사전 과제(약 15시간 분량)가 제공됩니다. 프로그래밍 기초 감각을 미리 익혀 개강 첫 주의 진입 장벽을 낮춥니다.',
  },
  {
    date: '08.06 (목) ~ 08.08 (토)', title: '온라인 인터뷰',
    desc: '멘토와의 20분 화상 인터뷰입니다. 실력 테스트가 아니라 학습 의지와 14주 풀타임 몰입 가능 여부를 확인하는 자리입니다.',
  },
  {
    date: '08.11 (화) 14:00', title: '최종 합격 발표',
    desc: '문자와 이메일로 개별 안내되며, 등록 절차와 온보딩 가이드가 함께 발송됩니다. 등록 마감은 8월 14일(금)입니다.',
  },
  {
    date: '08.18 (화) 10:00', title: '17기 개강 🚀',
    desc: '오리엔테이션과 팀 빌딩으로 14주의 여정을 시작합니다. 12월 초 데모데이, 12월 중순 수료 예정입니다.',
  },
]

/* ---------- 데이터: 가격 · FAQ ---------- */
const PLANS = [
  {
    name: '라이트 플랜', desc: '커리큘럼만 필요한 독학형 학습자',
    original: '정가 3,200,000원', amount: '2,240,000', save: '얼리버드 30% 할인',
    features: [
      { t: '14주 전체 커리큘럼 & 라이브 강의' },
      { t: '강의 다시보기 1년 제공' },
      { t: '팀 프로젝트 2회 참여' },
      { t: '슬랙 커뮤니티 질의응답' },
      { t: '1:1 전담 멘토링', muted: true },
      { t: '커리어 트랙 (이력서·모의면접)', muted: true },
    ],
    cta: '라이트로 시작하기',
  },
  {
    name: '스탠다드 플랜', desc: '취업이 목표라면 이 플랜입니다', featured: true, flag: '★ 수강생 87%의 선택',
    original: '정가 5,400,000원', amount: '3,780,000', save: '얼리버드 30% 할인 · 162만 원 절약',
    features: [
      { t: '라이트 플랜의 모든 혜택' },
      { t: '1:8 전담 멘토링 + 격주 1:1 면담' },
      { t: '주 2회 라이브 코드 리뷰 (총 112회)' },
      { t: '커리어 트랙 전체 (첨삭·모의면접 3회)' },
      { t: '파트너사 128곳 채용 연계' },
      { t: '취업 미확정 시 50% 환급 보장' },
    ],
    cta: '얼리버드로 등록하기',
  },
  {
    name: '프로 플랜', desc: '빅테크·대기업이 목표인 학습자',
    original: '정가 7,800,000원', amount: '5,850,000', save: '얼리버드 25% 할인',
    features: [
      { t: '스탠다드 플랜의 모든 혜택' },
      { t: '1:1 전담 멘토 (주 1회 개인 세션)' },
      { t: '알고리즘·CS 심화 트랙 8주 추가' },
      { t: '빅테크 출신 멘토 모의면접 5회' },
      { t: '수료 후 6개월 커리어 케어 연장' },
    ],
    cta: '프로로 도전하기',
  },
]

const FAQS = [
  {
    q: '코딩을 한 번도 해본 적이 없는데 따라갈 수 있나요?',
    a: (
      <>네, 가능합니다. 실제로 <b>수강생의 68%가 비전공·무경험자</b>입니다. 개강 전 2주간의 사전 학습 과제로 기초를 다지고, 1~3주 차 커리큘럼이 완전 입문자 기준으로 설계되어 있습니다. 다만 14주간 평일 풀타임(10:00–19:00) 몰입이 필수이므로, 학습 시간 확보가 어려운 분께는 권하지 않습니다.</>
    ),
  },
  {
    q: '100% 온라인이면 오프라인 부트캠프보다 배움의 밀도가 떨어지지 않나요?',
    a: (
      <>오히려 반대입니다. 매일 아침 데일리 스크럼으로 하루를 시작하고, 화상 페어 프로그래밍과 몹 프로그래밍이 상시 진행되어 혼자 방치되는 시간이 없습니다. 출석·과제 제출·코드 리뷰 반영률이 모두 시스템으로 트래킹되며, <b>완주율 89%</b>는 국내 온·오프라인을 통틀어 최상위권 수치입니다.</>
    ),
  },
  {
    q: '취업률 92.4%는 어떻게 계산된 수치인가요?',
    a: (
      <>15~16기 수료생 중 구직 활동을 한 인원을 분모로, <b>수료 후 6개월 내 개발 직군 정규직·계약직 입사가 확정된 인원</b>을 분자로 계산했습니다. 구직 의사가 없는 인원(창업, 진학 등)은 제외했으며, 기수별 상세 취업 리포트는 설명회에서 원본 데이터와 함께 공개합니다. 부풀린 수치가 아니라 검증 가능한 수치임을 약속드립니다.</>
    ),
  },
  {
    q: '환불 규정이 어떻게 되나요?',
    a: (
      <>개강 전에는 전액 환불, <b>개강 후 7일 이내에는 100% 환불</b>됩니다. 이후에는 평생교육법 및 학원법 표준 환불 규정에 따라 잔여 기간에 비례해 환불됩니다. 또한 스탠다드 플랜 이상은 커리큘럼·커리어 트랙을 모두 이수하고도 6개월 내 취업이 확정되지 않을 경우 수강료의 50%를 환급하는 취업 보장 제도가 별도로 적용됩니다.</>
    ),
  },
  {
    q: '수강료 분할 납부나 국비 지원이 가능한가요?',
    a: (
      <>신용카드 <b>최대 12개월 무이자 할부</b>를 지원하며, 제휴 금융사를 통한 후불 분납(취업 후 상환) 옵션도 준비되어 있습니다. 본 과정은 자체 커리큘럼의 자율성을 지키기 위해 국비(K-디지털 트레이닝) 과정으로 운영하지 않습니다. 대신 얼리버드 할인과 수료생 추천 할인(10만 원)을 중복 적용받을 수 있습니다.</>
    ),
  },
  {
    q: '수료 후에도 지원을 받을 수 있나요?',
    a: (
      <>네. 수료 후에도 <b>취업 확정 시점까지 커리어 코칭이 무기한 제공</b>되며(스탠다드 이상), 3,800명 규모의 수료생 커뮤니티 "리프터스"에 평생 소속됩니다. 현직자 네트워킹 밋업이 분기마다 열리고, 이직 시기에 재첨삭·모의면접을 할인가로 이용할 수 있습니다. 첫 취업이 아니라 커리어 전체를 함께한다는 것이 코드리프트의 운영 철학입니다.</>
    ),
  },
  {
    q: '노트북 사양이나 준비물이 따로 있나요?',
    a: (
      <>메모리 <b>16GB 이상의 노트북(맥/윈도우 무관)</b>과 화상 회의가 가능한 웹캠·마이크만 있으면 됩니다. 개발에 필요한 모든 도구는 무료·오픈소스이며, 실습용 클라우드(AWS) 비용은 교육 기간 동안 코드리프트가 크레딧으로 전액 지원합니다. 노트북 사양이 애매하다면 지원서에 적어주세요. 개별 상담해 드립니다.</>
    ),
  },
]

const STATS = [
  { target: 92.4, decimals: 1, prefix: '', suffix: '%', label: '수료 후 취업률', note: '6개월 내 · 15~16기 기준' },
  { target: 3812, decimals: 0, prefix: '', suffix: '명', label: '누적 수료생', note: '2021년 1기 ~ 2026년 16기' },
  { target: 41, decimals: 0, prefix: '+', suffix: '%', label: '평균 연봉 상승률', note: '이직·전직자 응답 기준' },
  { target: 128, decimals: 0, prefix: '', suffix: '개사', label: '채용 파트너사', note: '수료생 우선 서류 검토' },
]

const NAV_LINKS = [
  ['#values', '과정 소개'],
  ['#curriculum', '커리큘럼'],
  ['#mentors', '강사진'],
  ['#reviews', '후기'],
  ['#pricing', '수강료'],
  ['#faq', 'FAQ'],
]

/* ============================================================
   컴포넌트
   ============================================================ */
export default function T26OnlineCourse() {
  const rootRef = useRef(null)
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [openWeek, setOpenWeek] = useState(0) // 1주차 기본 오픈
  const [openFaq, setOpenFaq] = useState(-1)

  /* 내비게이션: 스크롤 시 배경 전환 */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  /* 모바일 메뉴: ESC · 데스크톱 리사이즈 시 닫기 */
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') setMenuOpen(false)
    }
    const onResize = () => {
      if (window.innerWidth > 768) setMenuOpen(false)
    }
    document.addEventListener('keydown', onKey)
    window.addEventListener('resize', onResize)
    return () => {
      document.removeEventListener('keydown', onKey)
      window.removeEventListener('resize', onResize)
    }
  }, [])

  /* 스크롤 등장 애니메이션 (stagger) */
  useEffect(() => {
    const root = rootRef.current
    if (!root) return undefined
    const els = root.querySelectorAll('.reveal')
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced || !('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('in'))
      return undefined
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return
          const el = entry.target
          const siblings = Array.prototype.filter.call(
            el.parentElement ? el.parentElement.children : [],
            (child) => child.classList && child.classList.contains('reveal'),
          )
          const index = siblings.indexOf(el)
          el.style.transitionDelay = `${index > 0 ? Math.min(index, 6) * 90 : 0}ms`
          el.classList.add('in')
          io.unobserve(el)
        })
      },
      { threshold: 0.15, rootMargin: '0px 0px -40px 0px' },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  /* 숫자 카운트업 (IntersectionObserver 트리거) */
  useEffect(() => {
    const root = rootRef.current
    if (!root) return undefined
    const els = root.querySelectorAll('.countup')
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const rafIds = new Set()
    const fmt = (value, decimals) =>
      decimals > 0 ? value.toFixed(decimals) : Math.round(value).toLocaleString('ko-KR')

    const animate = (el) => {
      const target = parseFloat(el.dataset.target)
      const decimals = parseInt(el.dataset.decimals || '0', 10)
      if (Number.isNaN(target)) return
      if (reduced) {
        el.textContent = fmt(target, decimals)
        return
      }
      const duration = 1800
      let start = null
      const step = (ts) => {
        if (start === null) start = ts
        const progress = Math.min((ts - start) / duration, 1)
        const eased = 1 - Math.pow(1 - progress, 3)
        el.textContent = fmt(target * eased, decimals)
        if (progress < 1) rafIds.add(requestAnimationFrame(step))
      }
      rafIds.add(requestAnimationFrame(step))
    }

    if (!('IntersectionObserver' in window)) {
      els.forEach(animate)
      return () => rafIds.forEach((id) => cancelAnimationFrame(id))
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return
          animate(entry.target)
          io.unobserve(entry.target)
        })
      },
      { threshold: 0.4 },
    )
    els.forEach((el) => io.observe(el))
    return () => {
      io.disconnect()
      rafIds.forEach((id) => cancelAnimationFrame(id))
    }
  }, [])

  /* 부드러운 앵커 스크롤 — 해시 라우터를 건드리지 않도록 preventDefault */
  const onAnchorClick = (e) => {
    const anchor = e.target.closest ? e.target.closest('a[href^="#"]') : null
    if (!anchor) return
    e.preventDefault()
    setMenuOpen(false)
    const id = anchor.getAttribute('href').slice(1)
    if (!id) return
    const target = rootRef.current ? rootRef.current.querySelector(`#${id}`) : null
    if (!target) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const top = target.getBoundingClientRect().top + window.scrollY - 64
    window.scrollTo({ top, behavior: reduced ? 'auto' : 'smooth' })
  }

  /* 얼리버드 D-day (마감 2026-07-27 기준 자동 계산) */
  const ebText = useMemo(() => {
    const deadline = new Date(2026, 6, 27, 23, 59, 59)
    const diffDays = Math.ceil((deadline - new Date()) / (1000 * 60 * 60 * 24))
    if (diffDays > 0) return `D-${diffDays} · 07.27 (월) 23:59`
    if (diffDays === 0) return 'D-DAY · 오늘 23:59 마감'
    return '얼리버드 마감'
  }, [])

  return (
    <div className="t26" ref={rootRef} onClick={onAnchorClick}>
      <style>{`
/* ============================================================
   0. 토큰 & 스코프 리셋 (.t26 하위 전용)
   ============================================================ */
.t26{
  --indigo-50:#EEF2FF; --indigo-100:#E0E7FF; --indigo-200:#C7D2FE; --indigo-300:#A5B4FC;
  --indigo-400:#818CF8; --indigo-500:#6366F1; --indigo-600:#4F46E5; --indigo-700:#4338CA;
  --violet-500:#8B5CF6; --violet-600:#7C3AED;
  --ink-900:#0F1029; --ink-700:#232455;
  --gray-900:#111827; --gray-700:#374151; --gray-600:#4B5563; --gray-500:#6B7280;
  --gray-300:#D1D5DB; --gray-200:#E5E7EB; --gray-100:#F3F4F6; --gray-50:#F9FAFB;
  --amber-400:#FBBF24;
  --grad-main:linear-gradient(120deg,#4F46E5 0%,#7C3AED 55%,#A78BFA 100%);
  --grad-soft:linear-gradient(135deg,#EEF2FF 0%,#F5F3FF 100%);
  --grad-dark:linear-gradient(150deg,#0F1029 0%,#1E1B4B 55%,#312E81 100%);
  --font-body:"Pretendard Variable",Pretendard,-apple-system,BlinkMacSystemFont,system-ui,Roboto,"Helvetica Neue","Segoe UI","Apple SD Gothic Neo","Noto Sans KR","Malgun Gothic",sans-serif;
  --font-display:"Space Grotesk","Pretendard Variable",Pretendard,-apple-system,system-ui,sans-serif;
  --radius-md:16px; --radius-lg:24px; --radius-xl:32px;
  --shadow-hover:0 16px 40px rgba(79,70,229,.18);
  --shadow-cta:0 8px 24px rgba(79,70,229,.35);
  --container:1160px; --nav-h:72px;
  --fs-hero:clamp(2.1rem,1.2rem + 4.2vw,3.9rem);
  --fs-h2:clamp(1.6rem,1.15rem + 2vw,2.5rem);
  --fs-h3:clamp(1.15rem,1rem + .7vw,1.45rem);
  --fs-lead:clamp(1rem,.95rem + .35vw,1.2rem);
  --fs-body:clamp(.95rem,.9rem + .2vw,1.05rem);
  font-family:var(--font-body);
  color:var(--gray-900);
  background:#fff;
  line-height:1.65;
  word-break:keep-all;
  overflow-x:clip;
  -webkit-text-size-adjust:100%;
}
.t26 *,.t26 *::before,.t26 *::after{margin:0;padding:0;box-sizing:border-box}
.t26 img,.t26 svg{display:block;max-width:100%}
.t26 button{font-family:inherit;cursor:pointer;border:none;background:none;color:inherit;font-size:inherit;line-height:inherit}
.t26 a{color:inherit;text-decoration:none}
.t26 ul,.t26 ol{list-style:none}
.t26 ::selection{background:var(--indigo-600);color:#fff}

/* ============================================================
   1. 공통 유틸
   ============================================================ */
.t26 .container{width:100%;max-width:var(--container);margin-inline:auto;padding-inline:clamp(20px,4vw,32px)}
.t26 .section{padding-block:clamp(72px,10vw,120px)}
.t26 .section-head{max-width:680px;margin-bottom:clamp(40px,6vw,64px)}
.t26 .section-head.center{margin-inline:auto;text-align:center}
.t26 .eyebrow{
  display:inline-flex;align-items:center;gap:8px;
  font-size:.82rem;font-weight:700;letter-spacing:.08em;
  color:var(--indigo-600);text-transform:uppercase;
  padding:6px 14px;border-radius:999px;
  background:var(--indigo-50);border:1px solid var(--indigo-100);
  margin-bottom:18px;
}
.t26 .eyebrow::before{content:"";width:6px;height:6px;border-radius:50%;background:var(--indigo-600)}
.t26 .section-title{font-size:var(--fs-h2);font-weight:800;line-height:1.28;letter-spacing:-.02em;color:var(--ink-900)}
.t26 .section-desc{margin-top:16px;font-size:var(--fs-lead);color:var(--gray-600)}
.t26 .grad-text{
  background:var(--grad-main);
  -webkit-background-clip:text;background-clip:text;
  -webkit-text-fill-color:transparent;color:transparent;
}
.t26 .btn{
  display:inline-flex;align-items:center;justify-content:center;gap:8px;
  font-weight:700;font-size:1rem;line-height:1;
  padding:16px 30px;border-radius:14px;
  transition:transform .25s ease,box-shadow .25s ease,background .25s ease,color .25s ease;
  will-change:transform;
}
.t26 .btn-primary{background:var(--grad-main);color:#fff;box-shadow:var(--shadow-cta)}
.t26 .btn-primary:hover{transform:translateY(-3px);box-shadow:0 14px 32px rgba(79,70,229,.45)}
.t26 .btn-ghost{background:rgba(255,255,255,.08);color:#fff;border:1px solid rgba(255,255,255,.28);backdrop-filter:blur(6px)}
.t26 .btn-ghost:hover{background:rgba(255,255,255,.16);transform:translateY(-3px)}
.t26 .btn-outline{border:1.5px solid var(--indigo-200);color:var(--indigo-700);background:#fff}
.t26 .btn-outline:hover{border-color:var(--indigo-600);background:var(--indigo-50);transform:translateY(-3px)}
.t26 .btn .arrow{transition:transform .25s ease}
.t26 .btn:hover .arrow{transform:translateX(4px)}

/* 스크롤 등장 애니메이션 */
.t26 .reveal{opacity:0;transform:translateY(28px);transition:opacity .7s cubic-bezier(.22,.61,.36,1),transform .7s cubic-bezier(.22,.61,.36,1)}
.t26 .reveal.in{opacity:1;transform:none}

/* ============================================================
   2. 내비게이션
   ============================================================ */
.t26 .nav{
  position:fixed;inset:0 0 auto 0;z-index:100;
  height:var(--nav-h);
  transition:background .35s ease,box-shadow .35s ease;
}
.t26 .nav.scrolled{
  background:rgba(255,255,255,.88);
  backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);
  box-shadow:0 1px 0 rgba(15,16,41,.08),0 8px 24px rgba(15,16,41,.06);
}
.t26 .nav-inner{
  max-width:var(--container);margin-inline:auto;height:100%;
  padding-inline:clamp(20px,4vw,32px);
  display:flex;align-items:center;justify-content:space-between;gap:24px;
}
.t26 .logo{display:flex;align-items:center;gap:10px;font-family:var(--font-display);font-weight:700;font-size:1.3rem;letter-spacing:-.02em;color:#fff;transition:color .35s ease}
.t26 .nav.scrolled .logo{color:var(--ink-900)}
.t26 .logo-mark{width:34px;height:34px;flex:none}
.t26 .nav-links{display:flex;align-items:center;gap:6px}
.t26 .nav-links a{
  font-size:.95rem;font-weight:600;color:rgba(255,255,255,.85);
  padding:10px 14px;border-radius:10px;
  transition:color .25s ease,background .25s ease;
}
.t26 .nav-links a:hover{color:#fff;background:rgba(255,255,255,.12)}
.t26 .nav.scrolled .nav-links a{color:var(--gray-600)}
.t26 .nav.scrolled .nav-links a:hover{color:var(--indigo-700);background:var(--indigo-50)}
.t26 .nav-cta{
  font-size:.92rem;font-weight:700;color:#fff;
  padding:11px 22px;border-radius:12px;
  background:var(--grad-main);box-shadow:0 4px 14px rgba(79,70,229,.35);
  transition:transform .25s ease,box-shadow .25s ease;
}
.t26 .nav-cta:hover{transform:translateY(-2px);box-shadow:0 8px 20px rgba(79,70,229,.45)}
/* 햄버거 */
.t26 .hamburger{
  display:none;width:44px;height:44px;border-radius:12px;
  flex-direction:column;align-items:center;justify-content:center;gap:5px;
}
.t26 .hamburger span{
  display:block;width:22px;height:2px;border-radius:2px;
  background:#fff;transition:transform .3s ease,opacity .3s ease,background .35s ease;
}
.t26 .nav.scrolled .hamburger span{background:var(--ink-900)}
.t26 .hamburger.open span:nth-child(1){transform:translateY(7px) rotate(45deg)}
.t26 .hamburger.open span:nth-child(2){opacity:0}
.t26 .hamburger.open span:nth-child(3){transform:translateY(-7px) rotate(-45deg)}
/* 모바일 메뉴 */
.t26 .mobile-menu{
  position:fixed;top:var(--nav-h);left:0;right:0;z-index:99;
  background:rgba(255,255,255,.97);backdrop-filter:blur(16px);
  box-shadow:0 24px 48px rgba(15,16,41,.14);
  padding:12px 20px 24px;
  display:flex;flex-direction:column;gap:4px;
  transform:translateY(-8px);opacity:0;visibility:hidden;pointer-events:none;
  transition:transform .3s ease,opacity .3s ease,visibility .3s;
}
.t26 .mobile-menu.open{transform:none;opacity:1;visibility:visible;pointer-events:auto}
.t26 .mobile-menu a{
  font-size:1.05rem;font-weight:600;color:var(--gray-700);
  padding:14px 12px;border-radius:12px;transition:background .2s ease,color .2s ease;
}
.t26 .mobile-menu a:hover{background:var(--indigo-50);color:var(--indigo-700)}
.t26 .mobile-menu .mobile-cta{
  margin-top:10px;text-align:center;color:#fff;font-weight:700;justify-content:center;
  background:var(--grad-main);box-shadow:var(--shadow-cta);
}
.t26 .mobile-menu .mobile-cta:hover{color:#fff;background:var(--grad-main)}

/* ============================================================
   3. 히어로
   ============================================================ */
.t26 .hero{
  position:relative;overflow:hidden;color:#fff;
  background:var(--grad-dark);
  padding-top:calc(var(--nav-h) + clamp(56px,9vw,110px));
  padding-bottom:clamp(80px,11vw,150px);
}
.t26 .hero-bg{position:absolute;inset:0;pointer-events:none}
.t26 .hero-orb{position:absolute;border-radius:50%;filter:blur(70px);opacity:.55}
.t26 .hero-orb.o1{width:520px;height:520px;background:radial-gradient(circle,#6366F1,transparent 70%);top:-160px;right:-120px}
.t26 .hero-orb.o2{width:420px;height:420px;background:radial-gradient(circle,#7C3AED,transparent 70%);bottom:-180px;left:-140px;opacity:.45}
.t26 .hero-grid-svg{position:absolute;inset:0;width:100%;height:100%;opacity:.5}
.t26 .hero-inner{position:relative;display:grid;grid-template-columns:1.05fr .95fr;gap:clamp(40px,6vw,72px);align-items:center}
.t26 .hero-badge{
  display:inline-flex;align-items:center;gap:10px;
  font-size:.85rem;font-weight:600;color:var(--indigo-200);
  border:1px solid rgba(165,180,252,.35);border-radius:999px;
  padding:8px 16px;background:rgba(99,102,241,.14);
  margin-bottom:26px;
}
.t26 .hero-badge .dot{width:8px;height:8px;border-radius:50%;background:#34D399;animation:t26pulse 2s ease-in-out infinite}
@keyframes t26pulse{0%,100%{box-shadow:0 0 0 3px rgba(52,211,153,.25)}50%{box-shadow:0 0 0 7px rgba(52,211,153,.08)}}
.t26 .hero h1{font-size:var(--fs-hero);font-weight:800;line-height:1.22;letter-spacing:-.025em}
.t26 .hero h1 .hl{
  background:linear-gradient(100deg,#A5B4FC,#C4B5FD 60%,#E9D5FF);
  -webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;color:transparent;
}
.t26 .hero-lead{margin-top:22px;font-size:var(--fs-lead);color:#C7CBEA;max-width:520px;line-height:1.75}
.t26 .hero-actions{margin-top:36px;display:flex;flex-wrap:wrap;gap:14px}
.t26 .hero-meta{margin-top:40px;display:flex;flex-wrap:wrap;gap:26px}
.t26 .hero-meta-item{display:flex;flex-direction:column;gap:2px}
.t26 .hero-meta-item b{font-family:var(--font-display);font-size:1.35rem;font-weight:700;color:#fff}
.t26 .hero-meta-item span{font-size:.82rem;color:#9AA0CE}
/* 히어로 비주얼: 코드 에디터 목업 */
.t26 .hero-visual{position:relative}
.t26 .code-window{
  background:rgba(17,18,48,.85);
  border:1px solid rgba(165,180,252,.22);
  border-radius:var(--radius-lg);
  box-shadow:0 30px 80px rgba(5,6,25,.55);
  backdrop-filter:blur(8px);
  overflow:hidden;
  transform:rotate(1.2deg);
}
.t26 .code-titlebar{display:flex;align-items:center;gap:8px;padding:14px 18px;border-bottom:1px solid rgba(165,180,252,.14)}
.t26 .code-titlebar i{width:11px;height:11px;border-radius:50%}
.t26 .code-titlebar i:nth-of-type(1){background:#F87171}
.t26 .code-titlebar i:nth-of-type(2){background:#FBBF24}
.t26 .code-titlebar i:nth-of-type(3){background:#34D399}
.t26 .code-titlebar em{margin-left:10px;font-style:normal;font-size:.78rem;color:#8E94C9;font-family:var(--font-display)}
.t26 .code-body{padding:22px 24px;font-family:"Space Grotesk",ui-monospace,SFMono-Regular,Menlo,monospace;font-size:.82rem;line-height:1.9;color:#B9BEE8}
.t26 .code-body .ln{display:flex;gap:16px}
.t26 .code-body .no{color:#4A4E85;user-select:none;width:14px;text-align:right;flex:none}
.t26 .code-body .ind{padding-left:1.2em}
.t26 .tk-key{color:#A78BFA}.t26 .tk-str{color:#6EE7B7}.t26 .tk-fn{color:#93C5FD}.t26 .tk-num{color:#FBBF24}.t26 .tk-cm{color:#5C6199}
.t26 .float-card{
  position:absolute;background:#fff;border-radius:18px;
  box-shadow:0 20px 50px rgba(5,6,25,.4);
  padding:16px 20px;display:flex;align-items:center;gap:14px;
  animation:t26floaty 5.5s ease-in-out infinite;
}
.t26 .float-card .fc-icon{width:42px;height:42px;border-radius:12px;display:grid;place-items:center;flex:none}
.t26 .float-card b{display:block;font-size:.95rem;color:var(--ink-900);line-height:1.3}
.t26 .float-card span{font-size:.75rem;color:var(--gray-500)}
.t26 .float-card.f1{top:-26px;right:-8px;animation-delay:.4s}
.t26 .float-card.f1 .fc-icon{background:var(--indigo-50)}
.t26 .float-card.f2{bottom:-30px;left:-14px;animation-delay:1.6s}
.t26 .float-card.f2 .fc-icon{background:#ECFDF5}
@keyframes t26floaty{0%,100%{transform:translateY(0)}50%{transform:translateY(-12px)}}
/* 파트너 로고 스트립 */
.t26 .partner-strip{margin-top:clamp(60px,8vw,90px);position:relative}
.t26 .partner-strip p{text-align:center;font-size:.85rem;font-weight:600;color:#8E94C9;letter-spacing:.06em;margin-bottom:24px}
.t26 .partner-logos{display:flex;flex-wrap:wrap;justify-content:center;gap:clamp(20px,4vw,48px)}
.t26 .partner-logos span{
  font-family:var(--font-display);font-weight:700;font-size:1.05rem;
  color:rgba(199,203,234,.55);letter-spacing:.02em;
  transition:color .3s ease;
}
.t26 .partner-logos span:hover{color:#fff}

/* ============================================================
   4. 성과 수치 (카운트업)
   ============================================================ */
.t26 .stats{background:#fff;position:relative}
.t26 .stats-band{
  background:var(--grad-main);border-radius:var(--radius-xl);
  padding:clamp(40px,6vw,64px) clamp(24px,5vw,64px);
  display:grid;grid-template-columns:repeat(4,1fr);gap:clamp(24px,4vw,40px);
  box-shadow:0 24px 60px rgba(79,70,229,.35);
  position:relative;overflow:hidden;
  margin-top:calc(-1 * clamp(48px,7vw,80px));
}
.t26 .stats-band::before{
  content:"";position:absolute;inset:0;
  background:radial-gradient(600px 300px at 85% -20%,rgba(255,255,255,.22),transparent 60%);
  pointer-events:none;
}
.t26 .stat-item{text-align:center;color:#fff;position:relative}
.t26 .stat-value{font-family:var(--font-display);font-size:clamp(2rem,1.4rem + 2.6vw,3.2rem);font-weight:700;line-height:1.1;letter-spacing:-.01em}
.t26 .stat-value .suffix{font-size:.6em;font-weight:700;margin-left:2px}
.t26 .stat-label{margin-top:8px;font-size:.9rem;font-weight:600;color:rgba(255,255,255,.85)}
.t26 .stat-note{margin-top:2px;font-size:.72rem;color:rgba(255,255,255,.6)}

/* ============================================================
   5. 핵심 가치
   ============================================================ */
.t26 .values{background:var(--gray-50)}
.t26 .values-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:24px}
.t26 .value-card{
  background:#fff;border:1px solid var(--gray-200);border-radius:var(--radius-lg);
  padding:34px 30px;
  transition:transform .3s ease,box-shadow .3s ease,border-color .3s ease;
}
.t26 .value-card:hover{transform:translateY(-6px);box-shadow:var(--shadow-hover);border-color:var(--indigo-200)}
.t26 .value-icon{
  width:56px;height:56px;border-radius:16px;display:grid;place-items:center;
  background:var(--grad-soft);border:1px solid var(--indigo-100);margin-bottom:22px;
}
.t26 .value-card h3{font-size:var(--fs-h3);font-weight:800;color:var(--ink-900);margin-bottom:12px;letter-spacing:-.01em}
.t26 .value-card p{font-size:var(--fs-body);color:var(--gray-600)}
.t26 .value-card .value-tag{
  display:inline-block;margin-top:18px;font-size:.78rem;font-weight:700;
  color:var(--indigo-700);background:var(--indigo-50);
  padding:5px 12px;border-radius:999px;
}

/* ============================================================
   6. 커리큘럼 아코디언
   ============================================================ */
.t26 .curriculum{background:#fff}
.t26 .curriculum-layout{display:grid;grid-template-columns:340px 1fr;gap:clamp(32px,5vw,64px);align-items:start}
.t26 .curriculum-side{position:sticky;top:calc(var(--nav-h) + 24px)}
.t26 .phase-legend{margin-top:28px;display:flex;flex-direction:column;gap:14px}
.t26 .phase-legend li{display:flex;align-items:center;gap:12px;font-size:.92rem;font-weight:600;color:var(--gray-700)}
.t26 .phase-dot{width:12px;height:12px;border-radius:4px;flex:none}
.t26 .phase-dot.p1{background:var(--indigo-400)}
.t26 .phase-dot.p2{background:var(--indigo-600)}
.t26 .phase-dot.p3{background:var(--violet-600)}
.t26 .phase-dot.p4{background:var(--ink-700)}
.t26 .curriculum-cta-box{
  margin-top:32px;padding:24px;border-radius:var(--radius-md);
  background:var(--grad-soft);border:1px solid var(--indigo-100);
}
.t26 .curriculum-cta-box strong{display:block;font-size:1rem;color:var(--ink-900);margin-bottom:6px}
.t26 .curriculum-cta-box p{font-size:.85rem;color:var(--gray-600);margin-bottom:16px}
.t26 .curriculum-cta-box .btn{padding:12px 22px;font-size:.9rem}
.t26 .acc-list{display:flex;flex-direction:column;gap:12px}
.t26 .acc-item{
  border:1px solid var(--gray-200);border-radius:var(--radius-md);
  background:#fff;overflow:hidden;
  transition:border-color .3s ease,box-shadow .3s ease;
}
.t26 .acc-item.active{border-color:var(--indigo-300);box-shadow:0 8px 28px rgba(79,70,229,.12)}
.t26 .acc-header{
  width:100%;display:flex;align-items:center;gap:16px;
  padding:20px 22px;text-align:left;
  transition:background .25s ease;
}
.t26 .acc-header:hover{background:var(--indigo-50)}
.t26 .acc-item.active .acc-header:hover{background:transparent}
.t26 .acc-week{
  flex:none;width:58px;height:58px;border-radius:14px;
  display:grid;place-items:center;
  font-family:var(--font-display);font-weight:700;font-size:.72rem;
  color:#fff;line-height:1.15;text-align:center;
}
.t26 .acc-week b{font-size:1.15rem;display:block}
.t26 .acc-week.p1{background:linear-gradient(135deg,#818CF8,#6366F1)}
.t26 .acc-week.p2{background:linear-gradient(135deg,#6366F1,#4F46E5)}
.t26 .acc-week.p3{background:linear-gradient(135deg,#7C3AED,#8B5CF6)}
.t26 .acc-week.p4{background:linear-gradient(135deg,#232455,#3730A3)}
.t26 .acc-title-wrap{flex:1;min-width:0}
.t26 .acc-title{display:block;font-size:1.05rem;font-weight:800;color:var(--ink-900);letter-spacing:-.01em}
.t26 .acc-sub{display:block;margin-top:3px;font-size:.83rem;color:var(--gray-500)}
.t26 .acc-chevron{
  flex:none;width:34px;height:34px;border-radius:50%;
  display:grid;place-items:center;
  background:var(--gray-100);color:var(--gray-600);
  transition:transform .35s ease,background .3s ease,color .3s ease;
}
.t26 .acc-item.active .acc-chevron{transform:rotate(180deg);background:var(--indigo-600);color:#fff}
/* 패널 열림/닫힘 — grid-template-rows 트랜지션 */
.t26 .acc-panel{display:grid;grid-template-rows:0fr;transition:grid-template-rows .45s cubic-bezier(.4,0,.2,1)}
.t26 .acc-item.active .acc-panel{grid-template-rows:1fr}
.t26 .acc-panel-clip{overflow:hidden;min-height:0}
.t26 .acc-panel-inner{padding:20px 22px 26px 96px;border-top:1px dashed var(--gray-200)}
.t26 .acc-panel-inner ul{display:flex;flex-direction:column;gap:10px}
.t26 .acc-panel-inner li{
  position:relative;padding-left:24px;
  font-size:.93rem;color:var(--gray-600);
}
.t26 .acc-panel-inner li::before{
  content:"";position:absolute;left:0;top:9px;
  width:12px;height:12px;border-radius:4px;
  background:var(--indigo-100);border:2px solid var(--indigo-400);
}
.t26 .acc-panel-inner li b{color:var(--ink-900);font-weight:700}
.t26 .acc-output{
  margin-top:18px;display:inline-flex;align-items:center;gap:8px;
  font-size:.8rem;font-weight:700;color:var(--violet-600);
  background:#F5F3FF;border:1px solid #EDE9FE;
  padding:7px 14px;border-radius:999px;
}

/* ============================================================
   7. 강사진
   ============================================================ */
.t26 .mentors{background:var(--grad-dark);color:#fff;position:relative;overflow:hidden}
.t26 .mentors::before{
  content:"";position:absolute;width:600px;height:600px;border-radius:50%;
  background:radial-gradient(circle,rgba(124,58,237,.35),transparent 70%);
  top:-260px;right:-200px;filter:blur(40px);pointer-events:none;
}
.t26 .mentors .section-title{color:#fff}
.t26 .mentors .section-desc{color:#B4B9DF}
.t26 .mentors .eyebrow{background:rgba(99,102,241,.16);border-color:rgba(165,180,252,.3);color:var(--indigo-200)}
.t26 .mentors .eyebrow::before{background:var(--indigo-300)}
.t26 .mentor-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:24px;position:relative}
.t26 .mentor-card{
  background:rgba(255,255,255,.05);
  border:1px solid rgba(165,180,252,.18);
  border-radius:var(--radius-lg);padding:32px 28px;
  transition:transform .3s ease,background .3s ease,border-color .3s ease;
}
.t26 .mentor-card:hover{transform:translateY(-6px);background:rgba(255,255,255,.09);border-color:rgba(165,180,252,.4)}
.t26 .mentor-avatar{
  width:76px;height:76px;border-radius:24px;
  display:grid;place-items:center;
  font-family:var(--font-display);font-size:1.5rem;font-weight:700;color:#fff;
  margin-bottom:22px;position:relative;
}
.t26 .mentor-avatar::after{
  content:"";position:absolute;inset:-5px;border-radius:28px;
  border:1.5px solid rgba(165,180,252,.35);
}
.t26 .mentor-avatar.a1{background:linear-gradient(135deg,#6366F1,#8B5CF6)}
.t26 .mentor-avatar.a2{background:linear-gradient(135deg,#8B5CF6,#D946EF)}
.t26 .mentor-avatar.a3{background:linear-gradient(135deg,#4338CA,#6366F1)}
.t26 .mentor-card h3{font-size:1.25rem;font-weight:800;letter-spacing:-.01em}
.t26 .mentor-role{margin-top:4px;font-size:.88rem;font-weight:600;color:var(--indigo-300)}
.t26 .mentor-bio{margin-top:16px;font-size:.92rem;color:#B4B9DF;line-height:1.7}
.t26 .mentor-tags{margin-top:20px;display:flex;flex-wrap:wrap;gap:8px}
.t26 .mentor-tags span{
  font-size:.75rem;font-weight:600;color:#C7CBEA;
  border:1px solid rgba(165,180,252,.25);border-radius:999px;
  padding:4px 12px;background:rgba(99,102,241,.1);
}

/* ============================================================
   8. 수강 후기
   ============================================================ */
.t26 .reviews{background:var(--gray-50)}
.t26 .review-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:24px}
.t26 .review-card{
  background:#fff;border:1px solid var(--gray-200);border-radius:var(--radius-lg);
  padding:32px 28px;display:flex;flex-direction:column;
  transition:transform .3s ease,box-shadow .3s ease,border-color .3s ease;
}
.t26 .review-card:hover{transform:translateY(-6px);box-shadow:var(--shadow-hover);border-color:var(--indigo-200)}
.t26 .review-stars{display:flex;gap:3px;margin-bottom:18px}
.t26 .review-quote{flex:1;font-size:.96rem;color:var(--gray-700);line-height:1.75}
.t26 .review-quote b{color:var(--indigo-700);font-weight:700}
.t26 .review-footer{margin-top:24px;padding-top:20px;border-top:1px solid var(--gray-100);display:flex;align-items:center;gap:14px}
.t26 .review-avatar{
  width:48px;height:48px;border-radius:50%;flex:none;
  display:grid;place-items:center;font-weight:800;font-size:1rem;color:#fff;
}
.t26 .review-avatar.r1{background:linear-gradient(135deg,#6366F1,#A78BFA)}
.t26 .review-avatar.r2{background:linear-gradient(135deg,#7C3AED,#EC4899)}
.t26 .review-avatar.r3{background:linear-gradient(135deg,#4338CA,#8B5CF6)}
.t26 .review-name{font-size:.95rem;font-weight:800;color:var(--ink-900)}
.t26 .review-info{font-size:.8rem;color:var(--gray-500)}
.t26 .review-badge{
  margin-left:auto;flex:none;font-size:.72rem;font-weight:700;
  color:#065F46;background:#D1FAE5;border-radius:999px;padding:5px 11px;
}

/* ============================================================
   9. 가격표
   ============================================================ */
.t26 .pricing{background:#fff;position:relative}
.t26 .earlybird-banner{
  display:flex;align-items:center;justify-content:center;gap:12px;flex-wrap:wrap;
  background:var(--ink-900);color:#fff;border-radius:999px;
  padding:12px 28px;margin:0 auto clamp(40px,6vw,56px);
  width:fit-content;max-width:100%;
  font-size:.92rem;font-weight:600;
  box-shadow:0 10px 30px rgba(15,16,41,.25);
}
.t26 .earlybird-banner .fire{color:var(--amber-400);font-weight:800}
.t26 .earlybird-banner .deadline{color:var(--indigo-300);font-family:var(--font-display);font-weight:700}
.t26 .earlybird-banner .seats{color:#FCA5A5;font-weight:800}
.t26 .pricing-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:24px;align-items:stretch}
.t26 .price-card{
  position:relative;background:#fff;
  border:1.5px solid var(--gray-200);border-radius:var(--radius-lg);
  padding:38px 32px;display:flex;flex-direction:column;
  transition:transform .3s ease,box-shadow .3s ease,border-color .3s ease;
}
.t26 .price-card:hover{transform:translateY(-6px);box-shadow:var(--shadow-hover)}
.t26 .price-card.featured{
  border-color:transparent;color:#fff;
  background:var(--grad-dark);
  box-shadow:0 24px 60px rgba(30,27,75,.4);
  transform:scale(1.03);
}
.t26 .price-card.featured:hover{transform:scale(1.03) translateY(-6px)}
.t26 .featured-flag{
  position:absolute;top:-15px;left:50%;transform:translateX(-50%);
  background:var(--grad-main);color:#fff;
  font-size:.78rem;font-weight:800;letter-spacing:.04em;
  padding:7px 20px;border-radius:999px;white-space:nowrap;
  box-shadow:0 6px 18px rgba(124,58,237,.4);
}
.t26 .plan-name{font-size:1.1rem;font-weight:800;letter-spacing:-.01em}
.t26 .plan-desc{margin-top:6px;font-size:.85rem;color:var(--gray-500)}
.t26 .price-card.featured .plan-desc{color:#A9AEDB}
.t26 .plan-price{margin-top:26px;padding-bottom:26px;border-bottom:1px solid var(--gray-100)}
.t26 .price-card.featured .plan-price{border-color:rgba(165,180,252,.2)}
.t26 .price-original{
  font-size:.95rem;color:var(--gray-500);text-decoration:line-through;
  text-decoration-color:#F87171;text-decoration-thickness:2px;
}
.t26 .price-card.featured .price-original{color:#8E94C9}
.t26 .price-now{display:flex;align-items:baseline;gap:6px;margin-top:6px}
.t26 .price-now .amount{font-family:var(--font-display);font-size:clamp(1.9rem,1.5rem + 1.4vw,2.6rem);font-weight:700;letter-spacing:-.02em;color:var(--ink-900)}
.t26 .price-card.featured .price-now .amount{color:#fff}
.t26 .price-now .unit{font-size:1rem;font-weight:700;color:var(--gray-600)}
.t26 .price-card.featured .price-now .unit{color:#C7CBEA}
.t26 .price-save{
  display:inline-block;margin-top:10px;
  font-size:.78rem;font-weight:800;color:#B91C1C;
  background:#FEF2F2;border:1px solid #FECACA;border-radius:999px;padding:4px 12px;
}
.t26 .price-card.featured .price-save{color:#FCA5A5;background:rgba(248,113,113,.12);border-color:rgba(248,113,113,.3)}
.t26 .plan-features{margin-top:24px;flex:1;display:flex;flex-direction:column;gap:12px}
.t26 .plan-features li{display:flex;gap:10px;font-size:.9rem;color:var(--gray-600);align-items:flex-start}
.t26 .price-card.featured .plan-features li{color:#C7CBEA}
.t26 .plan-features li svg{flex:none;margin-top:3px}
.t26 .plan-features li.muted{color:var(--gray-300);text-decoration:line-through;padding-left:27px}
.t26 .plan-btn{margin-top:30px;width:100%;padding:16px;border-radius:14px;font-weight:800;font-size:1rem;text-align:center;display:inline-block;transition:transform .25s ease,box-shadow .25s ease,background .25s ease}
.t26 .plan-btn.solid{background:var(--grad-main);color:#fff;box-shadow:var(--shadow-cta)}
.t26 .plan-btn.solid:hover{transform:translateY(-3px);box-shadow:0 14px 32px rgba(79,70,229,.45)}
.t26 .plan-btn.line{border:1.5px solid var(--indigo-200);color:var(--indigo-700);background:#fff}
.t26 .plan-btn.line:hover{background:var(--indigo-50);border-color:var(--indigo-500);transform:translateY(-3px)}
.t26 .pricing-note{margin-top:28px;text-align:center;font-size:.82rem;color:var(--gray-500)}

/* ============================================================
   10. 모집 일정 타임라인
   ============================================================ */
.t26 .schedule{background:var(--gray-50)}
.t26 .timeline{position:relative;max-width:760px;margin-inline:auto;padding-left:32px}
.t26 .timeline::before{
  content:"";position:absolute;left:9px;top:8px;bottom:8px;width:2px;
  background:linear-gradient(180deg,var(--indigo-300),var(--violet-500));border-radius:2px;
}
.t26 .timeline-item{position:relative;padding:0 0 40px 28px}
.t26 .timeline-item:last-child{padding-bottom:0}
.t26 .timeline-item::before{
  content:"";position:absolute;left:-32px;top:6px;
  width:20px;height:20px;border-radius:50%;
  background:#fff;border:5px solid var(--indigo-500);
  box-shadow:0 0 0 5px var(--indigo-100);
}
.t26 .timeline-item.done::before{background:var(--indigo-500);border-color:var(--indigo-200)}
.t26 .timeline-date{
  display:inline-block;font-family:var(--font-display);
  font-size:.82rem;font-weight:700;color:var(--indigo-700);
  background:var(--indigo-50);border:1px solid var(--indigo-100);
  border-radius:999px;padding:4px 14px;margin-bottom:10px;
}
.t26 .timeline-item h3{font-size:1.15rem;font-weight:800;color:var(--ink-900);letter-spacing:-.01em}
.t26 .timeline-item p{margin-top:6px;font-size:.92rem;color:var(--gray-600);max-width:560px}
.t26 .timeline-item .d-day{
  display:inline-block;margin-left:10px;font-size:.75rem;font-weight:800;
  color:#fff;background:var(--violet-600);border-radius:8px;padding:3px 9px;vertical-align:2px;
}

/* ============================================================
   11. FAQ
   ============================================================ */
.t26 .faq{background:#fff}
.t26 .faq-list{max-width:820px;margin-inline:auto;display:flex;flex-direction:column;gap:12px}
.t26 .faq-item{border:1px solid var(--gray-200);border-radius:var(--radius-md);overflow:hidden;transition:border-color .3s ease,box-shadow .3s ease}
.t26 .faq-item.active{border-color:var(--indigo-300);box-shadow:0 8px 28px rgba(79,70,229,.1)}
.t26 .faq-q{
  width:100%;display:flex;align-items:center;gap:16px;
  padding:22px 24px;text-align:left;transition:background .25s ease;
}
.t26 .faq-q:hover{background:var(--indigo-50)}
.t26 .faq-item.active .faq-q:hover{background:transparent}
.t26 .faq-q .q-mark{
  flex:none;font-family:var(--font-display);font-weight:700;font-size:1.05rem;
  width:36px;height:36px;border-radius:10px;display:grid;place-items:center;
  color:var(--indigo-700);background:var(--indigo-50);border:1px solid var(--indigo-100);
}
.t26 .faq-q .q-text{flex:1;font-size:1.02rem;font-weight:700;color:var(--ink-900);letter-spacing:-.01em}
.t26 .faq-q .q-icon{flex:none;width:30px;height:30px;border-radius:50%;display:grid;place-items:center;background:var(--gray-100);color:var(--gray-600);transition:transform .35s ease,background .3s ease,color .3s ease}
.t26 .faq-item.active .q-icon{transform:rotate(180deg);background:var(--indigo-600);color:#fff}
.t26 .faq-a{display:grid;grid-template-rows:0fr;transition:grid-template-rows .4s cubic-bezier(.4,0,.2,1)}
.t26 .faq-item.active .faq-a{grid-template-rows:1fr}
.t26 .faq-a-clip{overflow:hidden;min-height:0}
.t26 .faq-a-inner{padding:0 24px 24px 76px;font-size:.94rem;color:var(--gray-600);line-height:1.75}
.t26 .faq-a-inner b{color:var(--ink-900)}

/* ============================================================
   12. 최종 CTA
   ============================================================ */
.t26 .final-cta{background:var(--gray-50);padding-bottom:clamp(72px,10vw,120px)}
.t26 .cta-box{
  position:relative;overflow:hidden;
  background:var(--grad-dark);border-radius:var(--radius-xl);
  padding:clamp(56px,8vw,88px) clamp(24px,6vw,72px);
  text-align:center;color:#fff;
  box-shadow:0 32px 80px rgba(30,27,75,.4);
}
.t26 .cta-box::before{
  content:"";position:absolute;width:520px;height:520px;border-radius:50%;
  background:radial-gradient(circle,rgba(124,58,237,.45),transparent 68%);
  top:-240px;left:50%;transform:translateX(-50%);filter:blur(30px);pointer-events:none;
}
.t26 .cta-box h2{position:relative;font-size:var(--fs-h2);font-weight:800;line-height:1.3;letter-spacing:-.02em}
.t26 .cta-box p{position:relative;margin-top:16px;font-size:var(--fs-lead);color:#B4B9DF;max-width:560px;margin-inline:auto}
.t26 .cta-actions{position:relative;margin-top:36px;display:flex;justify-content:center;flex-wrap:wrap;gap:14px}
.t26 .cta-caption{position:relative;margin-top:22px;font-size:.82rem;color:#8E94C9}

/* ============================================================
   13. 푸터
   ============================================================ */
.t26 .footer{background:var(--ink-900);color:#9AA0CE;padding:clamp(48px,7vw,72px) 0 36px}
.t26 .footer-top{display:grid;grid-template-columns:1.4fr 1fr 1fr 1fr;gap:clamp(28px,5vw,56px);padding-bottom:44px;border-bottom:1px solid rgba(165,180,252,.14)}
.t26 .footer .logo{color:#fff;margin-bottom:16px}
.t26 .footer-desc{font-size:.88rem;line-height:1.75;max-width:320px}
.t26 .footer h4{font-size:.85rem;font-weight:800;color:#fff;letter-spacing:.05em;margin-bottom:18px}
.t26 .footer-links{display:flex;flex-direction:column;gap:11px}
.t26 .footer-links a{font-size:.88rem;transition:color .25s ease}
.t26 .footer-links a:hover{color:#fff}
.t26 .footer-biz{margin-top:32px;font-size:.78rem;line-height:1.9;color:#6C71A6}
.t26 .footer-biz b{color:#9AA0CE;font-weight:600}
.t26 .footer-bottom{margin-top:24px;display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:14px}
.t26 .footer-bottom small{font-size:.78rem;color:#6C71A6}
.t26 .footer-policy{display:flex;gap:20px}
.t26 .footer-policy a{font-size:.8rem;color:#9AA0CE;transition:color .25s ease}
.t26 .footer-policy a:hover{color:#fff}
.t26 .footer-policy a.strong{color:#C7CBEA;font-weight:700}

/* ============================================================
   14. 반응형
   ============================================================ */
@media (max-width:1024px){
  .t26 .hero-inner{grid-template-columns:1fr;gap:56px}
  .t26 .hero-lead{max-width:100%}
  .t26 .hero-visual{max-width:560px;margin-inline:auto;width:100%}
  .t26 .curriculum-layout{grid-template-columns:1fr}
  .t26 .curriculum-side{position:static}
  .t26 .phase-legend{flex-direction:row;flex-wrap:wrap;gap:12px 24px}
  .t26 .values-grid,.t26 .mentor-grid,.t26 .review-grid{grid-template-columns:repeat(2,1fr)}
  .t26 .stats-band{grid-template-columns:repeat(2,1fr)}
  .t26 .pricing-grid{grid-template-columns:1fr;max-width:520px;margin-inline:auto}
  .t26 .price-card.featured{transform:none;order:-1}
  .t26 .price-card.featured:hover{transform:translateY(-6px)}
  .t26 .footer-top{grid-template-columns:1fr 1fr}
}
@media (max-width:768px){
  .t26 .nav-links,.t26 .nav .nav-cta{display:none}
  .t26 .hamburger{display:flex}
  .t26 .values-grid,.t26 .mentor-grid,.t26 .review-grid{grid-template-columns:1fr}
  .t26 .acc-panel-inner{padding-left:22px}
  .t26 .acc-week{width:50px;height:50px}
  .t26 .float-card.f1{right:0}
  .t26 .float-card.f2{left:0}
  .t26 .hero-meta{gap:18px 28px}
  .t26 .earlybird-banner{border-radius:20px;text-align:center}
  .t26 .timeline{padding-left:26px}
  .t26 .footer-top{grid-template-columns:1fr;gap:32px}
}
@media (max-width:480px){
  .t26 .stats-band{grid-template-columns:1fr 1fr;gap:28px 12px}
  .t26 .hero-actions .btn{width:100%}
  .t26 .cta-actions .btn{width:100%}
  .t26 .code-body{font-size:.72rem;padding:16px}
  .t26 .faq-a-inner{padding-left:24px}
}

/* ============================================================
   15. 모션 최소화
   ============================================================ */
@media (prefers-reduced-motion:reduce){
  .t26 *,.t26 *::before,.t26 *::after{animation-duration:.01ms !important;animation-iteration-count:1 !important;transition-duration:.01ms !important}
  .t26 .reveal{opacity:1;transform:none}
}
      `}</style>

      {/* ================= 내비게이션 ================= */}
      <header>
        <nav className={`nav${scrolled ? ' scrolled' : ''}`} aria-label="주 메뉴">
          <div className="nav-inner">
            <a href="#hero" className="logo" aria-label="코드리프트 홈으로">
              <LogoMark gradId="t26-logo-grad-nav" />
              CodeLift
            </a>
            <div className="nav-links">
              {NAV_LINKS.map(([href, label]) => (
                <a key={href} href={href}>{label}</a>
              ))}
            </div>
            <a href="#pricing" className="nav-cta">17기 지원하기</a>
            <button
              type="button"
              className={`hamburger${menuOpen ? ' open' : ''}`}
              aria-label={menuOpen ? '메뉴 닫기' : '메뉴 열기'}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((v) => !v)}
            >
              <span /><span /><span />
            </button>
          </div>
        </nav>
        <div className={`mobile-menu${menuOpen ? ' open' : ''}`}>
          {NAV_LINKS.map(([href, label]) => (
            <a key={href} href={href}>{label}</a>
          ))}
          <a href="#schedule">모집 일정</a>
          <a href="#pricing" className="btn mobile-cta">17기 지원하기</a>
        </div>
      </header>

      <main>
        {/* ================= 히어로 ================= */}
        <section className="hero" id="hero">
          <div className="hero-bg" aria-hidden="true">
            <svg className="hero-grid-svg" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <pattern id="t26-grid" width="56" height="56" patternUnits="userSpaceOnUse">
                  <path d="M56 0H0v56" fill="none" stroke="rgba(165,180,252,.07)" strokeWidth="1" />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#t26-grid)" />
            </svg>
            <div className="hero-orb o1" />
            <div className="hero-orb o2" />
          </div>
          <div className="container hero-inner">
            <div className="hero-copy">
              <span className="hero-badge"><i className="dot" />17기 얼리버드 모집 중 · 7월 27일 마감</span>
              <h1>비전공자에서<br />현업 개발자까지,<br /><span className="hl">딱 14주면 충분합니다</span></h1>
              <p className="hero-lead">코드리프트 풀스택 부트캠프는 이론 강의가 아니라 실전 프로젝트 4개로 배웁니다. 현직 시니어 개발자의 1:1 코드 리뷰와 전담 커리어 코칭이 수료 후 취업까지 끝까지 함께합니다.</p>
              <div className="hero-actions">
                <a href="#pricing" className="btn btn-primary">얼리버드 신청하기 <span className="arrow" aria-hidden="true">→</span></a>
                <a href="#curriculum" className="btn btn-ghost">커리큘럼 살펴보기</a>
              </div>
              <div className="hero-meta">
                <div className="hero-meta-item"><b>92.4%</b><span>수료 후 6개월 내 취업률</span></div>
                <div className="hero-meta-item"><b>4.9 / 5.0</b><span>수강생 만족도 (2,140개 리뷰)</span></div>
                <div className="hero-meta-item"><b>16기 운영</b><span>2021년부터 검증된 커리큘럼</span></div>
              </div>
            </div>
            <div className="hero-visual" aria-hidden="true">
              <div className="code-window">
                <div className="code-titlebar"><i /><i /><i /><em>career.ts — CodeLift</em></div>
                <div className="code-body">
                  <div className="ln"><span className="no">1</span><span><span className="tk-cm">{'// 14주 뒤의 나'}</span></span></div>
                  <div className="ln"><span className="no">2</span><span><span className="tk-key">const</span> me = <span className="tk-key">new</span> <span className="tk-fn">Developer</span>({'({'}</span></div>
                  <div className="ln"><span className="no">3</span><span className="ind">background: <span className="tk-str">'비전공자'</span>,</span></div>
                  <div className="ln"><span className="no">4</span><span className="ind">stack: [<span className="tk-str">'React'</span>, <span className="tk-str">'Node.js'</span>, <span className="tk-str">'AWS'</span>],</span></div>
                  <div className="ln"><span className="no">5</span><span className="ind">projects: <span className="tk-num">4</span>,</span></div>
                  <div className="ln"><span className="no">6</span><span className="ind">codeReviews: <span className="tk-num">112</span>,</span></div>
                  <div className="ln"><span className="no">7</span><span>{'});'}</span></div>
                  <div className="ln"><span className="no">8</span><span /></div>
                  <div className="ln"><span className="no">9</span><span><span className="tk-key">await</span> me.<span className="tk-fn">liftCareer</span>();</span></div>
                  <div className="ln"><span className="no">10</span><span><span className="tk-cm">{'// → "합격을 축하드립니다" ✓'}</span></span></div>
                </div>
              </div>
              <div className="float-card f1">
                <div className="fc-icon"><Check /></div>
                <div><b>코드 리뷰 완료</b><span>이도현 멘토 · 방금 전</span></div>
              </div>
              <div className="float-card f2">
                <div className="fc-icon">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                    <path d="M22 7 12 13 2 7l10-5 10 5Z" stroke="#10B981" strokeWidth="2" strokeLinejoin="round" />
                    <path d="M6 9.5V15c0 1.5 2.7 3 6 3s6-1.5 6-3V9.5" stroke="#10B981" strokeWidth="2" strokeLinecap="round" />
                  </svg>
                </div>
                <div><b>16기 최종 프로젝트 데모데이</b><span>파트너사 21곳 참관</span></div>
              </div>
            </div>
          </div>
          <div className="container partner-strip">
            <p>수료생들이 합류한 기업</p>
            <div className="partner-logos" aria-label="파트너 기업 목록">
              {['NAVER', 'kakao', 'toss', 'LINE', 'Coupang', '당근', '배달의민족', 'KRAFTON'].map((n) => (
                <span key={n}>{n}</span>
              ))}
            </div>
          </div>
        </section>

        {/* ================= 성과 수치 (카운트업) ================= */}
        <section className="stats" id="stats" aria-label="교육 성과 지표">
          <div className="container">
            <div className="stats-band">
              {STATS.map((s) => (
                <div className="stat-item" key={s.label}>
                  <div className="stat-value">
                    {s.prefix}
                    <span className="countup" data-target={s.target} data-decimals={s.decimals}>0</span>
                    <span className="suffix">{s.suffix}</span>
                  </div>
                  <div className="stat-label">{s.label}</div>
                  <div className="stat-note">{s.note}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ================= 핵심 가치 ================= */}
        <section className="values section" id="values">
          <div className="container">
            <div className="section-head center reveal">
              <span className="eyebrow">Why CodeLift</span>
              <h2 className="section-title">강의만 듣는 부트캠프는<br /><span className="grad-text">이제 그만하세요</span></h2>
              <p className="section-desc">코드리프트는 "들으면 아는 것 같은" 교육이 아니라, 손으로 만들어 취업 포트폴리오가 남는 교육을 설계했습니다.</p>
            </div>
            <div className="values-grid">
              {VALUES.map((v) => (
                <article className="value-card reveal" key={v.title}>
                  <div className="value-icon">{v.icon}</div>
                  <h3>{v.title}</h3>
                  <p>{v.desc}</p>
                  <span className="value-tag">{v.tag}</span>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ================= 커리큘럼 아코디언 ================= */}
        <section className="curriculum section" id="curriculum">
          <div className="container curriculum-layout">
            <div className="curriculum-side reveal">
              <span className="eyebrow">Curriculum</span>
              <h2 className="section-title">14주, 주차별로<br />설계된 성장 로드맵</h2>
              <p className="section-desc">각 주차를 눌러 상세 커리큘럼을 확인하세요. 4개의 페이즈가 기초부터 취업까지 이어집니다.</p>
              <ul className="phase-legend">
                <li><i className="phase-dot p1" />Phase 1 · 프로그래밍 기초 (1–3주)</li>
                <li><i className="phase-dot p2" />Phase 2 · 프론트엔드 심화 (4–7주)</li>
                <li><i className="phase-dot p3" />Phase 3 · 백엔드 &amp; 배포 (8–11주)</li>
                <li><i className="phase-dot p4" />Phase 4 · 파이널 프로젝트 &amp; 커리어 (12–14주)</li>
              </ul>
              <div className="curriculum-cta-box">
                <strong>전체 커리큘럼 문서가 필요하신가요?</strong>
                <p>52페이지 분량의 상세 커리큘럼 북을 이메일로 보내드립니다.</p>
                <a href="#pricing" className="btn btn-outline">커리큘럼 북 받기</a>
              </div>
            </div>

            <div className="acc-list">
              {WEEKS.map((week, i) => {
                const active = openWeek === i
                return (
                  <article className={`acc-item reveal${active ? ' active' : ''}`} key={week.num}>
                    <button
                      type="button"
                      className="acc-header"
                      aria-expanded={active}
                      onClick={() => setOpenWeek(active ? -1 : i)}
                    >
                      <span className={`acc-week ${week.phase}`}>WEEK<b>{week.num}</b></span>
                      <span className="acc-title-wrap">
                        <span className="acc-title">{week.title}</span>
                        <span className="acc-sub">{week.sub}</span>
                      </span>
                      <span className="acc-chevron" aria-hidden="true"><Chevron /></span>
                    </button>
                    <div className="acc-panel">
                      <div className="acc-panel-clip">
                        <div className="acc-panel-inner">
                          <ul>
                            {week.items.map((item) => (
                              <li key={item.b}><b>{item.b}</b>{item.t}</li>
                            ))}
                          </ul>
                          <span className="acc-output">{week.output}</span>
                        </div>
                      </div>
                    </div>
                  </article>
                )
              })}
            </div>
          </div>
        </section>

        {/* ================= 강사진 ================= */}
        <section className="mentors section" id="mentors">
          <div className="container">
            <div className="section-head center reveal">
              <span className="eyebrow">Mentors</span>
              <h2 className="section-title">현업 최전선의 시니어들이<br />직접 가르칩니다</h2>
              <p className="section-desc">강의 영상 속 얼굴이 아니라, 매주 여러분의 코드에 리뷰를 남기고 면담하는 진짜 멘토입니다.</p>
            </div>
            <div className="mentor-grid">
              {MENTORS.map((m) => (
                <article className="mentor-card reveal" key={m.name}>
                  <div className={`mentor-avatar ${m.avatar}`}>{m.initials}</div>
                  <h3>{m.name}</h3>
                  <p className="mentor-role">{m.role}</p>
                  <p className="mentor-bio">{m.bio}</p>
                  <div className="mentor-tags">
                    {m.tags.map((t) => <span key={t}>{t}</span>)}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ================= 수강 후기 ================= */}
        <section className="reviews section" id="reviews">
          <div className="container">
            <div className="section-head center reveal">
              <span className="eyebrow">Reviews</span>
              <h2 className="section-title">수료생이 말하는<br /><span className="grad-text">코드리프트의 14주</span></h2>
              <p className="section-desc">광고 문구가 아닌, 실제 수료생 인터뷰에서 발췌한 이야기입니다.</p>
            </div>
            <div className="review-grid">
              {REVIEWS.map((r) => (
                <article className="review-card reveal" key={r.name}>
                  <div className="review-stars" aria-label="별점 5점 만점에 5점">
                    {Array.from({ length: 5 }, (_, i) => <Star key={i} />)}
                  </div>
                  <p className="review-quote">{r.quote}</p>
                  <div className="review-footer">
                    <div className={`review-avatar ${r.avatar}`}>{r.initial}</div>
                    <div>
                      <div className="review-name">{r.name}</div>
                      <div className="review-info">{r.info}</div>
                    </div>
                    <span className="review-badge">{r.badge}</span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ================= 가격표 ================= */}
        <section className="pricing section" id="pricing">
          <div className="container">
            <div className="section-head center reveal">
              <span className="eyebrow">Pricing</span>
              <h2 className="section-title">17기 얼리버드,<br /><span className="grad-text">지금이 가장 저렴합니다</span></h2>
              <p className="section-desc">7월 27일(월) 23:59까지 등록 시 얼리버드 할인가가 적용됩니다. 이후 정가로 전환되며 추가 할인은 없습니다.</p>
            </div>
            <div className="earlybird-banner reveal">
              <span className="fire">⏰ 얼리버드 마감까지</span>
              <span className="deadline">{ebText}</span>
              <span>· 잔여 좌석 <b className="seats">11석</b></span>
            </div>
            <div className="pricing-grid">
              {PLANS.map((plan) => (
                <article className={`price-card reveal${plan.featured ? ' featured' : ''}`} key={plan.name}>
                  {plan.flag && <span className="featured-flag">{plan.flag}</span>}
                  <h3 className="plan-name">{plan.name}</h3>
                  <p className="plan-desc">{plan.desc}</p>
                  <div className="plan-price">
                    <span className="price-original">{plan.original}</span>
                    <div className="price-now"><span className="amount">{plan.amount}</span><span className="unit">원</span></div>
                    <span className="price-save">{plan.save}</span>
                  </div>
                  <ul className="plan-features">
                    {plan.features.map((f) => (
                      <li key={f.t} className={f.muted ? 'muted' : undefined}>
                        {!f.muted && <Check color={plan.featured ? '#A5B4FC' : '#4F46E5'} />}
                        {f.t}
                      </li>
                    ))}
                  </ul>
                  <a href="#faq" className={`plan-btn ${plan.featured ? 'solid' : 'line'}`}>{plan.cta}</a>
                </article>
              ))}
            </div>
            <p className="pricing-note">모든 플랜은 최대 12개월 무이자 할부가 가능하며, 개강 후 7일 이내 100% 환불됩니다. (환불 규정은 FAQ 참고)</p>
          </div>
        </section>

        {/* ================= 모집 일정 타임라인 ================= */}
        <section className="schedule section" id="schedule">
          <div className="container">
            <div className="section-head center reveal">
              <span className="eyebrow">Schedule</span>
              <h2 className="section-title">17기 모집 일정</h2>
              <p className="section-desc">서류 접수부터 개강까지, 전 과정이 온라인으로 진행됩니다.</p>
            </div>
            <ol className="timeline">
              {TIMELINE.map((t) => (
                <li className={`timeline-item reveal${t.done ? ' done' : ''}`} key={t.title}>
                  <span className="timeline-date">{t.date}</span>
                  <h3>{t.title}{t.dday && <span className="d-day">{t.dday}</span>}</h3>
                  <p>{t.desc}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ================= FAQ ================= */}
        <section className="faq section" id="faq">
          <div className="container">
            <div className="section-head center reveal">
              <span className="eyebrow">FAQ</span>
              <h2 className="section-title">자주 묻는 질문</h2>
              <p className="section-desc">더 궁금한 점은 카카오톡 채널 @코드리프트로 문의해 주세요. 평일 10:00–18:00 실시간 답변합니다.</p>
            </div>
            <div className="faq-list">
              {FAQS.map((f, i) => {
                const active = openFaq === i
                return (
                  <article className={`faq-item reveal${active ? ' active' : ''}`} key={f.q}>
                    <button
                      type="button"
                      className="faq-q"
                      aria-expanded={active}
                      onClick={() => setOpenFaq(active ? -1 : i)}
                    >
                      <span className="q-mark">Q</span>
                      <span className="q-text">{f.q}</span>
                      <span className="q-icon" aria-hidden="true"><Chevron /></span>
                    </button>
                    <div className="faq-a">
                      <div className="faq-a-clip">
                        <p className="faq-a-inner">{f.a}</p>
                      </div>
                    </div>
                  </article>
                )
              })}
            </div>
          </div>
        </section>

        {/* ================= 최종 CTA ================= */}
        <section className="final-cta" id="apply">
          <div className="container">
            <div className="cta-box reveal">
              <h2>지금의 결정이<br />14주 뒤의 커리어를 바꿉니다</h2>
              <p>17기 얼리버드는 7월 27일에 마감됩니다. 고민하는 동안에도 잔여 좌석은 줄어들고 있어요.</p>
              <div className="cta-actions">
                <a href="#pricing" className="btn btn-primary">얼리버드 할인가로 지원하기 <span className="arrow" aria-hidden="true">→</span></a>
                <a href="#curriculum" className="btn btn-ghost">커리큘럼 다시 보기</a>
              </div>
              <p className="cta-caption">지원서 작성 10분 · 지원 자체는 무료이며 어떤 의무도 발생하지 않습니다</p>
            </div>
          </div>
        </section>
      </main>

      {/* ================= 푸터 ================= */}
      <footer className="footer">
        <div className="container">
          <div className="footer-top">
            <div>
              <a href="#hero" className="logo" aria-label="코드리프트">
                <LogoMark gradId="t26-logo-grad-footer" />
                CodeLift
              </a>
              <p className="footer-desc">코드리프트는 비전공자의 개발자 커리어 전환을 돕는 14주 몰입형 온라인 부트캠프입니다. 2021년부터 3,800명의 수료생과 함께했습니다.</p>
            </div>
            <div>
              <h4>과정</h4>
              <div className="footer-links">
                <a href="#curriculum">풀스택 부트캠프</a>
                <a href="#values">과정 소개</a>
                <a href="#schedule">모집 일정</a>
                <a href="#pricing">수강료 안내</a>
              </div>
            </div>
            <div>
              <h4>커뮤니티</h4>
              <div className="footer-links">
                <a href="#reviews">수료생 스토리</a>
                <a href="#mentors">멘토 소개</a>
                <a href="#faq">자주 묻는 질문</a>
                <a href="#apply">기업 채용 제휴</a>
              </div>
            </div>
            <div>
              <h4>문의</h4>
              <div className="footer-links">
                <a href="mailto:hello@codelift.kr">hello@codelift.kr</a>
                <a href="tel:0215447700">02-1544-7700</a>
                <a href="#faq">카카오톡 @코드리프트</a>
                <a href="#faq">평일 10:00 – 18:00</a>
              </div>
            </div>
          </div>
          <p className="footer-biz">
            <b>(주)코드리프트에듀</b> · 대표이사 한승우 · 사업자등록번호 754-81-02193 · 통신판매업신고 제2024-서울강남-03871호<br />
            원격평생교육시설 신고 제2024-12호 (서울특별시교육청) · 서울특별시 강남구 테헤란로 427, 15층 (삼성동)<br />
            개인정보보호책임자 윤채영 · 호스팅 제공 Amazon Web Services, Inc.
          </p>
          <div className="footer-bottom">
            <small>© 2026 CodeLift Edu Inc. All rights reserved.</small>
            <div className="footer-policy">
              <a href="#hero" className="strong">개인정보처리방침</a>
              <a href="#hero">이용약관</a>
              <a href="#hero">환불규정</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
