// T08TechGadget — 프리미엄 무선 이어폰 랜딩페이지 템플릿 (애플 키노트 스타일 다크 프레젠테이션)
// 메인 컬러: #000 블랙 + 민트 포인트 #34E6C6
import { useEffect, useRef, useState } from 'react';

export const meta = {
  id: '08',
  name: '테크 가젯 — 온음 에어로',
  brand: '온음 (ONEUM)',
  category: '커머스·제품',
  color: 'linear-gradient(135deg, #000000 0%, #0b1f1b 55%, #34e6c6 135%)',
  concept: '순수 블랙 위 초대형 타이포와 민트 글로우 — 애플 키노트 스타일 무선 이어폰 프레젠테이션',
};

/* ------------------------------------------------------------
   데이터
   ------------------------------------------------------------ */
const NAV_LINKS = [
  { href: '#t08-sound', label: '사운드' },
  { href: '#t08-anc', label: '노이즈 캔슬링' },
  { href: '#t08-battery', label: '배터리' },
  { href: '#t08-specs', label: '스펙' },
  { href: '#t08-reviews', label: '후기' },
  { href: '#t08-faq', label: 'FAQ' },
];

const STRIP_ITEMS = [
  '-48dB Active Noise Cancelling',
  '11.6mm Dual Driver',
  '36H Total Playback',
  'Bluetooth 5.4 LE Audio',
  'Spatial Audio + Head Tracking',
  'IPX5 Water Resistant',
];

const SPECS = [
  {
    name: '다이내믹 드라이버',
    desc: '듀얼 챔버 구조, PEEK+PU 복합 진동판으로 저역 왜곡 최소화',
    count: 11.6,
    decimals: 1,
    prefix: '',
    unit: 'mm',
  },
  {
    name: '액티브 노이즈 캔슬링',
    desc: '6마이크 어댑티브 ANC, 초당 40,000회 주변 소음 분석',
    count: 48,
    decimals: 0,
    prefix: '-',
    unit: 'dB',
  },
  {
    name: '총 재생 시간',
    desc: '이어버드 단독 9시간 + 충전 케이스 27시간 (ANC 끔 기준)',
    count: 36,
    decimals: 0,
    prefix: '',
    unit: '시간',
  },
  {
    name: '블루투스',
    desc: 'LE Audio · LC3 코덱 · 멀티포인트 2대 동시 연결',
    count: 5.4,
    decimals: 1,
    prefix: '',
    unit: 'ver',
  },
  {
    name: '이어버드 무게',
    desc: '한쪽 기준. 인체공학 시뮬레이션 1,200회를 거친 무중력 피팅',
    count: 4.1,
    decimals: 1,
    prefix: '',
    unit: 'g',
  },
  {
    name: '게임 모드 지연 시간',
    desc: '영상·리듬게임에서도 입과 소리가 어긋나지 않는 초저지연',
    count: 48,
    decimals: 0,
    prefix: '',
    unit: 'ms',
  },
  {
    name: '방수 등급',
    desc: '땀과 빗방울로부터 안전한 생활 방수 (이어버드 기준)',
    count: 5,
    decimals: 0,
    prefix: 'IPX',
    unit: '',
  },
];

const PROOF_STATS = [
  { count: 4.9, decimals: 1, comma: false, unit: '/5', cap: '스토어 평균 평점' },
  { count: 127000, decimals: 0, comma: true, unit: '+', cap: '누적 판매 (런칭 8개월)' },
  { count: 94, decimals: 0, comma: false, unit: '%', cap: '"지인에게 추천" 응답률' },
  { count: 12, decimals: 0, comma: false, unit: '개', cap: '국내외 디자인·오디오 어워드' },
];

const REVIEWS = [
  {
    initials: 'JH',
    avatarClass: '',
    name: '김주현',
    role: '직장인 · 왕복 3시간 통근러',
    quote: (
      <>
        "지하철 2호선에서 처음 ANC를 켰을 때, <b>순간 이어폰이 고장난 줄 알았어요.</b> 세상이
        너무 조용해져서. 3년 쓴 해외 브랜드 플래그십을 서랍에 넣었습니다."
      </>
    ),
  },
  {
    initials: 'SY',
    avatarClass: 'v2',
    name: '박서연',
    role: '싱어송라이터 · 프로듀서',
    quote: (
      <>
        "믹싱 체크용 레퍼런스로도 씁니다. <b>중저역의 해상도가 이 가격대라는 게 안 믿겨요.</b>{' '}
        킥과 베이스가 뭉치지 않고 각자의 자리에서 울립니다. 작업실 밖에서는 이게 제 모니터링
        장비예요."
      </>
    ),
  },
  {
    initials: 'DK',
    avatarClass: 'v3',
    name: '이도경',
    role: '스타트업 PM · 재택근무 3년차',
    quote: (
      <>
        "하루 9시간씩 끼고 회의하는데 귀가 아프지 않은 첫 이어폰.{' '}
        <b>멀티포인트로 노트북과 폰을 오가는 게 진짜 자연스럽습니다.</b> 회의 끝나면 음악이
        알아서 다시 이어져요."
      </>
    ),
  },
];

const PRESS = [
  {
    quote: '"국산 오디오 브랜드가 도달한 가장 높은 지점. 올해의 이어폰을 꼽으라면 망설임이 없다."',
    cite: '— 월간 오디오플러스, 2026년 5월호',
  },
  {
    quote: '"에어로의 ANC는 두 배 가격의 경쟁작과 블라인드 테스트에서 구분되지 않았다."',
    cite: "— 테크리뷰 채널 '기기변경', 실측 리뷰",
  },
  {
    quote: '"디자인, 착용감, 소리의 균형. \'한국의 사운드 시그니처\'라는 말이 과장이 아니다."',
    cite: '— 디자인프레스 에디터스 픽',
  },
];

const FAQS = [
  {
    q: '배송은 얼마나 걸리나요?',
    a: (
      <>
        평일 오후 2시 이전 결제 완료 건은 <b>당일 출고</b>되며, 수도권 기준 다음 날, 그 외
        지역은 1~2일 내 도착합니다. 도서산간 지역은 1~2일이 추가될 수 있습니다. 전 제품 무료
        배송이며, 출고 즉시 송장 번호를 알림톡으로 보내 드립니다.
      </>
    ),
  },
  {
    q: '교환·환불 규정이 궁금해요.',
    a: (
      <>
        수령 후 <b>30일 이내라면 사용 흔적이 있어도 100% 환불</b>해 드립니다. 소리는 들어봐야
        아는 것이니까요. 왕복 배송비도 온음이 부담합니다. 단순 변심 교환은 동일 기간 내 1회
        무료이며, 불량 교환은 기간 제한 없이 보증 정책을 따릅니다.
      </>
    ),
  },
  {
    q: 'iPhone과 갤럭시 모두 쓸 수 있나요?',
    a: (
      <>
        네. 블루투스 5.4 표준을 지원하는 모든 기기와 연결됩니다. iOS·Android 전용 앱 '온음
        스튜디오'에서 EQ 커스텀, 공간 음향 프로파일, 펌웨어 업데이트를 동일하게 이용할 수
        있고, <b>멀티포인트로 두 기기를 동시에 연결</b>해 자동 전환할 수 있습니다.
      </>
    ),
  },
  {
    q: '한쪽만 잃어버리면 어떻게 하나요?',
    a: (
      <>
        이어버드 단품(좌/우)과 충전 케이스를 <b>정가의 35% 수준</b>으로 따로 구매할 수
        있습니다. 앱의 '내 에어로 찾기'가 마지막 연결 위치를 지도에 표시하고, 근처에서는
        이어버드에서 알림음을 울려 찾도록 도와줍니다.
      </>
    ),
  },
  {
    q: '보증 기간과 배터리 수명은요?',
    a: (
      <>
        무상 보증은 <b>배터리를 포함해 2년</b>입니다. 배터리 보호 알고리즘이 과충전을 차단해
        500회 충전 후에도 초기 용량의 85% 이상을 유지하도록 설계했습니다. 보증 기간 내 성능
        저하가 기준을 넘으면 무상으로 교체해 드립니다.
      </>
    ),
  },
];

const COLOR_OPTIONS = [
  { name: '미드나잇 그라파이트', swatch: 'linear-gradient(135deg, #3a3a42, #101014)' },
  { name: '문라이트 화이트', swatch: 'linear-gradient(135deg, #f2f2f4, #c9c9cf)' },
  { name: '딥 민트 (한정판)', swatch: 'linear-gradient(135deg, #34e6c6, #0e6f5c)' },
];

/* ------------------------------------------------------------
   유틸
   ------------------------------------------------------------ */
function formatNumber(value, decimals, useComma) {
  let text = value.toFixed(decimals);
  if (useComma) {
    const parts = text.split('.');
    parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    text = parts.join('.');
  }
  return text;
}

/* ------------------------------------------------------------
   보조 컴포넌트 (파일 내부 전용)
   ------------------------------------------------------------ */
function CountUp({ value, decimals = 0, comma = false }) {
  return (
    <span
      className="countup"
      data-count={value}
      data-decimals={decimals}
      data-comma={comma ? 'true' : 'false'}
    >
      0
    </span>
  );
}

function BrandMark() {
  return (
    <svg className="brand-mark" viewBox="0 0 32 32" aria-hidden="true">
      <circle cx="16" cy="16" r="14" fill="none" stroke="#34e6c6" strokeWidth="2.4" />
      <circle cx="16" cy="16" r="6.5" fill="#34e6c6" />
    </svg>
  );
}

