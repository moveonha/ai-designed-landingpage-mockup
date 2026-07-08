// 생각모양 아뜰리에 / 어린이 창의 교육 학원 랜딩페이지 템플릿 / 메인 컬러: 레드 #FF6B5C · 옐로 #FFC531 · 블루 #4A7DFF
import { useEffect, useRef, useState } from 'react';

export const meta = {
  id: '27',
  name: '키즈 크리에이티브 아카데미',
  brand: '생각모양 아뜰리에',
  category: '교육·이벤트',
  color: 'linear-gradient(135deg,#FF6B5C 0%,#FFC531 52%,#4A7DFF 100%)',
  concept: '도형 캐릭터와 멀티컬러로 풀어낸 프리미엄 키즈 창의교육 브랜딩',
};

/* ============================================================
   데이터
   ============================================================ */
const STATS = [
  { target: 420, suffix: '명', label: '현재 함께 배우는 재원생' },
  { target: 9, suffix: '년', label: '한 자리에서 이어온 교육' },
  { target: 98, decimal: '7', suffix: '%', label: '학부모 재등록 만족도' },
  { target: 1600, suffix: '+', label: '누적 수료 어린이' },
];

const VALUES = [
  {
    char: 'char-circle',
    title: '질문이 먼저인 수업',
    body: '"선생님, 왜요?"가 가장 환영받는 교실입니다. 정답을 알려주기 전에 아이 스스로 가설을 세우고 실험하게 합니다. 한 시간에 평균 30개의 질문이 오가는 수업, 그것이 저희의 자랑입니다.',
  },
  {
    char: 'char-triangle',
    title: '손으로 만드는 생각',
    body: '머리로만 배운 것은 금방 잊지만, 손끝으로 만든 기억은 오래갑니다. 그리기·만들기·부수기·다시 세우기를 반복하며 아이는 실패를 두려워하지 않는 단단한 마음을 만들어 갑니다.',
  },
  {
    char: 'char-square',
    title: '비교하지 않는 성장',
    body: "옆자리 친구가 아닌 어제의 나와 비교합니다. 매월 발행하는 '성장 모양 리포트'로 아이의 변화를 학부모님께 정성껏 전해드리고, 분기마다 1:1 상담으로 다음 계절의 방향을 함께 정합니다.",
  },
];

const PROGRAMS = [
  {
    tone: 'red',
    age: '5~6세',
    title: '동글반 · 감각놀이',
    tag: '오감으로 만나는 첫 창의 수업',
    items: [
      '촉감 재료 탐색과 대근육 미술 놀이',
      '그림책 한 권으로 펼치는 상상 연극',
      '색·모양·소리를 잇는 감각 통합 활동',
      '주 1회 자연물 관찰 산책 수업',
    ],
    meta: ['주 2회 · 회당 50분', '화·목 15:00 / 수·금 15:00'],
  },
  {
    tone: 'yellow',
    age: '6~7세',
    title: '세모반 · 상상공작',
    tag: '이야기가 작품이 되는 시간',
    items: [
      '내가 지은 이야기로 만드는 입체 작품',
      '블록·재활용 재료 구조물 프로젝트',
      "발표로 마무리하는 '작가의 시간'",
      '취학 전 자신감·표현력 집중 케어',
    ],
    meta: ['주 2회 · 회당 60분', '화·목 16:10 / 수·금 16:10'],
  },
  {
    tone: 'blue',
    age: '초등 1~3학년',
    title: '네모반 · 창의융합',
    tag: '과학·수학·예술을 하나로',
    items: [
      '월 1개 주제 프로젝트 (예: 도시 설계)',
      '간단한 코딩 로봇과 움직이는 조형물',
      '팀 협업으로 배우는 문제 해결 과정',
      '학기말 가족 초청 전시회 개최',
    ],
    meta: ['주 2회 · 회당 80분', '월·수 16:30 / 화·목 17:20'],
  },
  {
    tone: 'green',
    age: '초등 4~6학년',
    title: '별모양반 · 기획스튜디오',
    tag: '아이디어를 세상에 내놓는 연습',
    items: [
      '기획→제작→발표 전 과정 스스로 주도',
      '디자인 씽킹 기반 발명·창업 놀이',
      '영상·웹툰 등 디지털 창작 도구 활용',
      '연 2회 외부 공모전 도전 멘토링',
    ],
    meta: ['주 1회 · 회당 120분', '금 17:00 / 토 10:00'],
  },
];

const METHODS = [
  {
    title: '열기 · 궁금해지는 10분',
    body: '수업의 시작은 언제나 질문입니다. "그림자는 왜 검은색일까?" 오늘의 주제를 놀이와 퀴즈로 만나며 아이의 호기심 스위치를 켭니다.',
  },
  {
    title: '만들기 · 몰입하는 40분',
    body: "아이디어 스케치부터 완성까지, 선생님은 답을 주는 대신 좋은 질문으로 곁을 지킵니다. 실패한 작품도 '한 번 더 해볼 이유'가 되는 시간입니다.",
  },
  {
    title: '나누기 · 자라나는 10분',
    body: '내 작품을 친구들 앞에서 소개하고, 친구의 작품에서 멋진 점을 찾아 말해줍니다. 표현력과 공감 능력이 함께 자라는 마무리입니다.',
  },
];

const TEACHERS = [
  {
    char: 'char-circle',
    name: '김보라 원장',
    role: '아동학 석사 · 총괄 디렉터',
    body: '유아교육 현장 15년. "아이의 서툰 선 하나에도 이유가 있다"는 믿음으로 생각모양 아뜰리에를 열었습니다. 감각놀이 과정을 직접 설계합니다.',
  },
  {
    char: 'char-triangle',
    name: '이한결 선생님',
    role: '시각디자인 전공 · 공작 수업 담당',
    body: "어린이 전시 기획자 출신. 종이상자 하나로 우주선을 만드는 마법을 부립니다. 아이들 사이 별명은 '뚝딱 선생님'입니다.",
  },
  {
    char: 'char-square',
    name: '박지유 선생님',
    role: '과학교육 전공 · 융합 프로젝트 담당',
    body: '초등 과학 교과서 집필에 참여한 실험 덕후. 부엌 재료로 화산을 만들고 선풍기로 바람 미로를 짓는, 일상 속 과학 수업을 이끕니다.',
  },
];

const REVIEWS = [
  {
    char: 'char-circle',
    quote:
      '"낯을 많이 가리는 아이라 걱정했는데, 세 번째 수업부터 자기 작품을 들고 와서 30분씩 설명해요. 어제는 \'엄마, 실패해도 괜찮은 거래\'라고 하는데 울컥했습니다. 재등록은 고민할 필요도 없었어요."',
    who: '서준이(6세) 어머니',
    detail: '동글반 · 8개월째 재원',
  },
  {
    char: 'char-square',
    quote:
      '"학교에서는 조용한 편인데 여기 전시회에서 마이크 잡고 발표하는 걸 보고 깜짝 놀랐어요. 매달 오는 성장 리포트도 형식적이지 않고, 우리 애만의 이야기가 담겨 있어서 신뢰가 갑니다."',
    who: '하윤이(9세) 아버지',
    detail: '네모반 · 1년 3개월째 재원',
  },
  {
    char: 'char-triangle',
    quote:
      '"고학년이라 국영수만 시켜야 하나 고민했는데, 별모양반에서 기획한 \'우리 동네 분리수거 지도\'로 구청 공모전 장려상을 받았어요. 스스로 계획 세우는 습관이 공부에도 그대로 이어지더라고요."',
    who: '민재(12세) 어머니',
    detail: '별모양반 · 2년째 재원',
  },
];

const STEPS = [
  {
    label: 'STEP 1',
    title: '체험 수업 예약',
    body: '전화 또는 홈페이지로 원하는 요일을 예약하세요. 첫 체험 수업은 무료이며, 준비물은 즐거운 마음뿐입니다.',
  },
  {
    label: 'STEP 2',
    title: '체험 & 관찰 기록',
    body: '아이는 정규 수업에 그대로 참여하고, 담임 선생님이 흥미·집중·표현 세 가지 관점의 관찰 기록을 남깁니다.',
  },
  {
    label: 'STEP 3',
    title: '학부모 상담',
    body: '관찰 기록을 바탕으로 20분 1:1 상담을 진행합니다. 우리 아이에게 맞는 반과 목표를 함께 정해요. 등록을 권유하는 자리가 아니니 편하게 오세요.',
  },
  {
    label: 'STEP 4',
    title: '반 배정 & 첫 등원',
    body: '배정된 반의 커리큘럼 안내서와 웰컴 키트(이름표·스케치북·앞치마)를 받고 정식 수업을 시작합니다.',
  },
];

const MONTH_ITEMS = [
  { date: ['매주', '토'], title: '주말 무료 체험 수업', desc: '오전 10시 · 사전 예약제 (회당 4가족)' },
  { date: ['둘째', '주'], title: '가족 오픈 아뜰리에', desc: '부모님과 함께 만드는 대형 협동 작품의 날' },
  { date: ['셋째', '주'], title: '성장 모양 리포트 발송', desc: '아이별 관찰 기록과 작품 사진을 담아 전달' },
  { date: ['마지막', '금'], title: '미니 갤러리 데이', desc: '이달의 작품 전시 · 하원 시 자유 관람' },
];

