// T28 컨퍼런스·이벤트 / 테크 컨퍼런스 랜딩페이지 / 다크 #0a0a14 + 사이버 퍼플 #a855f7 + 시안 #22d3ee
import { useEffect, useRef, useState } from 'react';

export const meta = {
  id: '28',
  name: '테크 컨퍼런스',
  brand: 'DEVWAVE SEOUL 2026',
  category: '교육·이벤트',
  color: 'linear-gradient(135deg, #a855f7 0%, #312e81 55%, #22d3ee 100%)',
  concept: '다크 배경 위 네온 퍼플·시안, 글리치 타이포와 실시간 D-day 카운트다운의 하이엔드 개발자 컨퍼런스',
};

/* ─────────────────────────────────────────────
   데이터
───────────────────────────────────────────── */
const EVENT_TS = new Date('2026-11-12T09:00:00+09:00').getTime();

function getRemaining() {
  const diff = Math.max(EVENT_TS - Date.now(), 0);
  return {
    d: Math.floor(diff / 86400000),
    h: Math.floor((diff % 86400000) / 3600000),
    m: Math.floor((diff % 3600000) / 60000),
    s: Math.floor((diff % 60000) / 1000),
  };
}
const pad = (n, len = 2) => String(n).padStart(len, '0');

const NAV_LINKS = [
  { href: '#t28-about', label: '소개' },
  { href: '#t28-speakers', label: '연사' },
  { href: '#t28-timetable', label: '타임테이블' },
  { href: '#t28-tickets', label: '티켓' },
  { href: '#t28-venue', label: '오시는 길' },
  { href: '#t28-faq', label: 'FAQ' },
];

const TOPICS = ['AI & LLM', 'Cloud Native', 'Frontend', 'Backend at Scale', 'DevOps & SRE', 'Security', 'Data Engineering', 'Career & Culture'];

const HIGHLIGHTS = [
  {
    num: '01',
    title: '실전 코드 중심 세션',
    desc: '슬라이드 30장짜리 개념 소개는 없습니다. 전체 세션의 80% 이상이 라이브 코드, 아키텍처 다이어그램, 실제 장애 리포트를 다룹니다.',
    icon: <path d="M8 9l-4 3 4 3M16 9l4 3-4 3M13 5l-2 14" />,
  },
  {
    num: '02',
    title: '검증된 연사 라인업',
    desc: '네이버, 카카오, 토스, 쿠팡 등 국내 최전선 기술 조직의 리더 62명. 모든 세션은 3단계 기술 검수를 거쳐 무대에 오릅니다.',
    icon: <path d="M12 3l2.4 4.9 5.4.8-3.9 3.8.9 5.4-4.8-2.5-4.8 2.5.9-5.4L4.2 8.7l5.4-.8L12 3z" />,
  },
  {
    num: '03',
    title: '네트워킹 라운지',
    desc: '회사·직군·연차별 테이블 매칭, 채용 담당자와의 1:1 커피챗, 오픈소스 메인테이너 밋업까지. 복도에서 더 많은 일이 일어납니다.',
    icon: (
      <>
        <circle cx="9" cy="8" r="3" />
        <path d="M3.5 19c.7-3 2.8-4.7 5.5-4.7s4.8 1.7 5.5 4.7M15.5 19c.4-1.8 1.4-3 2.9-3.6 1.3.5 2.2 1.7 2.6 3.6" />
      </>
    ),
  },
  {
    num: '04',
    title: '다시보기 무제한',
    desc: '전 세션 녹화본과 발표 자료를 행사 후 1년간 무제한 제공. 겹치는 시간대의 세션을 놓칠 걱정 없이 현장에 집중하세요.',
    icon: (
      <>
        <rect x="3" y="4" width="18" height="13" rx="2" />
        <path d="M8 21h8M12 17v4M7 9.5l2.5 2L13 8" />
      </>
    ),
  },
];

const SPEAKERS = [
  { initials: 'KD', av: 1, tag: 'KEYNOTE', keynote: true, name: '김도현', role: '네이버클라우드 · AI 플랫폼 리드', session: 'LLM 인프라를 밑바닥부터 — 초당 10만 토큰 서빙의 기록' },
  { initials: 'SY', av: 2, tag: 'TRACK A', name: '박서연', role: '카카오 · 플랫폼아키텍처팀 리더', session: '모놀리스 해체 3년 — 우리가 얻은 것과 잃은 것' },
  { initials: 'JH', av: 3, tag: 'TRACK B', name: '이준혁', role: '토스 · SRE 헤드', session: '장애 없는 금요일 — 카오스 엔지니어링 2년 실전기' },
  { initials: 'YJ', av: 4, tag: 'TRACK A', name: '최유진', role: '당근 · 검색플랫폼 테크리드', session: '동네를 이해하는 검색 — 지역 기반 랭킹을 다시 설계하다' },
  { initials: 'MS', av: 5, tag: 'TRACK B', name: '정민수', role: '쿠팡 · 물류시스템 프린시펄 엔지니어', session: '하루 500만 건 주문을 움직이는 이벤트 드리븐 아키텍처' },
  { initials: 'JW', av: 6, tag: 'TRACK A', name: '한지원', role: '라인플러스 · 시큐리티 엔지니어링 매니저', session: '2억 사용자의 메신저에 E2E 암호화를 심는 법' },
  { initials: 'TY', av: 7, tag: 'TRACK B', name: '오태양', role: '몰로코 · ML 시스템 스태프 엔지니어', session: '초당 500만 입찰 — 지연시간 10ms 아래의 실시간 ML 서빙' },
  { initials: 'HN', av: 8, tag: 'KEYNOTE', keynote: true, name: '서하늘', role: '우아한형제들 · CTO', session: 'AI 시대의 개발 조직 — 우리는 무엇을 다르게 해야 하는가' },
];

const DAY1 = [
  { time: '09:00 – 09:50', track: 'all', trackLabel: '공통', title: '오프닝 키노트 — LLM 인프라를 밑바닥부터', sub: '초당 10만 토큰 서빙까지, GPU 클러스터 설계와 실패의 기록', speaker: '김도현', org: '네이버클라우드' },
  { time: '10:10 – 11:00', track: 'a', trackLabel: 'TRACK A', title: '모놀리스 해체 3년 — 얻은 것과 잃은 것', sub: '서비스 분리 기준, 팀 토폴로지, 그리고 되돌린 결정들', speaker: '박서연', org: '카카오' },
  { time: '10:10 – 11:00', track: 'b', trackLabel: 'TRACK B', title: '장애 없는 금요일 — 카오스 엔지니어링 실전기', sub: '금융 서비스에서 프로덕션 장애 주입을 시작하는 법', speaker: '이준혁', org: '토스' },
  { time: '11:20 – 12:10', track: 'a', trackLabel: 'TRACK A', title: '동네를 이해하는 검색', sub: '지역 기반 랭킹 재설계와 임베딩 검색 도입기', speaker: '최유진', org: '당근' },
  { time: '12:10 – 13:30', track: 'all', trackLabel: '공통', title: '런치 & 스폰서 부스 타임', sub: '점심 제공 · 파트너사 부스, 채용 커피챗 오픈', speaker: '—', org: '라운지' },
  { time: '13:30 – 14:20', track: 'b', trackLabel: 'TRACK B', title: '하루 500만 건 주문의 이벤트 드리븐 아키텍처', sub: 'Kafka 기반 물류 파이프라인의 정합성 보장 전략', speaker: '정민수', org: '쿠팡' },
  { time: '14:40 – 15:30', track: 'a', trackLabel: 'TRACK A', title: '프론트엔드 성능, 숫자로 증명하기', sub: 'Core Web Vitals 개선으로 전환율 18%를 올린 과정', speaker: '초청 연사', org: '9월 공개' },
  { time: '16:00 – 18:00', track: 'all', trackLabel: '공통', title: '네트워킹 나이트 — 테이블 매칭', sub: '직군·관심사별 매칭 테이블, 오픈소스 메인테이너 밋업', speaker: '—', org: '전체 라운지' },
];

const DAY2 = [
  { time: '09:30 – 10:20', track: 'all', trackLabel: '공통', title: '키노트 — AI 시대의 개발 조직', sub: '코딩 에이전트 도입 이후, 개발팀의 역할은 어떻게 바뀌는가', speaker: '서하늘', org: '우아한형제들' },
  { time: '10:40 – 11:30', track: 'a', trackLabel: 'TRACK A', title: '2억 사용자의 메신저에 E2E 암호화를 심는 법', sub: '키 교환 프로토콜 설계와 레거시 클라이언트 마이그레이션', speaker: '한지원', org: '라인플러스' },
  { time: '10:40 – 11:30', track: 'b', trackLabel: 'TRACK B', title: '초당 500만 입찰, 10ms 아래의 ML 서빙', sub: '피처 스토어 캐싱과 모델 경량화로 지연시간 줄이기', speaker: '오태양', org: '몰로코' },
  { time: '11:50 – 12:40', track: 'a', trackLabel: 'TRACK A', title: '라이트닝 토크 6연발', sub: '10분 × 6명 — 커뮤니티 공모로 선정된 실전 미니 세션', speaker: '커뮤니티', org: '공모 선정' },
  { time: '12:40 – 14:00', track: 'all', trackLabel: '공통', title: '런치 & 채용 커피챗 2부', sub: '점심 제공 · 참가사 채용 담당자 1:1 매칭', speaker: '—', org: '라운지' },
  { time: '14:00 – 14:50', track: 'b', trackLabel: 'TRACK B', title: '데이터 플랫폼 다시 짓기', sub: '레이크하우스 전환과 사내 데이터 계약(Data Contract) 도입', speaker: '초청 연사', org: '9월 공개' },
  { time: '15:10 – 16:00', track: 'all', trackLabel: '공통', title: '패널 토크 — 주니어에게 지금 필요한 것', sub: '연사 5인이 답하는 커리어, 이직, 그리고 AI와의 공존', speaker: '패널 5인', org: '메인 스테이지' },
  { time: '16:20 – 17:00', track: 'all', trackLabel: '공통', title: '클로징 & 경품 추첨', sub: '내년 티켓, 기계식 키보드, 클라우드 크레딧 추첨', speaker: '—', org: '메인 스테이지' },
];

