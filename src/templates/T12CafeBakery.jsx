// 템플릿: 온기제빵소 — 동네 베이커리 카페 랜딩페이지 / 용도: 소규모 베이커리·카페 홍보 / 메인 컬러: 크림 #faf3e7 + 브라운 #6b4a2e
import { useState, useEffect, useRef, useCallback } from 'react';

export const meta = {
  id: '12',
  name: '베이커리 카페',
  brand: '온기제빵소',
  category: '외식·숙박·여행',
  color: 'linear-gradient(135deg, #faf3e7 0%, #e8b04b 55%, #6b4a2e 100%)',
  concept: '크림+브라운 팔레트와 손그림 라인 SVG로 완성한 따뜻한 수공예 동네 빵집 무드',
};

/* ============================================================
   손그림 라인 드로잉 SVG 아이콘 모음
   ============================================================ */
const LogoBread = () => (
  <svg viewBox="0 0 32 32" fill="none" stroke="#faf3e7" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M6 14c-1.8-.6-3-2.1-2.9-4C3.2 7.6 5.4 6 8 6.4 8.8 4.4 11 3 13.5 3s4.7 1.4 5.5 3.4c2.6-.4 4.8 1.2 4.9 3.6.1 1.9-1.1 3.4-2.9 4" />
    <path d="M6 13.5V26c0 1.4 1.1 2.5 2.5 2.5h10c1.4 0 2.5-1.1 2.5-2.5V13.5" />
    <path d="M11 20.5c.8-1.2 2.2-1.2 3 0 .8 1.2 2.2 1.2 3 0" />
  </svg>
);

const CroissantIcon = () => (
  <svg viewBox="0 0 48 48" fill="none" stroke="#6b4a2e" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M8 30c-3-2-4-6-1.5-9 2-2.4 5-3 8-2 1.5-5 6-8.5 11-9.5" />
    <path d="M40 30c3-2 4-6 1.5-9-2-2.4-5-3-8-2-1.5-5-6-8.5-11-9.5" />
    <path d="M18 11c2-1 4-1.5 6-1.5s4 .5 6 1.5" />
    <path d="M7 30c2.5 5 9 8.5 17 8.5S38.5 35 41 30" />
    <path d="M17 14c-2.5 5-2.5 12 .5 18M31 14c2.5 5 2.5 12-.5 18" />
  </svg>
);

const LoafIcon = () => (
  <svg viewBox="0 0 48 48" fill="none" stroke="#6b4a2e" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M10 20c-2.6-.9-4.3-3.1-4.2-5.8.2-3.4 3.3-5.7 7-5.2C13.9 6.2 17 4.2 20.6 4.2s6.7 2 7.8 4.8c3.7-.5 6.8 1.8 7 5.2.1 2.7-1.6 4.9-4.2 5.8" />
    <path d="M10 19.5V37c0 2 1.6 3.6 3.6 3.6h14c2 0 3.6-1.6 3.6-3.6V19.5" />
    <path d="M16 29c1.2-1.7 3.2-1.7 4.4 0 1.2 1.7 3.2 1.7 4.4 0" />
  </svg>
);

const SaltBreadIcon = ({ steam = false }) => (
  <svg viewBox="0 0 48 48" fill="none" stroke="#6b4a2e" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <ellipse cx="24" cy="26" rx="17" ry="11" />
    <path d="M14 21c6-3 14-3 20 0" stroke="#c98a4b" />
    <g fill="#6b4a2e" stroke="none">
      <circle cx="19" cy="26" r="1.5" /><circle cx="25" cy="29" r="1.5" /><circle cx="30" cy="25" r="1.5" />
    </g>
    {steam && <path d="M24 15v-4M20 12l-1.5-2.5M28 12l1.5-2.5" stroke="#c98a4b" />}
  </svg>
);

const BaguetteIcon = () => (
  <svg viewBox="0 0 48 48" fill="none" stroke="#6b4a2e" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M9 36C19 26 29 16 39 9c2-1.4 4 .8 3 2.8C36 22 28 32 19 40c-3.4 3-8 1.6-9.4-1-1-2-1-2.4-.6-3z" />
    <path d="M18 28l4 4M24 22l4 4M30 16l4 4" stroke="#c98a4b" />
  </svg>
);

const CampagneIcon = () => (
  <svg viewBox="0 0 48 48" fill="none" stroke="#6b4a2e" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <circle cx="24" cy="24" r="16" />
    <path d="M14 19c3 8 17 8 20 0M17 30h2M24 32h2M30 29h2" stroke="#c98a4b" />
    <path d="M20 12c1.5-1.5 6.5-1.5 8 0" />
  </svg>
);

const CoffeeCupIcon = () => (
  <svg viewBox="0 0 48 48" fill="none" stroke="#6b4a2e" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M9 18h24v14a8 8 0 0 1-8 8H17a8 8 0 0 1-8-8V18z" />
    <path d="M33 21h3a5.5 5.5 0 0 1 0 11h-3" />
    <path d="M16 12c-2-2.5 2-4 0-6.5M26 12c-2-2.5 2-4 0-6.5" stroke="#c98a4b" />
  </svg>
);

const LatteIcon = () => (
  <svg viewBox="0 0 48 48" fill="none" stroke="#6b4a2e" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M14 8h20l-2.5 30a4 4 0 0 1-4 3.6h-7a4 4 0 0 1-4-3.6L14 8z" />
    <path d="M15 16h18" stroke="#c98a4b" />
    <path d="M20 24c1.3 1.6 6.7 1.6 8 0" stroke="#c98a4b" />
    <path d="M28 4l4 4" />
  </svg>
);

const StarIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 2l3 6.6 7 .8-5.2 4.8L18.2 21 12 17.4 5.8 21l1.4-6.8L2 9.4l7-.8z" />
  </svg>
);

const ChevronIcon = () => (
  <svg viewBox="0 0 16 16" fill="none" stroke="#4a3220" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
    <path d="M3 6l5 5 5-5" />
  </svg>
);

/* ============================================================
   콘텐츠 데이터
   ============================================================ */
const NAV_LINKS = [
  { href: '#t12-story', label: '이야기' },
  { href: '#t12-timetable', label: '빵 시간표' },
  { href: '#t12-menu', label: '메뉴' },
  { href: '#t12-space', label: '공간' },
  { href: '#t12-visit', label: '오시는 길' },
];

const TIMETABLE = [
  {
    time: '7:30', badge: '오픈런 인기', icon: <CroissantIcon />, delay: '1',
    name: '버터 크루아상 & 뺑오쇼콜라',
    desc: '하루의 시작. 결이 살아있는 페이스트리가 가장 먼저 나옵니다.',
  },
  {
    time: '9:00', badge: null, icon: <LoafIcon />, delay: '2',
    name: '우유 식빵 & 통밀 식빵',
    desc: '아침 식탁의 기본. 갓 나온 식빵은 자르지 않고 통째로 드리는 게 제일 맛있어요.',
  },
  {
    time: '11:00', badge: '완판 주의', icon: <SaltBreadIcon steam />, delay: '3',
    name: '소금빵 (시오빵)',
    desc: '버터가 녹아 바닥이 바삭한 그 빵. 1인 5개 한정, 11시 정각에 나옵니다.',
  },
  {
    time: '14:00', badge: null, icon: <BaguetteIcon />, delay: '4',
    name: '바게트 & 캄파뉴',
    desc: '저녁 식탁을 위한 하드계열. 겉은 노래하듯 바삭, 속은 쫀득하게.',
  },
];

const MENU_ITEMS = [
  {
    id: 'croissant', cat: 'bread', tag: 'BEST', tagClass: 'tag-best', icon: <CroissantIcon />, delay: '1',
    name: '온기 버터 크루아상',
    desc: '프랑스 AOP 발효버터를 27겹으로 접었습니다. 한 입 베어 물면 바사삭, 결 사이로 버터 향이 번져요.',
    price: '4,200원', unit: '1개',
  },
  {
    id: 'saltbread', cat: 'bread', tag: 'BEST', tagClass: 'tag-best', icon: <SaltBreadIcon />, delay: '2',
    name: '바닥 바삭 소금빵',
    desc: '홋카이도 버터를 통째로 말아 넣어 바닥은 튀긴 듯 바삭, 속은 촉촉. 게랑드 소금으로 마무리합니다.',
    price: '3,500원', unit: '1개 · 1인 5개 한정',
  },
  {
    id: 'campagne', cat: 'bread', tag: '천연발효', tagClass: '', icon: <CampagneIcon />, delay: '3',
    name: '앉은뱅이밀 캄파뉴',
    desc: '국산 앉은뱅이밀과 호밀을 넉넉히 넣고 24시간 발효했습니다. 은은한 산미와 구수함이 매력이에요.',
    price: '8,800원', unit: '1덩이 (약 600g)',
  },
  {
    id: 'milkloaf', cat: 'bread', tag: 'NEW', tagClass: 'tag-new', icon: <LoafIcon />, delay: '1',
    name: '우유 생식빵',
    desc: '물 대신 우유만으로 반죽했습니다. 결결이 찢어 먹으면 우유의 단맛이 그대로. 토스트 없이 드셔보세요.',
    price: '6,500원', unit: '1봉',
  },
  {
    id: 'handdrip', cat: 'drink', tag: 'BEST', tagClass: 'tag-best', icon: <CoffeeCupIcon />, delay: '2',
    name: '온기 브렌드 핸드드립',
    desc: '빵과 어울리도록 산미를 낮추고 고소함을 끌어올린 자가 로스팅 블렌드. 크루아상의 단짝입니다.',
    price: '5,000원', unit: 'HOT / ICE +500원',
  },
  {
    id: 'sesamelatte', cat: 'drink', tag: 'NEW', tagClass: 'tag-new', icon: <LatteIcon />, delay: '3',
    name: '흑임자 크림 라떼',
    desc: '직접 볶아 간 흑임자 크림을 우유 위에 소복하게. 고소한 맛이 캄파뉴와 놀랄 만큼 잘 어울려요.',
    price: '6,000원', unit: 'ICE ONLY',
  },
];

