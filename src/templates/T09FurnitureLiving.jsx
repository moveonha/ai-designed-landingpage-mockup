// 온그루(ONGRU) — 가구/리빙 브랜드 프리미엄 랜딩페이지 템플릿
// 재팬디(Japandi) 무드 · 메인 컬러: 베이지 #F4EEE3 · 차콜 #2B2620 · 우드 브라운 #8A6F52 · 세이지 #77866C
import { useEffect, useRef, useState } from 'react';

export const meta = {
  id: '09',
  name: '온그루 — 가구·리빙',
  brand: '온그루(ONGRU)',
  category: '커머스·제품',
  color: 'linear-gradient(135deg, #F4EEE3 0%, #C9B393 55%, #8A6F52 100%)',
  concept: '나무의 시간을 담는 재팬디 원목 가구 공방 랜딩 — 웜 뉴트럴, SVG 쇼룸 갤러리, 짜맞춤 장인정신 스토리',
};

/* FAQ 데이터 — 배송/설치/보증 안내 */
const FAQ_ITEMS = [
  {
    q: '주문 후 받기까지 얼마나 걸리나요?',
    a: (
      <>
        모든 가구는 주문 확인 후 제작에 들어가며, 평균 6~8주가 걸립니다. 소파처럼 패브릭 선택이 있는
        제품은 최대 10주까지 소요될 수 있습니다. 제작 시작·짜맞춤·마감 단계마다 사진과 함께 진행
        상황을 문자로 보내드리니, 기다림이 지루하지 않으실 거예요.
      </>
    ),
  },
  {
    q: '배송과 설치는 어떻게 진행되나요?',
    a: (
      <>
        전국 어디든 온그루 전담 기사 2인이 직접 방문하는 화이트글러브 배송입니다. 배송비는 전 제품
        무료입니다.
        <ul>
          <li>희망 날짜·시간대 사전 조율 (주말 배송 가능)</li>
          <li>원하는 위치에 배치 후 수평 조절 및 벽 고정(선반류)</li>
          <li>포장재 전량 회수 · 오일 관리 키트 증정과 사용법 안내</li>
        </ul>
      </>
    ),
  },
  {
    q: '엘리베이터가 없는 집도 설치가 가능한가요?',
    a: (
      <>
        가능합니다. 3층까지는 계단 운반 추가 비용이 없으며, 4층 이상은 층당 2만 원의 계단 운반비가
        있습니다. 현관·복도 폭이 좁은 경우를 위해 주문 시 실측 가이드를 보내드리고, 짜맞춤 구조
        특성상 일부 제품은 현장에서 분리 반입 후 조립할 수 있어 사다리차가 필요한 경우가 거의
        없습니다.
      </>
    ),
  },
  {
    q: '교환·반품 규정이 궁금합니다.',
    a: (
      <>
        설치 완료 후 14일 이내라면 단순 변심이어도 반품하실 수 있습니다. 이 경우 왕복 배송비 6만
        원만 부담해 주세요. 배송 중 파손이나 제작 하자는 기한 없이 무상 교환해 드립니다. 다만
        나뭇결과 옹이, 미세한 색 편차는 원목 고유의 개성으로 하자에 해당하지 않는 점을 너그러이 양해
        부탁드립니다.
      </>
    ),
  },
  {
    q: '원목 가구, 관리가 어렵지 않을까요?',
    a: (
      <>
        생각보다 쉽습니다. 평소에는 마른 천으로 닦아주시고, 6개월에 한 번 동봉된 오일을 얇게
        발라주시면 충분합니다. 생활 기스는 오히려 오일을 머금으며 자연스럽게 옅어집니다. 깊은
        흠집이나 얼룩이 생기면 사진을 보내주세요. 셀프 보수 키트를 보내드리거나, 필요 시 공방에서
        무상 리페어를 진행합니다.
      </>
    ),
  },
  {
    q: '10년 보증은 정확히 무엇을 보장하나요?',
    a: (
      <>
        짜맞춤 결합부의 벌어짐·흔들림, 프레임의 갈라짐·뒤틀림 등 구조에 관한 모든 문제를 10년간
        무상으로 수리하거나 교체합니다. 패브릭·한지 셰이드 등 소모성 부위는 2년 보증이며, 이후에는
        실비로 교체해 드립니다. 보증 기간이 끝나도 온그루 가구라면 언제든 공방으로 돌아와 수리받을
        수 있습니다. 그것이 만든 사람의 도리라고 생각합니다.
      </>
    ),
  },
];

const Chevron = () => (
  <span className="chevron" aria-hidden="true">
    <svg width="12" height="8" viewBox="0 0 12 8" fill="none">
      <path d="M1 1.5l5 5 5-5" stroke="#55493C" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  </span>
);