const STATS = [
  { target: 3500, suffix: '+', label: '오프라인 참가자' },
  { target: 48, suffix: '', label: '기술 세션' },
  { target: 62, suffix: '', label: '연사' },
  { target: 97, suffix: '%', label: '작년 참가자 재참가 의향' },
];

const REVIEWS = [
  {
    text: 'SRE 세션에서 들은 장애 대응 플레이북을 그대로 회사에 가져가서 적용했어요. 두 달 뒤 실제 장애 때 복구 시간이 절반으로 줄었습니다. 티켓값이 아니라 컨설팅비라고 생각하면 말도 안 되게 싼 거죠.',
    initials: 'JM', av: 2, name: '장민호', role: '백엔드 엔지니어 · 시리즈 B 핀테크',
  },
  {
    text: '네트워킹 테이블 매칭에서 만난 분과 지금 같은 팀에서 일하고 있어요. 채용 커피챗으로 시작해서 최종 합격까지 6주 걸렸습니다. 커리어가 바뀐 컨퍼런스라고 하면 과장이 아니에요.',
    initials: 'SE', av: 3, name: '김소은', role: '프론트엔드 개발자 · 커머스 플랫폼',
  },
  {
    text: '팀원 4명과 VIP로 갔는데, 연사 라운지에서 카카오 아키텍트분께 우리 시스템 설계를 직접 리뷰받았습니다. 이런 기회는 어디서도 돈 주고 못 삽니다. 올해는 팀 전체 8명이 갑니다.',
    initials: 'YH', av: 5, name: '윤현수', role: '엔지니어링 매니저 · 모빌리티 스타트업',
  },
];

const TICKETS = [
  {
    key: 'early', featured: true, flag: 'EARLY BIRD · 1,000장 한정',
    name: '얼리버드', desc: '가장 빠른 결정에 드리는 가장 큰 혜택',
    price: '₩99,000', was: '₩149,000', until: '~ 2026. 9. 30 또는 조기 마감 시',
    cta: '얼리버드 예매', primary: true,
    items: [
      { on: true, text: '이틀 전체 세션 입장 (48개 세션)' },
      { on: true, text: '전 세션 다시보기 1년 제공' },
      { on: true, text: '점심 2회 + 웰컴 키트' },
      { on: true, text: '네트워킹 나이트 참여' },
      { on: false, text: '연사 라운지 액세스' },
      { on: false, text: '지정 좌석 + 전용 체크인' },
    ],
  },
  {
    key: 'regular', name: '레귤러', desc: '얼리버드 마감 이후의 표준 티켓',
    price: '₩149,000', until: '2026. 10. 1 ~ 11. 5', cta: '레귤러 예매',
    items: [
      { on: true, text: '이틀 전체 세션 입장 (48개 세션)' },
      { on: true, text: '전 세션 다시보기 1년 제공' },
      { on: true, text: '점심 2회 + 웰컴 키트' },
      { on: true, text: '네트워킹 나이트 참여' },
      { on: false, text: '연사 라운지 액세스' },
      { on: false, text: '지정 좌석 + 전용 체크인' },
    ],
  },
  {
    key: 'vip', name: 'VIP', desc: '연사와 가장 가까운 자리, 200장 한정',
    price: '₩290,000', until: '전 기간 판매 · 200장 한정', cta: 'VIP 예매',
    items: [
      { on: true, text: '레귤러의 모든 혜택 포함' },
      { on: true, text: '연사 라운지 액세스 (양일)' },
      { on: true, text: '키노트 앞 3열 지정 좌석' },
      { on: true, text: '전용 체크인 & VIP 키트' },
      { on: true, text: '연사와의 클로즈드 디너 (Day 1)' },
      { on: true, text: '내년 얼리버드 우선 구매권' },
    ],
  },
];

const TIMELINE = [
  { date: '2026. 7. 1', done: true, title: '얼리버드 티켓 오픈', desc: '1,000장 한정 얼리버드 판매 시작. 첫 주에만 지난해 620장이 판매되었습니다.' },
  { date: '2026. 9. 1', title: '전체 연사 & 세션 공개', desc: '62명 전체 라인업과 48개 세션의 상세 소개, 난이도 태그가 공개됩니다.' },
  { date: '2026. 10. 1', title: '레귤러 티켓 전환', desc: '얼리버드 종료 후 레귤러 가격으로 전환됩니다. 커뮤니티 라이트닝 토크 공모도 마감됩니다.' },
  { date: '2026. 11. 5', title: '티켓 판매 마감 · 입장 QR 발송', desc: '모바일 QR 티켓과 세션 북마크 기능이 열립니다. 현장 판매는 없습니다.' },
  { date: '2026. 11. 12 – 13', title: 'DEVWAVE SEOUL 2026 개최', desc: '코엑스 그랜드볼룸 & 오디토리움. 오전 8시부터 체크인이 시작됩니다.' },
];

const FAQS = [
  {
    q: '티켓을 환불하거나 다른 사람에게 양도할 수 있나요?',
    a: '행사 14일 전(10월 29일)까지는 전액 환불, 7일 전까지는 50% 환불이 가능합니다. 이후에는 환불 대신 양도를 지원합니다. 마이페이지에서 양수인의 이메일만 입력하면 QR 티켓이 자동으로 재발급되며, 별도 수수료는 없습니다.',
  },
  {
    q: '두 트랙의 세션이 겹치면 어떻게 하나요?',
    a: '모든 세션은 4K로 녹화되어 행사 종료 후 1주일 이내에 다시보기로 제공됩니다. 다시보기와 발표 자료는 티켓 등급과 관계없이 1년간 무제한으로 볼 수 있으니, 현장에서는 질문하고 싶은 세션을 우선으로 선택하시는 것을 추천합니다.',
  },
  {
    q: '회사 경비 처리를 위한 증빙 서류가 발급되나요?',
    a: '네. 결제 즉시 전자 세금계산서 또는 현금영수증(지출증빙)을 선택 발급할 수 있고, 참가확인증도 마이페이지에서 PDF로 내려받을 수 있습니다. 5인 이상 단체 구매 시에는 사업자 통합 계산서 발급과 계좌이체 결제도 지원합니다.',
  },
  {
    q: '학생 할인은 어떻게 적용받나요?',
    a: '대학(원)생은 예매 시 학생 할인 옵션을 선택하면 레귤러 기준 40% 할인된 가격으로 구매할 수 있습니다. 행사 당일 체크인 시 학생증 또는 재학증명서(모바일 캡처 가능)를 확인하며, 확인이 어려운 경우 차액 결제 후 입장할 수 있습니다.',
  },
  {
    q: '점심과 주차가 제공되나요?',
    a: '양일 점심 도시락(일반식·채식 선택)과 상시 커피·스낵 바가 모든 참가자에게 제공됩니다. 주차는 코엑스 지하 주차장을 이용할 수 있으며 행사장 정산 데스크에서 50% 할인을 받을 수 있습니다. 다만 주차 공간이 한정적이므로 대중교통 이용을 권장합니다.',
  },
  {
    q: '발표자로 지원하거나 부스 스폰서로 참여하고 싶어요.',
    a: 'Day 2 라이트닝 토크는 커뮤니티 공모로 선정하며, 9월 30일까지 접수합니다(주제 제한 없음, 발표 경험 무관). 스폰서십은 실버부터 플래티넘까지 4개 등급으로 운영되며 partner@devwave.kr로 문의 주시면 3영업일 내에 제안서를 보내드립니다.',
  },
];

/* ─────────────────────────────────────────────
   보조 컴포넌트
───────────────────────────────────────────── */
function LogoMark({ gid }) {
  return (
    <svg className="logo-mark" viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <path d="M2 22 L9 8 L14 18 L19 6 L24 18 L30 10" stroke={'url(#' + gid + ')'} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <defs>
        <linearGradient id={gid} x1="0" y1="0" x2="32" y2="0">
          <stop stopColor="#a855f7" />
          <stop offset="1" stopColor="#22d3ee" />
        </linearGradient>
      </defs>
    </svg>
  );
}

function IconCheck() {
  return (
    <svg viewBox="0 0 24 24" fill="none" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 13l4 4L19 7" />
    </svg>
  );
}

function IconCross() {
  return (
    <svg viewBox="0 0 24 24" fill="none" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
      <path d="M6 6l12 12M18 6L6 18" />
    </svg>
  );
}

function IconArrow() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

function Stars() {
  return (
    <div className="rv-stars" aria-label="별점 5점 만점에 5점">
      {[0, 1, 2, 3, 4].map((i) => (
        <svg key={i} viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 2l2.9 6.3 6.6.8-4.9 4.6 1.3 6.5-5.9-3.3-5.9 3.3 1.3-6.5L2.5 9.1l6.6-.8L12 2z" />
        </svg>
      ))}
    </div>
  );
}

function CountUp({ target, reduced }) {
  const ref = useRef(null);
  const [value, setValue] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    if (reduced) {
      setValue(target);
      return undefined;
    }
    let raf = 0;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          observer.unobserve(el);
          const duration = 1800;
          let start = null;
          const step = (ts) => {
            if (start === null) start = ts;
            const progress = Math.min((ts - start) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setValue(Math.round(target * eased));
            if (progress < 1) raf = requestAnimationFrame(step);
          };
          raf = requestAnimationFrame(step);
        });
      },
      { threshold: 0.5 }
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [target, reduced]);

  return <span ref={ref}>{value.toLocaleString('ko-KR')}</span>;
}

