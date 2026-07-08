// 템플릿 11: 은한(銀漢) — 파인다이닝 레스토랑 다크 럭셔리 랜딩페이지 / 메인 컬러: 차콜 #111310 + 골드 #c9a227
import { useState, useEffect, useRef } from 'react';

export const meta = {
  id: '11',
  name: '파인다이닝 다크 럭셔리',
  brand: '은한(銀漢)',
  category: '외식·숙박·여행',
  color: 'linear-gradient(135deg,#111310 0%,#1e221c 55%,#c9a227 100%)',
  concept: '차콜 블랙과 골드, 세리프 타이포로 짓는 컨템포러리 한국 파인다이닝 — 9코스 세로 타임라인과 셰프 철학 서사',
};

/* ------------------------------------------------------------------
   코스 데이터 — 아홉 순배
   ------------------------------------------------------------------ */
const COURSES = [
  {
    num: '첫째 순배 · Amuse-bouche',
    ko: '어스름',
    en: 'Dusk',
    desc: '제주 흑돼지 육수를 얼려 갈아낸 눈꽃 위에, 유자청 한 방울과 튀긴 메밀. 해 질 녘의 서늘함을 한 입에 — 식사의 문을 여는 인사입니다.',
    icon: (
      <svg viewBox="0 0 30 30" fill="none" stroke="#c9a227" strokeWidth="1.2">
        <path d="M6 20 Q15 12 24 20" />
        <ellipse cx="15" cy="20" rx="9" ry="2.4" />
        <circle cx="15" cy="14" r="1.6" fill="#e3c66b" stroke="none" />
      </svg>
    ),
  },
  {
    num: '둘째 순배 · Appetizer',
    ko: '바다의 첫 물',
    en: 'First Tide',
    desc: '통영 생멍게와 참돔 카르파초, 어린 미나리 오일. 갓 걷어 올린 바다의 짠기와 풀내음이 겹치는, 은한에서 가장 차갑고 가장 신선한 접시.',
    icon: (
      <svg viewBox="0 0 30 30" fill="none" stroke="#c9a227" strokeWidth="1.2">
        <path d="M4 15 Q8 11 12 15 T20 15 T28 15" opacity=".8" />
        <path d="M4 20 Q8 16 12 20 T20 20 T28 20" opacity=".5" />
        <circle cx="15" cy="8" r="2.4" stroke="#e3c66b" />
      </svg>
    ),
  },
  {
    num: '셋째 순배 · Porridge',
    ko: '온기 한 술',
    en: 'Warm Spoon',
    desc: '스물네 시간 우린 한우 사골에 김제 햅쌀을 눅진하게 끓인 타락죽. 위를 다독이고 다음 여정을 준비하는, 어머니의 문장 같은 코스.',
    icon: (
      <svg viewBox="0 0 30 30" fill="none" stroke="#c9a227" strokeWidth="1.2">
        <path d="M5 16 H25 A10 8 0 0 1 15 26 A10 8 0 0 1 5 16 Z" />
        <path d="M11 11 Q12 8.5 11 6" opacity=".7" />
        <path d="M15.5 11 Q16.5 8.5 15.5 6" opacity=".7" />
        <path d="M20 11 Q21 8.5 20 6" opacity=".7" />
      </svg>
    ),
  },
  {
    num: '넷째 순배 · Fish',
    ko: '불 맞은 도미',
    en: 'Charred Snapper',
    desc: '참숯 직화로 껍질만 바삭하게 그을린 제주 옥돔, 삼 년 묵힌 집간장 뵈르블랑. 불과 장(醬)이 만나는 순간 — 은한의 문법이 가장 또렷해지는 접시입니다.',
    icon: (
      <svg viewBox="0 0 30 30" fill="none" stroke="#c9a227" strokeWidth="1.2">
        <path d="M4 15 Q12 7 21 15 Q12 23 4 15 Z" />
        <path d="M21 15 L27 10 L25 15 L27 20 Z" fill="#c9a227" opacity=".4" />
        <circle cx="9" cy="14" r="1" fill="#e3c66b" stroke="none" />
      </svg>
    ),
  },
  {
    num: '다섯째 순배 · Palate Cleanser',
    ko: '솔바람',
    en: 'Pine Breeze',
    desc: '어린 솔순 시럽과 청귤 그라니타. 입안을 스치는 서늘한 숲 바람 — 전반부의 여운을 지우고 미각을 처음처럼 되돌립니다.',
    icon: (
      <svg viewBox="0 0 30 30" fill="none" stroke="#c9a227" strokeWidth="1.2">
        <path d="M15 4 L15 26" opacity=".8" />
        <path d="M15 9 L9 15 M15 9 L21 15" opacity=".8" />
        <path d="M15 15 L8 22 M15 15 L22 22" opacity=".55" />
        <circle cx="15" cy="4" r="1" fill="#e3c66b" stroke="none" />
      </svg>
    ),
  },
  {
    num: '여섯째 순배 · Main',
    ko: '화로 곁에서',
    en: 'By the Hearth',
    desc: '참나무 장작에 사흘 드라이에이징한 횡성 한우 채끝, 흑마늘 쌈장 쥬. 겉은 짙은 불향, 속은 장미빛 — 손님 앞에서 마지막 결을 썰어 올립니다.',
    icon: (
      <svg viewBox="0 0 30 30" fill="none" stroke="#c9a227" strokeWidth="1.2">
        <path d="M15 26 C8 22 7 16 11 12 C11 16 13 17 14 16 C12 10 15 6 19 4 C17 9 21 10 22 14 C24 19 21 24 15 26 Z" />
        <path d="M15 22 C13 20.5 13 18 15 16.5 C17 18 17 20.5 15 22 Z" stroke="#e3c66b" />
      </svg>
    ),
  },
  {
    num: '일곱째 순배 · Rice',
    ko: '가마솥 한 끼',
    en: 'Iron Pot Rice',
    desc: '그날 도정한 쌀로 짓는 무쇠 솥밥과 제철 짠지 다섯 가지, 된장 시금국. 누룽지 숭늉까지 — 한국인의 저녁이 끝내 도착하는 자리입니다.',
    icon: (
      <svg viewBox="0 0 30 30" fill="none" stroke="#c9a227" strokeWidth="1.2">
        <path d="M6 13 H24 L22 24 A3 3 0 0 1 19 26 H11 A3 3 0 0 1 8 24 Z" />
        <path d="M4 13 H26" strokeWidth="1.4" />
        <path d="M13 9 Q14 7 13 5 M18 9 Q19 7 18 5" opacity=".7" />
      </svg>
    ),
  },
  {
    num: '여덟째 순배 · Dessert',
    ko: '달을 삼키다',
    en: 'Swallowing the Moon',
    desc: '막걸리 사바용을 채운 백자 모양 머랭 돔. 스푼을 대는 순간 달이 갈라지며 배 꿀조림과 잣 크림이 흘러나옵니다. 은한의 시그니처.',
    icon: (
      <svg viewBox="0 0 30 30" fill="none" stroke="#c9a227" strokeWidth="1.2">
        <path d="M6 18 A9 9 0 0 1 24 18 Z" />
        <path d="M4 18 H26" strokeWidth="1.4" />
        <path d="M15 9 L15 6" opacity=".8" />
        <circle cx="15" cy="4.5" r="1.4" stroke="#e3c66b" />
      </svg>
    ),
  },
  {
    num: '아홉째 순배 · Petit Four',
    ko: '배웅',
    en: 'Seeing You Off',
    desc: '하동 우전차와 흑임자 다식, 곶감 호두말이. 문 앞까지 배웅하는 마음으로 — 마지막 잔이 식을 때까지 자리는 당신의 것입니다.',
    icon: (
      <svg viewBox="0 0 30 30" fill="none" stroke="#c9a227" strokeWidth="1.2">
        <path d="M6 12 H21 V19 A7 6 0 0 1 6 19 Z" />
        <path d="M21 13.5 H24 A3 3 0 0 1 24 19 H21" opacity=".8" />
        <path d="M11 8 Q12 6 11 4 M16 8 Q17 6 16 4" opacity=".6" />
      </svg>
    ),
  },
];

/* ------------------------------------------------------------------
   후기 데이터
   ------------------------------------------------------------------ */
const REVIEWS = [
  {
    quote:
      '디저트 ‘달을 삼키다’에서 스푼을 넣는 순간, 옆자리 아내가 작게 탄성을 질렀습니다. 음식으로 사람을 울릴 수 있다는 걸 결혼 10주년 저녁에 배웠네요. 세 시간이 삼십 분처럼 흘렀습니다.',
    name: '김재현',
    date: '2026-05-17',
    dateText: '2026. 5. 17',
  },
  {
    quote:
      '해외 바이어 접대로 별실을 이용했습니다. 통역보다 음식이 먼저 대화를 풀어주더군요. 전통주 페어링의 스토리텔링에 바이어가 먼저 사진을 찍고 질문을 했습니다. 비즈니스 디너의 정답을 찾았습니다.',
    name: '박소연',
    date: '2026-04-03',
    dateText: '2026. 4. 3',
  },
  {
    quote:
      '갑각류 알레르기가 있어 늘 파인다이닝이 조심스러웠는데, 예약 때 남긴 메모 하나로 아홉 코스 전부가 저만을 위해 다시 설계되어 나왔습니다. 배려가 기교를 이기는 집. 어머니 칠순에 다시 갑니다.',
    name: '이준호',
    date: '2026-06-21',
    dateText: '2026. 6. 21',
  },
];

/* ------------------------------------------------------------------
   FAQ 데이터
   ------------------------------------------------------------------ */
