// 템플릿: 트립팔레트(TripPalette) — 여행사 패키지 상품 랜딩페이지 / 비비드 멀티컬러(오렌지 #FF7A00 · 코럴 #FF4D6D · 바이올렛 #7C5CFF)
import { useEffect, useRef, useState } from 'react';

export const meta = {
  id: '15',
  name: '트립팔레트 여행사 랜딩',
  brand: '트립팔레트',
  category: '외식·숙박·여행',
  color: 'linear-gradient(135deg,#FF7A00 0%,#FF4D6D 45%,#7C5CFF 100%)',
  concept: '여행지별 시그니처 그라디언트 카드로 색을 입힌 비비드 멀티컬러 패키지 여행사',
};

/* ---------- 데이터 ---------- */

const CHECK_SUN = '#E85D00';
const CHECK_TEAL = '#00867B';
const CHECK_VIOLET = '#5B3EE8';

const faqData = [
  {
    q: '예약은 어떻게 하고, 계약금은 얼마인가요?',
    a: "전화(02-1234-5678) 또는 카카오톡 채널 '트립팔레트'로 상담 후, 1인 10만 원의 계약금을 입금하시면 좌석이 확정됩니다. 잔금은 출발 14일 전까지 납부하시면 되고, 계약과 동시에 확정 일정표와 여행자 보험 증서를 보내드립니다.",
  },
  {
    q: '취소 및 환불 규정이 궁금해요.',
    a: '출발 30일 전까지는 위약금 없이 전액 환불됩니다. 이후에는 국외여행 표준약관에 따라 출발 20일 전 10%, 10일 전 15%, 8일 전 20%, 1일 전 30%, 당일 50%의 취소 수수료가 발생합니다. 천재지변·감염병 등으로 인한 취소는 별도 특약으로 전액 보호됩니다.',
  },
  {
    q: '혼자 참여해도 되나요? 1인 추가 요금이 있나요?',
    a: "물론입니다. 매월 첫째 주 출발편은 '혼행 환영' 회차로 운영되어 1인 룸 추가 요금(싱글차지)이 면제됩니다. 그 외 회차는 상품별로 15만~40만 원의 싱글차지가 있으며, 동성 룸메이트 매칭을 신청하시면 면제됩니다.",
  },
  {
    q: '표시된 가격 외에 현지에서 더 내야 하는 비용이 있나요?',
    a: '없습니다. 유류할증료·제세공과금·기사 및 가이드 경비까지 모두 포함된 최종 가격입니다. 일정표에 없는 선택 관광을 현지에서 권유하는 일도 없으며, 개인 쇼핑·자유식 식대만 별도로 준비하시면 됩니다.',
  },
  {
    q: '아이나 어르신과 함께해도 무리 없는 일정인가요?',
    a: '모든 상품에 걷기 강도(1~5단계)를 표기하고 있습니다. 상담 시 동행자 연령을 알려주시면 오르막·계단이 적은 코스로 일정을 조정해 드리고, 유모차·휠체어 동반 시 전용 차량을 배정합니다. 만 12세 미만은 상품가의 10%가 할인됩니다.',
  },
];

const timelineData = [
  {
    day: 'Day 1 · 설렘의 시작',
    title: '인천 출발 → 다낭 도착, 미케비치 체크인',
    desc: '오전 전세기로 출발해 현지 시간 오후 1시 다낭 도착. 전용 차량으로 리조트 이동 후 짐을 풀고, 미케비치 해변 산책과 오션뷰 웰컴 디너로 첫날을 마무리합니다.',
    chips: ['전세기 5시간', '웰컴 디너', '해변 산책'],
  },
  {
    day: 'Day 2 · 구름 위의 하루',
    title: '바나힐 테마파크 & 골든브릿지',
    desc: '세계에서 가장 긴 케이블카를 타고 해발 1,487m 바나힐로 오릅니다. 거대한 손이 떠받치는 골든브릿지에서 인생 사진을 남기고, 프랑스 마을과 판타지 파크를 자유롭게 즐깁니다.',
    chips: ['케이블카', '골든브릿지', '뷔페 중식 포함'],
  },
  {
    day: 'Day 3 · 등불의 밤',
    title: '호이안 올드타운 & 야경 보트 투어',
    desc: '오전은 리조트 수영장에서 느긋하게. 오후엔 세계문화유산 호이안 올드타운으로 이동해 재단 골목과 로컬 카페를 둘러보고, 해 질 녘 투본강에서 소원 등불을 띄우는 보트에 오릅니다.',
    chips: ['유네스코 유산', '등불 보트', '로컬 맛집 디너'],
  },
  {
    day: 'Day 4 · 나만의 속도로',
    title: '자유일 — 스파 · 쿠킹클래스 · 스노클링 중 선택',
    desc: '취향대로 고르는 하루. 90분 아로마 스파, 베트남 가정식 쿠킹클래스, 참섬 스노클링 중 하나가 기본 포함되며, 아무것도 안 하고 풀사이드에서 쉬는 선택지도 언제나 열려 있습니다.',
    chips: ['선택 액티비티 1종 포함', '전담 매니저 대기'],
  },
  {
    day: 'Day 5 · 여운을 담아',
    title: '한시장 기념품 쇼핑 → 인천 도착',
    desc: '레이트 체크아웃 후 한시장에서 커피와 라탄 소품을 담아 갑니다. 오후 전세기로 출발해 저녁 인천 도착 — 짐을 찾는 순간까지 전담 매니저가 함께합니다.',
    chips: ['레이트 체크아웃', '기념품 시장'],
  },
];

const stripItems = [
  ['#FF7A00', '제주 에메랄드 코스 오픈'],
  ['#FF4D6D', '파리·프라하 10일 얼리버드'],
  ['#00B8A9', '다낭 전세기 좌석 한정'],
  ['#FF8FB8', '오사카 벚꽃 시즌 예약 시작'],
  ['#2E9BFF', '스위스 알프스 하이킹 신규'],
  ['#FFD23F', '발리 풀빌라 2인 특가'],
];

/* ---------- 재사용 아이콘 ---------- */

function CheckIcon({ color }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="m5 13 4 4L19 7" />
    </svg>
  );
}

function CrossIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="#B9BDCC" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
      <path d="M6 6l12 12M18 6L6 18" />
    </svg>
  );
}

function StarIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z" />
    </svg>
  );
}

function PhoneIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={props.bold ? '2.4' : '2'} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...(props.size ? { width: props.size, height: props.size } : {})}>
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.9.35 1.79.68 2.64a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.44-1.25a2 2 0 0 1 2.11-.45c.85.33 1.74.56 2.64.68A2 2 0 0 1 22 16.92z" />
    </svg>
  );
}

function ChatIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
    </svg>
  );
}

function ClockIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="10" />
      <path d="M12 6v6l4 2" />
    </svg>
  );
}

function LogoMark({ withDefs }) {
  return (
    <svg className="t15-logo__mark" viewBox="0 0 40 40" aria-hidden="true">
      {withDefs && (
        <defs>
          <linearGradient id="t15-lg-logo" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#FF7A00" />
            <stop offset=".5" stopColor="#FF4D6D" />
            <stop offset="1" stopColor="#7C5CFF" />
          </linearGradient>
        </defs>
      )}
      <circle cx="20" cy="20" r="18" fill="url(#t15-lg-logo)" />
      <path d="M8 24 L20 9 L24 17 L32 20 L23 22 L19 31 Z" fill="#fff" opacity=".95" />
    </svg>
  );
}

/* ---------- 메인 컴포넌트 ---------- */

