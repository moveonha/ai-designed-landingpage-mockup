// 템플릿 06: 희와(HUIWA) 26 F/W 컬렉션 런칭 — 패션 브랜드 에디토리얼 매거진형 랜딩
// 메인 컬러: 순백 #FCFCFA / 딥 블랙 #121110 / 웜 그레이 #6E695E
import { useEffect, useRef, useState } from 'react';

export const meta = {
  id: '06',
  name: '패션 브랜드 컬렉션 런칭',
  brand: '희와 HUIWA',
  category: '커머스·제품',
  color: 'linear-gradient(150deg, #FCFCFA 0%, #E6E3DA 48%, #121110 100%)',
  concept: '흑백 모노크롬 에디토리얼 매거진 무드 — 세리프 디스플레이와 비대칭 그리드로 지은 26 F/W 「검정의 온도」',
};

const FAQS = [
  {
    q: '예약 구매 후 배송은 언제 시작되나요?',
    a: '2026년 9월 셋째 주부터 예약 순번대로 출고됩니다. 모든 피스가 손으로 마무리되기 때문에 하루 출고량이 제한적입니다. 출고 예정일 일주일 전에 문자와 이메일로 정확한 날짜를 안내드리며, 배송은 전 제품 무료입니다.',
  },
  {
    q: '사이즈 교환은 어떻게 하나요?',
    a: '수령 후 14일 이내, 착용 흔적이 없다면 1회 무료로 교환해 드립니다. 다만 예약 수량만 제작하는 특성상 원하는 사이즈의 여분이 없을 수 있어, 주문 전 사이즈 가이드의 실측 치수를 꼭 확인해 주세요. 헷갈리신다면 이메일로 평소 입는 브랜드와 사이즈를 알려주시면 패턴사가 직접 추천해 드립니다.',
  },
  {
    q: '환불 규정이 궁금합니다.',
    a: '출고 7일 전까지는 사유와 관계없이 전액 환불됩니다. 출고 이후에는 수령일로부터 14일 이내 미착용 제품에 한해 반품이 가능하며, 반품 배송비는 희와가 부담합니다. 제작이 시작된 예약 한정 세트의 경우에도 동일한 규정이 적용됩니다.',
  },
  {
    q: '캐시미어와 울 제품은 어떻게 관리하나요?',
    a: '입은 뒤에는 옷솔로 결을 따라 빗고 하루 이상 걸어 쉬게 해 주세요. 세탁은 계절이 끝날 때 한 번, 울 전용 세제로 찬물 손세탁하거나 신뢰할 수 있는 세탁소에 맡기시길 권합니다. 제품마다 동봉되는 관리 카드에 소재별 상세 방법을 담았고, 10년 무상 수선에는 보풀 정리와 다림질 리프레시도 포함됩니다.',
  },
  {
    q: '아틀리에에서 직접 입어볼 수 있나요?',
    a: '가능합니다. 성수 아틀리에 2층 피팅 룸은 예약제로 운영되며, 홈페이지에서 원하는 시간을 선택하시면 됩니다. 한 팀당 40분, 샘플 전 사이즈를 준비해 두었습니다. 방문 예약 고객에게는 원단 스와치 북을 함께 보여드립니다.',
  },
];