const REVIEWS = [
  {
    initial: '현', author: '박서현', date: '2026. 5. 14 · 단골 인증 32회 방문', delay: '1',
    text: '이사 오고 제일 잘한 일이 이 집 단골 된 거예요. 11시 소금빵은 진짜 알람 맞춰놓고 갑니다. 바닥이 과자처럼 바삭한데 속은 쫀득해서, 다른 데 소금빵은 이제 못 먹어요. 사장님이 늘 "오늘 발효가 잘 됐어요" 하고 웃으시는데 그 말이 괜히 든든합니다.',
  },
  {
    initial: '진', author: '이민진', date: '2026. 4. 2 · 네이버 영수증 리뷰', delay: '2',
    text: '아이가 밀가루 음식 먹으면 자주 더부룩해했는데, 여기 캄파뉴는 괜찮다고 해서 놀랐어요. 천연 발효 덕분인가 봐요. 주말 아침마다 캄파뉴 한 덩이랑 우유 생식빵 사는 게 우리 집 루틴이 됐습니다. 오픈 주방 구경하는 재미는 덤이에요.',
  },
  {
    initial: '우', author: '정태우', date: '2026. 6. 21 · 인스타그램 @morning.bread.log', delay: '3',
    text: '출근길에 크루아상 하나, 핸드드립 한 잔. 7시 반에 나오는 크루아상을 손에 쥐면 그날 하루는 이긴 기분입니다. 커피도 빵집 커피 수준이 아니에요. 산미 없는 고소한 블렌드라 페이스트리랑 정말 잘 맞아요. 테라스에서 강아지랑 쉬다 가기도 좋습니다.',
  },
];

const FAQS = [
  {
    q: '소금빵을 꼭 사고 싶어요. 예약이 되나요?', delay: '1',
    a: '소금빵은 갓 나온 맛을 지키기 위해 예약을 받지 않고 11시 정각에 선착순으로 판매합니다(1인 5개 한정). 대신 매일 아침 인스타그램 스토리로 그날의 생산 수량을 미리 알려드리니 참고해 주세요. 단체 주문(20개 이상)은 예외적으로 3일 전 전화 예약이 가능합니다.',
  },
  {
    q: '빵이 다 팔리면 일찍 닫나요?', delay: '2',
    a: '카페 공간은 영업시간 내내 열려 있어요. 다만 빵은 준비한 수량이 소진되면 그날 판매가 끝납니다. 보통 인기 품목은 저녁 6시 전후로 마감되고, 17시에 나오는 마지막 크루아상이 그날의 막차입니다. 허탕을 피하시려면 방문 전 인스타그램 스토리를 확인해 주세요.',
  },
  {
    q: '유제품·견과 알레르기가 있는데 먹을 수 있는 빵이 있나요?', delay: '3',
    a: '바게트와 캄파뉴는 밀가루·물·소금·발효종만으로 만들어 유제품이 들어가지 않습니다. 다만 한 주방에서 버터·우유·견과류를 함께 다루기 때문에 미량 혼입 가능성은 있어요. 전 제품의 성분표를 계산대 옆에 비치해 두었으니, 심한 알레르기가 있으시면 꼭 직원에게 먼저 말씀해 주세요.',
  },
  {
    q: '반려견과 함께 가도 되나요?', delay: '4',
    a: '네, 안뜰 테라스석에서 반려견 동반이 가능합니다. 물그릇과 리드줄 고리를 준비해 두었어요. 실내는 식품위생 기준상 어렵다는 점 양해 부탁드립니다. 테라스는 별도 예약 없이 선착순으로 이용하실 수 있어요.',
  },
  {
    q: '베이킹 클래스는 어떻게 신청하나요?', delay: '4',
    a: '매주 토요일 오전 10시, 소금빵 또는 크루아상 클래스가 번갈아 열립니다(2시간, 55,000원, 재료비 포함). 전화(02-1234-5678) 또는 인스타그램 DM으로 신청하시면 되고, 2인 이상 모이면 개강해요. 만든 빵은 전부 포장해 가실 수 있고, 온기 브렌드 커피 한 잔이 함께 제공됩니다.',
  },
];

/* ============================================================
   스코프 스타일 (.t12 하위로만 적용)
   ============================================================ */
const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Gowun+Dodum&display=swap');

/* ---------- 0. 디자인 토큰 ---------- */
.t12{
  --cream:        #faf3e7;
  --cream-soft:   #fdf9f1;
  --cream-deep:   #f3e7d3;
  --cream-line:   #e8d9c0;
  --brown:        #6b4a2e;
  --brown-deep:   #4a3220;
  --brown-ink:    #3a2717;
  --brown-soft:   #8a6a4b;
  --butter:       #e8b04b;
  --butter-deep:  #b57f1f;
  --crust:        #c98a4b;
  --leaf:         #7a8450;
  --white:        #fffdf9;

  --fs-xs:   0.8rem;
  --fs-sm:   0.9rem;
  --fs-base: 1rem;
  --fs-md:   1.125rem;
  --fs-lg:   1.375rem;
  --fs-xl:   1.75rem;
  --fs-2xl:  2.25rem;
  --fs-3xl:  clamp(2.4rem, 5.5vw, 3.6rem);

  --sp-1: 0.25rem;
  --sp-2: 0.5rem;
  --sp-3: 0.75rem;
  --sp-4: 1rem;
  --sp-5: 1.5rem;
  --sp-6: 2rem;
  --sp-7: 3rem;
  --sp-8: 4.5rem;
  --sp-9: 6.5rem;

  --r-sm: 14px;
  --r-md: 22px;
  --r-lg: 32px;
  --r-xl: 44px;
  --r-full: 999px;

  --shadow-soft: 0 6px 24px rgba(107, 74, 46, 0.10);
  --shadow-hover: 0 14px 36px rgba(107, 74, 46, 0.16);

  --font-body: "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont,
               "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif;
  --font-display: "Gowun Dodum", "Pretendard Variable", Pretendard, -apple-system,
               "Apple SD Gothic Neo", "Noto Sans KR", sans-serif;

  --nav-h: 72px;
}

/* ---------- 1. 리셋 & 베이스 (스코프) ---------- */
.t12, .t12 *, .t12 *::before, .t12 *::after{ box-sizing:border-box; margin:0; padding:0; }
.t12{
  font-family:var(--font-body);
  font-size:var(--fs-base);
  line-height:1.7;
  color:var(--brown-deep);
  background:var(--cream);
  overflow-x:hidden;
  -webkit-font-smoothing:antialiased;
  word-break:keep-all;
}
.t12 img, .t12 svg{ max-width:100%; display:block; }
.t12 a{ color:inherit; text-decoration:none; }
.t12 ul, .t12 ol{ list-style:none; }
.t12 button{ font-family:inherit; cursor:pointer; border:none; background:none; color:inherit; }
.t12 ::selection{ background:var(--butter); color:var(--brown-ink); }
.t12 section[id]{ scroll-margin-top:calc(var(--nav-h) + 12px); }

.t12 .container{
  width:min(1120px, 100% - clamp(2rem, 6vw, 4rem));
  margin-inline:auto;
}

/* 스크롤 등장 애니메이션 기본 상태 */
.t12 .reveal{
  opacity:0;
  transform:translateY(28px);
  transition:opacity .7s cubic-bezier(.22,.61,.36,1), transform .7s cubic-bezier(.22,.61,.36,1);
}
.t12 .reveal.is-visible{ opacity:1; transform:none; }
.t12 .reveal[data-delay="1"]{ transition-delay:.1s; }
.t12 .reveal[data-delay="2"]{ transition-delay:.2s; }
.t12 .reveal[data-delay="3"]{ transition-delay:.3s; }
.t12 .reveal[data-delay="4"]{ transition-delay:.4s; }

/* ---------- 2. 공통 타이포 & 섹션 헤더 ---------- */
.t12 .section{ padding-block:var(--sp-9); position:relative; }
.t12 .section--tint{ background:var(--cream-soft); }
.t12 .section-head{ text-align:center; max-width:620px; margin:0 auto var(--sp-8); }
.t12 .eyebrow{
  display:inline-flex; align-items:center; gap:var(--sp-2);
  font-size:var(--fs-sm); font-weight:700; letter-spacing:.12em;
  color:var(--crust); text-transform:uppercase;
  margin-bottom:var(--sp-4);
}
.t12 .eyebrow::before, .t12 .eyebrow::after{
  content:""; width:26px; height:2px; border-radius:2px;
  background:var(--cream-line);
}
.t12 .section-title{
  font-family:var(--font-display);
  font-size:var(--fs-2xl); line-height:1.35;
  color:var(--brown-ink); font-weight:400;
}
.t12 .section-desc{ margin-top:var(--sp-4); color:var(--brown-soft); font-size:var(--fs-md); }

