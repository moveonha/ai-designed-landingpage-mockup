// 템플릿: 새벽뜰(SAEBYEOKDEUL) — 신선식품 새벽배송 서비스 랜딩페이지 / 메인 컬러: 비비드 오렌지 #FF5C1F + 프레시 그린 #22A559
import { useEffect, useRef, useState } from 'react';

export const meta = {
  id: '10',
  name: '신선식품 새벽배송',
  brand: '새벽뜰',
  category: '커머스·제품',
  color: 'linear-gradient(135deg, #FF5C1F 0%, #FF7A3D 45%, #22A559 100%)',
  concept: '비비드 오렌지+프레시 그린의 에너제틱 무드로 밤 11시 주문·아침 7시 도착의 새벽 여정을 그린 커머스 랜딩',
};

const FAQS = [
  {
    q: '새벽배송 가능 지역은 어디인가요?',
    a: (
      <>
        현재 <b>서울 전 지역, 인천, 경기 대부분과 부산·대구·대전·광주 주요 구</b>에서 새벽배송이 가능합니다.
        앱에서 주소를 입력하면 배송 가능 여부와 도착 예정 시간을 바로 확인할 수 있어요.
        그 외 지역은 낮 시간 택배 배송(주문 후 1~2일)으로 전환되어 발송됩니다.
      </>
    ),
  },
  {
    q: '밤 11시를 넘겨 주문하면 어떻게 되나요?',
    a: (
      <>
        밤 11시 이후 주문은 <b>다음 날 밤 배송 회차</b>로 자동 접수되어, 이틀 뒤 아침 7시 전에 도착합니다.
        장바구니에 담아두면 마감 30분 전에 알림을 보내드리니, 알림을 켜두시면 마감을 놓칠 일이 없어요.
      </>
    ),
  },
  {
    q: '신선도에 문제가 있으면 어떻게 보상받나요?',
    a: (
      <>
        <b>100% 신선 보장 정책</b>에 따라, 수령 후 24시간 안에 앱에서 사진과 함께 접수하시면
        반품 없이 즉시 환불 또는 재배송해 드립니다. 배송 중 온도 기준(냉장 0~4℃)을 이탈한 기록이 확인되면
        접수 없이도 자동으로 전액 보상됩니다.
      </>
    ),
  },
  {
    q: '보냉 박스와 아이스팩은 어떻게 회수하나요?',
    a: (
      <>
        다음 주문 배송 시 문 앞에 <b>&lsquo;뜰박스&rsquo;와 아이스팩을 내놓아 주시면 무료로 회수</b>합니다.
        회수된 박스는 세척·소독 후 재사용되며, 회수에 참여할 때마다 뜰포인트 200원을 적립해 드려요.
        박스 없이 종이 포장만 선택하는 것도 가능합니다.
      </>
    ),
  },
  {
    q: '공동현관 비밀번호는 안전하게 관리되나요?',
    a: (
      <>
        출입 정보는 <b>암호화되어 배송 당일에만 배송 기사에게 일회성으로 전달</b>되고, 배송 완료와 동시에 파기됩니다.
        배송 기사는 전원 신원 확인을 거친 새벽뜰 직고용·전속 파트너이며, 도착 사진 외 어떤 정보도 저장하지 않습니다.
      </>
    ),
  },
  {
    q: '클럽 멤버십은 언제든 해지할 수 있나요?',
    a: (
      <>
        네, <b>앱에서 버튼 한 번으로 즉시 해지</b>되며 위약금이 없습니다.
        결제 후 7일 이내에 무료배송 혜택을 사용하지 않았다면 전액 환불되고,
        남은 기간의 혜택은 해지 후에도 결제 주기가 끝날 때까지 그대로 유지됩니다.
      </>
    ),
  },
];

const NAV_LINKS = [
  { href: '#t10-category', label: '오늘의 신선' },
  { href: '#t10-features', label: '서비스 소개' },
  { href: '#t10-timeline', label: '배송 여정' },
  { href: '#t10-reviews', label: '고객 후기' },
  { href: '#t10-pricing', label: '멤버십' },
  { href: '#t10-faq', label: '배송 안내' },
];

