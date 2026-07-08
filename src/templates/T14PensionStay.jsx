// 템플릿 14: 여운재(餘韻齋) — 자연 속 독채 펜션/스테이 랜딩페이지 · 미니멀 내추럴 · 메인 컬러 #fbfaf7(화이트) + #8a9b84(세이지 그린)
import { useState, useEffect, useRef } from 'react';

export const meta = {
  id: '14',
  name: '독채 펜션·스테이',
  brand: '여운재',
  category: '외식·숙박·여행',
  color: 'linear-gradient(135deg,#fbfaf7 0%,#dde4d8 45%,#8a9b84 100%)',
  concept: '화이트+세이지 그린, 산 능선 SVG 파노라마와 사계절 서사의 미니멀 내추럴 독채 스테이',
};

export default function T14PensionStay() {
  const rootRef = useRef(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [showTop, setShowTop] = useState(false);
  const [openFaq, setOpenFaq] = useState(-1);

  /* ---------- 스크롤: 헤더 상태 · 맨 위로 버튼 · 히어로 패럴랙스 ---------- */
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const heroInner = root.querySelector('.hero-inner');
    const heroSun = root.querySelector('.hero-sun');
    const ridgeFar = root.querySelector('.ridge--far');
    const ridgeMid = root.querySelector('.ridge--mid');
    let ticking = false;

    const onScroll = () => {
      const y = window.scrollY || document.documentElement.scrollTop;
      setScrolled(y > 24);
      setShowTop(y > 700);
      if (reduce || ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const yy = window.scrollY || 0;
        if (yy < window.innerHeight * 1.2) {
          if (heroInner) heroInner.style.transform = 'translateY(' + yy * 0.18 + 'px)';
          if (heroSun) heroSun.style.translate = '0 ' + yy * 0.12 + 'px';
          if (ridgeFar) ridgeFar.style.translate = '0 ' + yy * 0.06 + 'px';
          if (ridgeMid) ridgeMid.style.translate = '0 ' + yy * 0.03 + 'px';
        }
        ticking = false;
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  /* ---------- IntersectionObserver 스크롤 등장 ---------- */
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const targets = root.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window) || reduce) {
      targets.forEach((el) => el.classList.add('is-in'));
      return;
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
      { threshold: 0.14, rootMargin: '0px 0px -6% 0px' }
    );
    targets.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  /* ---------- 모바일 메뉴: 바디 스크롤 잠금 · ESC · 리사이즈 시 닫기 ---------- */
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

  /* ---------- 부드러운 앵커 스크롤 (고정 헤더 보정) ---------- */
  const goTo = (e, id) => {
    e.preventDefault();
    setMenuOpen(false);
    const root = rootRef.current;
    const target = root && root.querySelector(id);
    if (!target) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const top = target.getBoundingClientRect().top + window.scrollY - 64;
    window.scrollTo({ top, behavior: reduce ? 'auto' : 'smooth' });
  };

  const scrollTop = () => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
  };

  const toggleFaq = (i) => setOpenFaq((cur) => (cur === i ? -1 : i));

  const faqs = [
    {
      q: '바베큐나 취사가 가능한가요?',
      a: '네. 툇마루 옆 야외 그릴에서 바베큐가 가능하며, 숯과 그릴 세트는 33,000원에 준비해 드립니다. 실내 주방에는 인덕션·기본 조미료·조리도구가 갖춰져 있어 간단한 취사도 가능합니다. 다만 냄새가 강한 요리(생선구이 등)는 실내에서 삼가 주세요.',
    },
    {
      q: '아이나 반려동물과 함께 갈 수 있나요?',
      a: '만 7세 이상의 어린이는 인원 기준 내에서 함께 머무실 수 있습니다. 마당에 얕은 개울이 있어 영유아 동반은 권해 드리지 않습니다. 반려동물은 10kg 이하 1마리까지 사전 협의 후 가능하며, 동반 요금 33,000원과 매너 서약서 작성이 필요합니다.',
    },
    {
      q: '조식 바구니는 어떻게 제공되나요?',
      a: "아침 8시, 현관 앞 나무 상자에 조용히 두고 갑니다. 마을 빵집의 캄파뉴, 수프, 계절 과일, 스페셜티 원두가 담깁니다. 못 드시는 재료가 있다면 체크인 전날까지 카카오톡 채널로 알려주세요.",
    },
    {
      q: '취소 및 환불 규정이 궁금합니다.',
      a: '체크인 10일 전까지 100% 환불, 7일 전 70%, 5일 전 50%, 3일 전부터는 환불이 어렵습니다. 천재지변(폭설·태풍 등)으로 진입로 통행이 불가한 경우에는 전액 환불 또는 일정 변경으로 안내드립니다.',
    },
    {
      q: '주변에 편의시설이 있나요?',
      a: '차로 10분 거리에 하나로마트와 편의점, 15분 거리에 막국수·화로구이 등 현지 식당이 있습니다. 골짜기 안에는 아무것도 없습니다 — 그게 여운재의 가장 큰 편의시설이라고 생각합니다. 장은 미리 봐서 들어오시길 권합니다.',
    },
  ];

  return (
    <div className="t14" ref={rootRef}>
      <style>{`
@import url('https://fonts.googleapis.com/css2?family=Gowun+Batang:wght@400;700&display=swap');

/* ==========================================================
   0. 디자인 토큰 — 여백 시스템 · 타이포 스케일 · 컬러 팔레트
   ========================================================== */
.t14{
  /* 컬러 — 화이트 + 세이지 그린 미니멀 내추럴 */
  --paper:      #fbfaf7;
  --paper-soft: #f4f2ec;
  --paper-deep: #ecebe2;
  --sage:       #8a9b84;
  --sage-soft:  #b7c4b0;
  --sage-mist:  #dde4d8;
  --sage-deep:  #5d6e57;
  --pine:       #3f4d3a;
  --ink:        #2e332c;
  --ink-soft:   #565e51;
  --line:       #e2e0d6;
  /* 계절 변주 */
  --spring: #a8b98d; --spring-bg:#f5f7ee;
  --summer: #6f8a6b; --summer-bg:#eef4ec;
  --autumn: #b08a5e; --autumn-bg:#f8f2e9;
  --winter: #8b98a3; --winter-bg:#f0f3f5;
  /* 타이포 스케일 (1.25 modular) */
  --fs-xs: .8125rem; --fs-sm:.9375rem; --fs-base:1.0625rem;
  --fs-md:1.25rem; --fs-lg:1.625rem; --fs-xl:2.125rem;
  --fs-2xl:2.75rem; --fs-3xl:3.5rem;
  /* 여백 시스템 (8pt 기반) */
  --sp-1:.5rem; --sp-2:1rem; --sp-3:1.5rem; --sp-4:2rem;
  --sp-5:3rem; --sp-6:4.5rem; --sp-7:6.5rem; --sp-8:9rem;
  --radius:1.25rem; --radius-lg:2rem;
  --font-sans:"Pretendard Variable",Pretendard,-apple-system,BlinkMacSystemFont,"Apple SD Gothic Neo","Malgun Gothic",system-ui,sans-serif;
  --font-serif:"Gowun Batang","Nanum Myeongjo",AppleMyungjo,Batang,serif;
  --ease-out:cubic-bezier(.22,.61,.36,1);

  font-family:var(--font-sans);
  font-size:var(--fs-base);
  line-height:1.75;
  letter-spacing:-.01em;
  color:var(--ink);
  background:var(--paper);
  overflow-x:hidden;
  word-break:keep-all;
}
.t14, .t14 *, .t14 *::before, .t14 *::after{box-sizing:border-box;margin:0;padding:0}
.t14 img, .t14 svg{max-width:100%;display:block}
.t14 a{color:inherit;text-decoration:none}
.t14 button{font:inherit;color:inherit;background:none;border:0;cursor:pointer}
.t14 ul, .t14 ol{list-style:none}
.t14 ::selection{background:var(--sage-mist);color:var(--pine)}

.t14 .serif{font-family:var(--font-serif)}
.t14 .container{width:min(1140px,calc(100% - 3rem));margin-inline:auto}
.t14 .container--narrow{width:min(760px,calc(100% - 3rem));margin-inline:auto}

/* 섹션 공통 리듬 */
.t14 .section{padding-block:var(--sp-7)}
.t14 .section-head{margin-bottom:var(--sp-6);text-align:center}
.t14 .eyebrow{
  display:inline-flex;align-items:center;gap:.6em;
  font-size:var(--fs-xs);font-weight:600;letter-spacing:.32em;
  color:var(--sage-deep);text-transform:uppercase;
  margin-bottom:var(--sp-2);
}
.t14 .eyebrow::before, .t14 .eyebrow::after{content:"";width:2rem;height:1px;background:var(--sage-soft)}
.t14 .section-title{
  font-family:var(--font-serif);
  font-size:clamp(var(--fs-xl),4.5vw,var(--fs-2xl));
  font-weight:700;line-height:1.35;color:var(--pine);
}
.t14 .section-sub{margin-top:var(--sp-2);color:var(--ink-soft);font-size:var(--fs-md);line-height:1.7}

/* 스크롤 등장 애니메이션 */
.t14 .reveal{opacity:0;transform:translateY(28px);transition:opacity .9s var(--ease-out),transform .9s var(--ease-out)}
.t14 .reveal.is-in{opacity:1;transform:none}
.t14 .reveal[data-delay="1"]{transition-delay:.12s}
.t14 .reveal[data-delay="2"]{transition-delay:.24s}
.t14 .reveal[data-delay="3"]{transition-delay:.36s}
.t14 .reveal[data-delay="4"]{transition-delay:.48s}

/* ==========================================================
   1. 헤더 / 내비게이션
   ========================================================== */
.t14 .header{
  position:fixed;inset:0 0 auto 0;z-index:100;
  transition:background .4s,box-shadow .4s,backdrop-filter .4s;
}
.t14 .header.is-scrolled{
  background:rgba(251,250,247,.88);
  backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);
  box-shadow:0 1px 0 var(--line);
}
.t14 .nav{
  display:flex;align-items:center;justify-content:space-between;
  height:4.5rem;
}
.t14 .brand{display:flex;align-items:baseline;gap:.55rem}
.t14 .brand-name{font-family:var(--font-serif);font-size:1.35rem;font-weight:700;color:var(--pine);letter-spacing:.06em}
.t14 .brand-hanja{font-size:var(--fs-xs);color:var(--sage-deep);letter-spacing:.28em}
.t14 .nav-links{display:flex;gap:var(--sp-4);align-items:center}
.t14 .nav-links a{
  font-size:var(--fs-sm);font-weight:500;color:var(--ink-soft);
  position:relative;padding:.25rem 0;transition:color .25s;
}
.t14 .nav-links a::after{
  content:"";position:absolute;left:0;bottom:0;width:100%;height:1px;
  background:var(--sage-deep);transform:scaleX(0);transform-origin:right;
  transition:transform .35s var(--ease-out);
}
.t14 .nav-links a:hover{color:var(--pine)}
.t14 .nav-links a:hover::after{transform:scaleX(1);transform-origin:left}
.t14 .nav-cta{
  font-size:var(--fs-sm);font-weight:600;color:var(--paper) !important;
  background:var(--sage-deep);padding:.55rem 1.4rem;border-radius:999px;
  transition:background .3s,transform .3s;
}
.t14 .nav-cta::after{display:none}
.t14 .nav-cta:hover{background:var(--pine);transform:translateY(-2px)}
.t14 .hamburger{
  display:none;width:2.75rem;height:2.75rem;border-radius:.75rem;
  flex-direction:column;align-items:center;justify-content:center;gap:6px;
}
.t14 .hamburger span{
  width:1.4rem;height:2px;background:var(--pine);border-radius:2px;
  transition:transform .35s var(--ease-out),opacity .25s;
}
.t14 .hamburger[aria-expanded="true"] span:nth-child(1){transform:translateY(8px) rotate(45deg)}
.t14 .hamburger[aria-expanded="true"] span:nth-child(2){opacity:0}
.t14 .hamburger[aria-expanded="true"] span:nth-child(3){transform:translateY(-8px) rotate(-45deg)}

.t14 .mobile-menu{
  position:fixed;inset:0;z-index:99;background:var(--paper);
  display:flex;flex-direction:column;align-items:center;justify-content:center;gap:var(--sp-3);
  opacity:0;visibility:hidden;transition:opacity .4s var(--ease-out),visibility .4s;
}
.t14 .mobile-menu.is-open{opacity:1;visibility:visible}
.t14 .mobile-menu a{
  font-family:var(--font-serif);font-size:var(--fs-lg);color:var(--pine);
  opacity:0;transform:translateY(14px);
  transition:opacity .5s var(--ease-out),transform .5s var(--ease-out);
}
.t14 .mobile-menu.is-open a{opacity:1;transform:none}
.t14 .mobile-menu.is-open a:nth-child(1){transition-delay:.08s}
.t14 .mobile-menu.is-open a:nth-child(2){transition-delay:.14s}
.t14 .mobile-menu.is-open a:nth-child(3){transition-delay:.2s}
.t14 .mobile-menu.is-open a:nth-child(4){transition-delay:.26s}
.t14 .mobile-menu.is-open a:nth-child(5){transition-delay:.32s}
.t14 .mobile-menu.is-open a:nth-child(6){transition-delay:.38s}
.t14 .mobile-menu.is-open a:nth-child(7){transition-delay:.44s}

/* ==========================================================
   2. 히어로 — 산 능선 파노라마 + 안개 모션
   ========================================================== */
.t14 .hero{
  position:relative;min-height:100svh;
  display:flex;flex-direction:column;justify-content:center;align-items:center;
  text-align:center;overflow:hidden;
  background:linear-gradient(180deg,#f6f7f1 0%,#eef1e7 46%,#e3e8db 100%);
  padding:7rem 1.5rem 0;
}
.t14 .hero-sky{
  position:absolute;inset:0;pointer-events:none;
  background:
    radial-gradient(ellipse 60% 42% at 72% 26%,rgba(255,253,244,.9),transparent 70%),
    radial-gradient(ellipse 80% 55% at 30% 18%,rgba(251,250,247,.55),transparent 72%);
}
.t14 .hero-sun{
  position:absolute;top:16%;right:20%;width:clamp(70px,9vw,120px);aspect-ratio:1;
  border-radius:50%;
  background:radial-gradient(circle,#fdfbef 0%,#f4f1de 55%,transparent 72%);
  box-shadow:0 0 90px 50px rgba(244,241,222,.65);
  animation:t14-sun-breathe 9s ease-in-out infinite;
}
@keyframes t14-sun-breathe{
  0%,100%{transform:scale(1);opacity:.9}
  50%{transform:scale(1.07);opacity:1}
}
.t14 .hero-ridges{position:absolute;inset:auto 0 0 0;height:62%;pointer-events:none}
.t14 .hero-ridges svg{position:absolute;bottom:0;left:50%;transform:translateX(-50%);width:max(160%,1600px);height:100%}
.t14 .ridge{will-change:transform}
.t14 .ridge--far{animation:t14-ridge-drift 46s ease-in-out infinite alternate}
.t14 .ridge--mid{animation:t14-ridge-drift 34s ease-in-out infinite alternate-reverse}
.t14 .ridge--near{animation:t14-ridge-drift 26s ease-in-out infinite alternate}
@keyframes t14-ridge-drift{from{transform:translateX(-1.2%)}to{transform:translateX(1.2%)}}
.t14 .mist{
  position:absolute;height:22%;width:70%;border-radius:50%;
  background:radial-gradient(ellipse,rgba(251,250,247,.85),transparent 68%);
  filter:blur(6px);pointer-events:none;
}
.t14 .mist--1{bottom:34%;left:-16%;animation:t14-mist-flow 30s linear infinite}
.t14 .mist--2{bottom:22%;left:24%;width:88%;animation:t14-mist-flow 40s linear infinite reverse;opacity:.8}
.t14 .mist--3{bottom:10%;left:-30%;width:96%;animation:t14-mist-flow 52s linear infinite;opacity:.65}
@keyframes t14-mist-flow{
  0%{transform:translateX(-8%)}
  50%{transform:translateX(10%)}
  100%{transform:translateX(-8%)}
}
.t14 .hero-inner{position:relative;z-index:2;max-width:46rem}
.t14 .hero-eyebrow{
  font-size:var(--fs-sm);letter-spacing:.5em;color:var(--sage-deep);
  font-weight:500;margin-bottom:var(--sp-3);text-indent:.5em;
}
.t14 .hero-title{
  font-family:var(--font-serif);font-weight:700;color:var(--pine);
  font-size:clamp(2.4rem,7vw,var(--fs-3xl));line-height:1.35;
  margin-bottom:var(--sp-3);
}
.t14 .hero-title em{font-style:normal;color:var(--sage-deep)}
.t14 .hero-desc{
  color:var(--ink-soft);font-size:clamp(var(--fs-base),2.2vw,var(--fs-md));
  line-height:1.9;margin-bottom:var(--sp-5);
}
.t14 .hero-actions{display:flex;gap:var(--sp-2);justify-content:center;flex-wrap:wrap}
.t14 .btn{
  display:inline-flex;align-items:center;gap:.6em;
  padding:.95rem 2.2rem;border-radius:999px;font-weight:600;font-size:var(--fs-sm);
  transition:transform .3s var(--ease-out),box-shadow .3s,background .3s,color .3s;
}
.t14 .btn--solid{background:var(--pine);color:var(--paper)}
.t14 .btn--solid:hover{background:var(--sage-deep);transform:translateY(-3px);box-shadow:0 14px 30px -14px rgba(63,77,58,.55)}
.t14 .btn--ghost{border:1px solid var(--sage);color:var(--sage-deep);background:rgba(251,250,247,.6)}
.t14 .btn--ghost:hover{background:var(--paper);border-color:var(--sage-deep);transform:translateY(-3px)}
.t14 .hero-fade-item{opacity:0;transform:translateY(24px);animation:t14-hero-in 1.1s var(--ease-out) forwards}
.t14 .hero-fade-item:nth-child(1){animation-delay:.15s}
.t14 .hero-fade-item:nth-child(2){animation-delay:.35s}
.t14 .hero-fade-item:nth-child(3){animation-delay:.55s}
.t14 .hero-fade-item:nth-child(4){animation-delay:.75s}
@keyframes t14-hero-in{to{opacity:1;transform:none}}
.t14 .scroll-hint{
  position:absolute;bottom:2.2rem;left:50%;transform:translateX(-50%);z-index:2;
  display:flex;flex-direction:column;align-items:center;gap:.5rem;
  color:var(--sage-deep);font-size:var(--fs-xs);letter-spacing:.3em;text-indent:.3em;
}
.t14 .scroll-hint::after{
  content:"";width:1px;height:3rem;
  background:linear-gradient(var(--sage-deep),transparent);
  animation:t14-hint-drop 2.2s ease-in-out infinite;
}
@keyframes t14-hint-drop{0%{transform:scaleY(0);transform-origin:top}45%{transform:scaleY(1);transform-origin:top}55%{transform:scaleY(1);transform-origin:bottom}100%{transform:scaleY(0);transform-origin:bottom}}

/* 섹션 구분 능선 디바이더 */
.t14 .divider{display:block;width:100%;height:clamp(56px,8vw,110px)}
.t14 .divider svg{width:100%;height:100%;display:block}

/* ==========================================================
   3. 소개 섹션
   ========================================================== */
.t14 .about{background:var(--paper)}
.t14 .about-grid{
  display:grid;grid-template-columns:1.05fr .95fr;gap:var(--sp-6);align-items:center;
}
.t14 .about-copy .section-title{text-align:left}
.t14 .about-copy .eyebrow{margin-bottom:var(--sp-2)}
.t14 .about-copy p{color:var(--ink-soft);margin-top:var(--sp-3);line-height:1.95}
.t14 .about-copy strong{color:var(--pine);font-weight:600}
.t14 .about-visual{position:relative}
.t14 .about-frame{
  border-radius:var(--radius-lg);overflow:hidden;
  box-shadow:0 30px 60px -30px rgba(63,77,58,.35);
  aspect-ratio:4/5;position:relative;
  background:linear-gradient(180deg,#f1f3ea 0%,#e6ebde 55%,#d8e0cf 100%);
}
.t14 .about-frame svg{position:absolute;inset:0;width:100%;height:100%}
.t14 .about-badge{
  position:absolute;left:-1.25rem;bottom:2rem;
  background:var(--paper);border:1px solid var(--line);border-radius:var(--radius);
  padding:1.1rem 1.5rem;box-shadow:0 18px 40px -20px rgba(46,51,44,.25);
}
.t14 .about-badge .num{font-family:var(--font-serif);font-size:var(--fs-lg);font-weight:700;color:var(--pine)}
.t14 .about-badge .label{font-size:var(--fs-xs);color:var(--ink-soft);letter-spacing:.08em}
.t14 .about-keys{
  margin-top:var(--sp-4);display:grid;grid-template-columns:repeat(3,1fr);gap:var(--sp-2);
}
.t14 .about-key{border-top:1px solid var(--line);padding-top:var(--sp-2)}
.t14 .about-key dt{font-size:var(--fs-xs);letter-spacing:.18em;color:var(--sage-deep);font-weight:600;margin-bottom:.35rem}
.t14 .about-key dd{font-family:var(--font-serif);font-size:var(--fs-md);color:var(--pine);font-weight:700}

/* ==========================================================
   4. 사계절 섹션 — 계절별 컬러 변주
   ========================================================== */
.t14 .seasons{background:var(--paper-soft)}
.t14 .season-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:var(--sp-3)}
.t14 .season-card{
  --accent:var(--sage);--bg:var(--paper);
  background:var(--bg);border-radius:var(--radius-lg);
  padding:var(--sp-4) var(--sp-3) var(--sp-4);
  border:1px solid var(--line);
  display:flex;flex-direction:column;gap:var(--sp-2);
  transition:transform .45s var(--ease-out),box-shadow .45s;
  position:relative;overflow:hidden;
}
.t14 .season-card:hover{transform:translateY(-8px);box-shadow:0 26px 48px -26px rgba(46,51,44,.3)}
.t14 .season-card--spring{--accent:var(--spring);--bg:var(--spring-bg)}
.t14 .season-card--summer{--accent:var(--summer);--bg:var(--summer-bg)}
.t14 .season-card--autumn{--accent:var(--autumn);--bg:var(--autumn-bg)}
.t14 .season-card--winter{--accent:var(--winter);--bg:var(--winter-bg)}
.t14 .season-visual{
  aspect-ratio:1/1;border-radius:var(--radius);overflow:hidden;position:relative;
  background:linear-gradient(180deg,rgba(255,255,255,.7),transparent),var(--accent);
}
.t14 .season-visual svg{position:absolute;inset:0;width:100%;height:100%;transition:transform .8s var(--ease-out)}
.t14 .season-card:hover .season-visual svg{transform:scale(1.06)}
.t14 .season-ko{
  font-family:var(--font-serif);font-size:var(--fs-lg);font-weight:700;color:var(--pine);
  display:flex;align-items:baseline;gap:.5em;
}
.t14 .season-ko small{font-size:var(--fs-xs);letter-spacing:.3em;color:var(--accent);font-family:var(--font-sans);font-weight:600;filter:brightness(.72)}
.t14 .season-copy{font-size:var(--fs-sm);color:var(--ink-soft);line-height:1.85}
.t14 .season-tag{
  margin-top:auto;align-self:flex-start;
  font-size:var(--fs-xs);font-weight:600;letter-spacing:.06em;
  padding:.3rem .9rem;border-radius:999px;
  color:var(--pine);background:rgba(255,255,255,.75);border:1px solid var(--line);
}

/* ==========================================================
   5. 세로 스토리텔링 — 도착 → 저녁 → 아침
   ========================================================== */
.t14 .story{background:var(--paper);position:relative}
.t14 .story-track{position:relative;max-width:820px;margin-inline:auto}
.t14 .story-line{
  position:absolute;left:50%;top:0;bottom:0;width:1px;
  background:linear-gradient(var(--sage-mist),var(--sage),var(--sage-mist));
  transform:translateX(-50%);
}
.t14 .story-step{
  position:relative;display:grid;grid-template-columns:1fr 1fr;
  gap:var(--sp-5);align-items:center;padding-block:var(--sp-6);
}
.t14 .story-step:first-of-type{padding-top:var(--sp-2)}
.t14 .story-dot{
  position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);
  width:3.4rem;height:3.4rem;border-radius:50%;
  background:var(--paper);border:1px solid var(--sage);
  display:flex;align-items:center;justify-content:center;
  font-family:var(--font-serif);font-weight:700;color:var(--sage-deep);
  box-shadow:0 0 0 8px var(--paper);z-index:2;font-size:var(--fs-sm);
}
.t14 .story-visual{
  aspect-ratio:4/3;border-radius:var(--radius-lg);overflow:hidden;position:relative;
  border:1px solid var(--line);
}
.t14 .story-visual svg{position:absolute;inset:0;width:100%;height:100%}
.t14 .story-copy .time{
  font-size:var(--fs-xs);letter-spacing:.34em;color:var(--sage-deep);font-weight:600;
  margin-bottom:var(--sp-1);display:block;
}
.t14 .story-copy h3{
  font-family:var(--font-serif);font-size:clamp(var(--fs-lg),3vw,var(--fs-xl));
  color:var(--pine);line-height:1.45;margin-bottom:var(--sp-2);font-weight:700;
}
.t14 .story-copy p{color:var(--ink-soft);line-height:1.95;font-size:var(--fs-sm)}
.t14 .story-step:nth-child(even) .story-visual{order:2}
.t14 .story-step:nth-child(even) .story-copy{order:1;text-align:right}

/* ==========================================================
   6. 공간 안내
   ========================================================== */
.t14 .spaces{background:var(--paper-deep)}
.t14 .space-grid{display:grid;grid-template-columns:repeat(2,1fr);gap:var(--sp-3)}
.t14 .space-card{
  background:var(--paper);border-radius:var(--radius-lg);overflow:hidden;
  border:1px solid var(--line);display:flex;flex-direction:column;
  transition:transform .45s var(--ease-out),box-shadow .45s;
}
.t14 .space-card:hover{transform:translateY(-6px);box-shadow:0 24px 44px -24px rgba(46,51,44,.28)}
.t14 .space-visual{aspect-ratio:16/9;position:relative;overflow:hidden}
.t14 .space-visual svg{position:absolute;inset:0;width:100%;height:100%;transition:transform .8s var(--ease-out)}
.t14 .space-card:hover .space-visual svg{transform:scale(1.05)}
.t14 .space-body{padding:var(--sp-3) var(--sp-4) var(--sp-4)}
.t14 .space-body h3{
  font-family:var(--font-serif);font-size:var(--fs-md);font-weight:700;color:var(--pine);
  display:flex;align-items:center;gap:.6em;margin-bottom:.6rem;
}
.t14 .space-body h3 small{font-size:var(--fs-xs);color:var(--sage-deep);letter-spacing:.14em;font-family:var(--font-sans);font-weight:600}
.t14 .space-body p{font-size:var(--fs-sm);color:var(--ink-soft);line-height:1.85}
.t14 .space-meta{
  margin-top:var(--sp-5);
  display:grid;grid-template-columns:repeat(4,1fr);gap:var(--sp-2);
  background:var(--paper);border:1px solid var(--line);border-radius:var(--radius-lg);
  padding:var(--sp-4);
}
.t14 .space-meta-item{text-align:center;padding-inline:var(--sp-1)}
.t14 .space-meta-item + .space-meta-item{border-left:1px solid var(--line)}
.t14 .space-meta-item .icon{color:var(--sage-deep);margin-bottom:.5rem;display:inline-flex}
.t14 .space-meta-item .val{font-family:var(--font-serif);font-weight:700;color:var(--pine);font-size:var(--fs-md)}
.t14 .space-meta-item .cap{font-size:var(--fs-xs);color:var(--ink-soft);margin-top:.15rem}

/* ==========================================================
   7. 후기
   ========================================================== */
.t14 .reviews{background:var(--paper)}
.t14 .review-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:var(--sp-3)}
.t14 .review-card{
  background:var(--paper-soft);border:1px solid var(--line);border-radius:var(--radius-lg);
  padding:var(--sp-4);display:flex;flex-direction:column;gap:var(--sp-2);
  transition:transform .4s var(--ease-out),box-shadow .4s;
}
.t14 .review-card:hover{transform:translateY(-6px);box-shadow:0 22px 40px -24px rgba(46,51,44,.25)}
.t14 .review-stars{color:var(--sage-deep);letter-spacing:.2em;font-size:var(--fs-sm)}
.t14 .review-quote{
  font-family:var(--font-serif);color:var(--ink);line-height:1.9;font-size:var(--fs-sm);
  flex:1;
}
.t14 .review-quote::before{content:"\\201C";color:var(--sage);font-size:1.4em;line-height:0;margin-right:.1em}
.t14 .review-quote::after{content:"\\201D";color:var(--sage);font-size:1.4em;line-height:0;margin-left:.1em}
.t14 .review-meta{display:flex;align-items:center;gap:.8rem;border-top:1px solid var(--line);padding-top:var(--sp-2)}
.t14 .review-avatar{
  width:2.6rem;height:2.6rem;border-radius:50%;
  display:flex;align-items:center;justify-content:center;
  font-family:var(--font-serif);font-weight:700;color:var(--paper);
  background:linear-gradient(145deg,var(--sage),var(--sage-deep));font-size:var(--fs-sm);
}
.t14 .review-meta .name{font-weight:600;font-size:var(--fs-sm);color:var(--ink)}
.t14 .review-meta .date{font-size:var(--fs-xs);color:var(--ink-soft)}

/* ==========================================================
   8. 예약 CTA
   ========================================================== */
.t14 .booking{
  position:relative;overflow:hidden;
  background:linear-gradient(180deg,var(--pine) 0%,#35422f 100%);
  color:var(--paper);
}
.t14 .booking-ridge{position:absolute;inset:auto 0 0 0;opacity:.16;pointer-events:none}
.t14 .booking-inner{position:relative;z-index:1;text-align:center;padding-block:var(--sp-7)}
.t14 .booking .eyebrow{color:var(--sage-soft)}
.t14 .booking .eyebrow::before, .t14 .booking .eyebrow::after{background:rgba(183,196,176,.5)}
.t14 .booking-title{
  font-family:var(--font-serif);font-size:clamp(var(--fs-xl),4.5vw,var(--fs-2xl));
  font-weight:700;line-height:1.4;color:#f6f5ee;
}
.t14 .booking-desc{color:#c9d2c2;margin-top:var(--sp-2);font-size:var(--fs-md)}
.t14 .booking-info{
  display:flex;justify-content:center;gap:var(--sp-4);flex-wrap:wrap;
  margin-block:var(--sp-5);
}
.t14 .booking-cell{min-width:11rem;padding:var(--sp-3);border:1px solid rgba(183,196,176,.35);border-radius:var(--radius)}
.t14 .booking-cell .cap{font-size:var(--fs-xs);letter-spacing:.24em;color:var(--sage-soft);margin-bottom:.4rem}
.t14 .booking-cell .val{font-family:var(--font-serif);font-size:var(--fs-lg);font-weight:700;color:#f6f5ee}
.t14 .booking-cell .sub{font-size:var(--fs-xs);color:#a9b6a1;margin-top:.2rem}
.t14 .btn--paper{background:var(--paper);color:var(--pine)}
.t14 .btn--paper:hover{background:#fff;transform:translateY(-3px);box-shadow:0 16px 34px -14px rgba(0,0,0,.4)}
.t14 .booking-note{margin-top:var(--sp-3);font-size:var(--fs-xs);color:#a9b6a1;letter-spacing:.04em}

/* ==========================================================
   9. 위치 · 오시는 길
   ========================================================== */
.t14 .location{background:var(--paper)}
.t14 .location-grid{display:grid;grid-template-columns:1fr 1fr;gap:var(--sp-6);align-items:center}
.t14 .map-frame{
  aspect-ratio:1/1;border-radius:var(--radius-lg);overflow:hidden;position:relative;
  border:1px solid var(--line);background:#f0f2ea;
}
.t14 .map-frame svg{position:absolute;inset:0;width:100%;height:100%}
.t14 .location-copy .section-title{text-align:left}
.t14 .location-list{margin-top:var(--sp-4);display:flex;flex-direction:column;gap:var(--sp-3)}
.t14 .location-item{display:flex;gap:var(--sp-2);align-items:flex-start}
.t14 .location-item .ico{
  flex:none;width:2.6rem;height:2.6rem;border-radius:.9rem;
  background:var(--sage-mist);color:var(--sage-deep);
  display:flex;align-items:center;justify-content:center;
}
.t14 .location-item h4{font-size:var(--fs-sm);font-weight:700;color:var(--pine);margin-bottom:.2rem}
.t14 .location-item p{font-size:var(--fs-sm);color:var(--ink-soft);line-height:1.8}

/* ==========================================================
   10. FAQ 아코디언
   ========================================================== */
.t14 .faq{background:var(--paper-soft)}
.t14 .faq-list{display:flex;flex-direction:column;gap:var(--sp-2)}
.t14 .faq-item{
  background:var(--paper);border:1px solid var(--line);border-radius:var(--radius);
  overflow:hidden;transition:box-shadow .3s;
}
.t14 .faq-item.is-open{box-shadow:0 14px 30px -18px rgba(46,51,44,.2)}
.t14 .faq-q{
  width:100%;display:flex;align-items:center;justify-content:space-between;gap:var(--sp-2);
  padding:var(--sp-3) var(--sp-4);text-align:left;
  font-weight:600;font-size:var(--fs-base);color:var(--pine);
}
.t14 .faq-q .marker{
  flex:none;width:1.8rem;height:1.8rem;border-radius:50%;
  border:1px solid var(--sage);color:var(--sage-deep);
  display:flex;align-items:center;justify-content:center;position:relative;
  transition:background .3s,transform .45s var(--ease-out);
}
.t14 .faq-q .marker::before, .t14 .faq-q .marker::after{
  content:"";position:absolute;background:currentColor;border-radius:2px;
}
.t14 .faq-q .marker::before{width:.75rem;height:1.5px}
.t14 .faq-q .marker::after{width:1.5px;height:.75rem;transition:transform .35s var(--ease-out)}
.t14 .faq-item.is-open .faq-q .marker{background:var(--sage-mist);transform:rotate(180deg)}
.t14 .faq-item.is-open .faq-q .marker::after{transform:scaleY(0)}
.t14 .faq-a{
  display:grid;grid-template-rows:0fr;
  transition:grid-template-rows .5s var(--ease-out);
}
.t14 .faq-item.is-open .faq-a{grid-template-rows:1fr}
.t14 .faq-a-clip{overflow:hidden;min-height:0}
.t14 .faq-a-inner{
  margin-inline:var(--sp-4);
  padding-top:var(--sp-2);padding-bottom:var(--sp-3);
  color:var(--ink-soft);font-size:var(--fs-sm);line-height:1.9;
  border-top:1px dashed var(--line);
}

/* ==========================================================
   11. 푸터
   ========================================================== */
.t14 .footer{background:var(--pine);color:#c9d2c2;position:relative;overflow:hidden}
.t14 .footer-ridge{opacity:.12;position:absolute;inset:auto 0 0 0;pointer-events:none}
.t14 .footer-inner{position:relative;z-index:1;padding-block:var(--sp-6) var(--sp-4)}
.t14 .footer-top{
  display:grid;grid-template-columns:1.3fr 1fr 1fr;gap:var(--sp-5);
  padding-bottom:var(--sp-4);border-bottom:1px solid rgba(183,196,176,.25);
}
.t14 .footer-brand .brand-name{color:#f6f5ee;font-size:var(--fs-lg)}
.t14 .footer-brand p{font-size:var(--fs-sm);margin-top:var(--sp-2);line-height:1.9;color:#a9b6a1}
.t14 .footer h4{
  font-size:var(--fs-xs);letter-spacing:.28em;color:var(--sage-soft);
  font-weight:600;margin-bottom:var(--sp-2);
}
.t14 .footer-links{display:flex;flex-direction:column;gap:.6rem}
.t14 .footer-links a{font-size:var(--fs-sm);color:#c9d2c2;transition:color .25s}
.t14 .footer-links a:hover{color:#f6f5ee}
.t14 .footer-contact li{font-size:var(--fs-sm);color:#c9d2c2;margin-bottom:.6rem;line-height:1.7}
.t14 .footer-bottom{
  display:flex;justify-content:space-between;align-items:center;gap:var(--sp-2);
  padding-top:var(--sp-3);font-size:var(--fs-xs);color:#8fa087;flex-wrap:wrap;
}

/* 맨 위로 버튼 */
.t14 .to-top{
  position:fixed;right:1.4rem;bottom:1.4rem;z-index:90;
  width:3rem;height:3rem;border-radius:50%;
  background:var(--paper);border:1px solid var(--line);color:var(--sage-deep);
  display:flex;align-items:center;justify-content:center;
  box-shadow:0 12px 26px -12px rgba(46,51,44,.3);
  opacity:0;visibility:hidden;transform:translateY(10px);
  transition:opacity .35s,transform .35s,visibility .35s;
}
.t14 .to-top.is-show{opacity:1;visibility:visible;transform:none}
.t14 .to-top:hover{color:var(--pine);border-color:var(--sage)}

/* ==========================================================
   12. 반응형
   ========================================================== */
@media (max-width:1024px){
  .t14 .season-grid{grid-template-columns:repeat(2,1fr)}
  .t14 .space-meta{grid-template-columns:repeat(2,1fr);gap:var(--sp-3)}
  .t14 .space-meta-item:nth-child(3){border-left:0}
  .t14 .footer-top{grid-template-columns:1fr 1fr}
  .t14 .footer-brand{grid-column:1/-1}
}
@media (max-width:860px){
  .t14 .nav-links{display:none}
  .t14 .hamburger{display:flex}
  .t14 .about-grid, .t14 .location-grid{grid-template-columns:1fr;gap:var(--sp-5)}
  .t14 .about-visual{order:-1;max-width:480px;margin-inline:auto;width:100%}
  .t14 .about-badge{left:1rem}
  .t14 .review-grid{grid-template-columns:1fr;max-width:540px;margin-inline:auto}
  .t14 .space-grid{grid-template-columns:1fr}
  .t14 .story-line{left:1.6rem}
  .t14 .story-dot{left:1.6rem}
  .t14 .story-step{grid-template-columns:1fr;gap:var(--sp-3);padding-left:4.4rem;padding-block:var(--sp-5)}
  .t14 .story-dot{top:0;transform:translate(-50%,0)}
  .t14 .story-step:nth-child(even) .story-visual{order:1}
  .t14 .story-step:nth-child(even) .story-copy{order:2;text-align:left}
  .t14 .map-frame{max-width:540px;margin-inline:auto;width:100%}
}
@media (max-width:560px){
  .t14{--fs-2xl:2.15rem;--fs-3xl:2.6rem}
  .t14 .season-grid{grid-template-columns:1fr}
  .t14 .space-meta{grid-template-columns:1fr 1fr;padding:var(--sp-3)}
  .t14 .booking-cell{min-width:calc(50% - var(--sp-2));padding:var(--sp-2)}
  .t14 .booking-info{gap:var(--sp-2)}
  .t14 .footer-top{grid-template-columns:1fr}
  .t14 .footer-bottom{flex-direction:column;align-items:flex-start}
  .t14 .about-keys{grid-template-columns:1fr 1fr}
}

/* ==========================================================
   13. 모션 최소화 존중
   ========================================================== */
@media (prefers-reduced-motion:reduce){
  .t14 *, .t14 *::before, .t14 *::after{
    animation-duration:.01ms !important;
    animation-iteration-count:1 !important;
    transition-duration:.01ms !important;
  }
  .t14 .reveal, .t14 .hero-fade-item{opacity:1 !important;transform:none !important}
}
      `}</style>

      {/* ===================== 헤더 ===================== */}
      <header className={'header' + (scrolled ? ' is-scrolled' : '')}>
        <div className="container">
          <nav className="nav" aria-label="주 메뉴">
            <a href="#hero" className="brand" aria-label="여운재 홈으로" onClick={(e) => goTo(e, '#hero')}>
              <span className="brand-name">여운재</span>
              <span className="brand-hanja">餘韻齋</span>
            </a>
            <div className="nav-links">
              <a href="#about" onClick={(e) => goTo(e, '#about')}>소개</a>
              <a href="#seasons" onClick={(e) => goTo(e, '#seasons')}>사계절</a>
              <a href="#story" onClick={(e) => goTo(e, '#story')}>하루의 흐름</a>
              <a href="#spaces" onClick={(e) => goTo(e, '#spaces')}>공간</a>
              <a href="#reviews" onClick={(e) => goTo(e, '#reviews')}>후기</a>
              <a href="#location" onClick={(e) => goTo(e, '#location')}>오시는 길</a>
              <a href="#booking" className="nav-cta" onClick={(e) => goTo(e, '#booking')}>예약하기</a>
            </div>
            <button
              className="hamburger"
              aria-expanded={menuOpen}
              aria-controls="t14MobileMenu"
              aria-label={menuOpen ? '메뉴 닫기' : '메뉴 열기'}
              onClick={() => setMenuOpen((v) => !v)}
            >
              <span></span><span></span><span></span>
            </button>
          </nav>
        </div>
      </header>

      {/* 모바일 메뉴 */}
      <div className={'mobile-menu' + (menuOpen ? ' is-open' : '')} id="t14MobileMenu" aria-hidden={!menuOpen}>
        <a href="#about" onClick={(e) => goTo(e, '#about')}>소개</a>
        <a href="#seasons" onClick={(e) => goTo(e, '#seasons')}>사계절</a>
        <a href="#story" onClick={(e) => goTo(e, '#story')}>하루의 흐름</a>
        <a href="#spaces" onClick={(e) => goTo(e, '#spaces')}>공간</a>
        <a href="#reviews" onClick={(e) => goTo(e, '#reviews')}>후기</a>
        <a href="#location" onClick={(e) => goTo(e, '#location')}>오시는 길</a>
        <a href="#booking" onClick={(e) => goTo(e, '#booking')}>예약하기</a>
      </div>

      <main>
        {/* ===================== 히어로 ===================== */}
        <section className="hero" id="hero" aria-label="여운재 소개 히어로">
          <div className="hero-sky" aria-hidden="true"></div>
          <div className="hero-sun" aria-hidden="true"></div>

          <div className="hero-ridges" aria-hidden="true">
            <svg viewBox="0 0 1600 620" preserveAspectRatio="xMidYMax slice" role="presentation">
              {/* 가장 먼 능선 */}
              <g className="ridge ridge--far">
                <path fill="#cfd9c6" d="M0,320 C120,270 240,300 360,250 C480,200 560,240 680,210 C800,180 900,230 1020,200 C1140,170 1260,220 1380,190 C1470,168 1540,195 1600,180 L1600,620 L0,620 Z" />
              </g>
              {/* 중간 능선 */}
              <g className="ridge ridge--mid">
                <path fill="#aebfa4" d="M0,420 C140,370 250,410 380,360 C510,310 600,360 720,330 C840,300 960,350 1080,320 C1200,290 1300,345 1420,315 C1500,295 1560,320 1600,310 L1600,620 L0,620 Z" />
              </g>
              {/* 안개 띠 */}
              <rect y="430" width="1600" height="70" fill="url(#t14HeroMistGrad)" />
              {/* 가까운 능선 */}
              <g className="ridge ridge--near">
                <path fill="#8a9b84" d="M0,520 C160,470 280,510 420,460 C560,410 660,465 800,435 C940,405 1040,460 1180,430 C1320,400 1420,455 1600,425 L1600,620 L0,620 Z" />
                {/* 침엽수 실루엣 */}
                <g fill="#75886e">
                  <path d="M210,470 l14,-38 l14,38 l-9,0 l11,26 l-32,0 l11,-26 Z" />
                  <path d="M262,486 l11,-30 l11,30 l-7,0 l9,20 l-26,0 l9,-20 Z" />
                  <path d="M1180,438 l14,-38 l14,38 l-9,0 l11,26 l-32,0 l11,-26 Z" />
                  <path d="M1235,452 l11,-30 l11,30 l-7,0 l9,20 l-26,0 l9,-20 Z" />
                  <path d="M980,462 l12,-32 l12,32 l-8,0 l10,22 l-28,0 l10,-22 Z" />
                </g>
              </g>
              <defs>
                <linearGradient id="t14HeroMistGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor="#fbfaf7" stopOpacity="0" />
                  <stop offset=".5" stopColor="#fbfaf7" stopOpacity=".75" />
                  <stop offset="1" stopColor="#fbfaf7" stopOpacity="0" />
                </linearGradient>
              </defs>
            </svg>
          </div>
          <div className="mist mist--1" aria-hidden="true"></div>
          <div className="mist mist--2" aria-hidden="true"></div>
          <div className="mist mist--3" aria-hidden="true"></div>

          <div className="hero-inner">
            <p className="hero-eyebrow hero-fade-item">PRIVATE STAY · 홍천 두릉산 자락</p>
            <h1 className="hero-title hero-fade-item">머문 자리에<br />오래 남는 <em>여운</em></h1>
            <p className="hero-desc hero-fade-item">
              능선이 겹겹이 포개지는 산자락 끝, 단 한 팀을 위한 독채 스테이 여운재.<br />
              도착의 설렘부터 아침의 고요까지 — 하루가 천천히 흐르는 곳입니다.
            </p>
            <div className="hero-actions hero-fade-item">
              <a href="#booking" className="btn btn--solid" onClick={(e) => goTo(e, '#booking')}>머무름 예약하기</a>
              <a href="#story" className="btn btn--ghost" onClick={(e) => goTo(e, '#story')}>하루의 흐름 보기</a>
            </div>
          </div>
          <div className="scroll-hint" aria-hidden="true">SCROLL</div>
        </section>

        {/* ===================== 소개 ===================== */}
        <section className="section about" id="about">
          <div className="container">
            <div className="about-grid">
              <div className="about-copy reveal">
                <p className="eyebrow">ABOUT 여운재</p>
                <h2 className="section-title">비워낸 자리에<br />산이 들어옵니다</h2>
                <p>
                  여운재는 강원 홍천 두릉산 자락, 마을에서 한 굽이 더 들어간 골짜기 끝에 있습니다.
                  지어질 때부터 <strong>'덜어내는 집'</strong>을 생각했습니다. 벽에는 그림 대신 창을 냈고,
                  창 너머로는 계절마다 얼굴을 바꾸는 능선이 그림처럼 걸립니다.
                </p>
                <p>
                  하루 한 팀만 머뭅니다. 체크인부터 체크아웃까지 마주치는 사람 없이,
                  <strong>온전한 산 하나를 빌리는 기분</strong>으로 지내실 수 있도록
                  관리동은 300미터 떨어진 아랫마을에 두었습니다.
                </p>
                <dl className="about-keys">
                  <div className="about-key reveal" data-delay="1"><dt>STAY</dt><dd>독채 한 동</dd></div>
                  <div className="about-key reveal" data-delay="2"><dt>GUEST</dt><dd>기준 2인 · 최대 4인</dd></div>
                  <div className="about-key reveal" data-delay="3"><dt>VIEW</dt><dd>능선 파노라마</dd></div>
                </dl>
              </div>
              <div className="about-visual reveal" data-delay="1">
                <div className="about-frame" role="img" aria-label="창 너머로 겹겹이 이어지는 산 능선과 툇마루가 있는 여운재의 풍경 일러스트">
                  <svg viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice">
                    <rect width="400" height="500" fill="#f1f3ea" />
                    <circle cx="300" cy="90" r="34" fill="#f6f2dd" />
                    <circle cx="300" cy="90" r="52" fill="#f6f2dd" opacity=".35" />
                    <path fill="#cfd9c6" d="M0,220 C60,190 120,210 180,180 C240,150 300,185 360,160 C380,152 395,160 400,158 L400,500 L0,500 Z" />
                    <path fill="#aebfa4" d="M0,290 C70,255 140,285 210,250 C280,215 340,255 400,230 L400,500 L0,500 Z" />
                    <rect y="290" width="400" height="46" fill="#fbfaf7" opacity=".55" />
                    <path fill="#8a9b84" d="M0,370 C80,335 160,365 240,335 C320,305 370,340 400,325 L400,500 L0,500 Z" />
                    <g fill="#5d6e57">
                      <path d="M60,345 l13,-34 l13,34 l-8,0 l10,24 l-30,0 l10,-24 Z" />
                      <path d="M110,360 l10,-26 l10,26 l-6,0 l8,18 l-24,0 l8,-18 Z" />
                      <path d="M330,338 l12,-32 l12,32 l-8,0 l10,22 l-28,0 l10,-22 Z" />
                    </g>
                    {/* 툇마루와 집 실루엣 */}
                    <g>
                      <rect x="70" y="404" width="260" height="10" rx="3" fill="#c9bfa8" />
                      <rect x="86" y="414" width="10" height="36" fill="#b3a88e" />
                      <rect x="304" y="414" width="10" height="36" fill="#b3a88e" />
                      <path d="M56,404 L200,362 L344,404 Z" fill="#5d6e57" />
                      <rect x="150" y="384" width="100" height="20" fill="#f4f2ec" />
                      <rect x="192" y="384" width="4" height="20" fill="#8a9b84" />
                    </g>
                    <ellipse cx="200" cy="472" rx="190" ry="20" fill="#75886e" opacity=".3" />
                  </svg>
                </div>
                <div className="about-badge" aria-label="하루 한 팀만 머무는 독채">
                  <div className="num serif">1일 1팀</div>
                  <div className="label">온전한 프라이빗 독채</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 능선 디바이더 */}
        <div className="divider" aria-hidden="true">
          <svg viewBox="0 0 1440 110" preserveAspectRatio="none">
            <path fill="#f4f2ec" d="M0,70 C160,30 320,66 480,42 C640,18 800,58 960,38 C1120,18 1280,54 1440,34 L1440,110 L0,110 Z" />
            <path fill="#fbfaf7" d="M0,70 C160,30 320,66 480,42 C640,18 800,58 960,38 C1120,18 1280,54 1440,34 L1440,0 L0,0 Z" />
          </svg>
        </div>

        {/* ===================== 사계절 ===================== */}
        <section className="section seasons" id="seasons" style={{ paddingTop: 'var(--sp-5)' }}>
          <div className="container">
            <div className="section-head reveal">
              <p className="eyebrow">FOUR SEASONS</p>
              <h2 className="section-title">같은 자리, 네 번의 다른 머무름</h2>
              <p className="section-sub">여운재의 창은 계절마다 다른 그림을 겁니다.<br />언제 오셔도 처음 온 듯, 언제 오셔도 돌아온 듯.</p>
            </div>
            <div className="season-grid">
              {/* 봄 */}
              <article className="season-card season-card--spring reveal">
                <div className="season-visual" role="img" aria-label="연둣빛 새순이 오르는 봄 능선 일러스트">
                  <svg viewBox="0 0 200 200" preserveAspectRatio="xMidYMid slice">
                    <rect width="200" height="200" fill="#f5f7ee" />
                    <circle cx="150" cy="46" r="20" fill="#fdf6da" />
                    <path fill="#cfe0b4" d="M0,110 C40,92 80,106 120,90 C160,74 180,92 200,84 L200,200 L0,200 Z" />
                    <path fill="#a8b98d" d="M0,146 C50,126 100,144 150,126 C175,117 190,128 200,124 L200,200 L0,200 Z" />
                    <g fill="#e9b7c4">
                      <circle cx="40" cy="70" r="4" /><circle cx="52" cy="58" r="3" />
                      <circle cx="30" cy="55" r="3" /><circle cx="62" cy="72" r="2.5" />
                      <circle cx="46" cy="84" r="2.5" />
                    </g>
                    <path d="M44,96 C44,80 44,68 44,64" stroke="#8f9f78" strokeWidth="2.5" fill="none" strokeLinecap="round" />
                  </svg>
                </div>
                <h3 className="season-ko">봄 <small>SPRING</small></h3>
                <p className="season-copy">
                  골짜기에 연둣빛이 번지면 툇마루가 가장 바빠집니다.
                  산벚꽃 지는 소리를 배경으로, 새순처럼 마음도 다시 돋는 계절.
                  아침 창을 열면 흙냄새가 먼저 들어옵니다.
                </p>
                <span className="season-tag">산벚꽃 · 새순 · 아침 흙냄새</span>
              </article>
              {/* 여름 */}
              <article className="season-card season-card--summer reveal" data-delay="1">
                <div className="season-visual" role="img" aria-label="짙은 초록 숲과 계곡 물줄기의 여름 일러스트">
                  <svg viewBox="0 0 200 200" preserveAspectRatio="xMidYMid slice">
                    <rect width="200" height="200" fill="#eef4ec" />
                    <path fill="#9dbb97" d="M0,96 C40,76 90,94 130,76 C165,60 185,74 200,68 L200,200 L0,200 Z" />
                    <path fill="#6f8a6b" d="M0,134 C50,112 110,132 160,112 C180,104 192,112 200,108 L200,200 L0,200 Z" />
                    <path d="M86,200 C92,176 82,158 92,138 C100,122 96,110 100,100" stroke="#cfe6f2" strokeWidth="7" fill="none" strokeLinecap="round" opacity=".9" />
                    <g fill="#4f6b4c">
                      <path d="M32,118 l12,-32 l12,32 l-8,0 l10,22 l-28,0 l10,-22 Z" />
                      <path d="M150,102 l13,-34 l13,34 l-8,0 l10,24 l-30,0 l10,-24 Z" />
                    </g>
                  </svg>
                </div>
                <h3 className="season-ko">여름 <small>SUMMER</small></h3>
                <p className="season-copy">
                  해가 길어도 골짜기의 저녁은 서늘합니다. 계곡물에 발을 담그고,
                  밤에는 풀벌레 소리에 맥주 한 캔. 도시보다 3도 낮은 밤공기가
                  에어컨보다 먼저 잠을 데려옵니다.
                </p>
                <span className="season-tag">계곡 소리 · 서늘한 밤 · 별</span>
              </article>
              {/* 가을 */}
              <article className="season-card season-card--autumn reveal" data-delay="2">
                <div className="season-visual" role="img" aria-label="단풍빛으로 물든 가을 능선 일러스트">
                  <svg viewBox="0 0 200 200" preserveAspectRatio="xMidYMid slice">
                    <rect width="200" height="200" fill="#f8f2e9" />
                    <circle cx="46" cy="46" r="18" fill="#f5e3c2" />
                    <path fill="#d9b98c" d="M0,104 C45,86 90,102 135,86 C168,74 186,86 200,80 L200,200 L0,200 Z" />
                    <path fill="#b08a5e" d="M0,142 C55,122 110,140 165,120 C182,114 192,120 200,116 L200,200 L0,200 Z" />
                    <g fill="#c2703e" opacity=".85">
                      <circle cx="140" cy="150" r="3" /><circle cx="156" cy="162" r="2.5" />
                      <circle cx="128" cy="166" r="2.5" /><circle cx="148" cy="178" r="2" />
                    </g>
                    <path d="M60,160 q10,-26 0,-46 q-8,-16 2,-30" stroke="#8a6844" strokeWidth="3" fill="none" strokeLinecap="round" />
                    <circle cx="62" cy="76" r="14" fill="#c2703e" />
                    <circle cx="50" cy="88" r="10" fill="#d98e4f" />
                  </svg>
                </div>
                <h3 className="season-ko">가을 <small>AUTUMN</small></h3>
                <p className="season-copy">
                  능선이 하루가 다르게 물듭니다. 불멍 화로에 장작을 올리기 가장 좋은
                  계절. 낙엽 밟는 소리, 마른 공기, 붉은 산 — 담요 한 장이면
                  저녁 내내 마당을 떠날 수 없습니다.
                </p>
                <span className="season-tag">단풍 능선 · 장작불 · 담요</span>
              </article>
              {/* 겨울 */}
              <article className="season-card season-card--winter reveal" data-delay="3">
                <div className="season-visual" role="img" aria-label="눈 덮인 고요한 겨울 능선 일러스트">
                  <svg viewBox="0 0 200 200" preserveAspectRatio="xMidYMid slice">
                    <rect width="200" height="200" fill="#f0f3f5" />
                    <path fill="#cbd5db" d="M0,104 C45,86 90,102 135,86 C168,74 186,86 200,80 L200,200 L0,200 Z" />
                    <path fill="#8b98a3" d="M0,144 C55,124 110,142 165,122 C182,116 192,122 200,118 L200,200 L0,200 Z" />
                    <path fill="#fbfaf7" d="M0,104 C45,86 90,102 135,86 C150,81 162,84 172,84 L166,92 C130,96 100,90 60,104 C36,112 14,108 0,112 Z" opacity=".9" />
                    <g fill="#5d6e57">
                      <path d="M60,128 l12,-32 l12,32 l-8,0 l10,22 l-28,0 l10,-22 Z" />
                    </g>
                    <path fill="#fbfaf7" d="M60,128 l12,-32 l12,32 l-6,0 l-6,-16 l-6,16 Z" opacity=".85" />
                    <g fill="#fbfaf7">
                      <circle cx="40" cy="40" r="2.5" /><circle cx="90" cy="26" r="2" />
                      <circle cx="140" cy="44" r="2.5" /><circle cx="170" cy="24" r="2" />
                      <circle cx="115" cy="60" r="1.8" /><circle cx="24" cy="70" r="2" />
                    </g>
                  </svg>
                </div>
                <h3 className="season-ko">겨울 <small>WINTER</small></h3>
                <p className="season-copy">
                  눈이 오면 골짜기는 소리를 잃습니다. 노천 욕조에서 피어오르는
                  김 너머로 눈 덮인 능선을 바라보는 일 — 여운재의 겨울을
                  한 번 겪은 분들은 매년 같은 주에 돌아옵니다.
                </p>
                <span className="season-tag">설경 · 온욕 · 완전한 고요</span>
              </article>
            </div>
          </div>
        </section>

        {/* 능선 디바이더 (반전) */}
        <div className="divider" aria-hidden="true" style={{ background: 'var(--paper-soft)' }}>
          <svg viewBox="0 0 1440 110" preserveAspectRatio="none">
            <path fill="#fbfaf7" d="M0,44 C180,84 340,40 520,66 C700,92 860,48 1040,70 C1220,92 1340,56 1440,66 L1440,110 L0,110 Z" />
          </svg>
        </div>

        {/* ===================== 세로 스토리텔링: 도착 → 저녁 → 아침 ===================== */}
        <section className="section story" id="story" style={{ paddingTop: 'var(--sp-5)' }}>
          <div className="container">
            <div className="section-head reveal">
              <p className="eyebrow">ONE DAY AT 여운재</p>
              <h2 className="section-title">하루가 흐르는 순서대로</h2>
              <p className="section-sub">여운재의 하루는 시계가 아니라 빛으로 흐릅니다.<br />도착의 오후, 불빛의 저녁, 안개의 아침.</p>
            </div>

            <div className="story-track">
              <div className="story-line" aria-hidden="true"></div>

              {/* 1. 도착 */}
              <article className="story-step">
                <div className="story-visual reveal" role="img" aria-label="오후 햇살 속 여운재로 이어지는 숲길 일러스트">
                  <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice">
                    <rect width="400" height="300" fill="#f4f6ec" />
                    <circle cx="320" cy="60" r="26" fill="#faf3d8" />
                    <path fill="#cfd9c6" d="M0,150 C70,120 140,142 210,116 C280,90 340,118 400,100 L400,300 L0,300 Z" />
                    <path fill="#a3b598" d="M0,196 C80,168 160,192 240,166 C320,140 370,166 400,156 L400,300 L0,300 Z" />
                    <path d="M170,300 C185,258 175,224 195,192 C210,168 205,150 210,138" stroke="#e4d9bd" strokeWidth="26" fill="none" strokeLinecap="round" />
                    <path d="M170,300 C185,258 175,224 195,192 C210,168 205,150 210,138" stroke="#d9cca9" strokeWidth="3" fill="none" strokeDasharray="2 14" strokeLinecap="round" />
                    <g fill="#5d6e57">
                      <path d="M70,190 l15,-40 l15,40 l-10,0 l12,28 l-34,0 l12,-28 Z" />
                      <path d="M300,176 l15,-40 l15,40 l-10,0 l12,28 l-34,0 l12,-28 Z" />
                      <path d="M120,208 l11,-28 l11,28 l-7,0 l9,20 l-26,0 l9,-20 Z" />
                    </g>
                    <path d="M196,132 L214,120 L232,132 Z" fill="#5d6e57" />
                    <rect x="203" y="132" width="22" height="12" fill="#f4f2ec" />
                  </svg>
                </div>
                <div className="story-copy reveal" data-delay="1">
                  <span className="time">PM 3:00 — 도착</span>
                  <h3>숲길 끝에서<br />속도가 바뀝니다</h3>
                  <p>
                    포장도로가 끝나고 자갈 소리가 시작되면 거의 다 온 것입니다.
                    차에서 내리는 순간 훅 끼치는 침엽수 냄새, 그리고 정적.
                    짐을 풀기 전에 먼저 툇마루에 앉아 보세요.
                    도시에서 끌고 온 속도가 여기서 한 번 끊어집니다.
                  </p>
                </div>
                <div className="story-dot" aria-hidden="true">一</div>
              </article>

              {/* 2. 저녁 */}
              <article className="story-step">
                <div className="story-visual reveal" role="img" aria-label="어스름 속 화로의 불빛과 별이 뜨는 저녁 일러스트">
                  <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice">
                    <rect width="400" height="300" fill="#3c463c" />
                    <rect width="400" height="300" fill="url(#t14DuskGrad)" />
                    <defs>
                      <linearGradient id="t14DuskGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0" stopColor="#2f3a34" />
                        <stop offset=".55" stopColor="#57604c" />
                        <stop offset="1" stopColor="#8a8a6d" />
                      </linearGradient>
                      <radialGradient id="t14FireGlow" cx=".5" cy=".5" r=".5">
                        <stop offset="0" stopColor="#f5c26b" stopOpacity=".9" />
                        <stop offset="1" stopColor="#f5c26b" stopOpacity="0" />
                      </radialGradient>
                    </defs>
                    <g fill="#f6f5ee">
                      <circle cx="60" cy="46" r="2" /><circle cx="130" cy="30" r="1.5" />
                      <circle cx="210" cy="52" r="2" /><circle cx="300" cy="26" r="1.8" />
                      <circle cx="350" cy="66" r="1.5" /><circle cx="250" cy="86" r="1.3" />
                      <circle cx="90" cy="90" r="1.3" />
                    </g>
                    <path fill="#2b342b" d="M0,180 C80,150 160,176 240,150 C320,124 370,150 400,140 L400,300 L0,300 Z" />
                    <path fill="#1f271f" d="M0,224 C90,196 180,222 270,196 C340,176 380,196 400,190 L400,300 L0,300 Z" />
                    <circle cx="200" cy="238" r="70" fill="url(#t14FireGlow)" />
                    <g>
                      <path d="M200,246 C193,236 195,228 200,220 C205,228 208,234 204,242 C210,238 210,232 209,228 C216,238 210,252 200,252 C193,252 189,244 192,236 C194,240 196,244 200,246 Z" fill="#f0a04b" />
                      <rect x="182" y="250" width="36" height="5" rx="2.5" fill="#5a4632" />
                      <rect x="186" y="256" width="28" height="4" rx="2" fill="#4a3826" />
                    </g>
                  </svg>
                </div>
                <div className="story-copy reveal" data-delay="1">
                  <span className="time">PM 8:00 — 저녁</span>
                  <h3>불 앞에서는<br />말이 느려집니다</h3>
                  <p>
                    해가 능선 뒤로 넘어가면 마당의 화로에 불을 올릴 시간입니다.
                    장작은 넉넉히 준비해 두었습니다. 타닥이는 소리를 사이에 두면
                    밀린 이야기가 천천히 풀립니다. 고개를 들면, 도시에서는
                    잊고 지낸 별이 그 자리에 그대로 있습니다.
                  </p>
                </div>
                <div className="story-dot" aria-hidden="true">二</div>
              </article>

              {/* 3. 아침 */}
              <article className="story-step">
                <div className="story-visual reveal" role="img" aria-label="안개가 골짜기를 채운 이른 아침 능선 일러스트">
                  <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice">
                    <rect width="400" height="300" fill="#f2f4ef" />
                    <circle cx="90" cy="70" r="30" fill="#fdfaf0" />
                    <circle cx="90" cy="70" r="46" fill="#fdfaf0" opacity=".4" />
                    <path fill="#c4d1bd" d="M0,130 C70,104 140,126 210,102 C280,78 340,104 400,88 L400,300 L0,300 Z" />
                    <rect y="128" width="400" height="52" fill="#fbfaf7" opacity=".8" />
                    <path fill="#9db195" d="M0,196 C80,170 160,192 240,168 C320,144 370,170 400,160 L400,300 L0,300 Z" />
                    <rect y="192" width="400" height="42" fill="#fbfaf7" opacity=".65" />
                    <path fill="#7b9074" d="M0,252 C90,228 180,250 270,228 C340,212 380,228 400,222 L400,300 L0,300 Z" />
                    <g stroke="#fbfaf7" strokeWidth="10" opacity=".55" strokeLinecap="round">
                      <path d="M30,150 H180" /><path d="M230,214 H392" /><path d="M60,236 H150" />
                    </g>
                    {/* 커피잔 김 */}
                    <g transform="translate(322,236)">
                      <rect x="-16" y="6" width="32" height="22" rx="8" fill="#f6f5ee" stroke="#c9c3ae" />
                      <path d="M16,12 q12,4 0,12" fill="none" stroke="#c9c3ae" strokeWidth="3" />
                      <path d="M-6,0 q4,-8 -1,-14 M6,2 q4,-8 -1,-14" stroke="#d5cfba" strokeWidth="2.5" fill="none" strokeLinecap="round" />
                    </g>
                  </svg>
                </div>
                <div className="story-copy reveal" data-delay="1">
                  <span className="time">AM 7:00 — 아침</span>
                  <h3>안개가 걷히는 걸<br />끝까지 지켜보는 일</h3>
                  <p>
                    여운재의 아침은 골짜기를 가득 채운 안개로 시작합니다.
                    핸드드립 도구와 원두를 준비해 두었으니, 커피 한 잔을 들고
                    창가에 앉으세요. 안개가 능선을 하나씩 돌려주는 한 시간 —
                    이 장면 때문에 다시 오신다는 분이 가장 많습니다.
                  </p>
                </div>
                <div className="story-dot" aria-hidden="true">三</div>
              </article>
            </div>
          </div>
        </section>

        {/* 능선 디바이더 */}
        <div className="divider" aria-hidden="true">
          <svg viewBox="0 0 1440 110" preserveAspectRatio="none">
            <path fill="#ecebe2" d="M0,72 C180,34 360,70 540,46 C720,22 900,62 1080,42 C1260,22 1370,58 1440,44 L1440,110 L0,110 Z" />
            <path fill="#fbfaf7" d="M0,72 C180,34 360,70 540,46 C720,22 900,62 1080,42 C1260,22 1370,58 1440,44 L1440,0 L0,0 Z" />
          </svg>
        </div>

        {/* ===================== 공간 안내 ===================== */}
        <section className="section spaces" id="spaces" style={{ paddingTop: 'var(--sp-5)' }}>
          <div className="container">
            <div className="section-head reveal">
              <p className="eyebrow">SPACES</p>
              <h2 className="section-title">덜어낸 만큼 깊어진 공간</h2>
              <p className="section-sub">독채 한 동, 방 하나, 마당 하나.<br />대신 그 하나하나에 오래 머물 이유를 담았습니다.</p>
            </div>
            <div className="space-grid">
              {/* 침실 */}
              <article className="space-card reveal">
                <div className="space-visual" role="img" aria-label="능선 창이 있는 침실 일러스트">
                  <svg viewBox="0 0 400 225" preserveAspectRatio="xMidYMid slice">
                    <rect width="400" height="225" fill="#f6f4ee" />
                    <rect x="60" y="34" width="280" height="110" rx="6" fill="#eef2e6" stroke="#d8d4c4" strokeWidth="3" />
                    <path fill="#c4d1bd" d="M63,110 C110,88 160,104 210,86 C270,66 310,86 337,76 L337,141 L63,141 Z" />
                    <path fill="#93a78b" d="M63,126 C120,108 180,124 240,106 C290,92 320,104 337,98 L337,141 L63,141 Z" />
                    <line x1="200" y1="37" x2="200" y2="141" stroke="#d8d4c4" strokeWidth="3" />
                    <rect x="80" y="158" width="240" height="34" rx="8" fill="#e8e2d2" />
                    <rect x="80" y="150" width="240" height="16" rx="8" fill="#f4efe2" />
                    <rect x="96" y="140" width="52" height="18" rx="9" fill="#fbfaf7" stroke="#ddd7c5" />
                    <rect x="156" y="140" width="52" height="18" rx="9" fill="#fbfaf7" stroke="#ddd7c5" />
                    <rect x="330" y="120" width="8" height="72" fill="#b3a88e" />
                    <circle cx="334" cy="112" r="12" fill="#8a9b84" />
                    <circle cx="326" cy="100" r="9" fill="#a3b598" />
                  </svg>
                </div>
                <div className="space-body">
                  <h3>침실 <small>BEDROOM</small></h3>
                  <p>
                    침대 머리맡에 낸 와이드 창으로 능선이 통째로 들어옵니다.
                    킹 사이즈 침대와 구스 침구, 암막 대신 새벽빛이 천천히 스미는
                    리넨 커튼. 알람 없이 빛으로 깨는 아침을 위해 설계했습니다.
                  </p>
                </div>
              </article>
              {/* 욕조 */}
              <article className="space-card reveal" data-delay="1">
                <div className="space-visual" role="img" aria-label="산을 바라보는 노천 욕조 일러스트">
                  <svg viewBox="0 0 400 225" preserveAspectRatio="xMidYMid slice">
                    <rect width="400" height="225" fill="#eef2ea" />
                    <path fill="#c4d1bd" d="M0,96 C70,74 140,92 210,72 C280,52 340,74 400,60 L400,225 L0,225 Z" />
                    <path fill="#93a78b" d="M0,136 C80,114 160,132 240,112 C320,92 370,112 400,104 L400,225 L0,225 Z" />
                    <ellipse cx="200" cy="182" rx="120" ry="30" fill="#e6e0cf" />
                    <ellipse cx="200" cy="176" rx="120" ry="30" fill="#f3efe1" />
                    <ellipse cx="200" cy="174" rx="100" ry="22" fill="#bcd6d8" />
                    <ellipse cx="200" cy="172" rx="100" ry="22" fill="#cde3e4" />
                    <g stroke="#e9f2f0" strokeWidth="3" fill="none" strokeLinecap="round" opacity=".9">
                      <path d="M160,166 q20,6 40,0 q20,-6 40,0" />
                    </g>
                    <g stroke="#dfe8e2" strokeWidth="4" fill="none" strokeLinecap="round" opacity=".85">
                      <path d="M170,150 q5,-12 -2,-22" />
                      <path d="M200,146 q5,-12 -2,-24" />
                      <path d="M230,150 q5,-12 -2,-22" />
                    </g>
                    <g fill="#5d6e57">
                      <path d="M46,124 l13,-34 l13,34 l-8,0 l10,24 l-30,0 l10,-24 Z" />
                      <path d="M340,112 l13,-34 l13,34 l-8,0 l10,24 l-30,0 l10,-24 Z" />
                    </g>
                  </svg>
                </div>
                <div className="space-body">
                  <h3>노천 욕조 <small>OUTDOOR BATH</small></h3>
                  <p>
                    마당 한켠, 능선을 정면으로 마주 보는 히노키 노천 욕조.
                    사계절 온수가 준비되며 입욕제와 가운을 함께 드립니다.
                    겨울 설경 온욕은 여운재에서만 가능한 장면입니다.
                  </p>
                </div>
              </article>
              {/* 툇마루 */}
              <article className="space-card reveal" data-delay="2">
                <div className="space-visual" role="img" aria-label="정원으로 열린 툇마루 일러스트">
                  <svg viewBox="0 0 400 225" preserveAspectRatio="xMidYMid slice">
                    <rect width="400" height="225" fill="#f5f6ee" />
                    <path fill="#cfd9c6" d="M0,90 C80,68 160,88 240,68 C320,48 370,68 400,58 L400,225 L0,225 Z" />
                    <path fill="#a3b598" d="M0,128 C90,106 180,126 270,106 C340,90 380,104 400,98 L400,225 L0,225 Z" />
                    <path d="M30,60 L200,14 L370,60 Z" fill="#5d6e57" />
                    <rect x="52" y="60" width="296" height="76" fill="#faf8f0" />
                    <rect x="180" y="72" width="6" height="64" fill="#c9bfa8" />
                    <rect x="52" y="136" width="296" height="14" rx="4" fill="#c9bfa8" />
                    <rect x="52" y="150" width="296" height="8" fill="#b3a88e" />
                    <rect x="70" y="158" width="10" height="42" fill="#a3987e" />
                    <rect x="320" y="158" width="10" height="42" fill="#a3987e" />
                    <circle cx="250" cy="128" r="9" fill="#e0d8c2" />
                    <circle cx="272" cy="128" r="9" fill="#d5ccb2" />
                    <path d="M96,128 q6,-18 0,-30" stroke="#8a9b84" strokeWidth="3" fill="none" strokeLinecap="round" />
                    <circle cx="96" cy="92" r="8" fill="#a3b598" />
                  </svg>
                </div>
                <div className="space-body">
                  <h3>툇마루 <small>MARU</small></h3>
                  <p>
                    집과 정원 사이, 여운재에서 가장 사랑받는 세 평.
                    방석과 좌식 테이블을 두었습니다. 비 오는 날에는 처마 밑에서
                    빗소리를, 맑은 날에는 볕을 무릎에 얹고 낮잠을.
                  </p>
                </div>
              </article>
              {/* 불멍 */}
              <article className="space-card reveal" data-delay="3">
                <div className="space-visual" role="img" aria-label="저녁 정원의 불멍 화로 일러스트">
                  <svg viewBox="0 0 400 225" preserveAspectRatio="xMidYMid slice">
                    <rect width="400" height="225" fill="#40493e" />
                    <rect width="400" height="225" fill="url(#t14FireDusk)" />
                    <defs>
                      <linearGradient id="t14FireDusk" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0" stopColor="#333d35" />
                        <stop offset="1" stopColor="#6b7057" />
                      </linearGradient>
                      <radialGradient id="t14Glow2" cx=".5" cy=".5" r=".5">
                        <stop offset="0" stopColor="#f5c26b" stopOpacity=".85" />
                        <stop offset="1" stopColor="#f5c26b" stopOpacity="0" />
                      </radialGradient>
                    </defs>
                    <g fill="#f6f5ee">
                      <circle cx="70" cy="36" r="1.8" /><circle cx="160" cy="24" r="1.4" />
                      <circle cx="260" cy="40" r="1.8" /><circle cx="330" cy="22" r="1.4" />
                    </g>
                    <path fill="#2b342b" d="M0,120 C80,98 160,118 240,98 C320,78 370,98 400,90 L400,225 L0,225 Z" />
                    <circle cx="200" cy="172" r="66" fill="url(#t14Glow2)" />
                    <path d="M200,180 C192,168 195,158 200,148 C205,158 209,164 204,174 C212,168 211,160 210,156 C218,168 211,186 200,186 C191,186 187,176 191,166 C193,172 196,178 200,180 Z" fill="#f0a04b" />
                    <ellipse cx="200" cy="192" rx="34" ry="8" fill="#1f271f" />
                    <rect x="120" y="176" width="26" height="8" rx="4" fill="#4a3826" transform="rotate(-8 133 180)" />
                    <rect x="254" y="176" width="26" height="8" rx="4" fill="#4a3826" transform="rotate(8 267 180)" />
                  </svg>
                </div>
                <div className="space-body">
                  <h3>불멍 화로 <small>FIRE PIT</small></h3>
                  <p>
                    정원 중앙의 무쇠 화로와 통나무 의자. 참나무 장작 한 박스와
                    마시멜로 키트가 기본으로 제공됩니다. 불씨가 사그라들 때까지,
                    오늘은 아무 계획도 세우지 마세요.
                  </p>
                </div>
              </article>
            </div>

            {/* 기준 정보 */}
            <div className="space-meta reveal">
              <div className="space-meta-item">
                <span className="icon" aria-hidden="true">
                  <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M3 21V11l9-7 9 7v10" /><path d="M9 21v-6h6v6" /></svg>
                </span>
                <div className="val">독채 1동 · 24평</div>
                <div className="cap">침실 1 · 거실 · 주방 · 욕실</div>
              </div>
              <div className="space-meta-item">
                <span className="icon" aria-hidden="true">
                  <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><circle cx="9" cy="8" r="3.2" /><path d="M3.5 20c0-3 2.5-5 5.5-5s5.5 2 5.5 5" /><circle cx="17" cy="9" r="2.4" /><path d="M15.5 15.4c.5-.2 1-.4 1.5-.4 2.2 0 4 1.6 4 4" /></svg>
                </span>
                <div className="val">기준 2인 · 최대 4인</div>
                <div className="cap">인원 추가 1인 22,000원/박</div>
              </div>
              <div className="space-meta-item">
                <span className="icon" aria-hidden="true">
                  <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3v3M5.6 5.6l2.1 2.1M3 12h3M18.4 5.6l-2.1 2.1M21 12h-3" /><path d="M6 19a6 6 0 0 1 12 0Z" /></svg>
                </span>
                <div className="val">사계절 정원 200평</div>
                <div className="cap">잔디 마당 · 자작나무 산책로</div>
              </div>
              <div className="space-meta-item">
                <span className="icon" aria-hidden="true">
                  <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="8" width="18" height="12" rx="2" /><path d="M7 8V6a5 5 0 0 1 10 0v2" /><path d="M12 13v3" /></svg>
                </span>
                <div className="val">전 객실 프라이빗</div>
                <div className="cap">비대면 셀프 체크인</div>
              </div>
            </div>
          </div>
        </section>

        {/* ===================== 후기 ===================== */}
        <section className="section reviews" id="reviews">
          <div className="container">
            <div className="section-head reveal">
              <p className="eyebrow">GUEST NOTES</p>
              <h2 className="section-title">머물다 간 이들이 남긴 문장</h2>
              <p className="section-sub">방명록과 예약 플랫폼에 남겨주신 이야기 중 일부를 옮겼습니다.</p>
            </div>
            <div className="review-grid">
              <article className="review-card reveal">
                <div className="review-stars" aria-label="별점 5점 만점에 5점">★★★★★</div>
                <p className="review-quote">
                  새벽에 눈이 떠져서 창밖을 봤는데, 안개가 산을 반쯤 지우고 있었어요.
                  남편을 깨우지도 못하고 혼자 한 시간을 봤습니다. 체크아웃하면서
                  다음 겨울 같은 날짜로 다시 예약했어요.
                </p>
                <div className="review-meta">
                  <div className="review-avatar" aria-hidden="true">서</div>
                  <div>
                    <div className="name">서지현 님</div>
                    <div className="date">2026년 1월 · 겨울 투숙</div>
                  </div>
                </div>
              </article>
              <article className="review-card reveal" data-delay="1">
                <div className="review-stars" aria-label="별점 5점 만점에 5점">★★★★★</div>
                <p className="review-quote">
                  아이 없이 둘만의 여행은 처음이었는데, 여기라서 다행이었습니다.
                  불멍하면서 연애 때 이야기를 몇 년 만에 했네요. 장작 아끼지 말라는
                  안내문이 왜 있는지 자정쯤 알게 됩니다.
                </p>
                <div className="review-meta">
                  <div className="review-avatar" aria-hidden="true">김</div>
                  <div>
                    <div className="name">김도윤 님</div>
                    <div className="date">2025년 10월 · 가을 투숙</div>
                  </div>
                </div>
              </article>
              <article className="review-card reveal" data-delay="2">
                <div className="review-stars" aria-label="별점 5점 만점에 5점">★★★★★</div>
                <p className="review-quote">
                  노천 욕조에 앉아 비 오는 산을 봤습니다. 어떤 오션뷰보다
                  능선뷰가 좋다는 걸 처음 알았어요. 어메니티, 침구, 커피까지
                  주인의 취향을 신뢰하게 되는 숙소입니다.
                </p>
                <div className="review-meta">
                  <div className="review-avatar" aria-hidden="true">박</div>
                  <div>
                    <div className="name">박세아 님</div>
                    <div className="date">2025년 7월 · 여름 투숙</div>
                  </div>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* ===================== 예약 CTA ===================== */}
        <section className="booking" id="booking">
          <div className="booking-ridge" aria-hidden="true">
            <svg viewBox="0 0 1440 200" preserveAspectRatio="none" style={{ display: 'block', width: '100%', height: '200px' }}>
              <path fill="#f6f5ee" d="M0,140 C180,100 360,136 540,112 C720,88 900,128 1080,108 C1260,88 1370,124 1440,110 L1440,200 L0,200 Z" />
              <path fill="#c9d2c2" d="M0,180 C200,150 420,180 640,158 C860,136 1080,170 1280,152 C1360,145 1410,158 1440,152 L1440,200 L0,200 Z" />
            </svg>
          </div>
          <div className="container booking-inner">
            <p className="eyebrow reveal">RESERVATION</p>
            <h2 className="booking-title reveal" data-delay="1">이번 주말,<br />산 하나를 빌리세요</h2>
            <p className="booking-desc reveal" data-delay="2">하루 한 팀. 달력이 빠르게 채워지는 이유가 있습니다.</p>
            <div className="booking-info">
              <div className="booking-cell reveal" data-delay="1">
                <div className="cap">1박 요금</div>
                <div className="val">380,000원~</div>
                <div className="sub">주중 기준 · 주말/성수기 상이</div>
              </div>
              <div className="booking-cell reveal" data-delay="2">
                <div className="cap">체크인</div>
                <div className="val">15:00</div>
                <div className="sub">비대면 셀프 체크인</div>
              </div>
              <div className="booking-cell reveal" data-delay="3">
                <div className="cap">체크아웃</div>
                <div className="val">11:00</div>
                <div className="sub">늦은 아침을 위한 시간</div>
              </div>
              <div className="booking-cell reveal" data-delay="4">
                <div className="cap">기본 제공</div>
                <div className="val">조식 바구니</div>
                <div className="sub">수제 빵 · 수프 · 원두</div>
              </div>
            </div>
            <div className="reveal" data-delay="2">
              <a href="#location" className="btn btn--paper" onClick={(e) => goTo(e, '#location')}>예약 문의 0507-1234-5678</a>
            </div>
            <p className="booking-note reveal" data-delay="3">매월 1일 오전 10시, 두 달 뒤 달력이 열립니다 · 반려동물 동반은 사전 문의</p>
          </div>
        </section>

        {/* ===================== 위치 · 오시는 길 ===================== */}
        <section className="section location" id="location">
          <div className="container">
            <div className="location-grid">
              <div className="map-frame reveal" role="img" aria-label="여운재 위치를 표현한 약도 일러스트 — 홍천 IC에서 두릉산 방면 골짜기 끝">
                <svg viewBox="0 0 400 400" preserveAspectRatio="xMidYMid slice">
                  <rect width="400" height="400" fill="#f0f2ea" />
                  <path fill="#e2e8d8" d="M0,80 C80,54 160,80 240,56 C320,32 370,58 400,48 L400,0 L0,0 Z" />
                  <path fill="#d6dfc9" d="M0,150 C90,120 190,148 280,120 C340,102 380,116 400,110 L400,0 L0,0 Z" opacity=".6" />
                  {/* 도로 */}
                  <path d="M-10,360 C90,330 150,350 210,300 C260,258 250,220 270,180 C284,152 300,140 310,120" stroke="#fbfaf7" strokeWidth="18" fill="none" strokeLinecap="round" />
                  <path d="M-10,360 C90,330 150,350 210,300 C260,258 250,220 270,180 C284,152 300,140 310,120" stroke="#c9c3ae" strokeWidth="2.5" strokeDasharray="8 10" fill="none" strokeLinecap="round" />
                  {/* 개울 */}
                  <path d="M40,20 C70,90 60,160 110,220 C150,268 140,330 170,396" stroke="#cfe0e4" strokeWidth="10" fill="none" strokeLinecap="round" opacity=".9" />
                  {/* 나무들 */}
                  <g fill="#8a9b84">
                    <path d="M70,250 l10,-26 l10,26 l-6,0 l8,18 l-24,0 l8,-18 Z" />
                    <path d="M120,290 l9,-24 l9,24 l-6,0 l7,16 l-20,0 l7,-16 Z" />
                    <path d="M330,220 l10,-26 l10,26 l-6,0 l8,18 l-24,0 l8,-18 Z" />
                    <path d="M290,270 l9,-24 l9,24 l-6,0 l7,16 l-20,0 l7,-16 Z" />
                    <circle cx="230" cy="340" r="12" />
                    <circle cx="256" cy="352" r="9" />
                  </g>
                  {/* IC 라벨 */}
                  <g>
                    <rect x="18" y="336" width="86" height="30" rx="15" fill="#fbfaf7" stroke="#d8d4c4" />
                    <text x="61" y="356" textAnchor="middle" fontFamily="Pretendard Variable,sans-serif" fontSize="14" fill="#565e51">홍천 IC</text>
                  </g>
                  <g>
                    <rect x="150" y="252" width="104" height="30" rx="15" fill="#fbfaf7" stroke="#d8d4c4" />
                    <text x="202" y="272" textAnchor="middle" fontFamily="Pretendard Variable,sans-serif" fontSize="14" fill="#565e51">두릉산 입구</text>
                  </g>
                  {/* 핀 */}
                  <g transform="translate(310,86)">
                    <circle cx="0" cy="46" r="5" fill="#3f4d3a" opacity=".25" />
                    <path d="M0,-6 C-16,-6 -26,6 -26,18 C-26,34 0,46 0,46 C0,46 26,34 26,18 C26,6 16,-6 0,-6 Z" fill="#3f4d3a" />
                    <circle cx="0" cy="16" r="9" fill="#fbfaf7" />
                    <text x="0" y="21" textAnchor="middle" fontFamily="Gowun Batang,serif" fontSize="12" fontWeight="700" fill="#3f4d3a">여</text>
                  </g>
                  <text x="310" y="152" textAnchor="middle" fontFamily="Gowun Batang,serif" fontSize="17" fontWeight="700" fill="#3f4d3a">여운재</text>
                </svg>
              </div>
              <div className="location-copy">
                <p className="eyebrow reveal">DIRECTIONS</p>
                <h2 className="section-title reveal" data-delay="1">오시는 길</h2>
                <div className="location-list">
                  <div className="location-item reveal" data-delay="1">
                    <span className="ico" aria-hidden="true">
                      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="M12 21s-7-6.1-7-11a7 7 0 0 1 14 0c0 4.9-7 11-7 11Z" /><circle cx="12" cy="10" r="2.6" /></svg>
                    </span>
                    <div>
                      <h4>주소</h4>
                      <p>강원특별자치도 홍천군 두촌면 두릉산길 88-14 여운재<br />(내비게이션에 '여운재 스테이' 검색)</p>
                    </div>
                  </div>
                  <div className="location-item reveal" data-delay="2">
                    <span className="ico" aria-hidden="true">
                      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="M5 17h14l-1.5-5.5a2 2 0 0 0-1.9-1.5H8.4a2 2 0 0 0-1.9 1.5L5 17Z" /><path d="M5 17v3M19 17v3" /><circle cx="8.5" cy="17" r=".8" /><circle cx="15.5" cy="17" r=".8" /></svg>
                    </span>
                    <div>
                      <h4>자가용</h4>
                      <p>서울 기준 약 1시간 40분. 홍천 IC에서 20분, 마지막 800m는
                        자갈 포장 길입니다. 승용차 진입 가능하며 마당 주차 2대.</p>
                    </div>
                  </div>
                  <div className="location-item reveal" data-delay="3">
                    <span className="ico" aria-hidden="true">
                      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><rect x="4" y="3" width="16" height="15" rx="3" /><path d="M4 11h16M8 21l1.5-3M16 21l-1.5-3" /><circle cx="8.5" cy="15" r=".8" /><circle cx="15.5" cy="15" r=".8" /></svg>
                    </span>
                    <div>
                      <h4>대중교통</h4>
                      <p>동서울터미널 → 홍천터미널(약 1시간 10분), 이후 택시로
                        25분. 사전에 말씀 주시면 제휴 택시를 연결해 드립니다.</p>
                    </div>
                  </div>
                  <div className="location-item reveal" data-delay="4">
                    <span className="ico" aria-hidden="true">
                      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="M4 5a2 2 0 0 1 2-2h2l2 5-2.5 1.5a12 12 0 0 0 5 5L14 12l5 2v2a2 2 0 0 1-2 2C9.8 18 4 12.2 4 5Z" /></svg>
                    </span>
                    <div>
                      <h4>문의</h4>
                      <p>0507-1234-5678 (오전 10시 ~ 오후 6시)<br />카카오톡 채널 '여운재' — 가장 빠르게 답변드립니다.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ===================== FAQ ===================== */}
        <section className="section faq" id="faq">
          <div className="container--narrow">
            <div className="section-head reveal">
              <p className="eyebrow">GUIDE</p>
              <h2 className="section-title">이용 안내</h2>
              <p className="section-sub">머무시기 전, 자주 여쭤보시는 것들을 모았습니다.</p>
            </div>
            <div className="faq-list">
              {faqs.map((item, i) => (
                <div className={'faq-item reveal' + (openFaq === i ? ' is-open' : '')} data-delay={i > 0 ? String(Math.min(i, 4)) : undefined} key={item.q}>
                  <button className="faq-q" aria-expanded={openFaq === i} onClick={() => toggleFaq(i)}>
                    <span>{item.q}</span>
                    <span className="marker" aria-hidden="true"></span>
                  </button>
                  <div className="faq-a">
                    <div className="faq-a-clip">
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
        <div className="footer-ridge" aria-hidden="true">
          <svg viewBox="0 0 1440 160" preserveAspectRatio="none" style={{ display: 'block', width: '100%', height: '160px' }}>
            <path fill="#f6f5ee" d="M0,110 C200,80 400,112 600,92 C800,72 1000,104 1200,88 C1320,78 1400,92 1440,86 L1440,160 L0,160 Z" />
          </svg>
        </div>
        <div className="container footer-inner">
          <div className="footer-top">
            <div className="footer-brand">
              <span className="brand-name serif">
                여운재 <small style={{ fontSize: '.6em', letterSpacing: '.3em', color: 'var(--sage-soft)' }}>餘韻齋</small>
              </span>
              <p>
                능선 아래, 하루 한 팀을 위한 독채 스테이.<br />
                머문 자리에 오래 남는 여운을 만듭니다.
              </p>
            </div>
            <nav aria-label="푸터 메뉴">
              <h4>MENU</h4>
              <div className="footer-links">
                <a href="#about" onClick={(e) => goTo(e, '#about')}>여운재 소개</a>
                <a href="#seasons" onClick={(e) => goTo(e, '#seasons')}>사계절</a>
                <a href="#spaces" onClick={(e) => goTo(e, '#spaces')}>공간 안내</a>
                <a href="#booking" onClick={(e) => goTo(e, '#booking')}>예약 안내</a>
                <a href="#faq" onClick={(e) => goTo(e, '#faq')}>이용 안내</a>
              </div>
            </nav>
            <div>
              <h4>CONTACT</h4>
              <ul className="footer-contact">
                <li>강원특별자치도 홍천군 두촌면<br />두릉산길 88-14</li>
                <li>0507-1234-5678</li>
                <li>stay@yeounjae.kr</li>
              </ul>
            </div>
          </div>
          <div className="footer-bottom">
            <span>© 2026 여운재 스테이. All rights reserved.</span>
            <span>대표 한여운 · 사업자등록번호 123-45-67890 · 농어촌민박업 신고 제2024-강원홍천-0088호</span>
          </div>
        </div>
      </footer>

      <button className={'to-top' + (showTop ? ' is-show' : '')} aria-label="맨 위로 이동" onClick={scrollTop}>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 19V5M5 12l7-7 7 7" /></svg>
      </button>
    </div>
  );
}