export default function T06FashionBrand() {
  const rootRef = useRef(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [openFaq, setOpenFaq] = useState(-1);
  const [formMsg, setFormMsg] = useState('');

  /* 헤더 스크롤 상태 */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  /* 모바일 메뉴 열림 시 배경 스크롤 잠금 */
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  /* ESC 로 모바일 메뉴 닫기 */
  useEffect(() => {
    if (!menuOpen) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  /* IntersectionObserver 스크롤 등장 애니메이션 */
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;
    const els = root.querySelectorAll('.reveal, .reveal-left, .reveal-right');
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
      { threshold: 0.14, rootMargin: '0px 0px -6% 0px' },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  /* 부드러운 앵커 스크롤 (헤더 오프셋 보정, 위임 리스너) */
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;
    const onClick = (e) => {
      const anchor = e.target.closest('a[href^="#"]');
      if (!anchor || !root.contains(anchor)) return;
      const href = anchor.getAttribute('href');
      if (!href || href.length < 2) return;
      const target = root.querySelector(href);
      if (!target) return;
      e.preventDefault();
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const top = target.getBoundingClientRect().top + window.scrollY - 84;
      window.scrollTo({ top: Math.max(0, top), behavior: reduced ? 'auto' : 'smooth' });
    };
    root.addEventListener('click', onClick);
    return () => root.removeEventListener('click', onClick);
  }, []);

  /* 뉴스레터 폼 (데모 동작) */
  const handleNewsletter = (e) => {
    e.preventDefault();
    const email = e.currentTarget.email.value.trim();
    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    if (!valid) {
      setFormMsg('이메일 주소를 다시 확인해 주세요.');
      return;
    }
    setFormMsg('구독해 주셔서 감사합니다. 다음 계절 편지에서 만나요.');
    e.target.reset();
  };

  return (
    <div className="t06" ref={rootRef}>
      <style>{`
@import url('https://fonts.googleapis.com/css2?family=Noto+Serif+KR:wght@200;300;400;500;600;700&display=swap');

/* ============================================================
   0. 디자인 토큰 & 스코프 리셋 (.t06 하위 한정)
   ============================================================ */
.t06{
  --white:#FCFCFA;
  --paper:#F6F5F1;
  --black:#121110;
  --ink:#1C1A18;
  --gray-warm:#6E695E;
  --gray-line:#D9D5CC;
  --gray-soft:#B9B4A8;
  --serif:'Noto Serif KR','Apple SD Gothic Neo',AppleMyungjo,'Nanum Myeongjo',Batang,serif;
  --sans:'Pretendard Variable',Pretendard,-apple-system,BlinkMacSystemFont,'Apple SD Gothic Neo','Malgun Gothic','Segoe UI',Roboto,'Helvetica Neue',sans-serif;
  --ease-out:cubic-bezier(.22,1,.36,1);
  --dur:.9s;
  --nav-h:72px;
  /* 타이포 스케일 (1.25 modular + fluid) */
  --fs-hero:clamp(2.6rem,7.5vw,6.4rem);
  --fs-display:clamp(2rem,5vw,4rem);
  --fs-h2:clamp(1.6rem,3.4vw,2.6rem);
  --fs-h3:clamp(1.2rem,2vw,1.5rem);
  --fs-body:clamp(.96rem,1.1vw,1.06rem);
  --fs-small:.84rem;
  --fs-micro:.72rem;
  /* 여백 리듬 */
  --space-1:.5rem;
  --space-2:1rem;
  --space-3:2rem;
  --space-4:3.5rem;
  --space-5:6rem;
  --space-6:9rem;
}
.t06,
.t06 *,
.t06 *::before,
.t06 *::after{
  margin:0;
  padding:0;
  box-sizing:border-box;
}
.t06{
  font-family:var(--sans);
  font-size:var(--fs-body);
  line-height:1.75;
  color:var(--black);
  background:var(--white);
  -webkit-font-smoothing:antialiased;
  overflow-x:hidden;
  letter-spacing:-.01em;
}
.t06 img,
.t06 svg{
  max-width:100%;
  display:block;
}
.t06 a{
  color:inherit;
  text-decoration:none;
}
.t06 button{
  font-family:inherit;
  background:none;
  border:none;
  cursor:pointer;
  color:inherit;
}
.t06 ul,
.t06 ol{
  list-style:none;
}
.t06 ::selection{
  background:var(--black);
  color:var(--white);
}

/* ============================================================
   1. 공통 유틸리티
   ============================================================ */
.t06 .container{
  width:min(1280px,92vw);
  margin-inline:auto;
}
.t06 .serif{
  font-family:var(--serif);
}
.t06 .eyebrow{
  font-size:var(--fs-micro);
  font-weight:600;
  letter-spacing:.34em;
  text-transform:uppercase;
  color:var(--gray-warm);
  display:inline-flex;
  align-items:center;
  gap:14px;
}
.t06 .eyebrow::before{
  content:"";
  width:36px;
  height:1px;
  background:var(--gray-warm);
}
.t06 .section-num{
  font-family:var(--serif);
  font-weight:200;
  font-size:clamp(5.5rem,14vw,11rem);
  line-height:.9;
  color:transparent;
  -webkit-text-stroke:1px var(--gray-soft);
  user-select:none;
  pointer-events:none;
}
@supports not (-webkit-text-stroke:1px black){
  .t06 .section-num{color:var(--gray-line);}
}
.t06 .vertical-text{
  writing-mode:vertical-rl;
  font-size:var(--fs-micro);
  letter-spacing:.4em;
  text-transform:uppercase;
  color:var(--gray-warm);
  font-weight:500;
}
/* 스크롤 등장 애니메이션 */
.t06 .reveal{
  opacity:0;
  transform:translateY(36px);
  transition:opacity var(--dur) var(--ease-out),transform var(--dur) var(--ease-out);
  transition-delay:var(--rd,0s);
  will-change:opacity,transform;
}
.t06 .reveal.is-visible{
  opacity:1;
  transform:none;
}
.t06 .reveal-left{
  opacity:0;
  transform:translateX(-40px);
  transition:opacity var(--dur) var(--ease-out),transform var(--dur) var(--ease-out);
  transition-delay:var(--rd,0s);
}
.t06 .reveal-left.is-visible{
  opacity:1;
  transform:none;
}
.t06 .reveal-right{
  opacity:0;
  transform:translateX(40px);
  transition:opacity var(--dur) var(--ease-out),transform var(--dur) var(--ease-out);
  transition-delay:var(--rd,0s);
}
.t06 .reveal-right.is-visible{
  opacity:1;
  transform:none;
}

/* ============================================================
   2. 내비게이션
   ============================================================ */
.t06 .site-header{
  position:fixed;
  top:0;
  left:0;
  right:0;
  z-index:100;
  height:var(--nav-h);
  display:flex;
  align-items:center;
  background:rgba(252,252,250,.86);
  backdrop-filter:blur(14px);
  -webkit-backdrop-filter:blur(14px);
  border-bottom:1px solid transparent;
  transition:border-color .4s ease,background .4s ease;
}
.t06 .site-header.is-scrolled{
  border-bottom-color:var(--gray-line);
}
.t06 .nav-inner{
  width:min(1280px,92vw);
  margin-inline:auto;
  display:flex;
  align-items:center;
  justify-content:space-between;
  gap:24px;
}
.t06 .brand-logo{
  font-family:var(--serif);
  font-weight:600;
  font-size:1.4rem;
  letter-spacing:.14em;
  display:flex;
  align-items:baseline;
  gap:10px;
}
.t06 .brand-logo small{
  font-family:var(--sans);
  font-size:var(--fs-micro);
  font-weight:500;
  letter-spacing:.3em;
  color:var(--gray-warm);
}
.t06 .nav-links{
  display:flex;
  align-items:center;
  gap:36px;
}
.t06 .nav-links a{
  font-size:var(--fs-small);
  font-weight:500;
  letter-spacing:.12em;
  position:relative;
  padding:6px 0;
}
.t06 .nav-links a::after{
  content:"";
  position:absolute;
  left:0;
  bottom:0;
  width:100%;
  height:1px;
  background:var(--black);
  transform:scaleX(0);
  transform-origin:right;
  transition:transform .45s var(--ease-out);
}
.t06 .nav-links a:hover::after,
.t06 .nav-links a:focus-visible::after{
  transform:scaleX(1);
  transform-origin:left;
}
.t06 .nav-cta{
  font-size:var(--fs-small);
  font-weight:600;
  letter-spacing:.14em;
  border:1px solid var(--black);
  padding:10px 22px;
  transition:background .35s ease,color .35s ease;
}
.t06 .nav-cta:hover,
.t06 .nav-cta:focus-visible{
  background:var(--black);
  color:var(--white);
}
/* 햄버거 버튼 */
.t06 .hamburger{
  display:none;
  flex-direction:column;
  justify-content:center;
  gap:7px;
  width:44px;
  height:44px;
  padding:10px;
  z-index:120;
}
.t06 .hamburger span{
  display:block;
  width:100%;
  height:1.5px;
  background:var(--black);
  transition:transform .4s var(--ease-out),opacity .3s ease;
}
.t06 .hamburger[aria-expanded="true"] span:nth-child(1){
  transform:translateY(8.5px) rotate(45deg);
}
.t06 .hamburger[aria-expanded="true"] span:nth-child(2){
  opacity:0;
}
.t06 .hamburger[aria-expanded="true"] span:nth-child(3){
  transform:translateY(-8.5px) rotate(-45deg);
}
/* 모바일 메뉴 */
.t06 .mobile-menu{
  position:fixed;
  inset:0;
  z-index:110;
  background:var(--white);
  display:flex;
  flex-direction:column;
  justify-content:center;
  padding:min(10vh,120px) 8vw 8vh;
  visibility:hidden;
  opacity:0;
  transition:opacity .45s ease,visibility 0s .45s;
}
.t06 .mobile-menu.is-open{
  visibility:visible;
  opacity:1;
  transition:opacity .45s ease;
}
.t06 .mobile-menu nav{
  display:flex;
  flex-direction:column;
  gap:6px;
}
.t06 .mobile-menu a{
  font-family:var(--serif);
  font-size:clamp(1.8rem,8vw,2.6rem);
  font-weight:400;
  line-height:1.5;
  display:flex;
  align-items:baseline;
  gap:18px;
  padding:10px 0;
  border-bottom:1px solid var(--gray-line);
  transform:translateY(24px);
  opacity:0;
  transition:transform .6s var(--ease-out),opacity .6s ease;
}
.t06 .mobile-menu.is-open a{
  transform:none;
  opacity:1;
}
.t06 .mobile-menu.is-open a:nth-child(1){transition-delay:.08s;}
.t06 .mobile-menu.is-open a:nth-child(2){transition-delay:.14s;}
.t06 .mobile-menu.is-open a:nth-child(3){transition-delay:.2s;}
.t06 .mobile-menu.is-open a:nth-child(4){transition-delay:.26s;}
.t06 .mobile-menu.is-open a:nth-child(5){transition-delay:.32s;}
.t06 .mobile-menu a i{
  font-style:normal;
  font-family:var(--sans);
  font-size:var(--fs-micro);
  letter-spacing:.3em;
  color:var(--gray-warm);
}
.t06 .mobile-menu .menu-foot{
  margin-top:var(--space-4);
  font-size:var(--fs-small);
  color:var(--gray-warm);
  letter-spacing:.08em;
}

/* ============================================================
   3. 히어로
   ============================================================ */
.t06 .hero{
  position:relative;
  min-height:100svh;
  padding-top:calc(var(--nav-h) + 4vh);
  display:flex;
  align-items:center;
  overflow:hidden;
}
.t06 .hero-grid{
  position:relative;
  width:min(1280px,92vw);
  margin-inline:auto;
  display:grid;
  grid-template-columns:1fr minmax(280px,42%);
  align-items:center;
  gap:4vw;
}
.t06 .hero-copy{
  position:relative;
  z-index:3;
}
.t06 .hero-season{
  display:flex;
  align-items:center;
  gap:18px;
  margin-bottom:var(--space-3);
  animation:t06HeroFade 1.1s var(--ease-out) both;
  animation-delay:.15s;
}
.t06 .hero-season .line{
  width:48px;
  height:1px;
  background:var(--black);
}
.t06 .hero-season span{
  font-size:var(--fs-micro);
  letter-spacing:.4em;
  font-weight:600;
  text-transform:uppercase;
}
.t06 .hero-title{
  font-family:var(--serif);
  font-weight:400;
  font-size:var(--fs-hero);
  line-height:1.28;
  letter-spacing:-.02em;
  text-wrap:balance;
}
.t06 .hero-title .row{
  display:block;
  overflow:hidden;
}
.t06 .hero-title .row em{
  font-style:normal;
  display:inline-block;
  transform:translateY(110%);
  animation:t06HeroRise 1.15s var(--ease-out) forwards;
}
.t06 .hero-title .row:nth-child(1) em{animation-delay:.25s;}
.t06 .hero-title .row:nth-child(2) em{animation-delay:.4s;}
.t06 .hero-title .row:nth-child(3) em{animation-delay:.55s;}
.t06 .hero-title .thin{
  font-weight:200;
  color:var(--gray-warm);
}
.t06 .hero-sub{
  margin-top:var(--space-3);
  max-width:46ch;
  color:var(--gray-warm);
  animation:t06HeroFade 1.2s var(--ease-out) both;
  animation-delay:.85s;
}
.t06 .hero-actions{
  margin-top:var(--space-4);
  display:flex;
  align-items:center;
  gap:28px;
  flex-wrap:wrap;
  animation:t06HeroFade 1.2s var(--ease-out) both;
  animation-delay:1s;
}
.t06 .btn-primary{
  display:inline-flex;
  align-items:center;
  gap:14px;
  background:var(--black);
  color:var(--white);
  font-size:var(--fs-small);
  font-weight:600;
  letter-spacing:.16em;
  padding:18px 34px;
  transition:gap .35s var(--ease-out),background .3s ease;
}
.t06 .btn-primary:hover,
.t06 .btn-primary:focus-visible{
  gap:24px;
  background:var(--ink);
}
.t06 .btn-primary .arrow{
  display:inline-block;
  transition:transform .35s var(--ease-out);
}
.t06 .btn-ghost{
  font-size:var(--fs-small);
  font-weight:500;
  letter-spacing:.14em;
  border-bottom:1px solid var(--black);
  padding-bottom:4px;
  transition:opacity .3s ease;
}
.t06 .btn-ghost:hover{
  opacity:.55;
}
/* 히어로 비주얼 */
.t06 .hero-visual{
  position:relative;
  z-index:2;
  aspect-ratio:3/4;
  max-height:74vh;
  animation:t06HeroFade 1.6s var(--ease-out) both;
  animation-delay:.5s;
}
.t06 .hero-visual .panel{
  position:absolute;
  inset:0;
  background:linear-gradient(168deg,var(--paper) 0%,#EDEBE4 46%,#E2DFD6 100%);
}
.t06 .hero-visual .panel::after{
  content:"";
  position:absolute;
  inset:0;
  background:
    radial-gradient(120% 90% at 82% 8%,rgba(252,252,250,.9) 0%,rgba(252,252,250,0) 55%),
    radial-gradient(80% 60% at 12% 96%,rgba(110,105,94,.18) 0%,rgba(110,105,94,0) 60%);
}
.t06 .hero-visual .garment{
  position:absolute;
  inset:8% 12%;
  color:var(--black);
  animation:t06HeroSway 9s ease-in-out infinite alternate;
}
.t06 .hero-visual .frame{
  position:absolute;
  inset:-16px auto auto -16px;
  width:100%;
  height:100%;
  border:1px solid var(--gray-line);
  z-index:-1;
}
.t06 .hero-num{
  position:absolute;
  right:-2vw;
  bottom:-4vh;
  z-index:4;
  font-family:var(--serif);
  font-weight:200;
  font-size:clamp(6rem,16vw,13rem);
  line-height:1;
  color:transparent;
  -webkit-text-stroke:1px var(--black);
  animation:t06HeroFade 1.6s var(--ease-out) both;
  animation-delay:1.1s;
  pointer-events:none;
}
@supports not (-webkit-text-stroke:1px black){
  .t06 .hero-num{color:var(--gray-line);}
}
.t06 .hero-side{
  position:absolute;
  top:50%;
  left:calc((100vw - min(1280px,92vw))/2 * -1 + 12px);
  transform:translateY(-50%);
  z-index:3;
}
.t06 .hero-scroll{
  position:absolute;
  left:50%;
  bottom:26px;
  transform:translateX(-50%);
  display:flex;
  flex-direction:column;
  align-items:center;
  gap:10px;
  font-size:var(--fs-micro);
  letter-spacing:.32em;
  color:var(--gray-warm);
  animation:t06HeroFade 1.4s ease both;
  animation-delay:1.5s;
}
.t06 .hero-scroll .bar{
  width:1px;
  height:46px;
  background:var(--gray-line);
  position:relative;
  overflow:hidden;
}
.t06 .hero-scroll .bar::after{
  content:"";
  position:absolute;
  top:-100%;
  left:0;
  width:100%;
  height:100%;
  background:var(--black);
  animation:t06ScrollDrop 2.2s var(--ease-out) infinite;
}
@keyframes t06HeroRise{
  to{transform:none;}
}
@keyframes t06HeroFade{
  from{opacity:0;transform:translateY(18px);}
  to{opacity:1;transform:none;}
}
@keyframes t06HeroSway{
  from{transform:rotate(-.6deg) translateY(0);}
  to{transform:rotate(.8deg) translateY(-10px);}
}
@keyframes t06ScrollDrop{
  0%{top:-100%;}
  60%{top:100%;}
  100%{top:100%;}
}

/* ============================================================
   4. 티커 (에디토리얼 스트립)
   ============================================================ */
.t06 .ticker{
  border-top:1px solid var(--black);
  border-bottom:1px solid var(--black);
  overflow:hidden;
  padding:16px 0;
  background:var(--white);
}
.t06 .ticker-track{
  display:flex;
  gap:0;
  width:max-content;
  animation:t06TickerMove 34s linear infinite;
}
.t06 .ticker:hover .ticker-track{
  animation-play-state:paused;
}
.t06 .ticker-track span{
  font-family:var(--serif);
  font-weight:300;
  font-size:1.05rem;
  letter-spacing:.22em;
  white-space:nowrap;
  padding:0 34px;
  display:flex;
  align-items:center;
  gap:34px;
}
.t06 .ticker-track span::after{
  content:"◦";
  color:var(--gray-soft);
}
@keyframes t06TickerMove{
  from{transform:translateX(0);}
  to{transform:translateX(-50%);}
}

/* ============================================================
   5. 매거진 섹션 공통
   ============================================================ */
.t06 .mag-section{
  position:relative;
  padding:var(--space-6) 0;
}
.t06 .mag-head{
  position:relative;
  display:flex;
  align-items:flex-end;
  gap:3vw;
  margin-bottom:var(--space-5);
}
.t06 .mag-head .section-num{
  margin-bottom:-1.2rem;
}
.t06 .mag-head h2{
  font-family:var(--serif);
  font-weight:500;
  font-size:var(--fs-h2);
  line-height:1.4;
  letter-spacing:-.01em;
}
.t06 .mag-head .head-meta{
  margin-left:auto;
  text-align:right;
  font-size:var(--fs-micro);
  letter-spacing:.28em;
  color:var(--gray-warm);
  text-transform:uppercase;
  line-height:2.1;
  display:none;
}

/* ============================================================
   5-1. 섹션 01 — 컬렉션 철학
   ============================================================ */
.t06 .philosophy{
  background:var(--white);
}
.t06 .philosophy-grid{
  display:grid;
  grid-template-columns:minmax(0,7fr) minmax(0,5fr);
  gap:6vw;
  align-items:start;
}
.t06 .philosophy-copy .lede{
  font-family:var(--serif);
  font-weight:400;
  font-size:clamp(1.3rem,2.4vw,1.9rem);
  line-height:1.7;
  margin-bottom:var(--space-3);
  text-wrap:balance;
}
.t06 .philosophy-copy p + p{
  margin-top:var(--space-2);
}
.t06 .philosophy-copy .body{
  color:var(--gray-warm);
  max-width:56ch;
}
.t06 .designer-note{
  margin-top:var(--space-4);
  padding:var(--space-3);
  border-left:1px solid var(--black);
  background:var(--paper);
}
.t06 .designer-note blockquote{
  font-family:var(--serif);
  font-weight:400;
  font-size:1.05rem;
  line-height:1.9;
}
.t06 .designer-note cite{
  display:block;
  margin-top:14px;
  font-style:normal;
  font-size:var(--fs-small);
  color:var(--gray-warm);
  letter-spacing:.06em;
}
.t06 .philosophy-visual{
  position:relative;
  margin-top:var(--space-4);
}
.t06 .philosophy-visual .art{
  aspect-ratio:3/4;
  background:linear-gradient(190deg,#F1EFE9 0%,#E6E3DA 70%,#DCD8CD 100%);
  position:relative;
  overflow:hidden;
}
.t06 .philosophy-visual .art .circle{
  position:absolute;
  width:64%;
  aspect-ratio:1;
  border-radius:50%;
  border:1px solid var(--gray-soft);
  top:8%;
  right:-14%;
}
.t06 .philosophy-visual .art svg{
  position:absolute;
  inset:10% 16%;
  width:68%;
  height:80%;
  color:var(--black);
}
.t06 .philosophy-visual .caption{
  margin-top:14px;
  display:flex;
  justify-content:space-between;
  font-size:var(--fs-micro);
  letter-spacing:.22em;
  color:var(--gray-warm);
  text-transform:uppercase;
}
.t06 .philosophy-visual .offset-box{
  position:absolute;
  width:44%;
  aspect-ratio:1;
  background:var(--black);
  right:-6%;
  bottom:-10%;
  z-index:2;
  display:flex;
  align-items:center;
  justify-content:center;
  padding:8%;
}
.t06 .philosophy-visual .offset-box p{
  font-family:var(--serif);
  color:var(--white);
  font-size:clamp(.8rem,1.2vw,.98rem);
  line-height:2;
  letter-spacing:.06em;
  text-align:center;
}

/* ============================================================
   5-2. 섹션 02 — 소재
   ============================================================ */
.t06 .material{
  background:var(--paper);
  border-top:1px solid var(--gray-line);
  border-bottom:1px solid var(--gray-line);
}
.t06 .material-grid{
  display:grid;
  grid-template-columns:repeat(12,1fr);
  gap:var(--space-3) 2vw;
}
.t06 .material-card{
  background:var(--white);
  border:1px solid var(--gray-line);
  padding:clamp(1.6rem,3vw,2.8rem);
  position:relative;
  transition:transform .5s var(--ease-out),box-shadow .5s ease;
}
.t06 .material-card:hover{
  transform:translateY(-8px);
  box-shadow:0 24px 48px -28px rgba(18,17,16,.28);
}
.t06 .material-card:nth-child(1){grid-column:1/6;}
.t06 .material-card:nth-child(2){grid-column:6/10;margin-top:var(--space-5);}
.t06 .material-card:nth-child(3){grid-column:10/13;margin-top:var(--space-3);}
.t06 .material-card .idx{
  font-family:var(--serif);
  font-weight:200;
  font-size:2.2rem;
  color:var(--gray-soft);
  line-height:1;
}
.t06 .material-card h3{
  font-family:var(--serif);
  font-weight:600;
  font-size:var(--fs-h3);
  margin:18px 0 6px;
}
.t06 .material-card .origin{
  font-size:var(--fs-micro);
  letter-spacing:.26em;
  text-transform:uppercase;
  color:var(--gray-warm);
  margin-bottom:16px;
}
.t06 .material-card p{
  font-size:var(--fs-small);
  line-height:1.9;
  color:var(--gray-warm);
}
.t06 .material-card .swatch{
  margin-top:24px;
  height:8px;
  background:linear-gradient(90deg,var(--black) 0 34%,var(--gray-warm) 34% 67%,var(--gray-soft) 67% 100%);
}
.t06 .material-note{
  grid-column:1/13;
  margin-top:var(--space-3);
  display:flex;
  gap:3vw;
  align-items:baseline;
  flex-wrap:wrap;
}
.t06 .material-note strong{
  font-family:var(--serif);
  font-weight:500;
  font-size:1.1rem;
  white-space:nowrap;
}
.t06 .material-note span{
  font-size:var(--fs-small);
  color:var(--gray-warm);
  max-width:64ch;
}

/* ============================================================
   5-3. 섹션 03 — 룩북
   ============================================================ */
.t06 .lookbook{
  overflow:hidden;
}
.t06 .look-grid{
  display:grid;
  grid-template-columns:repeat(12,1fr);
  gap:var(--space-4) 2vw;
  position:relative;
}
.t06 .look-card{
  position:relative;
}
.t06 .look-card:nth-of-type(1){grid-column:1/5;}
.t06 .look-card:nth-of-type(2){grid-column:5/9;margin-top:var(--space-5);}
.t06 .look-card:nth-of-type(3){grid-column:9/13;margin-top:calc(var(--space-5) * -0.4);}
.t06 .look-figure{
  position:relative;
  aspect-ratio:3/4.2;
  border:1px solid var(--gray-line);
  background:
    linear-gradient(200deg,var(--white) 0%,var(--paper) 60%,#E9E6DE 100%);
  overflow:hidden;
}
.t06 .look-figure svg{
  position:absolute;
  inset:9% 14%;
  width:72%;
  height:82%;
  color:var(--black);
  transition:transform .8s var(--ease-out);
}
.t06 .look-card:hover .look-figure svg{
  transform:translateY(-10px) scale(1.02);
}
.t06 .look-figure .shade{
  position:absolute;
  inset:auto 0 0 0;
  height:38%;
  background:linear-gradient(180deg,rgba(18,17,16,0) 0%,rgba(18,17,16,.06) 100%);
}
.t06 .look-figure .tag{
  position:absolute;
  top:14px;
  left:14px;
  font-size:var(--fs-micro);
  letter-spacing:.3em;
  background:var(--black);
  color:var(--white);
  padding:6px 12px;
}
.t06 .look-meta{
  margin-top:18px;
  display:flex;
  justify-content:space-between;
  align-items:baseline;
  gap:12px;
  border-bottom:1px solid var(--gray-line);
  padding-bottom:14px;
  transition:border-color .4s ease;
}
.t06 .look-card:hover .look-meta{
  border-color:var(--black);
}
.t06 .look-meta h3{
  font-family:var(--serif);
  font-weight:500;
  font-size:1.12rem;
  letter-spacing:.02em;
}
.t06 .look-meta .price{
  font-size:var(--fs-small);
  font-weight:600;
  letter-spacing:.04em;
  white-space:nowrap;
}
.t06 .look-desc{
  margin-top:12px;
  font-size:var(--fs-small);
  color:var(--gray-warm);
  line-height:1.85;
}
.t06 .look-side{
  position:absolute;
  right:-3vw;
  top:6%;
  display:none;
}
.t06 .look-foot{
  margin-top:var(--space-5);
  display:flex;
  justify-content:center;
}

/* ============================================================
   5-4. 섹션 04 — 아틀리에
   ============================================================ */
.t06 .atelier{
  background:var(--black);
  color:var(--white);
}
.t06 .atelier .eyebrow{
  color:var(--gray-soft);
}
.t06 .atelier .eyebrow::before{
  background:var(--gray-soft);
}
.t06 .atelier .section-num{
  -webkit-text-stroke:1px var(--gray-warm);
}
@supports not (-webkit-text-stroke:1px black){
  .t06 .atelier .section-num{color:var(--gray-warm);}
}
.t06 .atelier-grid{
  display:grid;
  grid-template-columns:minmax(0,5fr) minmax(0,7fr);
  gap:6vw;
  align-items:center;
}
.t06 .atelier-visual{
  position:relative;
  aspect-ratio:4/5;
  border:1px solid rgba(252,252,250,.25);
  background:
    radial-gradient(90% 70% at 70% 20%,rgba(252,252,250,.10) 0%,rgba(252,252,250,0) 60%),
    linear-gradient(200deg,#1C1A18 0%,#121110 100%);
  overflow:hidden;
}
.t06 .atelier-visual svg{
  position:absolute;
  inset:12% 16%;
  width:68%;
  height:76%;
  color:var(--white);
  opacity:.92;
}
.t06 .atelier-visual .stitch{
  position:absolute;
  left:8%;
  right:8%;
  bottom:9%;
  height:1px;
  background:repeating-linear-gradient(90deg,var(--gray-soft) 0 10px,transparent 10px 18px);
}
.t06 .atelier-copy h2{
  font-family:var(--serif);
  font-weight:400;
  font-size:var(--fs-h2);
  line-height:1.55;
  margin-bottom:var(--space-3);
  text-wrap:balance;
}
.t06 .atelier-copy p{
  color:var(--gray-soft);
  max-width:58ch;
}
.t06 .atelier-copy p + p{
  margin-top:var(--space-2);
}
.t06 .atelier-list{
  margin-top:var(--space-4);
  border-top:1px solid rgba(252,252,250,.2);
}
.t06 .atelier-list li{
  display:flex;
  align-items:baseline;
  gap:22px;
  padding:18px 0;
  border-bottom:1px solid rgba(252,252,250,.2);
}
.t06 .atelier-list .no{
  font-family:var(--serif);
  font-weight:300;
  font-size:.95rem;
  color:var(--gray-soft);
  min-width:2.4em;
}
.t06 .atelier-list .label{
  font-weight:600;
  font-size:var(--fs-small);
  letter-spacing:.08em;
  min-width:9em;
}
.t06 .atelier-list .desc{
  font-size:var(--fs-small);
  color:var(--gray-soft);
}

/* ============================================================
   6. 사회적 증거 — 에디터 노트 & 수치
   ============================================================ */
.t06 .proof{
  padding:var(--space-6) 0;
}
.t06 .stats-row{
  display:grid;
  grid-template-columns:repeat(4,1fr);
  border-top:1px solid var(--black);
  border-bottom:1px solid var(--black);
  margin-bottom:var(--space-5);
}
.t06 .stat{
  padding:clamp(1.6rem,3vw,2.6rem) 1.4rem;
  text-align:center;
  position:relative;
}
.t06 .stat + .stat::before{
  content:"";
  position:absolute;
  left:0;
  top:18%;
  bottom:18%;
  width:1px;
  background:var(--gray-line);
}
.t06 .stat .value{
  font-family:var(--serif);
  font-weight:300;
  font-size:clamp(2rem,4.4vw,3.4rem);
  line-height:1.1;
  letter-spacing:-.02em;
}
.t06 .stat .value small{
  font-size:.45em;
  font-weight:400;
  color:var(--gray-warm);
  margin-left:2px;
}
.t06 .stat .label{
  margin-top:10px;
  font-size:var(--fs-micro);
  letter-spacing:.24em;
  color:var(--gray-warm);
  text-transform:uppercase;
}
.t06 .quotes-grid{
  display:grid;
  grid-template-columns:repeat(12,1fr);
  gap:var(--space-3) 2vw;
}
.t06 .quote-card{
  border-top:1px solid var(--black);
  padding-top:26px;
  display:flex;
  flex-direction:column;
  gap:20px;
}
.t06 .quote-card:nth-child(1){grid-column:1/5;}
.t06 .quote-card:nth-child(2){grid-column:5/9;margin-top:var(--space-4);}
.t06 .quote-card:nth-child(3){grid-column:9/13;margin-top:var(--space-2);}
.t06 .quote-card .mark{
  font-family:var(--serif);
  font-size:3rem;
  line-height:.6;
  color:var(--gray-soft);
}
.t06 .quote-card blockquote{
  font-family:var(--serif);
  font-weight:400;
  font-size:1.02rem;
  line-height:2;
  flex:1;
}
.t06 .quote-card figcaption{
  font-size:var(--fs-small);
  color:var(--gray-warm);
}
.t06 .quote-card figcaption strong{
  display:block;
  color:var(--black);
  font-weight:600;
  letter-spacing:.04em;
}

/* ============================================================
   7. CTA — 예약 구매
   ============================================================ */
.t06 .cta{
  background:var(--paper);
  border-top:1px solid var(--gray-line);
  padding:var(--space-6) 0;
  position:relative;
  overflow:hidden;
}
.t06 .cta::before{
  content:"HUIWA";
  position:absolute;
  right:-2vw;
  top:-4vw;
  font-family:var(--serif);
  font-weight:200;
  font-size:clamp(6rem,18vw,15rem);
  letter-spacing:.06em;
  color:transparent;
  -webkit-text-stroke:1px var(--gray-line);
  pointer-events:none;
  user-select:none;
}
.t06 .cta-inner{
  position:relative;
  display:grid;
  grid-template-columns:minmax(0,5fr) minmax(0,6fr);
  gap:6vw;
  align-items:start;
}
.t06 .cta-copy h2{
  font-family:var(--serif);
  font-weight:500;
  font-size:var(--fs-display);
  line-height:1.4;
  margin:18px 0 22px;
  text-wrap:balance;
}
.t06 .cta-copy p{
  color:var(--gray-warm);
  max-width:44ch;
}
.t06 .cta-copy .period{
  margin-top:var(--space-3);
  display:inline-block;
  border:1px solid var(--black);
  padding:12px 20px;
  font-size:var(--fs-small);
  font-weight:600;
  letter-spacing:.1em;
  background:var(--white);
}
.t06 .price-list{
  border-top:1px solid var(--black);
}
.t06 .price-item{
  display:grid;
  grid-template-columns:auto 1fr auto;
  align-items:baseline;
  gap:18px;
  padding:22px 4px;
  border-bottom:1px solid var(--gray-line);
  transition:background .35s ease,padding .35s var(--ease-out);
}
.t06 .price-item:hover{
  background:var(--white);
  padding-left:14px;
}
.t06 .price-item .idx{
  font-family:var(--serif);
  font-weight:300;
  color:var(--gray-soft);
  font-size:.95rem;
}
.t06 .price-item .name{
  font-family:var(--serif);
  font-weight:500;
  font-size:1.06rem;
}
.t06 .price-item .name small{
  display:block;
  font-family:var(--sans);
  font-size:var(--fs-micro);
  letter-spacing:.16em;
  color:var(--gray-warm);
  margin-top:4px;
}
.t06 .price-item .won{
  font-weight:600;
  letter-spacing:.02em;
  white-space:nowrap;
}
.t06 .price-item .won del{
  display:block;
  text-align:right;
  font-weight:400;
  font-size:var(--fs-micro);
  color:var(--gray-soft);
}
.t06 .cta-actions{
  margin-top:var(--space-3);
  display:flex;
  align-items:center;
  gap:24px;
  flex-wrap:wrap;
}
.t06 .cta-note{
  margin-top:16px;
  font-size:var(--fs-micro);
  letter-spacing:.06em;
  color:var(--gray-warm);
}

/* ============================================================
   8. FAQ 아코디언
   ============================================================ */
.t06 .faq{
  padding:var(--space-6) 0;
}
.t06 .faq-wrap{
  display:grid;
  grid-template-columns:minmax(0,4fr) minmax(0,8fr);
  gap:5vw;
  align-items:start;
}
.t06 .faq-intro p{
  margin-top:18px;
  color:var(--gray-warm);
  font-size:var(--fs-small);
  max-width:32ch;
}
.t06 .faq-list{
  border-top:1px solid var(--black);
}
.t06 .faq-item{
  border-bottom:1px solid var(--gray-line);
}
.t06 .faq-q{
  width:100%;
  display:flex;
  align-items:baseline;
  gap:20px;
  text-align:left;
  padding:24px 4px;
  transition:padding .35s var(--ease-out);
}
.t06 .faq-q:hover{
  padding-left:12px;
}
.t06 .faq-q .q-idx{
  font-family:var(--serif);
  font-weight:300;
  color:var(--gray-soft);
  font-size:.95rem;
  min-width:2.2em;
}
.t06 .faq-q .q-text{
  flex:1;
  font-family:var(--serif);
  font-weight:500;
  font-size:1.05rem;
  line-height:1.6;
}
.t06 .faq-q .q-icon{
  position:relative;
  width:14px;
  height:14px;
  flex:none;
  align-self:center;
}
.t06 .faq-q .q-icon::before,
.t06 .faq-q .q-icon::after{
  content:"";
  position:absolute;
  background:var(--black);
  transition:transform .45s var(--ease-out);
}
.t06 .faq-q .q-icon::before{
  left:0;
  top:50%;
  width:100%;
  height:1.5px;
  margin-top:-.75px;
}
.t06 .faq-q .q-icon::after{
  top:0;
  left:50%;
  width:1.5px;
  height:100%;
  margin-left:-.75px;
}
.t06 .faq-item.is-open .q-icon::after{
  transform:scaleY(0);
}
.t06 .faq-a{
  display:grid;
  grid-template-rows:0fr;
  transition:grid-template-rows .55s var(--ease-out);
}
.t06 .faq-item.is-open .faq-a{
  grid-template-rows:1fr;
}
.t06 .faq-a-inner{
  overflow:hidden;
  min-height:0;
  padding:0 4px 0 calc(2.2em + 24px);
  font-size:var(--fs-small);
  color:var(--gray-warm);
  line-height:2;
  max-width:64ch;
}
.t06 .faq-item.is-open .faq-a-inner{
  padding-bottom:26px;
}

/* ============================================================
   9. 푸터
   ============================================================ */
.t06 .site-footer{
  background:var(--black);
  color:var(--white);
  padding:var(--space-5) 0 var(--space-3);
}
.t06 .footer-top{
  display:grid;
  grid-template-columns:minmax(0,5fr) minmax(0,3fr) minmax(0,4fr);
  gap:5vw;
  padding-bottom:var(--space-4);
  border-bottom:1px solid rgba(252,252,250,.18);
}
.t06 .footer-brand .logo{
  font-family:var(--serif);
  font-size:2rem;
  font-weight:600;
  letter-spacing:.16em;
}
.t06 .footer-brand p{
  margin-top:16px;
  font-size:var(--fs-small);
  color:var(--gray-soft);
  max-width:34ch;
  line-height:2;
}
.t06 .footer-col h4{
  font-size:var(--fs-micro);
  letter-spacing:.3em;
  text-transform:uppercase;
  color:var(--gray-soft);
  margin-bottom:20px;
  font-weight:600;
}
.t06 .footer-col ul li{
  margin-bottom:12px;
}
.t06 .footer-col a{
  font-size:var(--fs-small);
  letter-spacing:.04em;
  border-bottom:1px solid transparent;
  transition:border-color .3s ease;
}
.t06 .footer-col a:hover{
  border-bottom-color:var(--white);
}
.t06 .newsletter p{
  font-size:var(--fs-small);
  color:var(--gray-soft);
  margin-bottom:18px;
  line-height:2;
}
.t06 .newsletter-form{
  display:flex;
  border-bottom:1px solid var(--white);
}
.t06 .newsletter-form input{
  flex:1;
  min-width:0;
  background:transparent;
  border:none;
  color:var(--white);
  font-family:inherit;
  font-size:var(--fs-small);
  padding:12px 0;
  outline:none;
}
.t06 .newsletter-form input::placeholder{
  color:var(--gray-warm);
}
.t06 .newsletter-form button{
  font-size:var(--fs-small);
  font-weight:600;
  letter-spacing:.18em;
  padding:12px 0 12px 18px;
  transition:opacity .3s ease;
}
.t06 .newsletter-form button:hover{
  opacity:.6;
}
.t06 .newsletter .form-msg{
  margin-top:12px;
  font-size:var(--fs-micro);
  color:var(--gray-soft);
  letter-spacing:.06em;
  min-height:1.4em;
}
.t06 .footer-bottom{
  padding-top:var(--space-3);
  display:flex;
  justify-content:space-between;
  align-items:center;
  gap:20px;
  flex-wrap:wrap;
  font-size:var(--fs-micro);
  letter-spacing:.14em;
  color:var(--gray-warm);
}
.t06 .footer-bottom .season-mark{
  font-family:var(--serif);
  letter-spacing:.3em;
}

/* ============================================================
   10. 접근성 · 모션 감소
   ============================================================ */
.t06 :focus-visible{
  outline:2px solid var(--black);
  outline-offset:3px;
}
.t06 .site-footer :focus-visible,
.t06 .atelier :focus-visible{
  outline-color:var(--white);
}
.t06 .skip-link{
  position:fixed;
  left:-9999px;
  top:0;
  z-index:200;
  background:var(--black);
  color:var(--white);
  padding:12px 20px;
  font-size:var(--fs-small);
}
.t06 .skip-link:focus{
  left:12px;
  top:12px;
}
@media (prefers-reduced-motion:reduce){
  .t06,
  .t06 *,
  .t06 *::before,
  .t06 *::after{
    animation-duration:.01ms !important;
    animation-iteration-count:1 !important;
    transition-duration:.01ms !important;
    scroll-behavior:auto !important;
  }
  .t06 .reveal,
  .t06 .reveal-left,
  .t06 .reveal-right{
    opacity:1;
    transform:none;
  }
  .t06 .hero-title .row em{
    transform:none;
  }
  .t06 .ticker-track{
    animation:none;
  }
}

/* ============================================================
   11. 반응형
   ============================================================ */
@media (min-width:1100px){
  .t06 .mag-head .head-meta{
    display:block;
  }
  .t06 .look-side{
    display:block;
  }
}
@media (max-width:1024px){
  .t06 .hero-grid{
    grid-template-columns:1fr;
    gap:var(--space-4);
    padding-bottom:var(--space-5);
  }
  .t06 .hero-visual{
    max-width:420px;
    margin-inline:auto;
    width:100%;
  }
  .t06 .hero-num{
    right:2vw;
    bottom:-2vh;
  }
  .t06 .hero-side{
    display:none;
  }
  .t06 .philosophy-grid,
  .t06 .atelier-grid,
  .t06 .cta-inner,
  .t06 .faq-wrap{
    grid-template-columns:1fr;
    gap:var(--space-4);
  }
  .t06 .philosophy-visual{
    max-width:520px;
  }
  .t06 .material-card:nth-child(1){grid-column:1/8;}
  .t06 .material-card:nth-child(2){grid-column:6/13;margin-top:var(--space-3);}
  .t06 .material-card:nth-child(3){grid-column:2/9;margin-top:0;}
  .t06 .look-card:nth-of-type(1){grid-column:1/7;}
  .t06 .look-card:nth-of-type(2){grid-column:7/13;margin-top:var(--space-4);}
  .t06 .look-card:nth-of-type(3){grid-column:3/10;margin-top:var(--space-2);}
  .t06 .quote-card:nth-child(1){grid-column:1/7;}
  .t06 .quote-card:nth-child(2){grid-column:7/13;margin-top:var(--space-3);}
  .t06 .quote-card:nth-child(3){grid-column:2/10;margin-top:var(--space-2);}
}
@media (max-width:820px){
  .t06 .nav-links{
    display:none;
  }
  .t06 .hamburger{
    display:flex;
  }
  .t06 .stats-row{
    grid-template-columns:repeat(2,1fr);
  }
  .t06 .stat:nth-child(3)::before{
    display:none;
  }
  .t06 .stat:nth-child(n+3){
    border-top:1px solid var(--gray-line);
  }
  .t06 .footer-top{
    grid-template-columns:1fr;
    gap:var(--space-4);
  }
}
@media (max-width:640px){
  .t06{
    --nav-h:64px;
    --space-5:4.5rem;
    --space-6:6rem;
  }
  .t06 .hero{
    padding-top:calc(var(--nav-h) + 3vh);
  }
  .t06 .hero-visual{
    max-width:320px;
    max-height:none;
  }
  .t06 .hero-num{
    font-size:clamp(4.5rem,22vw,7rem);
    right:4vw;
  }
  .t06 .mag-head{
    flex-direction:column;
    align-items:flex-start;
    gap:8px;
  }
  .t06 .mag-head .section-num{
    margin-bottom:-.6rem;
  }
  .t06 .material-card:nth-child(1),
  .t06 .material-card:nth-child(2),
  .t06 .material-card:nth-child(3){
    grid-column:1/13;
    margin-top:0;
  }
  .t06 .look-card:nth-of-type(1),
  .t06 .look-card:nth-of-type(2),
  .t06 .look-card:nth-of-type(3){
    grid-column:1/13;
    margin-top:0;
  }
  .t06 .look-card:nth-of-type(2) .look-figure{
    margin-left:8%;
  }
  .t06 .look-card:nth-of-type(3) .look-figure{
    margin-right:8%;
  }
  .t06 .quote-card:nth-child(1),
  .t06 .quote-card:nth-child(2),
  .t06 .quote-card:nth-child(3){
    grid-column:1/13;
    margin-top:0;
  }
  .t06 .philosophy-visual .offset-box{
    right:0;
  }
  .t06 .faq-a-inner{
    padding-left:4px;
  }
  .t06 .price-item{
    grid-template-columns:1fr auto;
  }
  .t06 .price-item .idx{
    display:none;
  }
}
      `}</style>

      <a className="skip-link" href="#t06-main">본문으로 바로가기</a>

      {/* ==========================================================
          헤더 / 내비게이션
          ========================================================== */}
      <header className={`site-header${scrolled ? ' is-scrolled' : ''}`}>
        <div className="nav-inner">
          <a href="#t06-hero" className="brand-logo" aria-label="희와 홈으로">
            희와 <small>HUIWA</small>
          </a>
          <nav className="nav-links" aria-label="주요 메뉴">
            <a href="#t06-philosophy">컬렉션</a>
            <a href="#t06-material">소재</a>
            <a href="#t06-lookbook">룩북</a>
            <a href="#t06-atelier">아틀리에</a>
            <a href="#t06-faq">안내</a>
          </nav>
          <a href="#t06-cta" className="nav-cta">예약 구매</a>
          <button
            type="button"
            className="hamburger"
            aria-expanded={menuOpen}
            aria-controls="t06-mobile-menu"
            aria-label={menuOpen ? '메뉴 닫기' : '메뉴 열기'}
            onClick={() => setMenuOpen((v) => !v)}
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </header>

      {/* 모바일 전체화면 메뉴 */}
      <div
        className={`mobile-menu${menuOpen ? ' is-open' : ''}`}
        id="t06-mobile-menu"
        aria-hidden={!menuOpen}
      >
        <nav aria-label="모바일 메뉴">
          <a href="#t06-philosophy" onClick={() => setMenuOpen(false)}><i>01</i>컬렉션</a>
          <a href="#t06-material" onClick={() => setMenuOpen(false)}><i>02</i>소재</a>
          <a href="#t06-lookbook" onClick={() => setMenuOpen(false)}><i>03</i>룩북</a>
          <a href="#t06-atelier" onClick={() => setMenuOpen(false)}><i>04</i>아틀리에</a>
          <a href="#t06-cta" onClick={() => setMenuOpen(false)}><i>05</i>예약 구매</a>
        </nav>
        <p className="menu-foot">
          희와 HUIWA — 26 F/W 「검정의 온도」<br />서울 성수 아틀리에에서 짓다
        </p>
      </div>

      <main id="t06-main">
        {/* ==========================================================
            히어로
            ========================================================== */}
        <section className="hero" id="t06-hero" aria-label="26 F/W 컬렉션 소개">
          <p className="hero-side vertical-text">HUIWA · TWENTY-SIX FALL WINTER</p>
          <div className="hero-grid">
            <div className="hero-copy">
              <div className="hero-season">
                <span className="line" aria-hidden="true"></span>
                <span>26 F/W Collection — 검정의 온도</span>
              </div>
              <h1 className="hero-title">
                <span className="row"><em>검정은 가장 깊은 색이 아니라,</em></span>
                <span className="row"><em className="thin">가장 조용한</em></span>
                <span className="row"><em>색이다.</em></span>
              </h1>
              <p className="hero-sub">
                희와의 여섯 번째 겨울. 몽골 고비의 캐시미어와 타스마니아의 메리노 울로
                지은 열두 벌이, 소리 없이 계절의 온도를 바꿉니다. 장식을 걷어낸 자리에
                남은 것은 실루엣과 촉감, 그리고 입는 사람의 태도뿐입니다.
              </p>
              <div className="hero-actions">
                <a href="#t06-cta" className="btn-primary">
                  컬렉션 예약 구매 <span className="arrow" aria-hidden="true">→</span>
                </a>
                <a href="#t06-philosophy" className="btn-ghost">디자이너 노트 읽기</a>
              </div>
            </div>
            <div className="hero-visual" aria-hidden="true">
              <span className="frame"></span>
              <div className="panel"></div>
              {/* 추상 라인 드로잉: 롱 더블 코트 */}
              <svg
                className="garment"
                viewBox="0 0 220 340"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                role="img"
                aria-label="롱 코트 라인 드로잉"
              >
                <path d="M110 22c-9 0-16 7-16 15 0 6 3.5 11 9 13" />
                <path d="M110 22c9 0 16 7 16 15 0 6-3.5 11-9 13" />
                <path d="M103 50 80 68l30 48" />
                <path d="M117 50l23 18-30 48" />
                <path d="M80 68C61 76 50 91 47 110l-15 92" />
                <path d="M140 68c19 8 30 23 33 42l15 92" />
                <path d="M32 202l16 6 8-40" />
                <path d="M188 202l-16 6-8-40" />
                <path d="M60 128 48 318h48l7-118" />
                <path d="M160 128l12 190h-48l-7-118" />
                <path d="M110 116v202" />
                <path d="M74 186h72" strokeDasharray="3 6" />
                <circle cx="99" cy="150" r="2.4" fill="currentColor" stroke="none" />
                <circle cx="99" cy="212" r="2.4" fill="currentColor" stroke="none" />
                <circle cx="121" cy="150" r="2.4" fill="currentColor" stroke="none" />
                <circle cx="121" cy="212" r="2.4" fill="currentColor" stroke="none" />
              </svg>
            </div>
            <span className="hero-num" aria-hidden="true">26</span>
          </div>
          <div className="hero-scroll" aria-hidden="true">
            <span>SCROLL</span>
            <span className="bar"></span>
          </div>
        </section>

        {/* 에디토리얼 티커 */}
        <div className="ticker" aria-hidden="true">
          <div className="ticker-track">
            <span>희와 26 F/W 검정의 온도</span>
            <span>THE TEMPERATURE OF BLACK</span>
            <span>고비 캐시미어</span>
            <span>타스마니아 메리노</span>
            <span>성수 아틀리에</span>
            <span>열두 벌의 겨울</span>
            <span>희와 26 F/W 검정의 온도</span>
            <span>THE TEMPERATURE OF BLACK</span>
            <span>고비 캐시미어</span>
            <span>타스마니아 메리노</span>
            <span>성수 아틀리에</span>
            <span>열두 벌의 겨울</span>
          </div>
        </div>

        {/* ==========================================================
            섹션 01 — 컬렉션 철학
            ========================================================== */}
        <section className="mag-section philosophy" id="t06-philosophy">
          <div className="container">
            <div className="mag-head reveal">
              <span className="section-num" aria-hidden="true">01</span>
              <div>
                <span className="eyebrow">Collection Note</span>
                <h2>덜어낼수록,<br />선명해지는 것들</h2>
              </div>
              <div className="head-meta" aria-hidden="true">
                SEOUL — SEONGSU<br />
                EDITORIAL NO.06
              </div>
            </div>
            <div className="philosophy-grid">
              <div className="philosophy-copy">
                <p className="lede serif reveal">
                  이번 겨울, 희와는 색을 버리는 대신 온도를 얻었습니다.
                  검정과 흰색 사이의 미세한 층위 — 그 사이에서 옷은
                  비로소 입는 사람의 이야기가 됩니다.
                </p>
                <div className="body reveal" style={{ '--rd': '.1s' }}>
                  <p>
                    「검정의 온도」는 침묵에 관한 컬렉션입니다. 유행하는 실루엣도,
                    계절마다 바뀌는 장식도 이번 겨울의 주인공이 아닙니다. 희와의
                    패턴사들은 지난 열 달 동안 단 하나의 질문에 매달렸습니다.
                    "십 년 뒤에도 이 어깨선이 아름다울 것인가."
                  </p>
                  <p>
                    그래서 열두 벌뿐입니다. 코트 네 벌, 니트 세 벌, 트라우저 세 벌,
                    드레스 두 벌. 모든 피스는 성수동 아틀리에에서 재단되고, 마지막
                    단춧구멍까지 손으로 마무리됩니다. 대량으로 만들지 않는 것은
                    고집이 아니라, 옷을 오래 입게 하는 가장 정직한 방법이기 때문입니다.
                  </p>
                </div>
                <div className="designer-note reveal" style={{ '--rd': '.2s' }}>
                  <blockquote className="serif">
                    "옷이 말을 아낄수록 입는 사람의 목소리는 또렷해집니다.
                    저는 옷이 배경이 되기를 바랍니다. 아주 잘 지어진, 조용한 배경."
                  </blockquote>
                  <cite>— 윤이서, 희와 크리에이티브 디렉터</cite>
                </div>
              </div>
              <div className="philosophy-visual reveal-right">
                <div className="art">
                  <span className="circle" aria-hidden="true"></span>
                  {/* 추상 라인 드로잉: 슬립 드레스 */}
                  <svg
                    viewBox="0 0 200 320"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    role="img"
                    aria-label="드레스 라인 드로잉"
                  >
                    <path d="M78 24l8 34" />
                    <path d="M122 24l-8 34" />
                    <path d="M86 58c9 9 19 9 28 0" />
                    <path d="M86 58c-17 10-26 27-28 46l-17 174c32 12 86 12 118 0L142 104c-2-19-11-36-28-46" />
                    <path d="M74 150l-12 132" strokeDasharray="2 7" />
                    <path d="M126 150l12 132" strokeDasharray="2 7" />
                    <path d="M100 120v160" strokeDasharray="2 7" />
                    <path d="M64 118c22 10 50 10 72 0" />
                  </svg>
                </div>
                <div className="offset-box" aria-hidden="true">
                  <p>흰 것은 더 희게<br />검은 것은 더 깊게</p>
                </div>
                <div className="caption">
                  <span>LOOK — SILENCE DRESS</span>
                  <span>FIG. 01</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ==========================================================
            섹션 02 — 소재
            ========================================================== */}
        <section className="mag-section material" id="t06-material">
          <div className="container">
            <div className="mag-head reveal">
              <span className="section-num" aria-hidden="true">02</span>
              <div>
                <span className="eyebrow">Fabric Story</span>
                <h2>손끝이 먼저 아는<br />세 가지 원단</h2>
              </div>
              <div className="head-meta" aria-hidden="true">
                RAW MATERIAL<br />
                TRACEABLE SOURCING
              </div>
            </div>
            <div className="material-grid">
              <article className="material-card reveal">
                <span className="idx serif" aria-hidden="true">Ⅰ</span>
                <h3>고비 베이비 캐시미어</h3>
                <p className="origin">Gobi Desert, Mongolia — 15.2㎛</p>
                <p>
                  생후 첫 빗질에서만 얻는 언더코트를 씁니다. 한 마리에서 나오는 양은
                  겨우 30그램. 코트 한 벌을 위해 마흔 마리 분량의 솜털이 모입니다.
                  평균 섬도 15.2미크론 — 피부에 닿는 순간, 무게가 아니라 온기만
                  남는 이유입니다.
                </p>
                <div className="swatch" aria-hidden="true"></div>
              </article>
              <article className="material-card reveal" style={{ '--rd': '.12s' }}>
                <span className="idx serif" aria-hidden="true">Ⅱ</span>
                <h3>타스마니아 슈퍼파인 메리노</h3>
                <p className="origin">Tasmania, Australia — 17.5㎛</p>
                <p>
                  비가 잦고 서늘한 섬에서 자란 양의 털은 결이 길고 곧습니다.
                  희와는 이 원모를 이탈리아 비엘라의 방적소에서 2/60수로 뽑아,
                  니트가 늘어지지 않고 삼 년을 버티게 합니다. 보풀 대신
                  은은한 광택이 자리를 지킵니다.
                </p>
                <div className="swatch" aria-hidden="true"></div>
              </article>
              <article className="material-card reveal" style={{ '--rd': '.24s' }}>
                <span className="idx serif" aria-hidden="true">Ⅲ</span>
                <h3>리사이클 울 멜란지</h3>
                <p className="origin">Prato, Italy — Recycled 78%</p>
                <p>
                  버려진 스웨터를 색깔별로 해체해 다시 뽑은 실. 염색 공정을
                  생략해 물 사용량을 92% 줄였습니다. 회색은 염료가 아니라
                  시간이 만든 색입니다.
                </p>
                <div className="swatch" aria-hidden="true"></div>
              </article>
              <div className="material-note reveal" style={{ '--rd': '.1s' }}>
                <strong className="serif">원산지 추적 보증</strong>
                <span>
                  모든 원단은 목장 단위까지 추적 가능한 로트 번호를 갖습니다. 제품 안쪽
                  라벨의 번호를 홈페이지에 입력하면, 당신의 코트가 어느 계절 어느 목장에서
                  시작되었는지 확인할 수 있습니다.
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* ==========================================================
            섹션 03 — 룩북
            ========================================================== */}
        <section className="mag-section lookbook" id="t06-lookbook">
          <div className="container">
            <div className="mag-head reveal">
              <span className="section-num" aria-hidden="true">03</span>
              <div>
                <span className="eyebrow">Lookbook</span>
                <h2>열두 벌 중,<br />세 벌의 기록</h2>
              </div>
              <div className="head-meta" aria-hidden="true">
                12 PIECES ONLY<br />
                NUMBERED EDITION
              </div>
            </div>
            <div className="look-grid">
              <p className="look-side vertical-text" aria-hidden="true">
                THE TEMPERATURE OF BLACK — 26 FW
              </p>

              <article className="look-card reveal">
                <div className="look-figure">
                  <span className="tag">LOOK 01</span>
                  {/* 추상 라인 드로잉: 맥시 코트 */}
                  <svg
                    viewBox="0 0 220 340"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    role="img"
                    aria-label="온도 코트 라인 드로잉"
                  >
                    <path d="M110 26c-8 0-15 6-15 14 0 5 3 10 8 12" />
                    <path d="M110 26c8 0 15 6 15 14 0 5-3 10-8 12" />
                    <path d="M104 52 84 70l26 42" />
                    <path d="M116 52l20 18-26 42" />
                    <path d="M84 70C66 78 56 92 53 110l-13 86 15 5" />
                    <path d="M136 70c18 8 28 22 31 40l13 86-15 5" />
                    <path d="M64 130 54 316h44l6-104" />
                    <path d="M156 130l10 186h-44l-6-104" />
                    <path d="M110 112v204" />
                    <path d="M78 180h64" strokeDasharray="3 6" />
                  </svg>
                  <span className="shade" aria-hidden="true"></span>
                </div>
                <div className="look-meta">
                  <h3>온도 코트 — 오버사이즈 더블</h3>
                  <span className="price">₩1,480,000</span>
                </div>
                <p className="look-desc">
                  고비 베이비 캐시미어 100%. 어깨선을 3도 낮춰 목이 파묻히는
                  겨울의 자세까지 계산한 패턴. 안감 없이 두 겹을 손으로 감침질해
                  안팎이 모두 완성면입니다.
                </p>
              </article>

              <article className="look-card reveal" style={{ '--rd': '.14s' }}>
                <div className="look-figure">
                  <span className="tag">LOOK 02</span>
                  {/* 추상 라인 드로잉: 하이넥 니트 */}
                  <svg
                    viewBox="0 0 220 300"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    role="img"
                    aria-label="침묵 니트 라인 드로잉"
                  >
                    <path d="M88 34h44v22c0 6-44 6-44 0z" />
                    <path d="M88 42v-8m11 10v-10m11 10v-10m11 10v-10m11 8v-8" strokeWidth="1" />
                    <path d="M88 56C66 64 54 80 52 100l-10 62 20 6" />
                    <path d="M132 56c22 8 34 24 36 44l10 62-20 6" />
                    <path d="M62 168l-4 96h104l-4-96" />
                    <path d="M58 234h104" strokeDasharray="2 6" />
                    <path d="M84 250v14m14-14v14m14-14v14m14-14v14m14-14v14" strokeWidth="1" />
                    <path d="M110 60v120" strokeDasharray="2 8" />
                  </svg>
                  <span className="shade" aria-hidden="true"></span>
                </div>
                <div className="look-meta">
                  <h3>침묵 니트 — 하이넥 풀오버</h3>
                  <span className="price">₩428,000</span>
                </div>
                <p className="look-desc">
                  타스마니아 메리노 2/60수, 12게이지 홀가먼트 편직. 봉제선이 없어
                  겨드랑이와 옆선이 배기지 않습니다. 목둘레 리브는 두 번 접어
                  삼 년 뒤에도 처음의 높이를 지킵니다.
                </p>
              </article>

              <article className="look-card reveal" style={{ '--rd': '.28s' }}>
                <div className="look-figure">
                  <span className="tag">LOOK 03</span>
                  {/* 추상 라인 드로잉: 와이드 트라우저 */}
                  <svg
                    viewBox="0 0 220 340"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    role="img"
                    aria-label="여백 트라우저 라인 드로잉"
                  >
                    <path d="M70 40h80l6 34H64z" />
                    <path d="M64 74 46 310h52l12-180 12 180h52L156 74" />
                    <path d="M86 40v-8m48 8v-8" strokeWidth="1" />
                    <path d="M70 56h80" strokeDasharray="3 6" />
                    <path d="M78 120 66 300" strokeDasharray="2 8" />
                    <path d="M142 120l12 180" strokeDasharray="2 8" />
                    <circle cx="110" cy="48" r="2.4" fill="currentColor" stroke="none" />
                  </svg>
                  <span className="shade" aria-hidden="true"></span>
                </div>
                <div className="look-meta">
                  <h3>여백 트라우저 — 와이드 턱</h3>
                  <span className="price">₩386,000</span>
                </div>
                <p className="look-desc">
                  리사이클 울 멜란지, 원턱 와이드 스트레이트. 밑위를 깊게 앉혀
                  걸을 때 원단이 다리보다 반 박자 늦게 따라옵니다. 허리 안쪽
                  그로그랭 테이프까지 같은 회색으로 맞췄습니다.
                </p>
              </article>
            </div>
            <div className="look-foot reveal">
              <a href="#t06-cta" className="btn-primary">
                전체 컬렉션 예약하기 <span className="arrow" aria-hidden="true">→</span>
              </a>
            </div>
          </div>
        </section>

        {/* ==========================================================
            섹션 04 — 아틀리에
            ========================================================== */}
        <section className="mag-section atelier" id="t06-atelier">
          <div className="container">
            <div className="mag-head reveal">
              <span className="section-num" aria-hidden="true">04</span>
              <div>
                <span className="eyebrow">Atelier</span>
                <h2
                  className="serif"
                  style={{ fontSize: 'var(--fs-h2)', fontWeight: 500, lineHeight: 1.4 }}
                >
                  성수, 오전 아홉 시의 작업대
                </h2>
              </div>
              <div className="head-meta" aria-hidden="true">
                SINCE 2021<br />
                14 ARTISANS
              </div>
            </div>
            <div className="atelier-grid">
              <div className="atelier-visual reveal-left" aria-hidden="true">
                {/* 추상 라인 드로잉: 가위와 실패 */}
                <svg
                  viewBox="0 0 200 260"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <circle cx="64" cy="196" r="16" />
                  <circle cx="104" cy="210" r="16" />
                  <path d="M74 182 150 44" />
                  <path d="M112 196 62 40" />
                  <path d="M150 44c6-8 16-6 18 2" />
                  <path d="M62 40c-6-8-16-6-18 2" />
                  <path d="M30 236c40 14 100 14 140 0" strokeDasharray="2 8" />
                  <path d="M156 150v56m10-52v48m-20-48v48" strokeWidth="1" />
                  <rect x="148" y="146" width="26" height="8" />
                  <rect x="148" y="206" width="26" height="8" />
                </svg>
                <span className="stitch"></span>
              </div>
              <div className="atelier-copy">
                <h2 className="reveal">
                  열네 명의 장인이 하루에 지을 수 있는 코트는 세 벌.
                  우리는 그 속도를 지키기로 했습니다.
                </h2>
                <p className="reveal" style={{ '--rd': '.1s' }}>
                  희와의 옷에는 생산 라인이 없습니다. 한 사람의 장인이 재단부터
                  마지막 다림질까지 한 벌을 끝까지 책임지는 '일인일착(一人一着)'
                  방식을 고집합니다. 옷 안쪽 라벨에는 그 옷을 지은 장인의
                  이니셜이 수놓아집니다.
                </p>
                <p className="reveal" style={{ '--rd': '.18s' }}>
                  느린 대신, 오래갑니다. 희와는 모든 제품에 10년 무상 수선을
                  약속합니다. 단추가 떨어져도, 소매가 닳아도, 지은 사람이
                  다시 고칩니다.
                </p>
                <ul className="atelier-list reveal" style={{ '--rd': '.26s' }}>
                  <li>
                    <span className="no serif">01</span>
                    <span className="label">일인일착 제작</span>
                    <span className="desc">한 벌의 처음과 끝을 한 사람이 책임집니다</span>
                  </li>
                  <li>
                    <span className="no serif">02</span>
                    <span className="label">손 마무리 단춧구멍</span>
                    <span className="desc">한 벌당 340땀, 실크 트위스트사 사용</span>
                  </li>
                  <li>
                    <span className="no serif">03</span>
                    <span className="label">10년 무상 수선</span>
                    <span className="desc">구매 후 십 년간 횟수 제한 없이</span>
                  </li>
                  <li>
                    <span className="no serif">04</span>
                    <span className="label">무염색 · 저수공정</span>
                    <span className="desc">컬렉션 전체 물 사용량 전년 대비 41% 절감</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* ==========================================================
            사회적 증거 — 수치 & 에디터 노트
            ========================================================== */}
        <section className="proof" aria-label="희와의 기록과 에디터 노트">
          <div className="container">
            <div className="stats-row reveal">
              <div className="stat">
                <p className="value serif">11<small>일</small></p>
                <p className="label">25 F/W 완판 소요</p>
              </div>
              <div className="stat">
                <p className="value serif">68<small>%</small></p>
                <p className="label">재구매 고객 비율</p>
              </div>
              <div className="stat">
                <p className="value serif">4.9<small>/5.0</small></p>
                <p className="label">구매 후기 평점 · 1,204건</p>
              </div>
              <div className="stat">
                <p className="value serif">10<small>년</small></p>
                <p className="label">무상 수선 보증</p>
              </div>
            </div>
            <div className="quotes-grid">
              <figure className="quote-card reveal">
                <span className="mark serif" aria-hidden="true">“</span>
                <blockquote>
                  올겨울 서울에서 가장 조용하게 도착한 컬렉션. 희와의 검정은
                  트렌드의 검정이 아니라 태도의 검정이다. 온도 코트의 어깨선은
                  올해 국내 브랜드가 그린 선 중 가장 아름답다.
                </blockquote>
                <figcaption>
                  <strong>한지수</strong>
                  패션지 《모드 서울》 피처 디렉터
                </figcaption>
              </figure>
              <figure className="quote-card reveal" style={{ '--rd': '.14s' }}>
                <span className="mark serif" aria-hidden="true">“</span>
                <blockquote>
                  침묵 니트를 삼 년째 입는다. 목둘레가 늘어나면 바꾸려 했는데
                  아직 기회가 없다. 지난달 소매 보풀 수선을 맡겼더니 지은 장인의
                  손편지가 함께 돌아왔다. 옷을 산 게 아니라 관계를 산 기분.
                </blockquote>
                <figcaption>
                  <strong>김도해</strong>
                  25 S/S 구매 고객 · 서면 후기 중
                </figcaption>
              </figure>
              <figure className="quote-card reveal" style={{ '--rd': '.28s' }}>
                <span className="mark serif" aria-hidden="true">“</span>
                <blockquote>
                  촬영장에서 스타일리스트들이 이름을 묻는 옷은 늘 정해져 있다.
                  요란하지 않은데 화면에 남는 옷. 여백 트라우저가 정확히
                  그랬다. 열두 벌만 만든다는 고집이 화면 밖에서도 느껴진다.
                </blockquote>
                <figcaption>
                  <strong>서믈리에</strong>
                  에디토리얼 스튜디오 〈흰밤〉 대표
                </figcaption>
              </figure>
            </div>
          </div>
        </section>

        {/* ==========================================================
            CTA — 예약 구매
            ========================================================== */}
        <section className="cta" id="t06-cta">
          <div className="container cta-inner">
            <div className="cta-copy reveal-left">
              <span className="eyebrow">Pre-Order</span>
              <h2>열두 벌의 겨울,<br />지금 예약하세요</h2>
              <p>
                26 F/W 컬렉션은 예약 수량만큼만 제작합니다. 예약 기간이 끝나면
                같은 옷은 다시 만들지 않습니다. 모든 피스에는 제작 순번과
                장인의 이니셜이 새겨집니다.
              </p>
              <span className="period">예약 기간 — 2026. 7. 14 (화) 오전 10시 마감</span>
              <p className="cta-note">
                예약금 없이 전액 결제 · 출고는 2026년 9월 셋째 주 순차 진행 ·
                예약 취소는 출고 7일 전까지 전액 환불
              </p>
            </div>
            <div className="reveal-right">
              <ul className="price-list">
                <li className="price-item">
                  <span className="idx serif">01</span>
                  <span className="name serif">
                    온도 코트 — 오버사이즈 더블
                    <small>BABY CASHMERE 100% · 4 PIECES</small>
                  </span>
                  <span className="won">₩1,480,000</span>
                </li>
                <li className="price-item">
                  <span className="idx serif">02</span>
                  <span className="name serif">
                    침묵 니트 — 하이넥 풀오버
                    <small>TASMANIAN MERINO · 3 PIECES</small>
                  </span>
                  <span className="won">₩428,000</span>
                </li>
                <li className="price-item">
                  <span className="idx serif">03</span>
                  <span className="name serif">
                    여백 트라우저 — 와이드 턱
                    <small>RECYCLED WOOL 78% · 3 PIECES</small>
                  </span>
                  <span className="won">₩386,000</span>
                </li>
                <li className="price-item">
                  <span className="idx serif">04</span>
                  <span className="name serif">
                    전체 룩 세트 — 코트 + 니트 + 트라우저
                    <small>NUMBERED FULL LOOK · 예약 한정</small>
                  </span>
                  <span className="won"><del>₩2,294,000</del>₩2,090,000</span>
                </li>
              </ul>
              <div className="cta-actions">
                <a href="#t06-faq" className="btn-primary">
                  예약 구매 진행하기 <span className="arrow" aria-hidden="true">→</span>
                </a>
                <a href="#t06-lookbook" className="btn-ghost">룩북 다시 보기</a>
              </div>
            </div>
          </div>
        </section>

        {/* ==========================================================
            FAQ — 배송 · 교환 안내
            ========================================================== */}
        <section className="faq" id="t06-faq">
          <div className="container faq-wrap">
            <div className="faq-intro reveal-left">
              <span className="eyebrow">Guide</span>
              <h2
                className="serif"
                style={{
                  fontSize: 'var(--fs-h2)',
                  fontWeight: 500,
                  lineHeight: 1.45,
                  marginTop: 16,
                }}
              >
                배송과 교환,<br />자주 묻는 질문
              </h2>
              <p>
                답을 찾지 못하셨다면 아틀리에로 직접 물어보세요.
                평일 오전 10시부터 오후 6시까지, 사람이 답합니다.
                <br /><br />atelier@huiwa.kr
              </p>
            </div>
            <div className="faq-list reveal-right">
              {FAQS.map((item, i) => (
                <div className={`faq-item${openFaq === i ? ' is-open' : ''}`} key={item.q}>
                  <button
                    type="button"
                    className="faq-q"
                    aria-expanded={openFaq === i}
                    onClick={() => setOpenFaq(openFaq === i ? -1 : i)}
                  >
                    <span className="q-idx serif">{String(i + 1).padStart(2, '0')}</span>
                    <span className="q-text">{item.q}</span>
                    <span className="q-icon" aria-hidden="true"></span>
                  </button>
                  <div className="faq-a">
                    <div className="faq-a-inner">{item.a}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* ==========================================================
          푸터
          ========================================================== */}
      <footer className="site-footer">
        <div className="container">
          <div className="footer-top">
            <div className="footer-brand">
              <p className="logo serif">희와</p>
              <p>
                흰 것은 더 희게, 검은 것은 더 깊게.
                서울 성수동에서 열네 명의 장인이 계절마다
                열두 벌의 옷을 짓습니다.
              </p>
            </div>
            <div className="footer-col">
              <h4>Menu</h4>
              <ul>
                <li><a href="#t06-philosophy">컬렉션 노트</a></li>
                <li><a href="#t06-material">소재 이야기</a></li>
                <li><a href="#t06-lookbook">26 F/W 룩북</a></li>
                <li><a href="#t06-atelier">아틀리에</a></li>
                <li><a href="#t06-cta">예약 구매</a></li>
              </ul>
            </div>
            <div className="footer-col newsletter">
              <h4>Newsletter</h4>
              <p>
                다음 컬렉션의 첫 소식과 아틀리에의 계절 편지를
                한 달에 한 번 보내드립니다.
              </p>
              <form className="newsletter-form" onSubmit={handleNewsletter} noValidate>
                <label htmlFor="t06-nl-email" className="skip-link">이메일 주소</label>
                <input
                  type="email"
                  id="t06-nl-email"
                  name="email"
                  placeholder="이메일 주소"
                  autoComplete="email"
                  required
                />
                <button type="submit">구독</button>
              </form>
              <p className="form-msg" role="status" aria-live="polite">{formMsg}</p>
            </div>
          </div>
          <div className="footer-bottom">
            <span>© 2026 HUIWA ATELIER. ALL RIGHTS RESERVED.</span>
            <span className="season-mark">26 F/W — THE TEMPERATURE OF BLACK</span>
            <span>서울특별시 성동구 연무장길 · 사업자 000-00-00000</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