const FAQS = [
  {
    q: '드레스 코드가 있나요?',
    a: (
      <>
        <b>스마트 캐주얼</b>을 권해드립니다. 정장이 필수는 아니지만, 슬리퍼·민소매·트레이닝복 차림은
        다른 손님의 식사 경험을 위해 정중히 사양하고 있습니다. 계절에 따라 실내 온도가 서늘할 수 있으니
        얇은 겉옷을 준비하시면 좋습니다.
      </>
    ),
  },
  {
    q: '알레르기나 못 먹는 재료가 있으면 어떻게 하나요?',
    a: (
      <>
        예약 시 메모로 남겨주시거나 <b>방문 3일 전까지</b> 전화로 알려주세요. 갑각류·견과·글루텐 등
        대부분의 알레르기와 채식(비건 포함) 요청에 맞춰 셰프가 동일한 완성도의 대체 코스를 설계합니다.
        당일 현장 변경은 일부 코스만 가능합니다.
      </>
    ),
  },
  {
    q: '아이와 함께 방문할 수 있나요?',
    a: (
      <>
        메인 홀은 조용한 식사 경험을 위해 <b>만 13세 이상</b>부터 입장하실 수 있습니다. 어린 자녀와
        함께라면 별실 ‘달무리’를 이용해 주세요. 별실은 연령 제한이 없으며 아이용 식기와 간단한
        키즈 코스를 준비해 드립니다.
      </>
    ),
  },
  {
    q: '와인을 가져가도 되나요? (콜키지)',
    a: (
      <>
        테이블당 <b>1병에 한해 80,000원</b>의 콜키지로 모십니다. 샴페인 잔·디캔팅 서비스가 포함되며,
        저희 리스트에 있는 와인과 동일 빈티지는 반입을 사양합니다. 특별한 병이라면 소믈리에가
        어울리는 순배를 함께 골라드립니다.
      </>
    ),
  },
  {
    q: '예약 취소와 노쇼 규정이 궁금합니다.',
    a: (
      <>
        예약 시 1인 50,000원의 예약금을 받습니다. <b>2일 전까지 취소 시 전액 환불</b>, 전일 취소 시
        50% 환불이며 당일 취소·노쇼는 환불이 어렵습니다. 28석의 작은 식당이라, 빈자리는 다른 손님의
        기다림이기도 합니다. 너른 양해 부탁드립니다.
      </>
    ),
  },
  {
    q: '기념일 연출이 가능한가요?',
    a: (
      <>
        가능합니다. 예약 시 요청하시면 <b>축하 문구를 새긴 디저트 플레이트</b>는 무료로, 계절 꽃
        연출(5만 원부터)과 케이크(사전 주문)는 유료로 준비됩니다. 프러포즈는 별실 이용을 권해드리며,
        매니저가 동선을 함께 설계해 드립니다.
      </>
    ),
  },
];

const NAV_LINKS = [
  { href: '#t11-philosophy', label: '은한의 결' },
  { href: '#t11-chef', label: '셰프' },
  { href: '#t11-course', label: '코스' },
  { href: '#t11-private', label: '프라이빗' },
  { href: '#t11-reviews', label: '후기' },
  { href: '#t11-location', label: '오시는 길' },
];

/* ------------------------------------------------------------------
   스타일 — 전부 .t11 하위로 스코프
   ------------------------------------------------------------------ */
const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Noto+Serif+KR:wght@300;400;500;600;700&display=swap');

/* ===== 0. 디자인 토큰 ===== */
.t11{
  --ink-0:   #0c0d0b;
  --ink-1:   #111310;
  --ink-2:   #171a16;
  --ink-3:   #1e221c;
  --line:    rgba(201,162,39,.22);
  --line-soft: rgba(232,228,218,.08);
  --gold:    #c9a227;
  --gold-2:  #e3c66b;
  --gold-dim:#8a7226;
  --paper:   #e9e5da;
  --paper-2: #b7b2a4;
  --paper-3: #8f8a7c;

  --serif: "Noto Serif KR", "Nanum Myeongjo", "Apple SD Gothic Neo", serif;
  --sans:  "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont,
           "Apple SD Gothic Neo", "Segoe UI", "Malgun Gothic", sans-serif;

  --fs-hero:  clamp(2.6rem, 7.2vw, 5.4rem);
  --fs-h2:    clamp(1.9rem, 4vw, 3rem);
  --fs-h3:    clamp(1.3rem, 2.4vw, 1.7rem);
  --fs-lead:  clamp(1.05rem, 1.6vw, 1.25rem);
  --fs-body:  1rem;
  --fs-small: .875rem;
  --fs-tiny:  .78rem;

  --sp-1: .5rem;
  --sp-2: 1rem;
  --sp-3: 1.75rem;
  --sp-4: 2.75rem;
  --sp-5: 4.5rem;
  --sp-6: 7rem;
  --sp-7: 10rem;

  --w-content: 1120px;
  --w-narrow:  760px;
  --ease: cubic-bezier(.22,.61,.2,1);

  font-family:var(--sans);
  font-size:var(--fs-body);
  line-height:1.75;
  letter-spacing:-.01em;
  color:var(--paper);
  background:var(--ink-1);
  overflow-x:hidden;
  -webkit-font-smoothing:antialiased;
}

/* ===== 1. 베이스 ===== */
.t11 *, .t11 *::before, .t11 *::after{ box-sizing:border-box; margin:0; padding:0; }
.t11 img, .t11 svg{ max-width:100%; display:block; }
.t11 a{ color:inherit; text-decoration:none; }
.t11 ul, .t11 ol{ list-style:none; }
.t11 button{ font:inherit; color:inherit; background:none; border:0; cursor:pointer; }
.t11 ::selection{ background:var(--gold); color:var(--ink-0); }
.t11 h1, .t11 h2, .t11 h3, .t11 .serif{
  font-family:var(--serif); font-weight:500; letter-spacing:.01em;
}

.t11 .reveal{
  opacity:0;
  transform:translateY(28px);
  transition:opacity .9s var(--ease), transform .9s var(--ease);
}
.t11 .reveal.is-in{ opacity:1; transform:none; }
.t11 .reveal[data-delay="1"]{ transition-delay:.12s; }
.t11 .reveal[data-delay="2"]{ transition-delay:.24s; }
.t11 .reveal[data-delay="3"]{ transition-delay:.36s; }
.t11 .reveal[data-delay="4"]{ transition-delay:.48s; }

@media (prefers-reduced-motion: reduce){
  .t11 *, .t11 *::before, .t11 *::after{
    animation-duration:.001s !important;
    animation-iteration-count:1 !important;
    transition-duration:.001s !important;
  }
  .t11 .reveal{ opacity:1; transform:none; }
}

.t11 .container{ width:min(var(--w-content), 100% - 3rem); margin-inline:auto; }
.t11 section{ padding-block:var(--sp-6); position:relative; scroll-margin-top:84px; }

.t11 .kicker{
  display:flex; align-items:center; gap:.9rem;
  font-size:var(--fs-tiny);
  letter-spacing:.42em;
  text-transform:uppercase;
  color:var(--gold);
  margin-bottom:var(--sp-2);
  font-weight:600;
}
.t11 .kicker::before{
  content:""; width:2.6rem; height:1px;
  background:linear-gradient(90deg, transparent, var(--gold));
}
.t11 .kicker.centered{ justify-content:center; }
.t11 .kicker.centered::after{
  content:""; width:2.6rem; height:1px;
  background:linear-gradient(270deg, transparent, var(--gold));
}
.t11 h2{
  font-size:var(--fs-h2);
  line-height:1.3;
  font-weight:500;
  margin-bottom:var(--sp-3);
}
.t11 .lead{
  font-size:var(--fs-lead);
  color:var(--paper-2);
  line-height:1.9;
  font-weight:300;
}

.t11 .btn{
  display:inline-flex; align-items:center; justify-content:center; gap:.6rem;
  padding:1rem 2.4rem;
  border:1px solid var(--gold);
  color:var(--gold-2);
  font-size:var(--fs-small);
  letter-spacing:.28em;
  text-transform:uppercase;
  font-weight:600;
  position:relative;
  overflow:hidden;
  transition:color .45s var(--ease);
  background:transparent;
}
.t11 .btn::before{
  content:""; position:absolute; inset:0;
  background:linear-gradient(120deg, var(--gold-dim), var(--gold));
  transform:scaleX(0); transform-origin:left;
  transition:transform .45s var(--ease);
  z-index:0;
}
.t11 .btn:hover::before, .t11 .btn:focus-visible::before{ transform:scaleX(1); }
.t11 .btn:hover, .t11 .btn:focus-visible{ color:var(--ink-0); }
.t11 .btn span{ position:relative; z-index:1; }
.t11 .btn--solid{ background:var(--gold); color:var(--ink-0); }
.t11 .btn--solid::before{ background:var(--gold-2); }
.t11 .btn--solid:hover{ color:var(--ink-0); }
.t11 .btn:focus-visible{ outline:2px solid var(--gold-2); outline-offset:3px; }

/* ===== 2. 내비게이션 ===== */
.t11 .nav{
  position:fixed; top:0; left:0; right:0; z-index:100;
  transition:background .5s var(--ease), border-color .5s var(--ease);
  border-bottom:1px solid transparent;
}
.t11 .nav.scrolled{
  background:rgba(12,13,11,.88);
  backdrop-filter:blur(14px);
  -webkit-backdrop-filter:blur(14px);
  border-bottom-color:var(--line-soft);
}
.t11 .nav__inner{
  width:min(var(--w-content), 100% - 3rem);
  margin-inline:auto;
  display:flex; align-items:center; justify-content:space-between;
  padding-block:1.35rem;
  transition:padding .5s var(--ease);
}
.t11 .nav.scrolled .nav__inner{ padding-block:.9rem; }
.t11 .brand{ display:flex; align-items:baseline; gap:.55rem; font-family:var(--serif); }
.t11 .brand__ko{ font-size:1.45rem; font-weight:600; letter-spacing:.24em; color:var(--paper); }
.t11 .brand__hanja{ font-size:.8rem; letter-spacing:.3em; color:var(--gold); }
.t11 .nav__links{ display:flex; gap:2.4rem; align-items:center; }
.t11 .nav__links a{
  font-size:var(--fs-small);
  letter-spacing:.14em;
  color:var(--paper-2);
  position:relative;
  padding:.3rem 0;
  transition:color .3s var(--ease);
}
.t11 .nav__links a::after{
  content:""; position:absolute; left:0; bottom:0;
  width:100%; height:1px; background:var(--gold);
  transform:scaleX(0); transform-origin:right;
  transition:transform .4s var(--ease);
}
.t11 .nav__links a:hover{ color:var(--gold-2); }
.t11 .nav__links a:hover::after{ transform:scaleX(1); transform-origin:left; }
.t11 .nav__cta{
  border:1px solid var(--line);
  padding:.55rem 1.4rem !important;
  color:var(--gold-2) !important;
  letter-spacing:.22em !important;
}
.t11 .nav__cta:hover{ background:rgba(201,162,39,.12); }
.t11 .nav__cta::after{ display:none; }