/* 히어로 제품 키비주얼: 이어폰 + 충전 케이스 */
function HeroVisual() {
  return (
    <svg viewBox="0 0 800 620" role="img" aria-label="온음 에어로 무선 이어폰과 충전 케이스 제품 렌더링">
      <defs>
        <radialGradient id="t08-glow" cx="50%" cy="55%" r="50%">
          <stop offset="0%" stopColor="#34e6c6" stopOpacity="0.35" />
          <stop offset="45%" stopColor="#34e6c6" stopOpacity="0.12" />
          <stop offset="100%" stopColor="#34e6c6" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="t08-caseBody" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#45454e" />
          <stop offset="35%" stopColor="#26262c" />
          <stop offset="100%" stopColor="#0b0b0e" />
        </linearGradient>
        <linearGradient id="t08-caseLid" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#55555f" />
          <stop offset="100%" stopColor="#1c1c22" />
        </linearGradient>
        <linearGradient id="t08-budBody" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#5a5a64" />
          <stop offset="45%" stopColor="#2b2b32" />
          <stop offset="100%" stopColor="#101014" />
        </linearGradient>
        <linearGradient id="t08-budStem" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#3c3c44" />
          <stop offset="100%" stopColor="#141418" />
        </linearGradient>
        <linearGradient id="t08-sheen" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.5" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
        </linearGradient>
        <radialGradient id="t08-floorShadow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#000000" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#000000" stopOpacity="0" />
        </radialGradient>
        <filter id="t08-soft" x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="6" />
        </filter>
      </defs>

      {/* 배경 글로우 */}
      <g className="glow-pulse">
        <ellipse cx="400" cy="360" rx="330" ry="240" fill="url(#t08-glow)" />
      </g>

      {/* 링 장식 */}
      <circle cx="400" cy="360" r="252" fill="none" stroke="#34e6c6" strokeOpacity="0.14" strokeWidth="1" />
      <circle cx="400" cy="360" r="300" fill="none" stroke="#ffffff" strokeOpacity="0.05" strokeWidth="1" />

      {/* 바닥 그림자 */}
      <ellipse cx="400" cy="560" rx="230" ry="30" fill="url(#t08-floorShadow)" />

      {/* 왼쪽 이어버드 */}
      <g className="float-slow">
        <g transform="translate(196 168) rotate(-18)">
          <ellipse cx="0" cy="94" rx="30" ry="10" fill="#000" opacity="0.35" filter="url(#t08-soft)" />
          <rect x="-11" y="10" width="22" height="86" rx="11" fill="url(#t08-budStem)" stroke="#ffffff" strokeOpacity="0.07" />
          <ellipse cx="0" cy="0" rx="40" ry="35" fill="url(#t08-budBody)" stroke="#ffffff" strokeOpacity="0.1" />
          <ellipse cx="-12" cy="-13" rx="16" ry="10" fill="url(#t08-sheen)" opacity="0.55" />
          <circle cx="0" cy="0" r="12" fill="#0a0a0c" stroke="#34e6c6" strokeOpacity="0.55" strokeWidth="1.4" />
          <circle cx="0" cy="0" r="4" fill="#34e6c6" opacity="0.85" />
          <rect x="-6.5" y="88" width="13" height="5" rx="2.5" fill="#34e6c6" opacity="0.8" />
        </g>
      </g>

      {/* 오른쪽 이어버드 */}
      <g className="float-fast">
        <g transform="translate(604 172) rotate(18)">
          <ellipse cx="0" cy="94" rx="30" ry="10" fill="#000" opacity="0.35" filter="url(#t08-soft)" />
          <rect x="-11" y="10" width="22" height="86" rx="11" fill="url(#t08-budStem)" stroke="#ffffff" strokeOpacity="0.07" />
          <ellipse cx="0" cy="0" rx="40" ry="35" fill="url(#t08-budBody)" stroke="#ffffff" strokeOpacity="0.1" />
          <ellipse cx="-12" cy="-13" rx="16" ry="10" fill="url(#t08-sheen)" opacity="0.55" />
          <circle cx="0" cy="0" r="12" fill="#0a0a0c" stroke="#34e6c6" strokeOpacity="0.55" strokeWidth="1.4" />
          <circle cx="0" cy="0" r="4" fill="#34e6c6" opacity="0.85" />
          <rect x="-6.5" y="88" width="13" height="5" rx="2.5" fill="#34e6c6" opacity="0.8" />
        </g>
      </g>

      {/* 충전 케이스 */}
      <g>
        <rect x="272" y="356" width="256" height="188" rx="62" fill="url(#t08-caseBody)" stroke="#ffffff" strokeOpacity="0.09" />
        <path
          d="M272 418 v-18 a62 62 0 0 1 62 -62 h132 a62 62 0 0 1 62 62 v18 z"
          fill="url(#t08-caseLid)"
          stroke="#ffffff"
          strokeOpacity="0.12"
        />
        <line x1="284" y1="418" x2="516" y2="418" stroke="#000000" strokeOpacity="0.65" strokeWidth="3" />
        <line x1="284" y1="421" x2="516" y2="421" stroke="#ffffff" strokeOpacity="0.08" strokeWidth="1" />
        <path
          d="M300 352 a58 58 0 0 1 44 -14 h112 a58 58 0 0 1 30 8"
          fill="none"
          stroke="url(#t08-sheen)"
          strokeWidth="6"
          strokeLinecap="round"
          opacity="0.5"
        />
        <path
          d="M282 440 v52 a52 52 0 0 0 18 38"
          fill="none"
          stroke="#ffffff"
          strokeOpacity="0.09"
          strokeWidth="4"
          strokeLinecap="round"
        />
        {/* 로고 인그레이빙 */}
        <g opacity="0.85">
          <circle cx="400" cy="478" r="17" fill="none" stroke="#8f8f9a" strokeWidth="2" />
          <circle cx="400" cy="478" r="6.5" fill="#8f8f9a" />
        </g>
        {/* 페어링 LED */}
        <circle cx="400" cy="404" r="4.5" fill="#34e6c6">
          <animate attributeName="opacity" values="1;0.25;1" dur="2.6s" repeatCount="indefinite" />
        </circle>
        <circle cx="400" cy="404" r="10" fill="#34e6c6" opacity="0.25" filter="url(#t08-soft)" />
      </g>

      {/* 음파 라인 */}
      <g fill="none" stroke="#34e6c6" strokeLinecap="round" opacity="0.5">
        <path d="M120 320 q26 -34 0 -68" strokeWidth="2" strokeOpacity="0.5" />
        <path d="M92 336 q40 -50 0 -100" strokeWidth="2" strokeOpacity="0.3" />
        <path d="M680 320 q-26 -34 0 -68" strokeWidth="2" strokeOpacity="0.5" />
        <path d="M708 336 q-40 -50 0 -100" strokeWidth="2" strokeOpacity="0.3" />
      </g>
    </svg>
  );
}

function SoundVisual() {
  return (
    <svg viewBox="0 0 520 380" role="img" aria-label="드라이버 구조와 주파수 응답을 표현한 그래픽">
      <defs>
        <linearGradient id="t08-waveGrad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#34e6c6" stopOpacity="0.1" />
          <stop offset="50%" stopColor="#34e6c6" />
          <stop offset="100%" stopColor="#34e6c6" stopOpacity="0.1" />
        </linearGradient>
        <radialGradient id="t08-driverGrad" cx="50%" cy="42%" r="60%">
          <stop offset="0%" stopColor="#4a4a54" />
          <stop offset="60%" stopColor="#1d1d23" />
          <stop offset="100%" stopColor="#0a0a0d" />
        </radialGradient>
      </defs>
      <circle cx="260" cy="160" r="104" fill="url(#t08-driverGrad)" stroke="#ffffff" strokeOpacity="0.12" />
      <circle cx="260" cy="160" r="78" fill="none" stroke="#ffffff" strokeOpacity="0.09" />
      <circle cx="260" cy="160" r="52" fill="none" stroke="#34e6c6" strokeOpacity="0.4" />
      <circle cx="260" cy="160" r="26" fill="#0c0c0f" stroke="#34e6c6" strokeOpacity="0.8" strokeWidth="1.6" />
      <circle cx="260" cy="160" r="8" fill="#34e6c6" />
      <ellipse cx="228" cy="118" rx="30" ry="14" fill="#ffffff" opacity="0.07" />
      <path
        d="M20 320 Q 60 320 84 300 T 148 268 T 212 312 T 276 236 T 340 300 T 404 256 T 468 300 T 500 312"
        fill="none"
        stroke="url(#t08-waveGrad)"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      <path
        d="M20 332 Q 70 332 100 318 T 180 300 T 260 326 T 340 292 T 420 320 T 500 326"
        fill="none"
        stroke="#ffffff"
        strokeOpacity="0.14"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <g stroke="#ffffff" strokeOpacity="0.12">
        <line x1="20" y1="352" x2="500" y2="352" />
      </g>
      <g fontSize="11" fill="#a5a5b0">
        <text x="20" y="370">20Hz</text>
        <text x="248" y="370">1kHz</text>
        <text x="462" y="370">40kHz</text>
      </g>
    </svg>
  );
}

function AncVisual() {
  return (
    <svg viewBox="0 0 520 380" role="img" aria-label="노이즈 캔슬링의 역위상 파동을 표현한 그래픽">
      <defs>
        <radialGradient id="t08-quiet" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#34e6c6" stopOpacity="0.25" />
          <stop offset="100%" stopColor="#34e6c6" stopOpacity="0" />
        </radialGradient>
      </defs>
      <g fill="none" stroke="#ffffff" strokeOpacity="0.14">
        <circle cx="260" cy="190" r="170" strokeDasharray="4 8" />
        <circle cx="260" cy="190" r="140" strokeDasharray="4 8" />
      </g>
      <circle cx="260" cy="190" r="112" fill="url(#t08-quiet)" />
      <circle cx="260" cy="190" r="112" fill="none" stroke="#34e6c6" strokeOpacity="0.5" />
      <circle cx="260" cy="190" r="72" fill="none" stroke="#34e6c6" strokeOpacity="0.28" />
      <g transform="translate(260 178)">
        <ellipse cx="0" cy="0" rx="30" ry="26" fill="#1e1e24" stroke="#ffffff" strokeOpacity="0.16" />
        <rect x="-8" y="16" width="16" height="52" rx="8" fill="#17171c" stroke="#ffffff" strokeOpacity="0.12" />
        <circle cx="0" cy="0" r="8" fill="#34e6c6" />
      </g>
      <g strokeLinecap="round" fill="none">
        <path
          d="M60 320 q 25 -26 50 0 t 50 0 t 50 0 t 50 0 t 50 0 t 50 0 t 50 0 t 50 0"
          stroke="#8f8f9a"
          strokeWidth="2"
          strokeOpacity="0.6"
        />
        <path
          d="M60 320 q 25 26 50 0 t 50 0 t 50 0 t 50 0 t 50 0 t 50 0 t 50 0 t 50 0"
          stroke="#34e6c6"
          strokeWidth="2"
        />
      </g>
      <g fontSize="11" fill="#a5a5b0">
        <text x="60" y="352">외부 소음</text>
        <text x="404" y="352">역위상 상쇄</text>
      </g>
    </svg>
  );
}