/* ---------- 3. 고정 내비게이션 ---------- */
.t12 .site-header{
  position:fixed; inset:0 0 auto 0; z-index:100;
  height:var(--nav-h);
  background:rgba(250,243,231,.88);
  backdrop-filter:blur(12px);
  -webkit-backdrop-filter:blur(12px);
  border-bottom:1px solid transparent;
  transition:border-color .3s, box-shadow .3s;
}
.t12 .site-header.is-scrolled{
  border-bottom-color:var(--cream-line);
  box-shadow:0 4px 20px rgba(107,74,46,.07);
}
.t12 .nav-inner{
  height:var(--nav-h);
  display:flex; align-items:center; justify-content:space-between; gap:var(--sp-4);
}
.t12 .brand{
  display:flex; align-items:center; gap:var(--sp-3);
  font-family:var(--font-display); font-size:var(--fs-lg); color:var(--brown-ink);
}
.t12 .brand-mark{
  width:44px; height:44px; flex:none;
  display:grid; place-items:center;
  background:var(--brown); border-radius:var(--r-sm);
  transform:rotate(-4deg);
  transition:transform .35s cubic-bezier(.34,1.56,.64,1);
}
.t12 .brand:hover .brand-mark{ transform:rotate(4deg) scale(1.06); }
.t12 .brand-mark svg{ width:26px; height:26px; }
.t12 .nav-links{ display:flex; align-items:center; gap:var(--sp-5); }
.t12 .nav-links a{
  font-size:var(--fs-sm); font-weight:600; color:var(--brown);
  padding:var(--sp-2) var(--sp-2); position:relative;
}
.t12 .nav-links a::after{
  content:""; position:absolute; left:50%; bottom:0;
  width:0; height:2px; border-radius:2px; background:var(--butter);
  transform:translateX(-50%);
  transition:width .3s ease;
}
.t12 .nav-links a:hover::after{ width:70%; }
.t12 .nav-cta{
  display:inline-flex; align-items:center; gap:var(--sp-2);
  background:var(--brown); color:var(--cream) !important;
  padding:var(--sp-2) var(--sp-5) !important;
  border-radius:var(--r-full);
  transition:background .25s, transform .25s;
}
.t12 .nav-cta:hover{ background:var(--brown-deep); transform:translateY(-2px); }
.t12 .nav-cta::after{ display:none; }

/* 햄버거 버튼 */
.t12 .hamburger{
  display:none;
  width:46px; height:46px;
  border-radius:var(--r-sm);
  background:var(--cream-deep);
  position:relative; z-index:110;
}
.t12 .hamburger span{
  display:block; width:20px; height:2px; margin:5px auto;
  background:var(--brown-deep); border-radius:2px;
  transition:transform .3s ease, opacity .3s ease;
}
.t12 .hamburger[aria-expanded="true"] span:nth-child(1){ transform:translateY(7px) rotate(45deg); }
.t12 .hamburger[aria-expanded="true"] span:nth-child(2){ opacity:0; }
.t12 .hamburger[aria-expanded="true"] span:nth-child(3){ transform:translateY(-7px) rotate(-45deg); }

/* ---------- 4. 히어로 ---------- */
.t12 .hero{
  min-height:100svh;
  padding-top:calc(var(--nav-h) + var(--sp-7));
  padding-bottom:var(--sp-8);
  display:flex; align-items:center;
  position:relative; overflow:hidden;
  background:
    radial-gradient(ellipse 60% 46% at 82% 8%, rgba(232,176,75,.16), transparent 70%),
    radial-gradient(ellipse 46% 40% at 8% 92%, rgba(201,138,75,.12), transparent 70%),
    var(--cream);
}
.t12 .hero-inner{
  display:grid; grid-template-columns:minmax(0,1.05fr) minmax(0,.95fr);
  gap:clamp(var(--sp-6), 5vw, var(--sp-8));
  align-items:center; width:100%;
}
.t12 .hero-badge{
  display:inline-flex; align-items:center; gap:var(--sp-2);
  background:var(--white); border:1.5px solid var(--cream-line);
  padding:var(--sp-2) var(--sp-4); border-radius:var(--r-full);
  font-size:var(--fs-sm); font-weight:700; color:var(--brown);
  box-shadow:var(--shadow-soft);
  animation:t12HeroFloatIn .8s cubic-bezier(.22,.61,.36,1) both;
}
.t12 .hero-badge .dot{
  width:9px; height:9px; border-radius:50%;
  background:var(--leaf);
  animation:t12PulseDot 2.2s ease-in-out infinite;
}
.t12 .hero-title{
  font-family:var(--font-display);
  font-size:var(--fs-3xl); line-height:1.3; font-weight:400;
  color:var(--brown-ink);
  margin-top:var(--sp-5);
  animation:t12HeroFloatIn .8s .12s cubic-bezier(.22,.61,.36,1) both;
}
.t12 .hero-title em{
  font-style:normal; position:relative; white-space:nowrap;
  color:var(--brown);
}
.t12 .hero-title em::after{
  content:""; position:absolute; left:-2%; right:-2%; bottom:.08em;
  height:.42em; z-index:-1; border-radius:6px;
  background:linear-gradient(90deg, rgba(232,176,75,.55), rgba(232,176,75,.28));
  transform:scaleX(0); transform-origin:left;
  animation:t12UnderlinePaint .7s .8s cubic-bezier(.22,.61,.36,1) forwards;
}
.t12 .hero-lead{
  margin-top:var(--sp-5); font-size:var(--fs-md);
  color:var(--brown-soft); max-width:34em;
  animation:t12HeroFloatIn .8s .24s cubic-bezier(.22,.61,.36,1) both;
}
.t12 .hero-actions{
  margin-top:var(--sp-6);
  display:flex; flex-wrap:wrap; gap:var(--sp-3);
  animation:t12HeroFloatIn .8s .36s cubic-bezier(.22,.61,.36,1) both;
}
.t12 .btn{
  display:inline-flex; align-items:center; justify-content:center; gap:var(--sp-2);
  padding:.95rem 1.9rem; border-radius:var(--r-full);
  font-size:var(--fs-base); font-weight:700;
  transition:transform .25s cubic-bezier(.34,1.56,.64,1), box-shadow .25s, background .25s;
}
.t12 .btn-primary{
  background:var(--brown); color:var(--cream);
  box-shadow:0 8px 22px rgba(107,74,46,.28);
}
.t12 .btn-primary:hover{ background:var(--brown-deep); transform:translateY(-3px); box-shadow:0 14px 30px rgba(107,74,46,.32); }
.t12 .btn-ghost{
  background:var(--white); color:var(--brown);
  border:1.5px solid var(--cream-line);
}
.t12 .btn-ghost:hover{ transform:translateY(-3px); box-shadow:var(--shadow-soft); border-color:var(--crust); }
.t12 .hero-meta{
  margin-top:var(--sp-6);
  display:flex; flex-wrap:wrap; gap:var(--sp-5);
  font-size:var(--fs-sm); color:var(--brown-soft);
  animation:t12HeroFloatIn .8s .48s cubic-bezier(.22,.61,.36,1) both;
}
.t12 .hero-meta strong{ display:block; font-size:var(--fs-lg); color:var(--brown-ink); font-family:var(--font-display); font-weight:400; }

/* 히어로 오른쪽 — 손그림 오븐 일러스트 무대 */
.t12 .hero-visual{ position:relative; display:grid; place-items:center; }
.t12 .hero-plate{
  width:min(440px, 88%); aspect-ratio:1;
  background:var(--white);
  border:1.5px solid var(--cream-line);
  border-radius:46% 54% 52% 48% / 50% 46% 54% 50%;
  box-shadow:var(--shadow-soft);
  display:grid; place-items:center;
  animation:t12BlobMorph 12s ease-in-out infinite alternate;
}
.t12 .hero-plate svg{ width:72%; height:auto; }
.t12 .float-chip{
  position:absolute;
  background:var(--white); border:1.5px solid var(--cream-line);
  border-radius:var(--r-md); box-shadow:var(--shadow-soft);
  padding:var(--sp-3) var(--sp-4);
  display:flex; align-items:center; gap:var(--sp-3);
  font-size:var(--fs-xs); font-weight:700; color:var(--brown);
  animation:t12ChipFloat 5.5s ease-in-out infinite;
}
.t12 .float-chip svg{ width:30px; height:30px; flex:none; }
.t12 .float-chip small{ display:block; font-weight:500; color:var(--brown-soft); }
.t12 .chip-1{ top:6%; left:-2%; animation-delay:.2s; }
.t12 .chip-2{ bottom:14%; right:-3%; animation-delay:1.4s; }
.t12 .chip-3{ bottom:-3%; left:12%; animation-delay:2.6s; }

/* 김(스팀) 라인 애니메이션 */
.t12 .steam path{
  stroke-dasharray:40;
  stroke-dashoffset:40;
  animation:t12SteamRise 2.8s ease-in-out infinite;
}
.t12 .steam path:nth-child(2){ animation-delay:.6s; }
.t12 .steam path:nth-child(3){ animation-delay:1.2s; }

@keyframes t12HeroFloatIn{
  from{ opacity:0; transform:translateY(26px); }
  to{ opacity:1; transform:none; }
}
@keyframes t12UnderlinePaint{ to{ transform:scaleX(1); } }
@keyframes t12PulseDot{
  0%,100%{ box-shadow:0 0 0 0 rgba(122,132,80,.45); }
  50%{ box-shadow:0 0 0 6px rgba(122,132,80,0); }
}
@keyframes t12BlobMorph{
  0%{ border-radius:46% 54% 52% 48% / 50% 46% 54% 50%; }
  50%{ border-radius:52% 48% 46% 54% / 46% 54% 50% 50%; }
  100%{ border-radius:48% 52% 54% 46% / 54% 50% 46% 54%; }
}
@keyframes t12ChipFloat{
  0%,100%{ transform:translateY(0); }
  50%{ transform:translateY(-12px); }
}
@keyframes t12SteamRise{
  0%{ stroke-dashoffset:40; opacity:0; }
  25%{ opacity:.9; }
  70%{ stroke-dashoffset:0; opacity:.9; }
  100%{ stroke-dashoffset:0; opacity:0; }
}

/* 히어로 하단 물결 구분선 */
.t12 .hero-wave{
  position:absolute; left:0; right:0; bottom:-1px;
  line-height:0; pointer-events:none;
}
.t12 .hero-wave svg{ width:100%; height:60px; display:block; }