.t11 .hamburger{
  display:none;
  width:44px; height:44px;
  position:relative; z-index:110;
  align-items:center; justify-content:center;
}
.t11 .hamburger i{
  position:absolute; left:10px; right:10px; height:1.5px;
  background:var(--paper);
  transition:transform .4s var(--ease), opacity .3s, top .4s var(--ease);
}
.t11 .hamburger i:nth-child(1){ top:15px; }
.t11 .hamburger i:nth-child(2){ top:21.5px; }
.t11 .hamburger i:nth-child(3){ top:28px; }
.t11 .hamburger[aria-expanded="true"] i:nth-child(1){ top:21.5px; transform:rotate(45deg); background:var(--gold-2); }
.t11 .hamburger[aria-expanded="true"] i:nth-child(2){ opacity:0; }
.t11 .hamburger[aria-expanded="true"] i:nth-child(3){ top:21.5px; transform:rotate(-45deg); background:var(--gold-2); }

.t11 .mobile-menu{
  position:fixed; inset:0; z-index:105;
  background:rgba(12,13,11,.97);
  display:flex; flex-direction:column;
  align-items:center; justify-content:center;
  gap:2.2rem;
  opacity:0; visibility:hidden;
  transition:opacity .45s var(--ease), visibility .45s;
}
.t11 .mobile-menu.open{ opacity:1; visibility:visible; }
.t11 .mobile-menu a{
  font-family:var(--serif);
  font-size:1.5rem; letter-spacing:.3em;
  color:var(--paper-2);
  transition:color .3s, letter-spacing .4s var(--ease);
}
.t11 .mobile-menu a:hover{ color:var(--gold-2); letter-spacing:.42em; }
.t11 .mobile-menu .menu-ornament{
  width:1px; height:3rem;
  background:linear-gradient(180deg, transparent, var(--gold), transparent);
}

@media (max-width: 860px){
  .t11 .nav__links{ display:none; }
  .t11 .hamburger{ display:flex; }
}

/* ===== 3. 히어로 ===== */
.t11 .hero{
  min-height:100svh;
  display:flex; align-items:center; justify-content:center;
  text-align:center;
  padding-block:var(--sp-7) var(--sp-6);
  position:relative;
  isolation:isolate;
  background:
    radial-gradient(ellipse 90% 60% at 50% -10%, rgba(201,162,39,.10), transparent 60%),
    radial-gradient(ellipse 60% 50% at 85% 110%, rgba(201,162,39,.06), transparent 60%),
    linear-gradient(180deg, var(--ink-0) 0%, var(--ink-1) 55%, var(--ink-1) 100%);
}
.t11 .hero::before{
  content:""; position:absolute; inset:0; z-index:-1;
  background-image:
    radial-gradient(1px 1px at 12% 24%, rgba(233,229,218,.35) 0, transparent 100%),
    radial-gradient(1px 1px at 34% 12%, rgba(233,229,218,.22) 0, transparent 100%),
    radial-gradient(1.5px 1.5px at 58% 30%, rgba(227,198,107,.4) 0, transparent 100%),
    radial-gradient(1px 1px at 72% 16%, rgba(233,229,218,.28) 0, transparent 100%),
    radial-gradient(1px 1px at 88% 34%, rgba(233,229,218,.2) 0, transparent 100%),
    radial-gradient(1.5px 1.5px at 22% 44%, rgba(227,198,107,.28) 0, transparent 100%),
    radial-gradient(1px 1px at 46% 52%, rgba(233,229,218,.18) 0, transparent 100%),
    radial-gradient(1px 1px at 80% 58%, rgba(233,229,218,.22) 0, transparent 100%);
  animation:t11-twinkle 7s ease-in-out infinite alternate;
}
@keyframes t11-twinkle{ from{ opacity:.5; } to{ opacity:1; } }
.t11 .hero__inner{ position:relative; max-width:880px; padding-inline:1.5rem; }
.t11 .hero__crest{
  width:76px; height:76px; margin:0 auto var(--sp-3);
  opacity:0;
  animation:t11-heroFade 1.4s var(--ease) .2s forwards;
}
.t11 .hero__crest svg{ width:100%; height:100%; }
.t11 .hero__crest .crest-ring{
  stroke-dasharray:240; stroke-dashoffset:240;
  animation:t11-draw 2.4s var(--ease) .5s forwards;
}
@keyframes t11-draw{ to{ stroke-dashoffset:0; } }
.t11 .hero__eyebrow{
  font-size:var(--fs-tiny);
  letter-spacing:.5em;
  text-transform:uppercase;
  color:var(--gold);
  font-weight:600;
  opacity:0;
  animation:t11-heroFade 1.2s var(--ease) .55s forwards;
}
.t11 .hero h1{
  font-size:var(--fs-hero);
  line-height:1.22;
  font-weight:500;
  margin:var(--sp-3) 0;
  opacity:0;
  animation:t11-heroRise 1.4s var(--ease) .75s forwards;
}
.t11 .hero h1 em{
  font-style:normal;
  color:var(--gold-2);
  position:relative;
  white-space:nowrap;
}
.t11 .hero h1 em::after{
  content:""; position:absolute; left:0; right:0; bottom:.06em;
  height:1px; background:linear-gradient(90deg, transparent, var(--gold), transparent);
  transform:scaleX(0);
  animation:t11-lineGrow 1.4s var(--ease) 1.9s forwards;
}
@keyframes t11-lineGrow{ to{ transform:scaleX(1); } }
.t11 .hero__sub{
  font-size:var(--fs-lead);
  color:var(--paper-2);
  font-weight:300;
  max-width:34em;
  margin:0 auto var(--sp-4);
  opacity:0;
  animation:t11-heroRise 1.4s var(--ease) 1.05s forwards;
}
.t11 .hero__actions{
  display:flex; gap:1rem; justify-content:center; flex-wrap:wrap;
  opacity:0;
  animation:t11-heroFade 1.2s var(--ease) 1.35s forwards;
}
.t11 .hero__meta{
  margin-top:var(--sp-4);
  display:flex; justify-content:center; gap:2.5rem; flex-wrap:wrap;
  font-size:var(--fs-tiny);
  letter-spacing:.24em;
  color:var(--paper-3);
  text-transform:uppercase;
  opacity:0;
  animation:t11-heroFade 1.2s var(--ease) 1.6s forwards;
}
.t11 .hero__meta span{ display:flex; align-items:center; gap:.6rem; }
.t11 .hero__meta span::before{
  content:""; width:4px; height:4px; transform:rotate(45deg);
  background:var(--gold);
}
@keyframes t11-heroFade{ to{ opacity:1; } }
@keyframes t11-heroRise{
  from{ opacity:0; transform:translateY(34px); }
  to{ opacity:1; transform:none; }
}
.t11 .hero__scroll{
  position:absolute; bottom:2.2rem; left:50%; transform:translateX(-50%);
  display:flex; flex-direction:column; align-items:center; gap:.6rem;
  color:var(--paper-3);
  font-size:var(--fs-tiny); letter-spacing:.34em; text-transform:uppercase;
  opacity:0;
  animation:t11-heroFade 1.2s var(--ease) 2s forwards;
}
.t11 .hero__scroll i{
  width:1px; height:3.2rem;
  background:linear-gradient(180deg, var(--gold), transparent);
  animation:t11-scrollPulse 2.2s var(--ease) infinite;
  transform-origin:top;
}
@keyframes t11-scrollPulse{
  0%{ transform:scaleY(0); opacity:0; }
  35%{ transform:scaleY(1); opacity:1; }
  100%{ transform:scaleY(1); opacity:0; }
}