export default function T09FurnitureLiving() {
  const rootRef = useRef(null);
  const faqPanelRefs = useRef([]);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [openFaq, setOpenFaq] = useState(null);

  /* 내비게이션 스크롤 상태 */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  /* ESC 키로 모바일 메뉴 닫기 + 데스크톱 폭 복귀 시 닫기 */
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    const mq = window.matchMedia('(min-width: 921px)');
    const onMq = (e) => {
      if (e.matches) setMenuOpen(false);
    };
    document.addEventListener('keydown', onKey);
    mq.addEventListener('change', onMq);
    return () => {
      document.removeEventListener('keydown', onKey);
      mq.removeEventListener('change', onMq);
    };
  }, []);

  /* IntersectionObserver 스크롤 등장 애니메이션 */
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;
    const els = root.querySelectorAll('.reveal');
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce || !('IntersectionObserver' in window)) {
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
      { threshold: 0.14, rootMargin: '0px 0px -6% 0px' }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  /* 통계 숫자 카운트업 (모션 축소 시 생략) */
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce || !('IntersectionObserver' in window)) return undefined;
    const rafIds = [];
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          io.unobserve(entry.target);
          const el = entry.target;
          const raw = el.textContent;
          const match = raw.match(/^([\d,.]+)(.*)$/);
          if (!match) return;
          const end = parseFloat(match[1].replace(/,/g, ''));
          const suffix = match[2] || '';
          const isDecimal = match[1].indexOf('.') !== -1;
          const hasComma = match[1].indexOf(',') !== -1;
          const DURATION = 1200;
          let start = null;
          const frame = (ts) => {
            if (start === null) start = ts;
            const p = Math.min((ts - start) / DURATION, 1);
            const eased = 1 - Math.pow(1 - p, 3);
            const val = end * eased;
            let text;
            if (isDecimal) text = val.toFixed(1);
            else if (hasComma) text = Math.round(val).toLocaleString('ko-KR');
            else text = String(Math.round(val));
            el.textContent = text + suffix;
            if (p < 1) rafIds.push(requestAnimationFrame(frame));
            else el.textContent = raw;
          };
          rafIds.push(requestAnimationFrame(frame));
        });
      },
      { threshold: 0.5 }
    );
    root.querySelectorAll('.stat b').forEach((el) => io.observe(el));
    return () => {
      io.disconnect();
      rafIds.forEach((id) => cancelAnimationFrame(id));
    };
  }, []);

  /* FAQ 아코디언 패널 높이 계산 (열림/리사이즈 시) */
  useEffect(() => {
    const applyHeights = () => {
      faqPanelRefs.current.forEach((panel, i) => {
        if (!panel) return;
        panel.style.maxHeight = openFaq === i ? panel.scrollHeight + 'px' : '0px';
      });
    };
    applyHeights();
    let timer;
    const onResize = () => {
      clearTimeout(timer);
      timer = setTimeout(applyHeights, 150);
    };
    window.addEventListener('resize', onResize);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('resize', onResize);
    };
  }, [openFaq]);

  /* 부드러운 앵커 스크롤 (고정 내비 높이 보정) — 루트 클릭 위임 */
  const handleRootClick = (e) => {
    const anchor = e.target.closest('a[href^="#"]');
    if (!anchor || !rootRef.current || !rootRef.current.contains(anchor)) return;
    const id = anchor.getAttribute('href');
    if (!id || id.length < 2) return;
    const target = rootRef.current.querySelector(id);
    if (!target) return;
    e.preventDefault();
    if (anchor.closest('.mobile-menu')) setMenuOpen(false);
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const top = target.getBoundingClientRect().top + window.scrollY - 76 + 8;
    window.scrollTo({ top: Math.max(top, 0), behavior: reduce ? 'auto' : 'smooth' });
    target.setAttribute('tabindex', '-1');
    target.focus({ preventScroll: true });
  };

  const toggleFaq = (i) => setOpenFaq((prev) => (prev === i ? null : i));

  return (
    <div className="t09" ref={rootRef} onClick={handleRootClick}>
      <style>{`
@import url('https://fonts.googleapis.com/css2?family=Gowun+Batang:wght@400;700&display=swap');

/* ==========================================================================
   0. 디자인 토큰 — 재팬디 웜 뉴트럴 팔레트 (.t09 스코프)
   ========================================================================== */
.t09{
  --bg:            #F4EEE3;   /* 메인 베이지 */
  --bg-soft:       #EFE7D8;   /* 샌드 */
  --bg-deep:       #E7DCC8;   /* 딥 샌드 */
  --surface:       #FAF6EE;   /* 카드 표면 */
  --ink:           #2B2620;   /* 차콜 텍스트 (대비 AA 이상) */
  --ink-soft:      #55493C;   /* 서브 텍스트 브라운 */
  --ink-faint:     #6E6152;   /* 캡션 */
  --wood:          #8A6F52;   /* 우드 브라운 */
  --wood-deep:     #6B5138;   /* 딥 월넛 */
  --wood-light:    #C9B393;   /* 라이트 오크 */
  --sage:          #77866C;   /* 세이지 그린 포인트 */
  --sage-deep:     #59674F;   /* 딥 세이지 (텍스트 사용 가능 대비) */
  --line:          rgba(85, 73, 60, .18);
  --line-soft:     rgba(85, 73, 60, .10);
  --shadow-sm:     0 2px 10px rgba(60, 48, 34, .06);
  --shadow-md:     0 14px 34px rgba(60, 48, 34, .12);
  --shadow-lg:     0 26px 60px rgba(60, 48, 34, .16);
  --radius:        4px;
  --radius-lg:     10px;
  --font-sans:     "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, "Apple SD Gothic Neo", "Malgun Gothic", "Segoe UI", sans-serif;
  --font-serif:    "Gowun Batang", "Nanum Myeongjo", "Noto Serif KR", Georgia, serif;
  --nav-h:         76px;
  --ease-out:      cubic-bezier(.22, .8, .3, 1);
  --dur:           .7s;

  font-family: var(--font-sans);
  background: var(--bg);
  color: var(--ink);
  line-height: 1.7;
  font-size: 16px;
  letter-spacing: -.01em;
  overflow-x: clip;
  word-break: keep-all;
  -webkit-text-size-adjust: 100%;
}

/* ==========================================================================
   1. 리셋 & 베이스 (.t09 하위 한정)
   ========================================================================== */
.t09, .t09 *, .t09 *::before, .t09 *::after{ box-sizing: border-box; margin: 0; padding: 0; }
.t09 img, .t09 svg{ display: block; max-width: 100%; }
.t09 a{ color: inherit; text-decoration: none; }
.t09 ul, .t09 ol{ list-style: none; }
.t09 button{ font: inherit; color: inherit; background: none; border: 0; cursor: pointer; }
.t09 ::selection{ background: var(--sage); color: #FBF8F1; }

.t09 h1, .t09 h2, .t09 h3, .t09 .serif{ font-family: var(--font-serif); font-weight: 700; line-height: 1.35; letter-spacing: -.005em; }

.t09 .container{ width: min(1160px, 100% - 48px); margin-inline: auto; }
@media (max-width: 560px){ .t09 .container{ width: calc(100% - 40px); } }

.t09 .section{ padding: clamp(88px, 12vw, 150px) 0; }
.t09 .section-label{
  display: inline-flex; align-items: center; gap: 12px;
  font-size: 13px; font-weight: 600; letter-spacing: .32em;
  color: var(--sage-deep); text-transform: uppercase;
  margin-bottom: 22px;
}
.t09 .section-label::before{ content: ""; width: 34px; height: 1px; background: var(--sage-deep); }
.t09 .section-title{ font-size: clamp(28px, 4vw, 44px); color: var(--ink); margin-bottom: 20px; }
.t09 .section-desc{ font-size: clamp(15px, 1.6vw, 18px); color: var(--ink-soft); max-width: 620px; }

/* 스크롤 등장 애니메이션 */
.t09 .reveal{ opacity: 0; transform: translateY(34px); transition: opacity var(--dur) var(--ease-out), transform var(--dur) var(--ease-out); }
.t09 .reveal.is-visible{ opacity: 1; transform: none; }
.t09 .reveal[data-delay="1"]{ transition-delay: .12s; }
.t09 .reveal[data-delay="2"]{ transition-delay: .24s; }
.t09 .reveal[data-delay="3"]{ transition-delay: .36s; }
.t09 .reveal[data-delay="4"]{ transition-delay: .48s; }
.t09 .reveal[data-delay="5"]{ transition-delay: .60s; }

/* ==========================================================================
   2. 내비게이션
   ========================================================================== */
.t09 .nav{
  position: fixed; inset: 0 0 auto 0; z-index: 100;
  height: var(--nav-h);
  display: flex; align-items: center;
  background: rgba(244, 238, 227, .82);
  -webkit-backdrop-filter: blur(14px); backdrop-filter: blur(14px);
  border-bottom: 1px solid transparent;
  transition: border-color .35s ease, box-shadow .35s ease;
}
.t09 .nav.is-scrolled{ border-bottom-color: var(--line-soft); box-shadow: var(--shadow-sm); }
.t09 .nav-inner{ display: flex; align-items: center; justify-content: space-between; width: 100%; }
.t09 .nav-logo{ display: flex; align-items: baseline; gap: 10px; }
.t09 .nav-logo .mark{ font-family: var(--font-serif); font-size: 24px; font-weight: 700; letter-spacing: .06em; }
.t09 .nav-logo .roman{ font-size: 11px; letter-spacing: .3em; color: var(--ink-faint); font-weight: 600; }
.t09 .nav-menu{ display: flex; align-items: center; gap: 38px; }
.t09 .nav-menu a{
  font-size: 14.5px; font-weight: 500; color: var(--ink-soft);
  position: relative; padding: 6px 0;
  transition: color .25s ease;
}
.t09 .nav-menu a::after{
  content: ""; position: absolute; left: 0; bottom: 0;
  width: 100%; height: 1px; background: var(--sage-deep);
  transform: scaleX(0); transform-origin: right;
  transition: transform .35s var(--ease-out);
}
.t09 .nav-menu a:hover{ color: var(--ink); }
.t09 .nav-menu a:hover::after{ transform: scaleX(1); transform-origin: left; }
.t09 .nav-cta{
  font-size: 14px; font-weight: 600; color: #FBF8F1;
  background: var(--ink); padding: 11px 24px; border-radius: 999px;
  transition: background .25s ease, transform .25s ease;
}
.t09 .nav-cta:hover{ background: var(--wood-deep); transform: translateY(-1px); }

/* 햄버거 버튼 */
.t09 .nav-burger{
  display: none; flex-direction: column; justify-content: center; gap: 6px;
  width: 44px; height: 44px; padding: 10px; margin-right: -10px;
}
.t09 .nav-burger span{
  display: block; height: 1.6px; width: 100%; background: var(--ink);
  border-radius: 2px; transition: transform .35s var(--ease-out), opacity .25s ease;
}
.t09 .nav-burger[aria-expanded="true"] span:nth-child(1){ transform: translateY(7.6px) rotate(45deg); }
.t09 .nav-burger[aria-expanded="true"] span:nth-child(2){ opacity: 0; }
.t09 .nav-burger[aria-expanded="true"] span:nth-child(3){ transform: translateY(-7.6px) rotate(-45deg); }

/* 모바일 드로어 */
.t09 .mobile-menu{
  position: fixed; inset: var(--nav-h) 0 auto 0; z-index: 99;
  background: var(--surface);
  border-bottom: 1px solid var(--line);
  padding: 10px 24px 28px;
  transform: translateY(-110%);
  transition: transform .45s var(--ease-out), visibility .45s;
  visibility: hidden;
  box-shadow: var(--shadow-md);
}
.t09 .mobile-menu.is-open{ transform: translateY(0); visibility: visible; }
.t09 .mobile-menu a{
  display: block; padding: 16px 4px;
  font-size: 17px; font-weight: 500; color: var(--ink);
  border-bottom: 1px solid var(--line-soft);
}
.t09 .mobile-menu a:last-of-type{ border-bottom: 0; }
.t09 .mobile-menu .mobile-cta{
  margin-top: 14px; text-align: center;
  background: var(--ink); color: #FBF8F1; border-radius: 999px;
  padding: 15px; font-weight: 600; border-bottom: 0;
}
@media (max-width: 920px){
  .t09 .nav-menu{ display: none; }
  .t09 .nav-burger{ display: flex; }
}

/* ==========================================================================
   3. 히어로
   ========================================================================== */
.t09 .hero{
  min-height: 100svh;
  display: flex; align-items: center;
  padding: calc(var(--nav-h) + 48px) 0 72px;
  position: relative;
  background:
    radial-gradient(1100px 620px at 88% 8%, rgba(201, 179, 147, .28), transparent 62%),
    radial-gradient(800px 520px at -6% 92%, rgba(119, 134, 108, .14), transparent 58%),
    linear-gradient(180deg, #F6F1E7 0%, var(--bg) 60%);
  overflow: hidden;
}
.t09 .hero-inner{
  display: grid; grid-template-columns: 1.05fr .95fr;
  gap: clamp(40px, 6vw, 80px); align-items: center;
}
.t09 .hero-eyebrow{
  display: inline-flex; align-items: center; gap: 10px;
  font-size: 13px; font-weight: 600; letter-spacing: .26em;
  color: var(--sage-deep); margin-bottom: 26px;
}
.t09 .hero-eyebrow .dot{ width: 6px; height: 6px; border-radius: 50%; background: var(--sage); }
.t09 .hero-title{
  font-size: clamp(36px, 5.6vw, 64px);
  line-height: 1.28;
  margin-bottom: 26px;
}
.t09 .hero-title em{ font-style: normal; color: var(--wood-deep); }
.t09 .hero-desc{
  font-size: clamp(16px, 1.8vw, 19px);
  color: var(--ink-soft);
  max-width: 460px;
  margin-bottom: 40px;
}
.t09 .hero-actions{ display: flex; flex-wrap: wrap; gap: 14px; margin-bottom: 52px; }
.t09 .btn{
  display: inline-flex; align-items: center; justify-content: center; gap: 10px;
  padding: 16px 32px; border-radius: 999px;
  font-size: 15.5px; font-weight: 600;
  transition: transform .3s var(--ease-out), box-shadow .3s ease, background .25s ease, color .25s ease;
}
.t09 .btn-primary{ background: var(--ink); color: #FBF8F1; box-shadow: var(--shadow-sm); }
.t09 .btn-primary:hover{ background: var(--wood-deep); transform: translateY(-2px); box-shadow: var(--shadow-md); }
.t09 .btn-ghost{ border: 1px solid var(--line); color: var(--ink); background: rgba(250, 246, 238, .6); }
.t09 .btn-ghost:hover{ border-color: var(--ink-soft); background: var(--surface); transform: translateY(-2px); }
.t09 .btn .arrow{ transition: transform .3s var(--ease-out); }
.t09 .btn:hover .arrow{ transform: translateX(4px); }

.t09 .hero-notes{ display: flex; flex-wrap: wrap; gap: 26px; }
.t09 .hero-note{ display: flex; align-items: center; gap: 10px; font-size: 13.5px; color: var(--ink-faint); font-weight: 500; }
.t09 .hero-note svg{ flex: none; }

/* 히어로 등장 모션 */
.t09 .hero-enter{ opacity: 0; transform: translateY(28px); animation: t09HeroUp .9s var(--ease-out) forwards; }
.t09 .hero-enter.d1{ animation-delay: .1s; }
.t09 .hero-enter.d2{ animation-delay: .22s; }
.t09 .hero-enter.d3{ animation-delay: .34s; }
.t09 .hero-enter.d4{ animation-delay: .46s; }
.t09 .hero-enter.d5{ animation-delay: .58s; }
@keyframes t09HeroUp{ to{ opacity: 1; transform: none; } }

/* 히어로 일러스트 — 창가의 라운지 체어 */
.t09 .hero-visual{ position: relative; }
.t09 .hero-scene{
  position: relative;
  background: linear-gradient(168deg, #EFE6D4 0%, #E4D6BD 100%);
  border-radius: var(--radius-lg);
  padding: clamp(24px, 3.4vw, 44px);
  box-shadow: var(--shadow-lg);
  overflow: hidden;
}
.t09 .hero-scene::before{ /* 창으로 스미는 빛 */
  content: ""; position: absolute; inset: 0;
  background: linear-gradient(118deg, rgba(255, 251, 240, .55) 0%, transparent 46%);
  pointer-events: none;
}
.t09 .hero-scene svg{ width: 100%; height: auto; }
.t09 .hero-caption{
  position: absolute; left: 26px; bottom: 22px;
  background: rgba(250, 246, 238, .9);
  -webkit-backdrop-filter: blur(6px); backdrop-filter: blur(6px);
  border: 1px solid var(--line-soft);
  border-radius: var(--radius);
  padding: 12px 18px;
  box-shadow: var(--shadow-sm);
  opacity: 0; animation: t09HeroUp .8s var(--ease-out) .9s forwards;
}
.t09 .hero-caption strong{ display: block; font-size: 14px; font-weight: 700; }
.t09 .hero-caption span{ font-size: 12.5px; color: var(--ink-faint); }
.t09 .hero-chair{ animation: t09ChairFloat 7s ease-in-out infinite; transform-origin: center; }
@keyframes t09ChairFloat{ 0%, 100%{ transform: translateY(0); } 50%{ transform: translateY(-7px); } }

@media (max-width: 920px){
  .t09 .hero-inner{ grid-template-columns: 1fr; }
  .t09 .hero-visual{ order: -1; max-width: 520px; }
  .t09 .hero{ padding-top: calc(var(--nav-h) + 32px); }
}

/* ==========================================================================
   4. 철학 띠 배너
   ========================================================================== */
.t09 .philosophy{
  background: var(--ink);
  color: #EFE8DA;
  padding: clamp(56px, 7vw, 92px) 0;
}
.t09 .philosophy-inner{ text-align: center; }
.t09 .philosophy p.quote{
  font-family: var(--font-serif);
  font-size: clamp(20px, 3vw, 30px);
  line-height: 1.7;
  max-width: 760px; margin: 0 auto 18px;
}
.t09 .philosophy .who{ font-size: 14px; letter-spacing: .18em; color: #B7AC97; }

/* ==========================================================================
   5. 쇼룸 갤러리
   ========================================================================== */
.t09 .showroom{ background: var(--bg); }
.t09 .showroom-head{ display: flex; align-items: flex-end; justify-content: space-between; gap: 24px; margin-bottom: 54px; flex-wrap: wrap; }
.t09 .showroom-grid{
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: clamp(18px, 2.4vw, 30px);
}
.t09 .product-card{
  background: var(--surface);
  border: 1px solid var(--line-soft);
  border-radius: var(--radius-lg);
  overflow: hidden;
  transition: transform .4s var(--ease-out), box-shadow .4s ease, border-color .3s ease;
}
.t09 .product-card:hover{
  transform: translateY(-8px);
  box-shadow: var(--shadow-md);
  border-color: var(--line);
}
.t09 .product-stage{
  position: relative;
  aspect-ratio: 4 / 3.4;
  display: flex; align-items: flex-end; justify-content: center;
  padding: 26px 26px 0;
  overflow: hidden;
}
.t09 .product-stage.tone-a{ background: linear-gradient(170deg, #F1E9D9 0%, #E6D8BE 100%); }
.t09 .product-stage.tone-b{ background: linear-gradient(170deg, #EDE7DB 0%, #DCD3C0 100%); }
.t09 .product-stage.tone-c{ background: linear-gradient(170deg, #EBEADF 0%, #D8DACA 100%); }
.t09 .product-stage::after{ /* 바닥 그림자 라인 */
  content: ""; position: absolute; left: 12%; right: 12%; bottom: 18px;
  height: 10px; border-radius: 50%;
  background: radial-gradient(closest-side, rgba(60, 48, 34, .18), transparent);
}
.t09 .product-stage svg{
  width: 74%; height: auto; position: relative; z-index: 1;
  margin-bottom: 20px;
  transition: transform .5s var(--ease-out);
}
.t09 .product-card:hover .product-stage svg{ transform: translateY(-5px) scale(1.02); }
.t09 .product-tag{
  position: absolute; top: 16px; left: 16px; z-index: 2;
  font-size: 11.5px; font-weight: 700; letter-spacing: .12em;
  color: #FBF8F1; background: var(--sage-deep);
  padding: 5px 12px; border-radius: 999px;
}
.t09 .product-tag.wood{ background: var(--wood-deep); }
.t09 .product-body{ padding: 22px 24px 26px; }
.t09 .product-name{ font-size: 18.5px; margin-bottom: 4px; }
.t09 .product-material{ font-size: 13px; color: var(--ink-faint); margin-bottom: 14px; }
.t09 .product-foot{ display: flex; align-items: baseline; justify-content: space-between; border-top: 1px solid var(--line-soft); padding-top: 14px; }
.t09 .product-price{ font-size: 18px; font-weight: 700; color: var(--ink); letter-spacing: 0; }
.t09 .product-price small{ font-size: 12.5px; font-weight: 500; color: var(--ink-faint); margin-left: 4px; }
.t09 .product-link{ font-size: 13.5px; font-weight: 600; color: var(--sage-deep); display: inline-flex; align-items: center; gap: 5px; }
.t09 .product-link .arrow{ transition: transform .3s var(--ease-out); }
.t09 .product-card:hover .product-link .arrow{ transform: translateX(3px); }
@media (max-width: 920px){ .t09 .showroom-grid{ grid-template-columns: repeat(2, 1fr); } }
@media (max-width: 560px){ .t09 .showroom-grid{ grid-template-columns: 1fr; } }

/* ==========================================================================
   6. 장인정신 스토리
   ========================================================================== */
.t09 .craft{ background: linear-gradient(180deg, var(--bg-soft) 0%, var(--bg) 100%); position: relative; }
.t09 .craft-intro{ max-width: 680px; margin-bottom: clamp(56px, 7vw, 88px); }
.t09 .craft-steps{ position: relative; display: grid; gap: clamp(40px, 5vw, 56px); }
.t09 .craft-steps::before{
  content: ""; position: absolute; left: 27px; top: 30px; bottom: 30px;
  width: 1px; background: linear-gradient(var(--wood-light), var(--sage), var(--wood-light));
  opacity: .6;
}
.t09 .craft-step{
  display: grid; grid-template-columns: 56px 1fr; gap: clamp(20px, 3vw, 36px);
  align-items: flex-start; position: relative;
}
.t09 .craft-num{
  width: 56px; height: 56px; border-radius: 50%;
  display: flex; align-items: center; justify-content: center;
  background: var(--surface); border: 1px solid var(--line);
  font-family: var(--font-serif); font-size: 17px; font-weight: 700; color: var(--wood-deep);
  position: relative; z-index: 1;
  box-shadow: var(--shadow-sm);
}
.t09 .craft-body{
  background: var(--surface);
  border: 1px solid var(--line-soft);
  border-radius: var(--radius-lg);
  padding: clamp(24px, 3.4vw, 38px);
  display: grid; grid-template-columns: 1fr 150px; gap: 26px; align-items: center;
  transition: transform .4s var(--ease-out), box-shadow .4s ease;
}
.t09 .craft-body:hover{ transform: translateX(6px); box-shadow: var(--shadow-md); }
.t09 .craft-body h3{ font-size: 21px; margin-bottom: 10px; }
.t09 .craft-body h3 span{ font-size: 13px; font-weight: 600; letter-spacing: .2em; color: var(--sage-deep); display: block; margin-bottom: 8px; font-family: var(--font-sans); }
.t09 .craft-body p{ font-size: 15px; color: var(--ink-soft); }
.t09 .craft-icon{
  width: 150px; height: 120px; border-radius: var(--radius);
  background: linear-gradient(160deg, #EFE6D3, #E1D2B5);
  display: flex; align-items: center; justify-content: center;
}
.t09 .craft-icon svg{ width: 86px; height: 86px; }
@media (max-width: 720px){
  .t09 .craft-body{ grid-template-columns: 1fr; }
  .t09 .craft-icon{ width: 100%; height: 110px; order: -1; }
}

/* 공방 이야기 카드 */
.t09 .atelier{
  margin-top: clamp(64px, 8vw, 100px);
  display: grid; grid-template-columns: 1fr 1fr;
  gap: clamp(32px, 5vw, 72px); align-items: center;
  background: var(--ink);
  border-radius: var(--radius-lg);
  padding: clamp(32px, 5vw, 64px);
  color: #EFE8DA;
  overflow: hidden; position: relative;
}
.t09 .atelier::before{
  content: ""; position: absolute; inset: 0;
  background: radial-gradient(620px 320px at 92% -10%, rgba(201, 179, 147, .18), transparent 65%);
  pointer-events: none;
}
.t09 .atelier h3{ font-size: clamp(24px, 3vw, 32px); margin-bottom: 18px; color: #F7F1E4; }
.t09 .atelier p{ font-size: 15.5px; color: #C9BFAC; margin-bottom: 16px; }
.t09 .atelier p:last-of-type{ margin-bottom: 0; }
.t09 .atelier-sign{ margin-top: 26px; font-family: var(--font-serif); font-size: 17px; color: #E0D6C0; }
.t09 .atelier-sign small{ display: block; font-family: var(--font-sans); font-size: 12.5px; color: #9C917D; letter-spacing: .14em; margin-top: 4px; }
.t09 .atelier-visual{
  border-radius: var(--radius);
  background: linear-gradient(160deg, #4A4036 0%, #352E26 100%);
  padding: clamp(20px, 3vw, 36px);
  position: relative; z-index: 1;
}
.t09 .atelier-visual svg{ width: 100%; height: auto; }
@media (max-width: 860px){ .t09 .atelier{ grid-template-columns: 1fr; } }

/* ==========================================================================
   7. 소재 이야기
   ========================================================================== */
.t09 .materials{ background: var(--bg); }
.t09 .materials-grid{ display: grid; grid-template-columns: repeat(3, 1fr); gap: clamp(18px, 2.4vw, 30px); margin-top: 54px; }
.t09 .material-card{
  border-radius: var(--radius-lg);
  padding: 34px 30px;
  border: 1px solid var(--line-soft);
  background: var(--surface);
  transition: transform .4s var(--ease-out), box-shadow .4s ease;
}
.t09 .material-card:hover{ transform: translateY(-6px); box-shadow: var(--shadow-md); }
.t09 .material-swatch{
  height: 92px; border-radius: var(--radius); margin-bottom: 24px;
  position: relative; overflow: hidden;
}
.t09 .material-swatch::after{ /* 은은한 나뭇결 */
  content: ""; position: absolute; inset: 0;
  background: repeating-linear-gradient(96deg, transparent 0 14px, rgba(255, 252, 244, .09) 14px 15px, transparent 15px 34px, rgba(43, 38, 32, .05) 34px 36px);
}
.t09 .material-swatch.oak{ background: linear-gradient(105deg, #D9C29B, #C6AA7C 55%, #D3BC92); }
.t09 .material-swatch.walnut{ background: linear-gradient(105deg, #7A5C40, #5E4530 55%, #74563C); }
.t09 .material-swatch.ash{ background: linear-gradient(105deg, #E4D6BC, #D2C2A3 55%, #DFD0B4); }
.t09 .material-card h3{ font-size: 20px; margin-bottom: 4px; }
.t09 .material-card .latin{ font-size: 12.5px; letter-spacing: .1em; color: var(--ink-faint); margin-bottom: 14px; font-style: italic; }
.t09 .material-card p{ font-size: 14.5px; color: var(--ink-soft); margin-bottom: 16px; }
.t09 .material-meta{ display: flex; gap: 8px; flex-wrap: wrap; }
.t09 .material-meta span{
  font-size: 12px; font-weight: 600; color: var(--sage-deep);
  background: rgba(119, 134, 108, .12);
  padding: 5px 12px; border-radius: 999px;
}
@media (max-width: 920px){ .t09 .materials-grid{ grid-template-columns: 1fr; max-width: 520px; } }

/* 지속가능성 스트립 */
.t09 .sustain{
  margin-top: clamp(56px, 7vw, 84px);
  display: grid; grid-template-columns: repeat(3, 1fr); gap: 1px;
  background: var(--line-soft);
  border: 1px solid var(--line-soft);
  border-radius: var(--radius-lg);
  overflow: hidden;
}
.t09 .sustain-item{ background: var(--bg-soft); padding: 30px 28px; }
.t09 .sustain-item h4{ display: flex; align-items: center; gap: 10px; font-size: 15.5px; font-weight: 700; margin-bottom: 8px; }
.t09 .sustain-item h4 svg{ flex: none; }
.t09 .sustain-item p{ font-size: 13.5px; color: var(--ink-soft); }
@media (max-width: 860px){ .t09 .sustain{ grid-template-columns: 1fr; } }

/* ==========================================================================
   8. 사회적 증거 — 수치 & 후기
   ========================================================================== */
.t09 .proof{ background: linear-gradient(180deg, var(--bg) 0%, var(--bg-soft) 100%); }
.t09 .stats{
  display: grid; grid-template-columns: repeat(4, 1fr);
  gap: clamp(20px, 3vw, 40px);
  padding-bottom: clamp(64px, 8vw, 96px);
  border-bottom: 1px solid var(--line-soft);
  margin-bottom: clamp(64px, 8vw, 96px);
  text-align: center;
}
.t09 .stat b{
  display: block;
  font-family: var(--font-serif);
  font-size: clamp(32px, 4.4vw, 48px);
  color: var(--wood-deep);
  line-height: 1.2; margin-bottom: 6px;
}
.t09 .stat span{ font-size: 14px; color: var(--ink-faint); font-weight: 500; }
@media (max-width: 720px){ .t09 .stats{ grid-template-columns: repeat(2, 1fr); } }

.t09 .reviews-grid{ display: grid; grid-template-columns: repeat(3, 1fr); gap: clamp(18px, 2.4vw, 28px); margin-top: 50px; }
.t09 .review-card{
  background: var(--surface);
  border: 1px solid var(--line-soft);
  border-radius: var(--radius-lg);
  padding: 32px 30px;
  display: flex; flex-direction: column;
  transition: transform .4s var(--ease-out), box-shadow .4s ease;
}
.t09 .review-card:hover{ transform: translateY(-6px); box-shadow: var(--shadow-md); }
.t09 .review-stars{ color: var(--wood); font-size: 15px; letter-spacing: 3px; margin-bottom: 16px; }
.t09 .review-text{ font-size: 15px; color: var(--ink-soft); flex: 1; margin-bottom: 22px; }
.t09 .review-text strong{ color: var(--ink); font-weight: 600; }
.t09 .review-who{ display: flex; align-items: center; gap: 12px; border-top: 1px solid var(--line-soft); padding-top: 18px; }
.t09 .review-avatar{
  width: 42px; height: 42px; border-radius: 50%; flex: none;
  display: flex; align-items: center; justify-content: center;
  font-family: var(--font-serif); font-size: 15px; font-weight: 700; color: #FBF8F1;
}
.t09 .review-avatar.a{ background: linear-gradient(140deg, #8A6F52, #6B5138); }
.t09 .review-avatar.b{ background: linear-gradient(140deg, #77866C, #59674F); }
.t09 .review-avatar.c{ background: linear-gradient(140deg, #A98F6C, #8A6F52); }
.t09 .review-who b{ display: block; font-size: 14px; }
.t09 .review-who span{ font-size: 12.5px; color: var(--ink-faint); }
@media (max-width: 920px){ .t09 .reviews-grid{ grid-template-columns: 1fr; max-width: 560px; } }

/* ==========================================================================
   9. CTA
   ========================================================================== */
.t09 .cta{ background: var(--bg-soft); }
.t09 .cta-box{
  position: relative; overflow: hidden;
  background: var(--ink);
  border-radius: var(--radius-lg);
  padding: clamp(48px, 7vw, 88px) clamp(28px, 6vw, 88px);
  text-align: center; color: #EFE8DA;
}
.t09 .cta-box::before{
  content: ""; position: absolute; inset: 0;
  background:
    radial-gradient(560px 300px at 12% 110%, rgba(119, 134, 108, .22), transparent 60%),
    radial-gradient(560px 300px at 88% -10%, rgba(201, 179, 147, .16), transparent 60%);
  pointer-events: none;
}
.t09 .cta-box > *{ position: relative; }
.t09 .cta-box h2{ font-size: clamp(26px, 4vw, 42px); color: #F7F1E4; margin-bottom: 18px; }
.t09 .cta-box p{ font-size: clamp(15px, 1.8vw, 17.5px); color: #C9BFAC; max-width: 560px; margin: 0 auto 14px; }
.t09 .cta-price{
  font-family: var(--font-serif);
  font-size: clamp(20px, 2.6vw, 26px);
  color: #E9DFC9;
  margin: 26px 0 34px;
}
.t09 .cta-price b{ font-size: clamp(30px, 4vw, 40px); color: #FBF6EA; }
.t09 .cta-price small{ font-family: var(--font-sans); display: block; font-size: 13px; color: #9C917D; margin-top: 8px; font-weight: 500; }
.t09 .cta-actions{ display: flex; justify-content: center; flex-wrap: wrap; gap: 14px; }
.t09 .btn-cream{ background: #F4EEE3; color: var(--ink); }
.t09 .btn-cream:hover{ background: #FFFDF7; transform: translateY(-2px); box-shadow: var(--shadow-md); }
.t09 .btn-outline{ border: 1px solid rgba(239, 232, 218, .4); color: #EFE8DA; }
.t09 .btn-outline:hover{ border-color: #EFE8DA; background: rgba(239, 232, 218, .08); transform: translateY(-2px); }
.t09 .cta-foot{ margin-top: 30px; font-size: 13px; color: #9C917D; display: flex; justify-content: center; gap: 22px; flex-wrap: wrap; }
.t09 .cta-foot span{ display: inline-flex; align-items: center; gap: 7px; }

/* ==========================================================================
   10. FAQ — 배송/설치 안내 아코디언
   ========================================================================== */
.t09 .faq{ background: var(--bg); }
.t09 .faq-wrap{ max-width: 780px; margin: 54px auto 0; }
.t09 .faq-item{
  border: 1px solid var(--line-soft);
  border-radius: var(--radius-lg);
  background: var(--surface);
  margin-bottom: 14px;
  overflow: hidden;
  transition: border-color .3s ease, box-shadow .3s ease;
}
.t09 .faq-item.is-open{ border-color: var(--line); box-shadow: var(--shadow-sm); }
.t09 .faq-q{
  width: 100%; text-align: left;
  display: flex; align-items: center; justify-content: space-between; gap: 18px;
  padding: 22px 26px;
  font-size: 16.5px; font-weight: 600; color: var(--ink);
  transition: color .25s ease;
}
.t09 .faq-q:hover{ color: var(--wood-deep); }
.t09 .faq-q .chevron{
  flex: none; width: 30px; height: 30px; border-radius: 50%;
  border: 1px solid var(--line);
  display: flex; align-items: center; justify-content: center;
  transition: transform .4s var(--ease-out), background .3s ease, border-color .3s ease;
}
.t09 .faq-item.is-open .faq-q .chevron{ transform: rotate(180deg); background: var(--sage-deep); border-color: var(--sage-deep); }
.t09 .faq-item.is-open .faq-q .chevron path{ stroke: #FBF8F1; }
.t09 .faq-a{
  max-height: 0; overflow: hidden;
  transition: max-height .5s var(--ease-out);
}
.t09 .faq-a-inner{
  font-size: 15px; color: var(--ink-soft);
  border-top: 1px dashed var(--line-soft);
  padding-top: 20px; margin: 0 26px 26px;
}
.t09 .faq-a-inner ul{ margin-top: 10px; }
.t09 .faq-a-inner li{ position: relative; padding-left: 18px; margin-bottom: 6px; }
.t09 .faq-a-inner li::before{ content: ""; position: absolute; left: 2px; top: 11px; width: 5px; height: 5px; border-radius: 50%; background: var(--sage); }

/* ==========================================================================
   11. 푸터
   ========================================================================== */
.t09 .footer{
  background: #221E19;
  color: #A79C88;
  padding: clamp(56px, 7vw, 84px) 0 40px;
  font-size: 14px;
}
.t09 .footer-top{
  display: grid; grid-template-columns: 1.4fr 1fr 1fr 1fr;
  gap: clamp(30px, 4vw, 56px);
  padding-bottom: 48px;
  border-bottom: 1px solid rgba(167, 156, 136, .18);
}
.t09 .footer-brand .mark{ font-family: var(--font-serif); font-size: 26px; font-weight: 700; color: #EFE8DA; }
.t09 .footer-brand .roman{ font-size: 11px; letter-spacing: .3em; color: #7C7261; display: block; margin: 4px 0 18px; }
.t09 .footer-brand p{ font-size: 13.5px; max-width: 300px; }
.t09 .footer h4{ font-size: 13px; font-weight: 700; letter-spacing: .16em; color: #D8CEB9; margin-bottom: 18px; }
.t09 .footer-col a{ display: block; padding: 5px 0; color: #A79C88; transition: color .25s ease; }
.t09 .footer-col a:hover{ color: #EFE8DA; }
.t09 .footer-bottom{
  display: flex; justify-content: space-between; align-items: center; gap: 16px; flex-wrap: wrap;
  padding-top: 32px; font-size: 12.5px; color: #7C7261;
}
.t09 .footer-bottom a{ color: #7C7261; margin-left: 18px; }
.t09 .footer-bottom a:hover{ color: #D8CEB9; }
@media (max-width: 860px){ .t09 .footer-top{ grid-template-columns: 1fr 1fr; } }
@media (max-width: 520px){ .t09 .footer-top{ grid-template-columns: 1fr; } }

/* ==========================================================================
   12. 모션 축소 존중
   ========================================================================== */
@media (prefers-reduced-motion: reduce){
  .t09 *, .t09 *::before, .t09 *::after{
    animation-duration: .001s !important;
    animation-iteration-count: 1 !important;
    transition-duration: .001s !important;
  }
  .t09 .reveal, .t09 .hero-enter, .t09 .hero-caption{ opacity: 1 !important; transform: none !important; }
}
      `}</style>

      {/* ===================== 내비게이션 ===================== */}
      <header className={scrolled ? 'nav is-scrolled' : 'nav'}>
        <div className="container nav-inner">
          <a className="nav-logo" href="#t09-top" aria-label="온그루 홈으로">
            <span className="mark">온그루</span>
            <span className="roman">ONGRU</span>
          </a>
          <nav className="nav-menu" aria-label="주요 메뉴">
            <a href="#t09-showroom">쇼룸</a>
            <a href="#t09-craft">장인정신</a>
            <a href="#t09-materials">소재</a>
            <a href="#t09-reviews">후기</a>
            <a href="#t09-faq">배송·설치</a>
            <a className="nav-cta" href="#t09-order">상담 예약</a>
          </nav>
          <button
            className="nav-burger"
            type="button"
            aria-expanded={menuOpen}
            aria-controls="t09-mobile-menu"
            aria-label={menuOpen ? '메뉴 닫기' : '메뉴 열기'}
            onClick={() => setMenuOpen((v) => !v)}
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </header>

      <nav className={menuOpen ? 'mobile-menu is-open' : 'mobile-menu'} id="t09-mobile-menu" aria-label="모바일 메뉴">
        <a href="#t09-showroom">쇼룸</a>
        <a href="#t09-craft">장인정신</a>
        <a href="#t09-materials">소재</a>
        <a href="#t09-reviews">후기</a>
        <a href="#t09-faq">배송·설치 안내</a>
        <a className="mobile-cta" href="#t09-order">상담 예약하기</a>
      </nav>

      <main id="t09-top">
        {/* ===================== 히어로 ===================== */}
        <section className="hero">
          <div className="container hero-inner">
            <div className="hero-copy">
              <p className="hero-eyebrow hero-enter d1">
                <span className="dot"></span>SINCE 1998 · 양평 원목 공방
              </p>
              <h1 className="hero-title hero-enter d2">
                나무가 살아온 시간이,<br />
                당신의 <em>가장 오랜 가구</em>가<br />
                됩니다
              </h1>
              <p className="hero-desc hero-enter d3">
                온그루는 스물네 달을 기다려 말린 국산 참나무와 북미산 월넛으로, 못 하나 쓰지 않는
                짜맞춤 가구를 만듭니다. 유행이 지나도 버려지지 않는 물건. 그것이 우리가 아는 가장
                확실한 지속가능성입니다.
              </p>
              <div className="hero-actions hero-enter d4">
                <a className="btn btn-primary" href="#t09-showroom">
                  컬렉션 둘러보기 <span className="arrow">→</span>
                </a>
                <a className="btn btn-ghost" href="#t09-craft">공방 이야기</a>
              </div>
              <div className="hero-notes hero-enter d5">
                <span className="hero-note">
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                    <path d="M8 1.5l2 4 4.4.6-3.2 3.1.8 4.3L8 11.4l-4 2.1.8-4.3L1.6 6.1 6 5.5l2-4z" stroke="#59674F" strokeWidth="1.2" strokeLinejoin="round" />
                  </svg>
                  10년 무상 A/S 보증
                </span>
                <span className="hero-note">
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                    <path d="M2 8.5l4 4L14 3.5" stroke="#59674F" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  전국 전문 기사 설치 배송
                </span>
                <span className="hero-note">
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                    <path d="M8 14s-5.5-3.2-5.5-7A3.4 3.4 0 018 4.4 3.4 3.4 0 0113.5 7c0 3.8-5.5 7-5.5 7z" stroke="#59674F" strokeWidth="1.2" strokeLinejoin="round" />
                  </svg>
                  FSC 인증 목재만 사용
                </span>
              </div>
            </div>

            <div className="hero-visual hero-enter d3">
              <div className="hero-scene" aria-hidden="true">
                {/* 창가의 라운지 체어 & 플로어 램프 일러스트 */}
                <svg viewBox="0 0 560 440" role="img" aria-label="라운지 체어와 플로어 램프가 놓인 거실 일러스트">
                  <defs>
                    <linearGradient id="t09-woodA" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0" stopColor="#A98A63" /><stop offset="1" stopColor="#8A6F52" />
                    </linearGradient>
                    <linearGradient id="t09-woodB" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0" stopColor="#6B5138" /><stop offset="1" stopColor="#54402C" />
                    </linearGradient>
                    <linearGradient id="t09-fabricA" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0" stopColor="#F3EBDC" /><stop offset="1" stopColor="#DECFB5" />
                    </linearGradient>
                    <linearGradient id="t09-floorG" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0" stopColor="#D9C6A4" /><stop offset="1" stopColor="#C6AF89" />
                    </linearGradient>
                    <linearGradient id="t09-lampGlow" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0" stopColor="#F7EBCF" /><stop offset="1" stopColor="#EBD8AF" />
                    </linearGradient>
                  </defs>
                  {/* 벽과 창 */}
                  <rect x="0" y="0" width="560" height="360" fill="#EDE2CC" />
                  <rect x="330" y="34" width="180" height="250" rx="4" fill="#F8F2E2" />
                  <rect x="330" y="34" width="180" height="250" rx="4" fill="none" stroke="#B69E79" strokeWidth="6" />
                  <line x1="420" y1="34" x2="420" y2="284" stroke="#B69E79" strokeWidth="5" />
                  <line x1="330" y1="160" x2="510" y2="160" stroke="#B69E79" strokeWidth="5" />
                  {/* 창밖 언덕과 해 */}
                  <circle cx="465" cy="96" r="22" fill="#E8CFA0" opacity=".9" />
                  <path d="M330 240c30-26 58-38 90-38s60 16 90 30v52H330v-44z" fill="#9AA98C" opacity=".55" />
                  {/* 바닥 */}
                  <rect x="0" y="360" width="560" height="80" fill="url(#t09-floorG)" />
                  <line x1="0" y1="384" x2="560" y2="384" stroke="#B39A73" strokeWidth="1.4" opacity=".5" />
                  <line x1="0" y1="410" x2="560" y2="410" stroke="#B39A73" strokeWidth="1.4" opacity=".35" />
                  {/* 러그 */}
                  <ellipse cx="250" cy="392" rx="185" ry="26" fill="#E4D7BE" />
                  {/* 플로어 램프 */}
                  <g>
                    <rect x="98" y="330" width="52" height="10" rx="5" fill="url(#t09-woodB)" />
                    <rect x="121" y="160" width="7" height="176" rx="3.5" fill="url(#t09-woodB)" />
                    <path d="M96 118h56l10 46H86l10-46z" fill="url(#t09-lampGlow)" />
                    <path d="M96 118h56l10 46H86l10-46z" fill="none" stroke="#C8A96F" strokeWidth="2" />
                    <ellipse cx="124" cy="182" rx="34" ry="9" fill="#F4E7C4" opacity=".55" />
                  </g>
                  {/* 라운지 체어 (사이드뷰) */}
                  <g className="hero-chair">
                    <path d="M236 170c-6 0-10 5-9 11l14 96h14l-12-92c-1-9-3-15-7-15z" fill="url(#t09-woodB)" />
                    <path d="M244 172c26-6 58-4 74 8 8 6 10 16 6 24l-20 58-66-8 6-82z" fill="url(#t09-fabricA)" stroke="#C9B492" strokeWidth="1.6" />
                    <path d="M232 250c2-8 10-14 22-14h74c14 0 22 8 20 20-2 12-12 18-26 18h-70c-14 0-22-10-20-24z" fill="url(#t09-fabricA)" stroke="#C9B492" strokeWidth="1.6" />
                    <path d="M330 214c8-2 14 2 15 10l4 42h-14l-5-52z" fill="url(#t09-woodA)" />
                    <path d="M246 274l-14 62h9l16-62h-11z" fill="url(#t09-woodB)" />
                    <path d="M330 274l16 62h9l-14-62h-11z" fill="url(#t09-woodB)" />
                    <path d="M262 274l-4 62h8l7-62h-11z" fill="url(#t09-woodA)" />
                    <path d="M316 274l8 62h8l-5-62h-11z" fill="url(#t09-woodA)" />
                  </g>
                  {/* 사이드 테이블 + 화분 */}
                  <g>
                    <ellipse cx="452" cy="336" rx="44" ry="7" fill="url(#t09-woodA)" />
                    <rect x="448" y="338" width="8" height="40" rx="4" fill="url(#t09-woodB)" />
                    <ellipse cx="452" cy="380" rx="26" ry="5" fill="url(#t09-woodB)" />
                    <path d="M438 318c0-10 6-16 14-16s14 6 14 16v14h-28v-14z" fill="#B8A281" />
                    <path d="M452 304c-2-14 4-24 12-30-2 12 0 20-4 28m-8 2c-8-10-18-12-28-10 8 6 14 12 22 12" fill="none" stroke="#77866C" strokeWidth="3" strokeLinecap="round" />
                  </g>
                </svg>
                <div className="hero-caption">
                  <strong>고요 라운지체어 — 오크 에디션</strong>
                  <span>24개월 자연 건조 · 천연 오일 마감 · 1,280,000원</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ===================== 철학 배너 ===================== */}
        <section className="philosophy">
          <div className="container philosophy-inner">
            <p className="quote reveal">
              “빨리 만든 가구는 빨리 버려집니다.<br />
              우리는 나무가 마르는 스물네 달을 기다린 뒤에야, 첫 대패질을 시작합니다.”
            </p>
            <p className="who reveal" data-delay="1">온그루 공방장 · 목수 김한결</p>
          </div>
        </section>

        {/* ===================== 쇼룸 갤러리 ===================== */}
        <section className="section showroom" id="t09-showroom">
          <div className="container">
            <div className="showroom-head">
              <div className="reveal">
                <p className="section-label">Showroom</p>
                <h2 className="section-title">공방에서 갓 나온<br />이번 계절의 컬렉션</h2>
              </div>
              <p className="section-desc reveal" data-delay="1">
                모든 제품은 주문 후 공방에서 제작에 들어갑니다. 같은 이름의 가구라도 나뭇결은 세상에
                단 하나뿐입니다.
              </p>
            </div>

            <div className="showroom-grid">
              {/* 1. 라운지 체어 */}
              <article className="product-card reveal">
                <div className="product-stage tone-a">
                  <span className="product-tag">BEST</span>
                  <svg viewBox="0 0 240 200" role="img" aria-label="고요 라운지체어 일러스트">
                    <defs>
                      <linearGradient id="t09-pw1" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#A98A63" /><stop offset="1" stopColor="#7C6146" /></linearGradient>
                      <linearGradient id="t09-pf1" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#F4EDDE" /><stop offset="1" stopColor="#DECFB5" /></linearGradient>
                    </defs>
                    <path d="M62 34c-5 0-8 4-7 9l12 78h12l-10-75c-1-8-3-12-7-12z" fill="url(#t09-pw1)" />
                    <path d="M70 36c22-6 50-4 64 6 7 5 9 14 5 21l-17 49-57-7 5-69z" fill="url(#t09-pf1)" stroke="#C9B492" strokeWidth="1.5" />
                    <path d="M58 102c2-7 9-12 19-12h63c12 0 19 7 17 17s-10 15-22 15h-60c-12 0-19-8-17-20z" fill="url(#t09-pf1)" stroke="#C9B492" strokeWidth="1.5" />
                    <path d="M142 72c7-2 12 2 13 8l4 36h-12l-5-44z" fill="url(#t09-pw1)" />
                    <path d="M70 122l-12 54h8l14-54H70zM140 122l14 54h8l-12-54h-10zM84 122l-3 54h7l6-54H84zM128 122l7 54h7l-4-54h-10z" fill="url(#t09-pw1)" />
                  </svg>
                </div>
                <div className="product-body">
                  <h3 className="product-name">고요 라운지체어</h3>
                  <p className="product-material">국산 참나무(오크) · 라이트 오일 마감 · W72 D80 H86</p>
                  <div className="product-foot">
                    <span className="product-price">1,280,000<small>원</small></span>
                    <a className="product-link" href="#t09-order">자세히 <span className="arrow">→</span></a>
                  </div>
                </div>
              </article>

              {/* 2. 사이드 테이블 */}
              <article className="product-card reveal" data-delay="1">
                <div className="product-stage tone-b">
                  <svg viewBox="0 0 240 200" role="img" aria-label="여백 사이드 테이블 일러스트">
                    <defs>
                      <linearGradient id="t09-pw2" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#7A5C40" /><stop offset=".5" stopColor="#5E4530" /><stop offset="1" stopColor="#74563C" /></linearGradient>
                    </defs>
                    <ellipse cx="120" cy="52" rx="78" ry="14" fill="url(#t09-pw2)" />
                    <ellipse cx="120" cy="46" rx="78" ry="14" fill="#8A6A4A" />
                    <path d="M120 60c-4 0-7 3-7 7v92c0 4 3 7 7 7s7-3 7-7V67c0-4-3-7-7-7z" fill="url(#t09-pw2)" />
                    <path d="M120 150l-52 26c-3 2-2 6 2 6h10l44-24 44 24h10c4 0 5-4 2-6l-52-26z" fill="url(#t09-pw2)" />
                    <ellipse cx="120" cy="182" rx="34" ry="6" fill="#5E4530" />
                  </svg>
                </div>
                <div className="product-body">
                  <h3 className="product-name">여백 사이드 테이블</h3>
                  <p className="product-material">북미산 월넛 · 하드왁스 오일 · Ø46 H55</p>
                  <div className="product-foot">
                    <span className="product-price">420,000<small>원</small></span>
                    <a className="product-link" href="#t09-order">자세히 <span className="arrow">→</span></a>
                  </div>
                </div>
              </article>

              {/* 3. 플로어 램프 */}
              <article className="product-card reveal" data-delay="2">
                <div className="product-stage tone-c">
                  <span className="product-tag">NEW</span>
                  <svg viewBox="0 0 240 200" role="img" aria-label="달빛 플로어 램프 일러스트">
                    <defs>
                      <linearGradient id="t09-pw3" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#C9B393" /><stop offset="1" stopColor="#A98A63" /></linearGradient>
                      <linearGradient id="t09-pl3" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#F8EDD0" /><stop offset="1" stopColor="#EBD8AF" /></linearGradient>
                    </defs>
                    <path d="M92 26h56l12 44H80l12-44z" fill="url(#t09-pl3)" stroke="#C8A96F" strokeWidth="2" />
                    <ellipse cx="120" cy="70" rx="40" ry="8" fill="#F4E7C4" opacity=".6" />
                    <rect x="116" y="70" width="8" height="96" rx="4" fill="url(#t09-pw3)" />
                    <path d="M120 150l-40 24c-3 2-1 6 2 6h8l30-20 30 20h8c3 0 5-4 2-6l-40-24z" fill="url(#t09-pw3)" />
                    <ellipse cx="120" cy="182" rx="30" ry="5" fill="#A98A63" />
                  </svg>
                </div>
                <div className="product-body">
                  <h3 className="product-name">달빛 플로어 램프</h3>
                  <p className="product-material">물푸레나무(애쉬) · 한지 셰이드 · Ø38 H142</p>
                  <div className="product-foot">
                    <span className="product-price">380,000<small>원</small></span>
                    <a className="product-link" href="#t09-order">자세히 <span className="arrow">→</span></a>
                  </div>
                </div>
              </article>

              {/* 4. 3인 소파 */}
              <article className="product-card reveal">
                <div className="product-stage tone-b">
                  <span className="product-tag wood">주문 제작</span>
                  <svg viewBox="0 0 240 200" role="img" aria-label="안온 3인 소파 일러스트">
                    <defs>
                      <linearGradient id="t09-pw4" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#7A5C40" /><stop offset="1" stopColor="#5E4530" /></linearGradient>
                      <linearGradient id="t09-pf4" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#EFE6D3" /><stop offset="1" stopColor="#D9C8AB" /></linearGradient>
                    </defs>
                    <rect x="26" y="58" width="188" height="52" rx="12" fill="url(#t09-pf4)" stroke="#C9B492" strokeWidth="1.5" />
                    <line x1="88" y1="60" x2="88" y2="108" stroke="#C9B492" strokeWidth="1.5" />
                    <line x1="152" y1="60" x2="152" y2="108" stroke="#C9B492" strokeWidth="1.5" />
                    <rect x="18" y="104" width="204" height="34" rx="10" fill="url(#t09-pf4)" stroke="#C9B492" strokeWidth="1.5" />
                    <rect x="10" y="76" width="18" height="62" rx="8" fill="url(#t09-pf4)" stroke="#C9B492" strokeWidth="1.5" />
                    <rect x="212" y="76" width="18" height="62" rx="8" fill="url(#t09-pf4)" stroke="#C9B492" strokeWidth="1.5" />
                    <rect x="14" y="138" width="212" height="10" rx="4" fill="url(#t09-pw4)" />
                    <path d="M32 148l-8 30h8l8-30h-8zM200 148l8 30h8l-8-30h-8zM108 148l-2 30h8l2-30h-8z" fill="url(#t09-pw4)" />
                  </svg>
                </div>
                <div className="product-body">
                  <h3 className="product-name">안온 3인 소파</h3>
                  <p className="product-material">월넛 프레임 · 소창 패브릭 커버 · W212 D88 H78</p>
                  <div className="product-foot">
                    <span className="product-price">2,890,000<small>원</small></span>
                    <a className="product-link" href="#t09-order">자세히 <span className="arrow">→</span></a>
                  </div>
                </div>
              </article>

              {/* 5. 오픈 선반 */}
              <article className="product-card reveal" data-delay="1">
                <div className="product-stage tone-c">
                  <svg viewBox="0 0 240 200" role="img" aria-label="결 오픈 선반 일러스트">
                    <defs>
                      <linearGradient id="t09-pw5" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#C9B393" /><stop offset=".5" stopColor="#A98A63" /><stop offset="1" stopColor="#C0A87F" /></linearGradient>
                    </defs>
                    <rect x="44" y="20" width="9" height="160" rx="4" fill="url(#t09-pw5)" />
                    <rect x="187" y="20" width="9" height="160" rx="4" fill="url(#t09-pw5)" />
                    <rect x="40" y="44" width="160" height="9" rx="3" fill="url(#t09-pw5)" />
                    <rect x="40" y="94" width="160" height="9" rx="3" fill="url(#t09-pw5)" />
                    <rect x="40" y="144" width="160" height="9" rx="3" fill="url(#t09-pw5)" />
                    {/* 소품: 책, 화병 */}
                    <rect x="66" y="24" width="7" height="20" fill="#77866C" />
                    <rect x="76" y="27" width="7" height="17" fill="#8A6F52" />
                    <rect x="86" y="22" width="7" height="22" fill="#59674F" />
                    <path d="M150 30c0-6 4-9 9-9s9 3 9 9v14h-18V30z" fill="#B8A281" />
                    <rect x="110" y="72" width="26" height="22" rx="2" fill="#9AA98C" />
                    <path d="M64 80c0-8 5-14 12-14s12 6 12 14v14H64V80z" fill="#C6AA7C" />
                    <rect x="150" y="122" width="8" height="22" fill="#6B5138" />
                    <rect x="161" y="126" width="8" height="18" fill="#8A6F52" />
                  </svg>
                </div>
                <div className="product-body">
                  <h3 className="product-name">결 오픈 선반</h3>
                  <p className="product-material">국산 참나무(오크) · 짜맞춤 조립 · W160 D32 H162</p>
                  <div className="product-foot">
                    <span className="product-price">760,000<small>원</small></span>
                    <a className="product-link" href="#t09-order">자세히 <span className="arrow">→</span></a>
                  </div>
                </div>
              </article>

              {/* 6. 원목 벤치 */}
              <article className="product-card reveal" data-delay="2">
                <div className="product-stage tone-a">
                  <svg viewBox="0 0 240 200" role="img" aria-label="뿌리 원목 벤치 일러스트">
                    <defs>
                      <linearGradient id="t09-pw6" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#E0CDA8" /><stop offset=".5" stopColor="#C6AA7C" /><stop offset="1" stopColor="#D8C29A" /></linearGradient>
                      <linearGradient id="t09-pw6d" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#A98A63" /><stop offset="1" stopColor="#8A6F52" /></linearGradient>
                    </defs>
                    <path d="M28 96c0-8 6-13 14-13h156c8 0 14 5 14 13s-6 13-14 13H42c-8 0-14-5-14-13z" fill="url(#t09-pw6)" />
                    <path d="M30 92h180" stroke="#B39A73" strokeWidth="1.4" opacity=".6" />
                    <path d="M34 100h172" stroke="#B39A73" strokeWidth="1" opacity=".4" />
                    <path d="M54 109l-16 64h10l18-64H54zM186 109l16 64h-10l-18-64h12z" fill="url(#t09-pw6d)" />
                    <path d="M74 109l-6 64h9l9-64H74zM166 109l6 64h-9l-9-64h12z" fill="url(#t09-pw6d)" />
                    <rect x="58" y="140" width="124" height="7" rx="3.5" fill="url(#t09-pw6d)" />
                  </svg>
                </div>
                <div className="product-body">
                  <h3 className="product-name">뿌리 원목 벤치</h3>
                  <p className="product-material">물푸레나무(애쉬) · 통원목 상판 · W160 D38 H45</p>
                  <div className="product-foot">
                    <span className="product-price">540,000<small>원</small></span>
                    <a className="product-link" href="#t09-order">자세히 <span className="arrow">→</span></a>
                  </div>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* ===================== 장인정신 스토리 ===================== */}
        <section className="section craft" id="t09-craft">
          <div className="container">
            <div className="craft-intro reveal">
              <p className="section-label">Craftsmanship</p>
              <h2 className="section-title">가구 하나에 담기는<br />스물여덟 달의 시간</h2>
              <p className="section-desc">
                제재소에서 공방으로, 공방에서 당신의 거실로. 온그루의 가구는 네 번의 계절을 두 번
                지나고 나서야 완성됩니다.
              </p>
            </div>

            <div className="craft-steps">
              <div className="craft-step reveal">
                <div className="craft-num">壹</div>
                <div className="craft-body">
                  <div>
                    <h3><span>STEP 01 — 목재 선별</span>눈으로 고르지 않고, 결을 읽습니다</h3>
                    <p>
                      공방장이 직접 제재소에 나가 원목을 고릅니다. 옹이의 위치, 나이테의 간격, 결의
                      방향까지 확인해 가구가 될 자리를 미리 정합니다. 선별을 통과하는 목재는 열 그루
                      중 세 그루뿐입니다.
                    </p>
                  </div>
                  <div className="craft-icon" aria-hidden="true">
                    <svg viewBox="0 0 86 86">
                      <circle cx="43" cy="43" r="30" fill="none" stroke="#8A6F52" strokeWidth="2.4" />
                      <circle cx="43" cy="43" r="21" fill="none" stroke="#8A6F52" strokeWidth="1.6" opacity=".7" />
                      <circle cx="43" cy="43" r="12" fill="none" stroke="#8A6F52" strokeWidth="1.4" opacity=".55" />
                      <circle cx="43" cy="43" r="4" fill="#8A6F52" />
                    </svg>
                  </div>
                </div>
              </div>

              <div className="craft-step reveal" data-delay="1">
                <div className="craft-num">貳</div>
                <div className="craft-body">
                  <div>
                    <h3><span>STEP 02 — 자연 건조 24개월</span>바람이 나무를 말릴 때까지 기다립니다</h3>
                    <p>
                      기계 건조로 며칠 만에 끝낼 수도 있습니다. 하지만 급하게 마른 나무는 반드시
                      뒤틀립니다. 온그루는 양평 야적장에서 스물네 달의 자연 건조를 거쳐 함수율 8%에
                      도달한 목재만 작업대에 올립니다.
                    </p>
                  </div>
                  <div className="craft-icon" aria-hidden="true">
                    <svg viewBox="0 0 86 86">
                      <path d="M14 34h34a9 9 0 10-9-11M10 48h48a9 9 0 11-9 11M18 62h26" fill="none" stroke="#77866C" strokeWidth="2.6" strokeLinecap="round" />
                    </svg>
                  </div>
                </div>
              </div>

              <div className="craft-step reveal" data-delay="2">
                <div className="craft-num">參</div>
                <div className="craft-body">
                  <div>
                    <h3><span>STEP 03 — 전통 짜맞춤</span>못과 나사 없이, 나무가 나무를 붙듭니다</h3>
                    <p>
                      주먹장, 장부, 연귀. 조선 목가구에서 이어온 짜맞춤 기법으로 결합부를 깎아
                      맞춥니다. 계절 따라 나무가 숨 쉬며 미세하게 움직여도, 짜임은 오히려 더
                      단단해집니다. 100년을 버티는 구조의 비밀입니다.
                    </p>
                  </div>
                  <div className="craft-icon" aria-hidden="true">
                    <svg viewBox="0 0 86 86">
                      <path d="M16 30h26v10h-12v12h12v10H16V30z" fill="none" stroke="#8A6F52" strokeWidth="2.6" strokeLinejoin="round" />
                      <path d="M70 30H48v10h12v12H48v10h22V30z" fill="none" stroke="#77866C" strokeWidth="2.6" strokeLinejoin="round" opacity=".9" />
                    </svg>
                  </div>
                </div>
              </div>

              <div className="craft-step reveal" data-delay="3">
                <div className="craft-num">肆</div>
                <div className="craft-body">
                  <div>
                    <h3><span>STEP 04 — 천연 오일 마감</span>세 번 바르고, 세 번 말리고, 세 번 문지릅니다</h3>
                    <p>
                      화학 도료 대신 독일산 천연 하드왁스 오일을 씁니다. 사흘에 걸쳐 세 번 얇게 발라
                      나뭇결 사이로 스며들게 하면, 시간이 지날수록 깊어지는 온그루 특유의 은은한 광이
                      완성됩니다.
                    </p>
                  </div>
                  <div className="craft-icon" aria-hidden="true">
                    <svg viewBox="0 0 86 86">
                      <path d="M43 16c10 12 18 22 18 33a18 18 0 11-36 0c0-11 8-21 18-33z" fill="none" stroke="#8A6F52" strokeWidth="2.6" strokeLinejoin="round" />
                      <path d="M36 52a8 8 0 008 8" fill="none" stroke="#77866C" strokeWidth="2.4" strokeLinecap="round" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>

            {/* 공방 이야기 */}
            <div className="atelier reveal">
              <div>
                <p className="section-label" style={{ color: '#AEBB9F' }}>Our Atelier</p>
                <h3>양평 강가의 작은 공방에서<br />스물일곱 해째 나무를 깎습니다</h3>
                <p>
                  1998년, 목수 김한결은 서울의 가구 공장을 그만두고 양평으로 내려왔습니다. 빨리
                  만들라는 말 대신, 제대로 만들자는 말을 하고 싶어서였습니다. 지금 온그루의 작업대
                  앞에는 여섯 명의 목수가 있습니다. 막내가 이곳에서 대패를 잡은 지도 벌써 아홉 해가
                  되었습니다.
                </p>
                <p>
                  우리는 한 달에 마흔 점 이상 만들지 않습니다. 그 이상 만들면, 어느 하나쯤은 우리
                  눈을 거치지 못한 채 공방을 떠나야 하기 때문입니다.
                </p>
                <p className="atelier-sign">
                  온그루 공방 일동 드림
                  <small>GYEONGGI YANGPYEONG · WOODWORKS ATELIER ONGRU</small>
                </p>
              </div>
              <div className="atelier-visual" aria-hidden="true">
                {/* 작업대와 대패 일러스트 */}
                <svg viewBox="0 0 400 300">
                  <defs>
                    <linearGradient id="t09-benchW" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0" stopColor="#C9B393" /><stop offset="1" stopColor="#A98A63" />
                    </linearGradient>
                  </defs>
                  <rect x="30" y="150" width="340" height="22" rx="6" fill="url(#t09-benchW)" />
                  <path d="M34 158h332" stroke="#8A6F52" strokeWidth="1.4" opacity=".55" />
                  <path d="M58 172l-14 92h12l16-92H58zM330 172l16 92h12l-14-92h-14zM120 172l-6 92h11l9-92h-14zM272 172l9 92h11l-6-92h-14z" fill="#8A6F52" />
                  <rect x="52" y="216" width="296" height="10" rx="4" fill="#8A6F52" opacity=".85" />
                  {/* 대패 */}
                  <g>
                    <rect x="150" y="118" width="104" height="30" rx="8" fill="#E0CDA8" />
                    <rect x="184" y="96" width="14" height="30" rx="4" fill="#77866C" />
                    <path d="M150 148l-20 0c8-10 14-12 20-12v12z" fill="#D8C29A" />
                  </g>
                  {/* 대팻밥 */}
                  <path d="M110 142c-8-6-8-14 0-18m-14 16c-6-8-4-16 4-20" fill="none" stroke="#E9DDC2" strokeWidth="2.6" strokeLinecap="round" opacity=".8" />
                  {/* 벽 도구걸이 */}
                  <line x1="60" y1="46" x2="340" y2="46" stroke="#C9B393" strokeWidth="4" strokeLinecap="round" opacity=".7" />
                  <g stroke="#C9B393" strokeWidth="3" strokeLinecap="round" opacity=".85" fill="none">
                    <path d="M96 46v26m-8 0h16m-8 0v14" />
                    <path d="M170 46v20" /><circle cx="170" cy="76" r="9" />
                    <path d="M244 46v30l-8 10m8-10l8 10" />
                    <path d="M312 46v22m-10 2h20v14h-20z" />
                  </g>
                </svg>
              </div>
            </div>
          </div>
        </section>

        {/* ===================== 소재 이야기 ===================== */}
        <section className="section materials" id="t09-materials">
          <div className="container">
            <div className="reveal">
              <p className="section-label">Materials</p>
              <h2 className="section-title">세 가지 나무,<br />세 가지 성격</h2>
              <p className="section-desc">
                온그루는 세 수종만 씁니다. 오래 다뤄본 나무여야 그 성격을 알고, 성격을 알아야 100년을
                견디는 가구를 만들 수 있기 때문입니다.
              </p>
            </div>

            <div className="materials-grid">
              <article className="material-card reveal">
                <div className="material-swatch oak" aria-hidden="true"></div>
                <h3>참나무 · 오크</h3>
                <p className="latin">Quercus — 국산 · 강원 홍천</p>
                <p>
                  호랑이 무늬라 불리는 곧고 힘찬 결. 단단하면서도 가공성이 좋아 의자와 선반처럼
                  하중을 받는 가구의 뼈대가 됩니다. 쓸수록 꿀색으로 깊어집니다.
                </p>
                <div className="material-meta"><span>경도 상</span><span>담황색 → 꿀색</span><span>체어 · 선반</span></div>
              </article>

              <article className="material-card reveal" data-delay="1">
                <div className="material-swatch walnut" aria-hidden="true"></div>
                <h3>호두나무 · 월넛</h3>
                <p className="latin">Juglans nigra — 북미산 · FSC 인증</p>
                <p>
                  초콜릿빛 심재에 물결치는 결. 별도의 착색 없이도 깊은 색을 내는 유일한 나무입니다.
                  공간의 무게중심을 잡아주는 소파와 테이블에 씁니다.
                </p>
                <div className="material-meta"><span>경도 중상</span><span>무착색 다크브라운</span><span>소파 · 테이블</span></div>
              </article>

              <article className="material-card reveal" data-delay="2">
                <div className="material-swatch ash" aria-hidden="true"></div>
                <h3>물푸레나무 · 애쉬</h3>
                <p className="latin">Fraxinus — 국산 · 경북 봉화</p>
                <p>
                  야구방망이를 만드는 나무답게 질기고 탄성이 좋습니다. 밝고 서늘한 결은 조명과
                  벤치처럼 공간을 가볍게 띄우는 가구와 잘 어울립니다.
                </p>
                <div className="material-meta"><span>탄성 상</span><span>밝은 크림베이지</span><span>램프 · 벤치</span></div>
              </article>
            </div>

            <div className="sustain reveal">
              <div className="sustain-item">
                <h4>
                  <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
                    <path d="M9 16s-6-3.4-6-8.2C3 4.6 5.4 3 7.6 4.2c.6.3 1 .7 1.4 1.2.4-.5.8-.9 1.4-1.2C12.6 3 15 4.6 15 7.8 15 12.6 9 16 9 16z" stroke="#59674F" strokeWidth="1.4" strokeLinejoin="round" />
                  </svg>
                  베어낸 만큼 심습니다
                </h4>
                <p>가구 한 점이 팔릴 때마다 홍천 조림지에 묘목 세 그루를 심습니다. 2025년까지 심은 나무가 3만 7천 그루입니다.</p>
              </div>
              <div className="sustain-item">
                <h4>
                  <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
                    <path d="M3 9a6 6 0 019.7-4.7L15 6M15 9a6 6 0 01-9.7 4.7L3 12M15 2.5V6h-3.5M3 15.5V12h3.5" stroke="#59674F" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  자투리까지 다 씁니다
                </h4>
                <p>작업 후 남은 목재는 도마와 소반으로 다시 태어나고, 대팻밥은 지역 농가의 퇴비가 됩니다. 공방 폐목재 매립률 0%.</p>
              </div>
              <div className="sustain-item">
                <h4>
                  <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
                    <path d="M9 1.5l6.5 3v5c0 3.6-2.7 6.2-6.5 7-3.8-.8-6.5-3.4-6.5-7v-5l6.5-3z" stroke="#59674F" strokeWidth="1.4" strokeLinejoin="round" />
                    <path d="M6.2 9l2 2 3.6-3.8" stroke="#59674F" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  10년을 책임집니다
                </h4>
                <p>구조 결합부는 10년 무상 보증. 그 후에도 수리비 실비만 받고 평생 고쳐 드립니다. 버리는 대신 고치는 가구입니다.</p>
              </div>
            </div>
          </div>
        </section>

        {/* ===================== 사회적 증거 ===================== */}
        <section className="section proof" id="t09-reviews">
          <div className="container">
            <div className="stats">
              <div className="stat reveal"><b>27년</b><span>공방의 역사</span></div>
              <div className="stat reveal" data-delay="1"><b>12,400+</b><span>거실로 떠난 가구</span></div>
              <div className="stat reveal" data-delay="2"><b>4.9</b><span>구매 만족도 (5점 만점)</span></div>
              <div className="stat reveal" data-delay="3"><b>68%</b><span>재구매·소개 구매 비율</span></div>
            </div>

            <div className="reveal">
              <p className="section-label">Reviews</p>
              <h2 className="section-title">먼저 들인 분들의 이야기</h2>
              <p className="section-desc">
                이사할 때 가장 먼저 싸는 짐이 온그루 가구라는 말, 우리가 받은 최고의 칭찬입니다.
              </p>
            </div>

            <div className="reviews-grid">
              <article className="review-card reveal">
                <div className="review-stars" aria-label="별점 5점 만점에 5점">★★★★★</div>
                <p className="review-text">
                  결혼하며 들인 고요 라운지체어가 올해로 6년째입니다. 아이가 태어나고 이사를 두 번
                  했는데, <strong>이 의자만은 늘 거실 제일 좋은 자리</strong>에 있어요. 색이 점점
                  깊어지는 게 눈에 보여서, 낡는 게 아니라 익어간다는 말을 실감합니다.
                </p>
                <div className="review-who">
                  <div className="review-avatar a" aria-hidden="true">윤</div>
                  <div><b>윤서정</b><span>서울 마포 · 고요 라운지체어</span></div>
                </div>
              </article>

              <article className="review-card reveal" data-delay="1">
                <div className="review-stars" aria-label="별점 5점 만점에 5점">★★★★★</div>
                <p className="review-text">
                  설치 기사님 두 분이 오셔서 수평까지 잡아주고 가셨어요. 벽 고정, 오일 관리법
                  설명까지 꼼꼼했습니다. 3년 차에 선반 한 칸이 살짝 휘어 연락했더니{' '}
                  <strong>일주일 만에 무상으로 교체</strong>해 주셨고요. 보증이 말뿐이 아닌 브랜드는
                  처음입니다.
                </p>
                <div className="review-who">
                  <div className="review-avatar b" aria-hidden="true">박</div>
                  <div><b>박도현</b><span>세종 · 결 오픈 선반</span></div>
                </div>
              </article>

              <article className="review-card reveal" data-delay="2">
                <div className="review-stars" aria-label="별점 5점 만점에 4.5점">★★★★★</div>
                <p className="review-text">
                  주문 제작이라 8주를 기다렸는데, 중간중간 제작 과정 사진을 보내주셔서 기다림도
                  즐거웠어요. 도착한 소파의 월넛 프레임 결이 사진보다 훨씬 근사합니다.{' '}
                  <strong>공방에 다녀온 나무의 이력 카드</strong>가 함께 온 것도 감동이었어요.
                </p>
                <div className="review-who">
                  <div className="review-avatar c" aria-hidden="true">한</div>
                  <div><b>한지민</b><span>부산 해운대 · 안온 3인 소파</span></div>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* ===================== CTA ===================== */}
        <section className="section cta" id="t09-order">
          <div className="container">
            <div className="cta-box reveal">
              <p className="section-label" style={{ color: '#AEBB9F', justifyContent: 'center', display: 'flex' }}>Begin</p>
              <h2>당신의 거실에 놓일<br />백 년짜리 나무를 골라보세요</h2>
              <p>
                쇼룸 방문이 어려우시면 화상 상담으로 나뭇결을 직접 보여드립니다. 상담 후 제작 여부를
                천천히 정하셔도 됩니다. 재촉하지 않는 것도 공방의 원칙입니다.
              </p>
              <p className="cta-price">
                시그니처 컬렉션 <b>380,000원</b>부터
                <small>주문 제작 6~8주 · 전 제품 무료 설치 배송 · 12개월 무이자 할부</small>
              </p>
              <div className="cta-actions">
                <a className="btn btn-cream" href="#t09-faq">
                  무료 상담 예약하기 <span className="arrow">→</span>
                </a>
                <a className="btn btn-outline" href="#t09-showroom">컬렉션 다시 보기</a>
              </div>
              <div className="cta-foot">
                <span>양평 쇼룸 · 매일 10:00 – 19:00</span>
                <span>상담 전화 031-770-1998</span>
                <span>예약 취소 수수료 없음</span>
              </div>
            </div>
          </div>
        </section>

        {/* ===================== FAQ · 배송/설치 안내 ===================== */}
        <section className="section faq" id="t09-faq">
          <div className="container">
            <div className="reveal" style={{ textAlign: 'center' }}>
              <p className="section-label" style={{ justifyContent: 'center', display: 'inline-flex' }}>
                Delivery &amp; Care
              </p>
              <h2 className="section-title">배송·설치, 이런 점이 궁금하셨죠</h2>
              <p className="section-desc" style={{ marginInline: 'auto' }}>
                가구는 사는 것보다 들이는 과정이 더 중요합니다. 자주 받는 질문을 정리했습니다.
              </p>
            </div>

            <div className="faq-wrap">
              {FAQ_ITEMS.map((item, i) => (
                /* reveal 래퍼: IntersectionObserver가 붙인 is-visible 클래스가
                   React의 동적 className 재렌더링에 지워지지 않도록 분리 */
                <div className="reveal" data-delay={i % 3 || undefined} key={item.q}>
                  <div className={openFaq === i ? 'faq-item is-open' : 'faq-item'}>
                    <button
                      className="faq-q"
                      type="button"
                      aria-expanded={openFaq === i}
                      onClick={() => toggleFaq(i)}
                    >
                      <span>{item.q}</span>
                      <Chevron />
                    </button>
                    <div
                      className="faq-a"
                      ref={(el) => {
                        faqPanelRefs.current[i] = el;
                      }}
                    >
                      <div className="faq-a-inner">{item.a}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* ===================== 푸터 ===================== */}
      <footer className="footer">
        <div className="container">
          <div className="footer-top">
            <div className="footer-brand">
              <span className="mark">온그루</span>
              <span className="roman">ONGRU WOODWORKS</span>
              <p>
                나무의 시간을 담는 가구. 경기도 양평의 공방에서 여섯 목수가 한 달에 마흔 점만
                만듭니다.
              </p>
            </div>
            <div className="footer-col">
              <h4>컬렉션</h4>
              <a href="#t09-showroom">라운지체어</a>
              <a href="#t09-showroom">소파 · 벤치</a>
              <a href="#t09-showroom">테이블 · 선반</a>
              <a href="#t09-showroom">조명</a>
            </div>
            <div className="footer-col">
              <h4>공방</h4>
              <a href="#t09-craft">장인정신</a>
              <a href="#t09-materials">소재 이야기</a>
              <a href="#t09-reviews">고객 후기</a>
              <a href="#t09-faq">배송·설치 안내</a>
            </div>
            <div className="footer-col">
              <h4>문의</h4>
              <a href="#t09-order">상담 예약</a>
              <a href="tel:031-770-1998">031-770-1998</a>
              <a href="mailto:hello@ongru.kr">hello@ongru.kr</a>
              <a href="#t09-order">경기 양평군 강하면 강남로 1998</a>
            </div>
          </div>
          <div className="footer-bottom">
            <p>© 2026 온그루 우드웍스. 본 페이지는 포트폴리오용 템플릿으로, 등장하는 브랜드와 정보는 가상입니다.</p>
            <p>
              <a href="#t09-top">이용약관</a>
              <a href="#t09-top">개인정보처리방침</a>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