/* ---------- 5. 베이커의 이야기 ---------- */
.t12 .story-grid{
  display:grid; grid-template-columns:minmax(0,.9fr) minmax(0,1.1fr);
  gap:clamp(var(--sp-6), 5vw, var(--sp-8));
  align-items:center;
}
.t12 .story-visual{
  background:var(--cream-deep);
  border-radius:var(--r-xl);
  padding:clamp(var(--sp-6), 4vw, var(--sp-8));
  display:grid; place-items:center;
  position:relative; overflow:hidden;
}
.t12 .story-visual::before{
  content:""; position:absolute; inset:14px;
  border:2px dashed rgba(107,74,46,.25);
  border-radius:calc(var(--r-xl) - 12px);
}
.t12 .story-visual svg{ width:min(320px, 80%); position:relative; }
.t12 .story-copy h3{
  font-family:var(--font-display); font-weight:400;
  font-size:var(--fs-xl); color:var(--brown-ink);
  margin-bottom:var(--sp-4); line-height:1.4;
}
.t12 .story-copy p{ color:var(--brown-soft); margin-bottom:var(--sp-4); }
.t12 .story-copy blockquote{
  margin-block:var(--sp-5);
  padding:var(--sp-4) var(--sp-5);
  background:var(--white);
  border-left:4px solid var(--butter);
  border-radius:var(--r-sm);
  font-family:var(--font-display);
  font-size:var(--fs-md); color:var(--brown);
  box-shadow:var(--shadow-soft);
}
.t12 .story-points{ display:grid; gap:var(--sp-3); margin-top:var(--sp-5); }
.t12 .story-points li{
  display:flex; align-items:flex-start; gap:var(--sp-3);
  font-size:var(--fs-sm); color:var(--brown);
}
.t12 .story-points .tick{
  flex:none; width:26px; height:26px; margin-top:2px;
  border-radius:50%; background:var(--cream-deep);
  display:grid; place-items:center;
  color:var(--brown); font-weight:800; font-size:.75rem;
}

/* ---------- 6. 오늘의 빵 나오는 시간표 ---------- */
.t12 .timetable{
  display:grid; grid-template-columns:repeat(4, 1fr);
  gap:var(--sp-4);
}
.t12 .time-card{
  background:var(--white);
  border:1.5px solid var(--cream-line);
  border-radius:var(--r-lg);
  padding:var(--sp-5);
  text-align:center;
  position:relative;
  transition:transform .3s cubic-bezier(.34,1.56,.64,1), box-shadow .3s, border-color .3s;
}
.t12 .time-card:hover{
  transform:translateY(-8px) rotate(-1deg);
  box-shadow:var(--shadow-hover);
  border-color:var(--butter);
}
.t12 .time-card .clock{
  display:inline-block;
  font-family:var(--font-display);
  font-size:var(--fs-lg); color:var(--white);
  background:var(--brown);
  padding:var(--sp-1) var(--sp-4);
  border-radius:var(--r-full);
  margin-bottom:var(--sp-4);
  transform:rotate(-2deg);
}
.t12 .time-card:nth-child(even) .clock{ transform:rotate(2deg); background:var(--crust); }
.t12 .time-card .bread-icon{
  width:74px; height:74px; margin:0 auto var(--sp-3);
  display:grid; place-items:center;
  background:var(--cream); border-radius:50%;
}
.t12 .time-card .bread-icon svg{ width:46px; height:46px; transition:transform .35s cubic-bezier(.34,1.56,.64,1); }
.t12 .time-card:hover .bread-icon svg{ transform:scale(1.15) rotate(-6deg); }
.t12 .time-card h3{ font-size:var(--fs-md); color:var(--brown-ink); font-weight:800; }
.t12 .time-card p{ font-size:var(--fs-sm); color:var(--brown-soft); margin-top:var(--sp-2); }
.t12 .time-card .badge-hot{
  position:absolute; top:14px; right:14px;
  font-size:.7rem; font-weight:800; letter-spacing:.06em;
  color:var(--butter-deep); background:rgba(232,176,75,.18);
  padding:3px 10px; border-radius:var(--r-full);
}
.t12 .timetable-note{
  margin-top:var(--sp-5); text-align:center;
  font-size:var(--fs-sm); color:var(--brown-soft);
}
.t12 .timetable-note strong{ color:var(--brown); }