/* ===== 4. 철학 ===== */
.t11 .philosophy{ background:var(--ink-1); }
.t11 .philosophy__grid{
  display:grid;
  grid-template-columns:1.05fr .95fr;
  gap:var(--sp-5);
  align-items:center;
}
.t11 .philosophy__copy p + p{ margin-top:var(--sp-2); }
.t11 .philosophy__copy .lead{ margin-bottom:var(--sp-3); }
.t11 .philosophy__quote{
  margin-top:var(--sp-4);
  padding-left:var(--sp-3);
  border-left:1px solid var(--gold);
  font-family:var(--serif);
  font-size:1.15rem;
  color:var(--paper);
  line-height:2;
}
.t11 .philosophy__quote cite{
  display:block; margin-top:var(--sp-2);
  font-style:normal; font-family:var(--sans);
  font-size:var(--fs-tiny); letter-spacing:.3em;
  color:var(--gold); text-transform:uppercase;
}
.t11 .philosophy__visual{
  position:relative;
  aspect-ratio:4/5;
  border:1px solid var(--line);
  padding:14px;
}
.t11 .philosophy__visual::after{
  content:"銀 漢";
  position:absolute; right:-.62em; top:50%;
  transform:translateY(-50%);
  writing-mode:vertical-rl;
  font-family:var(--serif);
  font-size:1.05rem; letter-spacing:1.2em;
  color:var(--gold-dim);
  background:var(--ink-1);
  padding-block:.8em;
}
.t11 .philosophy__frame{
  width:100%; height:100%;
  background:
    radial-gradient(circle at 68% 26%, rgba(227,198,107,.22), transparent 34%),
    linear-gradient(180deg, #0b0d0f 0%, #12140f 62%, #16180f 100%);
  position:relative; overflow:hidden;
}
.t11 .philosophy__frame svg{ position:absolute; inset:0; width:100%; height:100%; }
.t11 .philosophy__stats{
  display:grid; grid-template-columns:repeat(3,1fr);
  gap:1px; background:var(--line-soft);
  border-block:1px solid var(--line-soft);
  margin-top:var(--sp-5);
}
.t11 .stat{ background:var(--ink-1); padding:var(--sp-3) var(--sp-2); text-align:center; }
.t11 .stat b{
  display:block;
  font-family:var(--serif);
  font-size:clamp(1.8rem, 3.4vw, 2.6rem);
  font-weight:500;
  color:var(--gold-2);
  line-height:1.2;
}
.t11 .stat small{
  display:block; margin-top:.4rem;
  font-size:var(--fs-tiny); letter-spacing:.2em;
  color:var(--paper-3); text-transform:uppercase;
}
@media (max-width: 900px){
  .t11 .philosophy__grid{ grid-template-columns:1fr; gap:var(--sp-4); }
  .t11 .philosophy__visual{ max-width:440px; margin-inline:auto; aspect-ratio:1/1.1; }
}

/* ===== 5. 셰프 ===== */
.t11 .chef{
  background:
    radial-gradient(ellipse 70% 60% at 15% 20%, rgba(201,162,39,.07), transparent 55%),
    var(--ink-0);
  border-block:1px solid var(--line-soft);
}
.t11 .chef__grid{
  display:grid; grid-template-columns:.9fr 1.1fr;
  gap:var(--sp-5); align-items:center;
}
.t11 .chef__portrait{
  position:relative;
  aspect-ratio:3/4;
  border:1px solid var(--line);
  overflow:hidden;
  background:linear-gradient(165deg, #14160f 0%, #0d0e0a 70%);
}
.t11 .chef__portrait svg{ width:100%; height:100%; }
.t11 .chef__portrait figcaption{
  position:absolute; left:0; right:0; bottom:0;
  padding:1.2rem 1.6rem;
  background:linear-gradient(180deg, transparent, rgba(12,13,11,.92));
  display:flex; justify-content:space-between; align-items:baseline;
}
.t11 .chef__portrait figcaption b{
  font-family:var(--serif); font-weight:500;
  font-size:1.1rem; letter-spacing:.14em;
}
.t11 .chef__portrait figcaption span{
  font-size:var(--fs-tiny); letter-spacing:.26em;
  color:var(--gold); text-transform:uppercase;
}
.t11 .chef__name{
  font-family:var(--serif);
  font-size:var(--fs-h3);
  color:var(--gold-2);
  margin-bottom:var(--sp-2);
  font-weight:500;
}
.t11 .chef__bio{ color:var(--paper-2); }
.t11 .chef__bio p + p{ margin-top:var(--sp-2); }
.t11 .chef__career{ margin-top:var(--sp-3); border-top:1px solid var(--line-soft); }
.t11 .chef__career li{
  display:flex; gap:1.6rem; align-items:baseline;
  padding:.9rem 0;
  border-bottom:1px solid var(--line-soft);
  font-size:var(--fs-small);
  transition:padding-left .35s var(--ease), border-color .35s;
}
.t11 .chef__career li:hover{ padding-left:.7rem; border-bottom-color:var(--line); }
.t11 .chef__career b{
  flex:0 0 5.2em;
  font-family:var(--serif); font-weight:500;
  color:var(--gold); letter-spacing:.06em;
}
.t11 .chef__career span{ color:var(--paper-2); }
.t11 .chef__sign{
  margin-top:var(--sp-3);
  font-family:var(--serif);
  font-size:1.3rem; letter-spacing:.5em;
  color:var(--paper-3);
}
@media (max-width: 900px){
  .t11 .chef__grid{ grid-template-columns:1fr; }
  .t11 .chef__portrait{ max-width:420px; margin-inline:auto; }
}

/* ===== 6. 코스 타임라인 ===== */
.t11 .course{ background:var(--ink-1); }
.t11 .course__head{ text-align:center; max-width:640px; margin:0 auto var(--sp-5); }
.t11 .timeline{
  position:relative;
  max-width:820px;
  margin-inline:auto;
  padding-block:var(--sp-2);
}
.t11 .timeline::before{
  content:""; position:absolute; top:0; bottom:0; left:50%;
  width:1px; transform:translateX(-50%);
  background:linear-gradient(180deg,
    transparent 0%, var(--line) 6%, var(--line) 94%, transparent 100%);
}
.t11 .tl-item{
  position:relative;
  display:grid;
  grid-template-columns:1fr 88px 1fr;
  align-items:center;
  margin-bottom:var(--sp-4);
}
.t11 .tl-item:last-child{ margin-bottom:0; }
.t11 .tl-icon{
  grid-column:2;
  width:64px; height:64px;
  margin-inline:auto;
  border:1px solid var(--line);
  border-radius:50%;
  background:var(--ink-0);
  display:flex; align-items:center; justify-content:center;
  position:relative; z-index:1;
  transition:border-color .4s var(--ease), box-shadow .4s var(--ease), transform .4s var(--ease);
}
.t11 .tl-icon svg{ width:30px; height:30px; }
.t11 .tl-item:hover .tl-icon{
  border-color:var(--gold);
  box-shadow:0 0 0 6px rgba(201,162,39,.08), 0 0 28px rgba(201,162,39,.18);
  transform:scale(1.06);
}
.t11 .tl-card{
  padding:var(--sp-3);
  border:1px solid var(--line-soft);
  background:linear-gradient(160deg, var(--ink-2), rgba(23,26,22,.4));
  position:relative;
  transition:border-color .4s var(--ease), transform .4s var(--ease);
}
.t11 .tl-item:hover .tl-card{ border-color:var(--line); transform:translateY(-3px); }
.t11 .tl-item:nth-child(odd) .tl-card{ grid-column:1; grid-row:1; text-align:right; }
.t11 .tl-item:nth-child(even) .tl-card{ grid-column:3; grid-row:1; }
.t11 .tl-num{
  font-size:var(--fs-tiny);
  letter-spacing:.4em;
  color:var(--gold);
  text-transform:uppercase;
  font-weight:600;
}
.t11 .tl-card h3{
  font-size:1.25rem;
  margin:.5rem 0 .4rem;
  font-weight:500;
}
.t11 .tl-card h3 small{
  display:block;
  font-family:var(--sans);
  font-size:var(--fs-tiny);
  letter-spacing:.22em;
  color:var(--paper-3);
  text-transform:uppercase;
  margin-top:.25rem;
}
.t11 .tl-card p{
  font-size:var(--fs-small);
  color:var(--paper-2);
  line-height:1.85;
}
.t11 .course__note{
  text-align:center;
  margin-top:var(--sp-5);
  font-size:var(--fs-small);
  color:var(--paper-3);
}
.t11 .course__note b{ color:var(--gold-2); font-weight:600; }
@media (max-width: 720px){
  .t11 .timeline::before{ left:31px; }
  .t11 .tl-item{
    grid-template-columns:62px 1fr;
    gap:0 var(--sp-2);
    margin-bottom:var(--sp-3);
  }
  .t11 .tl-icon{ grid-column:1; grid-row:1; width:52px; height:52px; align-self:start; }
  .t11 .tl-icon svg{ width:24px; height:24px; }
  .t11 .tl-item:nth-child(odd) .tl-card,
  .t11 .tl-item:nth-child(even) .tl-card{
    grid-column:2; grid-row:1; text-align:left;
  }
}

/* ===== 7. 프라이빗 & 와인 ===== */
.t11 .private{
  background:
    radial-gradient(ellipse 80% 70% at 85% 15%, rgba(201,162,39,.08), transparent 55%),
    var(--ink-0);
  border-block:1px solid var(--line-soft);
}
.t11 .private__grid{
  display:grid; grid-template-columns:repeat(2,1fr);
  gap:var(--sp-3);
  margin-top:var(--sp-4);
}
.t11 .private-card{
  border:1px solid var(--line-soft);
  background:linear-gradient(170deg, var(--ink-2) 0%, rgba(23,26,22,.35) 100%);
  padding:var(--sp-4);
  position:relative;
  overflow:hidden;
  transition:border-color .45s var(--ease), transform .45s var(--ease);
}
.t11 .private-card::before{
  content:""; position:absolute; top:0; left:0; right:0; height:1px;
  background:linear-gradient(90deg, transparent, var(--gold), transparent);
  opacity:0; transition:opacity .45s;
}
.t11 .private-card:hover{ border-color:var(--line); transform:translateY(-5px); }
.t11 .private-card:hover::before{ opacity:1; }
.t11 .private-card__icon{ width:56px; height:56px; margin-bottom:var(--sp-3); }
.t11 .private-card h3{
  font-size:var(--fs-h3);
  font-weight:500;
  margin-bottom:var(--sp-2);
}
.t11 .private-card h3 small{
  display:block; font-family:var(--sans);
  font-size:var(--fs-tiny); letter-spacing:.3em;
  color:var(--gold); text-transform:uppercase;
  margin-bottom:.5rem; font-weight:600;
}
.t11 .private-card > p{ color:var(--paper-2); font-size:var(--fs-small); line-height:1.9; }
.t11 .private-card ul{ margin-top:var(--sp-3); border-top:1px solid var(--line-soft); }
.t11 .private-card ul li{
  display:flex; justify-content:space-between; gap:1rem;
  padding:.8rem 0;
  border-bottom:1px solid var(--line-soft);
  font-size:var(--fs-small);
}
.t11 .private-card ul li span{ color:var(--paper-2); }
.t11 .private-card ul li b{ color:var(--gold-2); font-weight:600; white-space:nowrap; }
@media (max-width: 820px){
  .t11 .private__grid{ grid-template-columns:1fr; }
}

/* ===== 8. 후기 ===== */
.t11 .reviews{ background:var(--ink-1); }
.t11 .reviews h2{ text-align:center; }
.t11 .reviews__grid{
  display:grid; grid-template-columns:repeat(3,1fr);
  gap:var(--sp-3);
  margin-top:var(--sp-4);
}
.t11 .review{
  border:1px solid var(--line-soft);
  padding:var(--sp-3);
  background:var(--ink-2);
  display:flex; flex-direction:column;
  transition:border-color .4s var(--ease), transform .4s var(--ease);
}
.t11 .review:hover{ border-color:var(--line); transform:translateY(-4px); }
.t11 .review__stars{
  color:var(--gold); letter-spacing:.3em;
  font-size:.8rem; margin-bottom:var(--sp-2);
}
.t11 .review blockquote{
  font-family:var(--serif);
  font-size:1.02rem;
  line-height:2;
  color:var(--paper);
  flex:1;
}
.t11 .review blockquote::before{ content:"\\201C"; color:var(--gold); margin-right:.1em; }
.t11 .review blockquote::after{ content:"\\201D"; color:var(--gold); margin-left:.1em; }
.t11 .review footer{
  margin-top:var(--sp-3);
  padding-top:var(--sp-2);
  border-top:1px solid var(--line-soft);
  display:flex; justify-content:space-between; align-items:baseline;
  font-size:var(--fs-tiny);
}
.t11 .review footer b{ letter-spacing:.14em; color:var(--paper-2); font-weight:600; }
.t11 .review footer time{ color:var(--paper-3); letter-spacing:.1em; }
@media (max-width: 900px){
  .t11 .reviews__grid{ grid-template-columns:1fr; max-width:560px; margin-inline:auto; }
}

/* ===== 9. 예약 CTA ===== */
.t11 .reserve{
  background:
    radial-gradient(ellipse 90% 80% at 50% 120%, rgba(201,162,39,.12), transparent 60%),
    var(--ink-0);
  border-block:1px solid var(--line-soft);
  text-align:center;
}
.t11 .reserve .lead{ max-width:36em; margin-inline:auto; }
.t11 .reserve__pricing{
  display:grid; grid-template-columns:repeat(3,1fr);
  gap:1px;
  background:var(--line-soft);
  border:1px solid var(--line-soft);
  max-width:880px;
  margin:var(--sp-4) auto;
}
.t11 .price-card{
  background:var(--ink-1);
  padding:var(--sp-4) var(--sp-3);
  position:relative;
  transition:background .4s var(--ease);
}
.t11 .price-card:hover{ background:var(--ink-2); }
.t11 .price-card--feature{
  background:linear-gradient(180deg, rgba(201,162,39,.10), var(--ink-1) 65%);
}
.t11 .price-card--feature::before{
  content:"Signature";
  position:absolute; top:0; left:50%; transform:translate(-50%,-50%);
  font-size:var(--fs-tiny); letter-spacing:.3em; text-transform:uppercase;
  color:var(--ink-0); background:var(--gold);
  padding:.2rem 1rem; font-weight:700;
}
.t11 .price-card h3{
  font-size:1.1rem; letter-spacing:.2em; font-weight:500;
  margin-bottom:.3rem;
}
.t11 .price-card .time{
  font-size:var(--fs-tiny); letter-spacing:.18em;
  color:var(--paper-3); text-transform:uppercase;
}
.t11 .price-card .amount{
  font-family:var(--serif);
  font-size:clamp(1.7rem, 3vw, 2.2rem);
  color:var(--gold-2);
  margin:var(--sp-2) 0 .4rem;
  font-weight:500;
}
.t11 .price-card .amount small{ font-size:.9rem; color:var(--paper-3); letter-spacing:.05em; }
.t11 .price-card > p:last-child{ font-size:var(--fs-tiny); color:var(--paper-3); line-height:1.8; }
.t11 .reserve__contact{
  margin-top:var(--sp-4);
  display:flex; flex-direction:column; align-items:center; gap:var(--sp-2);
}
.t11 .reserve__tel{
  font-family:var(--serif);
  font-size:clamp(1.4rem, 3vw, 2rem);
  letter-spacing:.14em;
  color:var(--paper);
  transition:color .3s;
}
.t11 .reserve__tel:hover{ color:var(--gold-2); }
.t11 .reserve__hours{
  font-size:var(--fs-tiny);
  color:var(--paper-3);
  letter-spacing:.16em;
}
@media (max-width: 820px){
  .t11 .reserve__pricing{ grid-template-columns:1fr; max-width:440px; }
  .t11 .price-card--feature{ order:-1; }
}

/* ===== 10. 오시는 길 ===== */
.t11 .location{ background:var(--ink-1); }
.t11 .location__grid{
  display:grid; grid-template-columns:1.1fr .9fr;
  gap:var(--sp-5);
  align-items:stretch;
}
.t11 .location__map{
  border:1px solid var(--line);
  background:linear-gradient(160deg, #12140f, #0d0e0b);
  position:relative;
  min-height:340px;
  overflow:hidden;
}
.t11 .location__map svg{ position:absolute; inset:0; width:100%; height:100%; }
.t11 .location__map figcaption{
  position:absolute; left:1.4rem; bottom:1.2rem;
  font-size:var(--fs-tiny); letter-spacing:.24em;
  color:var(--paper-3); text-transform:uppercase;
}
.t11 .location dl{
  display:grid; gap:0;
  border-top:1px solid var(--line-soft);
  margin-top:var(--sp-3);
}
.t11 .loc-row{
  display:grid; grid-template-columns:7.5em 1fr;
  gap:1rem;
  padding:1.05rem 0;
  border-bottom:1px solid var(--line-soft);
  font-size:var(--fs-small);
}
.t11 .location dt{
  color:var(--gold);
  letter-spacing:.24em;
  font-size:var(--fs-tiny);
  text-transform:uppercase;
  font-weight:600;
  padding-top:.15em;
}
.t11 .location dd{ color:var(--paper-2); line-height:1.85; }
.t11 .location dd b{ color:var(--paper); font-weight:600; }
@media (max-width: 900px){
  .t11 .location__grid{ grid-template-columns:1fr; }
  .t11 .location__map{ min-height:260px; }
}

/* ===== 11. FAQ ===== */
.t11 .faq{
  background:var(--ink-0);
  border-top:1px solid var(--line-soft);
}
.t11 .faq h2{ text-align:center; }
.t11 .faq__list{
  max-width:var(--w-narrow);
  margin:var(--sp-4) auto 0;
  border-top:1px solid var(--line-soft);
}
.t11 .faq-item{ border-bottom:1px solid var(--line-soft); }
.t11 .faq-item > button{
  width:100%;
  display:flex; align-items:center; justify-content:space-between; gap:1.5rem;
  padding:1.5rem .4rem;
  text-align:left;
  font-family:var(--serif);
  font-size:1.08rem;
  color:var(--paper);
  transition:color .3s, padding-left .35s var(--ease);
}
.t11 .faq-item > button:hover{ color:var(--gold-2); padding-left:.9rem; }
.t11 .faq-item > button:focus-visible{ outline:2px solid var(--gold-2); outline-offset:-2px; }
.t11 .faq-item .q-mark{
  font-family:var(--serif);
  color:var(--gold); margin-right:1rem;
  flex:0 0 auto;
}
.t11 .faq-item .q-text{ flex:1; }
.t11 .faq-item .q-icon{ flex:0 0 auto; width:14px; height:14px; position:relative; }
.t11 .faq-item .q-icon::before,
.t11 .faq-item .q-icon::after{
  content:""; position:absolute; background:var(--gold);
  transition:transform .4s var(--ease);
}
.t11 .faq-item .q-icon::before{ left:0; right:0; top:6.5px; height:1px; }
.t11 .faq-item .q-icon::after{ top:0; bottom:0; left:6.5px; width:1px; }
.t11 .faq-item.open .q-icon::after{ transform:scaleY(0); }
.t11 .faq-item .a-panel{
  display:grid;
  grid-template-rows:0fr;
  transition:grid-template-rows .5s var(--ease);
}
.t11 .faq-item.open .a-panel{ grid-template-rows:1fr; }
.t11 .faq-item .a-clip{ overflow:hidden; min-height:0; }
.t11 .faq-item .a-inner{
  padding:0 .4rem 1.6rem 2.6rem;
  color:var(--paper-2);
  font-size:var(--fs-small);
  line-height:1.95;
}
.t11 .faq-item .a-inner b{ color:var(--gold-2); font-weight:600; }

/* ===== 12. 푸터 ===== */
.t11 .footer{
  background:var(--ink-0);
  border-top:1px solid var(--line);
  padding:var(--sp-5) 0 var(--sp-3);
}
.t11 .footer__grid{
  display:grid; grid-template-columns:1.4fr 1fr 1fr;
  gap:var(--sp-4);
  padding-bottom:var(--sp-4);
  border-bottom:1px solid var(--line-soft);
}
.t11 .footer__brand .brand__ko{ font-size:1.7rem; }
.t11 .footer__brand p{
  margin-top:var(--sp-2);
  font-size:var(--fs-small);
  color:var(--paper-3);
  max-width:30em;
  line-height:1.9;
}
.t11 .footer h4{
  font-size:var(--fs-tiny);
  letter-spacing:.34em;
  text-transform:uppercase;
  color:var(--gold);
  margin-bottom:var(--sp-2);
  font-weight:600;
}
.t11 .footer li{
  font-size:var(--fs-small);
  color:var(--paper-2);
  padding:.32rem 0;
}
.t11 .footer li a{ transition:color .3s; }
.t11 .footer li a:hover{ color:var(--gold-2); }
.t11 .footer__bottom{
  display:flex; justify-content:space-between; align-items:center;
  gap:1rem; flex-wrap:wrap;
  padding-top:var(--sp-3);
  font-size:var(--fs-tiny);
  color:var(--paper-3);
  letter-spacing:.08em;
}
.t11 .footer__bottom .hanja{ font-family:var(--serif); letter-spacing:.5em; color:var(--gold-dim); }
@media (max-width: 820px){
  .t11 .footer__grid{ grid-template-columns:1fr; gap:var(--sp-3); }
}

/* 맨 위로 */
.t11 .to-top{
  position:fixed; right:1.4rem; bottom:1.4rem; z-index:90;
  width:46px; height:46px;
  border:1px solid var(--line);
  background:rgba(12,13,11,.85);
  backdrop-filter:blur(8px);
  color:var(--gold-2);
  display:flex; align-items:center; justify-content:center;
  opacity:0; visibility:hidden; transform:translateY(10px);
  transition:opacity .4s var(--ease), transform .4s var(--ease), visibility .4s,
             border-color .3s, background .3s;
}
.t11 .to-top.show{ opacity:1; visibility:visible; transform:none; }
.t11 .to-top:hover{ border-color:var(--gold); background:rgba(201,162,39,.14); }

@media (max-width: 480px){
  .t11 section{ padding-block:var(--sp-5); }
  .t11 .hero__actions .btn{ width:100%; }
}
`;

/* ------------------------------------------------------------------
   컴포넌트
   ------------------------------------------------------------------ */
export default function T11FineDining() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState(-1);
  const [scrolled, setScrolled] = useState(false);
  const [showTop, setShowTop] = useState(false);
  const rootRef = useRef(null);
  const heroInnerRef = useRef(null);

  const prefersReduced = () =>
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* 스크롤 상태 — 내비 축소 & 맨 위로 버튼 */
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY || window.pageYOffset;
      setScrolled(y > 24);
      setShowTop(y > 700);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  /* IntersectionObserver 스크롤 등장 */
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;
    const els = root.querySelectorAll('.reveal');
    if (prefersReduced() || !('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('is-in'));
      return undefined;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14, rootMargin: '0px 0px -6% 0px' },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  /* 히어로 패럴랙스 (모션 축소 시 비활성) */
  useEffect(() => {
    if (prefersReduced()) return undefined;
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const el = heroInnerRef.current;
        if (el) {
          const y = window.scrollY || 0;
          if (y < window.innerHeight) {
            el.style.transform = 'translateY(' + y * 0.16 + 'px)';
            el.style.opacity = String(Math.max(0, 1 - y / (window.innerHeight * 0.9)));
          }
        }
        ticking = false;
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  /* 모바일 메뉴 열림 시 배경 스크롤 잠금 + ESC 닫기 */
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    const onKey = (e) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      document.removeEventListener('keydown', onKey);
    };
  }, [menuOpen]);

  /* 부드러운 앵커 스크롤 */
  const goTo = (e, href) => {
    e.preventDefault();
    setMenuOpen(false);
    const target = rootRef.current && rootRef.current.querySelector(href);
    if (target) {
      target.scrollIntoView({
        behavior: prefersReduced() ? 'auto' : 'smooth',
        block: 'start',
      });
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: prefersReduced() ? 'auto' : 'smooth' });
  };

  return (
    <div className="t11" ref={rootRef}>
      <style>{CSS}</style>

      {/* ============ 내비게이션 ============ */}
      <header>
        <nav className={'nav' + (scrolled ? ' scrolled' : '')} aria-label="주 메뉴">
          <div className="nav__inner">
            <a href="#t11-top" className="brand" aria-label="은한 홈으로" onClick={(e) => goTo(e, '#t11-top')}>
              <span className="brand__ko">은한</span>
              <span className="brand__hanja">銀漢</span>
            </a>
            <ul className="nav__links">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a href={link.href} onClick={(e) => goTo(e, link.href)}>{link.label}</a>
                </li>
              ))}
              <li>
                <a href="#t11-reserve" className="nav__cta" onClick={(e) => goTo(e, '#t11-reserve')}>예약하기</a>
              </li>
            </ul>
            <button
              type="button"
              className="hamburger"
              aria-expanded={menuOpen}
              aria-controls="t11-mobile-menu"
              aria-label={menuOpen ? '메뉴 닫기' : '메뉴 열기'}
              onClick={() => setMenuOpen((v) => !v)}
            >
              <i /><i /><i />
            </button>
          </div>
        </nav>
        <div
          className={'mobile-menu' + (menuOpen ? ' open' : '')}
          id="t11-mobile-menu"
          aria-hidden={!menuOpen}
        >
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href} onClick={(e) => goTo(e, link.href)}>{link.label}</a>
          ))}
          <i className="menu-ornament" aria-hidden="true" />
          <a href="#t11-reserve" style={{ color: 'var(--gold-2)' }} onClick={(e) => goTo(e, '#t11-reserve')}>예약하기</a>
        </div>
      </header>

      <main id="t11-top">

        {/* ============ 히어로 ============ */}
        <section className="hero" aria-label="은한 소개">
          <div className="hero__inner" ref={heroInnerRef}>
            <div className="hero__crest" aria-hidden="true">
              <svg viewBox="0 0 76 76" fill="none">
                <circle className="crest-ring" cx="38" cy="38" r="36" stroke="#c9a227" strokeWidth="1" />
                <circle cx="38" cy="30" r="9" stroke="#e3c66b" strokeWidth="1" />
                <path d="M20 50 Q30 42 38 50 Q46 58 56 50" stroke="#c9a227" strokeWidth="1" fill="none" />
                <circle cx="26" cy="24" r="1" fill="#e3c66b" />
                <circle cx="52" cy="22" r="1" fill="#e3c66b" />
                <circle cx="48" cy="40" r="1" fill="#c9a227" />
              </svg>
            </div>
            <p className="hero__eyebrow">Contemporary Korean Fine Dining · Seoul</p>
            <h1>
              밤하늘의 강물처럼,<br />
              계절은 <em>은한(銀漢)</em>에서<br />
              가장 깊게 흐릅니다
            </h1>
            <p className="hero__sub">
              은한은 ‘은하수’의 옛 이름입니다. 하루의 끝, 가장 어두운 시간에 가장 빛나는 것들 —
              우리는 그 마음으로 한국의 계절을 아홉 접시에 눌러 담습니다.
            </p>
            <div className="hero__actions">
              <a href="#t11-reserve" className="btn btn--solid" onClick={(e) => goTo(e, '#t11-reserve')}><span>디너 예약</span></a>
              <a href="#t11-course" className="btn" onClick={(e) => goTo(e, '#t11-course')}><span>코스 여정 보기</span></a>
            </div>
            <div className="hero__meta">
              <span>Michelin Guide Seoul 2026</span>
              <span>Chef Seo Doyun</span>
              <span>매일 2회, 28석</span>
            </div>
          </div>
          <div className="hero__scroll" aria-hidden="true">
            Scroll
            <i />
          </div>
        </section>

        {/* ============ 은한의 결 (소개/철학) ============ */}
        <section className="philosophy" id="t11-philosophy">
          <div className="container">
            <div className="philosophy__grid">
              <div className="philosophy__copy">
                <p className="kicker reveal">Our Philosophy · 은한의 결</p>
                <h2 className="reveal" data-delay="1">덜어낼수록<br />선명해지는 맛</h2>
                <p className="lead reveal" data-delay="2">
                  은한의 주방에는 규칙이 하나뿐입니다. “재료가 말하게 하라.”
                  강원의 새벽 바다에서 올라온 도미 한 마리, 지리산 자락에서 캔 어린 두릅 한 줌 —
                  우리는 그것들이 가장 저다운 순간을 기다렸다가, 조용히 접시 위로 옮깁니다.
                </p>
                <p className="reveal" data-delay="3">
                  화려한 기교 대신 정확한 온도를, 낯선 조합 대신 오래 숙성된 확신을 택합니다.
                  장은 삼 년을 묵히고, 육수는 스물네 시간을 우리며, 소금은 계절마다 굽는 정도를 달리합니다.
                  느린 것들이 쌓여 만든 한 끼가, 당신의 저녁을 오래 붙잡아 두기를 바랍니다.
                </p>
                <blockquote className="philosophy__quote reveal" data-delay="3">
                  요리는 결국 시간을 대접하는 일입니다.
                  재료가 지나온 계절과, 손님이 머무는 세 시간을 함께 차려내는 것 —
                  그것이 은한이 생각하는 환대입니다.
                  <cite>— 은한, 여는 글에서</cite>
                </blockquote>
              </div>
              <figure className="philosophy__visual reveal" data-delay="2" role="img" aria-label="달과 산 능선을 그린 은한의 상징 일러스트">
                <div className="philosophy__frame">
                  <svg viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
                    <defs>
                      <radialGradient id="t11-moonGlow" cx="50%" cy="50%" r="50%">
                        <stop offset="0%" stopColor="#e3c66b" stopOpacity=".9" />
                        <stop offset="55%" stopColor="#c9a227" stopOpacity=".35" />
                        <stop offset="100%" stopColor="#c9a227" stopOpacity="0" />
                      </radialGradient>
                      <linearGradient id="t11-ridge1" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#23271d" />
                        <stop offset="100%" stopColor="#101208" />
                      </linearGradient>
                      <linearGradient id="t11-ridge2" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#181b12" />
                        <stop offset="100%" stopColor="#0b0c07" />
                      </linearGradient>
                    </defs>
                    <circle cx="60" cy="70" r="1.4" fill="#e9e5da" opacity=".7" />
                    <circle cx="120" cy="40" r="1" fill="#e9e5da" opacity=".5" />
                    <circle cx="200" cy="90" r="1.2" fill="#e3c66b" opacity=".7" />
                    <circle cx="330" cy="60" r="1" fill="#e9e5da" opacity=".55" />
                    <circle cx="300" cy="150" r="1.3" fill="#e9e5da" opacity=".4" />
                    <circle cx="90" cy="160" r="1" fill="#e3c66b" opacity=".5" />
                    <circle cx="350" cy="210" r="1" fill="#e9e5da" opacity=".45" />
                    <circle cx="272" cy="130" r="88" fill="url(#t11-moonGlow)" />
                    <circle cx="272" cy="130" r="44" fill="#e3c66b" opacity=".92" />
                    <circle cx="258" cy="118" r="7" fill="#c9a227" opacity=".5" />
                    <circle cx="286" cy="142" r="5" fill="#c9a227" opacity=".4" />
                    <g opacity=".5">
                      <circle cx="40" cy="330" r="1" fill="#e3c66b" />
                      <circle cx="80" cy="300" r="1.2" fill="#e9e5da" />
                      <circle cx="130" cy="270" r="1" fill="#e3c66b" />
                      <circle cx="175" cy="240" r="1.3" fill="#e9e5da" />
                      <circle cx="215" cy="215" r="1" fill="#e3c66b" />
                    </g>
                    <path d="M0 340 Q70 290 140 330 T280 320 Q340 300 400 335 L400 500 L0 500 Z" fill="url(#t11-ridge1)" />
                    <path d="M0 400 Q90 360 180 395 T400 390 L400 500 L0 500 Z" fill="url(#t11-ridge2)" />
                    <path d="M20 452 H90 M130 466 H210 M250 456 H320 M340 470 H385" stroke="#c9a227" strokeWidth="1" opacity=".35" />
                    <path d="M60 478 H140 M230 482 H300" stroke="#c9a227" strokeWidth="1" opacity=".2" />
                  </svg>
                </div>
              </figure>
            </div>

            <div className="philosophy__stats">
              <div className="stat reveal"><b>28</b><small>Seats Only</small></div>
              <div className="stat reveal" data-delay="1"><b>9</b><small>Course Journey</small></div>
              <div className="stat reveal" data-delay="2"><b>72<span style={{ fontSize: '.55em' }}>h</span></b><small>발효·숙성의 시간</small></div>
            </div>
          </div>
        </section>

        {/* ============ 셰프 ============ */}
        <section className="chef" id="t11-chef">
          <div className="container">
            <div className="chef__grid">
              <figure className="chef__portrait reveal" role="img" aria-label="셰프 서도윤의 실루엣 일러스트">
                <svg viewBox="0 0 300 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
                  <defs>
                    <linearGradient id="t11-chefBg" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor="#191c12" />
                      <stop offset="100%" stopColor="#0c0d09" />
                    </linearGradient>
                    <linearGradient id="t11-chefBody" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#2a2e22" />
                      <stop offset="100%" stopColor="#14160f" />
                    </linearGradient>
                  </defs>
                  <rect width="300" height="400" fill="url(#t11-chefBg)" />
                  <circle cx="150" cy="150" r="104" stroke="#c9a227" strokeWidth="1" fill="none" opacity=".4" />
                  <circle cx="150" cy="150" r="118" stroke="#c9a227" strokeWidth=".5" fill="none" opacity=".2" />
                  <ellipse cx="150" cy="128" rx="46" ry="52" fill="url(#t11-chefBody)" />
                  <path d="M150 168 C 96 176 66 220 58 300 L58 400 L242 400 L242 300 C 234 220 204 176 150 168 Z" fill="url(#t11-chefBody)" />
                  <path d="M150 190 L150 330" stroke="#c9a227" strokeWidth="1" opacity=".55" />
                  <circle cx="138" cy="230" r="1.6" fill="#c9a227" opacity=".7" />
                  <circle cx="138" cy="258" r="1.6" fill="#c9a227" opacity=".7" />
                  <circle cx="138" cy="286" r="1.6" fill="#c9a227" opacity=".7" />
                  <path d="M120 196 Q150 214 180 196" stroke="#c9a227" strokeWidth="1" fill="none" opacity=".5" />
                  <circle cx="52" cy="60" r="1.2" fill="#e3c66b" opacity=".7" />
                  <circle cx="248" cy="88" r="1" fill="#e9e5da" opacity=".5" />
                  <circle cx="226" cy="46" r="1.2" fill="#e3c66b" opacity=".6" />
                </svg>
                <figcaption>
                  <b>서도윤 徐道允</b>
                  <span>Executive Chef</span>
                </figcaption>
              </figure>

              <div className="chef__copy">
                <p className="kicker reveal">The Chef · 부엌을 지키는 사람</p>
                <h2 className="reveal" data-delay="1">불 앞에서 스무 해,<br />여전히 첫 접시처럼</h2>
                <p className="chef__name reveal" data-delay="2">셰프 서도윤</p>
                <div className="chef__bio reveal" data-delay="2">
                  <p>
                    전남 강진의 종갓집 부엌에서 자랐습니다. 할머니가 장독을 여닫는 소리로 계절을 배웠고,
                    파리와 코펜하겐의 주방에서 기술을 벼렸으며, 다시 한국의 산과 바다로 돌아와 은한을 열었습니다.
                  </p>
                  <p>
                    그의 요리는 “한식의 문법으로 쓰는 현대의 시”라 불립니다. 서양의 정교한 화법 위에
                    장(醬)과 발효, 제철이라는 한국의 어휘를 얹어 — 낯설지만 그리운 맛을 짓습니다.
                  </p>
                </div>
                <ul className="chef__career reveal" data-delay="3">
                  <li><b>2006</b><span>파리 Le Cordon Bleu 수석 졸업, Guy Savoy 입성</span></li>
                  <li><b>2011</b><span>코펜하겐 Noma — 발효 연구 파트 수셰프</span></li>
                  <li><b>2015</b><span>서울 ‘온담’ 헤드셰프, 미쉐린 1스타 획득</span></li>
                  <li><b>2020</b><span>은한(銀漢) 오픈 — 오너 셰프</span></li>
                  <li><b>2024</b><span>미쉐린 가이드 서울 2스타 · 아시아 50 베스트 21위</span></li>
                </ul>
                <p className="chef__sign reveal" data-delay="4" aria-hidden="true">徐 道 允</p>
              </div>
            </div>
          </div>
        </section>

        {/* ============ 코스 타임라인 ============ */}
        <section className="course" id="t11-course">
          <div className="container">
            <div className="course__head">
              <p className="kicker centered reveal">Tasting Journey · 아홉 순배</p>
              <h2 className="reveal" data-delay="1">해가 지고 별이 뜨기까지,<br />아홉 번의 순배</h2>
              <p className="lead reveal" data-delay="2">
                은한의 코스는 ‘순배(巡杯)’라 부릅니다. 잔이 도는 순서처럼,
                가벼운 설렘에서 깊은 여운까지 — 약 세 시간의 여정입니다.
              </p>
            </div>

            <div className="timeline">
              {COURSES.map((c) => (
                <article className="tl-item reveal" key={c.ko}>
                  <div className="tl-card">
                    <p className="tl-num">{c.num}</p>
                    <h3>{c.ko} <small>{c.en}</small></h3>
                    <p>{c.desc}</p>
                  </div>
                  <div className="tl-icon" aria-hidden="true">
                    {c.icon}
                  </div>
                </article>
              ))}
            </div>

            <p className="course__note reveal">
              코스 구성은 <b>그날의 산지 상황</b>에 따라 조금씩 달라집니다.
              알레르기와 기피 식재료는 예약 시 알려주시면 셰프가 직접 대안을 준비합니다.
            </p>
          </div>
        </section>

        {/* ============ 프라이빗 & 와인 ============ */}
        <section className="private" id="t11-private">
          <div className="container">
            <p className="kicker reveal">Private &amp; Pairing · 더 깊은 자리</p>
            <h2 className="reveal" data-delay="1">단둘의 기념일부터<br />열두 분의 비즈니스까지</h2>

            <div className="private__grid">
              <article className="private-card reveal" data-delay="1">
                <div className="private-card__icon" aria-hidden="true">
                  <svg viewBox="0 0 56 56" fill="none" stroke="#c9a227" strokeWidth="1.2">
                    <rect x="8" y="12" width="40" height="34" rx="1" />
                    <path d="M28 12 V46" opacity=".6" />
                    <path d="M8 22 H48" opacity=".4" />
                    <circle cx="24" cy="30" r="1.6" fill="#e3c66b" stroke="none" />
                    <circle cx="32" cy="30" r="1.6" fill="#e3c66b" stroke="none" />
                    <path d="M14 8 L14 12 M42 8 L42 12" opacity=".7" />
                  </svg>
                </div>
                <h3><small>Private Dining</small>별실 ‘달무리’</h3>
                <p>
                  메인 홀과 완전히 분리된 8~12인 별실입니다. 전담 서버와 소믈리에가 배정되며,
                  상견례·기념일·비즈니스 미팅에 맞춘 맞춤 코스와 화기(花器) 연출,
                  개별 음향까지 — 문이 닫히는 순간 오직 당신들의 시간이 됩니다.
                </p>
                <ul>
                  <li><span>수용 인원</span><b>8 – 12명</b></li>
                  <li><span>룸 미니멈 (디너 기준)</span><b>1,800,000원</b></li>
                  <li><span>맞춤 메뉴 협의</span><b>3일 전까지</b></li>
                  <li><span>꽃·케이크·축하 연출</span><b>사전 예약제</b></li>
                </ul>
              </article>

              <article className="private-card reveal" data-delay="2">
                <div className="private-card__icon" aria-hidden="true">
                  <svg viewBox="0 0 56 56" fill="none" stroke="#c9a227" strokeWidth="1.2">
                    <path d="M18 8 H38 C38 20 34 26 28 27 C22 26 18 20 18 8 Z" />
                    <path d="M28 27 V44" />
                    <path d="M18 48 H38" strokeWidth="1.4" />
                    <path d="M28 44 Q22 44 18 48 M28 44 Q34 44 38 48" opacity=".7" />
                    <path d="M20 12 H36" stroke="#e3c66b" opacity=".7" />
                  </svg>
                </div>
                <h3><small>Wine &amp; Sool Pairing</small>잔의 순례</h3>
                <p>
                  소믈리에 한서린이 이끄는 두 갈래의 페어링. 부르고뉴와 모젤을 잇는 클래식 와인 코스,
                  그리고 면천 두견주부터 담양 죽력고까지 — 한국 전통주로 아홉 순배를 따라 걷는
                  ‘술의 은하수’ 코스 중 선택하실 수 있습니다.
                </p>
                <ul>
                  <li><span>클래식 와인 페어링 · 6잔</span><b>150,000원</b></li>
                  <li><span>전통주 페어링 · 6잔</span><b>120,000원</b></li>
                  <li><span>논알콜 티 페어링 · 5잔</span><b>70,000원</b></li>
                  <li><span>콜키지 (병당 · 1병 한정)</span><b>80,000원</b></li>
                </ul>
              </article>
            </div>
          </div>
        </section>

        {/* ============ 후기 ============ */}
        <section className="reviews" id="t11-reviews">
          <div className="container">
            <p className="kicker centered reveal">Guest Notes · 다녀간 마음들</p>
            <h2 className="reveal" data-delay="1">식탁 위에 남겨진 문장들</h2>

            <div className="reviews__grid">
              {REVIEWS.map((r, i) => (
                <article className="review reveal" data-delay={String(i + 1)} key={r.name}>
                  <p className="review__stars" aria-label="별점 5점 만점에 5점">★ ★ ★ ★ ★</p>
                  <blockquote>{r.quote}</blockquote>
                  <footer>
                    <b>{r.name}</b>
                    <time dateTime={r.date}>{r.dateText}</time>
                  </footer>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ============ 예약 CTA ============ */}
        <section className="reserve" id="t11-reserve">
          <div className="container">
            <p className="kicker centered reveal">Reservation · 자리를 마련해 두겠습니다</p>
            <h2 className="reveal" data-delay="1">오늘 밤, 은하수가 흐르는<br />식탁으로 초대합니다</h2>
            <p className="lead reveal" data-delay="2">
              모든 좌석은 예약제로 운영됩니다. 매월 1일 오전 10시,
              다음 달 예약이 네이버 예약과 전화로 동시에 열립니다.
            </p>

            <div className="reserve__pricing">
              <div className="price-card reveal" data-delay="1">
                <h3>런치 순배</h3>
                <p className="time">Lunch · 12:00 / 13:30 (2부제)</p>
                <p className="amount">145,000<small>원</small></p>
                <p>7코스 · 약 2시간<br />주중 한정 · 티 페어링 추천</p>
              </div>
              <div className="price-card price-card--feature reveal" data-delay="2">
                <h3>디너 아홉 순배</h3>
                <p className="time">Dinner · 18:00 / 20:30 (2부제)</p>
                <p className="amount">280,000<small>원</small></p>
                <p>9코스 · 약 3시간<br />셰프 카운터석 선택 가능</p>
              </div>
              <div className="price-card reveal" data-delay="3">
                <h3>페어링 추가</h3>
                <p className="time">Wine / Sool / Tea</p>
                <p className="amount">70,000<small>원부터</small></p>
                <p>와인 15만 · 전통주 12만 · 티 7만<br />소믈리에 맞춤 구성</p>
              </div>
            </div>

            <div className="reserve__contact reveal" data-delay="2">
              <a className="btn btn--solid" href="tel:0221230011"><span>전화 예약 02 - 2123 - 0011</span></a>
              <a className="reserve__tel" href="tel:0221230011" aria-label="예약 전화 02-2123-0011">02 · 2123 · 0011</a>
              <p className="reserve__hours">
                예약 문의 응대 — 화요일부터 일요일 · 오전 10시 ~ 오후 8시 · 매주 월요일 정기 휴무
              </p>
            </div>
          </div>
        </section>

        {/* ============ 오시는 길 ============ */}
        <section className="location" id="t11-location">
          <div className="container">
            <div className="location__grid">
              <figure className="location__map reveal" role="img" aria-label="은한 위치 약도 — 압구정로데오역 5번 출구에서 도보 6분">
                <svg viewBox="0 0 520 380" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
                  <defs>
                    <linearGradient id="t11-mapBg" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor="#14160f" />
                      <stop offset="100%" stopColor="#0c0d0a" />
                    </linearGradient>
                  </defs>
                  <rect width="520" height="380" fill="url(#t11-mapBg)" />
                  <path d="M0 120 H520" stroke="#3a3d33" strokeWidth="14" opacity=".8" />
                  <path d="M0 120 H520" stroke="#c9a227" strokeWidth="1" strokeDasharray="10 12" opacity=".5" />
                  <path d="M150 0 V380" stroke="#33362c" strokeWidth="10" opacity=".8" />
                  <path d="M360 0 V380" stroke="#2c2f26" strokeWidth="8" opacity=".7" />
                  <path d="M150 260 H520" stroke="#2c2f26" strokeWidth="8" opacity=".7" />
                  <rect x="180" y="150" width="150" height="80" fill="#181b13" stroke="#2c2f26" />
                  <rect x="390" y="150" width="100" height="80" fill="#161910" stroke="#2c2f26" />
                  <rect x="180" y="290" width="150" height="70" fill="#161910" stroke="#2c2f26" />
                  <rect x="30" y="150" width="90" height="180" fill="#181b13" stroke="#2c2f26" />
                  <circle cx="150" cy="120" r="12" fill="#0c0d0a" stroke="#c9a227" strokeWidth="1.5" />
                  <text x="150" y="125" textAnchor="middle" fill="#e3c66b" fontSize="11" fontFamily="sans-serif">M</text>
                  <text x="150" y="96" textAnchor="middle" fill="#8f8a7c" fontSize="12" fontFamily="sans-serif" letterSpacing="2">압구정로데오 5번 출구</text>
                  <path d="M162 120 Q260 120 260 190 L260 258" stroke="#e3c66b" strokeWidth="1.6" strokeDasharray="6 7" fill="none" />
                  <g>
                    <circle cx="260" cy="262" r="26" fill="rgba(201,162,39,.12)" />
                    <circle cx="260" cy="262" r="8" fill="#c9a227" />
                    <circle cx="260" cy="262" r="14" fill="none" stroke="#c9a227" strokeWidth="1" opacity=".7" />
                    <text x="260" y="308" textAnchor="middle" fill="#e9e5da" fontSize="15" fontFamily="serif" letterSpacing="6">은한 銀漢</text>
                  </g>
                  <circle cx="60" cy="50" r="1.3" fill="#e3c66b" opacity=".6" />
                  <circle cx="470" cy="40" r="1" fill="#e9e5da" opacity=".5" />
                  <circle cx="430" cy="330" r="1.2" fill="#e3c66b" opacity=".5" />
                </svg>
                <figcaption>Map Illustration — 도보 약 6분</figcaption>
              </figure>

              <div>
                <p className="kicker reveal">Visit · 오시는 길</p>
                <h2 className="reveal" data-delay="1">골목 끝,<br />등불 하나가 문패입니다</h2>
                <dl className="reveal" data-delay="2">
                  <div className="loc-row">
                    <dt>주소</dt>
                    <dd><b>서울 강남구 언주로168길 27, 2층</b><br />간판 대신 골드 등불과 ‘銀漢’ 문패를 찾아주세요.</dd>
                  </div>
                  <div className="loc-row">
                    <dt>지하철</dt>
                    <dd>수인분당선 <b>압구정로데오역 5번 출구</b> 도보 6분<br />3호선 압구정역 3번 출구 도보 12분</dd>
                  </div>
                  <div className="loc-row">
                    <dt>주차</dt>
                    <dd>발레파킹 무료 제공 (건물 앞 상시 대기)<br />대형 차량은 예약 시 미리 알려주세요.</dd>
                  </div>
                  <div className="loc-row">
                    <dt>영업시간</dt>
                    <dd>런치 <b>12:00 – 15:00</b> · 디너 <b>18:00 – 23:00</b><br />라스트 오더 디너 20:30 · <b>매주 월요일 휴무</b></dd>
                  </div>
                  <div className="loc-row">
                    <dt>문의</dt>
                    <dd>전화 <b>02-2123-0011</b> · 카카오채널 <b>@eunhan</b><br />reserve@eunhan-dining.kr</dd>
                  </div>
                </dl>
              </div>
            </div>
          </div>
        </section>

        {/* ============ FAQ ============ */}
        <section className="faq" id="t11-faq">
          <div className="container">
            <p className="kicker centered reveal">Guide · 이용 안내</p>
            <h2 className="reveal" data-delay="1">방문 전, 자주 여쭤보시는 것들</h2>

            <div className="faq__list reveal" data-delay="2">
              {FAQS.map((item, i) => (
                <div className={'faq-item' + (openFaq === i ? ' open' : '')} key={item.q}>
                  <button
                    type="button"
                    aria-expanded={openFaq === i}
                    aria-controls={'t11-faq-a' + i}
                    onClick={() => setOpenFaq(openFaq === i ? -1 : i)}
                  >
                    <span className="q-mark" aria-hidden="true">問</span>
                    <span className="q-text">{item.q}</span>
                    <span className="q-icon" aria-hidden="true" />
                  </button>
                  <div className="a-panel" id={'t11-faq-a' + i} role="region">
                    <div className="a-clip">
                      <div className="a-inner">{item.a}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

      </main>

      {/* ============ 푸터 ============ */}
      <footer className="footer">
        <div className="container">
          <div className="footer__grid">
            <div className="footer__brand">
              <p className="brand"><span className="brand__ko">은한</span><span className="brand__hanja">銀漢</span></p>
              <p>
                밤하늘의 강, 은하수의 옛 이름 ‘은한’.
                한국의 계절과 발효의 시간을 아홉 접시에 담는
                컨템포러리 파인다이닝입니다.
              </p>
            </div>
            <div>
              <h4>Menu</h4>
              <ul>
                <li><a href="#t11-philosophy" onClick={(e) => goTo(e, '#t11-philosophy')}>은한의 결</a></li>
                <li><a href="#t11-chef" onClick={(e) => goTo(e, '#t11-chef')}>셰프 서도윤</a></li>
                <li><a href="#t11-course" onClick={(e) => goTo(e, '#t11-course')}>아홉 순배 코스</a></li>
                <li><a href="#t11-private" onClick={(e) => goTo(e, '#t11-private')}>프라이빗 · 페어링</a></li>
                <li><a href="#t11-faq" onClick={(e) => goTo(e, '#t11-faq')}>이용 안내</a></li>
              </ul>
            </div>
            <div>
              <h4>Contact</h4>
              <ul>
                <li>서울 강남구 언주로168길 27, 2층</li>
                <li>02-2123-0011</li>
                <li>reserve@eunhan-dining.kr</li>
                <li>런치 12:00–15:00 · 디너 18:00–23:00</li>
                <li>매주 월요일 휴무</li>
              </ul>
            </div>
          </div>
          <div className="footer__bottom">
            <span>© 2026 EUNHAN Fine Dining. All rights reserved. · 본 페이지는 데모용 템플릿입니다.</span>
            <span className="hanja">銀 漢 之 味</span>
          </div>
        </div>
      </footer>

      <button
        type="button"
        className={'to-top' + (showTop ? ' show' : '')}
        aria-label="맨 위로 이동"
        onClick={scrollToTop}
      >
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.4">
          <path d="M7 12 V2 M2 7 L7 2 L12 7" />
        </svg>
      </button>
    </div>
  );
}