export default function T10FoodDelivery() {
  const rootRef = useRef(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [navScrolled, setNavScrolled] = useState(false);
  const [openFaq, setOpenFaq] = useState(-1);

  /* 내비게이션 스크롤 그림자 */
  useEffect(() => {
    const onScroll = () => setNavScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  /* 모바일 메뉴: 바디 스크롤 잠금 + ESC/리사이즈 닫기 */
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth > 860) setMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    window.addEventListener('resize', onResize);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  /* 스크롤 등장 애니메이션 + 숫자 카운트업 */
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const rafIds = new Set();

    const revealEls = root.querySelectorAll('.reveal');
    let revealObserver = null;
    if (reduced || !('IntersectionObserver' in window)) {
      revealEls.forEach((el) => el.classList.add('in-view'));
    } else {
      revealObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('in-view');
              revealObserver.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.16, rootMargin: '0px 0px -40px 0px' },
      );
      revealEls.forEach((el) => revealObserver.observe(el));
    }

    const animateCount = (el) => {
      const target = parseFloat(el.dataset.target);
      const suffix = el.dataset.suffix || '';
      const decimals = parseInt(el.dataset.decimal || '0', 10);
      const format = (v) =>
        v.toLocaleString('ko-KR', {
          minimumFractionDigits: decimals,
          maximumFractionDigits: decimals,
        }) + suffix;
      if (reduced) {
        el.textContent = format(target);
        return;
      }
      const duration = 1800;
      let start = null;
      const easeOut = (t) => 1 - Math.pow(1 - t, 3);
      const frame = (ts) => {
        if (!start) start = ts;
        const progress = Math.min((ts - start) / duration, 1);
        el.textContent = format(target * easeOut(progress));
        if (progress < 1) {
          const id = requestAnimationFrame(frame);
          rafIds.add(id);
        }
      };
      const id = requestAnimationFrame(frame);
      rafIds.add(id);
    };

    const countEls = root.querySelectorAll('.countup');
    let countObserver = null;
    if ('IntersectionObserver' in window) {
      countObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              animateCount(entry.target);
              countObserver.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.5 },
      );
      countEls.forEach((el) => countObserver.observe(el));
    } else {
      countEls.forEach(animateCount);
    }

    return () => {
      if (revealObserver) revealObserver.disconnect();
      if (countObserver) countObserver.disconnect();
      rafIds.forEach((id) => cancelAnimationFrame(id));
    };
  }, []);

  /* 부드러운 앵커 스크롤 */
  const goTo = (e, hash) => {
    e.preventDefault();
    setMenuOpen(false);
    const target = rootRef.current?.querySelector(hash);
    if (!target) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    target.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
  };

  const noop = (e) => e.preventDefault();

  return (
    <div className="t10" ref={rootRef}>
      <style>{`
        /* ==========================================================
           0. 디자인 토큰 & 베이스 (모두 .t10 하위 스코프)
           ========================================================== */
        .t10 {
          --orange: #FF5C1F;            /* 비비드 오렌지 (그래픽/포인트) */
          --orange-deep: #C2410C;       /* 텍스트 대비용 진한 오렌지 (AA) */
          --orange-darker: #9A3412;     /* 호버/보더 */
          --orange-soft: #FFE8DC;
          --orange-tint: #FFF1E8;
          --green: #22A559;             /* 프레시 그린 (그래픽/포인트) */
          --green-deep: #15803D;        /* 텍스트 대비용 진한 그린 (AA) */
          --green-darker: #14532D;
          --green-soft: #DFF5E7;
          --green-tint: #EEFAF2;
          --cream: #FFF9F1;
          --white: #FFFFFF;
          --ink: #2B1B12;               /* 웜 다크 브라운 */
          --ink-soft: #5C4A3D;
          --ink-mute: #8A7566;
          --night: #16203B;             /* 새벽 하늘 네이비 */
          --night-deep: #0F1730;
          --star: #FFD98E;
          --radius-lg: 28px;
          --radius-xl: 36px;
          --radius-pill: 999px;
          --shadow-card: 0 10px 30px rgba(43, 27, 18, 0.08);
          --shadow-card-hover: 0 22px 44px rgba(43, 27, 18, 0.14);
          --shadow-btn: 0 8px 20px rgba(255, 92, 31, 0.32);
          --font-sans: "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont,
                       system-ui, "Segoe UI", "Apple SD Gothic Neo", "Noto Sans KR",
                       "Malgun Gothic", sans-serif;
          --nav-h: 74px;
          font-family: var(--font-sans);
          background: var(--cream);
          color: var(--ink);
          line-height: 1.6;
          letter-spacing: -0.01em;
          overflow-x: hidden;
          -webkit-font-smoothing: antialiased;
        }
        .t10, .t10 *, .t10 *::before, .t10 *::after {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }
        .t10 [id] {
          scroll-margin-top: calc(var(--nav-h) + 12px);
        }
        .t10 img, .t10 svg {
          max-width: 100%;
          display: block;
        }
        .t10 a {
          color: inherit;
          text-decoration: none;
        }
        .t10 button {
          font-family: inherit;
          cursor: pointer;
          border: none;
          background: none;
          color: inherit;
          font-size: inherit;
        }
        .t10 ul, .t10 ol {
          list-style: none;
        }
        .t10 ::selection {
          background: var(--orange);
          color: #fff;
        }
        .t10 :focus-visible {
          outline: 3px solid var(--orange-deep);
          outline-offset: 3px;
          border-radius: 6px;
        }
        .t10 .container {
          width: min(1160px, calc(100% - 48px));
          margin-inline: auto;
        }
        .t10 .section {
          padding: 104px 0;
        }
        .t10 .section-head {
          max-width: 640px;
          margin: 0 auto 56px;
          text-align: center;
        }
        .t10 .eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 8px 18px;
          border-radius: var(--radius-pill);
          background: var(--green-soft);
          color: var(--green-darker);
          font-weight: 800;
          font-size: 0.86rem;
          letter-spacing: 0.02em;
          margin-bottom: 18px;
        }
        .t10 .eyebrow--orange {
          background: var(--orange-soft);
          color: var(--orange-darker);
        }
        .t10 .section-title {
          font-size: clamp(1.7rem, 3.6vw, 2.5rem);
          font-weight: 800;
          line-height: 1.28;
          letter-spacing: -0.03em;
        }
        .t10 .section-desc {
          margin-top: 16px;
          color: var(--ink-soft);
          font-size: 1.05rem;
        }
        .t10 .accent-orange { color: var(--orange-deep); }
        .t10 .accent-green { color: var(--green-deep); }

        /* ==========================================================
           1. 스크롤 등장 애니메이션
           ========================================================== */
        .t10 .reveal {
          opacity: 0;
          transform: translateY(28px);
          transition: opacity 0.7s cubic-bezier(0.22, 1, 0.36, 1),
                      transform 0.7s cubic-bezier(0.22, 1, 0.36, 1);
          transition-delay: var(--d, 0ms);
          will-change: opacity, transform;
        }
        .t10 .reveal.in-view {
          opacity: 1;
          transform: none;
        }

        /* ==========================================================
           2. 내비게이션
           ========================================================== */
        .t10 .nav {
          position: fixed;
          inset: 0 0 auto 0;
          z-index: 100;
          height: var(--nav-h);
          display: flex;
          align-items: center;
          background: rgba(255, 249, 241, 0.86);
          backdrop-filter: blur(14px);
          -webkit-backdrop-filter: blur(14px);
          transition: box-shadow 0.3s ease, background 0.3s ease;
        }
        .t10 .nav.scrolled {
          background: rgba(255, 255, 255, 0.94);
          box-shadow: 0 4px 24px rgba(43, 27, 18, 0.08);
        }
        .t10 .nav-inner {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 24px;
        }
        .t10 .brand {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          font-weight: 900;
          font-size: 1.32rem;
          letter-spacing: -0.03em;
        }
        .t10 .brand-mark {
          width: 40px;
          height: 40px;
          flex: none;
        }
        .t10 .brand em {
          font-style: normal;
          color: var(--orange-deep);
        }
        .t10 .nav-links {
          display: flex;
          align-items: center;
          gap: 6px;
        }
        .t10 .nav-links a {
          padding: 10px 16px;
          border-radius: var(--radius-pill);
          font-weight: 700;
          font-size: 0.98rem;
          color: var(--ink-soft);
          transition: background 0.2s ease, color 0.2s ease;
        }
        .t10 .nav-links a:hover {
          background: var(--orange-tint);
          color: var(--orange-darker);
        }
        .t10 .nav-cta {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 12px 22px;
          border-radius: var(--radius-pill);
          background: var(--orange-deep);
          color: #fff;
          font-weight: 800;
          font-size: 0.96rem;
          box-shadow: var(--shadow-btn);
          transition: transform 0.2s ease, background 0.2s ease, box-shadow 0.2s ease;
        }
        .t10 .nav-cta:hover {
          background: var(--orange-darker);
          transform: translateY(-2px);
          box-shadow: 0 12px 26px rgba(255, 92, 31, 0.4);
        }
        .t10 .hamburger {
          display: none;
          width: 48px;
          height: 48px;
          border-radius: 14px;
          background: var(--white);
          box-shadow: var(--shadow-card);
          position: relative;
          z-index: 120;
        }
        .t10 .hamburger span {
          position: absolute;
          left: 14px;
          right: 14px;
          height: 3px;
          border-radius: 3px;
          background: var(--ink);
          transition: transform 0.3s ease, opacity 0.2s ease, top 0.3s ease;
        }
        .t10 .hamburger span:nth-child(1) { top: 16px; }
        .t10 .hamburger span:nth-child(2) { top: 23px; }
        .t10 .hamburger span:nth-child(3) { top: 30px; }
        .t10 .hamburger[aria-expanded="true"] span:nth-child(1) {
          top: 23px;
          transform: rotate(45deg);
        }
        .t10 .hamburger[aria-expanded="true"] span:nth-child(2) {
          opacity: 0;
        }
        .t10 .hamburger[aria-expanded="true"] span:nth-child(3) {
          top: 23px;
          transform: rotate(-45deg);
        }
        .t10 .mobile-menu {
          position: fixed;
          inset: 0;
          z-index: 110;
          background: var(--cream);
          padding: calc(var(--nav-h) + 24px) 28px 40px;
          display: flex;
          flex-direction: column;
          gap: 4px;
          opacity: 0;
          visibility: hidden;
          transform: translateY(-12px);
          transition: opacity 0.3s ease, transform 0.3s ease, visibility 0.3s;
        }
        .t10 .mobile-menu.open {
          opacity: 1;
          visibility: visible;
          transform: none;
        }
        .t10 .mobile-menu a {
          padding: 18px 12px;
          font-size: 1.35rem;
          font-weight: 800;
          border-bottom: 1px solid rgba(43, 27, 18, 0.08);
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        .t10 .mobile-menu a::after {
          content: "→";
          color: var(--orange-deep);
          font-weight: 700;
        }
        .t10 .mobile-menu .mobile-cta {
          margin-top: 28px;
          text-align: center;
          background: var(--orange-deep);
          color: #fff;
          border-radius: 20px;
          border: none;
          justify-content: center;
          box-shadow: var(--shadow-btn);
        }
        .t10 .mobile-menu .mobile-cta::after {
          content: none;
        }

        /* ==========================================================
           3. 히어로
           ========================================================== */
        .t10 .hero {
          position: relative;
          padding: calc(var(--nav-h) + 64px) 0 96px;
          overflow: hidden;
          background:
            radial-gradient(720px 420px at 88% 4%, rgba(255, 92, 31, 0.12), transparent 68%),
            radial-gradient(640px 460px at 2% 88%, rgba(34, 165, 89, 0.12), transparent 66%),
            var(--cream);
        }
        .t10 .hero-inner {
          display: grid;
          grid-template-columns: 1.06fr 0.94fr;
          align-items: center;
          gap: 48px;
        }
        .t10 .hero-badge {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          background: var(--white);
          border: 2px solid var(--orange-soft);
          border-radius: var(--radius-pill);
          padding: 9px 18px 9px 12px;
          font-weight: 800;
          font-size: 0.9rem;
          color: var(--orange-darker);
          box-shadow: var(--shadow-card);
        }
        .t10 .hero-badge .dot {
          width: 26px;
          height: 26px;
          border-radius: 50%;
          background: var(--orange-tint);
          display: grid;
          place-items: center;
          flex: none;
        }
        .t10 .hero h1 {
          margin-top: 24px;
          font-size: clamp(2.15rem, 5.2vw, 3.55rem);
          font-weight: 900;
          line-height: 1.2;
          letter-spacing: -0.04em;
        }
        .t10 .hero h1 .underline {
          position: relative;
          display: inline-block;
          color: var(--green-deep);
        }
        .t10 .hero h1 .underline::after {
          content: "";
          position: absolute;
          left: 0;
          right: 0;
          bottom: 4px;
          height: 0.36em;
          background: var(--green-soft);
          border-radius: 8px;
          z-index: -1;
        }
        .t10 .hero h1 .sun-word {
          color: var(--orange-deep);
        }
        .t10 .hero-desc {
          margin-top: 22px;
          font-size: 1.12rem;
          color: var(--ink-soft);
          max-width: 32em;
        }
        .t10 .hero-actions {
          margin-top: 34px;
          display: flex;
          flex-wrap: wrap;
          gap: 14px;
        }
        .t10 .btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          padding: 17px 32px;
          border-radius: var(--radius-pill);
          font-weight: 800;
          font-size: 1.05rem;
          letter-spacing: -0.01em;
          transition: transform 0.2s ease, box-shadow 0.2s ease, background 0.2s ease;
        }
        .t10 .btn-primary {
          background: var(--orange-deep);
          color: #fff;
          box-shadow: var(--shadow-btn);
        }
        .t10 .btn-primary:hover {
          background: var(--orange-darker);
          transform: translateY(-3px) scale(1.02);
          box-shadow: 0 14px 30px rgba(255, 92, 31, 0.42);
        }
        .t10 .btn-ghost {
          background: var(--white);
          color: var(--green-darker);
          border: 2px solid var(--green-soft);
          box-shadow: var(--shadow-card);
        }
        .t10 .btn-ghost:hover {
          border-color: var(--green);
          transform: translateY(-3px);
        }
        .t10 .hero-note {
          margin-top: 18px;
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 0.92rem;
          font-weight: 600;
          color: var(--ink-mute);
        }
        .t10 .hero-avatars {
          display: flex;
        }
        .t10 .hero-avatars span {
          width: 30px;
          height: 30px;
          border-radius: 50%;
          border: 2px solid var(--cream);
          display: grid;
          place-items: center;
          font-size: 0.72rem;
          font-weight: 800;
          color: #fff;
          margin-left: -8px;
        }
        .t10 .hero-avatars span:first-child { margin-left: 0; }
        .t10 .av1 { background: var(--orange); }
        .t10 .av2 { background: var(--green); }
        .t10 .av3 { background: #E9A13B; }
        .t10 .av4 { background: #3B82C4; }
        .t10 .hero-art {
          position: relative;
        }
        .t10 .hero-art svg {
          width: 100%;
          height: auto;
        }
        @keyframes t10FloatY {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-12px); }
        }
        @keyframes t10FloatY2 {
          0%, 100% { transform: translateY(0) rotate(-3deg); }
          50% { transform: translateY(-9px) rotate(3deg); }
        }
        @keyframes t10Twinkle {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.25; }
        }
        @keyframes t10RiseIn {
          from { opacity: 0; transform: translateY(36px); }
          to { opacity: 1; transform: none; }
        }
        .t10 .hero .rise {
          animation: t10RiseIn 0.9s cubic-bezier(0.22, 1, 0.36, 1) both;
        }
        .t10 .hero .rise-1 { animation-delay: 0.05s; }
        .t10 .hero .rise-2 { animation-delay: 0.16s; }
        .t10 .hero .rise-3 { animation-delay: 0.27s; }
        .t10 .hero .rise-4 { animation-delay: 0.38s; }
        .t10 .hero .rise-5 { animation-delay: 0.49s; }
        .t10 .float-a { animation: t10FloatY 5s ease-in-out infinite; }
        .t10 .float-b { animation: t10FloatY2 6s ease-in-out infinite; }
        .t10 .float-c { animation: t10FloatY 7s ease-in-out 0.8s infinite; }
        .t10 .tw { animation: t10Twinkle 2.6s ease-in-out infinite; }
        .t10 .tw2 { animation: t10Twinkle 3.4s ease-in-out 0.9s infinite; }
        .t10 .hero-ticker {
          margin-top: 72px;
          background: var(--white);
          border-radius: var(--radius-lg);
          box-shadow: var(--shadow-card);
          padding: 22px 28px;
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 18px;
        }
        .t10 .ticker-item {
          display: flex;
          align-items: center;
          gap: 12px;
          justify-content: center;
          font-weight: 700;
          font-size: 0.95rem;
          color: var(--ink-soft);
        }
        .t10 .ticker-item svg {
          width: 30px;
          height: 30px;
          flex: none;
        }
        .t10 .ticker-item strong {
          color: var(--ink);
          font-weight: 800;
        }

        /* ==========================================================
           4. 카테고리 카드
           ========================================================== */
        .t10 .cat-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 22px;
        }
        .t10 .cat-card {
          background: var(--white);
          border-radius: var(--radius-lg);
          padding: 28px 24px 26px;
          box-shadow: var(--shadow-card);
          border: 2px solid transparent;
          transition: transform 0.25s cubic-bezier(0.34, 1.56, 0.64, 1),
                      box-shadow 0.25s ease, border-color 0.25s ease;
        }
        .t10 .cat-card:hover {
          transform: translateY(-8px);
          box-shadow: var(--shadow-card-hover);
          border-color: var(--orange-soft);
        }
        .t10 .cat-art {
          height: 112px;
          border-radius: 20px;
          display: grid;
          place-items: center;
          margin-bottom: 20px;
        }
        .t10 .cat-art svg {
          width: 84px;
          height: 84px;
          transition: transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
        }
        .t10 .cat-card:hover .cat-art svg {
          transform: scale(1.12) rotate(-4deg);
        }
        .t10 .cat-art--green { background: var(--green-tint); }
        .t10 .cat-art--orange { background: var(--orange-tint); }
        .t10 .cat-art--cream { background: #FFF4DE; }
        .t10 .cat-art--blue { background: #E8F2FB; }
        .t10 .cat-card h3 {
          font-size: 1.16rem;
          font-weight: 800;
          letter-spacing: -0.02em;
        }
        .t10 .cat-card p {
          margin-top: 8px;
          font-size: 0.92rem;
          color: var(--ink-soft);
        }
        .t10 .cat-price {
          margin-top: 14px;
          display: flex;
          align-items: baseline;
          gap: 8px;
        }
        .t10 .cat-price .now {
          font-weight: 900;
          font-size: 1.12rem;
          color: var(--orange-deep);
        }
        .t10 .cat-price .was {
          font-size: 0.85rem;
          color: var(--ink-mute);
          text-decoration: line-through;
        }
        .t10 .cat-tag {
          display: inline-block;
          margin-top: 12px;
          padding: 5px 12px;
          border-radius: var(--radius-pill);
          background: var(--green-soft);
          color: var(--green-darker);
          font-size: 0.78rem;
          font-weight: 800;
        }

        /* ==========================================================
           5. 특징 3카드 + 스토리
           ========================================================== */
        .t10 .feature-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 24px;
        }
        .t10 .feature-card {
          background: var(--white);
          border-radius: var(--radius-xl);
          padding: 40px 32px;
          box-shadow: var(--shadow-card);
          transition: transform 0.25s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.25s ease;
        }
        .t10 .feature-card:hover {
          transform: translateY(-8px) rotate(-0.4deg);
          box-shadow: var(--shadow-card-hover);
        }
        .t10 .feature-icon {
          width: 72px;
          height: 72px;
          border-radius: 22px;
          display: grid;
          place-items: center;
          margin-bottom: 24px;
        }
        .t10 .feature-icon svg {
          width: 40px;
          height: 40px;
        }
        .t10 .fi-orange { background: var(--orange-tint); }
        .t10 .fi-green { background: var(--green-tint); }
        .t10 .fi-night { background: #E9EDF8; }
        .t10 .feature-card h3 {
          font-size: 1.3rem;
          font-weight: 800;
          letter-spacing: -0.02em;
        }
        .t10 .feature-card p {
          margin-top: 12px;
          color: var(--ink-soft);
          font-size: 0.98rem;
        }
        .t10 .feature-card .foot {
          margin-top: 20px;
          font-weight: 800;
          font-size: 0.92rem;
          color: var(--green-deep);
          display: inline-flex;
          align-items: center;
          gap: 6px;
        }
        .t10 .story {
          margin-top: 96px;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 60px;
          align-items: center;
        }
        .t10 .story-art {
          background: linear-gradient(160deg, var(--green-tint), #fff 70%);
          border-radius: var(--radius-xl);
          padding: 36px;
          box-shadow: var(--shadow-card);
        }
        .t10 .story h3 {
          font-size: clamp(1.5rem, 2.8vw, 2rem);
          font-weight: 800;
          line-height: 1.32;
          letter-spacing: -0.03em;
        }
        .t10 .story > div > p {
          margin-top: 18px;
          color: var(--ink-soft);
          font-size: 1.02rem;
        }
        .t10 .story-list {
          margin-top: 28px;
          display: grid;
          gap: 16px;
        }
        .t10 .story-list li {
          display: flex;
          gap: 14px;
          align-items: flex-start;
          background: var(--white);
          border-radius: 20px;
          padding: 16px 20px;
          box-shadow: var(--shadow-card);
          transition: transform 0.22s ease;
        }
        .t10 .story-list li:hover {
          transform: translateX(6px);
        }
        .t10 .story-list .check {
          flex: none;
          width: 28px;
          height: 28px;
          border-radius: 50%;
          background: var(--green);
          color: #fff;
          display: grid;
          place-items: center;
          font-weight: 900;
          font-size: 0.85rem;
          margin-top: 2px;
        }
        .t10 .story-list strong {
          display: block;
          font-size: 1rem;
          font-weight: 800;
        }
        .t10 .story-list span {
          font-size: 0.9rem;
          color: var(--ink-soft);
        }

        /* ==========================================================
           6. 배송 타임라인 (밤 → 새벽)
           ========================================================== */
        .t10 .timeline-section {
          background:
            radial-gradient(900px 380px at 50% 118%, rgba(255, 122, 61, 0.5), transparent 70%),
            linear-gradient(180deg, var(--night-deep) 0%, var(--night) 58%, #3A2E52 88%, #7A4038 100%);
          color: #FDF6EC;
          position: relative;
          overflow: hidden;
        }
        .t10 .timeline-section .eyebrow {
          background: rgba(255, 217, 142, 0.16);
          color: var(--star);
        }
        .t10 .timeline-section .section-title {
          color: #FFF8EE;
        }
        .t10 .timeline-section .section-desc {
          color: rgba(253, 246, 236, 0.72);
        }
        .t10 .sky-deco {
          position: absolute;
          inset: 0;
          pointer-events: none;
        }
        .t10 .sky-deco .moon-wrap {
          position: absolute;
          top: 54px;
          right: 8%;
          width: 84px;
        }
        .t10 .sky-deco .star {
          position: absolute;
          width: 14px;
          height: 14px;
        }
        .t10 .s1 { top: 12%; left: 8%; }
        .t10 .s2 { top: 26%; left: 20%; width: 9px !important; }
        .t10 .s3 { top: 9%; left: 46%; width: 10px !important; }
        .t10 .s4 { top: 20%; right: 26%; }
        .t10 .s5 { top: 38%; right: 10%; width: 9px !important; }
        .t10 .timeline {
          position: relative;
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 26px;
          margin-top: 24px;
          z-index: 1;
        }
        .t10 .timeline::before {
          content: "";
          position: absolute;
          top: 44px;
          left: 8%;
          right: 8%;
          height: 4px;
          border-radius: 4px;
          background: linear-gradient(90deg, #4B5B8C, var(--star) 55%, var(--orange));
          opacity: 0.55;
        }
        .t10 .tl-step {
          position: relative;
          text-align: center;
          padding: 0 8px;
        }
        .t10 .tl-icon {
          width: 88px;
          height: 88px;
          margin: 0 auto;
          border-radius: 28px;
          background: rgba(255, 255, 255, 0.08);
          border: 2px solid rgba(255, 217, 142, 0.4);
          display: grid;
          place-items: center;
          backdrop-filter: blur(4px);
          transition: transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1), border-color 0.3s ease;
        }
        .t10 .tl-step:hover .tl-icon {
          transform: translateY(-6px) scale(1.06);
          border-color: var(--star);
        }
        .t10 .tl-icon svg {
          width: 46px;
          height: 46px;
        }
        .t10 .tl-time {
          display: inline-block;
          margin-top: 18px;
          padding: 6px 16px;
          border-radius: var(--radius-pill);
          background: var(--star);
          color: #40300E;
          font-weight: 900;
          font-size: 0.88rem;
          letter-spacing: 0.01em;
        }
        .t10 .tl-step h3 {
          margin-top: 14px;
          font-size: 1.14rem;
          font-weight: 800;
          color: #FFF8EE;
        }
        .t10 .tl-step p {
          margin-top: 8px;
          font-size: 0.9rem;
          color: rgba(253, 246, 236, 0.68);
        }
        .t10 .timeline-foot {
          margin-top: 64px;
          text-align: center;
          position: relative;
          z-index: 1;
        }
        .t10 .timeline-foot .pill {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          background: rgba(255, 255, 255, 0.1);
          border: 1px solid rgba(255, 217, 142, 0.35);
          border-radius: var(--radius-pill);
          padding: 14px 26px;
          font-weight: 700;
          font-size: 0.98rem;
          color: #FFF3DF;
        }

        /* ==========================================================
           7. 수치 & 후기
           ========================================================== */
        .t10 .stats-band {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 22px;
          margin-bottom: 72px;
        }
        .t10 .stat-card {
          background: var(--white);
          border-radius: var(--radius-lg);
          padding: 34px 20px;
          text-align: center;
          box-shadow: var(--shadow-card);
          transition: transform 0.25s cubic-bezier(0.34, 1.56, 0.64, 1);
        }
        .t10 .stat-card:hover {
          transform: translateY(-6px) scale(1.02);
        }
        .t10 .stat-num {
          font-size: clamp(1.8rem, 3.4vw, 2.5rem);
          font-weight: 900;
          letter-spacing: -0.03em;
          color: var(--orange-deep);
          font-variant-numeric: tabular-nums;
        }
        .t10 .stat-num.green { color: var(--green-deep); }
        .t10 .stat-label {
          margin-top: 8px;
          font-weight: 700;
          color: var(--ink-soft);
          font-size: 0.95rem;
        }
        .t10 .review-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 24px;
        }
        .t10 .review-card {
          background: var(--white);
          border-radius: var(--radius-lg);
          padding: 32px 28px;
          box-shadow: var(--shadow-card);
          display: flex;
          flex-direction: column;
          gap: 16px;
          transition: transform 0.25s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.25s ease;
        }
        .t10 .review-card:hover {
          transform: translateY(-8px);
          box-shadow: var(--shadow-card-hover);
        }
        .t10 .stars {
          color: var(--orange);
          font-size: 1rem;
          letter-spacing: 3px;
        }
        .t10 .review-card blockquote {
          font-size: 0.99rem;
          color: var(--ink-soft);
          line-height: 1.7;
        }
        .t10 .review-card blockquote strong {
          color: var(--ink);
        }
        .t10 .reviewer {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-top: auto;
        }
        .t10 .reviewer .face {
          width: 44px;
          height: 44px;
          border-radius: 50%;
          display: grid;
          place-items: center;
          color: #fff;
          font-weight: 900;
          font-size: 0.95rem;
          flex: none;
        }
        .t10 .rf1 { background: var(--green); }
        .t10 .rf2 { background: var(--orange); }
        .t10 .rf3 { background: #E9A13B; }
        .t10 .reviewer b {
          display: block;
          font-size: 0.95rem;
        }
        .t10 .reviewer small {
          color: var(--ink-mute);
          font-size: 0.82rem;
          font-weight: 600;
        }

        /* ==========================================================
           8. 멤버십 & 앱 다운로드
           ========================================================== */
        .t10 .pricing-section {
          background: linear-gradient(180deg, var(--cream), var(--green-tint) 120%);
        }
        .t10 .benefit-banner {
          background: linear-gradient(120deg, var(--orange) 0%, #FF7A3D 100%);
          border-radius: var(--radius-lg);
          padding: 22px 32px;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-wrap: wrap;
          gap: 12px 20px;
          margin-bottom: 56px;
          box-shadow: 0 16px 36px rgba(255, 92, 31, 0.3);
        }
        .t10 .benefit-banner .coupon {
          background: #fff;
          color: var(--orange-darker);
          border-radius: 14px;
          padding: 8px 18px;
          font-weight: 900;
          font-size: 1.05rem;
          border: 2px dashed var(--orange-deep);
        }
        .t10 .benefit-banner p {
          color: #421A05;
          font-weight: 800;
          font-size: 1.05rem;
        }
        .t10 .plan-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 24px;
          align-items: stretch;
        }
        .t10 .plan-card {
          background: var(--white);
          border-radius: var(--radius-xl);
          padding: 40px 32px;
          box-shadow: var(--shadow-card);
          display: flex;
          flex-direction: column;
          border: 3px solid transparent;
          position: relative;
          transition: transform 0.25s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.25s ease;
        }
        .t10 .plan-card:hover {
          transform: translateY(-8px);
          box-shadow: var(--shadow-card-hover);
        }
        .t10 .plan-card.featured {
          border-color: var(--green);
          background: linear-gradient(180deg, #FFFFFF, var(--green-tint));
        }
        .t10 .plan-flag {
          position: absolute;
          top: -16px;
          left: 50%;
          transform: translateX(-50%);
          background: var(--green-deep);
          color: #fff;
          font-weight: 800;
          font-size: 0.8rem;
          padding: 7px 18px;
          border-radius: var(--radius-pill);
          white-space: nowrap;
        }
        .t10 .plan-name {
          font-weight: 800;
          font-size: 1.12rem;
          color: var(--ink-soft);
        }
        .t10 .plan-price {
          margin-top: 12px;
          display: flex;
          align-items: baseline;
          gap: 6px;
        }
        .t10 .plan-price strong {
          font-size: 2.3rem;
          font-weight: 900;
          letter-spacing: -0.04em;
        }
        .t10 .plan-price span {
          color: var(--ink-mute);
          font-weight: 700;
          font-size: 0.95rem;
        }
        .t10 .plan-desc {
          margin-top: 10px;
          font-size: 0.92rem;
          color: var(--ink-soft);
        }
        .t10 .plan-list {
          margin: 26px 0 30px;
          display: grid;
          gap: 12px;
        }
        .t10 .plan-list li {
          display: flex;
          gap: 10px;
          font-size: 0.94rem;
          color: var(--ink-soft);
          font-weight: 600;
        }
        .t10 .plan-list li::before {
          content: "✓";
          color: var(--green-deep);
          font-weight: 900;
          flex: none;
        }
        .t10 .plan-list li.off {
          color: #C4B5AA;
        }
        .t10 .plan-list li.off::before {
          content: "—";
          color: #D9CCC2;
        }
        .t10 .plan-btn {
          margin-top: auto;
          width: 100%;
          padding: 15px 20px;
          border-radius: var(--radius-pill);
          font-weight: 800;
          font-size: 1rem;
          text-align: center;
          transition: transform 0.2s ease, background 0.2s ease, box-shadow 0.2s ease;
        }
        .t10 .plan-btn-solid {
          background: var(--green-deep);
          color: #fff;
          box-shadow: 0 8px 20px rgba(34, 165, 89, 0.3);
        }
        .t10 .plan-btn-solid:hover {
          background: var(--green-darker);
          transform: translateY(-2px);
        }
        .t10 .plan-btn-line {
          background: var(--orange-tint);
          color: var(--orange-darker);
        }
        .t10 .plan-btn-line:hover {
          background: var(--orange-soft);
          transform: translateY(-2px);
        }
        .t10 .app-cta {
          margin-top: 96px;
          background: var(--green-darker);
          border-radius: 44px;
          padding: 72px 64px;
          display: grid;
          grid-template-columns: 1.1fr 0.9fr;
          gap: 48px;
          align-items: center;
          color: #F3FBF6;
          position: relative;
          overflow: hidden;
        }
        .t10 .app-cta::before {
          content: "";
          position: absolute;
          width: 420px;
          height: 420px;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(255, 217, 142, 0.22), transparent 70%);
          top: -160px;
          right: -80px;
        }
        .t10 .app-cta h2 {
          font-size: clamp(1.6rem, 3.2vw, 2.3rem);
          font-weight: 900;
          line-height: 1.28;
          letter-spacing: -0.03em;
        }
        .t10 .app-cta .sub {
          margin-top: 16px;
          color: rgba(243, 251, 246, 0.78);
          font-size: 1.02rem;
          max-width: 30em;
        }
        .t10 .store-btns {
          margin-top: 32px;
          display: flex;
          flex-wrap: wrap;
          gap: 14px;
          position: relative;
          z-index: 1;
        }
        .t10 .store-btn {
          display: inline-flex;
          align-items: center;
          gap: 12px;
          background: #10281A;
          border: 1.5px solid rgba(255, 255, 255, 0.28);
          border-radius: 16px;
          padding: 12px 22px;
          color: #fff;
          transition: transform 0.2s ease, background 0.2s ease, border-color 0.2s ease;
        }
        .t10 .store-btn:hover {
          transform: translateY(-3px);
          background: #0B1D12;
          border-color: rgba(255, 255, 255, 0.55);
        }
        .t10 .store-btn svg {
          width: 28px;
          height: 28px;
          flex: none;
        }
        .t10 .store-btn small {
          display: block;
          font-size: 0.68rem;
          font-weight: 600;
          opacity: 0.75;
          letter-spacing: 0.04em;
        }
        .t10 .store-btn b {
          display: block;
          font-size: 1.05rem;
          font-weight: 800;
          letter-spacing: -0.01em;
          line-height: 1.2;
        }
        .t10 .app-qr-note {
          margin-top: 20px;
          font-size: 0.86rem;
          color: rgba(243, 251, 246, 0.6);
          font-weight: 600;
        }

        /* 스마트폰 목업 */
        .t10 .phone-wrap {
          display: flex;
          justify-content: center;
          position: relative;
          z-index: 1;
        }
        .t10 .phone {
          width: 272px;
          background: #0E1B12;
          border-radius: 44px;
          padding: 12px;
          box-shadow: 0 30px 60px rgba(0, 0, 0, 0.4), inset 0 0 0 2px rgba(255, 255, 255, 0.12);
          transform: rotate(3deg);
          transition: transform 0.35s cubic-bezier(0.34, 1.56, 0.64, 1);
        }
        .t10 .phone:hover {
          transform: rotate(0deg) translateY(-8px);
        }
        .t10 .phone-screen {
          background: var(--cream);
          border-radius: 34px;
          overflow: hidden;
          color: var(--ink);
        }
        .t10 .phone-notch {
          width: 108px;
          height: 24px;
          background: #0E1B12;
          border-radius: 0 0 16px 16px;
          margin: 0 auto;
        }
        .t10 .app-head {
          padding: 14px 18px 16px;
          background: linear-gradient(135deg, var(--green) 0%, var(--green-deep) 100%);
          color: #fff;
        }
        .t10 .app-head .hello {
          font-size: 0.72rem;
          font-weight: 700;
          opacity: 0.85;
        }
        .t10 .app-head .title {
          font-size: 1rem;
          font-weight: 900;
          margin-top: 2px;
        }
        .t10 .app-status {
          margin-top: 12px;
          background: rgba(255, 255, 255, 0.16);
          border-radius: 14px;
          padding: 10px 12px;
          display: flex;
          align-items: center;
          gap: 10px;
        }
        .t10 .app-status .ic {
          width: 34px;
          height: 34px;
          border-radius: 10px;
          background: #fff;
          display: grid;
          place-items: center;
          flex: none;
        }
        .t10 .app-status .ic svg {
          width: 22px;
          height: 22px;
        }
        .t10 .app-status b {
          display: block;
          font-size: 0.78rem;
          font-weight: 800;
        }
        .t10 .app-status small {
          font-size: 0.68rem;
          opacity: 0.85;
          font-weight: 600;
        }
        .t10 .app-body {
          padding: 14px;
          display: grid;
          gap: 10px;
        }
        .t10 .app-progress {
          background: #fff;
          border-radius: 16px;
          padding: 12px 14px;
          box-shadow: 0 4px 12px rgba(43, 27, 18, 0.06);
        }
        .t10 .app-progress .row {
          display: flex;
          justify-content: space-between;
          font-size: 0.7rem;
          font-weight: 800;
          color: var(--ink-soft);
          margin-bottom: 8px;
        }
        .t10 .app-progress .row b {
          color: var(--green-deep);
        }
        .t10 .bar {
          height: 8px;
          border-radius: 8px;
          background: var(--green-soft);
          overflow: hidden;
        }
        .t10 .bar i {
          display: block;
          width: 78%;
          height: 100%;
          border-radius: 8px;
          background: linear-gradient(90deg, var(--green), var(--green-deep));
        }
        .t10 .app-item {
          background: #fff;
          border-radius: 16px;
          padding: 10px 12px;
          display: flex;
          align-items: center;
          gap: 10px;
          box-shadow: 0 4px 12px rgba(43, 27, 18, 0.06);
        }
        .t10 .app-item .thumb {
          width: 40px;
          height: 40px;
          border-radius: 12px;
          display: grid;
          place-items: center;
          flex: none;
        }
        .t10 .app-item .thumb svg {
          width: 26px;
          height: 26px;
        }
        .t10 .th-g { background: var(--green-tint); }
        .t10 .th-o { background: var(--orange-tint); }
        .t10 .app-item b {
          display: block;
          font-size: 0.74rem;
          font-weight: 800;
        }
        .t10 .app-item small {
          font-size: 0.66rem;
          color: var(--ink-mute);
          font-weight: 700;
        }
        .t10 .app-item .price {
          margin-left: auto;
          font-size: 0.74rem;
          font-weight: 900;
          color: var(--orange-deep);
          white-space: nowrap;
        }
        .t10 .app-btn {
          background: var(--orange-deep);
          color: #fff;
          border-radius: 14px;
          text-align: center;
          padding: 12px;
          font-size: 0.8rem;
          font-weight: 900;
        }

        /* ==========================================================
           9. FAQ 아코디언
           ========================================================== */
        .t10 .faq-list {
          max-width: 780px;
          margin: 0 auto;
          display: grid;
          gap: 14px;
        }
        .t10 .faq-item {
          background: var(--white);
          border-radius: 22px;
          box-shadow: var(--shadow-card);
          overflow: hidden;
          border: 2px solid transparent;
          transition: border-color 0.25s ease;
        }
        .t10 .faq-item.open {
          border-color: var(--orange-soft);
        }
        .t10 .faq-q {
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 16px;
          padding: 22px 26px;
          font-size: 1.04rem;
          font-weight: 800;
          text-align: left;
          letter-spacing: -0.01em;
        }
        .t10 .faq-q .q-mark {
          color: var(--orange-deep);
          font-weight: 900;
          margin-right: 4px;
        }
        .t10 .faq-chevron {
          flex: none;
          width: 34px;
          height: 34px;
          border-radius: 50%;
          background: var(--orange-tint);
          display: grid;
          place-items: center;
          transition: transform 0.3s ease, background 0.3s ease;
        }
        .t10 .faq-chevron svg {
          width: 16px;
          height: 16px;
        }
        .t10 .faq-item.open .faq-chevron {
          transform: rotate(180deg);
          background: var(--orange-soft);
        }
        .t10 .faq-a {
          display: grid;
          grid-template-rows: 0fr;
          transition: grid-template-rows 0.4s cubic-bezier(0.22, 1, 0.36, 1);
        }
        .t10 .faq-item.open .faq-a {
          grid-template-rows: 1fr;
        }
        .t10 .faq-a-inner {
          overflow: hidden;
          min-height: 0;
        }
        .t10 .faq-a-body {
          padding: 0 26px 24px;
          color: var(--ink-soft);
          font-size: 0.97rem;
          line-height: 1.75;
        }
        .t10 .faq-a-body b {
          color: var(--ink);
        }

        /* ==========================================================
           10. 푸터
           ========================================================== */
        .t10 .footer {
          background: #241710;
          color: #D8CCC3;
          padding: 72px 0 40px;
        }
        .t10 .footer-grid {
          display: grid;
          grid-template-columns: 1.4fr 1fr 1fr 1fr;
          gap: 40px;
          padding-bottom: 48px;
          border-bottom: 1px solid rgba(255, 255, 255, 0.1);
        }
        .t10 .footer .brand {
          color: #fff;
        }
        .t10 .footer .brand em {
          color: #FF8A54;
        }
        .t10 .footer-about {
          margin-top: 16px;
          font-size: 0.9rem;
          color: #A8988C;
          max-width: 26em;
        }
        .t10 .footer h4 {
          color: #fff;
          font-size: 0.95rem;
          font-weight: 800;
          margin-bottom: 18px;
        }
        .t10 .footer-col a {
          display: block;
          padding: 6px 0;
          font-size: 0.9rem;
          color: #B9AA9E;
          transition: color 0.2s ease;
        }
        .t10 .footer-col a:hover {
          color: #FF8A54;
        }
        .t10 .footer-meta {
          margin-top: 32px;
          display: flex;
          flex-wrap: wrap;
          justify-content: space-between;
          gap: 16px;
          font-size: 0.8rem;
          color: #8A7A6E;
        }
        .t10 .footer-meta p {
          line-height: 1.8;
        }

        /* ==========================================================
           11. 모션 감소 설정 존중
           ========================================================== */
        @media (prefers-reduced-motion: reduce) {
          .t10, .t10 *, .t10 *::before, .t10 *::after {
            animation-duration: 0.001s !important;
            animation-iteration-count: 1 !important;
            transition-duration: 0.001s !important;
          }
          .t10 .reveal {
            opacity: 1;
            transform: none;
          }
        }

        /* ==========================================================
           12. 반응형
           ========================================================== */
        @media (max-width: 1024px) {
          .t10 .cat-grid {
            grid-template-columns: repeat(2, 1fr);
          }
          .t10 .feature-grid {
            grid-template-columns: 1fr;
            max-width: 560px;
            margin-inline: auto;
          }
          .t10 .hero-inner {
            grid-template-columns: 1fr;
            text-align: center;
          }
          .t10 .hero-desc {
            margin-inline: auto;
          }
          .t10 .hero-actions, .t10 .hero-note {
            justify-content: center;
          }
          .t10 .hero-art {
            max-width: 520px;
            margin: 0 auto;
          }
          .t10 .hero-ticker {
            grid-template-columns: repeat(2, 1fr);
          }
          .t10 .story {
            grid-template-columns: 1fr;
            gap: 40px;
          }
          .t10 .story-art {
            max-width: 520px;
            margin-inline: auto;
          }
          .t10 .timeline {
            grid-template-columns: repeat(2, 1fr);
            gap: 48px 26px;
          }
          .t10 .timeline::before {
            display: none;
          }
          .t10 .stats-band {
            grid-template-columns: repeat(2, 1fr);
          }
          .t10 .review-grid {
            grid-template-columns: 1fr;
            max-width: 620px;
            margin-inline: auto;
          }
          .t10 .plan-grid {
            grid-template-columns: 1fr;
            max-width: 480px;
            margin-inline: auto;
          }
          .t10 .app-cta {
            grid-template-columns: 1fr;
            text-align: center;
            padding: 56px 36px;
          }
          .t10 .store-btns {
            justify-content: center;
          }
          .t10 .footer-grid {
            grid-template-columns: 1fr 1fr;
          }
        }
        @media (max-width: 860px) {
          .t10 .nav-links, .t10 .nav .nav-cta {
            display: none;
          }
          .t10 .hamburger {
            display: block;
          }
        }
        @media (max-width: 560px) {
          .t10 .section {
            padding: 76px 0;
          }
          .t10 .container {
            width: calc(100% - 40px);
          }
          .t10 .cat-grid {
            grid-template-columns: 1fr;
          }
          .t10 .timeline {
            grid-template-columns: 1fr;
            max-width: 340px;
            margin-inline: auto;
          }
          .t10 .hero-ticker {
            grid-template-columns: 1fr;
            gap: 14px;
            padding: 20px;
          }
          .t10 .ticker-item {
            justify-content: flex-start;
          }
          .t10 .stats-band {
            grid-template-columns: 1fr 1fr;
            gap: 14px;
          }
          .t10 .stat-card {
            padding: 24px 12px;
          }
          .t10 .btn {
            width: 100%;
          }
          .t10 .app-cta {
            padding: 48px 24px;
            border-radius: 32px;
          }
          .t10 .footer-grid {
            grid-template-columns: 1fr;
            gap: 32px;
          }
          .t10 .benefit-banner {
            text-align: center;
          }
        }
      `}</style>

      {/* ============ SVG 심볼 정의 ============ */}
      <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true">
        <defs>
          {/* 로고: 새벽 해 + 배송 박스 */}
          <symbol id="t10-sym-logo" viewBox="0 0 48 48">
            <circle cx="24" cy="20" r="11" fill="#FF5C1F" />
            <path d="M6 22h8M34 22h8M10.5 11l5 4M37.5 11l-5 4M24 4v6" stroke="#FF5C1F" strokeWidth="3.2" strokeLinecap="round" />
            <rect x="10" y="24" width="28" height="18" rx="5" fill="#22A559" />
            <rect x="21.5" y="24" width="5" height="18" fill="#DFF5E7" />
            <rect x="14" y="29" width="4.5" height="3" rx="1.5" fill="#FFF9F1" />
          </symbol>
          {/* 당근 */}
          <symbol id="t10-sym-carrot" viewBox="0 0 64 64">
            <path d="M22 26 C14 38 8 50 10 54 C12 56 24 50 36 42 L28 30 Z" fill="#FF5C1F" />
            <path d="M28 30 L36 42 C40 39 43 36 44 33 L33 25 Z" fill="#F0480F" />
            <path d="M20 38 l6 4M16 45 l5 4" stroke="#C2410C" strokeWidth="2.4" strokeLinecap="round" />
            <path d="M38 24 C40 16 46 12 52 12 C50 18 46 22 40 25 Z" fill="#22A559" />
            <path d="M36 22 C34 14 36 8 41 4 C43 10 42 16 39 22 Z" fill="#3DBE6B" />
          </symbol>
          {/* 브로콜리 */}
          <symbol id="t10-sym-broccoli" viewBox="0 0 64 64">
            <circle cx="22" cy="22" r="11" fill="#22A559" />
            <circle cx="38" cy="16" r="9" fill="#3DBE6B" />
            <circle cx="46" cy="28" r="9" fill="#22A559" />
            <circle cx="32" cy="28" r="10" fill="#2FB863" />
            <path d="M30 36 L28 54 C28 57 36 57 36 54 L34 36 Z" fill="#A8D48A" />
            <path d="M31 40 L22 34M33 40 L42 36" stroke="#A8D48A" strokeWidth="4" strokeLinecap="round" />
          </symbol>
          {/* 우유 */}
          <symbol id="t10-sym-milk" viewBox="0 0 64 64">
            <path d="M22 6 h20 v8 l6 12 v30 a3 3 0 0 1 -3 3 h-26 a3 3 0 0 1 -3 -3 v-30 l6 -12 Z" fill="#FFFDF8" />
            <path d="M22 6 h20 v8 h-20 Z" fill="#22A559" />
            <path d="M16 26 h32 v10 h-32 Z" fill="#DFF5E7" />
            <path d="M22 14 l-6 12 h32 l-6 -12 Z" fill="#F2EDE4" />
            <circle cx="32" cy="31" r="3.4" fill="#22A559" />
            <path d="M25 44 c2 -3 5 -3 7 0 s5 3 7 0" stroke="#22A559" strokeWidth="2.4" fill="none" strokeLinecap="round" />
          </symbol>
          {/* 달걀 */}
          <symbol id="t10-sym-egg" viewBox="0 0 64 64">
            <path d="M8 34 h48 v14 a6 6 0 0 1 -6 6 h-36 a6 6 0 0 1 -6 -6 Z" fill="#E9A13B" />
            <path d="M8 34 l6 -8 h36 l6 8 Z" fill="#F4B75C" />
            <ellipse cx="20" cy="36" rx="7" ry="9" fill="#FFFDF8" />
            <ellipse cx="38" cy="36" rx="7" ry="9" fill="#FFF3DE" />
            <ellipse cx="52" cy="38" rx="6" ry="8" fill="#FFFDF8" />
            <circle cx="20" cy="34" r="1.6" fill="#EAD9C4" />
            <circle cx="40" cy="33" r="1.4" fill="#EAD9C4" />
          </symbol>
          {/* 생선 */}
          <symbol id="t10-sym-fish" viewBox="0 0 64 64">
            <path d="M8 32 C16 20 30 16 44 22 C50 25 54 29 56 32 C54 35 50 39 44 42 C30 48 16 44 8 32 Z" fill="#4D9DD8" />
            <path d="M56 32 L64 22 C62 28 62 36 64 42 Z" fill="#3B82C4" />
            <path d="M30 20 C34 24 34 40 30 44" stroke="#3B82C4" strokeWidth="2.6" fill="none" strokeLinecap="round" />
            <circle cx="17" cy="30" r="2.6" fill="#0F2A44" />
            <path d="M40 26 c3 2 3 10 0 12" stroke="#8FC4EA" strokeWidth="2.4" fill="none" strokeLinecap="round" />
          </symbol>
          {/* 딸기 */}
          <symbol id="t10-sym-berry" viewBox="0 0 64 64">
            <path d="M32 16 C46 16 52 26 50 36 C48 48 40 56 32 58 C24 56 16 48 14 36 C12 26 18 16 32 16 Z" fill="#F0480F" />
            <path d="M22 14 L32 20 L42 14 L38 24 L32 21 L26 24 Z" fill="#22A559" />
            <path d="M32 8 v8" stroke="#15803D" strokeWidth="3" strokeLinecap="round" />
            <circle cx="25" cy="30" r="1.8" fill="#FFD9C7" />
            <circle cx="38" cy="28" r="1.8" fill="#FFD9C7" />
            <circle cx="32" cy="38" r="1.8" fill="#FFD9C7" />
            <circle cx="24" cy="42" r="1.8" fill="#FFD9C7" />
            <circle cx="40" cy="41" r="1.8" fill="#FFD9C7" />
          </symbol>
          {/* 배송 박스 */}
          <symbol id="t10-sym-box" viewBox="0 0 64 64">
            <path d="M8 24 L32 12 L56 24 L32 36 Z" fill="#F4B75C" />
            <path d="M8 24 v22 l24 12 v-22 Z" fill="#E9A13B" />
            <path d="M56 24 v22 l-24 12 v-22 Z" fill="#D68A22" />
            <path d="M20 18 L44 30 v9 l-6 -3 v-9 L14 21 Z" fill="#FF5C1F" />
            <path d="M38 52 l12 -6M38 46 l8 -4" stroke="#B5731A" strokeWidth="2" strokeLinecap="round" />
          </symbol>
          {/* 달 + 별 */}
          <symbol id="t10-sym-moon" viewBox="0 0 64 64">
            <path d="M42 8 C30 12 22 23 22 35 C22 47 30 56 42 58 C28 60 12 50 12 33 C12 18 26 6 42 8 Z" fill="#FFD98E" />
            <circle cx="50" cy="16" r="3" fill="#FFD98E" />
            <path d="M54 34 l1.6 4 4 1.6 -4 1.6 -1.6 4 -1.6 -4 -4 -1.6 4 -1.6 Z" fill="#FFD98E" />
          </symbol>
          {/* 별 */}
          <symbol id="t10-sym-star" viewBox="0 0 24 24">
            <path d="M12 2 l2.4 6.6 6.6 2.4 -6.6 2.4 L12 20 l-2.4 -6.6 L3 11 l6.6 -2.4 Z" fill="#FFD98E" />
          </symbol>
          {/* 트럭 */}
          <symbol id="t10-sym-truck" viewBox="0 0 64 64">
            <rect x="4" y="18" width="34" height="24" rx="4" fill="#22A559" />
            <path d="M38 26 h12 l8 9 v7 h-20 Z" fill="#3DBE6B" />
            <path d="M42 29 h6 l5 6 h-11 Z" fill="#CDEFF8" />
            <circle cx="17" cy="46" r="6" fill="#16203B" />
            <circle cx="17" cy="46" r="2.6" fill="#FFF9F1" />
            <circle cx="47" cy="46" r="6" fill="#16203B" />
            <circle cx="47" cy="46" r="2.6" fill="#FFF9F1" />
            <path d="M10 25 h14M10 31 h9" stroke="#DFF5E7" strokeWidth="3" strokeLinecap="round" />
          </symbol>
          {/* 눈꽃 (콜드체인) */}
          <symbol id="t10-sym-snow" viewBox="0 0 64 64">
            <path d="M32 6 v52M9 19 l46 26M55 19 L9 45" stroke="#4D9DD8" strokeWidth="4.6" strokeLinecap="round" />
            <path d="M32 6 l-6 7M32 6 l6 7M32 58 l-6 -7M32 58 l6 -7M9 19 l9 1M9 19 l0 9M55 45 l-9 -1M55 45 l0 -9M55 19 l-9 1M55 19 l0 9M9 45 l9 -1M9 45 l0 -9" stroke="#4D9DD8" strokeWidth="3.4" strokeLinecap="round" />
            <circle cx="32" cy="32" r="6.5" fill="#CDEFF8" />
          </symbol>
          {/* 문 앞 도착 (일출 + 문) */}
          <symbol id="t10-sym-door" viewBox="0 0 64 64">
            <circle cx="44" cy="20" r="9" fill="#FF5C1F" />
            <path d="M30 20 h-6M58 20 h6M37 9 l-4 4M51 9 l4 4M44 2 v6" stroke="#FF5C1F" strokeWidth="3" strokeLinecap="round" />
            <rect x="8" y="16" width="24" height="44" rx="4" fill="#B5731A" />
            <rect x="12" y="20" width="16" height="36" rx="2.6" fill="#E9A13B" />
            <circle cx="25" cy="39" r="2.2" fill="#5A3A0E" />
            <rect x="30" y="52" width="26" height="10" rx="2.6" fill="#F4B75C" />
            <path d="M34 52 l9 -6 9 6" fill="#FF5C1F" />
          </symbol>
          {/* 시계 (마감) */}
          <symbol id="t10-sym-clock" viewBox="0 0 64 64">
            <circle cx="32" cy="32" r="24" fill="#FFD98E" />
            <circle cx="32" cy="32" r="18" fill="#FFF6E3" />
            <path d="M32 20 v12 l9 6" stroke="#C2410C" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="32" cy="32" r="2.8" fill="#C2410C" />
          </symbol>
          {/* 농장/산지 */}
          <symbol id="t10-sym-farm" viewBox="0 0 64 64">
            <path d="M6 46 C14 40 24 40 32 44 C40 48 50 48 58 44 v12 H6 Z" fill="#3DBE6B" />
            <path d="M6 50 C16 46 26 46 34 49 C42 52 52 52 58 50 v6 H6 Z" fill="#22A559" />
            <circle cx="48" cy="16" r="8" fill="#FF5C1F" />
            <path d="M18 44 v-12 M18 32 c-6 0 -8 -6 -6 -10 c5 0 8 4 6 10 M18 32 c6 0 8 -6 6 -10 c-5 0 -8 4 -6 10" fill="none" stroke="#15803D" strokeWidth="3" strokeLinecap="round" />
          </symbol>
          {/* 잎사귀 */}
          <symbol id="t10-sym-leaf" viewBox="0 0 64 64">
            <path d="M52 10 C30 10 12 24 12 46 c0 3 1 6 2 8 C16 32 30 20 48 16 C34 24 24 36 20 52 c2 1 5 2 8 2 C50 54 56 30 52 10 Z" fill="#22A559" />
          </symbol>
          {/* 애플 로고 */}
          <symbol id="t10-sym-apple" viewBox="0 0 24 24">
            <path fill="currentColor" d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09l.01-.01zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z" />
          </symbol>
          {/* 구글 플레이 */}
          <symbol id="t10-sym-play" viewBox="0 0 24 24">
            <path fill="#34D399" d="M3 20.5v-17c0-.59.34-1.11.84-1.35L13.69 12l-9.85 9.85c-.5-.24-.84-.76-.84-1.35z" />
            <path fill="#F59E0B" d="M16.81 15.12 6.05 21.34l8.49-8.49 2.27 2.27z" />
            <path fill="#F0480F" d="M20.16 10.81c.34.27.59.68.59 1.19s-.22.89-.57 1.18l-2.29 1.32-2.5-2.5 2.5-2.5 2.27 1.31z" />
            <path fill="#4D9DD8" d="M6.05 2.66l10.76 6.22-2.27 2.27-8.49-8.49z" />
          </symbol>
          {/* 아래 화살표 */}
          <symbol id="t10-sym-chevron" viewBox="0 0 24 24">
            <path d="M4 8 l8 8 8-8" fill="none" stroke="#C2410C" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          </symbol>
        </defs>
      </svg>

      {/* ============ 내비게이션 ============ */}
      <header className={`nav${navScrolled ? ' scrolled' : ''}`}>
        <div className="container nav-inner">
          <a href="#t10-hero" className="brand" aria-label="새벽뜰 홈으로" onClick={(e) => goTo(e, '#t10-hero')}>
            <svg className="brand-mark" aria-hidden="true"><use href="#t10-sym-logo" /></svg>
            새벽<em>뜰</em>
          </a>
          <nav className="nav-links" aria-label="주요 메뉴">
            {NAV_LINKS.map((link) => (
              <a key={link.href} href={link.href} onClick={(e) => goTo(e, link.href)}>
                {link.label}
              </a>
            ))}
          </nav>
          <a href="#t10-pricing" className="nav-cta" onClick={(e) => goTo(e, '#t10-pricing')}>
            첫 주문 15,000원 할인
          </a>
          <button
            type="button"
            className="hamburger"
            aria-label={menuOpen ? '메뉴 닫기' : '메뉴 열기'}
            aria-expanded={menuOpen}
            aria-controls="t10-mobile-menu"
            onClick={() => setMenuOpen((v) => !v)}
          >
            <span /><span /><span />
          </button>
        </div>
      </header>

      {/* 모바일 메뉴 */}
      <nav className={`mobile-menu${menuOpen ? ' open' : ''}`} id="t10-mobile-menu" aria-label="모바일 메뉴">
        {NAV_LINKS.map((link) => (
          <a key={link.href} href={link.href} onClick={(e) => goTo(e, link.href)}>
            {link.label}
          </a>
        ))}
        <a href="#t10-pricing" className="mobile-cta" onClick={(e) => goTo(e, '#t10-pricing')}>
          첫 주문 15,000원 할인 받기
        </a>
      </nav>

      <main>
        {/* ============ 히어로 ============ */}
        <section className="hero" id="t10-hero">
          <div className="container">
            <div className="hero-inner">
              <div className="hero-copy">
                <span className="hero-badge rise rise-1">
                  <span className="dot" aria-hidden="true">
                    <svg width="16" height="16" viewBox="0 0 24 24"><use href="#t10-sym-star" /></svg>
                  </span>
                  누적 배송 1,280만 박스 돌파
                </span>
                <h1 className="rise rise-2">
                  밤 11시에 주문하면,<br />
                  <span className="underline">아침 7시</span> 문 앞에<br />
                  <span className="sun-word">신선함</span>이 도착해요
                </h1>
                <p className="hero-desc rise rise-3">
                  전국 340곳 산지에서 그날 수확한 채소와 과일, 갓 짠 우유와 새벽 경매 수산물까지.
                  새벽뜰이 잠든 사이 콜드체인으로 달려 아침 식탁을 가장 신선하게 차려드립니다.
                </p>
                <div className="hero-actions rise rise-4">
                  <a href="#t10-pricing" className="btn btn-primary" onClick={(e) => goTo(e, '#t10-pricing')}>
                    지금 장보기 시작하기
                    <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </a>
                  <a href="#t10-timeline" className="btn btn-ghost" onClick={(e) => goTo(e, '#t10-timeline')}>
                    배송 여정 구경하기
                  </a>
                </div>
                <div className="hero-note rise rise-5">
                  <span className="hero-avatars" aria-hidden="true">
                    <span className="av1">김</span><span className="av2">이</span><span className="av3">박</span><span className="av4">정</span>
                  </span>
                  이번 주 신규 가입 12,842명 · 평균 별점 4.9점
                </div>
              </div>

              {/* 히어로 일러스트: 새벽 하늘 아래 열린 배송 박스와 신선식품 */}
              <div className="hero-art rise rise-3" aria-hidden="true">
                <svg viewBox="0 0 520 460" role="img" aria-label="새벽 달빛 아래 신선식품이 담긴 배송 박스 일러스트">
                  <ellipse cx="262" cy="250" rx="240" ry="196" fill="#DFF5E7" />
                  <ellipse cx="262" cy="404" rx="200" ry="30" fill="#F3E4D3" />
                  <g className="float-c">
                    <svg x="392" y="28" width="84" height="84" viewBox="0 0 64 64"><use href="#t10-sym-moon" /></svg>
                  </g>
                  <g className="tw"><svg x="66" y="44" width="22" height="22" viewBox="0 0 24 24"><use href="#t10-sym-star" /></svg></g>
                  <g className="tw2"><svg x="130" y="86" width="14" height="14" viewBox="0 0 24 24"><use href="#t10-sym-star" /></svg></g>
                  <g className="tw"><svg x="330" y="66" width="15" height="15" viewBox="0 0 24 24"><use href="#t10-sym-star" /></svg></g>
                  <g>
                    <path d="M116 268 L262 208 L408 268 L262 328 Z" fill="#F4B75C" />
                    <path d="M116 268 v96 l146 62 v-98 Z" fill="#E9A13B" />
                    <path d="M408 268 v96 l-146 62 v-98 Z" fill="#D68A22" />
                    <path d="M116 268 L60 240 L200 182 L262 208 Z" fill="#F8CE86" />
                    <path d="M408 268 L464 240 L324 182 L262 208 Z" fill="#EFB35A" />
                    <path d="M188 238 L334 298 v40 l-24 -10 v-38 L164 248 Z" fill="#FF5C1F" />
                    <text x="196" y="372" fontFamily="Pretendard Variable, sans-serif" fontSize="26" fontWeight="900" fill="#8A5510" transform="rotate(22 196 372)">새벽뜰</text>
                  </g>
                  <g className="float-a">
                    <svg x="120" y="118" width="104" height="104" viewBox="0 0 64 64"><use href="#t10-sym-carrot" /></svg>
                  </g>
                  <g className="float-b">
                    <svg x="222" y="86" width="112" height="112" viewBox="0 0 64 64"><use href="#t10-sym-broccoli" /></svg>
                  </g>
                  <g className="float-c">
                    <svg x="322" y="128" width="96" height="96" viewBox="0 0 64 64"><use href="#t10-sym-milk" /></svg>
                  </g>
                  <g className="float-a">
                    <svg x="52" y="216" width="86" height="86" viewBox="0 0 64 64"><use href="#t10-sym-berry" /></svg>
                  </g>
                  <g className="float-b">
                    <svg x="392" y="212" width="88" height="88" viewBox="0 0 64 64"><use href="#t10-sym-fish" /></svg>
                  </g>
                </svg>
              </div>
            </div>

            {/* 신뢰 스트립 */}
            <div className="hero-ticker reveal">
              <div className="ticker-item">
                <svg viewBox="0 0 64 64" aria-hidden="true"><use href="#t10-sym-clock" /></svg>
                <span><strong>밤 11시</strong>까지 주문 마감</span>
              </div>
              <div className="ticker-item">
                <svg viewBox="0 0 64 64" aria-hidden="true"><use href="#t10-sym-truck" /></svg>
                <span><strong>아침 7시 전</strong> 문 앞 도착</span>
              </div>
              <div className="ticker-item">
                <svg viewBox="0 0 64 64" aria-hidden="true"><use href="#t10-sym-snow" /></svg>
                <span>산지부터 <strong>풀콜드체인</strong></span>
              </div>
              <div className="ticker-item">
                <svg viewBox="0 0 64 64" aria-hidden="true"><use href="#t10-sym-leaf" /></svg>
                <span><strong>100% 신선 보장</strong> 무조건 환불</span>
              </div>
            </div>
          </div>
        </section>

        {/* ============ 카테고리 ============ */}
        <section className="section" id="t10-category">
          <div className="container">
            <div className="section-head reveal">
              <span className="eyebrow">오늘의 신선</span>
              <h2 className="section-title">
                오늘 새벽에 담아 온,<br /><span className="accent-green">가장 맛있는 순간</span>의 식재료
              </h2>
              <p className="section-desc">
                매일 자정 산지에서 출발하는 대표 카테고리를 만나보세요. 수확 후 24시간 안에 문 앞까지 갑니다.
              </p>
            </div>
            <div className="cat-grid">
              <article className="cat-card reveal" style={{ '--d': '0ms' }}>
                <div className="cat-art cat-art--green">
                  <svg viewBox="0 0 64 64" aria-hidden="true"><use href="#t10-sym-broccoli" /></svg>
                </div>
                <h3>아침 수확 채소</h3>
                <p>해뜨기 전 밭에서 딴 쌈채소와 뿌리채소. 흙내음까지 싱싱하게.</p>
                <div className="cat-price">
                  <span className="now">2,980원~</span>
                  <span className="was">4,200원</span>
                </div>
                <span className="cat-tag">GAP 인증 산지</span>
              </article>
              <article className="cat-card reveal" style={{ '--d': '90ms' }}>
                <div className="cat-art cat-art--orange">
                  <svg viewBox="0 0 64 64" aria-hidden="true"><use href="#t10-sym-berry" /></svg>
                </div>
                <h3>제철 과일</h3>
                <p>당도 선별기를 통과한 과일만. 논산 설향 딸기부터 성주 참외까지.</p>
                <div className="cat-price">
                  <span className="now">7,900원~</span>
                  <span className="was">9,900원</span>
                </div>
                <span className="cat-tag">당도 12Brix 보장</span>
              </article>
              <article className="cat-card reveal" style={{ '--d': '180ms' }}>
                <div className="cat-art cat-art--cream">
                  <svg viewBox="0 0 64 64" aria-hidden="true"><use href="#t10-sym-milk" /></svg>
                </div>
                <h3>유제품 · 달걀</h3>
                <p>새벽에 짠 A등급 원유와 무항생제 동물복지 유정란을 그대로.</p>
                <div className="cat-price">
                  <span className="now">3,480원~</span>
                  <span className="was">4,500원</span>
                </div>
                <span className="cat-tag">동물복지 인증</span>
              </article>
              <article className="cat-card reveal" style={{ '--d': '270ms' }}>
                <div className="cat-art cat-art--blue">
                  <svg viewBox="0 0 64 64" aria-hidden="true"><use href="#t10-sym-fish" /></svg>
                </div>
                <h3>수산 · 정육</h3>
                <p>새벽 경매 직송 생물 수산과 당일 발골 한우·한돈을 급속 냉장으로.</p>
                <div className="cat-price">
                  <span className="now">9,800원~</span>
                  <span className="was">12,800원</span>
                </div>
                <span className="cat-tag">당일 경매 직송</span>
              </article>
            </div>
          </div>
        </section>

        {/* ============ 특징 & 스토리 ============ */}
        <section className="section" id="t10-features" style={{ background: 'var(--white)' }}>
          <div className="container">
            <div className="section-head reveal">
              <span className="eyebrow eyebrow--orange">새벽뜰이 다른 이유</span>
              <h2 className="section-title">
                유통 단계를 줄인 만큼,<br /><span className="accent-orange">신선함</span>은 늘어납니다
              </h2>
              <p className="section-desc">
                도매시장을 거치지 않는 산지 직계약 구조라서 하루 더 신선하고, 평균 18% 더 저렴합니다.
              </p>
            </div>
            <div className="feature-grid">
              <article className="feature-card reveal" style={{ '--d': '0ms' }}>
                <div className="feature-icon fi-green">
                  <svg viewBox="0 0 64 64" aria-hidden="true"><use href="#t10-sym-farm" /></svg>
                </div>
                <h3>340곳 산지 직계약</h3>
                <p>
                  해남 배추밭부터 제주 감귤 과수원까지, MD가 직접 밟아보고 계약한 산지에서만 가져옵니다.
                  중간 유통 없이 농부의 새벽이 바로 식탁이 됩니다.
                </p>
                <span className="foot">평균 유통 단계 5단계 → 1단계</span>
              </article>
              <article className="feature-card reveal" style={{ '--d': '110ms' }}>
                <div className="feature-icon fi-orange">
                  <svg viewBox="0 0 64 64" aria-hidden="true"><use href="#t10-sym-snow" /></svg>
                </div>
                <h3>끊김 없는 콜드체인</h3>
                <p>
                  산지 예냉부터 문 앞까지 냉장 0~4℃, 냉동 -18℃ 이하를 한 번도 놓치지 않습니다.
                  전 차량에 온도 센서를 달아 1분 단위로 기록해요.
                </p>
                <span className="foot">온도 이탈 시 전액 자동 보상</span>
              </article>
              <article className="feature-card reveal" style={{ '--d': '220ms' }}>
                <div className="feature-icon fi-night">
                  <svg viewBox="0 0 64 64" aria-hidden="true"><use href="#t10-sym-moon" /></svg>
                </div>
                <h3>모두가 잠든 새벽 배송</h3>
                <p>
                  도로가 비어 있는 새벽에 달리니 더 빠르고 더 정확합니다.
                  초인종 없이 문 앞 사진 한 장으로 조용히 도착을 알려드려요.
                </p>
                <span className="foot">평균 도착 시각 오전 5시 42분</span>
              </article>
            </div>

            {/* 스토리 */}
            <div className="story">
              <div className="story-art reveal" aria-hidden="true">
                <svg viewBox="0 0 440 340" role="img" aria-label="산지에서 트럭이 출발하는 새벽 풍경 일러스트">
                  <ellipse cx="220" cy="300" rx="200" ry="26" fill="#E7F5EC" />
                  <path d="M0 240 C60 210 120 214 180 236 C250 262 330 258 440 226 v82 H0 Z" fill="#3DBE6B" />
                  <path d="M0 268 C80 246 160 250 230 266 C300 282 380 280 440 264 v44 H0 Z" fill="#22A559" />
                  <circle cx="356" cy="70" r="34" fill="#FF5C1F" />
                  <circle cx="356" cy="70" r="46" fill="#FF5C1F" opacity="0.18" />
                  <g className="tw"><svg x="66" y="34" width="18" height="18" viewBox="0 0 24 24"><use href="#t10-sym-star" /></svg></g>
                  <g className="tw2"><svg x="150" y="70" width="12" height="12" viewBox="0 0 24 24"><use href="#t10-sym-star" /></svg></g>
                  <g className="float-a">
                    <svg x="70" y="150" width="200" height="140" viewBox="0 0 64 64" preserveAspectRatio="xMidYMid meet"><use href="#t10-sym-truck" /></svg>
                  </g>
                  <svg x="288" y="180" width="90" height="90" viewBox="0 0 64 64"><use href="#t10-sym-box" /></svg>
                  <path d="M40 132 v-30 M40 102 c-9 0 -12 -9 -9 -15 c8 0 12 6 9 15 M40 102 c9 0 12 -9 9 -15 c-8 0 -12 6 -9 15" fill="none" stroke="#15803D" strokeWidth="4" strokeLinecap="round" />
                </svg>
              </div>
              <div className="reveal" style={{ '--d': '120ms' }}>
                <span className="eyebrow">산지 직송 스토리</span>
                <h3>새벽 1시 반, 해남의 트럭이<br />당신의 아침을 싣고 출발합니다</h3>
                <p>
                  새벽뜰은 2021년, &ldquo;왜 도시의 식탁엔 어제의 채소만 오를까&rdquo;라는 질문에서 시작했습니다.
                  지금은 매일 밤 전국 12개 프레시허브에서 4시간 안에 분류를 끝내고,
                  수도권 기준 평균 6시간 만에 산지의 아침을 문 앞에 옮겨 놓습니다.
                </p>
                <ul className="story-list">
                  <li>
                    <span className="check" aria-hidden="true">1</span>
                    <div>
                      <strong>수확 후 30분 내 예냉</strong>
                      <span>밭의 열기를 바로 식혀 세포 손상을 막습니다. 신선함의 절반은 여기서 결정돼요.</span>
                    </div>
                  </li>
                  <li>
                    <span className="check" aria-hidden="true">2</span>
                    <div>
                      <strong>프레시허브 4시간 분류</strong>
                      <span>입고 즉시 품질 검수 3단계. 기준 미달 상품은 그 자리에서 걸러냅니다.</span>
                    </div>
                  </li>
                  <li>
                    <span className="check" aria-hidden="true">3</span>
                    <div>
                      <strong>재사용 보냉 박스 &lsquo;뜰박스&rsquo;</strong>
                      <span>스티로폼 없이 아이스팩까지 회수하는 순환 포장. 지금까지 나무 8만 그루를 지켰어요.</span>
                    </div>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* ============ 배송 타임라인 ============ */}
        <section className="section timeline-section" id="t10-timeline">
          <div className="sky-deco" aria-hidden="true">
            <div className="moon-wrap float-c">
              <svg viewBox="0 0 64 64"><use href="#t10-sym-moon" /></svg>
            </div>
            <svg className="star s1 tw" viewBox="0 0 24 24"><use href="#t10-sym-star" /></svg>
            <svg className="star s2 tw2" viewBox="0 0 24 24"><use href="#t10-sym-star" /></svg>
            <svg className="star s3 tw" viewBox="0 0 24 24"><use href="#t10-sym-star" /></svg>
            <svg className="star s4 tw2" viewBox="0 0 24 24"><use href="#t10-sym-star" /></svg>
            <svg className="star s5 tw" viewBox="0 0 24 24"><use href="#t10-sym-star" /></svg>
          </div>
          <div className="container">
            <div className="section-head reveal">
              <span className="eyebrow">당신이 잠든 사이</span>
              <h2 className="section-title">밤 11시 주문이 아침 7시<br />문 앞에 닿기까지의 여정</h2>
              <p className="section-desc">
                새벽뜰의 하룻밤은 이렇게 흘러갑니다. 모든 단계의 온도와 위치는 앱에서 실시간으로 확인할 수 있어요.
              </p>
            </div>
            <ol className="timeline">
              <li className="tl-step reveal" style={{ '--d': '0ms' }}>
                <div className="tl-icon">
                  <svg viewBox="0 0 64 64" aria-hidden="true"><use href="#t10-sym-clock" /></svg>
                </div>
                <span className="tl-time">23:00</span>
                <h3>주문 마감</h3>
                <p>밤 11시까지 담은 장바구니가 곧바로 산지와 프레시허브에 전달됩니다.</p>
              </li>
              <li className="tl-step reveal" style={{ '--d': '160ms' }}>
                <div className="tl-icon">
                  <svg viewBox="0 0 64 64" aria-hidden="true"><use href="#t10-sym-farm" /></svg>
                </div>
                <span className="tl-time">01:30</span>
                <h3>새벽 산지 출발</h3>
                <p>그날 수확분이 예냉을 마치고 전국 12개 프레시허브로 출발합니다.</p>
              </li>
              <li className="tl-step reveal" style={{ '--d': '320ms' }}>
                <div className="tl-icon">
                  <svg viewBox="0 0 64 64" aria-hidden="true"><use href="#t10-sym-snow" /></svg>
                </div>
                <span className="tl-time">03:00 – 06:00</span>
                <h3>콜드체인 배송</h3>
                <p>냉장 0~4℃를 유지한 채 텅 빈 새벽 도로를 달립니다. 온도는 1분 단위 기록.</p>
              </li>
              <li className="tl-step reveal" style={{ '--d': '480ms' }}>
                <div className="tl-icon">
                  <svg viewBox="0 0 64 64" aria-hidden="true"><use href="#t10-sym-door" /></svg>
                </div>
                <span className="tl-time">~ 07:00</span>
                <h3>문 앞 도착</h3>
                <p>아침 7시 전, 초인종 없이 조용히. 도착 사진과 함께 알림을 보내드려요.</p>
              </li>
            </ol>
            <div className="timeline-foot reveal" style={{ '--d': '560ms' }}>
              <span className="pill">
                <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><use href="#t10-sym-star" /></svg>
                지난 30일 정시 도착률 99.7% — 늦으면 배송비를 돌려드립니다
              </span>
            </div>
          </div>
        </section>

        {/* ============ 수치 & 후기 ============ */}
        <section className="section" id="t10-reviews">
          <div className="container">
            <div className="section-head reveal">
              <span className="eyebrow eyebrow--orange">숫자로 보는 새벽뜰</span>
              <h2 className="section-title">1,280만 번의 아침이<br />새벽뜰과 함께 시작됐어요</h2>
            </div>
            <div className="stats-band">
              <div className="stat-card reveal" style={{ '--d': '0ms' }}>
                <div className="stat-num"><span className="countup" data-target="1280" data-suffix="만">0만</span></div>
                <div className="stat-label">누적 배송 박스</div>
              </div>
              <div className="stat-card reveal" style={{ '--d': '90ms' }}>
                <div className="stat-num green"><span className="countup" data-target="340" data-suffix="곳">0곳</span></div>
                <div className="stat-label">직계약 산지 파트너</div>
              </div>
              <div className="stat-card reveal" style={{ '--d': '180ms' }}>
                <div className="stat-num"><span className="countup" data-target="92" data-suffix="%">0%</span></div>
                <div className="stat-label">한 달 내 재구매율</div>
              </div>
              <div className="stat-card reveal" style={{ '--d': '270ms' }}>
                <div className="stat-num green"><span className="countup" data-target="99.7" data-suffix="%" data-decimal="1">0%</span></div>
                <div className="stat-label">정시 도착률 (최근 30일)</div>
              </div>
            </div>
            <div className="review-grid">
              <article className="review-card reveal" style={{ '--d': '0ms' }}>
                <div className="stars" aria-label="별점 5점 만점에 5점">★★★★★</div>
                <blockquote>
                  &ldquo;아이 이유식 때문에 채소 신선도에 예민한데, <strong>새벽뜰 애호박은 꼭지가 마르질 않아요.</strong>
                  새벽에 문 앞 사진 알림 받고 아침에 바로 손질하는 게 일상이 됐습니다. 마트 장보기를 완전히 끊었어요.&rdquo;
                </blockquote>
                <div className="reviewer">
                  <span className="face rf1" aria-hidden="true">지</span>
                  <div>
                    <b>김지윤 님</b>
                    <small>서울 마포구 · 클럽 멤버 14개월째</small>
                  </div>
                </div>
              </article>
              <article className="review-card reveal" style={{ '--d': '110ms' }}>
                <div className="stars" aria-label="별점 5점 만점에 5점">★★★★★</div>
                <blockquote>
                  &ldquo;생물 고등어를 새벽배송으로 받는 게 반신반의였는데, <strong>박스를 열자마자 비린내 대신 바다 냄새</strong>가 났어요.
                  온도 기록을 앱에서 그래프로 보여주는 것도 신뢰가 갑니다. 부모님 댁에도 선물 배송 중이에요.&rdquo;
                </blockquote>
                <div className="reviewer">
                  <span className="face rf2" aria-hidden="true">성</span>
                  <div>
                    <b>박성호 님</b>
                    <small>인천 송도 · 주 3회 주문</small>
                  </div>
                </div>
              </article>
              <article className="review-card reveal" style={{ '--d': '220ms' }}>
                <div className="stars" aria-label="별점 5점 만점에 4.5점">★★★★★</div>
                <blockquote>
                  &ldquo;야근이 잦아 밤 10시 넘어 장을 보는데, <strong>11시 마감이라 퇴근길 지하철에서 주문하면 끝.</strong>
                  뜰박스 회수해 가는 것도 마음이 편해요. 분리수거 스트레스가 사라진 게 제일 큰 변화입니다.&rdquo;
                </blockquote>
                <div className="reviewer">
                  <span className="face rf3" aria-hidden="true">아</span>
                  <div>
                    <b>이아름 님</b>
                    <small>경기 판교 · 1인 가구</small>
                  </div>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* ============ 멤버십 & 앱 ============ */}
        <section className="section pricing-section" id="t10-pricing">
          <div className="container">
            <div className="section-head reveal">
              <span className="eyebrow">멤버십 요금</span>
              <h2 className="section-title">
                부담 없이 시작하고,<br />습관이 되면 <span className="accent-green">클럽</span>으로
              </h2>
              <p className="section-desc">
                모든 플랜은 언제든 해지할 수 있어요. 클럽 멤버십은 첫 달 100원 체험으로 시작합니다.
              </p>
            </div>

            <div className="benefit-banner reveal">
              <span className="coupon">WELCOME15</span>
              <p>지금 가입하면 첫 주문 즉시 최대 15,000원 할인 + 무료배송 쿠폰 4장</p>
            </div>

            <div className="plan-grid">
              <article className="plan-card reveal" style={{ '--d': '0ms' }}>
                <div className="plan-name">가볍게 시작</div>
                <div className="plan-price"><strong>0원</strong><span>/ 월</span></div>
                <p className="plan-desc">멤버십 없이도 새벽뜰의 신선함을 그대로 누릴 수 있어요.</p>
                <ul className="plan-list">
                  <li>밤 11시 마감 · 아침 7시 전 도착</li>
                  <li>4만 원 이상 주문 시 무료배송</li>
                  <li>100% 신선 보장 환불</li>
                  <li className="off">전 상품 무료배송</li>
                  <li className="off">클럽 전용 5% 적립</li>
                </ul>
                <a href="#t10-app" className="plan-btn plan-btn-line" onClick={(e) => goTo(e, '#t10-app')}>
                  무료로 시작하기
                </a>
              </article>

              <article className="plan-card featured reveal" style={{ '--d': '120ms' }}>
                <span className="plan-flag">가장 많이 선택 · 첫 달 100원</span>
                <div className="plan-name">새벽뜰 클럽</div>
                <div className="plan-price"><strong>4,900원</strong><span>/ 월</span></div>
                <p className="plan-desc">
                  주 1회만 주문해도 배송비로 본전을 뽑는 구독. 클럽 멤버의 월평균 절약액은 23,000원이에요.
                </p>
                <ul className="plan-list">
                  <li>금액 상관없이 전 상품 무료배송</li>
                  <li>구매액의 5% 뜰포인트 적립</li>
                  <li>매주 클럽 전용 반값 특가 6종</li>
                  <li>제철 과일 먼저 받는 얼리픽</li>
                  <li>가족 계정 1명 초대</li>
                </ul>
                <a href="#t10-app" className="plan-btn plan-btn-solid" onClick={(e) => goTo(e, '#t10-app')}>
                  첫 달 100원으로 체험하기
                </a>
              </article>

              <article className="plan-card reveal" style={{ '--d': '240ms' }}>
                <div className="plan-name">클럽 패밀리</div>
                <div className="plan-price"><strong>7,900원</strong><span>/ 월</span></div>
                <p className="plan-desc">4인 가족 밥상을 책임지는 플랜. 계정을 나눠 써도 혜택은 각자 챙겨요.</p>
                <ul className="plan-list">
                  <li>클럽 혜택 전부 포함</li>
                  <li>가족 계정 4명까지 초대</li>
                  <li>적립률 7%로 상향</li>
                  <li>월 1회 제철 꾸러미 30% 쿠폰</li>
                  <li>전화 한 통 정기배송 컨시어지</li>
                </ul>
                <a href="#t10-app" className="plan-btn plan-btn-line" onClick={(e) => goTo(e, '#t10-app')}>
                  가족과 함께 시작하기
                </a>
              </article>
            </div>

            {/* 앱 다운로드 */}
            <div className="app-cta reveal" id="t10-app">
              <div>
                <h2>내일 아침이 달라지는 앱,<br />지금 설치해 보세요</h2>
                <p className="sub">
                  실시간 배송 지도와 온도 그래프, 냉장고 재고 메모까지.
                  새벽뜰 앱에서 오늘 밤 11시 전에 주문하면 내일 아침 7시 전에 만날 수 있어요.
                </p>
                <div className="store-btns">
                  <a href="#t10-app" className="store-btn" aria-label="App Store에서 새벽뜰 다운로드" onClick={noop}>
                    <svg viewBox="0 0 24 24" aria-hidden="true"><use href="#t10-sym-apple" /></svg>
                    <span>
                      <small>Download on the</small>
                      <b>App Store</b>
                    </span>
                  </a>
                  <a href="#t10-app" className="store-btn" aria-label="Google Play에서 새벽뜰 다운로드" onClick={noop}>
                    <svg viewBox="0 0 24 24" aria-hidden="true"><use href="#t10-sym-play" /></svg>
                    <span>
                      <small>GET IT ON</small>
                      <b>Google Play</b>
                    </span>
                  </a>
                </div>
                <p className="app-qr-note">앱 다운로드 후 코드 WELCOME15 입력 시 첫 주문 할인이 자동 적용됩니다.</p>
              </div>
              <div className="phone-wrap" aria-hidden="true">
                <div className="phone">
                  <div className="phone-screen">
                    <div className="phone-notch" />
                    <div className="app-head">
                      <div className="hello">좋은 새벽이에요, 지윤 님 🌙</div>
                      <div className="title">내일 아침 도착 예정</div>
                      <div className="app-status">
                        <span className="ic">
                          <svg viewBox="0 0 64 64"><use href="#t10-sym-truck" /></svg>
                        </span>
                        <span>
                          <b>콜드체인 배송 중 · 2.1℃</b>
                          <small>프레시허브 성남 출발 · 04:12</small>
                        </span>
                      </div>
                    </div>
                    <div className="app-body">
                      <div className="app-progress">
                        <div className="row"><span>배송 여정</span><b>78% 완료</b></div>
                        <div className="bar"><i /></div>
                      </div>
                      <div className="app-item">
                        <span className="thumb th-g">
                          <svg viewBox="0 0 64 64"><use href="#t10-sym-broccoli" /></svg>
                        </span>
                        <span>
                          <b>아침 수확 브로콜리 1송이</b>
                          <small>강원 평창 · 오늘 05:30 수확</small>
                        </span>
                        <span className="price">2,980원</span>
                      </div>
                      <div className="app-item">
                        <span className="thumb th-o">
                          <svg viewBox="0 0 64 64"><use href="#t10-sym-berry" /></svg>
                        </span>
                        <span>
                          <b>논산 설향 딸기 500g</b>
                          <small>당도 13.2Brix 선별</small>
                        </span>
                        <span className="price">7,900원</span>
                      </div>
                      <div className="app-btn">밤 11시 전 주문 담기</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ============ FAQ ============ */}
        <section className="section" id="t10-faq" style={{ background: 'var(--white)' }}>
          <div className="container">
            <div className="section-head reveal">
              <span className="eyebrow eyebrow--orange">배송 · 교환 안내</span>
              <h2 className="section-title">자주 묻는 질문</h2>
              <p className="section-desc">
                더 궁금한 점은 앱 내 채팅 상담(오전 7시~자정)으로 물어보세요. 평균 2분 안에 답해드려요.
              </p>
            </div>
            <div className="faq-list">
              {FAQS.map((item, i) => (
                <div key={item.q} className={`faq-item reveal${openFaq === i ? ' open' : ''}`} style={{ '--d': `${i * 70}ms` }}>
                  <button
                    type="button"
                    className="faq-q"
                    aria-expanded={openFaq === i}
                    aria-controls={`t10-faq-panel-${i}`}
                    onClick={() => setOpenFaq((cur) => (cur === i ? -1 : i))}
                  >
                    <span><span className="q-mark">Q.</span>{item.q}</span>
                    <span className="faq-chevron" aria-hidden="true">
                      <svg viewBox="0 0 24 24"><use href="#t10-sym-chevron" /></svg>
                    </span>
                  </button>
                  <div className="faq-a" id={`t10-faq-panel-${i}`} role="region" aria-hidden={openFaq !== i}>
                    <div className="faq-a-inner">
                      <div className="faq-a-body">{item.a}</div>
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
          <div className="footer-grid">
            <div>
              <a href="#t10-hero" className="brand" aria-label="새벽뜰 홈으로" onClick={(e) => goTo(e, '#t10-hero')}>
                <svg className="brand-mark" aria-hidden="true"><use href="#t10-sym-logo" /></svg>
                새벽<em>뜰</em>
              </a>
              <p className="footer-about">
                산지의 새벽을 도시의 아침으로. 새벽뜰은 매일 밤 전국 340곳 산지와 함께
                가장 신선한 하루의 시작을 배송합니다.
              </p>
            </div>
            <div className="footer-col">
              <h4>서비스</h4>
              <a href="#t10-category" onClick={(e) => goTo(e, '#t10-category')}>오늘의 신선</a>
              <a href="#t10-timeline" onClick={(e) => goTo(e, '#t10-timeline')}>배송 여정</a>
              <a href="#t10-pricing" onClick={(e) => goTo(e, '#t10-pricing')}>클럽 멤버십</a>
              <a href="#t10-app" onClick={(e) => goTo(e, '#t10-app')}>앱 다운로드</a>
            </div>
            <div className="footer-col">
              <h4>고객센터</h4>
              <a href="#t10-faq" onClick={(e) => goTo(e, '#t10-faq')}>자주 묻는 질문</a>
              <a href="#t10-faq" onClick={(e) => goTo(e, '#t10-faq')}>배송 · 교환 안내</a>
              <a href="#t10-faq" onClick={noop}>1:1 채팅 상담</a>
              <a href="#t10-faq" onClick={noop}>대량 주문 문의</a>
            </div>
            <div className="footer-col">
              <h4>회사</h4>
              <a href="#t10-hero" onClick={noop}>새벽뜰 이야기</a>
              <a href="#t10-hero" onClick={noop}>산지 파트너 모집</a>
              <a href="#t10-hero" onClick={noop}>채용</a>
              <a href="#t10-hero" onClick={noop}>보도자료</a>
            </div>
          </div>
          <div className="footer-meta">
            <p>
              (주)새벽뜰 · 대표 한이슬 · 서울특별시 성동구 뚝섬로 273, 프레시허브빌딩 5층<br />
              사업자등록번호 219-88-01432 · 통신판매업신고 2021-서울성동-1187 · 고객센터 1668-0700 (오전 7시~자정)
            </p>
            <p>
              © {new Date().getFullYear()} SAEBYEOKDEUL Inc. All rights reserved.<br />
              본 페이지는 데모용 랜딩페이지 템플릿입니다.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