const PRICES = [
  {
    featured: false,
    name: '감각놀이 과정',
    desc: '동글반 (5~6세) · 주 2회 50분',
    amount: '16만',
    unit: '월 8회 · 재료비 포함',
    items: ['오감 발달 통합 커리큘럼', '매월 성장 모양 리포트', '자연물 산책 수업 월 4회', '웰컴 키트 무료 제공'],
  },
  {
    featured: true,
    badge: '가장 많이 선택해요',
    name: '상상공작 · 창의융합 과정',
    desc: '세모반 (6~7세) · 네모반 (초1~3)',
    amount: '19만',
    unit: '월 8회 · 교재/재료비 포함',
    items: [
      '월 1회 프로젝트 결과물 소장',
      '학기말 가족 초청 전시회',
      '분기 1:1 학부모 상담',
      '코딩 로봇 등 기자재 무상 사용',
      '형제 동시 등록 10% 할인',
    ],
  },
  {
    featured: false,
    name: '기획스튜디오 과정',
    desc: '별모양반 (초4~6) · 주 1회 120분',
    amount: '17만',
    unit: '월 4회 · 디지털 장비 포함',
    items: ['개인 프로젝트 포트폴리오 제작', '공모전 도전 멘토링 연 2회', '영상·웹툰 창작 툴 교육', '진로 연계 창의 활동 기록 제공'],
  },
];

const FAQS = [
  {
    q: '미술을 전혀 해본 적 없는 아이도 괜찮을까요?',
    a: '물론입니다. 저희 수업은 그림 실력을 평가하지 않습니다. 오히려 처음 시작하는 아이일수록 고정관념 없이 자유롭게 표현하는 경우가 많아요. 체험 수업에서 아이의 현재 흥미와 표현 방식을 관찰한 뒤, 가장 편안하게 시작할 수 있는 활동부터 단계적으로 안내해 드립니다.',
  },
  {
    q: '수업 정원과 선생님 배치는 어떻게 되나요?',
    a: '모든 반은 정원 8명이며, 담임 선생님 1명과 보조 선생님 1명이 함께합니다. 선생님 한 분당 아이 4명꼴이라 한 명 한 명의 작업 과정을 충분히 관찰하고 도울 수 있습니다. 정원이 차면 대기 등록을 받으며, 반을 늘리기보다 선생님을 먼저 채용하는 것이 저희 원칙입니다.',
  },
  {
    q: '결석하면 보강 수업이 있나요?',
    a: '수업 시작 3시간 전까지 알려주시면 같은 주 다른 요일 수업으로 보강을 잡아드립니다. 감염병 등으로 장기 결석하는 경우에는 수강 기간을 그만큼 연장해 드리니 금전적으로 손해 보는 일은 없습니다. 보강 신청은 학부모 앱에서 터치 두 번으로 끝나요.',
  },
  {
    q: '아이가 만든 작품은 집으로 가져오나요?',
    a: "네, 대부분의 작품은 당일 또는 프로젝트 완료 후 집으로 보내드립니다. 대형 작품은 매월 마지막 주 '미니 갤러리 데이'에 전시한 뒤 전달해요. 모든 작품은 사진으로도 기록되어 성장 모양 리포트와 학부모 앱 갤러리에 차곡차곡 쌓입니다.",
  },
  {
    q: '중간에 다른 연령 반으로 옮길 수 있나요?',
    a: '가능합니다. 반 배정은 나이보다 아이의 발달과 흥미를 기준으로 하기 때문에, 분기별 상담에서 담임 선생님이 반 이동을 먼저 제안드리기도 합니다. 이동 시 수강료 차액은 일할 계산으로 정산되며 별도 수수료는 없습니다.',
  },
  {
    q: '주차와 등하원 안전은 어떻게 관리되나요?',
    a: '건물 지하에 30분 무료 주차가 가능하며, 등·하원 시 학부모 앱으로 입퇴실 알림이 자동 발송됩니다. 하원 시에는 사전에 등록된 보호자에게만 인계하는 것을 원칙으로 하고, 전 교실에 안전 기준을 충족한 교구만 사용하고 있습니다.',
  },
];

const NAV_LINKS = [
  ['#t27-values', '교육철학'],
  ['#t27-programs', '프로그램'],
  ['#t27-teachers', '선생님'],
  ['#t27-reviews', '후기'],
  ['#t27-pricing', '수강안내'],
  ['#t27-faq', 'FAQ'],
];

/* ============================================================
   보조 컴포넌트
   ============================================================ */
function Char({ id, className }) {
  return (
    <svg className={className} viewBox="0 0 120 120" aria-hidden="true">
      <use href={`#${id}`} />
    </svg>
  );
}

function Stars() {
  return (
    <div className="review-stars" aria-label="별점 5점 만점에 5점">
      {[0, 1, 2, 3, 4].map((i) => (
        <svg key={i} viewBox="0 0 24 24" aria-hidden="true">
          <use href="#ico-star" />
        </svg>
      ))}
    </div>
  );
}

function BrandLogo() {
  return (
    <svg viewBox="0 0 40 40" aria-hidden="true">
      <circle cx="12" cy="13" r="9" fill="#FF6B5C" />
      <path d="M29 4 36.5 18h-15Z" fill="#FFC531" />
      <rect x="8" y="23" width="24" height="13" rx="6" fill="#4A7DFF" />
    </svg>
  );
}

function PlusIcon() {
  return (
    <span className="faq-icon">
      <svg viewBox="0 0 16 16" aria-hidden="true">
        <path d="M8 2v12M2 8h12" stroke="#D93A2B" strokeWidth="2.4" strokeLinecap="round" />
      </svg>
    </span>
  );
}

/* 도형 캐릭터 SVG 심볼 정의 (오리지널 캐릭터) */
function CharDefs() {
  return (
    <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true">
      <defs>
        {/* 동글이 : 빨간 원 캐릭터 */}
        <symbol id="char-circle" viewBox="0 0 120 120">
          <circle cx="60" cy="62" r="50" fill="#FF6B5C" />
          <circle cx="60" cy="62" r="50" fill="url(#t27-shade)" />
          <circle cx="44" cy="56" r="6" fill="#2B2836" />
          <circle cx="76" cy="56" r="6" fill="#2B2836" />
          <circle cx="46.2" cy="53.8" r="2" fill="#fff" />
          <circle cx="78.2" cy="53.8" r="2" fill="#fff" />
          <path d="M48 74 Q60 84 72 74" stroke="#2B2836" strokeWidth="4.5" strokeLinecap="round" fill="none" />
          <ellipse cx="33" cy="68" rx="7" ry="5" fill="#FF9A8F" opacity=".85" />
          <ellipse cx="87" cy="68" rx="7" ry="5" fill="#FF9A8F" opacity=".85" />
          <path d="M60 4 Q63 12 60 16 Q57 12 60 4Z" fill="#2FA97C" />
        </symbol>
        {/* 세모 : 노란 삼각형 캐릭터 */}
        <symbol id="char-triangle" viewBox="0 0 120 120">
          <path
            d="M60 12 Q66 12 70 20 L106 88 Q110 96 102 102 Q98 106 88 106 L32 106 Q22 106 18 102 Q10 96 14 88 L50 20 Q54 12 60 12Z"
            fill="#FFC531"
          />
          <path
            d="M60 12 Q66 12 70 20 L106 88 Q110 96 102 102 Q98 106 88 106 L32 106 Q22 106 18 102 Q10 96 14 88 L50 20 Q54 12 60 12Z"
            fill="url(#t27-shade)"
          />
          <circle cx="48" cy="72" r="5.5" fill="#2B2836" />
          <circle cx="72" cy="72" r="5.5" fill="#2B2836" />
          <circle cx="50" cy="70" r="1.8" fill="#fff" />
          <circle cx="74" cy="70" r="1.8" fill="#fff" />
          <circle cx="60" cy="87" r="7" fill="#2B2836" />
          <path d="M53.5 84.5 A7 7 0 0 0 66.5 84.5 Z" fill="#2B2836" />
          <ellipse cx="60" cy="90" rx="4" ry="2.6" fill="#FF8A80" />
          <ellipse cx="36" cy="84" rx="6" ry="4.4" fill="#FFDE8A" />
          <ellipse cx="84" cy="84" rx="6" ry="4.4" fill="#FFDE8A" />
        </symbol>
        {/* 네모 : 파란 사각형 캐릭터 */}
        <symbol id="char-square" viewBox="0 0 120 120">
          <rect x="16" y="20" width="88" height="88" rx="26" fill="#4A7DFF" />
          <rect x="16" y="20" width="88" height="88" rx="26" fill="url(#t27-shade)" />
          <rect x="38" y="52" width="10" height="14" rx="5" fill="#2B2836" />
          <rect x="72" y="52" width="10" height="14" rx="5" fill="#2B2836" />
          <circle cx="41" cy="55.5" r="1.8" fill="#fff" />
          <circle cx="75" cy="55.5" r="1.8" fill="#fff" />
          <path d="M48 82 Q60 90 72 82" stroke="#2B2836" strokeWidth="4.5" strokeLinecap="round" fill="none" />
          <ellipse cx="30" cy="76" rx="6" ry="4.4" fill="#9DB9FF" />
          <ellipse cx="90" cy="76" rx="6" ry="4.4" fill="#9DB9FF" />
          <path d="M30 20 Q26 8 36 10 Q40 11 38 20Z" fill="#FFC531" />
        </symbol>
        {/* 별이 : 초록 별 캐릭터 */}
        <symbol id="char-star" viewBox="0 0 120 120">
          <path
            d="M60 8 Q64 8 66 14 L75 39 Q77 44 82 44 L108 45 Q116 46 111 53 L91 70 Q87 74 89 79 L97 104 Q99 112 91 108 L64 93 Q60 91 56 93 L29 108 Q21 112 23 104 L31 79 Q33 74 29 70 L9 53 Q4 46 12 45 L38 44 Q43 44 45 39 L54 14 Q56 8 60 8Z"
            fill="#2FA97C"
          />
          <circle cx="50" cy="60" r="5" fill="#2B2836" />
          <circle cx="70" cy="60" r="5" fill="#2B2836" />
          <circle cx="51.8" cy="58.2" r="1.6" fill="#fff" />
          <circle cx="71.8" cy="58.2" r="1.6" fill="#fff" />
          <path d="M52 72 Q60 79 68 72" stroke="#2B2836" strokeWidth="4" strokeLinecap="round" fill="none" />
        </symbol>
        {/* 별점용 작은 별 */}
        <symbol id="ico-star" viewBox="0 0 24 24">
          <path d="M12 2.5 14.7 8.4 21.2 9.1 16.4 13.5 17.7 19.9 12 16.7 6.3 19.9 7.6 13.5 2.8 9.1 9.3 8.4Z" fill="#FFC531" />
        </symbol>
        {/* 공통 하이라이트 그라디언트 */}
        <radialGradient id="t27-shade" cx="35%" cy="28%" r="80%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity=".35" />
          <stop offset="60%" stopColor="#ffffff" stopOpacity="0" />
          <stop offset="100%" stopColor="#2B2836" stopOpacity=".08" />
        </radialGradient>
      </defs>
    </svg>
  );
}