function SpatialVisual() {
  return (
    <svg viewBox="0 0 520 380" role="img" aria-label="머리를 중심으로 회전하는 공간 음향 궤도를 표현한 그래픽">
      <defs>
        <linearGradient id="t08-orbit" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#34e6c6" stopOpacity="0" />
          <stop offset="50%" stopColor="#34e6c6" />
          <stop offset="100%" stopColor="#34e6c6" stopOpacity="0" />
        </linearGradient>
      </defs>
      <ellipse cx="260" cy="200" rx="200" ry="76" fill="none" stroke="#ffffff" strokeOpacity="0.12" />
      <ellipse cx="260" cy="200" rx="150" ry="56" fill="none" stroke="url(#t08-orbit)" strokeWidth="2" />
      <ellipse cx="260" cy="200" rx="100" ry="38" fill="none" stroke="#ffffff" strokeOpacity="0.1" />
      <g>
        <circle cx="260" cy="176" r="46" fill="#1c1c22" stroke="#ffffff" strokeOpacity="0.16" />
        <path d="M226 262 a34 30 0 0 1 68 0 z" fill="#1c1c22" stroke="#ffffff" strokeOpacity="0.16" />
        <circle cx="216" cy="180" r="8" fill="#34e6c6" />
        <circle cx="304" cy="180" r="8" fill="#34e6c6" opacity="0.6" />
      </g>
      <g>
        <circle cx="70" cy="212" r="7" fill="#34e6c6" />
        <circle cx="70" cy="212" r="14" fill="none" stroke="#34e6c6" strokeOpacity="0.4" />
        <circle cx="452" cy="188" r="7" fill="#34e6c6" opacity="0.8" />
        <circle cx="452" cy="188" r="14" fill="none" stroke="#34e6c6" strokeOpacity="0.35" />
        <circle cx="332" cy="128" r="5" fill="#ffffff" opacity="0.6" />
        <circle cx="176" cy="266" r="5" fill="#ffffff" opacity="0.5" />
        <circle cx="358" cy="252" r="4" fill="#34e6c6" opacity="0.5" />
      </g>
      <g fontSize="11" fill="#a5a5b0">
        <text x="40" y="248">L 채널</text>
        <text x="430" y="224">R 채널</text>
      </g>
    </svg>
  );
}

function BatteryVisual() {
  return (
    <svg viewBox="0 0 520 380" role="img" aria-label="배터리 잔량과 충전 속도를 표현한 그래픽">
      <defs>
        <linearGradient id="t08-battFill" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#12b899" />
          <stop offset="100%" stopColor="#34e6c6" />
        </linearGradient>
      </defs>
      <rect x="70" y="120" width="340" height="140" rx="34" fill="#131317" stroke="#ffffff" strokeOpacity="0.16" strokeWidth="2" />
      <rect x="418" y="164" width="26" height="52" rx="10" fill="#131317" stroke="#ffffff" strokeOpacity="0.16" strokeWidth="2" />
      <rect x="86" y="136" width="278" height="108" rx="22" fill="url(#t08-battFill)" opacity="0.9" />
      <rect x="86" y="136" width="278" height="50" rx="22" fill="#ffffff" opacity="0.12" />
      <path d="M252 152 l-34 52 h26 l-14 44 46 -60 h-27 z" fill="#00110d" stroke="#00110d" strokeWidth="3" strokeLinejoin="round" />
      <g stroke="#ffffff" strokeOpacity="0.14">
        <line x1="70" y1="308" x2="450" y2="308" />
      </g>
      <g fill="#34e6c6">
        <circle cx="70" cy="308" r="5" />
        <circle cx="216" cy="308" r="5" opacity="0.7" />
        <circle cx="450" cy="308" r="5" opacity="0.45" />
      </g>
      <g fontSize="11" fill="#a5a5b0">
        <text x="56" y="334">AM 7:00</text>
        <text x="196" y="334">PM 3:00</text>
        <text x="414" y="334">PM 11:50</text>
      </g>
    </svg>
  );
}

/* ------------------------------------------------------------
   메인 컴포넌트
   ------------------------------------------------------------ */