export default function T15TravelAgency() {
  const rootRef = useRef(null);
  const faqRefs = useRef([]);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState(-1);

  /* 헤더 스크롤 상태 */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  /* ESC·리사이즈 시 모바일 메뉴 닫기 */
  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') setMenuOpen(false); };
    const onResize = () => { if (window.innerWidth > 860) setMenuOpen(false); };
    document.addEventListener('keydown', onKey);
    window.addEventListener('resize', onResize, { passive: true });
    return () => {
      document.removeEventListener('keydown', onKey);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  /* 부드러운 앵커 스크롤 (고정 헤더 오프셋 보정, 클릭 위임) */
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;
    const HEADER_OFFSET = 84;
    const onClick = (e) => {
      const anchor = e.target.closest('a[href^="#"]');
      if (!anchor || !root.contains(anchor)) return;
      const id = anchor.getAttribute('href');
      if (!id || id.length < 2) return;
      const target = root.querySelector(id);
      if (!target) return;
      e.preventDefault();
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const top = target.getBoundingClientRect().top + window.pageYOffset - HEADER_OFFSET;
      window.scrollTo({ top: Math.max(top, 0), behavior: reduced ? 'auto' : 'smooth' });
    };
    root.addEventListener('click', onClick);
    return () => root.removeEventListener('click', onClick);
  }, []);

  /* IntersectionObserver 스크롤 등장 */
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;
    const els = root.querySelectorAll('.t15-reveal');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || !('IntersectionObserver' in window)) {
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
      { threshold: 0.14, rootMargin: '0px 0px -40px' },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  /* 히어로 숫자 카운트업 */
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;
    const counters = root.querySelectorAll('[data-count]');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const rafIds = [];
    const animate = (el) => {
      const end = parseInt(el.dataset.count, 10);
      const suffix = el.dataset.suffix || '';
      if (reduced) {
        el.textContent = end.toLocaleString('ko-KR') + suffix;
        return;
      }
      const dur = 1600;
      let start = null;
      const step = (ts) => {
        if (!start) start = ts;
        const p = Math.min((ts - start) / dur, 1);
        const eased = 1 - Math.pow(1 - p, 3);
        el.textContent = Math.round(end * eased).toLocaleString('ko-KR') + suffix;
        if (p < 1) rafIds.push(requestAnimationFrame(step));
      };
      rafIds.push(requestAnimationFrame(step));
    };
    let cio = null;
    if ('IntersectionObserver' in window) {
      cio = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              animate(entry.target);
              cio.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.6 },
      );
      counters.forEach((el) => cio.observe(el));
    } else {
      counters.forEach(animate);
    }
    return () => {
      if (cio) cio.disconnect();
      rafIds.forEach((id) => cancelAnimationFrame(id));
    };
  }, []);

  const toggleFaq = (i) => setOpenFaq((cur) => (cur === i ? -1 : i));

  const dot = (c) => ({ background: c });

  return (
    <div className="t15" ref={rootRef}>
      <style>{`
/* ==========================================================
   0. 디자인 토큰 (t15 스코프)
   ========================================================== */
.t15{
  --sun:#FF7A00;
  --sun-deep:#E85D00;
  --coral:#FF4D6D;
  --teal:#00B8A9;
  --teal-deep:#00867B;
  --violet:#7C5CFF;
  --violet-deep:#5B3EE8;
  --sky:#2E9BFF;
  --lemon:#FFD23F;
  --pink:#FF8FB8;

  --ink:#1B2033;
  --ink-soft:#4A5068;
  --ink-mute:#6E7590;
  --paper:#FFFDF8;
  --paper-warm:#FFF6EC;
  --paper-cool:#F3F7FF;
  --line:#ECE7DD;
  --white:#FFFFFF;

  --grad-jeju:linear-gradient(135deg,#00C292 0%,#00A98F 42%,#FF8A3D 100%);
  --grad-europe:linear-gradient(135deg,#8B7CF7 0%,#B786F5 48%,#FB7185 100%);
  --grad-sea:linear-gradient(135deg,#FF7E45 0%,#FF5E62 45%,#00A6A6 100%);
  --grad-japan:linear-gradient(135deg,#FF9EC1 0%,#FF6A9E 55%,#8E63E8 100%);
  --grad-bali:linear-gradient(135deg,#00B8A9 0%,#0E9F6E 55%,#B7D340 100%);
  --grad-swiss:linear-gradient(135deg,#38BDF8 0%,#4F7DF5 55%,#7C5CFF 100%);

  --font-body:"Pretendard Variable",Pretendard,-apple-system,BlinkMacSystemFont,"Apple SD Gothic Neo","Malgun Gothic",system-ui,sans-serif;
  --font-display:"Jua","Pretendard Variable",Pretendard,-apple-system,system-ui,sans-serif;

  --fs-hero:clamp(2.3rem,5.4vw,4.1rem);
  --fs-h2:clamp(1.7rem,3.4vw,2.5rem);
  --fs-h3:clamp(1.15rem,2vw,1.4rem);
  --fs-lead:clamp(1.02rem,1.6vw,1.2rem);
  --fs-body:1rem;
  --fs-small:.875rem;
  --fs-tiny:.78rem;

  --space-2:1rem;
  --space-3:1.5rem;
  --space-4:2.5rem;
  --space-5:4rem;
  --space-6:6.5rem;

  --radius-s:12px;
  --radius-m:20px;
  --radius-l:28px;
  --radius-pill:999px;

  --shadow-soft:0 8px 30px rgba(27,32,51,.08);
  --shadow-lift:0 18px 44px rgba(27,32,51,.16);
  --shadow-pop:0 12px 34px rgba(255,122,0,.28);

  --header-h:72px;
  --ease-bounce:cubic-bezier(.34,1.56,.64,1);
  --ease-out:cubic-bezier(.22,1,.36,1);
}

/* ==========================================================
   1. 베이스
   ========================================================== */
.t15,.t15 *,.t15 *::before,.t15 *::after{box-sizing:border-box;margin:0;padding:0}
.t15{
  font-family:var(--font-body);
  font-size:var(--fs-body);
  line-height:1.65;
  color:var(--ink);
  background:var(--paper);
  overflow-x:clip;
  word-break:keep-all;
}
.t15 img,.t15 svg{display:block;max-width:100%}
.t15 a{color:inherit;text-decoration:none}
.t15 ul,.t15 ol{list-style:none}
.t15 button{font:inherit;color:inherit;background:none;border:0;cursor:pointer}
.t15 :focus-visible{outline:3px solid var(--violet);outline-offset:3px;border-radius:4px}
.t15 ::selection{background:var(--lemon);color:var(--ink)}

.t15 .t15-container{width:min(1160px,100% - 2.5rem);margin-inline:auto}
.t15 .t15-section{padding-block:var(--space-6)}
.t15 .t15-section--tight{padding-block:var(--space-5)}

.t15 .t15-sec-head{max-width:640px;margin-bottom:var(--space-4)}
.t15 .t15-sec-head--center{margin-inline:auto;text-align:center}
.t15 .t15-eyebrow{
  display:inline-flex;align-items:center;gap:.45em;
  font-size:var(--fs-small);font-weight:700;letter-spacing:.02em;
  color:var(--white);
  padding:.38em 1.05em;border-radius:var(--radius-pill);
  margin-bottom:1rem;
}
.t15 .t15-eyebrow--sun{background:linear-gradient(120deg,var(--sun),var(--coral))}
.t15 .t15-eyebrow--teal{background:linear-gradient(120deg,var(--teal),var(--sky))}
.t15 .t15-eyebrow--violet{background:linear-gradient(120deg,var(--violet),var(--coral))}
.t15 .t15-eyebrow--pink{background:linear-gradient(120deg,#F4569B,var(--violet))}
.t15 .t15-sec-title{
  font-size:var(--fs-h2);
  font-weight:800;
  line-height:1.28;
  letter-spacing:-.02em;
}
.t15 .t15-sec-title .t15-hl{
  background:linear-gradient(120deg,var(--sun),var(--coral) 55%,var(--violet));
  -webkit-background-clip:text;background-clip:text;
  -webkit-text-fill-color:transparent;color:transparent;
}
.t15 .t15-sec-desc{margin-top:1rem;color:var(--ink-soft);font-size:var(--fs-lead)}

.t15 .t15-reveal{opacity:0;transform:translateY(28px);transition:opacity .7s var(--ease-out),transform .7s var(--ease-out)}
.t15 .t15-reveal.is-in{opacity:1;transform:none}
.t15 .t15-reveal[data-delay="1"]{transition-delay:.08s}
.t15 .t15-reveal[data-delay="2"]{transition-delay:.16s}
.t15 .t15-reveal[data-delay="3"]{transition-delay:.24s}
.t15 .t15-reveal[data-delay="4"]{transition-delay:.32s}
.t15 .t15-reveal[data-delay="5"]{transition-delay:.4s}

/* ==========================================================
   2. 헤더 & 내비게이션
   ========================================================== */
.t15 .t15-header{
  position:fixed;inset:0 0 auto;z-index:100;
  height:var(--header-h);
  display:flex;align-items:center;
  background:rgba(255,253,248,.82);
  backdrop-filter:blur(14px);
  -webkit-backdrop-filter:blur(14px);
  border-bottom:1px solid transparent;
  transition:border-color .3s,box-shadow .3s;
}
.t15 .t15-header.is-scrolled{border-bottom-color:var(--line);box-shadow:0 4px 20px rgba(27,32,51,.06)}
.t15 .t15-header__inner{display:flex;align-items:center;justify-content:space-between;gap:var(--space-2)}
.t15 .t15-logo{display:flex;align-items:center;gap:.55rem;font-family:var(--font-display);font-size:1.42rem;letter-spacing:-.01em}
.t15 .t15-logo__mark{width:38px;height:38px;flex:none}
.t15 .t15-logo strong{font-weight:400}
.t15 .t15-logo em{font-style:normal;color:var(--sun)}
.t15 .t15-gnb{display:flex;align-items:center;gap:.25rem}
.t15 .t15-gnb a{
  padding:.55em 1em;border-radius:var(--radius-pill);
  font-weight:600;font-size:.95rem;color:var(--ink-soft);
  transition:color .2s,background .2s;
}
.t15 .t15-gnb a:hover{color:var(--ink);background:var(--paper-warm)}
.t15 .t15-header__cta{
  display:inline-flex;align-items:center;gap:.5em;
  background:linear-gradient(120deg,var(--sun),var(--coral));
  color:var(--white);font-weight:700;font-size:.95rem;
  padding:.65em 1.4em;border-radius:var(--radius-pill);
  box-shadow:var(--shadow-pop);
  transition:transform .25s var(--ease-bounce),box-shadow .25s;
}
.t15 .t15-header__cta:hover{transform:translateY(-2px) scale(1.03);box-shadow:0 16px 38px rgba(255,122,0,.36)}
.t15 .t15-hamburger{
  display:none;width:46px;height:46px;
  align-items:center;justify-content:center;
  border-radius:var(--radius-s);
}
.t15 .t15-hamburger__box{position:relative;width:24px;height:18px}
.t15 .t15-hamburger__box span{
  position:absolute;left:0;width:100%;height:2.6px;border-radius:3px;
  background:var(--ink);transition:transform .3s var(--ease-out),opacity .2s,top .3s;
}
.t15 .t15-hamburger__box span:nth-child(1){top:0}
.t15 .t15-hamburger__box span:nth-child(2){top:7.5px}
.t15 .t15-hamburger__box span:nth-child(3){top:15px}
.t15 .t15-hamburger[aria-expanded="true"] .t15-hamburger__box span:nth-child(1){top:7.5px;transform:rotate(45deg)}
.t15 .t15-hamburger[aria-expanded="true"] .t15-hamburger__box span:nth-child(2){opacity:0}
.t15 .t15-hamburger[aria-expanded="true"] .t15-hamburger__box span:nth-child(3){top:7.5px;transform:rotate(-45deg)}

.t15 .t15-mnav{
  position:fixed;inset:var(--header-h) 0 auto;z-index:99;
  background:var(--paper);
  border-bottom:1px solid var(--line);
  box-shadow:0 24px 40px rgba(27,32,51,.12);
  padding:1rem 1.25rem 1.5rem;
  display:none;
  transform:translateY(-12px);opacity:0;
  transition:transform .35s var(--ease-out),opacity .3s;
}
.t15 .t15-mnav.is-open{transform:none;opacity:1}
.t15 .t15-mnav a{
  display:flex;align-items:center;justify-content:space-between;
  padding:.95em .5em;font-weight:700;font-size:1.05rem;
  border-bottom:1px solid var(--line);
}
.t15 .t15-mnav a::after{content:"→";color:var(--sun);font-weight:400}
.t15 .t15-mnav__cta{
  margin-top:1.1rem;display:flex;justify-content:center;
  background:linear-gradient(120deg,var(--sun),var(--coral));
  color:var(--white);font-weight:800;
  padding:.9em;border-radius:var(--radius-m);
  border-bottom:0 !important;
}
.t15 .t15-mnav__cta::after{content:"" !important}

/* ==========================================================
   3. 히어로
   ========================================================== */
.t15 .t15-hero{
  position:relative;
  padding:calc(var(--header-h) + clamp(3rem,8vw,5.5rem)) 0 clamp(4rem,9vw,6.5rem);
  overflow:hidden;
  background:
    radial-gradient(1100px 520px at 82% -8%,rgba(124,92,255,.16),transparent 62%),
    radial-gradient(900px 480px at -6% 30%,rgba(0,184,169,.15),transparent 60%),
    radial-gradient(760px 420px at 55% 108%,rgba(255,122,0,.14),transparent 62%),
    var(--paper);
}
.t15 .t15-hero__inner{display:grid;grid-template-columns:1.05fr .95fr;gap:var(--space-4);align-items:center}
.t15 .t15-hero__badges{display:flex;flex-wrap:wrap;gap:.5rem;margin-bottom:1.3rem}
.t15 .t15-pill{
  display:inline-flex;align-items:center;gap:.4em;
  font-size:var(--fs-tiny);font-weight:700;
  padding:.42em 1em;border-radius:var(--radius-pill);
}
.t15 .t15-pill--sun{background:#FFEDD9;color:#B84B00}
.t15 .t15-pill--teal{background:#D9F6F2;color:#00695F}
.t15 .t15-pill--violet{background:#EDE8FF;color:#4A2FD4}
.t15 .t15-hero h1{
  font-size:var(--fs-hero);
  font-weight:900;line-height:1.18;letter-spacing:-.03em;
}
.t15 .t15-hero h1 .t15-paint{
  position:relative;display:inline-block;
  background:linear-gradient(120deg,var(--sun) 0%,var(--coral) 40%,var(--violet) 80%);
  -webkit-background-clip:text;background-clip:text;
  -webkit-text-fill-color:transparent;color:transparent;
}
.t15 .t15-hero h1 .t15-paint::after{
  content:"";position:absolute;left:2%;right:2%;bottom:.02em;height:.32em;z-index:-1;
  background:linear-gradient(90deg,rgba(255,210,63,.85),rgba(255,143,184,.7));
  border-radius:var(--radius-pill);
  transform:skewX(-8deg);
}
.t15 .t15-hero__lead{margin-top:1.3rem;font-size:var(--fs-lead);color:var(--ink-soft);max-width:32em}
.t15 .t15-hero__actions{display:flex;flex-wrap:wrap;gap:.8rem;margin-top:2rem}
.t15 .t15-btn{
  display:inline-flex;align-items:center;justify-content:center;gap:.55em;
  font-weight:800;font-size:1.02rem;
  padding:.9em 1.9em;border-radius:var(--radius-pill);
  transition:transform .25s var(--ease-bounce),box-shadow .25s,background .25s;
}
.t15 .t15-btn--primary{
  background:linear-gradient(120deg,var(--sun),var(--coral));
  color:var(--white);box-shadow:var(--shadow-pop);
}
.t15 .t15-btn--primary:hover{transform:translateY(-3px) scale(1.02);box-shadow:0 20px 44px rgba(255,77,109,.36)}
.t15 .t15-btn--ghost{
  background:var(--white);color:var(--ink);
  box-shadow:inset 0 0 0 2px var(--line),var(--shadow-soft);
}
.t15 .t15-btn--ghost:hover{transform:translateY(-3px);box-shadow:inset 0 0 0 2px var(--teal),var(--shadow-lift)}
.t15 .t15-hero__stats{display:flex;gap:clamp(1.4rem,4vw,3rem);margin-top:2.6rem;flex-wrap:wrap}
.t15 .t15-stat b{
  display:block;font-size:clamp(1.5rem,2.6vw,2rem);font-weight:900;letter-spacing:-.02em;
  font-variant-numeric:tabular-nums;
}
.t15 .t15-stat:nth-child(1) b{color:var(--sun-deep)}
.t15 .t15-stat:nth-child(2) b{color:var(--teal-deep)}
.t15 .t15-stat:nth-child(3) b{color:var(--violet-deep)}
.t15 .t15-stat span{font-size:var(--fs-small);color:var(--ink-mute);font-weight:600}

.t15 .t15-hero__visual{position:relative;min-height:380px}
.t15 .t15-hero__globe{
  position:absolute;inset:0;margin:auto;
  width:min(380px,86%);aspect-ratio:1;
  border-radius:50%;
  background:
    radial-gradient(circle at 32% 28%,rgba(255,255,255,.65),transparent 46%),
    conic-gradient(from 210deg,#FFB65C,#FF6E8E,#9D7BFF,#3FC6FF,#39D4B8,#FFD23F,#FFB65C);
  filter:saturate(1.05);
  box-shadow:0 30px 70px rgba(124,92,255,.28),inset 0 -18px 40px rgba(27,32,51,.14);
  animation:t15-globe-float 7s ease-in-out infinite;
}
.t15 .t15-hero__globe::after{
  content:"";position:absolute;inset:9%;
  border-radius:50%;
  border:2px dashed rgba(255,255,255,.65);
}
@keyframes t15-globe-float{0%,100%{transform:translateY(0) rotate(-3deg)}50%{transform:translateY(-16px) rotate(3deg)}}
.t15 .t15-hero__plane{
  position:absolute;top:8%;left:-4%;width:96px;
  filter:drop-shadow(0 10px 18px rgba(27,32,51,.22));
  animation:t15-plane-fly 9s ease-in-out infinite;
}
@keyframes t15-plane-fly{
  0%{transform:translate(0,10px) rotate(6deg)}
  50%{transform:translate(min(300px,52vw),-34px) rotate(-4deg)}
  100%{transform:translate(0,10px) rotate(6deg)}
}
.t15 .t15-cloud{position:absolute;fill:#fff;opacity:.92;filter:drop-shadow(0 8px 16px rgba(27,32,51,.1))}
.t15 .t15-cloud--1{width:110px;top:6%;right:2%;animation:t15-cloud-drift 11s ease-in-out infinite}
.t15 .t15-cloud--2{width:82px;bottom:12%;left:0;animation:t15-cloud-drift 13s ease-in-out infinite reverse}
@keyframes t15-cloud-drift{0%,100%{transform:translateX(0)}50%{transform:translateX(22px)}}
.t15 .t15-hero__ticket{
  position:absolute;right:2%;bottom:-2%;
  width:min(250px,68%);
  background:var(--white);
  border-radius:var(--radius-m);
  box-shadow:var(--shadow-lift);
  padding:1rem 1.15rem;
  transform:rotate(4deg);
  animation:t15-ticket-bob 6s ease-in-out infinite;
}
@keyframes t15-ticket-bob{0%,100%{transform:rotate(4deg) translateY(0)}50%{transform:rotate(2.5deg) translateY(-10px)}}
.t15 .t15-hero__ticket .t15-route{display:flex;align-items:center;justify-content:space-between;font-weight:900;font-size:1.3rem;letter-spacing:.02em}
.t15 .t15-hero__ticket .t15-route svg{width:52px;flex:none}
.t15 .t15-hero__ticket .t15-meta{display:flex;justify-content:space-between;margin-top:.5rem;font-size:var(--fs-tiny);color:var(--ink-mute);font-weight:600}
.t15 .t15-hero__ticket .t15-barcode{
  margin-top:.7rem;height:26px;border-radius:6px;
  background:repeating-linear-gradient(90deg,var(--ink) 0 2px,transparent 2px 5px,var(--ink) 5px 8px,transparent 8px 10px);
  opacity:.85;
}

/* 마퀴 스트립 */
.t15 .t15-strip{
  background:var(--ink);color:var(--white);
  padding:.85rem 0;overflow:hidden;
  transform:rotate(-1deg) scale(1.02);
  position:relative;z-index:2;
}
.t15 .t15-strip__track{display:flex;gap:2.6rem;width:max-content;animation:t15-strip-scroll 26s linear infinite}
.t15 .t15-strip__track span{display:inline-flex;align-items:center;gap:.6em;font-weight:700;font-size:.95rem;white-space:nowrap}
.t15 .t15-strip__track .t15-dot{width:8px;height:8px;border-radius:50%;flex:none}
@keyframes t15-strip-scroll{to{transform:translateX(-50%)}}

/* ==========================================================
   4. 소개
   ========================================================== */
.t15 .t15-about{background:var(--paper)}
.t15 .t15-about__grid{display:grid;grid-template-columns:repeat(4,1fr);gap:1.2rem}
.t15 .t15-about-card{
  background:var(--white);
  border:1px solid var(--line);
  border-radius:var(--radius-l);
  padding:1.8rem 1.5rem;
  transition:transform .3s var(--ease-out),box-shadow .3s,border-color .3s;
}
.t15 .t15-about-card:hover{transform:translateY(-8px);box-shadow:var(--shadow-lift);border-color:transparent}
.t15 .t15-about-card__icon{
  width:56px;height:56px;border-radius:18px;
  display:grid;place-items:center;margin-bottom:1.1rem;
  transition:transform .3s var(--ease-bounce);
}
.t15 .t15-about-card:hover .t15-about-card__icon{transform:rotate(-8deg) scale(1.12)}
.t15 .t15-about-card__icon svg{width:28px;height:28px}
.t15 .t15-about-card:nth-child(1) .t15-about-card__icon{background:#FFEDD9}
.t15 .t15-about-card:nth-child(2) .t15-about-card__icon{background:#D9F6F2}
.t15 .t15-about-card:nth-child(3) .t15-about-card__icon{background:#EDE8FF}
.t15 .t15-about-card:nth-child(4) .t15-about-card__icon{background:#FFE4EE}
.t15 .t15-about-card h3{font-size:var(--fs-h3);font-weight:800;margin-bottom:.5rem;letter-spacing:-.01em}
.t15 .t15-about-card p{font-size:var(--fs-small);color:var(--ink-soft)}

/* ==========================================================
   5. 여행지별 그라디언트 카드
   ========================================================== */
.t15 .t15-dest{background:var(--paper-warm);position:relative;overflow:hidden}
.t15 .t15-dest::before{
  content:"";position:absolute;top:-90px;right:-90px;width:280px;height:280px;border-radius:50%;
  background:radial-gradient(circle,rgba(255,210,63,.35),transparent 68%);
}
.t15 .t15-dest__grid{display:grid;grid-template-columns:repeat(3,1fr);gap:1.4rem;position:relative}
.t15 .t15-dest-card{
  position:relative;overflow:hidden;
  border-radius:var(--radius-l);
  color:var(--white);
  min-height:340px;
  display:flex;flex-direction:column;justify-content:flex-end;
  padding:1.6rem;
  box-shadow:var(--shadow-soft);
  transition:transform .35s var(--ease-out),box-shadow .35s;
  isolation:isolate;
}
.t15 .t15-dest-card:hover{transform:translateY(-10px) scale(1.015);box-shadow:var(--shadow-lift)}
.t15 .t15-dest-card--jeju{background:var(--grad-jeju)}
.t15 .t15-dest-card--europe{background:var(--grad-europe)}
.t15 .t15-dest-card--sea{background:var(--grad-sea)}
.t15 .t15-dest-card--japan{background:var(--grad-japan)}
.t15 .t15-dest-card--bali{background:var(--grad-bali)}
.t15 .t15-dest-card--swiss{background:var(--grad-swiss)}
.t15 .t15-dest-card__art{
  position:absolute;inset:auto 0 34%;height:56%;z-index:-1;
  display:flex;align-items:flex-end;justify-content:center;
  opacity:.5;transition:transform .45s var(--ease-out),opacity .35s;
}
.t15 .t15-dest-card:hover .t15-dest-card__art{transform:translateY(-8px) scale(1.05);opacity:.68}
.t15 .t15-dest-card__art svg{width:74%;height:100%;fill:rgba(255,255,255,.9)}
.t15 .t15-dest-card__sun{
  position:absolute;top:9%;right:10%;width:54px;height:54px;border-radius:50%;z-index:-1;
  background:radial-gradient(circle at 35% 35%,rgba(255,255,255,.95),rgba(255,255,255,.35));
  opacity:.75;
}
.t15 .t15-dest-card__tags{display:flex;flex-wrap:wrap;gap:.4rem;margin-bottom:.7rem}
.t15 .t15-tag{
  font-size:var(--fs-tiny);font-weight:800;
  padding:.32em .9em;border-radius:var(--radius-pill);
  background:rgba(255,255,255,.24);
  backdrop-filter:blur(4px);
  border:1px solid rgba(255,255,255,.4);
}
.t15 .t15-tag--solid{background:var(--white);color:var(--ink);border-color:var(--white)}
.t15 .t15-dest-card h3{font-size:1.5rem;font-weight:900;letter-spacing:-.02em;text-shadow:0 2px 10px rgba(0,0,0,.18)}
.t15 .t15-dest-card__sub{font-size:var(--fs-small);opacity:.94;margin-top:.25rem;font-weight:600;text-shadow:0 1px 6px rgba(0,0,0,.16)}
.t15 .t15-dest-card__foot{
  display:flex;align-items:flex-end;justify-content:space-between;gap:.8rem;
  margin-top:1.05rem;padding-top:1rem;
  border-top:1px dashed rgba(255,255,255,.5);
}
.t15 .t15-dest-card__price small{display:block;font-size:var(--fs-tiny);opacity:.9;font-weight:600}
.t15 .t15-dest-card__price b{font-size:1.35rem;font-weight:900;letter-spacing:-.01em;font-variant-numeric:tabular-nums}
.t15 .t15-dest-card__go{
  flex:none;display:inline-flex;align-items:center;gap:.4em;
  background:var(--white);color:var(--ink);
  font-size:var(--fs-tiny);font-weight:800;
  padding:.55em 1.1em;border-radius:var(--radius-pill);
  transition:transform .25s var(--ease-bounce),box-shadow .25s;
}
.t15 .t15-dest-card__go:hover{transform:scale(1.07);box-shadow:0 8px 20px rgba(0,0,0,.22)}

/* ==========================================================
   6. 일정 타임라인
   ========================================================== */
.t15 .t15-itinerary{background:var(--paper)}
.t15 .t15-itinerary__layout{display:grid;grid-template-columns:.9fr 1.1fr;gap:clamp(2rem,5vw,4rem);align-items:start}
.t15 .t15-itinerary__intro{position:sticky;top:calc(var(--header-h) + 1.5rem)}
.t15 .t15-itinerary__card{
  margin-top:1.6rem;border-radius:var(--radius-l);overflow:hidden;
  background:var(--grad-sea);color:var(--white);
  padding:1.6rem;box-shadow:var(--shadow-lift);position:relative;
}
.t15 .t15-itinerary__card::after{
  content:"";position:absolute;bottom:-40px;right:-40px;width:170px;height:170px;border-radius:50%;
  background:rgba(255,255,255,.14);
}
.t15 .t15-itinerary__card .t15-tag{margin-bottom:.8rem;display:inline-flex}
.t15 .t15-itinerary__card h3{font-size:1.45rem;font-weight:900;letter-spacing:-.02em}
.t15 .t15-itinerary__card ul{margin-top:1rem;display:grid;gap:.45rem;font-size:var(--fs-small);font-weight:600}
.t15 .t15-itinerary__card li{display:flex;align-items:center;gap:.55em}
.t15 .t15-itinerary__card li svg{width:16px;height:16px;flex:none}
.t15 .t15-itinerary__card .t15-price-row{
  display:flex;align-items:baseline;gap:.5rem;margin-top:1.2rem;
  padding-top:1rem;border-top:1px dashed rgba(255,255,255,.5);
}
.t15 .t15-itinerary__card .t15-price-row s{opacity:.75;font-size:var(--fs-small)}
.t15 .t15-itinerary__card .t15-price-row b{font-size:1.7rem;font-weight:900;font-variant-numeric:tabular-nums}
.t15 .t15-timeline{position:relative;padding-left:2.1rem}
.t15 .t15-timeline::before{
  content:"";position:absolute;left:13px;top:14px;bottom:14px;width:3px;border-radius:3px;
  background:linear-gradient(180deg,var(--sun),var(--coral),var(--violet),var(--teal));
}
.t15 .t15-tl-item{position:relative;padding:0 0 2rem 1.3rem}
.t15 .t15-tl-item:last-child{padding-bottom:0}
.t15 .t15-tl-item__dot{
  position:absolute;left:-2.1rem;top:2px;
  width:30px;height:30px;border-radius:50%;
  display:grid;place-items:center;
  color:var(--white);font-size:.72rem;font-weight:900;
  box-shadow:0 0 0 5px var(--paper);
}
.t15 .t15-tl-item:nth-child(1) .t15-tl-item__dot{background:var(--sun)}
.t15 .t15-tl-item:nth-child(2) .t15-tl-item__dot{background:var(--coral)}
.t15 .t15-tl-item:nth-child(3) .t15-tl-item__dot{background:var(--violet)}
.t15 .t15-tl-item:nth-child(4) .t15-tl-item__dot{background:var(--sky)}
.t15 .t15-tl-item:nth-child(5) .t15-tl-item__dot{background:var(--teal)}
.t15 .t15-tl-item__body{
  background:var(--white);border:1px solid var(--line);
  border-radius:var(--radius-m);padding:1.15rem 1.3rem;
  transition:transform .3s var(--ease-out),box-shadow .3s;
}
.t15 .t15-tl-item__body:hover{transform:translateX(6px);box-shadow:var(--shadow-soft)}
.t15 .t15-tl-item__day{font-size:var(--fs-tiny);font-weight:800;letter-spacing:.06em;text-transform:uppercase}
.t15 .t15-tl-item:nth-child(1) .t15-tl-item__day{color:var(--sun-deep)}
.t15 .t15-tl-item:nth-child(2) .t15-tl-item__day{color:#D93654}
.t15 .t15-tl-item:nth-child(3) .t15-tl-item__day{color:var(--violet-deep)}
.t15 .t15-tl-item:nth-child(4) .t15-tl-item__day{color:#1274D6}
.t15 .t15-tl-item:nth-child(5) .t15-tl-item__day{color:var(--teal-deep)}
.t15 .t15-tl-item__body h4{font-size:1.08rem;font-weight:800;margin:.2rem 0 .4rem;letter-spacing:-.01em}
.t15 .t15-tl-item__body p{font-size:var(--fs-small);color:var(--ink-soft)}
.t15 .t15-tl-item__chips{display:flex;flex-wrap:wrap;gap:.35rem;margin-top:.65rem}
.t15 .t15-chip{
  font-size:var(--fs-tiny);font-weight:700;color:var(--ink-soft);
  background:var(--paper-warm);border:1px solid var(--line);
  padding:.24em .8em;border-radius:var(--radius-pill);
}

/* ==========================================================
   7. 가격 비교표
   ========================================================== */
.t15 .t15-plans{
  background:
    radial-gradient(800px 400px at 12% 0%,rgba(0,184,169,.12),transparent 60%),
    radial-gradient(800px 420px at 90% 100%,rgba(124,92,255,.12),transparent 60%),
    var(--paper-cool);
}
.t15 .t15-plans__grid{display:grid;grid-template-columns:repeat(3,1fr);gap:1.4rem;align-items:stretch}
.t15 .t15-plan{
  position:relative;display:flex;flex-direction:column;
  background:var(--white);
  border:1px solid var(--line);
  border-radius:var(--radius-l);
  padding:2rem 1.7rem;
  transition:transform .35s var(--ease-out),box-shadow .35s;
}
.t15 .t15-plan:hover{transform:translateY(-8px);box-shadow:var(--shadow-lift)}
.t15 .t15-plan--featured{
  border:2px solid transparent;
  background:
    linear-gradient(var(--white),var(--white)) padding-box,
    linear-gradient(135deg,var(--sun),var(--coral),var(--violet)) border-box;
  box-shadow:var(--shadow-lift);
  transform:scale(1.03);
}
.t15 .t15-plan--featured:hover{transform:scale(1.03) translateY(-8px)}
.t15 .t15-plan__ribbon{
  position:absolute;top:-15px;left:50%;transform:translateX(-50%);
  background:linear-gradient(120deg,var(--sun),var(--coral));
  color:var(--white);font-size:var(--fs-tiny);font-weight:900;letter-spacing:.04em;
  padding:.42em 1.3em;border-radius:var(--radius-pill);
  box-shadow:0 8px 20px rgba(255,77,109,.35);
  white-space:nowrap;
}
.t15 .t15-plan__name{font-size:1.15rem;font-weight:900;display:flex;align-items:center;gap:.5em}
.t15 .t15-plan__name .t15-swatch{width:14px;height:14px;border-radius:5px;flex:none}
.t15 .t15-plan--std .t15-swatch{background:var(--teal)}
.t15 .t15-plan--featured .t15-swatch{background:linear-gradient(135deg,var(--sun),var(--coral))}
.t15 .t15-plan--lux .t15-swatch{background:var(--violet)}
.t15 .t15-plan__tag{font-size:var(--fs-small);color:var(--ink-mute);margin-top:.35rem;font-weight:600}
.t15 .t15-plan__price{margin:1.3rem 0 .4rem;display:flex;align-items:baseline;gap:.35rem}
.t15 .t15-plan__price b{font-size:2.1rem;font-weight:900;letter-spacing:-.03em;font-variant-numeric:tabular-nums}
.t15 .t15-plan__price span{color:var(--ink-mute);font-size:var(--fs-small);font-weight:600}
.t15 .t15-plan__note{font-size:var(--fs-tiny);color:var(--ink-mute);margin-bottom:1.3rem}
.t15 .t15-plan__list{display:grid;gap:.6rem;padding:1.3rem 0;border-top:1px dashed var(--line);flex:1}
.t15 .t15-plan__list li{display:flex;gap:.6em;font-size:var(--fs-small);font-weight:600;color:var(--ink-soft)}
.t15 .t15-plan__list li.off{color:#B9BDCC;text-decoration:line-through}
.t15 .t15-plan__list svg{width:18px;height:18px;flex:none;margin-top:.12em}
.t15 .t15-plan__btn{
  margin-top:auto;display:flex;justify-content:center;
  font-weight:800;padding:.85em;border-radius:var(--radius-pill);
  transition:transform .25s var(--ease-bounce),box-shadow .25s,background .25s;
}
.t15 .t15-plan--std .t15-plan__btn{background:#E4F7F4;color:var(--teal-deep)}
.t15 .t15-plan--std .t15-plan__btn:hover{background:var(--teal);color:var(--white);transform:translateY(-2px)}
.t15 .t15-plan--featured .t15-plan__btn{background:linear-gradient(120deg,var(--sun),var(--coral));color:var(--white);box-shadow:var(--shadow-pop)}
.t15 .t15-plan--featured .t15-plan__btn:hover{transform:translateY(-2px) scale(1.02)}
.t15 .t15-plan--lux .t15-plan__btn{background:#EDE8FF;color:var(--violet-deep)}
.t15 .t15-plan--lux .t15-plan__btn:hover{background:var(--violet);color:var(--white);transform:translateY(-2px)}
.t15 .t15-plans__foot{
  margin-top:1.6rem;text-align:center;font-size:var(--fs-small);color:var(--ink-mute);
}

/* ==========================================================
   8. 후기
   ========================================================== */
.t15 .t15-reviews{background:var(--paper)}
.t15 .t15-reviews__grid{display:grid;grid-template-columns:repeat(3,1fr);gap:1.4rem}
.t15 .t15-review{
  background:var(--white);border:1px solid var(--line);
  border-radius:var(--radius-l);padding:1.7rem 1.6rem;
  display:flex;flex-direction:column;gap:1rem;
  transition:transform .3s var(--ease-out),box-shadow .3s;
  position:relative;overflow:hidden;
}
.t15 .t15-review::before{
  content:"";position:absolute;top:0;left:0;right:0;height:5px;
}
.t15 .t15-review:nth-child(1)::before{background:var(--grad-sea)}
.t15 .t15-review:nth-child(2)::before{background:var(--grad-europe)}
.t15 .t15-review:nth-child(3)::before{background:var(--grad-jeju)}
.t15 .t15-review:hover{transform:translateY(-6px);box-shadow:var(--shadow-lift)}
.t15 .t15-review__stars{display:flex;gap:2px;color:var(--sun)}
.t15 .t15-review__stars svg{width:18px;height:18px;fill:currentColor}
.t15 .t15-review__quote{font-size:.96rem;color:var(--ink-soft);flex:1}
.t15 .t15-review__quote b{color:var(--ink)}
.t15 .t15-review__author{display:flex;align-items:center;gap:.8rem;padding-top:1rem;border-top:1px solid var(--line)}
.t15 .t15-avatar{
  width:44px;height:44px;border-radius:50%;flex:none;
  display:grid;place-items:center;
  color:var(--white);font-weight:900;font-size:1rem;
}
.t15 .t15-review:nth-child(1) .t15-avatar{background:linear-gradient(135deg,var(--sun),var(--coral))}
.t15 .t15-review:nth-child(2) .t15-avatar{background:linear-gradient(135deg,var(--violet),var(--pink))}
.t15 .t15-review:nth-child(3) .t15-avatar{background:linear-gradient(135deg,var(--teal),var(--sky))}
.t15 .t15-review__author b{display:block;font-size:.95rem}
.t15 .t15-review__author span{font-size:var(--fs-tiny);color:var(--ink-mute);font-weight:600}
.t15 .t15-review__trip{
  font-size:var(--fs-tiny);font-weight:800;margin-left:auto;text-align:right;
  padding:.3em .85em;border-radius:var(--radius-pill);
}
.t15 .t15-review:nth-child(1) .t15-review__trip{background:#FFEDD9;color:#B84B00}
.t15 .t15-review:nth-child(2) .t15-review__trip{background:#EDE8FF;color:#4A2FD4}
.t15 .t15-review:nth-child(3) .t15-review__trip{background:#D9F6F2;color:#00695F}

/* ==========================================================
   9. FAQ 아코디언
   ========================================================== */
.t15 .t15-faq{background:var(--paper-warm)}
.t15 .t15-faq__list{max-width:780px;margin-inline:auto;display:grid;gap:.9rem}
.t15 .t15-faq-item{
  background:var(--white);border:1px solid var(--line);
  border-radius:var(--radius-m);overflow:hidden;
  transition:box-shadow .3s,border-color .3s;
}
.t15 .t15-faq-item.is-open{box-shadow:var(--shadow-soft);border-color:#FFD9B3}
.t15 .t15-faq-item__q{
  width:100%;display:flex;align-items:center;gap:1rem;text-align:left;
  padding:1.15rem 1.4rem;font-weight:800;font-size:1.02rem;letter-spacing:-.01em;
}
.t15 .t15-faq-item__q .t15-q-mark{
  flex:none;width:30px;height:30px;border-radius:10px;
  display:grid;place-items:center;
  background:linear-gradient(135deg,var(--sun),var(--coral));
  color:var(--white);font-size:.85rem;font-weight:900;
}
.t15 .t15-faq-item:nth-child(2n) .t15-faq-item__q .t15-q-mark{background:linear-gradient(135deg,var(--teal),var(--sky))}
.t15 .t15-faq-item:nth-child(3n) .t15-faq-item__q .t15-q-mark{background:linear-gradient(135deg,var(--violet),var(--pink))}
.t15 .t15-faq-item__q .t15-arrow{
  margin-left:auto;flex:none;width:22px;height:22px;color:var(--ink-mute);
  transition:transform .35s var(--ease-out);
}
.t15 .t15-faq-item.is-open .t15-faq-item__q .t15-arrow{transform:rotate(180deg);color:var(--sun)}
.t15 .t15-faq-item__a{
  overflow:hidden;
  transition:max-height .45s var(--ease-out);
}
.t15 .t15-faq-item__a-inner{
  padding:0 1.4rem 1.3rem 4.2rem;
  font-size:var(--fs-small);color:var(--ink-soft);
}

/* ==========================================================
   10. 상담·예약 CTA
   ========================================================== */
.t15 .t15-cta{padding-block:var(--space-6)}
.t15 .t15-cta__box{
  position:relative;overflow:hidden;
  border-radius:calc(var(--radius-l) + 8px);
  background:
    radial-gradient(620px 300px at 88% 0%,rgba(255,210,63,.3),transparent 60%),
    radial-gradient(520px 300px at 0% 100%,rgba(0,184,169,.35),transparent 60%),
    linear-gradient(130deg,#2A2F49,#1B2033);
  color:var(--white);
  padding:clamp(2.4rem,6vw,4.2rem);
  display:grid;grid-template-columns:1.15fr .85fr;gap:var(--space-4);align-items:center;
}
.t15 .t15-cta__box::after{
  content:"";position:absolute;top:-70px;right:22%;width:210px;height:210px;border-radius:50%;
  border:2px dashed rgba(255,255,255,.2);
}
.t15 .t15-cta__box h2{font-size:var(--fs-h2);font-weight:900;letter-spacing:-.02em;line-height:1.3}
.t15 .t15-cta__box h2 em{
  font-style:normal;
  background:linear-gradient(120deg,var(--lemon),var(--sun));
  -webkit-background-clip:text;background-clip:text;
  -webkit-text-fill-color:transparent;color:transparent;
}
.t15 .t15-cta__box .t15-cta__desc{margin-top:.9rem;color:rgba(255,255,255,.78);font-size:var(--fs-lead)}
.t15 .t15-cta__points{display:flex;flex-wrap:wrap;gap:.5rem;margin-top:1.4rem}
.t15 .t15-cta__points .t15-pill{background:rgba(255,255,255,.12);color:var(--white);border:1px solid rgba(255,255,255,.22)}
.t15 .t15-cta__panel{
  background:var(--white);color:var(--ink);
  border-radius:var(--radius-l);
  padding:1.8rem 1.6rem;
  box-shadow:0 24px 60px rgba(0,0,0,.32);
}
.t15 .t15-cta__panel h3{font-size:1.15rem;font-weight:900;display:flex;align-items:center;gap:.5em}
.t15 .t15-cta__panel h3 .t15-live{
  width:10px;height:10px;border-radius:50%;background:#22C55E;flex:none;
  box-shadow:0 0 0 4px rgba(34,197,94,.2);
  animation:t15-live-pulse 2s infinite;
}
@keyframes t15-live-pulse{50%{box-shadow:0 0 0 7px rgba(34,197,94,.08)}}
.t15 .t15-cta__rows{margin-top:1.2rem;display:grid;gap:.85rem}
.t15 .t15-cta__row{display:flex;align-items:center;gap:.9rem}
.t15 .t15-cta__row .t15-ico{
  flex:none;width:42px;height:42px;border-radius:14px;display:grid;place-items:center;
}
.t15 .t15-cta__row:nth-child(1) .t15-ico{background:#FFEDD9;color:var(--sun-deep)}
.t15 .t15-cta__row:nth-child(2) .t15-ico{background:#FFF3C4;color:#8A6D00}
.t15 .t15-cta__row:nth-child(3) .t15-ico{background:#D9F6F2;color:var(--teal-deep)}
.t15 .t15-cta__row .t15-ico svg{width:22px;height:22px}
.t15 .t15-cta__row small{display:block;font-size:var(--fs-tiny);color:var(--ink-mute);font-weight:700}
.t15 .t15-cta__row b{font-size:1.05rem;font-weight:900;letter-spacing:-.01em}
.t15 .t15-cta__panel .t15-btn{width:100%;margin-top:1.3rem}
.t15 .t15-cta__panel .t15-fine{margin-top:.7rem;font-size:var(--fs-tiny);color:var(--ink-mute);text-align:center}

/* ==========================================================
   11. 위치 · 영업시간
   ========================================================== */
.t15 .t15-visit{background:var(--paper)}
.t15 .t15-visit__grid{display:grid;grid-template-columns:1fr 1fr;gap:var(--space-4);align-items:stretch}
.t15 .t15-visit__map{
  position:relative;overflow:hidden;
  border-radius:var(--radius-l);
  background:linear-gradient(150deg,#E8F6FF,#F0FBF7 55%,#FFF4E3);
  border:1px solid var(--line);
  min-height:320px;
}
.t15 .t15-visit__map > svg{position:absolute;inset:0;width:100%;height:100%}
.t15 .t15-visit__pin{
  position:absolute;left:52%;top:44%;transform:translate(-50%,-100%);
  display:flex;flex-direction:column;align-items:center;gap:.3rem;
  animation:t15-pin-hop 2.4s ease-in-out infinite;
}
@keyframes t15-pin-hop{0%,100%{transform:translate(-50%,-100%)}50%{transform:translate(-50%,calc(-100% - 10px))}}
.t15 .t15-visit__pin .t15-bubble{
  background:var(--ink);color:var(--white);
  font-size:var(--fs-tiny);font-weight:800;white-space:nowrap;
  padding:.4em 1em;border-radius:var(--radius-pill);
  box-shadow:var(--shadow-soft);
}
.t15 .t15-visit__pin svg{width:38px;height:46px;filter:drop-shadow(0 8px 14px rgba(255,77,109,.4))}
.t15 .t15-visit__info{display:flex;flex-direction:column;gap:1rem}
.t15 .t15-visit__block{
  background:var(--white);border:1px solid var(--line);
  border-radius:var(--radius-m);padding:1.35rem 1.5rem;
  display:flex;gap:1rem;align-items:flex-start;
  transition:transform .3s var(--ease-out),box-shadow .3s;
}
.t15 .t15-visit__block:hover{transform:translateY(-4px);box-shadow:var(--shadow-soft)}
.t15 .t15-visit__block .t15-ico{
  flex:none;width:46px;height:46px;border-radius:15px;display:grid;place-items:center;
}
.t15 .t15-visit__block:nth-child(1) .t15-ico{background:#FFE4EE;color:#C42B57}
.t15 .t15-visit__block:nth-child(2) .t15-ico{background:#D9F6F2;color:var(--teal-deep)}
.t15 .t15-visit__block:nth-child(3) .t15-ico{background:#EDE8FF;color:var(--violet-deep)}
.t15 .t15-visit__block .t15-ico svg{width:23px;height:23px}
.t15 .t15-visit__block h3{font-size:1.05rem;font-weight:900;margin-bottom:.3rem}
.t15 .t15-visit__block p{font-size:var(--fs-small);color:var(--ink-soft)}
.t15 .t15-visit__block p b{color:var(--ink)}

/* ==========================================================
   12. 푸터
   ========================================================== */
.t15 .t15-footer{
  background:var(--ink);color:rgba(255,255,255,.72);
  padding:var(--space-5) 0 var(--space-3);
  position:relative;overflow:hidden;
}
.t15 .t15-footer::before{
  content:"";position:absolute;inset:0 0 auto;height:6px;
  background:linear-gradient(90deg,var(--sun),var(--coral),var(--violet),var(--sky),var(--teal),var(--lemon));
}
.t15 .t15-footer__grid{display:grid;grid-template-columns:1.4fr 1fr 1fr 1fr;gap:var(--space-4)}
.t15 .t15-footer .t15-logo{color:var(--white);margin-bottom:1rem}
.t15 .t15-footer__about{font-size:var(--fs-small);max-width:30em}
.t15 .t15-footer h4{color:var(--white);font-size:.95rem;font-weight:800;margin-bottom:1rem}
.t15 .t15-footer ul{display:grid;gap:.55rem;font-size:var(--fs-small)}
.t15 .t15-footer ul a{transition:color .2s}
.t15 .t15-footer ul a:hover{color:var(--lemon)}
.t15 .t15-footer__bar{
  margin-top:var(--space-4);padding-top:var(--space-3);
  border-top:1px solid rgba(255,255,255,.14);
  display:flex;flex-wrap:wrap;justify-content:space-between;gap:1rem;
  font-size:var(--fs-tiny);color:rgba(255,255,255,.5);
}

/* 플로팅 상담 버튼 */
.t15 .t15-float-cta{
  position:fixed;right:1.4rem;bottom:1.4rem;z-index:90;
  display:inline-flex;align-items:center;gap:.55em;
  background:linear-gradient(120deg,var(--teal),var(--sky));
  color:var(--white);font-weight:800;font-size:.95rem;
  padding:.85em 1.5em;border-radius:var(--radius-pill);
  box-shadow:0 14px 36px rgba(0,184,169,.4);
  transition:transform .25s var(--ease-bounce),box-shadow .25s;
}
.t15 .t15-float-cta:hover{transform:translateY(-4px) scale(1.04);box-shadow:0 20px 44px rgba(46,155,255,.42)}
.t15 .t15-float-cta svg{width:20px;height:20px}

/* ==========================================================
   13. 반응형
   ========================================================== */
@media (max-width:1024px){
  .t15 .t15-about__grid{grid-template-columns:repeat(2,1fr)}
  .t15 .t15-dest__grid{grid-template-columns:repeat(2,1fr)}
  .t15 .t15-hero__inner{grid-template-columns:1fr;gap:var(--space-5)}
  .t15 .t15-hero__visual{min-height:340px;max-width:520px;margin-inline:auto;width:100%}
  .t15 .t15-itinerary__layout{grid-template-columns:1fr}
  .t15 .t15-itinerary__intro{position:static}
  .t15 .t15-cta__box{grid-template-columns:1fr}
  .t15 .t15-footer__grid{grid-template-columns:1fr 1fr}
}
@media (max-width:860px){
  .t15 .t15-gnb,.t15 .t15-header__cta{display:none}
  .t15 .t15-hamburger{display:inline-flex}
  .t15 .t15-mnav{display:block;pointer-events:none;visibility:hidden}
  .t15 .t15-mnav.is-open{pointer-events:auto;visibility:visible}
  .t15 .t15-plans__grid{grid-template-columns:1fr;max-width:460px;margin-inline:auto}
  .t15 .t15-plan--featured{transform:none}
  .t15 .t15-plan--featured:hover{transform:translateY(-8px)}
  .t15 .t15-reviews__grid{grid-template-columns:1fr;max-width:520px;margin-inline:auto}
  .t15 .t15-visit__grid{grid-template-columns:1fr}
}
@media (max-width:640px){
  .t15 .t15-about__grid{grid-template-columns:1fr}
  .t15 .t15-dest__grid{grid-template-columns:1fr}
  .t15 .t15-hero__stats{gap:1.2rem}
  .t15 .t15-hero__ticket{right:0}
  .t15 .t15-footer__grid{grid-template-columns:1fr}
  .t15 .t15-faq-item__a-inner{padding-left:1.4rem}
  .t15 .t15-float-cta span{display:none}
  .t15 .t15-float-cta{padding:.9em}
}

/* ==========================================================
   14. 모션 최소화 선호 존중
   ========================================================== */
@media (prefers-reduced-motion:reduce){
  .t15,.t15 *,.t15 *::before,.t15 *::after{
    animation-duration:.01ms !important;
    animation-iteration-count:1 !important;
    transition-duration:.01ms !important;
  }
  .t15 .t15-reveal{opacity:1;transform:none}
}
      `}</style>

      {/* ================= 헤더 ================= */}
      <header className={`t15-header${scrolled ? ' is-scrolled' : ''}`}>
        <div className="t15-container t15-header__inner">
          <a className="t15-logo" href="#t15-top" aria-label="트립팔레트 홈으로 이동">
            <LogoMark withDefs />
            <strong>트립<em>팔레트</em></strong>
          </a>
          <nav className="t15-gnb" aria-label="주요 메뉴">
            <a href="#t15-about">트립팔레트 소개</a>
            <a href="#t15-destinations">여행지</a>
            <a href="#t15-itinerary">대표 일정</a>
            <a href="#t15-plans">플랜 비교</a>
            <a href="#t15-reviews">여행 후기</a>
            <a href="#t15-visit">오시는 길</a>
          </nav>
          <a className="t15-header__cta" href="#t15-contact">
            <PhoneIcon bold size={17} />
            바로 상담하기
          </a>
          <button
            className="t15-hamburger"
            aria-expanded={menuOpen}
            aria-controls="t15-mnav"
            aria-label={menuOpen ? '메뉴 닫기' : '메뉴 열기'}
            onClick={() => setMenuOpen((v) => !v)}
          >
            <span className="t15-hamburger__box" aria-hidden="true"><span /><span /><span /></span>
          </button>
        </div>
      </header>

      {/* 모바일 내비게이션 */}
      <nav
        className={`t15-mnav${menuOpen ? ' is-open' : ''}`}
        id="t15-mnav"
        aria-label="모바일 메뉴"
        onClick={(e) => { if (e.target.closest('a')) setMenuOpen(false); }}
      >
        <a href="#t15-about">트립팔레트 소개</a>
        <a href="#t15-destinations">여행지</a>
        <a href="#t15-itinerary">대표 일정</a>
        <a href="#t15-plans">플랜 비교</a>
        <a href="#t15-reviews">여행 후기</a>
        <a href="#t15-faq">자주 묻는 질문</a>
        <a href="#t15-visit">오시는 길</a>
        <a className="t15-mnav__cta" href="#t15-contact">1:1 여행 상담 예약하기</a>
      </nav>

      <main id="t15-top">

        {/* ================= 히어로 ================= */}
        <section className="t15-hero" aria-label="트립팔레트 소개 배너">
          <div className="t15-container t15-hero__inner">
            <div>
              <div className="t15-hero__badges">
                <span className="t15-pill t15-pill--sun">2026 여름 얼리버드 최대 28% 할인</span>
                <span className="t15-pill t15-pill--teal">출발 확정률 98.7%</span>
                <span className="t15-pill t15-pill--violet">단독 전세기 노선 운영</span>
              </div>
              <h1>
                세상의 모든 색을<br />
                <span className="t15-paint">여행으로 칠하다</span>
              </h1>
              <p className="t15-hero__lead">
                에메랄드빛 제주 바다, 라벤더빛 유럽의 골목, 선셋 오렌지로 물드는 다낭의 저녁.
                트립팔레트는 여행지마다 가장 빛나는 순간만 골라 담은 패키지로,
                항공부터 숙소·일정·현지 가이드까지 한 번에 준비해 드립니다.
              </p>
              <div className="t15-hero__actions">
                <a className="t15-btn t15-btn--primary" href="#t15-destinations">
                  이번 시즌 인기 여행지 보기
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
                </a>
                <a className="t15-btn t15-btn--ghost" href="#t15-plans">플랜별 가격 비교</a>
              </div>
              <div className="t15-hero__stats" aria-label="트립팔레트 주요 수치">
                <div className="t15-stat"><b data-count="128740" data-suffix="+">0</b><span>누적 여행객</span></div>
                <div className="t15-stat"><b data-count="46" data-suffix="개국">0</b><span>취급 여행지</span></div>
                <div className="t15-stat"><b data-count="97" data-suffix="%">0</b><span>재예약 의향</span></div>
              </div>
            </div>
            <div className="t15-hero__visual" aria-hidden="true">
              <svg className="t15-cloud t15-cloud--1" viewBox="0 0 110 44"><path d="M18 44a18 18 0 0 1 3-35.7A22 22 0 0 1 62 4a17 17 0 0 1 26 10 15 15 0 0 1-4 30Z" /></svg>
              <svg className="t15-cloud t15-cloud--2" viewBox="0 0 110 44"><path d="M18 44a18 18 0 0 1 3-35.7A22 22 0 0 1 62 4a17 17 0 0 1 26 10 15 15 0 0 1-4 30Z" /></svg>
              <div className="t15-hero__globe" />
              <svg className="t15-hero__plane" viewBox="0 0 96 60">
                <path d="M4 34 68 8c6-2 12-2 16 1 3 2 2 6-2 8L26 46l-14-2 18-12-22-2Z" fill="#fff" />
                <path d="M30 47l-4 9 8-6Z" fill="#fff" opacity=".85" />
                <circle cx="76" cy="14" r="3" fill="#FF7A00" />
              </svg>
              <div className="t15-hero__ticket">
                <div className="t15-route">
                  <span>ICN</span>
                  <svg viewBox="0 0 52 14" aria-hidden="true">
                    <line x1="2" y1="7" x2="50" y2="7" stroke="#ECE7DD" strokeWidth="2" strokeDasharray="4 4" />
                    <path d="M20 1l12 6-12 6 3-6Z" fill="#FF7A00" />
                  </svg>
                  <span>CDG</span>
                </div>
                <div className="t15-meta"><span>서울 → 파리</span><span>7월 24일 (금)</span></div>
                <div className="t15-meta"><span>TP-0724 · 프리미엄</span><span>좌석 12A</span></div>
                <div className="t15-barcode" />
              </div>
            </div>
          </div>
        </section>

        {/* 컬러 스트립 */}
        <div className="t15-strip" aria-hidden="true">
          <div className="t15-strip__track">
            {[...stripItems, ...stripItems].map(([c, label], i) => (
              <span key={i}><i className="t15-dot" style={dot(c)} />{label}</span>
            ))}
          </div>
        </div>

        {/* ================= 소개 ================= */}
        <section className="t15-about t15-section" id="t15-about" aria-labelledby="t15-about-title">
          <div className="t15-container">
            <div className="t15-sec-head t15-sec-head--center t15-reveal">
              <span className="t15-eyebrow t15-eyebrow--sun">WHY TRIPPALETTE</span>
              <h2 className="t15-sec-title" id="t15-about-title">패키지여행, <span className="t15-hl">이렇게 다를 수 있습니다</span></h2>
              <p className="t15-sec-desc">
                2014년 설립 이후 12년, 트립팔레트는 &quot;쇼핑센터 없는 정직한 패키지&quot;라는
                원칙 하나로 12만 명이 넘는 여행객과 함께했습니다.
              </p>
            </div>
            <div className="t15-about__grid">
              <article className="t15-about-card t15-reveal" data-delay="1">
                <div className="t15-about-card__icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="#E85D00" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10" /><path d="m9 12 2 2 4-4" /></svg>
                </div>
                <h3>노 쇼핑 · 노 옵션 강매</h3>
                <p>일정표에 없는 쇼핑센터 방문, 현지 추가 옵션 강매가 전혀 없습니다. 계약서에 명시하고, 위반 시 여행 경비 전액을 환불합니다.</p>
              </article>
              <article className="t15-about-card t15-reveal" data-delay="2">
                <div className="t15-about-card__icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="#00867B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" /></svg>
                </div>
                <h3>15인 이하 소그룹</h3>
                <p>모든 패키지는 최대 15인 소그룹으로 출발합니다. 대형 버스 대신 미니 코치로 이동하고, 가이드 한 명이 모두의 이름을 기억합니다.</p>
              </article>
              <article className="t15-about-card t15-reveal" data-delay="3">
                <div className="t15-about-card__icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="#5B3EE8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 2 2 7l10 5 10-5-10-5ZM2 17l10 5 10-5M2 12l10 5 10-5" /></svg>
                </div>
                <h3>일정 커스터마이즈</h3>
                <p>같은 파리여도 미술관파와 미식파의 하루는 달라야 하니까요. 출발 전 취향 설문으로 자유일 코스를 1:1로 다시 설계해 드립니다.</p>
              </article>
              <article className="t15-about-card t15-reveal" data-delay="4">
                <div className="t15-about-card__icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="#C42B57" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></svg>
                </div>
                <h3>24시간 현지 세이프콜</h3>
                <p>여행 중 언제든 한국어 전담 매니저와 연결되는 긴급 핫라인을 운영합니다. 여권 분실부터 병원 동행까지 밤낮없이 지원합니다.</p>
              </article>
            </div>
          </div>
        </section>

        {/* ================= 여행지별 그라디언트 카드 ================= */}
        <section className="t15-dest t15-section" id="t15-destinations" aria-labelledby="t15-dest-title">
          <div className="t15-container">
            <div className="t15-sec-head t15-reveal">
              <span className="t15-eyebrow t15-eyebrow--teal">SIGNATURE DESTINATIONS</span>
              <h2 className="t15-sec-title" id="t15-dest-title">여행지마다, <span className="t15-hl">시그니처 컬러가 있다</span></h2>
              <p className="t15-sec-desc">
                트립팔레트의 기획자들이 직접 답사하고 색을 입힌 이번 시즌 대표 여행지 6곳.
                모든 상품은 유류할증료·제세공과금이 포함된 최종 가격입니다.
              </p>
            </div>
            <div className="t15-dest__grid">

              {/* 제주 */}
              <article className="t15-dest-card t15-dest-card--jeju t15-reveal" data-delay="1">
                <div className="t15-dest-card__sun" aria-hidden="true" />
                <div className="t15-dest-card__art" aria-hidden="true">
                  <svg viewBox="0 0 200 90" preserveAspectRatio="xMidYMax meet">
                    <path d="M0 90 L55 34 Q68 20 82 30 L100 14 Q104 10 108 14 L128 34 Q140 22 152 36 L200 90 Z" />
                    <ellipse cx="100" cy="16" rx="9" ry="4" opacity=".7" />
                  </svg>
                </div>
                <div className="t15-dest-card__tags">
                  <span className="t15-tag t15-tag--solid">국내 1위 인기</span>
                  <span className="t15-tag">3박 4일</span>
                  <span className="t15-tag">항공 포함</span>
                </div>
                <h3>제주 에메랄드 코스</h3>
                <p className="t15-dest-card__sub">함덕 해변 · 한라산 성판악 · 우도 땅콩 미식 투어</p>
                <div className="t15-dest-card__foot">
                  <p className="t15-dest-card__price"><small>1인 · 왕복 항공 포함</small><b>489,000원~</b></p>
                  <a className="t15-dest-card__go" href="#t15-contact">상담하기 →</a>
                </div>
              </article>

              {/* 유럽 */}
              <article className="t15-dest-card t15-dest-card--europe t15-reveal" data-delay="2">
                <div className="t15-dest-card__sun" aria-hidden="true" />
                <div className="t15-dest-card__art" aria-hidden="true">
                  <svg viewBox="0 0 200 100" preserveAspectRatio="xMidYMax meet">
                    <path d="M100 0 L104 26 H96 Z" />
                    <path d="M93 26 h14 l10 34 h-8 l-9 -22 -9 22 h-8 Z" />
                    <path d="M76 60 h48 l16 40 h-14 c-8-18-24-26-26-26s-18 8-26 26 H60 Z" />
                    <rect x="88" y="58" width="24" height="5" rx="2" />
                  </svg>
                </div>
                <div className="t15-dest-card__tags">
                  <span className="t15-tag t15-tag--solid">얼리버드 -28%</span>
                  <span className="t15-tag">9박 10일</span>
                  <span className="t15-tag">직항 포함</span>
                </div>
                <h3>파리 · 프라하 라벤더 로드</h3>
                <p className="t15-dest-card__sub">서유럽 2개국 핵심 + 자유일 2일 커스터마이즈</p>
                <div className="t15-dest-card__foot">
                  <p className="t15-dest-card__price"><small>1인 · 직항 왕복 포함</small><b>2,890,000원~</b></p>
                  <a className="t15-dest-card__go" href="#t15-contact">상담하기 →</a>
                </div>
              </article>

              {/* 동남아(다낭) */}
              <article className="t15-dest-card t15-dest-card--sea t15-reveal" data-delay="3">
                <div className="t15-dest-card__sun" aria-hidden="true" />
                <div className="t15-dest-card__art" aria-hidden="true">
                  <svg viewBox="0 0 200 100" preserveAspectRatio="xMidYMax meet">
                    <path d="M10 100 Q100 30 190 100 Z" opacity=".55" />
                    <path d="M46 100 V56 q0-6 5-6 t5 6 v44 Z" />
                    <path d="M51 52 C40 46 30 48 24 40 c12-2 20 2 27 8 C58 42 66 38 78 40 c-6 8-16 6-27 12 Z" />
                    <path d="M148 100 V62 q0-5 4-5 t4 5 v38 Z" />
                    <path d="M152 59 C142 54 134 55 128 48 c10-1 17 2 24 7 C158 50 166 47 176 48 c-6 7-14 6-24 11 Z" />
                  </svg>
                </div>
                <div className="t15-dest-card__tags">
                  <span className="t15-tag t15-tag--solid">전세기 단독</span>
                  <span className="t15-tag">4박 5일</span>
                  <span className="t15-tag">항공 포함</span>
                </div>
                <h3>다낭 · 호이안 선셋 홀리데이</h3>
                <p className="t15-dest-card__sub">5성 리조트 + 호이안 야경 보트 + 바나힐 입장권</p>
                <div className="t15-dest-card__foot">
                  <p className="t15-dest-card__price"><small>1인 · 전세기 왕복 포함</small><b>799,000원~</b></p>
                  <a className="t15-dest-card__go" href="#t15-contact">상담하기 →</a>
                </div>
              </article>

              {/* 일본 */}
              <article className="t15-dest-card t15-dest-card--japan t15-reveal" data-delay="1">
                <div className="t15-dest-card__sun" aria-hidden="true" />
                <div className="t15-dest-card__art" aria-hidden="true">
                  <svg viewBox="0 0 200 100" preserveAspectRatio="xMidYMax meet">
                    <path d="M100 8 L96 20 h8 Z" />
                    <path d="M78 22 h44 l-8 8 h-28 Z" />
                    <path d="M84 32 h32 l6 14 -10 -5 h-24 l-10 5 Z" />
                    <path d="M78 48 h44 l8 18 -12 -6 h-36 l-12 6 Z" />
                    <path d="M70 68 h60 l10 32 H60 Z" />
                    <circle cx="34" cy="30" r="9" opacity=".7" />
                    <circle cx="168" cy="46" r="6" opacity=".6" />
                  </svg>
                </div>
                <div className="t15-dest-card__tags">
                  <span className="t15-tag t15-tag--solid">벚꽃 시즌 오픈</span>
                  <span className="t15-tag">2박 3일</span>
                  <span className="t15-tag">항공 포함</span>
                </div>
                <h3>오사카 · 교토 벚꽃 산책</h3>
                <p className="t15-dest-card__sub">아라시야마 새벽 산책 + 가이세키 디너 1회</p>
                <div className="t15-dest-card__foot">
                  <p className="t15-dest-card__price"><small>1인 · 왕복 항공 포함</small><b>649,000원~</b></p>
                  <a className="t15-dest-card__go" href="#t15-contact">상담하기 →</a>
                </div>
              </article>

              {/* 발리 */}
              <article className="t15-dest-card t15-dest-card--bali t15-reveal" data-delay="2">
                <div className="t15-dest-card__sun" aria-hidden="true" />
                <div className="t15-dest-card__art" aria-hidden="true">
                  <svg viewBox="0 0 200 100" preserveAspectRatio="xMidYMax meet">
                    <path d="M70 100 V40 l6-6 v-8 l4-4 v-6 l4-4 4 4 v6 l4 4 v8 l6 6 v60 Z" opacity=".9" />
                    <path d="M108 100 V52 l5-5 v-7 l3-3 v-5 l4-4 4 4 v5 l3 3 v7 l5 5 v48 Z" opacity=".65" />
                    <path d="M20 100 Q100 76 180 100 Z" opacity=".5" />
                  </svg>
                </div>
                <div className="t15-dest-card__tags">
                  <span className="t15-tag t15-tag--solid">허니문 추천</span>
                  <span className="t15-tag">5박 7일</span>
                  <span className="t15-tag">항공 포함</span>
                </div>
                <h3>발리 우붓 그린 이스케이프</h3>
                <p className="t15-dest-card__sub">프라이빗 풀빌라 3박 + 요가 클래스 + 스파 90분</p>
                <div className="t15-dest-card__foot">
                  <p className="t15-dest-card__price"><small>1인 · 왕복 항공 포함</small><b>1,590,000원~</b></p>
                  <a className="t15-dest-card__go" href="#t15-contact">상담하기 →</a>
                </div>
              </article>

              {/* 스위스 */}
              <article className="t15-dest-card t15-dest-card--swiss t15-reveal" data-delay="3">
                <div className="t15-dest-card__sun" aria-hidden="true" />
                <div className="t15-dest-card__art" aria-hidden="true">
                  <svg viewBox="0 0 200 100" preserveAspectRatio="xMidYMax meet">
                    <path d="M0 100 L48 30 L72 66 L104 12 L138 62 L162 38 L200 100 Z" />
                    <path d="M96 26 L104 12 L113 27 L104 34 Z" fill="rgba(255,255,255,.55)" />
                  </svg>
                </div>
                <div className="t15-dest-card__tags">
                  <span className="t15-tag t15-tag--solid">신규 오픈</span>
                  <span className="t15-tag">7박 9일</span>
                  <span className="t15-tag">직항 포함</span>
                </div>
                <h3>스위스 알프스 파노라마</h3>
                <p className="t15-dest-card__sub">융프라우 산악열차 + 루체른 호수 크루즈</p>
                <div className="t15-dest-card__foot">
                  <p className="t15-dest-card__price"><small>1인 · 직항 왕복 포함</small><b>3,490,000원~</b></p>
                  <a className="t15-dest-card__go" href="#t15-contact">상담하기 →</a>
                </div>
              </article>

            </div>
          </div>
        </section>

        {/* ================= 대표 패키지 일정 타임라인 ================= */}
        <section className="t15-itinerary t15-section" id="t15-itinerary" aria-labelledby="t15-itinerary-title">
          <div className="t15-container t15-itinerary__layout">
            <div className="t15-itinerary__intro">
              <div className="t15-sec-head t15-reveal" style={{ marginBottom: 0 }}>
                <span className="t15-eyebrow t15-eyebrow--violet">BEST SELLER ITINERARY</span>
                <h2 className="t15-sec-title" id="t15-itinerary-title">가장 사랑받은 일정,<br /><span className="t15-hl">다낭 · 호이안 4박 5일</span></h2>
                <p className="t15-sec-desc">
                  작년 한 해 6,200명이 다녀온 트립팔레트의 베스트셀러.
                  오전은 알차게, 오후는 여유롭게 — 페이스 조절이 다른 일정입니다.
                </p>
              </div>
              <aside className="t15-itinerary__card t15-reveal" data-delay="2" aria-label="다낭 패키지 요약">
                <span className="t15-tag t15-tag--solid">전세기 단독 운항</span>
                <h3>선셋 홀리데이 프리미엄</h3>
                <ul>
                  {['인천–다낭 전세기 왕복 (수하물 23kg)', '미케비치 5성 리조트 4박 · 조식 포함', '바나힐 · 호이안 야경 보트 입장권', '한국어 전담 가이드 · 전 일정 차량'].map((item) => (
                    <li key={item}>
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m5 13 4 4L19 7" /></svg>
                      {item}
                    </li>
                  ))}
                </ul>
                <div className="t15-price-row">
                  <s>1,120,000원</s>
                  <b>799,000원</b>
                  <span style={{ fontSize: '.85rem', opacity: 0.9 }}>/ 1인</span>
                </div>
              </aside>
            </div>

            <ol className="t15-timeline" aria-label="다낭 호이안 4박 5일 일정">
              {timelineData.map((item, i) => (
                <li className="t15-tl-item t15-reveal" data-delay={i > 0 ? String(i) : undefined} key={item.day}>
                  <span className="t15-tl-item__dot" aria-hidden="true">{`D${i + 1}`}</span>
                  <div className="t15-tl-item__body">
                    <p className="t15-tl-item__day">{item.day}</p>
                    <h4>{item.title}</h4>
                    <p>{item.desc}</p>
                    <div className="t15-tl-item__chips">
                      {item.chips.map((chip) => <span className="t15-chip" key={chip}>{chip}</span>)}
                    </div>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ================= 가격 비교표 ================= */}
        <section className="t15-plans t15-section" id="t15-plans" aria-labelledby="t15-plans-title">
          <div className="t15-container">
            <div className="t15-sec-head t15-sec-head--center t15-reveal">
              <span className="t15-eyebrow t15-eyebrow--violet">PLAN COMPARISON</span>
              <h2 className="t15-sec-title" id="t15-plans-title">같은 다낭, <span className="t15-hl">다른 세 가지 온도</span></h2>
              <p className="t15-sec-desc">대표 패키지 &apos;다낭 · 호이안 4박 5일&apos; 기준 플랜별 구성입니다. 모든 플랜에 유류할증료·제세공과금이 포함되어 있습니다.</p>
            </div>
            <div className="t15-plans__grid">

              <article className="t15-plan t15-plan--std t15-reveal" data-delay="1">
                <h3 className="t15-plan__name"><span className="t15-swatch" aria-hidden="true" />스탠다드</h3>
                <p className="t15-plan__tag">합리적인 첫 패키지 여행</p>
                <p className="t15-plan__price"><b>649,000</b><span>원 / 1인</span></p>
                <p className="t15-plan__note">4인 가족 예약 시 1인당 3만 원 추가 할인</p>
                <ul className="t15-plan__list">
                  <li><CheckIcon color={CHECK_TEAL} />인천–다낭 왕복 항공 (수하물 15kg)</li>
                  <li><CheckIcon color={CHECK_TEAL} />4성 호텔 4박 · 조식 포함</li>
                  <li><CheckIcon color={CHECK_TEAL} />바나힐 입장권 · 호이안 투어</li>
                  <li><CheckIcon color={CHECK_TEAL} />한국어 가이드 · 전 일정 차량</li>
                  <li className="off"><CrossIcon />자유일 액티비티 1종</li>
                  <li className="off"><CrossIcon />공항 프라이빗 픽업</li>
                  <li className="off"><CrossIcon />레이트 체크아웃</li>
                </ul>
                <a className="t15-plan__btn" href="#t15-contact">스탠다드 상담하기</a>
              </article>

              <article className="t15-plan t15-plan--featured t15-reveal" data-delay="2">
                <span className="t15-plan__ribbon">가장 많이 선택 84%</span>
                <h3 className="t15-plan__name"><span className="t15-swatch" aria-hidden="true" />프리미엄</h3>
                <p className="t15-plan__tag">여유와 가성비의 황금 비율</p>
                <p className="t15-plan__price"><b>799,000</b><span>원 / 1인</span></p>
                <p className="t15-plan__note">얼리버드 예약 시 1,120,000원 → 799,000원</p>
                <ul className="t15-plan__list">
                  <li><CheckIcon color={CHECK_SUN} />전세기 왕복 (수하물 23kg)</li>
                  <li><CheckIcon color={CHECK_SUN} />미케비치 5성 리조트 4박 · 조식 포함</li>
                  <li><CheckIcon color={CHECK_SUN} />바나힐 + 호이안 야경 보트 포함</li>
                  <li><CheckIcon color={CHECK_SUN} />한국어 전담 가이드 · 전 일정 차량</li>
                  <li><CheckIcon color={CHECK_SUN} />자유일 액티비티 1종 (스파/쿠킹/스노클링)</li>
                  <li><CheckIcon color={CHECK_SUN} />레이트 체크아웃 (14시)</li>
                  <li className="off"><CrossIcon />공항 프라이빗 픽업</li>
                </ul>
                <a className="t15-plan__btn" href="#t15-contact">프리미엄 상담하기</a>
              </article>

              <article className="t15-plan t15-plan--lux t15-reveal" data-delay="3">
                <h3 className="t15-plan__name"><span className="t15-swatch" aria-hidden="true" />럭셔리</h3>
                <p className="t15-plan__tag">기념일을 위한 완전한 프라이빗</p>
                <p className="t15-plan__price"><b>1,290,000</b><span>원 / 1인</span></p>
                <p className="t15-plan__note">허니문 예약 시 룸 데코 + 스파클링 와인 증정</p>
                <ul className="t15-plan__list">
                  <li><CheckIcon color={CHECK_VIOLET} />전세기 앞좌석 지정 (수하물 30kg)</li>
                  <li><CheckIcon color={CHECK_VIOLET} />풀빌라 4박 · 조식 인룸 서비스</li>
                  <li><CheckIcon color={CHECK_VIOLET} />모든 투어 프라이빗 진행 (2인 단독)</li>
                  <li><CheckIcon color={CHECK_VIOLET} />자유일 액티비티 2종 + 선셋 디너 크루즈</li>
                  <li><CheckIcon color={CHECK_VIOLET} />공항 프라이빗 픽업 · 샌딩</li>
                  <li><CheckIcon color={CHECK_VIOLET} />레이트 체크아웃 (18시)</li>
                  <li><CheckIcon color={CHECK_VIOLET} />여행자 보험 프리미엄형 업그레이드</li>
                </ul>
                <a className="t15-plan__btn" href="#t15-contact">럭셔리 상담하기</a>
              </article>

            </div>
            <p className="t15-plans__foot t15-reveal">
              모든 플랜은 출발 30일 전까지 위약금 없이 취소할 수 있습니다 · 표시 가격은 2인 1실 기준이며 시기에 따라 달라질 수 있습니다.
            </p>
          </div>
        </section>

        {/* ================= 후기 ================= */}
        <section className="t15-reviews t15-section" id="t15-reviews" aria-labelledby="t15-reviews-title">
          <div className="t15-container">
            <div className="t15-sec-head t15-sec-head--center t15-reveal">
              <span className="t15-eyebrow t15-eyebrow--pink">REAL REVIEWS</span>
              <h2 className="t15-sec-title" id="t15-reviews-title">먼저 다녀온 여행자들의 <span className="t15-hl">진짜 이야기</span></h2>
              <p className="t15-sec-desc">실제 예약 고객만 작성할 수 있는 인증 후기입니다. 평균 평점 4.9점 (3,842건 기준)</p>
            </div>
            <div className="t15-reviews__grid">

              <article className="t15-review t15-reveal" data-delay="1">
                <div className="t15-review__stars" aria-label="별점 5점 만점에 5점">
                  <StarIcon /><StarIcon /><StarIcon /><StarIcon /><StarIcon />
                </div>
                <p className="t15-review__quote">
                  &quot;패키지는 처음이라 걱정했는데, <b>쇼핑센터를 정말 한 번도 안 가더라고요.</b>
                  자유일에 아이들이랑 스노클링 갔을 때도 매니저님이 계속 카톡으로 챙겨주셔서
                  혼자 온 자유여행보다 오히려 마음이 편했어요. 부모님 모시고 재예약했습니다.&quot;
                </p>
                <div className="t15-review__author">
                  <span className="t15-avatar" aria-hidden="true">지</span>
                  <div><b>김지연</b><span>2026년 5월 · 가족 4인</span></div>
                  <span className="t15-review__trip">다낭 프리미엄</span>
                </div>
              </article>

              <article className="t15-review t15-reveal" data-delay="2">
                <div className="t15-review__stars" aria-label="별점 5점 만점에 5점">
                  <StarIcon /><StarIcon /><StarIcon /><StarIcon /><StarIcon />
                </div>
                <p className="t15-review__quote">
                  &quot;출발 전 취향 설문이 신의 한 수. 저는 미술관, 남편은 축구 직관이 소원이었는데
                  <b> 자유일 이틀을 각자 코스로 따로 짜주셨어요.</b> 오르세 예약부터 경기장 티켓팅까지
                  전부 대행해 주셔서 파리에서 줄 한 번을 안 섰습니다. 15인 소그룹이라 이동도 빨랐고요.&quot;
                </p>
                <div className="t15-review__author">
                  <span className="t15-avatar" aria-hidden="true">현</span>
                  <div><b>박현우</b><span>2026년 4월 · 신혼부부</span></div>
                  <span className="t15-review__trip">유럽 럭셔리</span>
                </div>
              </article>

              <article className="t15-review t15-reveal" data-delay="3">
                <div className="t15-review__stars" aria-label="별점 5점 만점에 5점">
                  <StarIcon /><StarIcon /><StarIcon /><StarIcon /><StarIcon />
                </div>
                <p className="t15-review__quote">
                  &quot;칠순 부모님만 두 분 보내드리는 거라 정말 고민이 많았는데,
                  <b> 공항 미팅부터 귀국 짐 찾는 순간까지 사진으로 실시간 공유</b>해 주셨어요.
                  아버지가 &apos;한라산은 내 인생 산&apos;이라며 아직도 이야기하십니다.
                  어르신 페이스에 맞춘 일정 조정도 감동이었어요.&quot;
                </p>
                <div className="t15-review__author">
                  <span className="t15-avatar" aria-hidden="true">서</span>
                  <div><b>이서준</b><span>2026년 3월 · 부모님 여행</span></div>
                  <span className="t15-review__trip">제주 스탠다드</span>
                </div>
              </article>

            </div>
          </div>
        </section>

        {/* ================= FAQ ================= */}
        <section className="t15-faq t15-section" id="t15-faq" aria-labelledby="t15-faq-title">
          <div className="t15-container">
            <div className="t15-sec-head t15-sec-head--center t15-reveal">
              <span className="t15-eyebrow t15-eyebrow--sun">FAQ</span>
              <h2 className="t15-sec-title" id="t15-faq-title">궁금한 점, <span className="t15-hl">먼저 답해 드릴게요</span></h2>
            </div>
            <div className="t15-faq__list">
              {faqData.map((item, i) => (
                <div className={`t15-faq-item t15-reveal${openFaq === i ? ' is-open' : ''}`} data-delay={String(i + 1)} key={item.q}>
                  <button className="t15-faq-item__q" aria-expanded={openFaq === i} onClick={() => toggleFaq(i)}>
                    <span className="t15-q-mark" aria-hidden="true">Q</span>
                    {item.q}
                    <svg className="t15-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg>
                  </button>
                  <div
                    className="t15-faq-item__a"
                    ref={(el) => { faqRefs.current[i] = el; }}
                    style={{ maxHeight: openFaq === i && faqRefs.current[i] ? `${faqRefs.current[i].scrollHeight}px` : '0px' }}
                  >
                    <div className="t15-faq-item__a-inner">{item.a}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ================= 상담·예약 CTA ================= */}
        <section className="t15-cta" id="t15-contact" aria-labelledby="t15-cta-title">
          <div className="t15-container">
            <div className="t15-cta__box t15-reveal">
              <div>
                <h2 id="t15-cta-title">지금 상담하면,<br />이번 여름이 <em>가장 좋은 가격</em>입니다</h2>
                <p className="t15-cta__desc">
                  7월 안에 상담 예약만 완료해도 얼리버드 가격이 그대로 적용됩니다.
                  전문 컨설턴트가 예산·동행자·취향에 맞는 코스를 무료로 설계해 드립니다.
                </p>
                <div className="t15-cta__points">
                  <span className="t15-pill">상담·견적 100% 무료</span>
                  <span className="t15-pill">강매 없는 상담 원칙</span>
                  <span className="t15-pill">평균 응답 3분 이내</span>
                </div>
              </div>
              <div className="t15-cta__panel">
                <h3><span className="t15-live" aria-hidden="true" />지금 상담 가능</h3>
                <div className="t15-cta__rows">
                  <div className="t15-cta__row">
                    <span className="t15-ico" aria-hidden="true"><PhoneIcon /></span>
                    <div><small>전화 상담</small><b>02-1234-5678</b></div>
                  </div>
                  <div className="t15-cta__row">
                    <span className="t15-ico" aria-hidden="true"><ChatIcon /></span>
                    <div><small>카카오톡 채널</small><b>@트립팔레트</b></div>
                  </div>
                  <div className="t15-cta__row">
                    <span className="t15-ico" aria-hidden="true"><ClockIcon /></span>
                    <div><small>상담 가능 시간</small><b>평일 09–19시 · 토 10–15시</b></div>
                  </div>
                </div>
                <a className="t15-btn t15-btn--primary" href="tel:0212345678">
                  <PhoneIcon bold size={18} />
                  1:1 무료 상담 전화하기
                </a>
                <p className="t15-fine">상담 후 예약을 강요하지 않습니다 · 통화료 외 비용 없음</p>
              </div>
            </div>
          </div>
        </section>

        {/* ================= 위치 · 영업시간 ================= */}
        <section className="t15-visit t15-section t15-section--tight" id="t15-visit" aria-labelledby="t15-visit-title">
          <div className="t15-container">
            <div className="t15-sec-head t15-reveal">
              <span className="t15-eyebrow t15-eyebrow--teal">VISIT US</span>
              <h2 className="t15-sec-title" id="t15-visit-title">찾아오시는 길</h2>
              <p className="t15-sec-desc">방문 상담은 예약제로 운영됩니다. 오시기 전 전화 또는 카카오톡으로 시간을 잡아주세요.</p>
            </div>
            <div className="t15-visit__grid">
              <div className="t15-visit__map t15-reveal" data-delay="1" role="img" aria-label="트립팔레트 사무실 약도 — 홍대입구역 3번 출구 도보 5분">
                <svg viewBox="0 0 520 340" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
                  <path d="M0 120 H520" stroke="#CFE6F5" strokeWidth="26" />
                  <path d="M150 0 V340" stroke="#CFE6F5" strokeWidth="22" />
                  <path d="M340 0 V340" stroke="#DDEBD9" strokeWidth="18" />
                  <path d="M0 240 H520" stroke="#F4E3C8" strokeWidth="20" />
                  <path d="M0 120 H520" stroke="#fff" strokeWidth="3" strokeDasharray="14 12" />
                  <path d="M150 0 V340" stroke="#fff" strokeWidth="3" strokeDasharray="14 12" />
                  <rect x="40" y="30" width="70" height="52" rx="10" fill="#BFE3DC" />
                  <rect x="200" y="160" width="92" height="56" rx="10" fill="#F6D8BD" />
                  <rect x="380" y="40" width="88" height="52" rx="10" fill="#D9D2F5" />
                  <rect x="392" y="168" width="80" height="48" rx="10" fill="#F5CFDD" />
                  <rect x="42" y="168" width="72" height="46" rx="10" fill="#CBE3F6" />
                  <circle cx="150" cy="120" r="17" fill="#2E9BFF" />
                  <circle cx="150" cy="120" r="9" fill="#fff" />
                  <text x="176" y="104" fontSize="15" fontWeight="700" fill="#4A5068" fontFamily="sans-serif">홍대입구역 3번 출구</text>
                </svg>
                <div className="t15-visit__pin" aria-hidden="true">
                  <span className="t15-bubble">트립팔레트 5F</span>
                  <svg viewBox="0 0 38 46">
                    <path d="M19 0C8.5 0 0 8.4 0 18.8 0 32.9 19 46 19 46s19-13.1 19-27.2C38 8.4 29.5 0 19 0Z" fill="#FF4D6D" />
                    <circle cx="19" cy="18" r="7.5" fill="#fff" />
                  </svg>
                </div>
              </div>
              <div className="t15-visit__info">
                <div className="t15-visit__block t15-reveal" data-delay="1">
                  <span className="t15-ico" aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z" /><circle cx="12" cy="10" r="3" /></svg>
                  </span>
                  <div>
                    <h3>오시는 길</h3>
                    <p><b>서울 마포구 양화로 123, 팔레트타워 5층</b><br />
                    지하철 2호선·공항철도 홍대입구역 3번 출구에서 도보 5분.
                    건물 1층에 노란색 간판의 베이커리가 있습니다. 주차는 건물 지하 주차장 2시간 무료 지원.</p>
                  </div>
                </div>
                <div className="t15-visit__block t15-reveal" data-delay="2">
                  <span className="t15-ico" aria-hidden="true"><ClockIcon /></span>
                  <div>
                    <h3>영업시간</h3>
                    <p><b>평일 09:00 – 19:00 · 토요일 10:00 – 15:00</b><br />
                    일요일·공휴일 휴무 (여행 중 고객 긴급 핫라인은 365일 24시간 운영).
                    점심시간 12:30 – 13:30에는 전화 연결이 어려울 수 있습니다.</p>
                  </div>
                </div>
                <div className="t15-visit__block t15-reveal" data-delay="3">
                  <span className="t15-ico" aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" /><path d="m22 6-10 7L2 6" /></svg>
                  </span>
                  <div>
                    <h3>서면 문의</h3>
                    <p><b>hello@trippalette.co.kr</b><br />
                    단체(20인 이상)·기업 인센티브 여행은 이메일로 문의주시면
                    영업일 기준 1일 이내에 전담 컨설턴트가 회신드립니다.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

      </main>

      {/* ================= 푸터 ================= */}
      <footer className="t15-footer">
        <div className="t15-container">
          <div className="t15-footer__grid">
            <div>
              <a className="t15-logo" href="#t15-top" aria-label="트립팔레트 홈으로 이동">
                <LogoMark />
                <strong>트립<em>팔레트</em></strong>
              </a>
              <p className="t15-footer__about">
                여행에 색을 입히는 사람들, 트립팔레트.
                쇼핑센터 없는 정직한 패키지와 15인 소그룹 여행으로
                당신의 다음 계절을 가장 선명하게 칠해 드립니다.
              </p>
            </div>
            <div>
              <h4>여행지</h4>
              <ul>
                <li><a href="#t15-destinations">제주 에메랄드 코스</a></li>
                <li><a href="#t15-destinations">파리 · 프라하</a></li>
                <li><a href="#t15-destinations">다낭 · 호이안</a></li>
                <li><a href="#t15-destinations">오사카 · 교토</a></li>
                <li><a href="#t15-destinations">발리 · 스위스</a></li>
              </ul>
            </div>
            <div>
              <h4>안내</h4>
              <ul>
                <li><a href="#t15-plans">플랜 비교</a></li>
                <li><a href="#t15-itinerary">대표 일정</a></li>
                <li><a href="#t15-faq">자주 묻는 질문</a></li>
                <li><a href="#t15-reviews">여행 후기</a></li>
                <li><a href="#t15-visit">오시는 길</a></li>
              </ul>
            </div>
            <div>
              <h4>고객센터</h4>
              <ul>
                <li><a href="tel:0212345678">02-1234-5678</a></li>
                <li><a href="mailto:hello@trippalette.co.kr">hello@trippalette.co.kr</a></li>
                <li>평일 09:00 – 19:00</li>
                <li>토요일 10:00 – 15:00</li>
                <li>긴급 핫라인 24시간</li>
              </ul>
            </div>
          </div>
          <div className="t15-footer__bar">
            <p>
              (주)트립팔레트 · 대표 한보라 · 사업자등록번호 123-45-67890 · 통신판매업 제2026-서울마포-0123호<br />
              관광사업등록 국외여행업 제2026-11호 · 서울 마포구 양화로 123, 팔레트타워 5층
            </p>
            <p>© 2026 TripPalette Co., Ltd. All rights reserved.</p>
          </div>
        </div>
      </footer>

      {/* 플로팅 상담 버튼 */}
      <a className="t15-float-cta" href="#t15-contact" aria-label="여행 상담 바로가기">
        <ChatIcon />
        <span>여행 상담</span>
      </a>
    </div>
  );
}