/* ---------- 7. 시그니처 메뉴 그리드 ---------- */
.t12 .menu-tabs{
  display:flex; justify-content:center; gap:var(--sp-2);
  margin-bottom:var(--sp-6); flex-wrap:wrap;
}
.t12 .menu-tab{
  padding:var(--sp-2) var(--sp-5);
  border-radius:var(--r-full);
  border:1.5px solid var(--cream-line);
  background:var(--white);
  font-size:var(--fs-sm); font-weight:700; color:var(--brown-soft);
  transition:all .25s;
}
.t12 .menu-tab:hover{ border-color:var(--crust); color:var(--brown); }
.t12 .menu-tab.is-active{ background:var(--brown); border-color:var(--brown); color:var(--cream); }
.t12 .menu-grid{
  display:grid; grid-template-columns:repeat(3, 1fr);
  gap:var(--sp-4);
}
.t12 .menu-card{
  background:var(--white);
  border:1.5px solid var(--cream-line);
  border-radius:var(--r-lg);
  padding:var(--sp-5);
  display:flex; flex-direction:column; gap:var(--sp-3);
  transition:transform .3s cubic-bezier(.34,1.56,.64,1), box-shadow .3s;
}
.t12 .menu-card:hover{ transform:translateY(-6px); box-shadow:var(--shadow-hover); }
.t12 .menu-card-top{ display:flex; align-items:center; justify-content:space-between; gap:var(--sp-3); }
.t12 .menu-icon{
  width:64px; height:64px; flex:none;
  background:var(--cream); border-radius:var(--r-md);
  display:grid; place-items:center;
  transform:rotate(-3deg);
  transition:transform .35s cubic-bezier(.34,1.56,.64,1);
}
.t12 .menu-card:hover .menu-icon{ transform:rotate(3deg) scale(1.08); }
.t12 .menu-icon svg{ width:40px; height:40px; }
.t12 .menu-tag{
  font-size:.7rem; font-weight:800; letter-spacing:.08em;
  padding:4px 12px; border-radius:var(--r-full);
  background:rgba(122,132,80,.15); color:#5a6338;
}
.t12 .menu-tag.tag-best{ background:rgba(232,176,75,.2); color:var(--butter-deep); }
.t12 .menu-tag.tag-new{ background:rgba(201,138,75,.16); color:#a05f22; }
.t12 .menu-card h3{ font-size:var(--fs-md); color:var(--brown-ink); font-weight:800; }
.t12 .menu-card .desc{ font-size:var(--fs-sm); color:var(--brown-soft); flex:1; }
.t12 .menu-card .price-row{
  display:flex; align-items:baseline; justify-content:space-between;
  padding-top:var(--sp-3);
  border-top:1.5px dashed var(--cream-line);
}
.t12 .menu-card .price{
  font-family:var(--font-display);
  font-size:var(--fs-lg); color:var(--brown);
}
.t12 .menu-card .unit{ font-size:var(--fs-xs); color:var(--brown-soft); }

/* ---------- 8. 공간 소개 ---------- */
.t12 .space-grid{
  display:grid; grid-template-columns:repeat(3, 1fr);
  gap:var(--sp-4);
}
.t12 .space-card{
  border-radius:var(--r-lg);
  padding:var(--sp-6);
  min-height:300px;
  display:flex; flex-direction:column; justify-content:flex-end;
  position:relative; overflow:hidden;
  border:1.5px solid var(--cream-line);
  transition:transform .3s, box-shadow .3s;
}
.t12 .space-card:hover{ transform:translateY(-6px); box-shadow:var(--shadow-hover); }
.t12 .space-card:nth-child(1){ background:linear-gradient(160deg, #f7ead3 0%, #efd9b4 100%); }
.t12 .space-card:nth-child(2){ background:linear-gradient(160deg, #f3e2cd 0%, #e6c9a4 100%); }
.t12 .space-card:nth-child(3){ background:linear-gradient(160deg, #efe6d6 0%, #ddd0b8 100%); }
.t12 .space-card .space-illust{
  position:absolute; top:var(--sp-5); right:var(--sp-5);
  width:88px; height:88px; opacity:.9;
  transition:transform .4s cubic-bezier(.34,1.56,.64,1);
}
.t12 .space-card:hover .space-illust{ transform:rotate(-8deg) scale(1.1); }
.t12 .space-card h3{
  font-family:var(--font-display); font-weight:400;
  font-size:var(--fs-lg); color:var(--brown-ink);
  margin-bottom:var(--sp-2);
}
.t12 .space-card p{ font-size:var(--fs-sm); color:var(--brown); }

/* ---------- 9. 후기 ---------- */
.t12 .review-grid{
  display:grid; grid-template-columns:repeat(3, 1fr);
  gap:var(--sp-4); align-items:start;
}
.t12 .review-card{
  background:var(--white);
  border:1.5px solid var(--cream-line);
  border-radius:var(--r-lg);
  padding:var(--sp-6);
  position:relative;
  transition:transform .3s, box-shadow .3s;
}
.t12 .review-card:hover{ transform:translateY(-6px) rotate(.6deg); box-shadow:var(--shadow-hover); }
.t12 .review-card:nth-child(2){ margin-top:var(--sp-5); }
.t12 .review-card::before{
  content:"\\201C";
  position:absolute; top:6px; left:22px;
  font-family:var(--font-display);
  font-size:4.5rem; line-height:1; color:var(--cream-deep);
}
.t12 .review-stars{
  display:flex; gap:3px; margin-bottom:var(--sp-3);
  color:var(--butter); position:relative;
}
.t12 .review-stars svg{ width:18px; height:18px; }
.t12 .review-text{ font-size:var(--fs-sm); color:var(--brown); position:relative; }
.t12 .review-meta{
  margin-top:var(--sp-4); padding-top:var(--sp-4);
  border-top:1.5px dashed var(--cream-line);
  display:flex; align-items:center; gap:var(--sp-3);
}
.t12 .review-avatar{
  width:44px; height:44px; flex:none; border-radius:50%;
  display:grid; place-items:center;
  font-family:var(--font-display); font-size:var(--fs-md); color:var(--white);
}
.t12 .review-card:nth-child(1) .review-avatar{ background:var(--crust); }
.t12 .review-card:nth-child(2) .review-avatar{ background:var(--leaf); }
.t12 .review-card:nth-child(3) .review-avatar{ background:var(--brown-soft); }
.t12 .review-meta strong{ display:block; font-size:var(--fs-sm); color:var(--brown-ink); }
.t12 .review-meta span{ font-size:var(--fs-xs); color:var(--brown-soft); }

/* ---------- 10. 방문/예약 CTA ---------- */
.t12 .cta-band{
  background:var(--brown);
  border-radius:var(--r-xl);
  padding:clamp(var(--sp-6), 5vw, var(--sp-8));
  color:var(--cream);
  position:relative; overflow:hidden;
}
.t12 .cta-band::before{
  content:""; position:absolute; inset:0;
  background:
    radial-gradient(ellipse 50% 60% at 90% 0%, rgba(232,176,75,.22), transparent 65%),
    radial-gradient(ellipse 40% 50% at 4% 100%, rgba(255,255,255,.06), transparent 60%);
}
.t12 .cta-grid{
  position:relative;
  display:grid; grid-template-columns:minmax(0,1.2fr) minmax(0,.8fr);
  gap:var(--sp-7); align-items:center;
}
.t12 .cta-grid h2{
  font-family:var(--font-display); font-weight:400;
  font-size:var(--fs-2xl); line-height:1.4; color:var(--white);
}
.t12 .cta-grid .cta-sub{ margin-top:var(--sp-4); color:#e9dbc6; font-size:var(--fs-md); }
.t12 .cta-list{ margin-top:var(--sp-5); display:grid; gap:var(--sp-2); }
.t12 .cta-list li{
  display:flex; gap:var(--sp-3); align-items:baseline;
  font-size:var(--fs-sm); color:#f0e5d2;
}
.t12 .cta-list .k{
  flex:none; width:92px; font-weight:800; color:var(--butter);
}
.t12 .cta-panel{
  background:rgba(255,253,249,.08);
  border:1.5px solid rgba(250,243,231,.22);
  border-radius:var(--r-lg);
  padding:var(--sp-6);
  backdrop-filter:blur(4px);
}
.t12 .cta-panel h3{
  font-family:var(--font-display); font-weight:400;
  font-size:var(--fs-lg); color:var(--white); margin-bottom:var(--sp-4);
}
.t12 .cta-price-row{
  display:flex; justify-content:space-between; align-items:baseline;
  padding-block:var(--sp-3);
  border-bottom:1px dashed rgba(250,243,231,.25);
  font-size:var(--fs-sm); color:#eee1cb;
}
.t12 .cta-price-row strong{ font-family:var(--font-display); font-weight:400; font-size:var(--fs-md); color:var(--butter); }
.t12 .btn-cream{
  width:100%; margin-top:var(--sp-5);
  background:var(--cream); color:var(--brown-deep);
  box-shadow:0 8px 24px rgba(0,0,0,.22);
}
.t12 .btn-cream:hover{ background:var(--white); transform:translateY(-3px); }
.t12 .cta-panel .tel{
  margin-top:var(--sp-3); text-align:center;
  font-size:var(--fs-xs); color:#d9c9ae;
}
.t12 .cta-panel .tel a{ font-weight:800; color:var(--cream); text-decoration:underline; text-underline-offset:3px; }

/* ---------- 11. 위치 · 영업시간 ---------- */
.t12 .visit-grid{
  display:grid; grid-template-columns:minmax(0,1fr) minmax(0,1fr);
  gap:var(--sp-6); align-items:stretch;
}
.t12 .map-card{
  background:linear-gradient(150deg, #f2e8d5, #e9dcc2);
  border:1.5px solid var(--cream-line);
  border-radius:var(--r-lg);
  position:relative; overflow:hidden;
  min-height:360px;
  display:grid; place-items:center;
}
.t12 .map-card svg{ width:min(400px, 86%); }
.t12 .map-pin-label{
  position:absolute; bottom:var(--sp-5); left:50%;
  transform:translateX(-50%);
  background:var(--white); border:1.5px solid var(--cream-line);
  border-radius:var(--r-full);
  padding:var(--sp-2) var(--sp-5);
  font-size:var(--fs-sm); font-weight:700; color:var(--brown);
  box-shadow:var(--shadow-soft);
  white-space:nowrap;
}
.t12 .visit-info{ display:flex; flex-direction:column; gap:var(--sp-4); }
.t12 .info-card{
  background:var(--white);
  border:1.5px solid var(--cream-line);
  border-radius:var(--r-lg);
  padding:var(--sp-5) var(--sp-6);
  display:flex; gap:var(--sp-4); align-items:flex-start;
  transition:transform .25s, box-shadow .25s;
}
.t12 .info-card:hover{ transform:translateX(6px); box-shadow:var(--shadow-soft); }
.t12 .info-icon{
  flex:none; width:52px; height:52px;
  background:var(--cream); border-radius:var(--r-sm);
  display:grid; place-items:center;
}
.t12 .info-icon svg{ width:30px; height:30px; }
.t12 .info-card h3{ font-size:var(--fs-md); color:var(--brown-ink); font-weight:800; margin-bottom:var(--sp-1); }
.t12 .info-card p{ font-size:var(--fs-sm); color:var(--brown-soft); }
.t12 .info-card p b{ color:var(--brown); }
.t12 .hours-table{ width:100%; margin-top:var(--sp-2); border-collapse:collapse; }
.t12 .hours-table td{
  padding:var(--sp-1) 0; font-size:var(--fs-sm); color:var(--brown-soft);
}
.t12 .hours-table td:last-child{ text-align:right; color:var(--brown); font-weight:600; }
.t12 .hours-table .closed td{ color:#b0836a; }

/* ---------- 12. FAQ 아코디언 ---------- */
.t12 .faq-list{ max-width:760px; margin-inline:auto; display:grid; gap:var(--sp-3); }
.t12 .faq-item{
  background:var(--white);
  border:1.5px solid var(--cream-line);
  border-radius:var(--r-md);
  overflow:hidden;
  transition:border-color .3s, box-shadow .3s;
}
.t12 .faq-item.is-open{ border-color:var(--butter); box-shadow:var(--shadow-soft); }
.t12 .faq-q{
  width:100%; text-align:left;
  display:flex; align-items:center; justify-content:space-between; gap:var(--sp-4);
  padding:var(--sp-4) var(--sp-5);
  font-size:var(--fs-base); font-weight:700; color:var(--brown-ink);
  transition:background .2s;
}
.t12 .faq-q:hover{ background:var(--cream-soft); }
.t12 .faq-q .chev{
  flex:none; width:32px; height:32px;
  border-radius:50%; background:var(--cream);
  display:grid; place-items:center;
  transition:transform .35s cubic-bezier(.34,1.56,.64,1), background .3s;
}
.t12 .faq-q .chev svg{ width:14px; height:14px; }
.t12 .faq-item.is-open .chev{ transform:rotate(180deg); background:var(--butter); }
.t12 .faq-a{
  display:grid; grid-template-rows:0fr;
  transition:grid-template-rows .45s cubic-bezier(.22,.61,.36,1);
}
.t12 .faq-item.is-open .faq-a{ grid-template-rows:1fr; }
.t12 .faq-a-inner{
  overflow:hidden; min-height:0;
  padding:0 var(--sp-5);
  font-size:var(--fs-sm); color:var(--brown-soft);
}
.t12 .faq-item.is-open .faq-a-inner{ padding-bottom:var(--sp-5); }

/* ---------- 13. 푸터 ---------- */
.t12 .site-footer{
  background:var(--brown-ink);
  color:#cbb79c;
  padding:var(--sp-8) 0 var(--sp-6);
  margin-top:var(--sp-9);
}
.t12 .footer-grid{
  display:grid; grid-template-columns:1.4fr 1fr 1fr;
  gap:var(--sp-7);
}
.t12 .footer-brand{
  display:flex; align-items:center; gap:var(--sp-3);
  font-family:var(--font-display); font-size:var(--fs-lg); color:var(--cream);
  margin-bottom:var(--sp-4);
}
.t12 .footer-brand .brand-mark{ background:var(--crust); }
.t12 .footer-desc{ font-size:var(--fs-sm); max-width:30em; }
.t12 .footer-col h4{
  font-size:var(--fs-sm); font-weight:800; letter-spacing:.08em;
  color:var(--cream); margin-bottom:var(--sp-4);
}
.t12 .footer-col ul{ display:grid; gap:var(--sp-2); }
.t12 .footer-col a, .t12 .footer-col li{ font-size:var(--fs-sm); }
.t12 .footer-col a{ transition:color .2s; }
.t12 .footer-col a:hover{ color:var(--butter); }
.t12 .footer-bottom{
  margin-top:var(--sp-7); padding-top:var(--sp-5);
  border-top:1px solid rgba(203,183,156,.2);
  display:flex; flex-wrap:wrap; justify-content:space-between; gap:var(--sp-3);
  font-size:var(--fs-xs); color:#9b8368;
}

/* ---------- 14. 반응형 ---------- */
@media (max-width: 1024px){
  .t12 .timetable{ grid-template-columns:repeat(2, 1fr); }
  .t12 .menu-grid{ grid-template-columns:repeat(2, 1fr); }
  .t12 .space-grid{ grid-template-columns:1fr; }
  .t12 .space-card{ min-height:220px; }
  .t12 .footer-grid{ grid-template-columns:1fr 1fr; }
}
@media (max-width: 860px){
  .t12{ --nav-h:64px; }
  .t12 .nav-links{
    position:fixed; inset:0; z-index:105;
    flex-direction:column; justify-content:center;
    gap:var(--sp-5);
    background:var(--cream);
    opacity:0; visibility:hidden; pointer-events:none;
    transition:opacity .35s ease, visibility .35s;
  }
  .t12 .nav-links.is-open{ opacity:1; visibility:visible; pointer-events:auto; }
  .t12 .nav-links a{ font-size:var(--fs-lg); }
  .t12 .nav-links.is-open a{
    animation:t12HeroFloatIn .5s cubic-bezier(.22,.61,.36,1) both;
  }
  .t12 .nav-links.is-open li:nth-child(1) a{ animation-delay:.05s; }
  .t12 .nav-links.is-open li:nth-child(2) a{ animation-delay:.1s; }
  .t12 .nav-links.is-open li:nth-child(3) a{ animation-delay:.15s; }
  .t12 .nav-links.is-open li:nth-child(4) a{ animation-delay:.2s; }
  .t12 .nav-links.is-open li:nth-child(5) a{ animation-delay:.25s; }
  .t12 .nav-links.is-open li:nth-child(6) a{ animation-delay:.3s; }
  .t12 .hamburger{ display:block; }

  .t12 .hero{ min-height:auto; }
  .t12 .hero-inner{ grid-template-columns:1fr; }
  .t12 .hero-visual{ order:-1; margin-bottom:var(--sp-2); }
  .t12 .hero-plate{ width:min(320px, 80%); }
  .t12 .float-chip{ padding:var(--sp-2) var(--sp-3); }
  .t12 .chip-1{ left:0; }
  .t12 .chip-2{ right:0; }

  .t12 .story-grid{ grid-template-columns:1fr; }
  .t12 .review-grid{ grid-template-columns:1fr; }
  .t12 .review-card:nth-child(2){ margin-top:0; }
  .t12 .cta-grid{ grid-template-columns:1fr; }
  .t12 .visit-grid{ grid-template-columns:1fr; }
  .t12 .map-card{ min-height:280px; }
}
@media (max-width: 560px){
  .t12 .section{ padding-block:var(--sp-8); }
  .t12 .timetable{ grid-template-columns:1fr; }
  .t12 .menu-grid{ grid-template-columns:1fr; }
  .t12 .footer-grid{ grid-template-columns:1fr; }
  .t12 .hero-actions .btn{ width:100%; }
  .t12 .hero-meta{ gap:var(--sp-4); }
  .t12 .chip-3{ display:none; }
}

/* ---------- 15. 모션 최소화 존중 ---------- */
@media (prefers-reduced-motion: reduce){
  .t12, .t12 *, .t12 *::before, .t12 *::after{
    animation-duration:.001s !important;
    animation-iteration-count:1 !important;
    transition-duration:.001s !important;
  }
  .t12 .reveal{ opacity:1; transform:none; }
}
`;

/* ============================================================
   컴포넌트
   ============================================================ */
export default function T12CafeBakery() {
  const rootRef = useRef(null);
  const [scrolled, setScrolled] = useState(false);
  const [navOpen, setNavOpen] = useState(false);
  const [filter, setFilter] = useState('all');
  const [openFaq, setOpenFaq] = useState(-1);

  /* 헤더 스크롤 상태 */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  /* 모바일 메뉴 열림 시 배경 스크롤 잠금 + ESC 닫기 + 데스크톱 리사이즈 초기화 */
  useEffect(() => {
    if (!navOpen) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e) => { if (e.key === 'Escape') setNavOpen(false); };
    const onResize = () => { if (window.innerWidth > 860) setNavOpen(false); };
    document.addEventListener('keydown', onKey);
    window.addEventListener('resize', onResize);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener('keydown', onKey);
      window.removeEventListener('resize', onResize);
    };
  }, [navOpen]);

  /* IntersectionObserver 스크롤 등장 (메뉴 필터로 카드가 다시 마운트되면 재관찰) */
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;
    const els = root.querySelectorAll('.reveal:not(.is-visible)');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || !('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('is-visible'));
      return undefined;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: '0px 0px -40px 0px' },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [filter]);

  /* 부드러운 앵커 스크롤 */
  const handleAnchor = useCallback((e) => {
    const href = e.currentTarget.getAttribute('href');
    if (!href || href.length < 2 || !href.startsWith('#')) return;
    const target = rootRef.current ? rootRef.current.querySelector(href) : null;
    if (!target) return;
    e.preventDefault();
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    target.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
    setNavOpen(false);
  }, []);

  const visibleMenu = MENU_ITEMS.filter((m) => filter === 'all' || m.cat === filter);

  return (
    <div className="t12" ref={rootRef} id="t12-top">
      <style>{CSS}</style>

      {/* ============ 고정 내비게이션 ============ */}
      <header className={`site-header${scrolled ? ' is-scrolled' : ''}`}>
        <div className="container nav-inner">
          <a href="#t12-top" className="brand" aria-label="온기제빵소 홈으로" onClick={handleAnchor}>
            <span className="brand-mark"><LogoBread /></span>
            온기제빵소
          </a>
          <button
            type="button"
            className="hamburger"
            aria-expanded={navOpen}
            aria-controls="t12-nav-links"
            aria-label={navOpen ? '메뉴 닫기' : '메뉴 열기'}
            onClick={() => setNavOpen((v) => !v)}
          >
            <span /><span /><span />
          </button>
          <nav aria-label="주요 메뉴">
            <ul className={`nav-links${navOpen ? ' is-open' : ''}`} id="t12-nav-links">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a href={link.href} onClick={handleAnchor}>{link.label}</a>
                </li>
              ))}
              <li><a href="#t12-reserve" className="nav-cta" onClick={handleAnchor}>단체·예약 문의</a></li>
            </ul>
          </nav>
        </div>
      </header>

      <main>
        {/* ============ 히어로 ============ */}
        <section className="hero" aria-label="온기제빵소 소개">
          <div className="container hero-inner">
            <div className="hero-copy">
              <span className="hero-badge"><span className="dot" aria-hidden="true" />오늘 첫 크루아상, 7시 30분에 나왔어요</span>
              <h1 className="hero-title">
                새벽 4시의 반죽이<br />
                당신의 아침을 <em>따뜻하게</em>
              </h1>
              <p className="hero-lead">
                온기제빵소는 매일 새벽 반죽부터 시작합니다. 냉동 생지 없이,
                18시간 저온 발효한 반죽을 그날그날 구워냅니다.
                갓 나온 빵의 온기가 골목 끝까지 퍼지는 시간, 함께하세요.
              </p>
              <div className="hero-actions">
                <a href="#t12-timetable" className="btn btn-primary" onClick={handleAnchor}>오늘의 빵 시간표 보기</a>
                <a href="#t12-menu" className="btn btn-ghost" onClick={handleAnchor}>시그니처 메뉴 구경</a>
              </div>
              <div className="hero-meta">
                <div><strong>새벽 4:00</strong>매일 반죽 시작</div>
                <div><strong>18시간</strong>저온 숙성 발효</div>
                <div><strong>하루 6회</strong>갓 구운 빵 출고</div>
              </div>
            </div>

            <div className="hero-visual" aria-hidden="true">
              <div className="hero-plate">
                {/* 손그림 크루아상 + 김 일러스트 */}
                <svg viewBox="0 0 220 200" fill="none" stroke="#6b4a2e" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                  <g className="steam" stroke="#c98a4b" strokeWidth="2.6">
                    <path d="M86 46c-4-7 4-10 0-17" />
                    <path d="M110 40c-4-7 4-10 0-17" />
                    <path d="M134 46c-4-7 4-10 0-17" />
                  </g>
                  <path d="M30 128c-8-6-10-16-4-24 5-7 14-9 22-6 4-14 16-24 31-27" />
                  <path d="M190 128c8-6 10-16 4-24-5-7-14-9-22-6-4-14-16-24-31-27" />
                  <path d="M79 71c9-4 20-6 31-6s22 2 31 6" />
                  <path d="M26 128c10 18 34 30 62 32 8 .6 16 .6 24 0 28-2 52-14 62-32" />
                  <path d="M48 98c-5 12-4 24 4 34" />
                  <path d="M172 98c5 12 4 24-4 34" />
                  <path d="M82 78c-8 16-8 38 2 56" />
                  <path d="M138 78c8 16 8 38-2 56" />
                  <path d="M110 74v88" strokeDasharray="1 9" />
                  <path d="M40 172c20 8 46 12 70 12s50-4 70-12" stroke="#c98a4b" strokeWidth="2.4" />
                </svg>
              </div>

              <div className="float-chip chip-1">
                <svg viewBox="0 0 32 32" fill="none" stroke="#6b4a2e" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M16 4c-2 4-6 5-6 10 0 3 3 5 6 5s6-2 6-5c0-5-4-6-6-10z" />
                  <path d="M16 19v9" /><path d="M12 24c1.5 1 6.5 1 8 0" />
                </svg>
                <span>천연 발효종<small>매일 밥 주며 키워요</small></span>
              </div>
              <div className="float-chip chip-2">
                <svg viewBox="0 0 32 32" fill="none" stroke="#6b4a2e" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M6 12h16v10a5 5 0 0 1-5 5h-6a5 5 0 0 1-5-5V12z" />
                  <path d="M22 14h2a4 4 0 0 1 0 8h-2" />
                  <path d="M11 8c-1.5-2 1.5-3 0-5M17 8c-1.5-2 1.5-3 0-5" />
                </svg>
                <span>핸드드립 원두<small>매장에서 직접 로스팅</small></span>
              </div>
              <div className="float-chip chip-3">
                <svg viewBox="0 0 32 32" fill="none" stroke="#6b4a2e" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="16" cy="16" r="11" />
                  <path d="M16 9v7l5 3" />
                </svg>
                <span>하루 6번 출고<small>늘 갓 구운 채로</small></span>
              </div>
            </div>
          </div>

          <div className="hero-wave" aria-hidden="true">
            <svg viewBox="0 0 1440 60" preserveAspectRatio="none">
              <path d="M0 30 C 240 60 480 0 720 30 C 960 60 1200 0 1440 30 L 1440 60 L 0 60 Z" fill="#fdf9f1" />
            </svg>
          </div>
        </section>

        {/* ============ 베이커의 이야기 ============ */}
        <section className="section section--tint" id="t12-story">
          <div className="container">
            <div className="section-head reveal">
              <span className="eyebrow">Baker&apos;s Story</span>
              <h2 className="section-title">반죽은 정직하고,<br />발효는 기다림을 가르칩니다</h2>
            </div>

            <div className="story-grid">
              <div className="story-visual reveal" data-delay="1" aria-hidden="true">
                {/* 손그림 밀 이삭 + 반죽 볼 일러스트 */}
                <svg viewBox="0 0 240 240" fill="none" stroke="#6b4a2e" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                  <g stroke="#a3833f" strokeWidth="2.6">
                    <path d="M52 176V96" />
                    <path d="M52 104c-10-2-14-10-13-19 9 1 14 8 13 19zM52 104c10-2 14-10 13-19-9 1-14 8-13 19z" />
                    <path d="M52 122c-10-2-14-10-13-19 9 1 14 8 13 19zM52 122c10-2 14-10 13-19-9 1-14 8-13 19z" />
                    <path d="M52 140c-10-2-14-10-13-19 9 1 14 8 13 19zM52 140c10-2 14-10 13-19-9 1-14 8-13 19z" />
                    <path d="M52 85c0-8 3-13 8-17" />
                  </g>
                  <g stroke="#a3833f" strokeWidth="2.6">
                    <path d="M190 176V102" />
                    <path d="M190 110c-9-2-13-9-12-17 8 1 13 7 12 17zM190 110c9-2 13-9 12-17-8 1-13 7-12 17z" />
                    <path d="M190 128c-9-2-13-9-12-17 8 1 13 7 12 17zM190 128c9-2 13-9 12-17-8 1-13 7-12 17z" />
                    <path d="M190 92c0-7 2-12 7-15" />
                  </g>
                  <path d="M74 158c0-26 21-44 46-44s46 18 46 44" />
                  <path d="M66 158h108c4 0 6 4 4 7-8 13-28 25-58 25s-50-12-58-25c-2-3 0-7 4-7z" />
                  <path d="M104 130c4-4 10-6 16-6M96 142c2-3 5-5 8-6" stroke="#c98a4b" strokeWidth="2.4" />
                  <g fill="#c98a4b" stroke="none">
                    <circle cx="90" cy="200" r="2.4" /><circle cx="120" cy="206" r="2.4" />
                    <circle cx="150" cy="200" r="2.4" /><circle cx="105" cy="212" r="1.8" />
                    <circle cx="136" cy="213" r="1.8" />
                  </g>
                </svg>
              </div>

              <div className="story-copy reveal" data-delay="2">
                <h3>재료 세 가지, 밀가루·물·소금.<br />나머지는 시간이 만듭니다.</h3>
                <p>
                  베이커 김온기는 12년째 같은 시간에 오븐 앞에 섭니다.
                  좋은 빵의 비결을 물으면 대답은 늘 같습니다. 서두르지 않는 것.
                  이스트를 쏟아부어 급히 부풀린 빵은 향이 없습니다.
                  온기제빵소의 모든 식사빵은 천연 발효종으로 18시간 이상 저온 숙성해,
                  씹을수록 밀 본연의 단맛이 올라옵니다.
                </p>
                <blockquote>
                  &ldquo;반죽은 거짓말을 하지 않아요. 정성을 들인 만큼만 부풀죠.
                  그래서 저는 매일 새벽이 두렵지 않고, 오히려 기다려집니다.&rdquo;
                </blockquote>
                <p>
                  버터는 프랑스산 AOP 발효버터만, 밀가루는 국산 앉은뱅이밀을 절반 이상 섞어 씁니다.
                  화려한 빵보다 매일 먹어도 질리지 않는 빵. 그게 우리 동네 빵집이 할 일이라고 믿습니다.
                </p>
                <ul className="story-points">
                  <li><span className="tick" aria-hidden="true">01</span>냉동 생지 미사용 — 모든 반죽은 매장에서 직접 치댑니다</li>
                  <li><span className="tick" aria-hidden="true">02</span>천연 발효종 18시간 저온 숙성, 보존료·유화제 무첨가</li>
                  <li><span className="tick" aria-hidden="true">03</span>국산 앉은뱅이밀 50% 이상 배합, 프랑스 AOP 발효버터 사용</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* ============ 오늘의 빵 나오는 시간표 ============ */}
        <section className="section" id="t12-timetable">
          <div className="container">
            <div className="section-head reveal">
              <span className="eyebrow">Fresh Out Of Oven</span>
              <h2 className="section-title">오늘의 빵 나오는 시간표</h2>
              <p className="section-desc">
                갓 구운 순간이 가장 맛있으니까요. 좋아하는 빵이 나오는 시간에 맞춰 오세요.
                시간은 상황에 따라 10~20분 정도 달라질 수 있어요.
              </p>
            </div>

            <div className="timetable">
              {TIMETABLE.map((item) => (
                <article className="time-card reveal" data-delay={item.delay} key={item.time}>
                  {item.badge && <span className="badge-hot">{item.badge}</span>}
                  <span className="clock">{item.time}</span>
                  <div className="bread-icon" aria-hidden="true">{item.icon}</div>
                  <h3>{item.name}</h3>
                  <p>{item.desc}</p>
                </article>
              ))}
            </div>

            <p className="timetable-note reveal">
              이 밖에도 <strong>16:00 단팥빵·크림빵</strong>, <strong>17:00 마지막 크루아상</strong>이 나와요.
              매일 아침 인스타그램 스토리로 오늘의 출고 시간을 알려드립니다.
            </p>
          </div>
        </section>

        {/* ============ 시그니처 메뉴 ============ */}
        <section className="section section--tint" id="t12-menu">
          <div className="container">
            <div className="section-head reveal">
              <span className="eyebrow">Signature Menu</span>
              <h2 className="section-title">오래 기다린 만큼, 오래 기억될 맛</h2>
              <p className="section-desc">빵과 어울리는 음료까지, 온기제빵소가 자신 있게 내어놓는 메뉴입니다.</p>
            </div>

            <div className="menu-tabs reveal" role="tablist" aria-label="메뉴 분류">
              {[
                { key: 'all', label: '전체' },
                { key: 'bread', label: '베이커리' },
                { key: 'drink', label: '음료' },
              ].map((tab) => (
                <button
                  type="button"
                  key={tab.key}
                  role="tab"
                  className={`menu-tab${filter === tab.key ? ' is-active' : ''}`}
                  aria-selected={filter === tab.key}
                  onClick={() => setFilter(tab.key)}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="menu-grid">
              {visibleMenu.map((item) => (
                <article className="menu-card reveal" data-delay={item.delay} key={item.id}>
                  <div className="menu-card-top">
                    <div className="menu-icon" aria-hidden="true">{item.icon}</div>
                    <span className={`menu-tag ${item.tagClass}`.trim()}>{item.tag}</span>
                  </div>
                  <h3>{item.name}</h3>
                  <p className="desc">{item.desc}</p>
                  <div className="price-row">
                    <span className="price">{item.price}</span>
                    <span className="unit">{item.unit}</span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ============ 공간 소개 ============ */}
        <section className="section" id="t12-space">
          <div className="container">
            <div className="section-head reveal">
              <span className="eyebrow">Our Space</span>
              <h2 className="section-title">빵 냄새로 가득한, 머물고 싶은 자리</h2>
              <p className="section-desc">오래된 주택을 고쳐 만든 공간이라, 구석구석 볕이 잘 듭니다.</p>
            </div>

            <div className="space-grid">
              <article className="space-card reveal" data-delay="1">
                <svg className="space-illust" viewBox="0 0 48 48" fill="none" stroke="#6b4a2e" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <circle cx="24" cy="20" r="12" />
                  <path d="M24 8V4M24 36v-4M36 20h4M8 20h4M32.5 11.5l2.8-2.8M12.7 31.3l2.8-2.8M32.5 28.5l2.8 2.8M12.7 8.7l2.8 2.8" />
                  <path d="M10 42h28" />
                </svg>
                <h3>볕 드는 창가석</h3>
                <p>남향 통창으로 오후 내내 볕이 들어요. 갓 구운 빵과 책 한 권이면 오후가 금세 갑니다.</p>
              </article>

              <article className="space-card reveal" data-delay="2">
                <svg className="space-illust" viewBox="0 0 48 48" fill="none" stroke="#6b4a2e" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect x="8" y="10" width="32" height="26" rx="4" />
                  <path d="M8 20h32" />
                  <circle cx="24" cy="28" r="4" />
                  <path d="M14 15h6" stroke="#c98a4b" />
                </svg>
                <h3>오픈 베이커리 주방</h3>
                <p>반죽을 밀고 오븐에 넣는 과정이 유리 너머로 다 보여요. 아이들이 제일 좋아하는 자리입니다.</p>
              </article>

              <article className="space-card reveal" data-delay="3">
                <svg className="space-illust" viewBox="0 0 48 48" fill="none" stroke="#6b4a2e" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M24 6c-6 6-14 8-14 18 0 8 6 14 14 14s14-6 14-14c0-10-8-12-14-18z" />
                  <path d="M24 16v18M24 26c-3-1-5-3-6-6M24 22c3-1 5-3 6-6" stroke="#c98a4b" />
                </svg>
                <h3>작은 안뜰 테라스</h3>
                <p>감나무 한 그루가 있는 작은 마당. 반려견 동반은 테라스에서 가능해요. 물그릇도 준비되어 있습니다.</p>
              </article>
            </div>
          </div>
        </section>

        {/* ============ 후기 ============ */}
        <section className="section section--tint" id="t12-reviews">
          <div className="container">
            <div className="section-head reveal">
              <span className="eyebrow">Reviews</span>
              <h2 className="section-title">동네 이웃들의 이야기</h2>
              <p className="section-desc">포털·SNS에 남겨주신 방문 후기를 허락받아 옮겼습니다.</p>
            </div>

            <div className="review-grid">
              {REVIEWS.map((review) => (
                <article className="review-card reveal" data-delay={review.delay} key={review.author}>
                  <div className="review-stars" aria-label="별점 5점 만점에 5점">
                    <StarIcon /><StarIcon /><StarIcon /><StarIcon /><StarIcon />
                  </div>
                  <p className="review-text">{review.text}</p>
                  <div className="review-meta">
                    <span className="review-avatar" aria-hidden="true">{review.initial}</span>
                    <div><strong>{review.author}</strong><span>{review.date}</span></div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ============ 방문/예약 CTA ============ */}
        <section className="section" id="t12-reserve">
          <div className="container">
            <div className="cta-band reveal">
              <div className="cta-grid">
                <div>
                  <h2>오늘 구운 빵은<br />오늘이 제일 맛있습니다</h2>
                  <p className="cta-sub">
                    홀케이크 주문, 단체 구매(20개 이상), 원데이 베이킹 클래스는
                    전화 또는 인스타그램 DM으로 예약해 주세요.
                  </p>
                  <ul className="cta-list">
                    <li><span className="k">영업시간</span>화–일 07:30 – 20:00 (월요일 휴무·명절 휴무)</li>
                    <li><span className="k">단체주문</span>3일 전 예약 시 5% 할인, 픽업 시간 지정 가능</li>
                    <li><span className="k">클래스</span>매주 토 10:00, 2인 이상 개강 · 재료비 포함</li>
                    <li><span className="k">주차</span>매장 앞 2대 · 골목 공영주차장 도보 2분</li>
                  </ul>
                </div>
                <aside className="cta-panel">
                  <h3>예약 안내</h3>
                  <div className="cta-price-row"><span>원데이 베이킹 클래스 (2시간)</span><strong>55,000원</strong></div>
                  <div className="cta-price-row"><span>시그니처 빵 모둠 세트 (6종)</span><strong>24,000원</strong></div>
                  <div className="cta-price-row"><span>홀케이크 주문 (2호 기준)</span><strong>38,000원~</strong></div>
                  <a href="tel:0212345678" className="btn btn-cream">전화로 예약하기</a>
                  <p className="tel">또는 <a href="tel:0212345678">02-1234-5678</a> · 매일 09:00–18:00 상담</p>
                </aside>
              </div>
            </div>
          </div>
        </section>

        {/* ============ 위치 · 영업시간 ============ */}
        <section className="section section--tint" id="t12-visit">
          <div className="container">
            <div className="section-head reveal">
              <span className="eyebrow">Visit Us</span>
              <h2 className="section-title">골목 끝, 빵 냄새를 따라오세요</h2>
            </div>

            <div className="visit-grid">
              <div className="map-card reveal" data-delay="1">
                {/* 손그림 약도 일러스트 */}
                <svg viewBox="0 0 400 300" fill="none" stroke="#6b4a2e" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-label="온기제빵소 약도">
                  <path d="M20 80 H380" stroke="#8a6a4b" strokeWidth="3" />
                  <path d="M20 96 H380" stroke="#8a6a4b" strokeWidth="1.4" strokeDasharray="10 8" />
                  <text x="30" y="70" fontSize="14" fill="#8a6a4b" stroke="none" fontFamily="sans-serif">은행나무로 (2번 출구 방향)</text>
                  <path d="M120 96 V280" stroke="#8a6a4b" strokeWidth="2.4" />
                  <path d="M260 96 V280" stroke="#8a6a4b" strokeWidth="2.4" />
                  <rect x="36" y="110" width="56" height="40" rx="10" />
                  <text x="45" y="135" fontSize="13" fill="#6b4a2e" stroke="none" fontFamily="sans-serif">역 2번</text>
                  <circle cx="320" cy="160" r="26" stroke="#7a8450" />
                  <path d="M320 146v28M312 156c2 5 6 8 8 9M328 156c-2 5-6 8-8 9" stroke="#7a8450" />
                  <text x="296" y="206" fontSize="13" fill="#7a8450" stroke="none" fontFamily="sans-serif">감나무공원</text>
                  <g>
                    <path d="M190 158c-16 0-26 11-26 25 0 18 26 39 26 39s26-21 26-39c0-14-10-25-26-25z" fill="#e8b04b" stroke="#6b4a2e" />
                    <circle cx="190" cy="184" r="9" fill="#fffdf9" />
                  </g>
                  <text x="150" y="248" fontSize="15" fill="#4a3220" stroke="none" fontWeight="bold" fontFamily="sans-serif">온기제빵소</text>
                  <path d="M92 130 C 130 130 150 150 168 168" stroke="#c98a4b" strokeDasharray="6 7" />
                </svg>
                <span className="map-pin-label">서울 성북구 온기로 12길 34, 1층</span>
              </div>

              <div className="visit-info">
                <div className="info-card reveal" data-delay="1">
                  <span className="info-icon" aria-hidden="true">
                    <svg viewBox="0 0 32 32" fill="none" stroke="#6b4a2e" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M16 3C10 3 6 7.4 6 13c0 7 10 16 10 16s10-9 10-16c0-5.6-4-10-10-10z" />
                      <circle cx="16" cy="13" r="4" />
                    </svg>
                  </span>
                  <div>
                    <h3>오시는 길</h3>
                    <p>
                      서울 성북구 온기로 12길 34, 1층<br />
                      <b>지하철</b> 6호선 온기역 2번 출구 도보 4분<br />
                      <b>버스</b> 마을버스 성북05 &lsquo;감나무공원&rsquo; 하차 1분
                    </p>
                  </div>
                </div>

                <div className="info-card reveal" data-delay="2">
                  <span className="info-icon" aria-hidden="true">
                    <svg viewBox="0 0 32 32" fill="none" stroke="#6b4a2e" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="16" cy="16" r="12" />
                      <path d="M16 9v7l5 3" />
                    </svg>
                  </span>
                  <div>
                    <h3>영업시간</h3>
                    <table className="hours-table">
                      <tbody>
                        <tr><td>화 – 금</td><td>07:30 – 20:00</td></tr>
                        <tr><td>토 – 일</td><td>08:00 – 19:00</td></tr>
                        <tr className="closed"><td>월요일</td><td>정기 휴무 (오븐 쉬는 날)</td></tr>
                      </tbody>
                    </table>
                  </div>
                </div>

                <div className="info-card reveal" data-delay="3">
                  <span className="info-icon" aria-hidden="true">
                    <svg viewBox="0 0 32 32" fill="none" stroke="#6b4a2e" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M7 5h5l2.5 6-3 2.5a15 15 0 0 0 7 7l2.5-3 6 2.5v5a2.5 2.5 0 0 1-2.7 2.5C13.5 26.6 5.4 18.5 4.5 7.7A2.5 2.5 0 0 1 7 5z" />
                    </svg>
                  </span>
                  <div>
                    <h3>연락처</h3>
                    <p>
                      전화 <b>02-1234-5678</b><br />
                      인스타그램 <b>@ongi_bakery</b> — 매일 아침 출고 시간 공지
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ============ FAQ ============ */}
        <section className="section" id="t12-faq">
          <div className="container">
            <div className="section-head reveal">
              <span className="eyebrow">FAQ</span>
              <h2 className="section-title">자주 묻는 질문</h2>
            </div>

            <div className="faq-list">
              {FAQS.map((faq, i) => (
                <div className="reveal" data-delay={faq.delay} key={faq.q}>
                  <div className={`faq-item${openFaq === i ? ' is-open' : ''}`}>
                    <button
                      type="button"
                      className="faq-q"
                      aria-expanded={openFaq === i}
                      onClick={() => setOpenFaq((prev) => (prev === i ? -1 : i))}
                    >
                      <span>{faq.q}</span>
                      <span className="chev" aria-hidden="true"><ChevronIcon /></span>
                    </button>
                    <div className="faq-a">
                      <div className="faq-a-inner">{faq.a}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* ============ 푸터 ============ */}
      <footer className="site-footer">
        <div className="container">
          <div className="footer-grid">
            <div>
              <div className="footer-brand">
                <span className="brand-mark"><LogoBread /></span>
                온기제빵소
              </div>
              <p className="footer-desc">
                매일 새벽 4시, 반죽부터 시작하는 동네 빵집.
                냉동 생지 없이 천연 발효종으로 18시간 숙성한 빵을 하루 여섯 번 구워냅니다.
              </p>
            </div>
            <div className="footer-col">
              <h4>바로가기</h4>
              <ul>
                <li><a href="#t12-story" onClick={handleAnchor}>베이커의 이야기</a></li>
                <li><a href="#t12-timetable" onClick={handleAnchor}>오늘의 빵 시간표</a></li>
                <li><a href="#t12-menu" onClick={handleAnchor}>시그니처 메뉴</a></li>
                <li><a href="#t12-reserve" onClick={handleAnchor}>단체·예약 문의</a></li>
                <li><a href="#t12-faq" onClick={handleAnchor}>자주 묻는 질문</a></li>
              </ul>
            </div>
            <div className="footer-col">
              <h4>매장 정보</h4>
              <ul>
                <li>서울 성북구 온기로 12길 34, 1층</li>
                <li>02-1234-5678</li>
                <li>화–일 07:30–20:00 · 월 휴무</li>
                <li>@ongi_bakery</li>
              </ul>
            </div>
          </div>
          <div className="footer-bottom">
            <span>© 2026 온기제빵소. 본 페이지는 데모용 템플릿이며 모든 정보는 예시입니다.</span>
            <span>대표 김온기 · 사업자등록번호 123-45-67890</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