/* ============================================================
   메인 컴포넌트
   ============================================================ */
export default function T27KidsAcademy() {
  const rootRef = useRef(null);
  const menuRef = useRef(null);
  const burgerRef = useRef(null);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState(-1);

  /* 내비게이션: 스크롤 시 배경 변화 */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  /* 모바일 메뉴: 바깥 클릭 · ESC 닫기 */
  useEffect(() => {
    if (!menuOpen) return undefined;
    const onDocClick = (e) => {
      if (
        menuRef.current && !menuRef.current.contains(e.target) &&
        burgerRef.current && !burgerRef.current.contains(e.target)
      ) {
        setMenuOpen(false);
      }
    };
    const onKey = (e) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    document.addEventListener('click', onDocClick);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('click', onDocClick);
      document.removeEventListener('keydown', onKey);
    };
  }, [menuOpen]);

  /* 스크롤 등장 애니메이션 (stagger 적용) */
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;
    const els = root.querySelectorAll('.reveal');
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce || !('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('in'));
      return undefined;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          // 같은 부모 안의 형제 reveal 요소끼리 순차 등장
          const siblings = Array.prototype.filter.call(
            el.parentElement.children,
            (child) => child.classList.contains('reveal'),
          );
          const index = siblings.indexOf(el);
          el.style.transitionDelay = `${index > 0 ? index * 90 : 0}ms`;
          el.classList.add('in');
          io.unobserve(el);
        });
      },
      { threshold: 0.15, rootMargin: '0px 0px -40px 0px' },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  /* 숫자 카운트업 */
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;
    const els = root.querySelectorAll('.count');
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const finalText = (el) => {
      const target = parseFloat(el.dataset.target);
      const decimal = el.dataset.decimal;
      return target.toLocaleString('ko-KR') + (decimal != null ? `.${decimal}` : '');
    };
    if (reduce || !('IntersectionObserver' in window)) {
      els.forEach((el) => {
        el.textContent = finalText(el);
      });
      return undefined;
    }
    const rafIds = new Set();
    const animateCount = (el) => {
      const target = parseFloat(el.dataset.target);
      const duration = 1600;
      let startTime = null;
      const step = (timestamp) => {
        if (startTime === null) startTime = timestamp;
        const progress = Math.min((timestamp - startTime) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3); // easeOutCubic
        if (progress < 1) {
          el.textContent = Math.round(target * eased).toLocaleString('ko-KR');
          rafIds.add(requestAnimationFrame(step));
        } else {
          el.textContent = finalText(el);
        }
      };
      rafIds.add(requestAnimationFrame(step));
    };
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          animateCount(entry.target);
          io.unobserve(entry.target);
        });
      },
      { threshold: 0.5 },
    );
    els.forEach((el) => io.observe(el));
    return () => {
      io.disconnect();
      rafIds.forEach((id) => cancelAnimationFrame(id));
    };
  }, []);

  /* 부드러운 앵커 스크롤 (이벤트 위임, reduced-motion 시 즉시 이동) */
  const handleAnchorClick = (e) => {
    const link = e.target.closest('a[href^="#"]');
    if (!link || !rootRef.current) return;
    const id = link.getAttribute('href');
    if (id.length < 2) return;
    const target = rootRef.current.querySelector(id);
    if (!target) return;
    e.preventDefault();
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    target.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
    setMenuOpen(false);
  };

  return (
    <div className="t27" ref={rootRef} onClick={handleAnchorClick}>
      <style>{`
@import url('https://fonts.googleapis.com/css2?family=Jua&display=swap');
/* ============================================================
   0. 디자인 토큰 · 베이스
   ============================================================ */
.t27{
  --red:#FF6B5C; --red-deep:#D93A2B; --red-soft:#FFE3DF;
  --yellow:#FFC531; --yellow-deep:#8A5B00; --yellow-soft:#FFF1CC;
  --blue:#4A7DFF; --blue-deep:#2A55C9; --blue-soft:#E0E9FF;
  --green:#2FA97C; --green-deep:#1E7A58; --green-soft:#DDF3EA;
  --ink:#2B2836; --ink-soft:#5A5566;
  --cream:#FFF9F0; --cream-deep:#FDF2E0; --white:#FFFFFF; --line:#F0E6D6;
  --radius-lg:32px; --radius-md:22px; --radius-sm:14px;
  --shadow-card:0 10px 30px rgba(43,40,54,.08);
  --shadow-pop:0 16px 40px rgba(43,40,54,.14);
  --font-body:"Pretendard Variable",Pretendard,-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,"Apple SD Gothic Neo","Noto Sans KR","Malgun Gothic",sans-serif;
  --font-display:"Jua","Pretendard Variable",Pretendard,-apple-system,"Apple SD Gothic Neo","Noto Sans KR",sans-serif;
  --nav-h:72px;
  font-family:var(--font-body);
  background:var(--cream);
  color:var(--ink);
  line-height:1.65;
  overflow-x:hidden;
  -webkit-font-smoothing:antialiased;
  word-break:keep-all;
}
.t27 *,.t27 *::before,.t27 *::after{box-sizing:border-box;margin:0;padding:0}
.t27 [id]{scroll-margin-top:calc(var(--nav-h) + 16px)}
.t27 img,.t27 svg{max-width:100%;display:block}
.t27 a{color:inherit;text-decoration:none}
.t27 ul,.t27 ol{list-style:none}
.t27 button{font-family:inherit;cursor:pointer;border:none;background:none;color:inherit}
.t27 .container{width:min(1160px,100% - 40px);margin-inline:auto}
.t27 .section{padding:clamp(72px,10vw,120px) 0}
.t27 .section-head{max-width:640px;margin:0 auto clamp(40px,6vw,64px);text-align:center}
.t27 .eyebrow{
  display:inline-flex;align-items:center;gap:8px;
  font-weight:700;font-size:.95rem;letter-spacing:.02em;
  padding:8px 18px;border-radius:999px;margin-bottom:18px;
}
.t27 .eyebrow-red{background:var(--red-soft);color:var(--red-deep)}
.t27 .eyebrow-yellow{background:var(--yellow-soft);color:var(--yellow-deep)}
.t27 .eyebrow-blue{background:var(--blue-soft);color:var(--blue-deep)}
.t27 .eyebrow-green{background:var(--green-soft);color:var(--green-deep)}
.t27 h1,.t27 h2,.t27 h3{font-family:var(--font-display);font-weight:400;line-height:1.3}
.t27 h2.section-title{font-size:clamp(1.7rem,4vw,2.6rem);color:var(--ink)}
.t27 .section-desc{margin-top:16px;color:var(--ink-soft);font-size:clamp(1rem,1.6vw,1.12rem)}
.t27 .accent-red{color:var(--red-deep)}
.t27 .accent-blue{color:var(--blue-deep)}
.t27 .accent-yellow{color:var(--yellow-deep)}
/* ============================================================
   1. 버튼
   ============================================================ */
.t27 .btn{
  display:inline-flex;align-items:center;justify-content:center;gap:8px;
  font-weight:800;font-size:1.02rem;border-radius:999px;
  padding:16px 32px;transition:transform .25s cubic-bezier(.34,1.56,.64,1),box-shadow .25s ease,background .2s ease;
  will-change:transform;
}
.t27 .btn-red{background:var(--red);color:#fff;box-shadow:0 8px 20px rgba(255,107,92,.35)}
.t27 .btn-red:hover{background:var(--red-deep);transform:translateY(-4px) rotate(-1deg);box-shadow:0 14px 28px rgba(217,58,43,.35)}
.t27 .btn-ghost{background:var(--white);color:var(--ink);border:2px solid var(--line)}
.t27 .btn-ghost:hover{transform:translateY(-4px) rotate(1deg);border-color:var(--blue);color:var(--blue-deep)}
.t27 .btn:active{transform:translateY(-1px) scale(.97)}
/* ============================================================
   2. 내비게이션
   ============================================================ */
.t27 .nav{
  position:fixed;inset:0 0 auto 0;z-index:100;height:var(--nav-h);
  display:flex;align-items:center;
  background:transparent;transition:background .3s ease,box-shadow .3s ease;
}
.t27 .nav.scrolled{background:rgba(255,249,240,.92);backdrop-filter:blur(12px);box-shadow:0 4px 20px rgba(43,40,54,.08)}
.t27 .nav-inner{display:flex;align-items:center;justify-content:space-between;width:min(1160px,100% - 40px);margin-inline:auto}
.t27 .brand{display:flex;align-items:center;gap:10px;font-family:var(--font-display);font-size:1.35rem;color:var(--ink)}
.t27 .brand svg{width:38px;height:38px}
.t27 .nav-links{display:flex;align-items:center;gap:6px}
.t27 .nav-links a{
  font-weight:700;font-size:.98rem;color:var(--ink-soft);
  padding:10px 16px;border-radius:999px;transition:background .2s ease,color .2s ease;
}
.t27 .nav-links a:hover{background:var(--cream-deep);color:var(--ink)}
.t27 .nav-cta{margin-left:10px;padding:11px 22px;font-size:.95rem}
.t27 .hamburger{
  display:none;width:46px;height:46px;border-radius:14px;
  background:var(--white);box-shadow:var(--shadow-card);
  flex-direction:column;align-items:center;justify-content:center;gap:5px;
}
.t27 .hamburger span{display:block;width:20px;height:2.5px;border-radius:2px;background:var(--ink);transition:transform .3s ease,opacity .3s ease}
.t27 .hamburger.open span:nth-child(1){transform:translateY(7.5px) rotate(45deg)}
.t27 .hamburger.open span:nth-child(2){opacity:0}
.t27 .hamburger.open span:nth-child(3){transform:translateY(-7.5px) rotate(-45deg)}
.t27 .mobile-menu{
  position:fixed;inset:var(--nav-h) 0 auto 0;z-index:99;
  background:var(--white);border-radius:0 0 28px 28px;
  box-shadow:0 24px 48px rgba(43,40,54,.16);
  padding:12px 24px 28px;display:none;
  transform:translateY(-12px);opacity:0;visibility:hidden;pointer-events:none;
  transition:transform .3s ease,opacity .3s ease,visibility .3s;
}
.t27 .mobile-menu.show{transform:translateY(0);opacity:1;visibility:visible;pointer-events:auto}
.t27 .mobile-menu a{
  display:block;padding:15px 12px;font-weight:700;font-size:1.05rem;
  border-bottom:1px solid var(--line);color:var(--ink);
}
.t27 .mobile-menu a:last-of-type{border-bottom:none}
.t27 .mobile-menu .btn{width:100%;margin-top:14px}
/* ============================================================
   3. 히어로
   ============================================================ */
.t27 .hero{
  position:relative;overflow:hidden;
  padding:calc(var(--nav-h) + clamp(48px,8vw,96px)) 0 clamp(80px,10vw,130px);
  background:
    radial-gradient(circle at 12% 18%,rgba(255,197,49,.18),transparent 32%),
    radial-gradient(circle at 88% 24%,rgba(74,125,255,.14),transparent 34%),
    radial-gradient(circle at 78% 82%,rgba(255,107,92,.12),transparent 30%),
    var(--cream);
}
.t27 .hero-inner{position:relative;display:grid;grid-template-columns:1.05fr .95fr;gap:clamp(32px,5vw,64px);align-items:center}
.t27 .hero-copy .eyebrow{margin-bottom:22px}
.t27 .hero-title{font-size:clamp(2.2rem,5.4vw,3.9rem);line-height:1.25;color:var(--ink)}
.t27 .hero-title .stroke-red{color:var(--red-deep)}
.t27 .hero-title .stroke-blue{color:var(--blue-deep)}
.t27 .hero-sub{margin-top:22px;font-size:clamp(1.02rem,1.8vw,1.2rem);color:var(--ink-soft);max-width:34em}
.t27 .hero-actions{display:flex;flex-wrap:wrap;gap:14px;margin-top:34px}
.t27 .hero-note{margin-top:18px;font-size:.92rem;color:var(--ink-soft);display:flex;align-items:center;gap:8px}
.t27 .hero-note svg{width:18px;height:18px;flex:none}
.t27 .hero-stage{position:relative;min-height:420px}
.t27 .hero-blob{
  position:absolute;inset:6% 4% 8% 6%;
  background:linear-gradient(145deg,#FFEFD3,#FFE0DB 55%,#DFE9FF);
  border-radius:46% 54% 58% 42% / 52% 44% 56% 48%;
  box-shadow:inset 0 -18px 40px rgba(255,197,49,.25),var(--shadow-card);
}
.t27 .char{position:absolute;filter:drop-shadow(0 14px 22px rgba(43,40,54,.16))}
.t27 .char-circle-hero{width:clamp(120px,15vw,180px);top:6%;left:8%;animation:t27-floaty 5.2s ease-in-out infinite}
.t27 .char-tri-hero{width:clamp(110px,14vw,168px);top:38%;right:4%;animation:t27-floaty 6.4s ease-in-out .8s infinite}
.t27 .char-sq-hero{width:clamp(112px,14vw,170px);bottom:4%;left:22%;animation:t27-floaty 5.8s ease-in-out 1.6s infinite}
.t27 .char-star-hero{width:clamp(64px,8vw,92px);top:12%;right:20%;animation:t27-spin-float 9s ease-in-out infinite}
.t27 .hero-badge{
  position:absolute;bottom:14%;right:8%;
  background:var(--white);border-radius:20px;box-shadow:var(--shadow-pop);
  padding:14px 20px;display:flex;align-items:center;gap:12px;
  animation:t27-floaty 7s ease-in-out 2.2s infinite;
}
.t27 .hero-badge strong{font-family:var(--font-display);font-size:1.3rem;color:var(--blue-deep);line-height:1.1;display:block}
.t27 .hero-badge small{color:var(--ink-soft);font-weight:600;font-size:.82rem}
.t27 .hero-badge .dot{width:44px;height:44px;border-radius:14px;background:var(--blue-soft);display:grid;place-items:center;flex:none}
.t27 .hero-badge .dot svg{width:24px;height:24px}
@keyframes t27-floaty{
  0%,100%{transform:translateY(0) rotate(0deg)}
  50%{transform:translateY(-16px) rotate(2deg)}
}
@keyframes t27-spin-float{
  0%,100%{transform:translateY(0) rotate(-6deg)}
  50%{transform:translateY(-20px) rotate(10deg)}
}
.t27 .hero-wave{position:absolute;left:0;right:0;bottom:-1px;width:100%;height:60px;color:var(--white)}
/* ============================================================
   4. 스크롤 등장
   ============================================================ */
.t27 .reveal{opacity:0;transform:translateY(28px);transition:opacity .7s ease,transform .7s cubic-bezier(.22,1,.36,1)}
.t27 .reveal.in{opacity:1;transform:translateY(0)}
/* ============================================================
   5. 수치(사회적 증거)
   ============================================================ */
.t27 .stats{background:var(--white);padding:clamp(48px,7vw,80px) 0}
.t27 .stats-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:20px;text-align:center}
.t27 .stat-item{padding:28px 12px;border-radius:var(--radius-md);background:var(--cream);transition:transform .3s cubic-bezier(.34,1.56,.64,1)}
.t27 .stat-item:hover{transform:translateY(-6px) rotate(-.6deg)}
.t27 .stat-num{font-family:var(--font-display);font-size:clamp(2rem,4vw,2.9rem);line-height:1.1}
.t27 .stat-item:nth-child(1) .stat-num{color:var(--red-deep)}
.t27 .stat-item:nth-child(2) .stat-num{color:var(--blue-deep)}
.t27 .stat-item:nth-child(3) .stat-num{color:var(--yellow-deep)}
.t27 .stat-item:nth-child(4) .stat-num{color:var(--green-deep)}
.t27 .stat-label{margin-top:8px;font-weight:700;color:var(--ink-soft);font-size:.95rem}
/* ============================================================
   6. 교육 철학 카드
   ============================================================ */
.t27 .values{background:var(--white)}
.t27 .values-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:24px}
.t27 .value-card{
  position:relative;background:var(--cream);border-radius:var(--radius-lg);
  padding:40px 30px 36px;overflow:hidden;
  transition:transform .3s cubic-bezier(.34,1.56,.64,1),box-shadow .3s ease;
}
.t27 .value-card:hover{transform:translateY(-8px) rotate(-.8deg);box-shadow:var(--shadow-pop)}
.t27 .value-card .char{position:static;width:84px;margin-bottom:22px;animation:none;filter:drop-shadow(0 8px 14px rgba(43,40,54,.12))}
.t27 .value-card h3{font-size:1.35rem;margin-bottom:12px}
.t27 .value-card p{color:var(--ink-soft);font-size:.98rem}
.t27 .value-card::after{
  content:"";position:absolute;right:-30px;bottom:-30px;width:120px;height:120px;
  border-radius:38% 62% 55% 45% / 55% 40% 60% 45%;opacity:.5;
}
.t27 .value-card:nth-child(1)::after{background:var(--red-soft)}
.t27 .value-card:nth-child(2)::after{background:var(--yellow-soft)}
.t27 .value-card:nth-child(3)::after{background:var(--blue-soft)}
/* ============================================================
   7. 연령별 프로그램
   ============================================================ */
.t27 .programs{background:var(--cream-deep)}
.t27 .program-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:22px}
.t27 .program-card{
  background:var(--white);border-radius:var(--radius-lg);padding:34px 26px 30px;
  border-top:10px solid;display:flex;flex-direction:column;
  transition:transform .3s cubic-bezier(.34,1.56,.64,1),box-shadow .3s ease;
}
.t27 .program-card:hover{transform:translateY(-10px);box-shadow:var(--shadow-pop)}
.t27 .program-card.red{border-color:var(--red)}
.t27 .program-card.yellow{border-color:var(--yellow)}
.t27 .program-card.blue{border-color:var(--blue)}
.t27 .program-card.green{border-color:var(--green)}
.t27 .program-age{
  display:inline-block;align-self:flex-start;font-weight:800;font-size:.85rem;
  padding:6px 14px;border-radius:999px;margin-bottom:16px;
}
.t27 .program-card.red .program-age{background:var(--red-soft);color:var(--red-deep)}
.t27 .program-card.yellow .program-age{background:var(--yellow-soft);color:var(--yellow-deep)}
.t27 .program-card.blue .program-age{background:var(--blue-soft);color:var(--blue-deep)}
.t27 .program-card.green .program-age{background:var(--green-soft);color:var(--green-deep)}
.t27 .program-card h3{font-size:1.3rem;margin-bottom:6px}
.t27 .program-card .program-tag{font-size:.9rem;font-weight:700;color:var(--ink-soft);margin-bottom:16px}
.t27 .program-card ul{display:grid;gap:9px;margin-bottom:22px}
.t27 .program-card li{position:relative;padding-left:22px;font-size:.93rem;color:var(--ink-soft)}
.t27 .program-card li::before{
  content:"";position:absolute;left:0;top:.5em;width:10px;height:10px;border-radius:3px;transform:rotate(12deg);
}
.t27 .program-card.red li::before{background:var(--red)}
.t27 .program-card.yellow li::before{background:var(--yellow)}
.t27 .program-card.blue li::before{background:var(--blue)}
.t27 .program-card.green li::before{background:var(--green)}
.t27 .program-meta{
  margin-top:auto;padding-top:18px;border-top:1.5px dashed var(--line);
  font-size:.88rem;font-weight:700;color:var(--ink-soft);display:grid;gap:4px;
}
/* ============================================================
   8. 커리큘럼 3단계
   ============================================================ */
.t27 .method{background:var(--white)}
.t27 .method-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:24px;counter-reset:t27step}
.t27 .method-card{
  position:relative;border-radius:var(--radius-lg);padding:44px 30px 36px;
  background:var(--cream);counter-increment:t27step;
  transition:transform .3s cubic-bezier(.34,1.56,.64,1);
}
.t27 .method-card:hover{transform:translateY(-8px) rotate(.6deg)}
.t27 .method-card::before{
  content:"0" counter(t27step);position:absolute;top:-18px;left:26px;
  font-family:var(--font-display);font-size:1.15rem;color:#fff;
  width:56px;height:56px;border-radius:20px;display:grid;place-items:center;
  box-shadow:var(--shadow-card);
}
.t27 .method-card:nth-child(1)::before{background:var(--red);transform:rotate(-6deg)}
.t27 .method-card:nth-child(2)::before{background:var(--yellow);color:var(--ink);transform:rotate(4deg)}
.t27 .method-card:nth-child(3)::before{background:var(--blue);transform:rotate(-4deg)}
.t27 .method-card h3{font-size:1.3rem;margin:8px 0 12px}
.t27 .method-card p{color:var(--ink-soft);font-size:.97rem}
.t27 .method-quote{
  margin-top:clamp(40px,6vw,60px);text-align:center;
  font-family:var(--font-display);font-size:clamp(1.15rem,2.4vw,1.5rem);color:var(--ink);
}
.t27 .method-quote em{font-style:normal;color:var(--red-deep)}
/* ============================================================
   9. 선생님 소개
   ============================================================ */
.t27 .teachers{background:var(--cream)}
.t27 .teacher-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:24px}
.t27 .teacher-card{
  background:var(--white);border-radius:var(--radius-lg);padding:36px 28px;
  text-align:center;transition:transform .3s cubic-bezier(.34,1.56,.64,1),box-shadow .3s ease;
}
.t27 .teacher-card:hover{transform:translateY(-8px);box-shadow:var(--shadow-pop)}
.t27 .teacher-avatar{width:120px;height:120px;margin:0 auto 20px;border-radius:40px;display:grid;place-items:center}
.t27 .teacher-avatar svg{width:88px;height:88px;position:static;animation:none;filter:none}
.t27 .teacher-card:nth-child(1) .teacher-avatar{background:var(--red-soft)}
.t27 .teacher-card:nth-child(2) .teacher-avatar{background:var(--yellow-soft)}
.t27 .teacher-card:nth-child(3) .teacher-avatar{background:var(--blue-soft)}
.t27 .teacher-card h3{font-size:1.25rem}
.t27 .teacher-role{font-weight:800;font-size:.88rem;margin:6px 0 14px}
.t27 .teacher-card:nth-child(1) .teacher-role{color:var(--red-deep)}
.t27 .teacher-card:nth-child(2) .teacher-role{color:var(--yellow-deep)}
.t27 .teacher-card:nth-child(3) .teacher-role{color:var(--blue-deep)}
.t27 .teacher-card p{color:var(--ink-soft);font-size:.94rem}
/* ============================================================
   10. 학부모 후기
   ============================================================ */
.t27 .reviews{background:var(--white)}
.t27 .review-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:24px}
.t27 .review-card{
  position:relative;background:var(--cream);border-radius:var(--radius-lg);
  padding:36px 30px 30px;display:flex;flex-direction:column;gap:18px;
  transition:transform .3s cubic-bezier(.34,1.56,.64,1),box-shadow .3s ease;
}
.t27 .review-card:hover{transform:translateY(-8px) rotate(-.5deg);box-shadow:var(--shadow-pop)}
.t27 .review-stars{display:flex;gap:3px}
.t27 .review-stars svg{width:20px;height:20px}
.t27 .review-card blockquote{font-size:.97rem;color:var(--ink);line-height:1.75}
.t27 .review-who{display:flex;align-items:center;gap:12px;margin-top:auto}
.t27 .review-who .face{width:48px;height:48px;border-radius:16px;display:grid;place-items:center;flex:none}
.t27 .review-who .face svg{width:34px;height:34px;position:static;animation:none;filter:none}
.t27 .review-card:nth-child(1) .face{background:var(--red-soft)}
.t27 .review-card:nth-child(2) .face{background:var(--blue-soft)}
.t27 .review-card:nth-child(3) .face{background:var(--yellow-soft)}
.t27 .review-who strong{display:block;font-size:.95rem}
.t27 .review-who span span{font-size:.83rem;color:var(--ink-soft);font-weight:600}
/* ============================================================
   11. 등록 절차 타임라인
   ============================================================ */
.t27 .timeline-section{background:var(--cream-deep)}
.t27 .timeline{position:relative;max-width:760px;margin:0 auto;padding-left:34px}
.t27 .timeline::before{
  content:"";position:absolute;left:11px;top:8px;bottom:8px;width:4px;border-radius:4px;
  background:linear-gradient(to bottom,var(--red),var(--yellow),var(--blue),var(--green));
}
.t27 .timeline li{position:relative;padding:0 0 36px 26px}
.t27 .timeline li:last-child{padding-bottom:0}
.t27 .timeline li::before{
  content:"";position:absolute;left:-34px;top:4px;width:26px;height:26px;
  border-radius:50%;background:var(--white);border:6px solid;
}
.t27 .timeline li:nth-child(1)::before{border-color:var(--red)}
.t27 .timeline li:nth-child(2)::before{border-color:var(--yellow)}
.t27 .timeline li:nth-child(3)::before{border-color:var(--blue)}
.t27 .timeline li:nth-child(4)::before{border-color:var(--green)}
.t27 .timeline h3{font-size:1.2rem;margin-bottom:6px}
.t27 .timeline .step-label{font-weight:800;font-size:.82rem;letter-spacing:.06em;text-transform:uppercase;color:var(--ink-soft)}
.t27 .timeline p{color:var(--ink-soft);font-size:.96rem;margin-top:4px}
.t27 .month-board{
  margin-top:clamp(48px,7vw,72px);background:var(--white);border-radius:var(--radius-lg);
  padding:clamp(28px,4vw,44px);box-shadow:var(--shadow-card);
}
.t27 .month-board h3{font-size:1.3rem;margin-bottom:20px;display:flex;align-items:center;gap:10px}
.t27 .month-board h3 svg{width:28px;height:28px}
.t27 .month-list{display:grid;grid-template-columns:repeat(2,1fr);gap:14px}
.t27 .month-item{
  display:flex;gap:14px;align-items:flex-start;background:var(--cream);
  border-radius:var(--radius-sm);padding:16px 18px;
}
.t27 .month-item .date{
  flex:none;font-family:var(--font-display);font-size:.95rem;color:#fff;
  background:var(--blue);border-radius:12px;padding:6px 12px;line-height:1.3;text-align:center;min-width:64px;
}
.t27 .month-item:nth-child(2) .date{background:var(--red)}
.t27 .month-item:nth-child(3) .date{background:var(--green)}
.t27 .month-item:nth-child(4) .date{background:var(--yellow);color:var(--ink)}
.t27 .month-item strong{display:block;font-size:.97rem}
.t27 .month-item span.desc{font-size:.86rem;color:var(--ink-soft)}
/* ============================================================
   12. 수강료
   ============================================================ */
.t27 .pricing{background:var(--white)}
.t27 .price-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:24px;align-items:stretch}
.t27 .price-card{
  background:var(--cream);border-radius:var(--radius-lg);padding:38px 30px;
  display:flex;flex-direction:column;position:relative;
  transition:transform .3s cubic-bezier(.34,1.56,.64,1),box-shadow .3s ease;
}
.t27 .price-card:hover{transform:translateY(-8px);box-shadow:var(--shadow-pop)}
.t27 .price-card.featured{
  background:linear-gradient(160deg,#2B2836,#413B52);color:#fff;
  box-shadow:var(--shadow-pop);
}
.t27 .price-card.featured .price-desc,.t27 .price-card.featured li{color:#CFC9DE}
.t27 .price-badge{
  position:absolute;top:-14px;right:24px;background:var(--yellow);color:var(--ink);
  font-weight:800;font-size:.8rem;padding:6px 14px;border-radius:999px;transform:rotate(3deg);
  box-shadow:var(--shadow-card);
}
.t27 .price-name{font-family:var(--font-display);font-size:1.25rem}
.t27 .price-desc{margin-top:6px;font-size:.9rem;color:var(--ink-soft)}
.t27 .price-amount{margin:22px 0 4px;font-family:var(--font-display);font-size:clamp(1.9rem,3vw,2.4rem);line-height:1.1}
.t27 .price-amount small{font-size:.55em}
.t27 .price-unit{font-size:.85rem;color:var(--ink-soft);font-weight:600}
.t27 .price-card.featured .price-unit{color:#B9B2CC}
.t27 .price-card ul{margin:22px 0 26px;display:grid;gap:10px}
.t27 .price-card li{position:relative;padding-left:26px;font-size:.93rem;color:var(--ink-soft)}
.t27 .price-card li::before{content:"✓";position:absolute;left:0;font-weight:900;color:var(--green)}
.t27 .price-card.featured li::before{color:var(--yellow)}
.t27 .price-card .btn{margin-top:auto;width:100%}
.t27 .pricing-note{margin-top:22px;text-align:center;font-size:.88rem;color:var(--ink-soft)}
/* ============================================================
   13. 체험수업 CTA 배너
   ============================================================ */
.t27 .cta-banner{
  position:relative;overflow:hidden;border-radius:var(--radius-lg);
  background:linear-gradient(135deg,var(--red) 0%,#FF8A5C 52%,var(--yellow) 120%);
  color:#fff;padding:clamp(44px,6vw,72px) clamp(28px,5vw,72px);
  display:grid;grid-template-columns:1.2fr .8fr;gap:32px;align-items:center;
}
.t27 .cta-banner h2{font-size:clamp(1.6rem,3.4vw,2.4rem);line-height:1.3}
.t27 .cta-banner p{margin-top:14px;font-size:1.02rem;color:rgba(255,255,255,.92);max-width:30em}
.t27 .cta-banner .btn{background:#fff;color:var(--red-deep);margin-top:26px;box-shadow:0 10px 24px rgba(0,0,0,.18)}
.t27 .cta-banner .btn:hover{background:var(--cream);transform:translateY(-4px) rotate(-1deg)}
.t27 .cta-chars{position:relative;min-height:180px}
.t27 .cta-chars .char{filter:drop-shadow(0 10px 18px rgba(0,0,0,.18))}
.t27 .cta-chars .c1{width:110px;top:0;left:14%;animation:t27-floaty 5s ease-in-out infinite}
.t27 .cta-chars .c2{width:96px;bottom:0;right:8%;animation:t27-floaty 6s ease-in-out 1s infinite}
.t27 .cta-banner::before,.t27 .cta-banner::after{
  content:"";position:absolute;border-radius:50%;background:rgba(255,255,255,.14);
}
.t27 .cta-banner::before{width:220px;height:220px;top:-90px;right:-60px}
.t27 .cta-banner::after{width:150px;height:150px;bottom:-70px;left:-40px}
/* ============================================================
   14. FAQ
   ============================================================ */
.t27 .faq{background:var(--cream)}
.t27 .faq-list{max-width:780px;margin:0 auto;display:grid;gap:14px}
.t27 .faq-item{background:var(--white);border-radius:var(--radius-md);overflow:hidden;box-shadow:var(--shadow-card)}
.t27 .faq-q{
  width:100%;display:flex;align-items:center;justify-content:space-between;gap:16px;
  padding:22px 26px;text-align:left;font-weight:800;font-size:1.02rem;color:var(--ink);
}
.t27 .faq-icon{
  flex:none;width:34px;height:34px;border-radius:12px;background:var(--cream-deep);
  display:grid;place-items:center;transition:transform .3s ease,background .3s ease;
}
.t27 .faq-icon svg{width:16px;height:16px;transition:transform .3s ease}
.t27 .faq-item.open .faq-icon{background:var(--red-soft);transform:rotate(3deg)}
.t27 .faq-item.open .faq-icon svg{transform:rotate(45deg)}
.t27 .faq-a{display:grid;grid-template-rows:0fr;transition:grid-template-rows .4s cubic-bezier(.22,1,.36,1)}
.t27 .faq-item.open .faq-a{grid-template-rows:1fr}
.t27 .faq-a-wrap{overflow:hidden;min-height:0}
.t27 .faq-a-inner{
  margin:0 26px 0;padding:18px 0 24px;color:var(--ink-soft);font-size:.96rem;
  border-top:1.5px dashed var(--line);
}
/* ============================================================
   15. 푸터
   ============================================================ */
.t27 .footer{background:#2B2836;color:#CFC9DE;padding:clamp(56px,7vw,80px) 0 36px}
.t27 .footer a:hover{color:#fff}
.t27 .footer-grid{display:grid;grid-template-columns:1.3fr 1fr 1fr 1.2fr;gap:36px;padding-bottom:44px;border-bottom:1px solid rgba(255,255,255,.12)}
.t27 .footer .brand{color:#fff;margin-bottom:16px}
.t27 .footer-about{font-size:.92rem;line-height:1.8;max-width:26em}
.t27 .footer h4{font-family:var(--font-display);font-weight:400;font-size:1.05rem;color:#fff;margin-bottom:16px}
.t27 .footer ul{display:grid;gap:10px;font-size:.92rem}
.t27 .footer-fees li{display:flex;justify-content:space-between;gap:12px;border-bottom:1px dashed rgba(255,255,255,.14);padding-bottom:8px}
.t27 .footer-fees span{color:#fff;font-weight:700}
.t27 .footer-bottom{
  padding-top:28px;display:flex;flex-wrap:wrap;gap:14px;align-items:center;justify-content:space-between;
  font-size:.82rem;color:#9A93AE;
}
.t27 .footer-bottom .policies{display:flex;gap:18px}
/* ============================================================
   16. 반응형
   ============================================================ */
@media (max-width:1024px){
  .t27 .hero-inner{grid-template-columns:1fr;text-align:center}
  .t27 .hero-copy{display:flex;flex-direction:column;align-items:center}
  .t27 .hero-stage{min-height:360px;max-width:560px;margin:0 auto;width:100%}
  .t27 .program-grid{grid-template-columns:repeat(2,1fr)}
  .t27 .stats-grid{grid-template-columns:repeat(2,1fr)}
  .t27 .values-grid,.t27 .method-grid,.t27 .teacher-grid,.t27 .review-grid,.t27 .price-grid{grid-template-columns:repeat(2,1fr)}
  .t27 .footer-grid{grid-template-columns:1fr 1fr}
  .t27 .cta-banner{grid-template-columns:1fr}
  .t27 .cta-chars{min-height:150px}
}
@media (max-width:720px){
  .t27 .nav-links{display:none}
  .t27 .hamburger{display:flex}
  .t27 .mobile-menu{display:block}
  .t27 .values-grid,.t27 .method-grid,.t27 .teacher-grid,.t27 .review-grid,.t27 .price-grid,.t27 .program-grid,.t27 .month-list{grid-template-columns:1fr}
  .t27 .method-grid{gap:38px}
  .t27 .hero-actions{justify-content:center}
  .t27 .hero-stage{min-height:320px}
  .t27 .footer-grid{grid-template-columns:1fr}
  .t27 .footer-bottom{flex-direction:column;align-items:flex-start}
  .t27 .price-card.featured{order:-1}
}
@media (max-width:420px){
  .t27 .container{width:calc(100% - 32px)}
  .t27 .btn{width:100%;padding:15px 20px}
  .t27 .hero-actions{flex-direction:column;width:100%}
  .t27 .hero-badge{right:2%;padding:11px 16px}
  .t27 .stats-grid{grid-template-columns:1fr 1fr;gap:12px}
}
/* ============================================================
   17. 모션 최소화
   ============================================================ */
@media (prefers-reduced-motion:reduce){
  .t27 *,.t27 *::before,.t27 *::after{animation-duration:.01ms!important;animation-iteration-count:1!important;transition-duration:.01ms!important}
  .t27 .reveal{opacity:1;transform:none}
}
      `}</style>

      <CharDefs />

      {/* ============================================================
          내비게이션
          ============================================================ */}
      <header>
        <nav className={`nav${scrolled || menuOpen ? ' scrolled' : ''}`} aria-label="주 메뉴">
          <div className="nav-inner">
            <a href="#t27-hero" className="brand" aria-label="생각모양 아뜰리에 홈으로">
              <BrandLogo />
              생각모양 아뜰리에
            </a>
            <div className="nav-links">
              {NAV_LINKS.map(([href, label]) => (
                <a key={href} href={href}>
                  {label}
                </a>
              ))}
              <a href="#t27-cta" className="btn btn-red nav-cta">
                무료 체험 신청
              </a>
            </div>
            <button
              type="button"
              ref={burgerRef}
              className={`hamburger${menuOpen ? ' open' : ''}`}
              aria-label={menuOpen ? '메뉴 닫기' : '메뉴 열기'}
              aria-expanded={menuOpen}
              aria-controls="t27-mobile-menu"
              onClick={() => setMenuOpen((v) => !v)}
            >
              <span />
              <span />
              <span />
            </button>
          </div>
        </nav>
        <div id="t27-mobile-menu" ref={menuRef} className={`mobile-menu${menuOpen ? ' show' : ''}`}>
          {NAV_LINKS.map(([href, label]) => (
            <a key={href} href={href}>
              {label}
            </a>
          ))}
          <a href="#t27-cta" className="btn btn-red">
            무료 체험 수업 신청하기
          </a>
        </div>
      </header>

      <main>
        {/* ============================================================
            히어로
            ============================================================ */}
        <section className="hero" id="t27-hero">
          <div className="container hero-inner">
            <div className="hero-copy">
              <span className="eyebrow eyebrow-red">5세부터 13세까지, 창의력이 자라는 시간</span>
              <h1 className="hero-title">
                아이의 생각은
                <br />
                <span className="stroke-red">동그라미</span>일 수도,
                <br />
                <span className="stroke-blue">세모</span>일 수도 있으니까
              </h1>
              <p className="hero-sub">
                정답을 외우는 교육이 아니라, 자기만의 모양으로 생각하는 힘을 길러요. 생각모양 아뜰리에는
                미술·과학·이야기·놀이를 하나로 엮은 통합 창의 교육으로 아이의 &lsquo;왜?&rsquo;를 &lsquo;오!&rsquo;로
                바꿉니다.
              </p>
              <div className="hero-actions">
                <a href="#t27-cta" className="btn btn-red">
                  무료 체험 수업 신청
                </a>
                <a href="#t27-programs" className="btn btn-ghost">
                  연령별 프로그램 보기
                </a>
              </div>
              <p className="hero-note">
                <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <circle cx="12" cy="12" r="10" fill="#2FA97C" />
                  <path d="M8 12.5 11 15.5 16.5 9.5" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                첫 수업 무료 · 학부모 참관 가능 · 정원 8명 소수 정예
              </p>
            </div>
            <div className="hero-stage" aria-hidden="true">
              <div className="hero-blob" />
              <Char id="char-circle" className="char char-circle-hero" />
              <Char id="char-triangle" className="char char-tri-hero" />
              <Char id="char-square" className="char char-sq-hero" />
              <Char id="char-star" className="char char-star-hero" />
              <div className="hero-badge">
                <span className="dot">
                  <svg viewBox="0 0 24 24" fill="none">
                    <path d="M12 3 14.5 8.5 20.5 9.2 16 13.2 17.2 19.2 12 16.2 6.8 19.2 8 13.2 3.5 9.2 9.5 8.5Z" fill="#4A7DFF" />
                  </svg>
                </span>
                <span>
                  <strong>98.7%</strong>
                  <small>학부모 재등록 만족도</small>
                </span>
              </div>
            </div>
          </div>
          <svg className="hero-wave" viewBox="0 0 1440 60" preserveAspectRatio="none" aria-hidden="true">
            <path d="M0 30 Q180 60 360 32 T720 30 T1080 34 T1440 28 L1440 60 L0 60Z" fill="currentColor" />
          </svg>
        </section>

        {/* ============================================================
            수치 · 사회적 증거
            ============================================================ */}
        <section className="stats" aria-label="주요 수치">
          <div className="container">
            <div className="stats-grid">
              {STATS.map((stat) => (
                <div className="stat-item reveal" key={stat.label}>
                  <div className="stat-num">
                    <span className="count" data-target={stat.target} data-decimal={stat.decimal}>
                      0
                    </span>
                    {stat.suffix}
                  </div>
                  <div className="stat-label">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ============================================================
            교육 철학
            ============================================================ */}
        <section className="section values" id="t27-values">
          <div className="container">
            <div className="section-head reveal">
              <span className="eyebrow eyebrow-red">우리의 교육 철학</span>
              <h2 className="section-title">
                모든 아이는 <span className="accent-red">다른 모양</span>으로 반짝입니다
              </h2>
              <p className="section-desc">
                동그란 아이, 세모난 아이, 네모난 아이. 생각모양 아뜰리에는 아이를 하나의 틀에 맞추지 않고,
                저마다의 모양이 가장 빛나는 방법을 찾아줍니다.
              </p>
            </div>
            <div className="values-grid">
              {VALUES.map((v) => (
                <article className="value-card reveal" key={v.title}>
                  <Char id={v.char} className="char" />
                  <h3>{v.title}</h3>
                  <p>{v.body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ============================================================
            연령별 프로그램
            ============================================================ */}
        <section className="section programs" id="t27-programs">
          <div className="container">
            <div className="section-head reveal">
              <span className="eyebrow eyebrow-blue">연령별 프로그램</span>
              <h2 className="section-title">
                지금 우리 아이에게 <span className="accent-blue">딱 맞는 반</span>을 찾아보세요
              </h2>
              <p className="section-desc">
                발달 단계에 맞춘 4개의 정규 과정. 모든 반은 정원 8명, 담임 선생님과 보조 선생님 2인이 함께합니다.
              </p>
            </div>
            <div className="program-grid">
              {PROGRAMS.map((p) => (
                <article className={`program-card ${p.tone} reveal`} key={p.title}>
                  <span className="program-age">{p.age}</span>
                  <h3>{p.title}</h3>
                  <p className="program-tag">{p.tag}</p>
                  <ul>
                    {p.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                  <div className="program-meta">
                    {p.meta.map((m) => (
                      <span key={m}>{m}</span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ============================================================
            수업 방식 3단계
            ============================================================ */}
        <section className="section method" id="t27-method">
          <div className="container">
            <div className="section-head reveal">
              <span className="eyebrow eyebrow-yellow">수업은 이렇게 흘러가요</span>
              <h2 className="section-title">
                궁금해하고, 만들어보고, <span className="accent-yellow">이야기합니다</span>
              </h2>
            </div>
            <div className="method-grid">
              {METHODS.map((m) => (
                <article className="method-card reveal" key={m.title}>
                  <h3>{m.title}</h3>
                  <p>{m.body}</p>
                </article>
              ))}
            </div>
            <p className="method-quote reveal">
              &ldquo;아이들은 배우는 게 아니라, <em>발견하고 있었습니다.</em>&rdquo;
            </p>
          </div>
        </section>

        {/* ============================================================
            선생님 소개
            ============================================================ */}
        <section className="section teachers" id="t27-teachers">
          <div className="container">
            <div className="section-head reveal">
              <span className="eyebrow eyebrow-green">함께하는 선생님</span>
              <h2 className="section-title">아이보다 더 신나는 어른들이 기다립니다</h2>
              <p className="section-desc">
                전 강사진이 아동학·미술교육·과학교육 전공자이며, 매년 120시간의 자체 교수법 연수를 이수합니다.
              </p>
            </div>
            <div className="teacher-grid">
              {TEACHERS.map((t) => (
                <article className="teacher-card reveal" key={t.name}>
                  <div className="teacher-avatar" aria-hidden="true">
                    <svg viewBox="0 0 120 120">
                      <use href={`#${t.char}`} />
                    </svg>
                  </div>
                  <h3>{t.name}</h3>
                  <p className="teacher-role">{t.role}</p>
                  <p>{t.body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ============================================================
            학부모 후기
            ============================================================ */}
        <section className="section reviews" id="t27-reviews">
          <div className="container">
            <div className="section-head reveal">
              <span className="eyebrow eyebrow-red">학부모님의 진짜 이야기</span>
              <h2 className="section-title">
                아이가 먼저 <span className="accent-red">&ldquo;학원 가는 날이야?&rdquo;</span>라고 묻습니다
              </h2>
            </div>
            <div className="review-grid">
              {REVIEWS.map((r) => (
                <article className="review-card reveal" key={r.who}>
                  <Stars />
                  <blockquote>{r.quote}</blockquote>
                  <div className="review-who">
                    <span className="face" aria-hidden="true">
                      <svg viewBox="0 0 120 120">
                        <use href={`#${r.char}`} />
                      </svg>
                    </span>
                    <span>
                      <strong>{r.who}</strong>
                      <span>{r.detail}</span>
                    </span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ============================================================
            등록 절차 & 월간 일정
            ============================================================ */}
        <section className="section timeline-section" id="t27-schedule">
          <div className="container">
            <div className="section-head reveal">
              <span className="eyebrow eyebrow-blue">등록 절차</span>
              <h2 className="section-title">
                체험부터 등록까지, <span className="accent-blue">네 걸음</span>이면 충분해요
              </h2>
            </div>
            <ol className="timeline">
              {STEPS.map((s) => (
                <li className="reveal" key={s.label}>
                  <span className="step-label">{s.label}</span>
                  <h3>{s.title}</h3>
                  <p>{s.body}</p>
                </li>
              ))}
            </ol>
            <div className="month-board reveal">
              <h3>
                <svg viewBox="0 0 28 28" aria-hidden="true">
                  <rect x="3" y="5" width="22" height="20" rx="6" fill="#4A7DFF" />
                  <rect x="3" y="5" width="22" height="7" rx="3.5" fill="#2A55C9" />
                  <circle cx="9" cy="18" r="2" fill="#fff" />
                  <circle cx="14" cy="18" r="2" fill="#FFC531" />
                  <circle cx="19" cy="18" r="2" fill="#fff" />
                </svg>
                이번 달 아뜰리에 캘린더
              </h3>
              <div className="month-list">
                {MONTH_ITEMS.map((m) => (
                  <div className="month-item" key={m.title}>
                    <span className="date">
                      {m.date[0]}
                      <br />
                      {m.date[1]}
                    </span>
                    <div>
                      <strong>{m.title}</strong>
                      <span className="desc">{m.desc}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ============================================================
            수강료
            ============================================================ */}
        <section className="section pricing" id="t27-pricing">
          <div className="container">
            <div className="section-head reveal">
              <span className="eyebrow eyebrow-yellow">수강 안내</span>
              <h2 className="section-title">
                투명하게 공개하는 <span className="accent-yellow">수강료</span>
              </h2>
              <p className="section-desc">
                모든 금액은 교재·재료비 포함이며, 숨은 추가 비용이 없습니다. 형제·자매 동시 등록 시 각 10%
                할인됩니다.
              </p>
            </div>
            <div className="price-grid">
              {PRICES.map((price) => (
                <article className={`price-card${price.featured ? ' featured' : ''} reveal`} key={price.name}>
                  {price.badge && <span className="price-badge">{price.badge}</span>}
                  <h3 className="price-name">{price.name}</h3>
                  <p className="price-desc">{price.desc}</p>
                  <p className="price-amount">
                    {price.amount}
                    <small>원</small>
                  </p>
                  <p className="price-unit">{price.unit}</p>
                  <ul>
                    {price.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                  <a href="#t27-cta" className={`btn ${price.featured ? 'btn-red' : 'btn-ghost'}`}>
                    체험 신청
                  </a>
                </article>
              ))}
            </div>
            <p className="pricing-note">
              * 교습비는 관할 교육지원청에 게시된 금액과 동일하며, 중도 환불은 학원의 설립·운영 및 과외교습에 관한
              법률을 따릅니다.
            </p>
          </div>
        </section>

        {/* ============================================================
            체험수업 CTA
            ============================================================ */}
        <section className="section" id="t27-cta">
          <div className="container">
            <div className="cta-banner reveal">
              <div>
                <h2>
                  백 마디 설명보다,
                  <br />한 번의 체험이 정확합니다
                </h2>
                <p>
                  이번 주 토요일 오전 10시, 무료 체험 수업에 아이와 함께 오세요. 수업 후 담임 선생님의 관찰 기록과
                  1:1 상담까지 모두 무료입니다.
                </p>
                <a href="tel:02-1234-5678" className="btn">
                  02-1234-5678 전화 예약
                </a>
              </div>
              <div className="cta-chars" aria-hidden="true">
                <Char id="char-star" className="char c1" />
                <Char id="char-circle" className="char c2" />
              </div>
            </div>
          </div>
        </section>

        {/* ============================================================
            FAQ
            ============================================================ */}
        <section className="section faq" id="t27-faq">
          <div className="container">
            <div className="section-head reveal">
              <span className="eyebrow eyebrow-green">자주 묻는 질문</span>
              <h2 className="section-title">궁금한 점, 먼저 답해드릴게요</h2>
            </div>
            <div className="faq-list">
              {FAQS.map((faq, i) => (
                <div className={`faq-item${openFaq === i ? ' open' : ''} reveal`} key={faq.q}>
                  <button
                    type="button"
                    className="faq-q"
                    aria-expanded={openFaq === i}
                    onClick={() => setOpenFaq(openFaq === i ? -1 : i)}
                  >
                    {faq.q}
                    <PlusIcon />
                  </button>
                  <div className="faq-a">
                    <div className="faq-a-wrap">
                      <p className="faq-a-inner">{faq.a}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* ============================================================
          푸터
          ============================================================ */}
      <footer className="footer">
        <div className="container">
          <div className="footer-grid">
            <div>
              <a href="#t27-hero" className="brand">
                <BrandLogo />
                생각모양 아뜰리에
              </a>
              <p className="footer-about">
                서울 마포구 양화로 123, 모양빌딩 3층
                <br />
                대표 김보라 · 사업자등록번호 123-45-67890
                <br />
                학원설립운영등록번호 제2017-31호
                <br />
                전화 02-1234-5678 · 평일 13:00~19:30 / 토 09:30~13:00
              </p>
            </div>
            <div>
              <h4>바로가기</h4>
              <ul>
                <li>
                  <a href="#t27-values">교육철학</a>
                </li>
                <li>
                  <a href="#t27-programs">연령별 프로그램</a>
                </li>
                <li>
                  <a href="#t27-teachers">선생님 소개</a>
                </li>
                <li>
                  <a href="#t27-schedule">등록 절차</a>
                </li>
                <li>
                  <a href="#t27-faq">자주 묻는 질문</a>
                </li>
              </ul>
            </div>
            <div>
              <h4>상담 안내</h4>
              <ul>
                <li>전화 상담 02-1234-5678</li>
                <li>카카오채널 @생각모양</li>
                <li>방문 상담 예약제 운영</li>
                <li>토요 체험 수업 매주 10:00</li>
              </ul>
            </div>
            <div>
              <h4>교습비 게시 (월 기준)</h4>
              <ul className="footer-fees">
                <li>
                  감각놀이 과정 (주2회) <span>160,000원</span>
                </li>
                <li>
                  상상공작 과정 (주2회) <span>190,000원</span>
                </li>
                <li>
                  창의융합 과정 (주2회) <span>190,000원</span>
                </li>
                <li>
                  기획스튜디오 (주1회) <span>170,000원</span>
                </li>
              </ul>
            </div>
          </div>
          <div className="footer-bottom">
            <p>© 2026 생각모양 아뜰리에. All rights reserved. 본 페이지는 데모용 템플릿이며 기재된 정보는 예시입니다.</p>
            <div className="policies">
              <a href="#t27-hero">개인정보처리방침</a>
              <a href="#t27-hero">이용약관</a>
              <a href="#t27-hero">환불규정</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