/* ─────────────────────────────────────────────
   메인 컴포넌트
───────────────────────────────────────────── */
export default function T28ConferenceEvent() {
  const rootRef = useRef(null);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [day, setDay] = useState(0);
  const [faqOpen, setFaqOpen] = useState(-1);
  const [left, setLeft] = useState(getRemaining);
  const [reduced, setReduced] = useState(false);

  /* prefers-reduced-motion */
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReduced(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  /* 내비게이션 스크롤 배경 */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  /* D-day 카운트다운 (감소 모션과 무관하게 갱신 유지) */
  useEffect(() => {
    const id = setInterval(() => setLeft(getRemaining()), 1000);
    return () => clearInterval(id);
  }, []);

  /* 모바일 메뉴 열림 시 바디 스크롤 잠금 + ESC 닫기 */
  useEffect(() => {
    if (!menuOpen) return undefined;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener('keydown', onKey);
    };
  }, [menuOpen]);

  /* 스크롤 등장 애니메이션 (stagger) */
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;
    const targets = root.querySelectorAll('.reveal');
    if (reduced) {
      targets.forEach((el) => el.classList.add('in'));
      return undefined;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          const siblings = el.parentElement
            ? Array.from(el.parentElement.children).filter((c) => c.classList.contains('reveal'))
            : [el];
          const idx = Math.max(siblings.indexOf(el), 0);
          el.style.transitionDelay = idx * 90 + 'ms';
          el.classList.add('in');
          observer.unobserve(el);
        });
      },
      { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
    );
    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [reduced]);

  /* 부드러운 앵커 스크롤 (고정 내비 높이 보정) */
  const goAnchor = (e, href) => {
    const target = document.querySelector(href);
    if (!target) return;
    e.preventDefault();
    setMenuOpen(false);
    const top = target.getBoundingClientRect().top + window.scrollY - 88;
    window.scrollTo({ top, behavior: reduced ? 'auto' : 'smooth' });
  };

  const rows = day === 0 ? DAY1 : DAY2;

  return (
    <div className="t28" ref={rootRef} id="t28-top">
      <style>{`
.t28{
  --bg:#0a0a14; --bg-soft:#0e0e1c; --surface:#141428; --surface-2:#1a1a33;
  --line:rgba(168,85,247,.18); --line-soft:rgba(255,255,255,.08);
  --purple:#a855f7; --purple-soft:#c084fc; --cyan:#22d3ee; --cyan-soft:#67e8f9;
  --text:#f1f0f7; --text-dim:#b6b3cc; --text-faint:#8a87a6;
  --glow-purple:0 0 24px rgba(168,85,247,.45); --glow-cyan:0 0 24px rgba(34,211,238,.4);
  --font-display:"Space Grotesk","Pretendard Variable",Pretendard,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;
  --font-body:"Pretendard Variable",Pretendard,-apple-system,BlinkMacSystemFont,"Segoe UI","Apple SD Gothic Neo","Noto Sans KR",sans-serif;
  --ease:cubic-bezier(.22,.61,.36,1); --nav-h:72px;
  font-family:var(--font-body); background:var(--bg); color:var(--text);
  line-height:1.65; letter-spacing:-.01em; -webkit-font-smoothing:antialiased;
  position:relative; overflow-x:clip;
}
@import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&display=swap');
.t28 *,.t28 *::before,.t28 *::after{box-sizing:border-box;margin:0;padding:0}
.t28 img,.t28 svg{max-width:100%;display:block}
.t28 a{color:inherit;text-decoration:none}
.t28 button{font-family:inherit;cursor:pointer;border:none;background:none;color:inherit}
.t28 ul,.t28 ol{list-style:none}
.t28 ::selection{background:rgba(168,85,247,.4);color:#fff}

/* 노이즈 + 그리드 배경 레이어 */
.t28::before{
  content:"";position:absolute;inset:0;z-index:0;pointer-events:none;
  background-image:
    linear-gradient(rgba(168,85,247,.05) 1px,transparent 1px),
    linear-gradient(90deg,rgba(168,85,247,.05) 1px,transparent 1px);
  background-size:56px 56px;
  mask-image:linear-gradient(180deg,#000 0%,#000 900px,transparent 1400px);
  -webkit-mask-image:linear-gradient(180deg,#000 0%,#000 900px,transparent 1400px);
}
.t28::after{
  content:"";position:absolute;inset:0;z-index:0;pointer-events:none;opacity:.5;
  background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='160' height='160' filter='url(%23n)' opacity='0.05'/%3E%3C/svg%3E");
}
.t28 .page{position:relative;z-index:1}

.t28 .container{width:min(1160px,92%);margin-inline:auto}
.t28 .section{padding:clamp(80px,10vw,140px) 0;position:relative}

.t28 .sec-label{
  display:inline-flex;align-items:center;gap:10px;
  font-family:var(--font-display);font-size:13px;font-weight:600;
  letter-spacing:.22em;text-transform:uppercase;color:var(--cyan);margin-bottom:18px;
}
.t28 .sec-label::before{content:"";width:28px;height:1px;background:linear-gradient(90deg,var(--cyan),transparent)}
.t28 .sec-title{
  font-family:var(--font-display);font-size:clamp(30px,4.6vw,52px);
  font-weight:700;line-height:1.15;letter-spacing:-.02em;margin-bottom:16px;
}
.t28 .sec-title .accent{
  background:linear-gradient(100deg,var(--purple-soft),var(--cyan));
  -webkit-background-clip:text;background-clip:text;color:transparent;
}
.t28 .sec-desc{color:var(--text-dim);font-size:clamp(15px,1.6vw,17.5px);max-width:640px}

/* 버튼 */
.t28 .btn{
  display:inline-flex;align-items:center;justify-content:center;gap:9px;
  font-family:var(--font-display);font-weight:600;font-size:15px;
  padding:15px 32px;border-radius:8px;letter-spacing:.02em;
  transition:transform .25s var(--ease),box-shadow .25s var(--ease),background .25s var(--ease),color .25s var(--ease);
  position:relative;overflow:hidden;white-space:nowrap;
}
.t28 .btn-primary{
  background:linear-gradient(100deg,var(--purple) 0%,#7c3aed 100%);
  color:#fff;box-shadow:0 4px 20px rgba(168,85,247,.35);
}
.t28 .btn-primary:hover{transform:translateY(-2px);box-shadow:var(--glow-purple),0 8px 32px rgba(168,85,247,.45)}
.t28 .btn-ghost{border:1px solid rgba(34,211,238,.45);color:var(--cyan-soft);background:rgba(34,211,238,.05)}
.t28 .btn-ghost:hover{background:rgba(34,211,238,.12);box-shadow:var(--glow-cyan);transform:translateY(-2px)}
.t28 .btn-sm{padding:11px 22px;font-size:14px}
.t28 .btn-xl{padding:18px 44px;font-size:16.5px}

/* 내비게이션 */
.t28 .nav{
  position:fixed;top:0;left:0;right:0;z-index:100;height:var(--nav-h);
  display:flex;align-items:center;border-bottom:1px solid transparent;
  transition:background .35s var(--ease),border-color .35s var(--ease),backdrop-filter .35s var(--ease);
}
.t28 .nav.scrolled{
  background:rgba(10,10,20,.82);
  backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);
  border-bottom-color:var(--line);
}
.t28 .nav-inner{display:flex;align-items:center;justify-content:space-between;width:min(1160px,92%);margin-inline:auto}
.t28 .logo{display:flex;align-items:center;gap:10px;font-family:var(--font-display);font-weight:700;font-size:19px;letter-spacing:.01em}
.t28 .logo-mark{width:30px;height:30px;flex:none}
.t28 .logo .yr{color:var(--cyan);font-weight:500}
.t28 .nav-links{display:flex;align-items:center;gap:34px}
.t28 .nav-links a{font-size:14.5px;font-weight:500;color:var(--text-dim);transition:color .2s;position:relative}
.t28 .nav-links a::after{
  content:"";position:absolute;left:0;bottom:-6px;width:0;height:2px;
  background:linear-gradient(90deg,var(--purple),var(--cyan));
  transition:width .3s var(--ease);border-radius:2px;
}
.t28 .nav-links a:hover{color:#fff}
.t28 .nav-links a:hover::after{width:100%}
.t28 .nav-links .btn::after{display:none}
.t28 .nav-cta{margin-left:8px}
.t28 .hamburger{display:none;width:44px;height:44px;flex-direction:column;align-items:center;justify-content:center;gap:6px;z-index:110}
.t28 .hamburger span{display:block;width:24px;height:2px;background:var(--text);border-radius:2px;transition:transform .3s var(--ease),opacity .3s}
.t28 .hamburger.open span:nth-child(1){transform:translateY(8px) rotate(45deg)}
.t28 .hamburger.open span:nth-child(2){opacity:0}
.t28 .hamburger.open span:nth-child(3){transform:translateY(-8px) rotate(-45deg)}
.t28 .mobile-menu{
  position:fixed;inset:0;z-index:105;background:rgba(10,10,20,.97);
  backdrop-filter:blur(20px);-webkit-backdrop-filter:blur(20px);
  display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;
  opacity:0;visibility:hidden;transition:opacity .35s var(--ease),visibility .35s;
}
.t28 .mobile-menu.open{opacity:1;visibility:visible}
.t28 .mobile-menu a{font-family:var(--font-display);font-size:26px;font-weight:600;padding:12px 24px;color:var(--text-dim);transition:color .2s,text-shadow .2s}
.t28 .mobile-menu a:hover{color:var(--cyan);text-shadow:var(--glow-cyan)}
.t28 .mobile-menu .btn{margin-top:20px;color:#fff;font-size:16px}

/* 히어로 */
.t28 .hero{
  min-height:100svh;display:flex;flex-direction:column;justify-content:center;
  padding:calc(var(--nav-h) + 48px) 0 0;position:relative;overflow:hidden;
}
.t28 .hero-orb{position:absolute;border-radius:50%;filter:blur(90px);pointer-events:none;z-index:0}
.t28 .hero-orb.p{width:520px;height:520px;top:-160px;right:-120px;background:radial-gradient(circle,rgba(168,85,247,.28),transparent 70%)}
.t28 .hero-orb.c{width:460px;height:460px;bottom:-180px;left:-140px;background:radial-gradient(circle,rgba(34,211,238,.2),transparent 70%)}
.t28 .hero-inner{position:relative;z-index:1;padding-bottom:72px}
.t28 .hero-badge{
  display:inline-flex;align-items:center;gap:10px;border:1px solid var(--line);
  border-radius:100px;padding:8px 18px;font-size:13.5px;font-weight:500;
  color:var(--text-dim);background:rgba(168,85,247,.06);margin-bottom:28px;
}
.t28 .hero-badge .dot{width:8px;height:8px;border-radius:50%;background:var(--cyan);box-shadow:0 0 10px var(--cyan);animation:t28pulse 2s infinite}
@keyframes t28pulse{0%,100%{opacity:1}50%{opacity:.35}}
.t28 .hero-title{
  font-family:var(--font-display);font-size:clamp(48px,11vw,138px);
  font-weight:700;line-height:.98;letter-spacing:-.03em;text-transform:uppercase;margin-bottom:8px;
}
.t28 .hero-title .line2{
  display:block;
  background:linear-gradient(95deg,var(--purple-soft) 10%,var(--cyan) 85%);
  -webkit-background-clip:text;background-clip:text;color:transparent;
}
.t28 .glitch{position:relative;display:inline-block}
.t28 .glitch::before,.t28 .glitch::after{content:attr(data-text);position:absolute;inset:0;overflow:hidden;opacity:0}
.t28 .glitch::before{color:var(--cyan);z-index:-1;animation:t28glitchA 3.2s infinite steps(1)}
.t28 .glitch::after{color:var(--purple);z-index:-2;animation:t28glitchB 3.2s infinite steps(1)}
@keyframes t28glitchA{
  0%,88%,100%{opacity:0;transform:none;clip-path:inset(0 0 0 0)}
  89%{opacity:.85;transform:translate(-5px,2px);clip-path:inset(12% 0 58% 0)}
  91%{opacity:.85;transform:translate(4px,-2px);clip-path:inset(62% 0 8% 0)}
  93%{opacity:.85;transform:translate(-3px,1px);clip-path:inset(36% 0 40% 0)}
  95%{opacity:0}
}
@keyframes t28glitchB{
  0%,88%,100%{opacity:0;transform:none;clip-path:inset(0 0 0 0)}
  90%{opacity:.85;transform:translate(5px,-1px);clip-path:inset(48% 0 22% 0)}
  92%{opacity:.85;transform:translate(-4px,2px);clip-path:inset(6% 0 78% 0)}
  94%{opacity:.85;transform:translate(3px,-2px);clip-path:inset(70% 0 12% 0)}
  96%{opacity:0}
}
.t28 .hero-sub{font-size:clamp(16px,2vw,20px);color:var(--text-dim);max-width:600px;margin:22px 0 8px}
.t28 .hero-sub strong{color:var(--cyan-soft);font-weight:600}
.t28 .hero-meta{
  display:flex;flex-wrap:wrap;gap:12px 28px;margin:18px 0 36px;
  font-family:var(--font-display);font-size:15px;font-weight:500;color:var(--text-dim);
}
.t28 .hero-meta span{display:inline-flex;align-items:center;gap:8px}
.t28 .hero-meta svg{width:17px;height:17px;flex:none;stroke:var(--purple-soft)}
.t28 .hero-actions{display:flex;flex-wrap:wrap;gap:14px;margin-bottom:56px}

/* 카운트다운 */
.t28 .countdown{display:flex;align-items:stretch;gap:clamp(10px,2vw,20px);flex-wrap:wrap}
.t28 .cd-unit{
  min-width:clamp(76px,10vw,118px);padding:18px 12px 14px;
  border:1px solid var(--line);border-radius:14px;text-align:center;
  background:linear-gradient(160deg,rgba(168,85,247,.09),rgba(34,211,238,.04) 70%);
  backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px);
  position:relative;overflow:hidden;
}
.t28 .cd-unit::before{
  content:"";position:absolute;top:0;left:12%;right:12%;height:1px;
  background:linear-gradient(90deg,transparent,rgba(34,211,238,.6),transparent);
}
.t28 .cd-num{
  font-family:var(--font-display);font-weight:700;
  font-size:clamp(30px,4.6vw,52px);line-height:1.05;
  font-variant-numeric:tabular-nums;text-shadow:0 0 22px rgba(168,85,247,.5);
}
.t28 .cd-label{font-size:12px;letter-spacing:.2em;color:var(--text-faint);margin-top:6px;text-transform:uppercase;font-weight:600}
.t28 .cd-sep{align-self:center;font-family:var(--font-display);font-size:clamp(20px,3vw,34px);color:var(--purple);opacity:.6;animation:t28pulse 1s infinite}
.t28 .countdown-caption{margin-top:14px;font-size:13.5px;color:var(--text-faint)}
.t28 .countdown-caption b{color:var(--cyan-soft);font-weight:600}

/* 마퀴 */
.t28 .marquee{
  border-top:1px solid var(--line-soft);border-bottom:1px solid var(--line-soft);
  padding:16px 0;overflow:hidden;margin-top:auto;position:relative;z-index:1;
  background:rgba(14,14,28,.5);
}
.t28 .marquee-track{
  display:flex;gap:48px;width:max-content;animation:t28marquee 30s linear infinite;
  font-family:var(--font-display);font-size:14.5px;font-weight:600;
  letter-spacing:.16em;text-transform:uppercase;color:var(--text-faint);white-space:nowrap;
}
.t28 .marquee-track b{color:var(--purple-soft);font-weight:600;margin-left:48px}
@keyframes t28marquee{to{transform:translateX(-50%)}}

/* 하이라이트 */
.t28 .highlight-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:20px;margin-top:56px}
.t28 .hl-card{
  border:1px solid var(--line-soft);border-radius:18px;padding:32px 26px;
  background:linear-gradient(170deg,var(--surface),rgba(20,20,40,.4));
  transition:transform .3s var(--ease),border-color .3s,box-shadow .3s;
  position:relative;overflow:hidden;
}
.t28 .hl-card::after{
  content:"";position:absolute;inset:auto -30% -55% -30%;height:70%;
  background:radial-gradient(ellipse at center,rgba(168,85,247,.16),transparent 70%);
  opacity:0;transition:opacity .35s;
}
.t28 .hl-card:hover{transform:translateY(-6px);border-color:rgba(168,85,247,.45);box-shadow:0 14px 44px rgba(168,85,247,.16)}
.t28 .hl-card:hover::after{opacity:1}
.t28 .hl-icon{
  width:52px;height:52px;border-radius:13px;margin-bottom:22px;
  display:flex;align-items:center;justify-content:center;
  background:linear-gradient(135deg,rgba(168,85,247,.2),rgba(34,211,238,.14));
  border:1px solid var(--line);
}
.t28 .hl-icon svg{width:26px;height:26px;stroke:var(--cyan-soft)}
.t28 .hl-card h3{font-family:var(--font-display);font-size:19px;font-weight:600;margin-bottom:10px;letter-spacing:-.01em}
.t28 .hl-card p{font-size:14.5px;color:var(--text-dim);line-height:1.7}
.t28 .hl-num{position:absolute;top:22px;right:24px;font-family:var(--font-display);font-size:13px;font-weight:600;color:var(--text-faint);letter-spacing:.14em}

/* 연사 */
.t28 .speakers{background:linear-gradient(180deg,transparent,rgba(20,16,40,.55) 20%,rgba(20,16,40,.55) 80%,transparent)}
.t28 .speaker-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:20px;margin-top:56px}
.t28 .sp-card{
  border:1px solid var(--line-soft);border-radius:18px;padding:28px 24px 26px;
  background:var(--surface);position:relative;overflow:hidden;
  transition:transform .3s var(--ease),border-color .3s,box-shadow .3s;
}
.t28 .sp-card::before{
  content:"";position:absolute;top:0;left:0;right:0;height:3px;
  background:linear-gradient(90deg,var(--purple),var(--cyan));
  transform:scaleX(0);transform-origin:left;transition:transform .4s var(--ease);
}
.t28 .sp-card:hover{transform:translateY(-6px);border-color:rgba(34,211,238,.4);box-shadow:0 16px 44px rgba(34,211,238,.12)}
.t28 .sp-card:hover::before{transform:scaleX(1)}
.t28 .sp-avatar{
  width:76px;height:76px;border-radius:50%;margin-bottom:18px;
  display:flex;align-items:center;justify-content:center;
  font-family:var(--font-display);font-weight:700;font-size:24px;color:#fff;
  letter-spacing:.02em;position:relative;box-shadow:0 6px 22px rgba(0,0,0,.4);
}
.t28 .sp-avatar::after{
  content:"";position:absolute;inset:-5px;border-radius:50%;
  border:1px dashed rgba(168,85,247,.4);transition:transform .5s var(--ease);
}
.t28 .sp-card:hover .sp-avatar::after{transform:rotate(60deg)}
.t28 .av-1{background:linear-gradient(135deg,#a855f7,#6366f1)}
.t28 .av-2{background:linear-gradient(135deg,#22d3ee,#3b82f6)}
.t28 .av-3{background:linear-gradient(135deg,#f472b6,#a855f7)}
.t28 .av-4{background:linear-gradient(135deg,#34d399,#22d3ee)}
.t28 .av-5{background:linear-gradient(135deg,#fb923c,#f43f5e)}
.t28 .av-6{background:linear-gradient(135deg,#818cf8,#22d3ee)}
.t28 .av-7{background:linear-gradient(135deg,#e879f9,#7c3aed)}
.t28 .av-8{background:linear-gradient(135deg,#2dd4bf,#8b5cf6)}
.t28 .sp-name{font-family:var(--font-display);font-size:18.5px;font-weight:700;letter-spacing:-.01em}
.t28 .sp-role{font-size:13.5px;color:var(--cyan-soft);margin:4px 0 14px;font-weight:500}
.t28 .sp-session{font-size:14px;color:var(--text-dim);line-height:1.6;padding-top:14px;border-top:1px solid var(--line-soft)}
.t28 .sp-session::before{
  content:"SESSION";display:block;font-family:var(--font-display);
  font-size:10.5px;font-weight:700;letter-spacing:.22em;color:var(--text-faint);margin-bottom:6px;
}
.t28 .sp-tag{
  position:absolute;top:24px;right:22px;font-family:var(--font-display);
  font-size:10.5px;font-weight:700;letter-spacing:.14em;padding:4px 10px;
  border-radius:100px;border:1px solid rgba(168,85,247,.4);color:var(--purple-soft);
}
.t28 .sp-tag.keynote{border-color:rgba(34,211,238,.5);color:var(--cyan);box-shadow:0 0 12px rgba(34,211,238,.15)}

/* 타임테이블 */
.t28 .tt-tabs{display:flex;gap:12px;margin:48px 0 28px;flex-wrap:wrap}
.t28 .tt-tab{
  font-family:var(--font-display);font-size:15px;font-weight:600;
  padding:13px 30px;border-radius:10px;border:1px solid var(--line-soft);
  color:var(--text-dim);letter-spacing:.03em;transition:all .3s var(--ease);
}
.t28 .tt-tab .d{font-size:12px;font-weight:500;color:var(--text-faint);margin-left:8px;letter-spacing:0}
.t28 .tt-tab:hover{border-color:rgba(168,85,247,.5);color:#fff}
.t28 .tt-tab.active{
  background:linear-gradient(100deg,rgba(168,85,247,.22),rgba(34,211,238,.12));
  border-color:var(--purple);color:#fff;box-shadow:0 0 20px rgba(168,85,247,.2);
}
.t28 .tt-tab.active .d{color:var(--cyan-soft)}
.t28 .tt-panel{animation:t28panelIn .45s var(--ease)}
@keyframes t28panelIn{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}}
.t28 .tt-row{
  display:grid;grid-template-columns:150px 120px 1fr 190px;gap:20px;align-items:center;
  padding:22px 26px;border:1px solid var(--line-soft);border-radius:14px;
  background:var(--surface);margin-bottom:12px;
  transition:border-color .25s,transform .25s var(--ease),box-shadow .25s;
}
.t28 .tt-row:hover{border-color:rgba(34,211,238,.4);transform:translateX(6px);box-shadow:-6px 0 0 -2px var(--cyan),0 8px 24px rgba(0,0,0,.3)}
.t28 .tt-time{font-family:var(--font-display);font-weight:600;font-size:15px;color:var(--cyan-soft);font-variant-numeric:tabular-nums}
.t28 .tt-track{font-size:11.5px;font-weight:700;letter-spacing:.12em;font-family:var(--font-display);padding:5px 12px;border-radius:100px;text-align:center;white-space:nowrap}
.t28 .trk-a{background:rgba(168,85,247,.14);color:var(--purple-soft);border:1px solid rgba(168,85,247,.35)}
.t28 .trk-b{background:rgba(34,211,238,.1);color:var(--cyan);border:1px solid rgba(34,211,238,.3)}
.t28 .trk-all{background:rgba(255,255,255,.06);color:var(--text-dim);border:1px solid var(--line-soft)}
.t28 .tt-title{font-size:16px;font-weight:600;letter-spacing:-.01em}
.t28 .tt-title small{display:block;font-size:13px;font-weight:400;color:var(--text-faint);margin-top:3px}
.t28 .tt-speaker{font-size:13.5px;color:var(--text-dim);text-align:right}
.t28 .tt-speaker b{display:block;color:var(--text);font-weight:600;font-size:14.5px}

/* 수치 & 후기 */
.t28 .stats-band{
  border-top:1px solid var(--line);border-bottom:1px solid var(--line);
  background:
    radial-gradient(ellipse 60% 120% at 20% 50%,rgba(168,85,247,.12),transparent 60%),
    radial-gradient(ellipse 60% 120% at 80% 50%,rgba(34,211,238,.1),transparent 60%),
    var(--bg-soft);
  padding:clamp(56px,7vw,84px) 0;
}
.t28 .stats-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:24px;text-align:center}
.t28 .stat-num{
  font-family:var(--font-display);font-weight:700;
  font-size:clamp(38px,5.4vw,64px);line-height:1.1;letter-spacing:-.02em;
  font-variant-numeric:tabular-nums;
  background:linear-gradient(120deg,#fff 30%,var(--purple-soft));
  -webkit-background-clip:text;background-clip:text;color:transparent;
}
.t28 .stat-num .suffix{color:var(--cyan)}
.t28 .stat-label{font-size:14.5px;color:var(--text-dim);margin-top:8px;font-weight:500}
.t28 .review-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:20px;margin-top:56px}
.t28 .rv-card{
  border:1px solid var(--line-soft);border-radius:18px;padding:30px 28px;
  background:var(--surface);position:relative;
  transition:transform .3s var(--ease),border-color .3s,box-shadow .3s;
}
.t28 .rv-card:hover{transform:translateY(-5px);border-color:rgba(168,85,247,.4);box-shadow:0 12px 36px rgba(168,85,247,.12)}
.t28 .rv-quote{font-family:var(--font-display);font-size:44px;line-height:1;color:var(--purple);opacity:.7;margin-bottom:12px}
.t28 .rv-stars{display:flex;gap:3px;margin-bottom:16px}
.t28 .rv-stars svg{width:16px;height:16px;fill:var(--cyan)}
.t28 .rv-text{font-size:15px;color:var(--text-dim);line-height:1.75;margin-bottom:22px}
.t28 .rv-author{display:flex;align-items:center;gap:12px;padding-top:18px;border-top:1px solid var(--line-soft)}
.t28 .rv-avatar{
  width:42px;height:42px;border-radius:50%;flex:none;
  display:flex;align-items:center;justify-content:center;
  font-family:var(--font-display);font-weight:700;font-size:15px;color:#fff;
}
.t28 .rv-author b{display:block;font-size:14.5px;font-weight:600}
.t28 .rv-author span{font-size:12.5px;color:var(--text-faint)}

/* 티켓 */
.t28 .tickets{background:linear-gradient(180deg,transparent,rgba(18,14,38,.6) 25%,rgba(18,14,38,.6) 75%,transparent)}
.t28 .ticket-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:24px;margin-top:60px;align-items:stretch}
.t28 .tk-card{
  border:1px solid var(--line-soft);border-radius:22px;padding:38px 32px;
  background:var(--surface);display:flex;flex-direction:column;position:relative;
  transition:transform .3s var(--ease),border-color .3s,box-shadow .3s;
}
.t28 .tk-card:hover{transform:translateY(-8px)}
.t28 .tk-card.featured{
  border-color:var(--purple);
  background:linear-gradient(170deg,rgba(168,85,247,.13),rgba(34,211,238,.05) 60%,var(--surface));
  box-shadow:0 0 0 1px rgba(168,85,247,.3),0 20px 60px rgba(168,85,247,.2);
}
.t28 .tk-card.featured:hover{box-shadow:0 0 0 1px rgba(168,85,247,.5),0 26px 70px rgba(168,85,247,.3)}
.t28 .tk-card:not(.featured):hover{border-color:rgba(34,211,238,.4);box-shadow:0 16px 44px rgba(34,211,238,.1)}
.t28 .tk-flag{
  position:absolute;top:-14px;left:50%;transform:translateX(-50%);
  font-family:var(--font-display);font-size:11.5px;font-weight:700;letter-spacing:.14em;
  padding:6px 18px;border-radius:100px;white-space:nowrap;
  background:linear-gradient(100deg,var(--purple),#7c3aed);color:#fff;
  box-shadow:0 4px 16px rgba(168,85,247,.5);
}
.t28 .tk-name{font-family:var(--font-display);font-size:15px;font-weight:700;letter-spacing:.16em;text-transform:uppercase;color:var(--cyan-soft)}
.t28 .tk-desc{font-size:13.5px;color:var(--text-faint);margin-top:6px}
.t28 .tk-price{margin:24px 0 4px;display:flex;align-items:baseline;gap:8px;flex-wrap:wrap}
.t28 .tk-price .won{font-family:var(--font-display);font-size:clamp(34px,3.6vw,44px);font-weight:700;letter-spacing:-.02em}
.t28 .tk-price .was{font-size:15px;color:var(--text-faint);text-decoration:line-through}
.t28 .tk-until{font-size:12.5px;color:var(--purple-soft);font-weight:600;margin-bottom:24px}
.t28 .tk-list{flex:1;display:flex;flex-direction:column;gap:12px;padding:24px 0;border-top:1px solid var(--line-soft);margin-bottom:26px}
.t28 .tk-list li{display:flex;gap:10px;font-size:14.5px;color:var(--text-dim);line-height:1.55}
.t28 .tk-list li.off{color:var(--text-faint);opacity:.55}
.t28 .tk-list svg{width:18px;height:18px;flex:none;margin-top:2px;stroke:var(--cyan)}
.t28 .tk-list li.off svg{stroke:var(--text-faint)}
.t28 .tk-note{text-align:center;margin-top:28px;font-size:13.5px;color:var(--text-faint)}

/* 타임라인 & 장소 */
.t28 .timeline{position:relative;margin-top:60px;padding-left:34px}
.t28 .timeline::before{
  content:"";position:absolute;left:8px;top:6px;bottom:6px;width:2px;
  background:linear-gradient(180deg,var(--purple),var(--cyan));border-radius:2px;opacity:.55;
}
.t28 .tl-item{position:relative;padding-bottom:40px}
.t28 .tl-item:last-child{padding-bottom:0}
.t28 .tl-item::before{
  content:"";position:absolute;left:-32px;top:7px;width:14px;height:14px;border-radius:50%;
  background:var(--bg);border:3px solid var(--purple);box-shadow:0 0 12px rgba(168,85,247,.6);
}
.t28 .tl-item.done::before{background:var(--cyan);border-color:var(--cyan);box-shadow:0 0 12px rgba(34,211,238,.6)}
.t28 .tl-date{font-family:var(--font-display);font-size:13px;font-weight:700;letter-spacing:.14em;color:var(--cyan-soft);text-transform:uppercase}
.t28 .tl-item h3{font-size:19px;font-weight:700;margin:6px 0 8px;letter-spacing:-.01em}
.t28 .tl-item p{font-size:14.5px;color:var(--text-dim);max-width:560px}
.t28 .venue-card{
  margin-top:56px;border:1px solid var(--line);border-radius:22px;overflow:hidden;
  display:grid;grid-template-columns:1fr 1fr;background:var(--surface);
}
.t28 .venue-map{
  min-height:300px;position:relative;
  background:
    linear-gradient(rgba(34,211,238,.07) 1px,transparent 1px),
    linear-gradient(90deg,rgba(34,211,238,.07) 1px,transparent 1px),
    linear-gradient(160deg,#141430,#0d0d20);
  background-size:34px 34px,34px 34px,cover;
  display:flex;align-items:center;justify-content:center;
}
.t28 .venue-pin{position:relative;text-align:center}
.t28 .venue-pin svg{width:52px;height:52px;margin-inline:auto;filter:drop-shadow(0 0 14px rgba(168,85,247,.7))}
.t28 .venue-pin::after{
  content:"";position:absolute;left:50%;top:44px;transform:translateX(-50%);
  width:70px;height:16px;border-radius:50%;
  background:radial-gradient(ellipse,rgba(168,85,247,.4),transparent 70%);
  animation:t28pin 2s infinite var(--ease);
}
@keyframes t28pin{0%,100%{transform:translateX(-50%) scale(1);opacity:.9}50%{transform:translateX(-50%) scale(1.5);opacity:.3}}
.t28 .venue-pin b{display:block;margin-top:22px;font-family:var(--font-display);font-size:17px;letter-spacing:.04em}
.t28 .venue-info{padding:clamp(28px,4vw,48px)}
.t28 .venue-info h3{font-family:var(--font-display);font-size:24px;font-weight:700;margin-bottom:18px}
.t28 .venue-info dl{display:grid;grid-template-columns:88px 1fr;gap:12px 16px;font-size:14.5px}
.t28 .venue-info dt{color:var(--text-faint);font-weight:600}
.t28 .venue-info dd{color:var(--text-dim)}

/* FAQ */
.t28 .faq-list{max-width:800px;margin:52px auto 0}
.t28 .faq-item{
  border:1px solid var(--line-soft);border-radius:14px;margin-bottom:14px;
  background:var(--surface);overflow:hidden;transition:border-color .3s;
}
.t28 .faq-item.open{border-color:rgba(168,85,247,.5);box-shadow:0 8px 30px rgba(168,85,247,.1)}
.t28 .faq-q{
  width:100%;display:flex;align-items:center;justify-content:space-between;gap:16px;
  padding:22px 26px;text-align:left;font-size:16.5px;font-weight:600;
  color:var(--text);letter-spacing:-.01em;transition:color .2s;
}
.t28 .faq-q:hover{color:var(--cyan-soft)}
.t28 .faq-q .chev{
  flex:none;width:26px;height:26px;border-radius:50%;
  border:1px solid var(--line);display:flex;align-items:center;justify-content:center;
  transition:transform .35s var(--ease),background .3s,border-color .3s;
}
.t28 .faq-q .chev svg{width:13px;height:13px;stroke:var(--purple-soft)}
.t28 .faq-item.open .chev{transform:rotate(180deg);background:rgba(168,85,247,.18);border-color:var(--purple)}
.t28 .faq-a{display:grid;grid-template-rows:0fr;transition:grid-template-rows .45s var(--ease)}
.t28 .faq-item.open .faq-a{grid-template-rows:1fr}
.t28 .faq-a-inner{overflow:hidden;min-height:0}
.t28 .faq-a p{padding:0 26px 24px;font-size:14.8px;color:var(--text-dim);line-height:1.8}

/* 최종 CTA & 푸터 */
.t28 .final-cta{text-align:center;position:relative;overflow:hidden;padding:clamp(90px,12vw,150px) 0}
.t28 .final-cta::before{
  content:"";position:absolute;inset:0;z-index:-1;
  background:
    radial-gradient(ellipse 70% 90% at 50% 110%,rgba(168,85,247,.22),transparent 65%),
    radial-gradient(ellipse 50% 60% at 50% -20%,rgba(34,211,238,.12),transparent 60%);
}
.t28 .final-cta .big{
  font-family:var(--font-display);text-transform:uppercase;
  font-size:clamp(38px,7.5vw,88px);font-weight:700;line-height:1.02;letter-spacing:-.03em;margin-bottom:22px;
}
.t28 .final-cta .big .accent{
  background:linear-gradient(100deg,var(--purple-soft),var(--cyan));
  -webkit-background-clip:text;background-clip:text;color:transparent;
}
.t28 .final-cta p{color:var(--text-dim);font-size:clamp(15px,1.8vw,18px);max-width:560px;margin:0 auto 40px}
.t28 .footer{border-top:1px solid var(--line-soft);background:#08080f;padding:64px 0 36px}
.t28 .footer-grid{display:grid;grid-template-columns:1.6fr 1fr 1fr 1fr;gap:40px;margin-bottom:52px}
.t28 .footer-brand p{font-size:14px;color:var(--text-faint);margin-top:16px;max-width:300px;line-height:1.7}
.t28 .footer h4{font-family:var(--font-display);font-size:13px;font-weight:700;letter-spacing:.18em;text-transform:uppercase;color:var(--text-dim);margin-bottom:18px}
.t28 .footer ul{display:flex;flex-direction:column;gap:11px}
.t28 .footer ul a,.t28 .footer ul li{font-size:14px;color:var(--text-faint);transition:color .2s}
.t28 .footer ul a:hover{color:var(--cyan-soft)}
.t28 .footer-bottom{
  border-top:1px solid var(--line-soft);padding-top:28px;
  display:flex;justify-content:space-between;align-items:center;gap:16px;flex-wrap:wrap;
  font-size:13px;color:var(--text-faint);
}
.t28 .footer-sns{display:flex;gap:12px}
.t28 .footer-sns a{
  width:38px;height:38px;border-radius:10px;border:1px solid var(--line-soft);
  display:flex;align-items:center;justify-content:center;transition:all .25s var(--ease);
}
.t28 .footer-sns a:hover{border-color:var(--purple);box-shadow:var(--glow-purple);transform:translateY(-3px)}
.t28 .footer-sns svg{width:17px;height:17px;stroke:var(--text-dim)}

/* 스크롤 등장 */
.t28 .reveal{opacity:0;transform:translateY(28px);transition:opacity .7s var(--ease),transform .7s var(--ease)}
.t28 .reveal.in{opacity:1;transform:none}
.t28 .center{text-align:center}
.t28 .center .sec-label{justify-content:center}
.t28 .center .sec-desc{margin-inline:auto}

/* 반응형 */
@media (max-width:1024px){
  .t28 .highlight-grid{grid-template-columns:repeat(2,1fr)}
  .t28 .speaker-grid{grid-template-columns:repeat(2,1fr)}
  .t28 .tt-row{grid-template-columns:120px 100px 1fr;row-gap:8px}
  .t28 .tt-speaker{grid-column:3;text-align:left;display:flex;gap:8px;align-items:baseline}
  .t28 .footer-grid{grid-template-columns:1fr 1fr}
}
@media (max-width:820px){
  .t28 .nav-links{display:none}
  .t28 .hamburger{display:flex}
  .t28 .review-grid{grid-template-columns:1fr;max-width:560px;margin-inline:auto}
  .t28 .ticket-grid{grid-template-columns:1fr;max-width:480px;margin-inline:auto}
  .t28 .tk-card.featured{order:-1}
  .t28 .stats-grid{grid-template-columns:repeat(2,1fr);gap:36px 20px}
  .t28 .venue-card{grid-template-columns:1fr}
  .t28 .venue-map{min-height:230px}
}
@media (max-width:560px){
  .t28 .highlight-grid{grid-template-columns:1fr}
  .t28 .speaker-grid{grid-template-columns:1fr}
  .t28 .tt-row{grid-template-columns:1fr;padding:20px}
  .t28 .tt-track{justify-self:start}
  .t28 .tt-speaker{grid-column:auto}
  .t28 .cd-unit{min-width:calc(25% - 9px);padding:14px 6px 12px}
  .t28 .cd-sep{display:none}
  .t28 .hero-actions .btn{flex:1;min-width:0}
  .t28 .footer-grid{grid-template-columns:1fr;gap:32px}
}

/* 모션 최소화 존중 */
@media (prefers-reduced-motion:reduce){
  .t28 *,.t28 *::before,.t28 *::after{
    animation-duration:.01ms !important;
    animation-iteration-count:1 !important;
    transition-duration:.01ms !important;
  }
  .t28 .reveal{opacity:1;transform:none}
  .t28 .marquee-track{animation:none}
}
      `}</style>

      <div className="page">
        {/* ══════════ 내비게이션 ══════════ */}
        <header>
          <nav className={'nav' + (scrolled ? ' scrolled' : '')} aria-label="주 메뉴">
            <div className="nav-inner">
              <a href="#t28-top" className="logo" aria-label="DEVWAVE SEOUL 2026 홈" onClick={(e) => goAnchor(e, '#t28-top')}>
                <LogoMark gid="t28-lg-nav" />
                DEVWAVE<span className="yr">'26</span>
              </a>
              <div className="nav-links">
                {NAV_LINKS.map((l) => (
                  <a key={l.href} href={l.href} onClick={(e) => goAnchor(e, l.href)}>{l.label}</a>
                ))}
                <a href="#t28-tickets" className="btn btn-primary btn-sm nav-cta" onClick={(e) => goAnchor(e, '#t28-tickets')}>티켓 예매</a>
              </div>
              <button
                className={'hamburger' + (menuOpen ? ' open' : '')}
                aria-label={menuOpen ? '메뉴 닫기' : '메뉴 열기'}
                aria-expanded={menuOpen}
                onClick={() => setMenuOpen((v) => !v)}
              >
                <span /><span /><span />
              </button>
            </div>
          </nav>
          <div className={'mobile-menu' + (menuOpen ? ' open' : '')}>
            {NAV_LINKS.map((l) => (
              <a key={l.href} href={l.href} onClick={(e) => goAnchor(e, l.href)}>{l.label}</a>
            ))}
            <a href="#t28-tickets" className="btn btn-primary" onClick={(e) => goAnchor(e, '#t28-tickets')}>티켓 예매하기</a>
          </div>
        </header>

        <main>
          {/* ══════════ 히어로 ══════════ */}
          <section className="hero">
            <div className="hero-orb p" aria-hidden="true" />
            <div className="hero-orb c" aria-hidden="true" />
            <div className="container hero-inner">
              <span className="hero-badge"><span className="dot" aria-hidden="true" />얼리버드 티켓 판매 중 · 조기 마감 임박</span>
              <h1 className="hero-title">
                <span className="glitch" data-text="DEVWAVE">DEVWAVE</span>
                <span className="line2 glitch" data-text="SEOUL 2026">SEOUL 2026</span>
              </h1>
              <p className="hero-sub">
                코드가 만드는 가장 큰 파도. <strong>62명의 연사, 48개 세션, 3,500명의 개발자</strong>가
                이틀 동안 서울에서 다음 10년의 기술을 이야기합니다.
              </p>
              <div className="hero-meta">
                <span>
                  <svg viewBox="0 0 24 24" fill="none" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M3 10h18M8 3v4M16 3v4" /></svg>
                  2026. 11. 12 (목) — 11. 13 (금)
                </span>
                <span>
                  <svg viewBox="0 0 24 24" fill="none" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M12 21s-7-5.6-7-11a7 7 0 1 1 14 0c0 5.4-7 11-7 11z" /><circle cx="12" cy="10" r="2.5" /></svg>
                  코엑스 그랜드볼룸, 서울 강남구
                </span>
                <span>
                  <svg viewBox="0 0 24 24" fill="none" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><circle cx="9" cy="8" r="3.5" /><path d="M2.5 20c.8-3.6 3.4-5.5 6.5-5.5s5.7 1.9 6.5 5.5M16 5a3.5 3.5 0 0 1 0 6.7M21.5 20c-.5-2.4-1.8-4-3.7-4.9" /></svg>
                  오프라인 3,500석 한정
                </span>
              </div>
              <div className="hero-actions">
                <a href="#t28-tickets" className="btn btn-primary" onClick={(e) => goAnchor(e, '#t28-tickets')}>얼리버드 예매하기 <IconArrow /></a>
                <a href="#t28-timetable" className="btn btn-ghost" onClick={(e) => goAnchor(e, '#t28-timetable')}>세션 둘러보기</a>
              </div>

              {/* D-day 카운트다운 */}
              <div className="countdown" role="timer" aria-label="행사 시작까지 남은 시간">
                <div className="cd-unit"><div className="cd-num">{pad(left.d, 3)}</div><div className="cd-label">Days</div></div>
                <div className="cd-sep" aria-hidden="true">:</div>
                <div className="cd-unit"><div className="cd-num">{pad(left.h)}</div><div className="cd-label">Hours</div></div>
                <div className="cd-sep" aria-hidden="true">:</div>
                <div className="cd-unit"><div className="cd-num">{pad(left.m)}</div><div className="cd-label">Minutes</div></div>
                <div className="cd-sep" aria-hidden="true">:</div>
                <div className="cd-unit"><div className="cd-num">{pad(left.s)}</div><div className="cd-label">Seconds</div></div>
              </div>
              <p className="countdown-caption"><b>2026년 11월 12일 오전 9시</b>, 오프닝 키노트까지 남은 시간</p>
            </div>

            {/* 마퀴 */}
            <div className="marquee" aria-hidden="true">
              <div className="marquee-track">
                {[0, 1].map((rep) =>
                  TOPICS.map((t, i) => (
                    <span key={rep + '-' + i}>{t} <b>◆</b></span>
                  ))
                )}
              </div>
            </div>
          </section>

          {/* ══════════ 소개 / 하이라이트 ══════════ */}
          <section className="section" id="t28-about">
            <div className="container">
              <div className="reveal">
                <span className="sec-label">Why Devwave</span>
                <h2 className="sec-title">발표를 듣는 컨퍼런스가 아니라,<br /><span className="accent">파도에 올라타는</span> 컨퍼런스</h2>
                <p className="sec-desc">
                  DEVWAVE는 2019년 300명 규모의 밋업에서 시작해, 이제 대한민국에서 가장 밀도 높은
                  개발자 컨퍼런스로 자랐습니다. 마케팅 발표는 걸러내고, 실제로 코드를 짜고 장애를 겪고
                  시스템을 운영해 본 사람들의 이야기만 무대에 올립니다.
                </p>
              </div>
              <div className="highlight-grid">
                {HIGHLIGHTS.map((h) => (
                  <article className="hl-card reveal" key={h.num}>
                    <span className="hl-num">{h.num}</span>
                    <div className="hl-icon">
                      <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{h.icon}</svg>
                    </div>
                    <h3>{h.title}</h3>
                    <p>{h.desc}</p>
                  </article>
                ))}
              </div>
            </div>
          </section>

          {/* ══════════ 연사 라인업 ══════════ */}
          <section className="section speakers" id="t28-speakers">
            <div className="container">
              <div className="reveal">
                <span className="sec-label">Speakers</span>
                <h2 className="sec-title">무대에 오르는 사람들, <span className="accent">LINEUP</span></h2>
                <p className="sec-desc">전체 62명 중 먼저 공개하는 8명. 나머지 라인업은 9월 중 순차 공개됩니다.</p>
              </div>
              <div className="speaker-grid">
                {SPEAKERS.map((s) => (
                  <article className="sp-card reveal" key={s.name}>
                    <span className={'sp-tag' + (s.keynote ? ' keynote' : '')}>{s.tag}</span>
                    <div className={'sp-avatar av-' + s.av}>{s.initials}</div>
                    <h3 className="sp-name">{s.name}</h3>
                    <p className="sp-role">{s.role}</p>
                    <p className="sp-session">{s.session}</p>
                  </article>
                ))}
              </div>
            </div>
          </section>

          {/* ══════════ 타임테이블 ══════════ */}
          <section className="section" id="t28-timetable">
            <div className="container">
              <div className="reveal">
                <span className="sec-label">Timetable</span>
                <h2 className="sec-title">이틀의 <span className="accent">타임테이블</span></h2>
                <p className="sec-desc">그랜드볼룸(Track A)과 오디토리움(Track B) 2개 트랙이 동시에 진행됩니다. 모든 세션은 녹화되어 다시보기로 제공됩니다.</p>
              </div>

              <div className="tt-tabs" role="tablist" aria-label="행사 일자 선택">
                <button
                  className={'tt-tab' + (day === 0 ? ' active' : '')}
                  role="tab" aria-selected={day === 0}
                  onClick={() => setDay(0)}
                >
                  DAY 1<span className="d">11.12 목</span>
                </button>
                <button
                  className={'tt-tab' + (day === 1 ? ' active' : '')}
                  role="tab" aria-selected={day === 1}
                  onClick={() => setDay(1)}
                >
                  DAY 2<span className="d">11.13 금</span>
                </button>
              </div>

              <div className="tt-panel" role="tabpanel" key={day}>
                {rows.map((r, i) => (
                  <div className="tt-row" key={i}>
                    <span className="tt-time">{r.time}</span>
                    <span className={'tt-track trk-' + r.track}>{r.trackLabel}</span>
                    <div className="tt-title">{r.title}<small>{r.sub}</small></div>
                    <p className="tt-speaker"><b>{r.speaker}</b>{r.org}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* ══════════ 수치 카운트업 ══════════ */}
          <section className="stats-band" aria-label="행사 규모">
            <div className="container">
              <div className="stats-grid">
                {STATS.map((st) => (
                  <div className="reveal" key={st.label}>
                    <div className="stat-num">
                      <CountUp target={st.target} reduced={reduced} />
                      {st.suffix && <span className="suffix">{st.suffix}</span>}
                    </div>
                    <p className="stat-label">{st.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* ══════════ 후기 ══════════ */}
          <section className="section" id="t28-reviews">
            <div className="container">
              <div className="reveal">
                <span className="sec-label">Voices</span>
                <h2 className="sec-title">먼저 파도를 탄 <span className="accent">참가자들의 말</span></h2>
                <p className="sec-desc">DEVWAVE SEOUL 2025 참가자 설문(응답 2,141명)에서 추린 실제 후기입니다.</p>
              </div>
              <div className="review-grid">
                {REVIEWS.map((r) => (
                  <article className="rv-card reveal" key={r.name}>
                    <div className="rv-quote" aria-hidden="true">&ldquo;</div>
                    <Stars />
                    <p className="rv-text">{r.text}</p>
                    <div className="rv-author">
                      <div className={'rv-avatar av-' + r.av}>{r.initials}</div>
                      <div><b>{r.name}</b><span>{r.role}</span></div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>

          {/* ══════════ 티켓 ══════════ */}
          <section className="section tickets" id="t28-tickets">
            <div className="container">
              <div className="reveal center">
                <span className="sec-label">Tickets</span>
                <h2 className="sec-title">지금이 <span className="accent">가장 저렴한</span> 순간</h2>
                <p className="sec-desc">얼리버드는 1,000장 한정, 2026년 9월 30일까지. 매년 조기 마감되었습니다.</p>
              </div>
              <div className="ticket-grid">
                {TICKETS.map((t) => (
                  <article className={'tk-card reveal' + (t.featured ? ' featured' : '')} key={t.key}>
                    {t.flag && <span className="tk-flag">{t.flag}</span>}
                    <h3 className="tk-name">{t.name}</h3>
                    <p className="tk-desc">{t.desc}</p>
                    <div className="tk-price">
                      <span className="won">{t.price}</span>
                      {t.was && <span className="was">{t.was}</span>}
                    </div>
                    <p className="tk-until">{t.until}</p>
                    <ul className="tk-list">
                      {t.items.map((item, i) => (
                        <li key={i} className={item.on ? '' : 'off'}>
                          {item.on ? <IconCheck /> : <IconCross />}
                          {item.text}
                        </li>
                      ))}
                    </ul>
                    <a
                      href="#t28-faq"
                      className={'btn ' + (t.primary ? 'btn-primary' : 'btn-ghost')}
                      onClick={(e) => goAnchor(e, '#t28-faq')}
                    >
                      {t.cta}
                    </a>
                  </article>
                ))}
              </div>
              <p className="tk-note">단체(5인 이상) 구매 시 10% 추가 할인 · 학생 할인 40% (현장 학생증 확인) · 전 티켓 부가세 포함</p>
            </div>
          </section>

          {/* ══════════ 타임라인 & 장소 ══════════ */}
          <section className="section" id="t28-venue">
            <div className="container">
              <div className="reveal">
                <span className="sec-label">Roadmap</span>
                <h2 className="sec-title">행사까지의 <span className="accent">여정</span></h2>
              </div>
              <ol className="timeline">
                {TIMELINE.map((t) => (
                  <li className={'tl-item reveal' + (t.done ? ' done' : '')} key={t.date}>
                    <span className="tl-date">{t.date}</span>
                    <h3>{t.title}</h3>
                    <p>{t.desc}</p>
                  </li>
                ))}
              </ol>

              <div className="venue-card reveal">
                <div className="venue-map" aria-hidden="true">
                  <div className="venue-pin">
                    <svg viewBox="0 0 24 24" fill="none" stroke="#c084fc" strokeWidth="1.6" strokeLinecap="round">
                      <path d="M12 22s-8-6.2-8-12.2A8 8 0 0 1 20 9.8C20 15.8 12 22 12 22z" />
                      <circle cx="12" cy="9.5" r="3" stroke="#22d3ee" />
                    </svg>
                    <b>COEX GRAND BALLROOM</b>
                  </div>
                </div>
                <div className="venue-info">
                  <h3>오시는 길</h3>
                  <dl>
                    <dt>주소</dt><dd>서울특별시 강남구 영동대로 513 코엑스 1층 그랜드볼룸</dd>
                    <dt>지하철</dt><dd>9호선 봉은사역 7번 출구 직결 · 2호선 삼성역 5·6번 출구 도보 5분</dd>
                    <dt>주차</dt><dd>코엑스 지하 주차장 이용 가능 (참가자 50% 할인 정산)</dd>
                    <dt>체크인</dt><dd>양일 오전 8:00 시작 · 모바일 QR 티켓 필수 지참</dd>
                  </dl>
                </div>
              </div>
            </div>
          </section>

          {/* ══════════ FAQ ══════════ */}
          <section className="section" id="t28-faq">
            <div className="container">
              <div className="reveal center">
                <span className="sec-label">FAQ</span>
                <h2 className="sec-title">자주 묻는 <span className="accent">질문</span></h2>
              </div>
              <div className="faq-list">
                {FAQS.map((f, i) => (
                  <div className={'faq-item reveal' + (faqOpen === i ? ' open' : '')} key={i}>
                    <button
                      className="faq-q"
                      aria-expanded={faqOpen === i}
                      onClick={() => setFaqOpen(faqOpen === i ? -1 : i)}
                    >
                      {f.q}
                      <span className="chev">
                        <svg viewBox="0 0 24 24" fill="none" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6" /></svg>
                      </span>
                    </button>
                    <div className="faq-a">
                      <div className="faq-a-inner"><p>{f.a}</p></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* ══════════ 최종 CTA ══════════ */}
          <section className="final-cta">
            <div className="container reveal">
              <h2 className="big">Ride the<br /><span className="glitch accent" data-text="WAVE">WAVE</span></h2>
              <p>1,000장 한정 얼리버드, 매년 예고 없이 조기 마감되었습니다. 2026년 11월, 코엑스에서 만나요.</p>
              <a href="#t28-tickets" className="btn btn-primary btn-xl" onClick={(e) => goAnchor(e, '#t28-tickets')}>지금 티켓 예매하기 <IconArrow /></a>
            </div>
          </section>
        </main>

        {/* ══════════ 푸터 ══════════ */}
        <footer className="footer">
          <div className="container">
            <div className="footer-grid">
              <div className="footer-brand">
                <a href="#t28-top" className="logo" onClick={(e) => goAnchor(e, '#t28-top')}>
                  <LogoMark gid="t28-lg-footer" />
                  DEVWAVE<span className="yr">'26</span>
                </a>
                <p>
                  주최 · 주관 (주)웨이브랩스 — 개발자 커뮤니티와 함께 만드는
                  대한민국 대표 테크 컨퍼런스. 2019년부터 8회째 이어지고 있습니다.
                </p>
              </div>
              <div>
                <h4>Event</h4>
                <ul>
                  <li><a href="#t28-about" onClick={(e) => goAnchor(e, '#t28-about')}>행사 소개</a></li>
                  <li><a href="#t28-speakers" onClick={(e) => goAnchor(e, '#t28-speakers')}>연사 라인업</a></li>
                  <li><a href="#t28-timetable" onClick={(e) => goAnchor(e, '#t28-timetable')}>타임테이블</a></li>
                  <li><a href="#t28-venue" onClick={(e) => goAnchor(e, '#t28-venue')}>오시는 길</a></li>
                </ul>
              </div>
              <div>
                <h4>Support</h4>
                <ul>
                  <li><a href="#t28-tickets" onClick={(e) => goAnchor(e, '#t28-tickets')}>티켓 안내</a></li>
                  <li><a href="#t28-faq" onClick={(e) => goAnchor(e, '#t28-faq')}>자주 묻는 질문</a></li>
                  <li><a href="#t28-faq" onClick={(e) => goAnchor(e, '#t28-faq')}>환불 규정</a></li>
                  <li><a href="#t28-faq" onClick={(e) => goAnchor(e, '#t28-faq')}>스폰서 문의</a></li>
                </ul>
              </div>
              <div>
                <h4>Contact</h4>
                <ul>
                  <li>hello@devwave.kr</li>
                  <li>partner@devwave.kr</li>
                  <li>02-6952-0000 (평일 10-18시)</li>
                  <li>서울 강남구 테헤란로 427, 15층</li>
                </ul>
              </div>
            </div>
            <div className="footer-bottom">
              <p>© 2026 WAVELABS Inc. All rights reserved. · 사업자등록번호 220-88-00000 · 통신판매업 2026-서울강남-0000</p>
              <div className="footer-sns">
                <a href="#t28-top" aria-label="X(트위터)" onClick={(e) => goAnchor(e, '#t28-top')}>
                  <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true"><path d="M4 4l16 16M20 4L4 20" /></svg>
                </a>
                <a href="#t28-top" aria-label="유튜브" onClick={(e) => goAnchor(e, '#t28-top')}>
                  <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="6" width="18" height="12" rx="3" /><path d="M10.5 9.8v4.4l4-2.2-4-2.2z" /></svg>
                </a>
                <a href="#t28-top" aria-label="깃허브" onClick={(e) => goAnchor(e, '#t28-top')}>
                  <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M9 19c-4 1.3-4-2.2-6-2.5M15 21v-3.2c0-.9.1-1.3-.5-1.9 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1-.3-3.4 1.3a11.8 11.8 0 0 0-6.4 0C6.4 3.2 5.4 3.5 5.4 3.5a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.9c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 1.9V21" /></svg>
                </a>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