export default function T08TechGadget() {
  const rootRef = useRef(null);
  const faqPanelRefs = useRef([]);

  const [isScrolled, setIsScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState(null);
  const [colorIdx, setColorIdx] = useState(0);

  /* 1. 내비게이션 스크롤 스타일 */
  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  /* 2. 모바일 메뉴 열림 시 배경 스크롤 잠금 + ESC 닫기 */
  useEffect(() => {
    if (menuOpen) {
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
    }
    return undefined;
  }, [menuOpen]);

  /* 3. IntersectionObserver 스크롤 등장 + 숫자 카운트업 */
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const revealEls = root.querySelectorAll('.reveal');
    const countEls = root.querySelectorAll('.countup');
    const rafIds = new Set();

    const setFinal = (el) => {
      const target = parseFloat(el.dataset.count);
      const decimals = parseInt(el.dataset.decimals || '0', 10);
      const useComma = el.dataset.comma === 'true';
      el.textContent = formatNumber(target, decimals, useComma);
    };

    const animateCount = (el) => {
      const target = parseFloat(el.dataset.count);
      const decimals = parseInt(el.dataset.decimals || '0', 10);
      const useComma = el.dataset.comma === 'true';
      const duration = 1400;
      let start = null;

      const step = (ts) => {
        rafIds.delete(step.id);
        if (start === null) start = ts;
        const progress = Math.min((ts - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 4);
        el.textContent = formatNumber(target * eased, decimals, useComma);
        if (progress < 1) {
          step.id = requestAnimationFrame(step);
          rafIds.add(step.id);
        }
      };

      step.id = requestAnimationFrame(step);
      rafIds.add(step.id);
    };

    if (prefersReduced || !('IntersectionObserver' in window)) {
      revealEls.forEach((el) => el.classList.add('is-visible'));
      countEls.forEach(setFinal);
      return undefined;
    }

    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.18, rootMargin: '0px 0px -6% 0px' }
    );
    revealEls.forEach((el) => revealObserver.observe(el));

    const countObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCount(entry.target);
            countObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.6 }
    );
    countEls.forEach((el) => countObserver.observe(el));

    return () => {
      revealObserver.disconnect();
      countObserver.disconnect();
      rafIds.forEach((id) => cancelAnimationFrame(id));
    };
  }, []);

  /* 4. FAQ 아코디언 높이 계산 (리사이즈 대응 포함) */
  useEffect(() => {
    const applyHeights = () => {
      faqPanelRefs.current.forEach((panel, i) => {
        if (!panel) return;
        panel.style.maxHeight = openFaq === i ? `${panel.scrollHeight}px` : '0px';
      });
    };
    applyHeights();
    window.addEventListener('resize', applyHeights);
    return () => window.removeEventListener('resize', applyHeights);
  }, [openFaq]);

  /* 5. 부드러운 앵커 스크롤 (reduce-motion 존중) */
  const handleAnchor = (e) => {
    const href = e.currentTarget.getAttribute('href');
    if (!href || href.length <= 1) return;
    const target = rootRef.current?.querySelector(href);
    if (!target) return;
    e.preventDefault();
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    target.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth', block: 'start' });
  };

  const handleMobileAnchor = (e) => {
    setMenuOpen(false);
    handleAnchor(e);
  };

  return (
    <div className="t08" ref={rootRef} id="t08-top">
      <style>{`
        /* ==========================================================
           0. 디자인 토큰 & 스코프 베이스
           ========================================================== */
        .t08 {
          --bg: #000000;
          --bg-soft: #0a0a0c;
          --bg-panel: #111114;
          --bg-card: #141418;
          --line: rgba(255, 255, 255, 0.09);
          --line-strong: rgba(255, 255, 255, 0.16);
          --text-strong: #f5f5f7;
          --text: #d6d6dc;
          --text-dim: #a5a5b0;
          --accent: #34e6c6;
          --accent-deep: #12b899;
          --accent-glow: rgba(52, 230, 198, 0.35);
          --radius-lg: 28px;
          --radius-md: 18px;
          --radius-sm: 12px;
          --nav-h: 64px;
          --ease-out: cubic-bezier(0.22, 1, 0.36, 1);
          --font: "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont,
            "Apple SD Gothic Neo", "Segoe UI", Roboto, "Noto Sans KR",
            "Malgun Gothic", sans-serif;

          font-family: var(--font);
          background: var(--bg);
          color: var(--text);
          line-height: 1.65;
          letter-spacing: -0.01em;
          overflow-x: hidden;
          -webkit-font-smoothing: antialiased;
        }

        .t08,
        .t08 *,
        .t08 *::before,
        .t08 *::after {
          box-sizing: border-box;
          margin: 0;
          padding: 0;
        }

        .t08 img,
        .t08 svg {
          max-width: 100%;
          display: block;
        }

        .t08 a {
          color: inherit;
          text-decoration: none;
        }

        .t08 button {
          font-family: inherit;
          cursor: pointer;
          border: none;
          background: none;
          color: inherit;
          font-size: inherit;
          line-height: inherit;
        }

        .t08 ::selection {
          background: var(--accent);
          color: #00110d;
        }

        .t08 :focus-visible {
          outline: 2px solid var(--accent);
          outline-offset: 3px;
          border-radius: 4px;
        }

        .t08 .container {
          width: min(1180px, calc(100% - 48px));
          margin-inline: auto;
        }

        .t08 section {
          scroll-margin-top: calc(var(--nav-h) + 16px);
        }

        /* ==========================================================
           1. 공통 타이포 & 유틸
           ========================================================== */
        .t08 .eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          font-size: 0.8rem;
          font-weight: 700;
          letter-spacing: 0.28em;
          text-transform: uppercase;
          color: var(--accent);
        }

        .t08 .eyebrow::before {
          content: "";
          width: 28px;
          height: 1px;
          background: var(--accent);
          opacity: 0.7;
        }

        .t08 .section-title {
          margin-top: 20px;
          font-size: clamp(2rem, 4.6vw, 3.4rem);
          font-weight: 800;
          line-height: 1.18;
          letter-spacing: -0.035em;
          color: var(--text-strong);
        }

        .t08 .section-title .thin {
          font-weight: 300;
          color: var(--text-dim);
        }

        .t08 .section-lead {
          margin-top: 22px;
          max-width: 640px;
          font-size: clamp(1rem, 1.6vw, 1.15rem);
          color: var(--text-dim);
          word-break: keep-all;
        }

        .t08 .accent-text {
          color: var(--accent);
        }

        /* ==========================================================
           2. 스크롤 등장 애니메이션
           ========================================================== */
        .t08 .reveal {
          opacity: 0;
          transform: translateY(36px);
          transition: opacity 0.9s var(--ease-out), transform 0.9s var(--ease-out);
          transition-delay: var(--d, 0s);
          will-change: opacity, transform;
        }

        .t08 .reveal.is-visible {
          opacity: 1;
          transform: none;
        }

        .t08 .reveal-left {
          transform: translateX(-44px);
        }

        .t08 .reveal-right {
          transform: translateX(44px);
        }

        .t08 .reveal-left.is-visible,
        .t08 .reveal-right.is-visible {
          transform: none;
        }

        /* ==========================================================
           3. 내비게이션
           ========================================================== */
        .t08 .nav {
          position: fixed;
          inset: 0 0 auto 0;
          z-index: 100;
          height: var(--nav-h);
          display: flex;
          align-items: center;
          transition: background 0.4s ease, border-color 0.4s ease,
            backdrop-filter 0.4s ease;
          border-bottom: 1px solid transparent;
        }

        .t08 .nav.is-scrolled {
          background: rgba(0, 0, 0, 0.72);
          backdrop-filter: saturate(160%) blur(18px);
          -webkit-backdrop-filter: saturate(160%) blur(18px);
          border-bottom-color: var(--line);
        }

        .t08 .nav-inner {
          width: min(1180px, calc(100% - 48px));
          margin-inline: auto;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 24px;
        }

        .t08 .brand {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          font-weight: 800;
          font-size: 1.05rem;
          letter-spacing: -0.02em;
          color: var(--text-strong);
        }

        .t08 .brand-mark {
          width: 26px;
          height: 26px;
          flex: none;
        }

        .t08 .brand .en {
          font-weight: 400;
          color: var(--text-dim);
          font-size: 0.82rem;
          letter-spacing: 0.14em;
        }

        .t08 .nav-links {
          display: flex;
          align-items: center;
          gap: 34px;
          list-style: none;
        }

        .t08 .nav-links a {
          font-size: 0.92rem;
          font-weight: 500;
          color: var(--text-dim);
          transition: color 0.25s ease;
          position: relative;
        }

        .t08 .nav-links a::after {
          content: "";
          position: absolute;
          left: 0;
          bottom: -6px;
          width: 100%;
          height: 1.5px;
          background: var(--accent);
          transform: scaleX(0);
          transform-origin: left;
          transition: transform 0.3s var(--ease-out);
        }

        .t08 .nav-links a:hover {
          color: var(--text-strong);
        }

        .t08 .nav-links a:hover::after {
          transform: scaleX(1);
        }

        .t08 .nav-cta {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 9px 20px;
          border-radius: 999px;
          background: var(--text-strong);
          color: #0a0a0c;
          font-size: 0.88rem;
          font-weight: 700;
          transition: transform 0.25s var(--ease-out), background 0.25s ease,
            box-shadow 0.25s ease;
        }

        .t08 .nav-cta:hover {
          background: var(--accent);
          transform: translateY(-1px);
          box-shadow: 0 10px 30px -10px var(--accent-glow);
        }

        .t08 .hamburger {
          display: none;
          width: 44px;
          height: 44px;
          align-items: center;
          justify-content: center;
          border-radius: 12px;
          position: relative;
          z-index: 120;
        }

        .t08 .hamburger-box {
          width: 22px;
          height: 14px;
          position: relative;
        }

        .t08 .hamburger-box span {
          position: absolute;
          left: 0;
          width: 100%;
          height: 2px;
          border-radius: 2px;
          background: var(--text-strong);
          transition: transform 0.35s var(--ease-out), opacity 0.25s ease,
            top 0.35s var(--ease-out);
        }

        .t08 .hamburger-box span:nth-child(1) { top: 0; }
        .t08 .hamburger-box span:nth-child(2) { top: 6px; }
        .t08 .hamburger-box span:nth-child(3) { top: 12px; }

        .t08 .hamburger[aria-expanded="true"] .hamburger-box span:nth-child(1) {
          top: 6px;
          transform: rotate(45deg);
        }

        .t08 .hamburger[aria-expanded="true"] .hamburger-box span:nth-child(2) {
          opacity: 0;
        }

        .t08 .hamburger[aria-expanded="true"] .hamburger-box span:nth-child(3) {
          top: 6px;
          transform: rotate(-45deg);
        }

        .t08 .mobile-menu {
          position: fixed;
          inset: 0;
          z-index: 110;
          background: rgba(0, 0, 0, 0.96);
          backdrop-filter: blur(24px);
          -webkit-backdrop-filter: blur(24px);
          display: flex;
          flex-direction: column;
          justify-content: center;
          padding: 40px 32px;
          opacity: 0;
          visibility: hidden;
          transition: opacity 0.35s ease, visibility 0.35s ease;
        }

        .t08 .mobile-menu.is-open {
          opacity: 1;
          visibility: visible;
        }

        .t08 .mobile-menu ul {
          list-style: none;
          display: grid;
          gap: 8px;
        }

        .t08 .mobile-menu ul a {
          display: block;
          padding: 14px 4px;
          font-size: 1.7rem;
          font-weight: 700;
          letter-spacing: -0.03em;
          color: var(--text-strong);
          border-bottom: 1px solid var(--line);
          transition: color 0.25s ease, padding-left 0.25s ease;
        }

        .t08 .mobile-menu ul a:hover {
          color: var(--accent);
          padding-left: 12px;
        }

        .t08 .mobile-buy {
          margin-top: 28px;
          display: inline-flex;
          justify-content: center;
          padding: 16px;
          border-radius: 999px;
          background: var(--accent);
          color: #00110d;
          font-weight: 800;
          font-size: 1.05rem;
        }

        /* ==========================================================
           4. 히어로
           ========================================================== */
        .t08 .hero {
          position: relative;
          min-height: 100svh;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          text-align: center;
          padding: calc(var(--nav-h) + 56px) 24px 40px;
          overflow: hidden;
        }

        .t08 .hero-bg {
          position: absolute;
          inset: 0;
          pointer-events: none;
          background:
            radial-gradient(60% 42% at 50% 72%, rgba(52, 230, 198, 0.10), transparent 70%),
            radial-gradient(48% 34% at 50% 10%, rgba(255, 255, 255, 0.05), transparent 70%);
        }

        .t08 .hero-grid-line {
          position: absolute;
          inset: 0;
          pointer-events: none;
          background-image:
            linear-gradient(rgba(255, 255, 255, 0.025) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255, 255, 255, 0.025) 1px, transparent 1px);
          background-size: 72px 72px;
          mask-image: radial-gradient(70% 60% at 50% 40%, #000 30%, transparent 100%);
          -webkit-mask-image: radial-gradient(70% 60% at 50% 40%, #000 30%, transparent 100%);
        }

        .t08 .hero-eyebrow {
          position: relative;
          display: inline-flex;
          align-items: center;
          gap: 10px;
          padding: 8px 18px;
          border: 1px solid var(--line-strong);
          border-radius: 999px;
          font-size: 0.78rem;
          font-weight: 600;
          letter-spacing: 0.22em;
          text-transform: uppercase;
          color: var(--text-dim);
        }

        .t08 .hero-eyebrow .dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: var(--accent);
          box-shadow: 0 0 12px var(--accent);
        }

        .t08 .hero-title {
          position: relative;
          margin-top: 30px;
          font-size: clamp(2.9rem, 9.4vw, 7.6rem);
          line-height: 1.04;
          letter-spacing: -0.045em;
          color: var(--text-strong);
          font-weight: 200;
          word-break: keep-all;
        }

        .t08 .hero-title strong {
          display: block;
          font-weight: 850;
          background: linear-gradient(180deg, #ffffff 30%, #9a9aa4 100%);
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
        }

        .t08 .hero-sub {
          position: relative;
          margin-top: 30px;
          max-width: 620px;
          font-size: clamp(1rem, 1.8vw, 1.2rem);
          color: var(--text-dim);
          word-break: keep-all;
        }

        .t08 .hero-sub b {
          color: var(--text);
          font-weight: 600;
        }

        .t08 .hero-actions {
          position: relative;
          margin-top: 40px;
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          gap: 14px;
        }

        .t08 .btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          padding: 15px 34px;
          border-radius: 999px;
          font-size: 1rem;
          font-weight: 700;
          letter-spacing: -0.01em;
          transition: transform 0.3s var(--ease-out), box-shadow 0.3s ease,
            background 0.3s ease, border-color 0.3s ease, color 0.3s ease;
        }

        .t08 .btn-primary {
          background: var(--accent);
          color: #00110d;
          box-shadow: 0 14px 44px -14px var(--accent-glow);
        }

        .t08 .btn-primary:hover {
          transform: translateY(-3px);
          box-shadow: 0 22px 56px -14px var(--accent-glow);
        }

        .t08 .btn-ghost {
          border: 1px solid var(--line-strong);
          color: var(--text-strong);
          background: rgba(255, 255, 255, 0.02);
        }

        .t08 .btn-ghost:hover {
          border-color: var(--accent);
          color: var(--accent);
          transform: translateY(-3px);
        }

        .t08 .hero-visual {
          position: relative;
          margin-top: 14px;
          width: min(760px, 96%);
        }

        .t08 .hero-visual svg {
          width: 100%;
          height: auto;
        }

        .t08 .hero-entrance {
          opacity: 0;
          transform: translateY(40px);
          animation: t08HeroIn 1.2s var(--ease-out) forwards;
          animation-delay: var(--hd, 0s);
        }

        @keyframes t08HeroIn {
          to {
            opacity: 1;
            transform: none;
          }
        }

        .t08 .float-slow {
          animation: t08FloatY 6s ease-in-out infinite;
        }

        .t08 .float-fast {
          animation: t08FloatY 4.6s ease-in-out 0.8s infinite;
        }

        @keyframes t08FloatY {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-16px); }
        }

        .t08 .glow-pulse {
          animation: t08GlowPulse 5s ease-in-out infinite;
          transform-origin: center;
        }

        @keyframes t08GlowPulse {
          0%, 100% { opacity: 0.55; }
          50% { opacity: 1; }
        }

        .t08 .hero-scroll-hint {
          position: relative;
          margin-top: 34px;
          display: inline-flex;
          flex-direction: column;
          align-items: center;
          gap: 10px;
          font-size: 0.75rem;
          letter-spacing: 0.3em;
          text-transform: uppercase;
          color: var(--text-dim);
        }

        .t08 .hero-scroll-hint::after {
          content: "";
          width: 1px;
          height: 44px;
          background: linear-gradient(180deg, var(--accent), transparent);
          animation: t08HintDrop 2.2s ease-in-out infinite;
        }

        @keyframes t08HintDrop {
          0% { transform: scaleY(0); transform-origin: top; }
          45% { transform: scaleY(1); transform-origin: top; }
          55% { transform: scaleY(1); transform-origin: bottom; }
          100% { transform: scaleY(0); transform-origin: bottom; }
        }

        /* ==========================================================
           5. 키워드 스트립
           ========================================================== */
        .t08 .strip {
          border-block: 1px solid var(--line);
          padding: 18px 0;
          overflow: hidden;
          background: var(--bg-soft);
        }

        .t08 .strip-track {
          display: flex;
          gap: 56px;
          width: max-content;
          animation: t08Marquee 30s linear infinite;
        }

        .t08 .strip-item {
          display: inline-flex;
          align-items: center;
          gap: 14px;
          font-size: 0.85rem;
          font-weight: 600;
          letter-spacing: 0.16em;
          text-transform: uppercase;
          color: var(--text-dim);
          white-space: nowrap;
        }

        .t08 .strip-item::before {
          content: "";
          width: 5px;
          height: 5px;
          border-radius: 50%;
          background: var(--accent);
        }

        @keyframes t08Marquee {
          to { transform: translateX(-50%); }
        }

        /* ==========================================================
           6. 피처 섹션
           ========================================================== */
        .t08 .feature {
          padding: clamp(90px, 12vw, 150px) 0;
          position: relative;
        }

        .t08 .feature.alt {
          background: var(--bg-soft);
          border-block: 1px solid var(--line);
        }

        .t08 .feature-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          align-items: center;
          gap: clamp(40px, 6vw, 90px);
        }

        .t08 .feature-grid.swap .feature-copy {
          order: 2;
        }

        .t08 .feature-copy p.body {
          margin-top: 22px;
          color: var(--text-dim);
          font-size: 1.02rem;
          word-break: keep-all;
        }

        .t08 .feature-copy p.body + p.body {
          margin-top: 14px;
        }

        .t08 .feature-visual {
          position: relative;
          border-radius: var(--radius-lg);
          border: 1px solid var(--line);
          background:
            radial-gradient(80% 70% at 50% 20%, rgba(52, 230, 198, 0.06), transparent 70%),
            linear-gradient(180deg, #101014, #08080a);
          padding: clamp(28px, 4vw, 48px);
          overflow: hidden;
        }

        .t08 .feature-visual::after {
          content: "";
          position: absolute;
          inset: 0;
          border-radius: inherit;
          pointer-events: none;
          background: linear-gradient(120deg, rgba(255, 255, 255, 0.05), transparent 40%);
        }

        .t08 .feature-visual svg {
          width: 100%;
          height: auto;
        }

        .t08 .mini-stats {
          margin-top: 34px;
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 12px;
        }

        .t08 .mini-stat {
          border: 1px solid var(--line);
          border-radius: var(--radius-md);
          background: rgba(255, 255, 255, 0.02);
          padding: 18px 20px;
          transition: border-color 0.3s ease, transform 0.3s var(--ease-out),
            background 0.3s ease;
        }

        .t08 .mini-stat:hover {
          border-color: rgba(52, 230, 198, 0.5);
          background: rgba(52, 230, 198, 0.04);
          transform: translateY(-3px);
        }

        .t08 .mini-stat .num {
          display: flex;
          align-items: baseline;
          gap: 4px;
          font-size: clamp(1.6rem, 3vw, 2.1rem);
          font-weight: 800;
          letter-spacing: -0.04em;
          color: var(--text-strong);
          font-variant-numeric: tabular-nums;
        }

        .t08 .mini-stat .num .unit {
          font-size: 0.95rem;
          font-weight: 600;
          color: var(--accent);
        }

        .t08 .mini-stat .label {
          margin-top: 6px;
          font-size: 0.84rem;
          color: var(--text-dim);
        }

        /* ==========================================================
           7. 스펙 시퀀스 (스크롤 순차 등장)
           ========================================================== */
        .t08 .specs {
          padding: clamp(90px, 12vw, 160px) 0;
          background:
            radial-gradient(70% 50% at 50% 0%, rgba(52, 230, 198, 0.06), transparent 70%),
            var(--bg-soft);
          border-block: 1px solid var(--line);
        }

        .t08 .specs-head {
          text-align: center;
          display: flex;
          flex-direction: column;
          align-items: center;
        }

        .t08 .specs-head .eyebrow {
          justify-content: center;
        }

        .t08 .specs-head .section-lead {
          margin-inline: auto;
        }

        .t08 .spec-list {
          margin-top: clamp(48px, 7vw, 80px);
          display: grid;
          gap: 14px;
          max-width: 860px;
          margin-inline: auto;
        }

        .t08 .spec-row {
          display: grid;
          grid-template-columns: minmax(0, 1fr) auto;
          align-items: center;
          gap: 20px;
          padding: clamp(20px, 3vw, 30px) clamp(20px, 3.4vw, 36px);
          border: 1px solid var(--line);
          border-radius: var(--radius-md);
          background: rgba(255, 255, 255, 0.02);
          transition: border-color 0.35s ease, background 0.35s ease,
            transform 0.35s var(--ease-out);
        }

        .t08 .spec-row:hover {
          border-color: rgba(52, 230, 198, 0.45);
          background: rgba(52, 230, 198, 0.035);
          transform: translateX(6px);
        }

        .t08 .spec-name {
          font-size: clamp(1rem, 2vw, 1.2rem);
          font-weight: 700;
          color: var(--text-strong);
        }

        .t08 .spec-desc {
          margin-top: 4px;
          font-size: 0.88rem;
          color: var(--text-dim);
          word-break: keep-all;
        }

        .t08 .spec-value {
          display: flex;
          align-items: baseline;
          gap: 5px;
          font-size: clamp(1.7rem, 4vw, 2.6rem);
          font-weight: 850;
          letter-spacing: -0.045em;
          color: var(--accent);
          font-variant-numeric: tabular-nums;
          white-space: nowrap;
        }

        .t08 .spec-value .unit {
          font-size: clamp(0.85rem, 1.6vw, 1.05rem);
          font-weight: 600;
          color: var(--text-dim);
          letter-spacing: 0;
        }

        /* ==========================================================
           8. 사회적 증거
           ========================================================== */
        .t08 .proof {
          padding: clamp(90px, 12vw, 150px) 0;
        }

        .t08 .proof-stats {
          margin-top: clamp(40px, 6vw, 64px);
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          border-block: 1px solid var(--line);
        }

        .t08 .proof-stat {
          padding: clamp(26px, 3.6vw, 44px) 20px;
          text-align: center;
          border-left: 1px solid var(--line);
        }

        .t08 .proof-stat:first-child {
          border-left: none;
        }

        .t08 .proof-stat .big {
          display: flex;
          align-items: baseline;
          justify-content: center;
          gap: 3px;
          font-size: clamp(1.9rem, 4.4vw, 3.2rem);
          font-weight: 850;
          letter-spacing: -0.05em;
          color: var(--text-strong);
          font-variant-numeric: tabular-nums;
        }

        .t08 .proof-stat .big .unit {
          font-size: clamp(0.9rem, 1.6vw, 1.15rem);
          font-weight: 600;
          color: var(--accent);
        }

        .t08 .proof-stat .cap {
          margin-top: 8px;
          font-size: 0.86rem;
          color: var(--text-dim);
        }

        .t08 .review-grid {
          margin-top: clamp(44px, 6vw, 70px);
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 18px;
        }

        .t08 .review-card {
          display: flex;
          flex-direction: column;
          gap: 18px;
          padding: clamp(24px, 3vw, 34px);
          border: 1px solid var(--line);
          border-radius: var(--radius-lg);
          background: linear-gradient(180deg, var(--bg-card), #0c0c0f);
          transition: transform 0.35s var(--ease-out), border-color 0.35s ease,
            box-shadow 0.35s ease;
        }

        .t08 .review-card:hover {
          transform: translateY(-6px);
          border-color: rgba(52, 230, 198, 0.4);
          box-shadow: 0 30px 60px -30px rgba(0, 0, 0, 0.8);
        }

        .t08 .stars {
          display: inline-flex;
          gap: 3px;
          color: var(--accent);
          font-size: 0.95rem;
          letter-spacing: 2px;
        }

        .t08 .review-quote {
          font-size: 1.02rem;
          color: var(--text);
          word-break: keep-all;
          flex: 1;
        }

        .t08 .review-quote b {
          color: var(--text-strong);
        }

        .t08 .reviewer {
          display: flex;
          align-items: center;
          gap: 12px;
          padding-top: 18px;
          border-top: 1px solid var(--line);
        }

        .t08 .avatar {
          width: 42px;
          height: 42px;
          border-radius: 50%;
          flex: none;
          display: grid;
          place-items: center;
          font-weight: 800;
          font-size: 0.95rem;
          color: #00110d;
          background: linear-gradient(135deg, var(--accent), #1e9dd8);
        }

        .t08 .avatar.v2 { background: linear-gradient(135deg, #8f7bff, #34e6c6); }
        .t08 .avatar.v3 { background: linear-gradient(135deg, #ffb35c, #ff6a8a); }

        .t08 .reviewer .name {
          font-weight: 700;
          font-size: 0.92rem;
          color: var(--text-strong);
        }

        .t08 .reviewer .role {
          font-size: 0.8rem;
          color: var(--text-dim);
        }

        .t08 .press-row {
          margin-top: clamp(40px, 5vw, 56px);
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 18px;
        }

        .t08 .press-quote {
          padding: 22px 26px;
          border-left: 2px solid var(--accent);
          background: rgba(255, 255, 255, 0.02);
          border-radius: 0 var(--radius-md) var(--radius-md) 0;
        }

        .t08 .press-quote p {
          font-size: 0.98rem;
          color: var(--text);
          word-break: keep-all;
        }

        .t08 .press-quote cite {
          display: block;
          margin-top: 12px;
          font-style: normal;
          font-size: 0.8rem;
          font-weight: 700;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: var(--text-dim);
        }

        /* ==========================================================
           9. 구매 CTA
           ========================================================== */
        .t08 .buy {
          padding: clamp(90px, 12vw, 160px) 0;
          position: relative;
          overflow: hidden;
        }

        .t08 .buy::before {
          content: "";
          position: absolute;
          inset: 0;
          background: radial-gradient(60% 55% at 50% 50%, rgba(52, 230, 198, 0.09), transparent 72%);
          pointer-events: none;
        }

        .t08 .buy-card {
          position: relative;
          border: 1px solid var(--line-strong);
          border-radius: 36px;
          background: linear-gradient(180deg, #121216, #050506);
          padding: clamp(40px, 6vw, 80px);
          display: grid;
          grid-template-columns: 1.15fr 0.85fr;
          gap: clamp(36px, 5vw, 70px);
          align-items: center;
          overflow: hidden;
        }

        .t08 .buy-card::after {
          content: "";
          position: absolute;
          top: -40%;
          right: -20%;
          width: 60%;
          aspect-ratio: 1;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(52, 230, 198, 0.16), transparent 70%);
          pointer-events: none;
        }

        .t08 .buy-title {
          font-size: clamp(1.9rem, 4vw, 3rem);
          font-weight: 850;
          letter-spacing: -0.04em;
          line-height: 1.2;
          color: var(--text-strong);
          word-break: keep-all;
        }

        .t08 .buy-desc {
          margin-top: 18px;
          color: var(--text-dim);
          word-break: keep-all;
        }

        .t08 .color-options {
          margin-top: 28px;
          display: flex;
          align-items: center;
          gap: 14px;
          flex-wrap: wrap;
        }

        .t08 .color-options .label {
          font-size: 0.85rem;
          color: var(--text-dim);
        }

        .t08 .swatch {
          width: 30px;
          height: 30px;
          border-radius: 50%;
          border: 2px solid transparent;
          padding: 0;
          position: relative;
          transition: transform 0.25s var(--ease-out), border-color 0.25s ease;
        }

        .t08 .swatch::after {
          content: "";
          position: absolute;
          inset: 3px;
          border-radius: 50%;
          background: var(--c);
        }

        .t08 .swatch:hover {
          transform: scale(1.12);
        }

        .t08 .swatch.is-active {
          border-color: var(--accent);
        }

        .t08 .price-box {
          position: relative;
          border: 1px solid var(--line);
          border-radius: var(--radius-lg);
          background: rgba(255, 255, 255, 0.025);
          padding: clamp(28px, 3.6vw, 40px);
          text-align: center;
        }

        .t08 .price-old {
          font-size: 1rem;
          color: var(--text-dim);
          text-decoration: line-through;
          text-decoration-color: rgba(255, 255, 255, 0.4);
        }

        .t08 .price-now {
          margin-top: 6px;
          font-size: clamp(2.4rem, 5.4vw, 3.6rem);
          font-weight: 850;
          letter-spacing: -0.05em;
          color: var(--text-strong);
          font-variant-numeric: tabular-nums;
        }

        .t08 .price-now .won {
          font-size: 0.5em;
          font-weight: 600;
          color: var(--accent);
          margin-right: 2px;
        }

        .t08 .price-note {
          margin-top: 8px;
          font-size: 0.85rem;
          color: var(--text-dim);
        }

        .t08 .price-box .btn-primary {
          margin-top: 26px;
          width: 100%;
        }

        .t08 .perk-list {
          margin-top: 24px;
          list-style: none;
          display: grid;
          gap: 10px;
          text-align: left;
        }

        .t08 .perk-list li {
          display: flex;
          align-items: flex-start;
          gap: 10px;
          font-size: 0.9rem;
          color: var(--text-dim);
        }

        .t08 .perk-list li::before {
          content: "";
          flex: none;
          margin-top: 5px;
          width: 14px;
          height: 14px;
          border-radius: 50%;
          background:
            linear-gradient(var(--accent), var(--accent)) center / 6px 2px no-repeat,
            rgba(52, 230, 198, 0.16);
        }

        /* ==========================================================
           10. FAQ 아코디언
           ========================================================== */
        .t08 .faq {
          padding: clamp(90px, 12vw, 150px) 0;
          background: var(--bg-soft);
          border-block: 1px solid var(--line);
        }

        .t08 .faq-wrap {
          display: grid;
          grid-template-columns: 0.9fr 1.1fr;
          gap: clamp(36px, 6vw, 80px);
          align-items: start;
        }

        .t08 .faq-list {
          display: grid;
          gap: 12px;
        }

        .t08 .faq-item {
          border: 1px solid var(--line);
          border-radius: var(--radius-md);
          background: rgba(255, 255, 255, 0.02);
          overflow: hidden;
          transition: border-color 0.3s ease;
        }

        .t08 .faq-item.is-open {
          border-color: rgba(52, 230, 198, 0.45);
        }

        .t08 .faq-q {
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 16px;
          text-align: left;
          padding: 20px 24px;
          font-size: 1rem;
          font-weight: 700;
          color: var(--text-strong);
          transition: color 0.25s ease;
        }

        .t08 .faq-q:hover {
          color: var(--accent);
        }

        .t08 .faq-icon {
          flex: none;
          width: 26px;
          height: 26px;
          border-radius: 50%;
          border: 1px solid var(--line-strong);
          display: grid;
          place-items: center;
          position: relative;
          transition: transform 0.35s var(--ease-out), border-color 0.3s ease,
            background 0.3s ease;
        }

        .t08 .faq-icon::before,
        .t08 .faq-icon::after {
          content: "";
          position: absolute;
          background: currentColor;
          transition: transform 0.35s var(--ease-out);
        }

        .t08 .faq-icon::before {
          width: 10px;
          height: 1.6px;
        }

        .t08 .faq-icon::after {
          width: 1.6px;
          height: 10px;
        }

        .t08 .faq-item.is-open .faq-icon {
          background: var(--accent);
          border-color: var(--accent);
          color: #00110d;
          transform: rotate(180deg);
        }

        .t08 .faq-item.is-open .faq-icon::after {
          transform: scaleY(0);
        }

        .t08 .faq-a {
          max-height: 0;
          overflow: hidden;
          transition: max-height 0.45s var(--ease-out);
        }

        .t08 .faq-a-inner {
          padding: 0 24px 22px;
          font-size: 0.95rem;
          color: var(--text-dim);
          word-break: keep-all;
        }

        .t08 .faq-a-inner b {
          color: var(--text);
        }

        /* ==========================================================
           11. 푸터
           ========================================================== */
        .t08 .footer {
          padding: clamp(60px, 8vw, 90px) 0 40px;
        }

        .t08 .footer-top {
          display: grid;
          grid-template-columns: 1.4fr 1fr 1fr 1fr;
          gap: 36px;
          padding-bottom: 44px;
          border-bottom: 1px solid var(--line);
        }

        .t08 .footer-brand p {
          margin-top: 16px;
          font-size: 0.9rem;
          color: var(--text-dim);
          max-width: 300px;
          word-break: keep-all;
        }

        .t08 .footer h4 {
          font-size: 0.8rem;
          font-weight: 700;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          color: var(--text-dim);
          margin-bottom: 18px;
        }

        .t08 .footer ul {
          list-style: none;
          display: grid;
          gap: 12px;
        }

        .t08 .footer ul a {
          font-size: 0.92rem;
          color: var(--text);
          transition: color 0.25s ease;
        }

        .t08 .footer ul a:hover {
          color: var(--accent);
        }

        .t08 .footer-bottom {
          padding-top: 28px;
          display: flex;
          flex-wrap: wrap;
          justify-content: space-between;
          gap: 12px;
          font-size: 0.8rem;
          color: var(--text-dim);
        }

        .t08 .footer-bottom .legal {
          display: flex;
          gap: 18px;
        }

        .t08 .footer-bottom .legal a:hover {
          color: var(--text-strong);
        }

        /* ==========================================================
           12. 반응형
           ========================================================== */
        @media (max-width: 1024px) {
          .t08 .review-grid,
          .t08 .press-row {
            grid-template-columns: 1fr 1fr;
          }

          .t08 .press-row .press-quote:last-child {
            grid-column: 1 / -1;
          }

          .t08 .footer-top {
            grid-template-columns: 1fr 1fr;
          }
        }

        @media (max-width: 860px) {
          .t08 .nav-links,
          .t08 .nav-cta {
            display: none;
          }

          .t08 .hamburger {
            display: inline-flex;
          }

          .t08 .feature-grid {
            grid-template-columns: 1fr;
          }

          .t08 .feature-grid.swap .feature-copy {
            order: 0;
          }

          .t08 .buy-card {
            grid-template-columns: 1fr;
          }

          .t08 .faq-wrap {
            grid-template-columns: 1fr;
          }

          .t08 .proof-stats {
            grid-template-columns: 1fr 1fr;
          }

          .t08 .proof-stat:nth-child(3) {
            border-left: none;
          }

          .t08 .proof-stat:nth-child(n + 3) {
            border-top: 1px solid var(--line);
          }
        }

        @media (max-width: 560px) {
          .t08 .review-grid,
          .t08 .press-row {
            grid-template-columns: 1fr;
          }

          .t08 .spec-row {
            grid-template-columns: 1fr;
            gap: 10px;
          }

          .t08 .spec-value {
            justify-content: flex-start;
          }

          .t08 .mini-stats {
            grid-template-columns: 1fr;
          }

          .t08 .footer-top {
            grid-template-columns: 1fr;
          }

          .t08 .hero-actions .btn {
            width: 100%;
          }
        }

        /* ==========================================================
           13. 모션 최소화 설정 존중
           ========================================================== */
        @media (prefers-reduced-motion: reduce) {
          .t08,
          .t08 *,
          .t08 *::before,
          .t08 *::after {
            animation-duration: 0.01ms !important;
            animation-iteration-count: 1 !important;
            transition-duration: 0.01ms !important;
          }

          .t08 .reveal,
          .t08 .hero-entrance {
            opacity: 1 !important;
            transform: none !important;
          }

          .t08 .strip-track {
            animation: none !important;
            flex-wrap: wrap;
            width: 100%;
            justify-content: center;
          }
        }
      `}</style>

      {/* =========================== 내비게이션 =========================== */}
      <header className={`nav${isScrolled ? ' is-scrolled' : ''}`}>
        <div className="nav-inner">
          <a href="#t08-top" className="brand" aria-label="온음 홈으로" onClick={handleAnchor}>
            <BrandMark />
            온음 <span className="en">ONEUM</span>
          </a>

          <nav aria-label="주요 메뉴">
            <ul className="nav-links">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a href={link.href} onClick={handleAnchor}>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <a href="#t08-buy" className="nav-cta" onClick={handleAnchor}>
            구매하기
          </a>

          <button
            className="hamburger"
            aria-expanded={menuOpen}
            aria-controls="t08-mobile-menu"
            aria-label={menuOpen ? '메뉴 닫기' : '메뉴 열기'}
            onClick={() => setMenuOpen((v) => !v)}
          >
            <span className="hamburger-box">
              <span />
              <span />
              <span />
            </span>
          </button>
        </div>
      </header>

      {/* 모바일 메뉴 */}
      <div
        className={`mobile-menu${menuOpen ? ' is-open' : ''}`}
        id="t08-mobile-menu"
        aria-hidden={!menuOpen}
      >
        <ul>
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a href={link.href} onClick={handleMobileAnchor}>
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        <a href="#t08-buy" className="mobile-buy" onClick={handleMobileAnchor}>
          온음 에어로 구매하기 — ₩329,000
        </a>
      </div>

      <main>
        {/* =========================== 히어로 =========================== */}
        <section className="hero" aria-label="온음 에어로 소개">
          <div className="hero-bg" aria-hidden="true" />
          <div className="hero-grid-line" aria-hidden="true" />

          <p className="hero-eyebrow hero-entrance" style={{ '--hd': '0.05s' }}>
            <span className="dot" aria-hidden="true" />
            ONEUM AERO · 2026 NEW
          </p>

          <h1 className="hero-title hero-entrance" style={{ '--hd': '0.15s' }}>
            고요, 그 위에
            <strong>완전한 소리.</strong>
          </h1>

          <p className="hero-sub hero-entrance" style={{ '--hd': '0.3s' }}>
            온음 에어로. <b>11.6mm 듀얼 드라이버</b>와 <b>-48dB 액티브 노이즈 캔슬링</b>이 세상의
            소음을 지우고, 음악이 원래 있어야 할 자리를 되돌려 놓습니다. 당신의 귀에 닿는 첫
            소리부터, 다릅니다.
          </p>

          <div className="hero-actions hero-entrance" style={{ '--hd': '0.45s' }}>
            <a href="#t08-buy" className="btn btn-primary" onClick={handleAnchor}>
              지금 구매하기 — ₩329,000
            </a>
            <a href="#t08-sound" className="btn btn-ghost" onClick={handleAnchor}>
              기술 살펴보기
            </a>
          </div>

          <div className="hero-visual hero-entrance" style={{ '--hd': '0.6s' }}>
            <HeroVisual />
          </div>

          <p className="hero-scroll-hint hero-entrance" style={{ '--hd': '0.8s' }}>
            Scroll
          </p>
        </section>

        {/* =========================== 키워드 스트립 =========================== */}
        <div className="strip" aria-hidden="true">
          <div className="strip-track">
            {[...STRIP_ITEMS, ...STRIP_ITEMS].map((item, i) => (
              <span className="strip-item" key={`${item}-${i}`}>
                {item}
              </span>
            ))}
          </div>
        </div>

        {/* =========================== 피처 1: 사운드 =========================== */}
        <section className="feature" id="t08-sound">
          <div className="container feature-grid">
            <div className="feature-copy reveal reveal-left">
              <p className="eyebrow">Sound Architecture</p>
              <h2 className="section-title">
                드라이버가 아니라,
                <br />
                <span className="thin">공기를</span> 설계했습니다.
              </h2>
              <p className="body">
                온음의 사운드 철학은 하나입니다. "기기가 아니라 공간이 들리게 하라." 에어로의
                11.6mm 다이내믹 드라이버는 저역의 공기 흐름까지 계산한 듀얼 챔버 구조 위에서
                진동합니다. 여기에 초정밀 BA 트위터가 16kHz 이상의 초고역을 유리처럼 투명하게
                얹습니다.
              </p>
              <p className="body">
                결과는 숫자가 아니라 감각으로 옵니다. 첼로의 활이 현을 긁는 질감, 보컬이 숨을
                고르는 반 박자, 스튜디오 벽에서 되돌아오는 잔향까지 — 녹음실 의자에 앉아 있는
                것처럼.
              </p>

              <div className="mini-stats">
                <div className="mini-stat reveal" style={{ '--d': '0.1s' }}>
                  <div className="num">
                    <CountUp value={11.6} decimals={1} />
                    <span className="unit">mm</span>
                  </div>
                  <div className="label">듀얼 챔버 다이내믹 드라이버</div>
                </div>
                <div className="mini-stat reveal" style={{ '--d': '0.2s' }}>
                  <div className="num">
                    <CountUp value={40} />
                    <span className="unit">kHz</span>
                  </div>
                  <div className="label">하이레조 재생 대역 상한</div>
                </div>
              </div>
            </div>

            <div className="feature-visual reveal reveal-right">
              <SoundVisual />
            </div>
          </div>
        </section>

        {/* =========================== 피처 2: 노이즈 캔슬링 =========================== */}
        <section className="feature alt" id="t08-anc">
          <div className="container feature-grid swap">
            <div className="feature-copy reveal reveal-right">
              <p className="eyebrow">Adaptive ANC</p>
              <h2 className="section-title">
                세상의 볼륨을,
                <br />
                <span className="thin">당신이</span> 정합니다.
              </h2>
              <p className="body">
                지하철의 굉음, 카페의 소란, 비행기의 저주파 진동. 에어로의 6개 마이크는 초당 4만
                번 주변 소음을 스캔하고, 역위상 파동으로 최대 -48dB까지 지워냅니다. 버튼을
                누르는 순간, 세상이 한 뼘 물러납니다.
              </p>
              <p className="body">
                반대로 들어야 할 소리는 놓치지 않습니다. 주변음 모드는 안내 방송과 대화를
                자연스러운 톤으로 통과시키고, 음성 감지 기능은 당신이 말을 시작하면 자동으로
                음악을 낮춥니다.
              </p>

              <div className="mini-stats">
                <div className="mini-stat reveal" style={{ '--d': '0.1s' }}>
                  <div className="num">
                    -<CountUp value={48} />
                    <span className="unit">dB</span>
                  </div>
                  <div className="label">최대 소음 감쇠량</div>
                </div>
                <div className="mini-stat reveal" style={{ '--d': '0.2s' }}>
                  <div className="num">
                    <CountUp value={6} />
                    <span className="unit">개</span>
                  </div>
                  <div className="label">아웃워드 + 인워드 마이크</div>
                </div>
              </div>
            </div>

            <div className="feature-visual reveal reveal-left">
              <AncVisual />
            </div>
          </div>
        </section>

        {/* =========================== 피처 3: 공간 음향 =========================== */}
        <section className="feature" id="t08-spatial">
          <div className="container feature-grid">
            <div className="feature-copy reveal reveal-left">
              <p className="eyebrow">Spatial Audio</p>
              <h2 className="section-title">
                무대가 당신을 따라
                <br />
                <span className="thin">함께</span> 움직입니다.
              </h2>
              <p className="body">
                에어로에 내장된 자이로스코프와 가속도계는 머리의 움직임을 1도 단위로 추적합니다.
                고개를 돌려도 보컬은 화면 안, 그 자리에 남아 있습니다. 영화관 한가운데 앉은 것
                같은 다이내믹 헤드 트래킹 공간 음향.
              </p>
              <p className="body">
                개인 맞춤 프로파일은 한 걸음 더 나아갑니다. 스마트폰 카메라로 귀 형태를
                스캔하면, 당신의 귓바퀴에 맞춰 음장이 다시 계산됩니다. 같은 이어폰, 오직 당신만의
                소리.
              </p>

              <div className="mini-stats">
                <div className="mini-stat reveal" style={{ '--d': '0.1s' }}>
                  <div className="num">
                    <CountUp value={360} />
                    <span className="unit">°</span>
                  </div>
                  <div className="label">전방위 사운드 스테이지</div>
                </div>
                <div className="mini-stat reveal" style={{ '--d': '0.2s' }}>
                  <div className="num">
                    <CountUp value={48} />
                    <span className="unit">ms</span>
                  </div>
                  <div className="label">게임 모드 초저지연</div>
                </div>
              </div>
            </div>

            <div className="feature-visual reveal reveal-right">
              <SpatialVisual />
            </div>
          </div>
        </section>

        {/* =========================== 피처 4: 배터리 =========================== */}
        <section className="feature alt" id="t08-battery">
          <div className="container feature-grid swap">
            <div className="feature-copy reveal reveal-right">
              <p className="eyebrow">All-day Battery</p>
              <h2 className="section-title">
                아침의 첫 곡부터
                <br />
                <span className="thin">막차의 마지막 곡까지.</span>
              </h2>
              <p className="body">
                이어버드 단독 9시간, 케이스 포함 최대 36시간. 출근길 팟캐스트, 오후의 집중
                플레이리스트, 퇴근길 영화 한 편을 모두 담고도 배터리는 남아 있습니다. 충전
                걱정은 일정표에서 지우세요.
              </p>
              <p className="body">
                시간이 없을 땐 5분이면 충분합니다. 급속 충전 5분으로 2시간 재생, 케이스는 무선
                충전 패드에 올려두기만 하면 됩니다. 배터리 보호 알고리즘이 500회 충전 후에도
                초기 용량의 85%를 지켜냅니다.
              </p>

              <div className="mini-stats">
                <div className="mini-stat reveal" style={{ '--d': '0.1s' }}>
                  <div className="num">
                    <CountUp value={36} />
                    <span className="unit">시간</span>
                  </div>
                  <div className="label">케이스 포함 총 재생 시간</div>
                </div>
                <div className="mini-stat reveal" style={{ '--d': '0.2s' }}>
                  <div className="num">
                    <CountUp value={5} />
                    <span className="unit">분</span>
                  </div>
                  <div className="label">급속 충전 → 2시간 재생</div>
                </div>
              </div>
            </div>

            <div className="feature-visual reveal reveal-left">
              <BatteryVisual />
            </div>
          </div>
        </section>

        {/* =========================== 스펙 시퀀스 =========================== */}
        <section className="specs" id="t08-specs">
          <div className="container">
            <div className="specs-head reveal">
              <p className="eyebrow">Tech Specs</p>
              <h2 className="section-title">숫자로 증명하는 밀도.</h2>
              <p className="section-lead">
                스크롤할 때마다 하나씩 확인하세요. 광고 문구가 아니라, 측정 장비 위에서 검증된
                수치입니다.
              </p>
            </div>

            <div className="spec-list">
              {SPECS.map((spec, i) => (
                <div
                  className="spec-row reveal"
                  style={{ '--d': i === 0 ? '0s' : '0.08s' }}
                  key={spec.name}
                >
                  <div>
                    <div className="spec-name">{spec.name}</div>
                    <p className="spec-desc">{spec.desc}</p>
                  </div>
                  <div className="spec-value">
                    {spec.prefix}
                    <CountUp value={spec.count} decimals={spec.decimals} />
                    {spec.unit && <span className="unit">{spec.unit}</span>}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* =========================== 사회적 증거 =========================== */}
        <section className="proof" id="t08-reviews">
          <div className="container">
            <div className="reveal">
              <p className="eyebrow">Social Proof</p>
              <h2 className="section-title">
                먼저 들은 사람들의
                <br />
                <span className="thin">한결같은</span> 대답.
              </h2>
            </div>

            <div className="proof-stats">
              {PROOF_STATS.map((stat, i) => (
                <div className="proof-stat reveal" style={{ '--d': `${i * 0.1}s` }} key={stat.cap}>
                  <div className="big">
                    <CountUp value={stat.count} decimals={stat.decimals} comma={stat.comma} />
                    <span className="unit">{stat.unit}</span>
                  </div>
                  <p className="cap">{stat.cap}</p>
                </div>
              ))}
            </div>

            <div className="review-grid">
              {REVIEWS.map((review, i) => (
                <article className="review-card reveal" style={{ '--d': `${i * 0.12}s` }} key={review.name}>
                  <div className="stars" aria-label="별점 5점 만점에 5점">
                    ★★★★★
                  </div>
                  <p className="review-quote">{review.quote}</p>
                  <div className="reviewer">
                    <div className={`avatar${review.avatarClass ? ` ${review.avatarClass}` : ''}`} aria-hidden="true">
                      {review.initials}
                    </div>
                    <div>
                      <div className="name">{review.name}</div>
                      <div className="role">{review.role}</div>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            <div className="press-row">
              {PRESS.map((press, i) => (
                <blockquote className="press-quote reveal" style={{ '--d': `${i * 0.12}s` }} key={press.cite}>
                  <p>{press.quote}</p>
                  <cite>{press.cite}</cite>
                </blockquote>
              ))}
            </div>
          </div>
        </section>

        {/* =========================== 구매 CTA =========================== */}
        <section className="buy" id="t08-buy">
          <div className="container">
            <div className="buy-card reveal">
              <div>
                <p className="eyebrow">Buy ONEUM AERO</p>
                <h2 className="buy-title">
                  오늘 주문하면,
                  <br />
                  내일 저녁 <span className="accent-text">고요</span>가 도착합니다.
                </h2>
                <p className="buy-desc">
                  온음 공식 스토어 단독 혜택. 출시 기념 한정 수량으로 폼팁 풀 사이즈
                  키트(XS~XL)와 프리미엄 슬립 케이스를 함께 드립니다.
                </p>

                <div className="color-options">
                  <span className="label">색상</span>
                  {COLOR_OPTIONS.map((option, i) => (
                    <button
                      className={`swatch${colorIdx === i ? ' is-active' : ''}`}
                      style={{ '--c': option.swatch }}
                      aria-label={`색상 선택: ${option.name}`}
                      aria-pressed={colorIdx === i}
                      onClick={() => setColorIdx(i)}
                      key={option.name}
                    />
                  ))}
                  <span className="label">{COLOR_OPTIONS[colorIdx].name}</span>
                </div>

                <ul className="perk-list">
                  <li>구매 후 30일 이내 100% 환불 보장 — 이유를 묻지 않습니다</li>
                  <li>배터리 포함 2년 무상 보증 + 한쪽 분실 시 단품 구매 지원</li>
                  <li>전국 무료 배송 · 오후 2시 이전 주문 시 당일 출고</li>
                </ul>
              </div>

              <div className="price-box">
                <p className="price-old">정가 ₩389,000</p>
                <p className="price-now">
                  <span className="won">₩</span>329,000
                </p>
                <p className="price-note">출시 기념가 · 최대 6개월 무이자 할부</p>
                <a href="#t08-buy" className="btn btn-primary" onClick={handleAnchor}>
                  온음 에어로 주문하기
                </a>
                <p className="price-note" style={{ marginTop: '14px' }}>
                  재고 소진 시 혜택이 조기 종료될 수 있습니다.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* =========================== FAQ =========================== */}
        <section className="faq" id="t08-faq">
          <div className="container faq-wrap">
            <div className="reveal reveal-left">
              <p className="eyebrow">FAQ · 배송/교환</p>
              <h2 className="section-title">
                궁금한 점,
                <br />
                <span className="thin">미리</span> 답해 드립니다.
              </h2>
              <p className="section-lead">
                더 궁금한 것이 있다면 카카오톡 채널 @온음 또는 고객센터 1600-0000(평일
                9시~18시)으로 연락 주세요. 평균 응답 시간 7분을 지키고 있습니다.
              </p>
            </div>

            <div className="faq-list reveal reveal-right">
              {FAQS.map((faq, i) => (
                <div className={`faq-item${openFaq === i ? ' is-open' : ''}`} key={faq.q}>
                  <button
                    className="faq-q"
                    aria-expanded={openFaq === i}
                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  >
                    {faq.q}
                    <span className="faq-icon" aria-hidden="true" />
                  </button>
                  <div
                    className="faq-a"
                    ref={(el) => {
                      faqPanelRefs.current[i] = el;
                    }}
                  >
                    <div className="faq-a-inner">{faq.a}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* =========================== 푸터 =========================== */}
      <footer className="footer">
        <div className="container">
          <div className="footer-top">
            <div className="footer-brand">
              <a href="#t08-top" className="brand" aria-label="온음 홈으로" onClick={handleAnchor}>
                <BrandMark />
                온음 <span className="en">ONEUM</span>
              </a>
              <p>소리의 온도를 설계하는 서울의 오디오 브랜드. 온전한 음, 온음이 만듭니다.</p>
            </div>

            <div>
              <h4>제품</h4>
              <ul>
                <li><a href="#t08-sound" onClick={handleAnchor}>에어로</a></li>
                <li><a href="#t08-specs" onClick={handleAnchor}>기술 사양</a></li>
                <li><a href="#t08-buy" onClick={handleAnchor}>액세서리</a></li>
                <li><a href="#t08-buy" onClick={handleAnchor}>기업 구매</a></li>
              </ul>
            </div>

            <div>
              <h4>지원</h4>
              <ul>
                <li><a href="#t08-faq" onClick={handleAnchor}>자주 묻는 질문</a></li>
                <li><a href="#t08-faq" onClick={handleAnchor}>배송 · 교환 안내</a></li>
                <li><a href="#t08-faq" onClick={handleAnchor}>보증 정책</a></li>
                <li><a href="#t08-faq" onClick={handleAnchor}>펌웨어 업데이트</a></li>
              </ul>
            </div>

            <div>
              <h4>브랜드</h4>
              <ul>
                <li><a href="#t08-top" onClick={handleAnchor}>온음 스토리</a></li>
                <li><a href="#t08-reviews" onClick={handleAnchor}>리뷰 · 어워드</a></li>
                <li><a href="#t08-top" onClick={handleAnchor}>채용</a></li>
                <li><a href="#t08-top" onClick={handleAnchor}>뉴스룸</a></li>
              </ul>
            </div>
          </div>

          <div className="footer-bottom">
            <p>
              © 2026 ONEUM Audio Lab Inc. · 서울특별시 성동구 왕십리로 00 · 대표 한소리 · 이
              페이지는 데모용 템플릿입니다.
            </p>
            <div className="legal">
              <a href="#t08-top" onClick={handleAnchor}>개인정보처리방침</a>
              <a href="#t08-top" onClick={handleAnchor}>이용약관</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
