// 템플릿: 해솔 리조트 — 5성급 리조트 호텔 랜딩페이지 / 용도: 호텔·리조트·풀빌라 상업 템플릿 / 메인 컬러: 딥 틸 #0e5e63 + 샌드 베이지 #e8dcc8
import { useEffect, useRef, useState } from 'react';

export const meta = {
  id: '13',
  name: '호텔·리조트 랜딩',
  brand: '해솔 리조트',
  category: '외식·숙박·여행',
  color: 'linear-gradient(135deg,#0e5e63 0%,#157278 55%,#e8dcc8 100%)',
  concept: '딥 틸+샌드 팔레트와 레이어드 웨이브 히어로로 완성한 5성급 남해 오션뷰 리조트',
};

/* ============================================================
   스타일 — 모든 선택자는 .t13 하위로 스코프
   ============================================================ */
const styles = `
.t13 {
  --teal-950: #04262a;
  --teal-900: #073a3f;
  --teal-800: #0a4c52;
  --teal-700: #0e5e63;
  --teal-600: #157278;
  --teal-500: #2a8b90;
  --teal-300: #7fc0c2;
  --teal-100: #d8ecec;
  --sand-500: #b9a37e;
  --sand-400: #cbb897;
  --sand-300: #ddd0b4;
  --sand-200: #e8dcc8;
  --sand-100: #f3ecdd;
  --sand-50:  #faf6ee;
  --ink:      #22302f;
  --ink-soft: #4c5c5a;
  --white:    #ffffff;
  --gold:     #a9853f;
  --gold-deep:#8a6c2e;

  --font-body: "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont,
               "Apple SD Gothic Neo", "Malgun Gothic", system-ui, sans-serif;
  --font-display: "Gowun Batang", "Nanum Myeongjo", "Apple SD Gothic Neo", serif;

  --fs-hero:  clamp(2.4rem, 6.2vw, 4.6rem);
  --fs-h2:    clamp(1.8rem, 3.6vw, 2.7rem);
  --fs-h3:    clamp(1.25rem, 2.2vw, 1.55rem);
  --fs-lead:  clamp(1.02rem, 1.5vw, 1.18rem);
  --fs-body:  1rem;
  --fs-small: 0.875rem;

  --space-1: 0.5rem;
  --space-2: 1rem;
  --space-3: 1.5rem;
  --space-4: 2.5rem;
  --space-5: 4rem;
  --space-6: 6.5rem;

  --radius-sm: 10px;
  --radius-md: 18px;
  --radius-lg: 28px;

  --shadow-soft: 0 10px 30px rgba(7, 58, 63, 0.10);
  --shadow-lift: 0 24px 60px rgba(7, 58, 63, 0.18);
  --ease-out: cubic-bezier(0.22, 1, 0.36, 1);
  --header-h: 76px;

  font-family: var(--font-body);
  font-size: var(--fs-body);
  line-height: 1.7;
  color: var(--ink);
  background: var(--sand-50);
  overflow-x: hidden;
  word-break: keep-all;
  -webkit-text-size-adjust: 100%;
}

/* ---------- 리셋 (스코프 내) ---------- */
.t13 *, .t13 *::before, .t13 *::after { margin: 0; padding: 0; box-sizing: border-box; }
.t13 img, .t13 svg { display: block; max-width: 100%; }
.t13 a { color: inherit; text-decoration: none; }
.t13 ul, .t13 ol { list-style: none; }
.t13 button { font: inherit; cursor: pointer; background: none; border: none; color: inherit; }
.t13 ::selection { background: var(--teal-700); color: var(--sand-100); }
.t13 h1, .t13 h2, .t13 h3 { font-weight: 700; line-height: 1.32; }
.t13 .serif { font-family: var(--font-display); }

.t13 .container {
  width: min(1160px, 100% - 2.5rem);
  margin-inline: auto;
}
@media (max-width: 480px) {
  .t13 .container { width: min(1160px, 100% - 2rem); }
}

.t13 .section { padding-block: var(--space-6); }
.t13 .section--sand { background: var(--sand-100); }
.t13 .section--deep {
  background: linear-gradient(175deg, var(--teal-900) 0%, var(--teal-950) 100%);
  color: var(--sand-100);
}

.t13 .eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 0.6rem;
  font-size: 0.8rem;
  font-weight: 700;
  letter-spacing: 0.32em;
  text-transform: uppercase;
  color: var(--teal-700);
  margin-bottom: var(--space-2);
}
.t13 .eyebrow::before {
  content: "";
  width: 34px;
  height: 1px;
  background: currentColor;
  opacity: 0.7;
}
.t13 .section--deep .eyebrow { color: var(--sand-300); }

.t13 .section-title {
  font-family: var(--font-display);
  font-size: var(--fs-h2);
  color: var(--teal-900);
  margin-bottom: var(--space-2);
}
.t13 .section--deep .section-title { color: var(--sand-100); }
.t13 .section-lead {
  font-size: var(--fs-lead);
  color: var(--ink-soft);
  max-width: 46ch;
}
.t13 .section--deep .section-lead { color: var(--teal-100); }
.t13 .section-head { margin-bottom: var(--space-5); }
.t13 .section-head--center { text-align: center; }
.t13 .section-head--center .section-lead { margin-inline: auto; }
.t13 .section-head--center .eyebrow { justify-content: center; }
.t13 .section-head--center .eyebrow::before { display: none; }

/* ---------- 스크롤 등장 ---------- */
.t13 .reveal {
  opacity: 0;
  transform: translateY(34px);
  transition: opacity 0.9s var(--ease-out), transform 0.9s var(--ease-out);
  transition-delay: var(--reveal-delay, 0s);
}
.t13 .reveal.is-visible { opacity: 1; transform: none; }

/* ---------- 헤더 & 내비게이션 ---------- */
.t13 .site-header {
  position: fixed;
  inset: 0 0 auto 0;
  z-index: 100;
  height: var(--header-h);
  display: flex;
  align-items: center;
  transition: background 0.4s ease, box-shadow 0.4s ease, backdrop-filter 0.4s ease;
}
.t13 .site-header.is-scrolled {
  background: rgba(7, 58, 63, 0.86);
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
  box-shadow: 0 8px 30px rgba(4, 38, 42, 0.35);
}
.t13 .nav {
  width: min(1240px, 100% - 2.5rem);
  margin-inline: auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-3);
}
.t13 .brand {
  display: flex;
  align-items: baseline;
  gap: 0.65rem;
  color: var(--sand-100);
}
.t13 .brand__logo {
  font-family: var(--font-display);
  font-size: 1.5rem;
  font-weight: 700;
  letter-spacing: 0.06em;
}
.t13 .brand__sub {
  font-size: 0.68rem;
  letter-spacing: 0.34em;
  text-transform: uppercase;
  color: var(--sand-300);
}
.t13 .nav__links {
  display: flex;
  align-items: center;
  gap: clamp(1.1rem, 2.4vw, 2.2rem);
}
.t13 .nav__links a {
  position: relative;
  font-size: 0.94rem;
  font-weight: 500;
  color: var(--sand-100);
  padding-block: 0.4rem;
}
.t13 .nav__links a::after {
  content: "";
  position: absolute;
  left: 0;
  bottom: 0;
  width: 100%;
  height: 1.5px;
  background: var(--sand-200);
  transform: scaleX(0);
  transform-origin: right;
  transition: transform 0.35s var(--ease-out);
}
.t13 .nav__links a:hover::after,
.t13 .nav__links a:focus-visible::after { transform: scaleX(1); transform-origin: left; }
.t13 .nav__cta {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.62rem 1.4rem;
  border-radius: 999px;
  background: var(--sand-200);
  color: var(--teal-900) !important;
  font-weight: 700;
  transition: background 0.3s ease, transform 0.3s ease, box-shadow 0.3s ease;
}
.t13 .nav__cta:hover {
  background: var(--white);
  transform: translateY(-2px);
  box-shadow: 0 10px 24px rgba(4, 38, 42, 0.35);
}
.t13 .nav__cta::after { display: none; }

.t13 .nav__toggle {
  display: none;
  flex-direction: column;
  justify-content: center;
  gap: 6px;
  width: 44px;
  height: 44px;
  align-items: center;
  border-radius: 10px;
}
.t13 .nav__toggle span {
  display: block;
  width: 24px;
  height: 2px;
  background: var(--sand-100);
  border-radius: 2px;
  transition: transform 0.35s var(--ease-out), opacity 0.25s ease;
}
.t13 .nav__toggle[aria-expanded="true"] span:nth-child(1) { transform: translateY(8px) rotate(45deg); }
.t13 .nav__toggle[aria-expanded="true"] span:nth-child(2) { opacity: 0; }
.t13 .nav__toggle[aria-expanded="true"] span:nth-child(3) { transform: translateY(-8px) rotate(-45deg); }

@media (max-width: 880px) {
  .t13 .nav__toggle { display: flex; }
  .t13 .nav__links {
    position: fixed;
    top: var(--header-h);
    left: 0;
    right: 0;
    flex-direction: column;
    align-items: stretch;
    gap: 0;
    background: linear-gradient(180deg, rgba(7, 58, 63, 0.98), rgba(4, 38, 42, 0.98));
    backdrop-filter: blur(16px);
    -webkit-backdrop-filter: blur(16px);
    padding: 1rem 1.5rem 2rem;
    transform: translateY(-8px);
    opacity: 0;
    visibility: hidden;
    pointer-events: none;
    transition: opacity 0.35s ease, transform 0.35s var(--ease-out), visibility 0.35s;
    box-shadow: 0 30px 50px rgba(0, 0, 0, 0.3);
  }
  .t13 .nav__links.is-open {
    opacity: 1;
    transform: none;
    visibility: visible;
    pointer-events: auto;
  }
  .t13 .nav__links a {
    padding: 1rem 0.4rem;
    font-size: 1.05rem;
    border-bottom: 1px solid rgba(232, 220, 200, 0.14);
  }
  .t13 .nav__links a::after { display: none; }
  .t13 .nav__cta {
    margin-top: 1.2rem;
    justify-content: center;
    border-bottom: none !important;
  }
}

/* ---------- 히어로 — 레이어드 웨이브 ---------- */
.t13 .hero {
  position: relative;
  min-height: 100svh;
  display: flex;
  flex-direction: column;
  justify-content: center;
  overflow: hidden;
  color: var(--sand-100);
  background:
    radial-gradient(120% 90% at 78% 4%, rgba(233, 214, 176, 0.34) 0%, rgba(233, 214, 176, 0) 46%),
    linear-gradient(180deg, #0b545a 0%, #0e5e63 34%, #0a4c52 62%, #073a3f 100%);
}
.t13 .hero__sun {
  position: absolute;
  top: 9%;
  right: 12%;
  width: clamp(120px, 18vw, 230px);
  aspect-ratio: 1;
  border-radius: 50%;
  background: radial-gradient(circle at 42% 38%, #f7ecd4 0%, #ecd9b2 55%, rgba(236, 217, 178, 0) 72%);
  filter: blur(1px);
  opacity: 0.9;
  animation: t13-sun-breathe 9s ease-in-out infinite;
}
@keyframes t13-sun-breathe {
  0%, 100% { scale: 1; opacity: 0.85; }
  50%      { scale: 1.05; opacity: 1; }
}
.t13 .hero__glow {
  position: absolute;
  top: 30%;
  right: 6%;
  width: 40vw;
  height: 34vh;
  background: linear-gradient(180deg, rgba(233, 214, 176, 0.16), rgba(233, 214, 176, 0));
  transform: skewX(-12deg);
  pointer-events: none;
}
.t13 .hero__inner {
  position: relative;
  z-index: 5;
  padding-top: calc(var(--header-h) + 2rem);
  padding-bottom: clamp(11rem, 26vh, 15rem);
}
.t13 .hero__eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 0.7rem;
  font-size: 0.78rem;
  font-weight: 600;
  letter-spacing: 0.4em;
  text-transform: uppercase;
  color: var(--sand-300);
  margin-bottom: var(--space-3);
  opacity: 0;
  animation: t13-hero-rise 1.1s var(--ease-out) 0.15s forwards;
}
.t13 .hero__eyebrow::before,
.t13 .hero__eyebrow::after {
  content: "";
  width: 30px;
  height: 1px;
  background: var(--sand-400);
}
.t13 .hero__title {
  font-family: var(--font-display);
  font-size: var(--fs-hero);
  line-height: 1.22;
  max-width: 15ch;
  margin-bottom: var(--space-3);
  text-shadow: 0 4px 30px rgba(4, 38, 42, 0.4);
  opacity: 0;
  animation: t13-hero-rise 1.2s var(--ease-out) 0.35s forwards;
}
.t13 .hero__title em {
  font-style: normal;
  color: var(--sand-200);
}
.t13 .hero__lead {
  font-size: var(--fs-lead);
  color: var(--teal-100);
  max-width: 42ch;
  margin-bottom: var(--space-4);
  opacity: 0;
  animation: t13-hero-rise 1.2s var(--ease-out) 0.55s forwards;
}
.t13 .hero__actions {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-2);
  opacity: 0;
  animation: t13-hero-rise 1.2s var(--ease-out) 0.75s forwards;
}
@keyframes t13-hero-rise {
  from { opacity: 0; translate: 0 30px; }
  to   { opacity: 1; translate: 0 0; }
}
.t13 .btn {
  display: inline-flex;
  align-items: center;
  gap: 0.6rem;
  padding: 0.95rem 2.1rem;
  border-radius: 999px;
  font-weight: 700;
  font-size: 0.98rem;
  transition: transform 0.3s var(--ease-out), box-shadow 0.3s ease, background 0.3s ease, color 0.3s ease;
}
.t13 .btn--sand {
  background: var(--sand-200);
  color: var(--teal-900);
  box-shadow: 0 14px 34px rgba(4, 38, 42, 0.35);
}
.t13 .btn--sand:hover { background: var(--white); transform: translateY(-3px); }
.t13 .btn--ghost {
  border: 1.5px solid rgba(232, 220, 200, 0.55);
  color: var(--sand-100);
}
.t13 .btn--ghost:hover {
  border-color: var(--sand-200);
  background: rgba(232, 220, 200, 0.12);
  transform: translateY(-3px);
}

/* 레이어드 웨이브 */
.t13 .hero__waves {
  position: absolute;
  left: 0;
  right: 0;
  bottom: -2px;
  height: clamp(150px, 26vh, 280px);
  z-index: 3;
  pointer-events: none;
}
.t13 .wave-layer {
  position: absolute;
  inset: auto 0 0 0;
  height: 100%;
  width: 200%;
  animation: t13-wave-drift linear infinite;
  will-change: transform;
}
.t13 .wave-layer svg { width: 100%; height: 100%; }
.t13 .wave-layer--back  { animation-duration: 26s; opacity: 0.5; bottom: 34%; height: 62%; }
.t13 .wave-layer--mid   { animation-duration: 18s; opacity: 0.72; bottom: 16%; height: 70%; animation-direction: reverse; }
.t13 .wave-layer--front { animation-duration: 12s; height: 78%; }
@keyframes t13-wave-drift {
  from { transform: translateX(0); }
  to   { transform: translateX(-50%); }
}
.t13 .hero__scroll {
  position: absolute;
  bottom: 2rem;
  left: 50%;
  transform: translateX(-50%);
  z-index: 6;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.72rem;
  letter-spacing: 0.3em;
  color: rgba(243, 236, 221, 0.75);
}
.t13 .hero__scroll span {
  width: 1px;
  height: 42px;
  background: linear-gradient(180deg, rgba(243, 236, 221, 0.8), rgba(243, 236, 221, 0));
  animation: t13-scroll-pulse 2.2s ease-in-out infinite;
}
@keyframes t13-scroll-pulse {
  0%, 100% { transform: scaleY(0.5); transform-origin: top; opacity: 0.4; }
  50%      { transform: scaleY(1); opacity: 1; }
}

/* ---------- 소개 ---------- */
.t13 .about-grid {
  display: grid;
  grid-template-columns: 1.05fr 0.95fr;
  gap: clamp(2.5rem, 6vw, 5rem);
  align-items: center;
}
.t13 .about-visual {
  position: relative;
  border-radius: var(--radius-lg);
  overflow: hidden;
  box-shadow: var(--shadow-lift);
  aspect-ratio: 4 / 4.6;
}
.t13 .about-visual svg { width: 100%; height: 100%; }
.t13 .about-visual__badge {
  position: absolute;
  left: 1.4rem;
  bottom: 1.4rem;
  background: rgba(250, 246, 238, 0.92);
  backdrop-filter: blur(8px);
  border-radius: var(--radius-md);
  padding: 0.9rem 1.3rem;
  box-shadow: var(--shadow-soft);
}
.t13 .about-visual__badge strong {
  display: block;
  font-family: var(--font-display);
  font-size: 1.25rem;
  color: var(--teal-800);
}
.t13 .about-visual__badge small { color: var(--ink-soft); font-size: 0.8rem; }
.t13 .about-copy p + p { margin-top: var(--space-2); }
.t13 .about-copy p { color: var(--ink-soft); }
.t13 .about-stats {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: var(--space-2);
  margin-top: var(--space-4);
  padding-top: var(--space-3);
  border-top: 1px solid var(--sand-300);
}
.t13 .about-stats strong {
  display: block;
  font-family: var(--font-display);
  font-size: clamp(1.5rem, 3vw, 2.1rem);
  color: var(--teal-700);
  line-height: 1.2;
}
.t13 .about-stats span { font-size: var(--fs-small); color: var(--ink-soft); }
@media (max-width: 880px) {
  .t13 .about-grid { grid-template-columns: 1fr; }
  .t13 .about-visual { aspect-ratio: 4 / 3; }
}

/* ---------- 객실 카드 ---------- */
.t13 .rooms-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(255px, 1fr));
  gap: var(--space-3);
}
.t13 .room-card {
  background: var(--white);
  border-radius: var(--radius-lg);
  overflow: hidden;
  box-shadow: var(--shadow-soft);
  display: flex;
  flex-direction: column;
  transition: transform 0.45s var(--ease-out), box-shadow 0.45s ease;
}
.t13 .room-card:hover {
  transform: translateY(-10px);
  box-shadow: var(--shadow-lift);
}
.t13 .room-card__visual {
  position: relative;
  aspect-ratio: 16 / 10;
  overflow: hidden;
}
.t13 .room-card__visual svg {
  width: 100%;
  height: 100%;
  transition: transform 0.8s var(--ease-out);
}
.t13 .room-card:hover .room-card__visual svg { transform: scale(1.06); }
.t13 .room-card__tag {
  position: absolute;
  top: 1rem;
  left: 1rem;
  background: rgba(4, 38, 42, 0.72);
  color: var(--sand-200);
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.14em;
  padding: 0.32rem 0.85rem;
  border-radius: 999px;
  backdrop-filter: blur(6px);
}
.t13 .room-card__body {
  padding: 1.6rem 1.6rem 1.8rem;
  display: flex;
  flex-direction: column;
  flex: 1;
}
.t13 .room-card__name {
  font-family: var(--font-display);
  font-size: var(--fs-h3);
  color: var(--teal-900);
  margin-bottom: 0.4rem;
}
.t13 .room-card__desc {
  font-size: 0.93rem;
  color: var(--ink-soft);
  margin-bottom: 1.1rem;
}
.t13 .room-card__meta {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0.45rem 1rem;
  font-size: 0.86rem;
  color: var(--ink-soft);
  padding-block: 0.9rem;
  border-block: 1px solid var(--sand-100);
  margin-bottom: 1.1rem;
}
.t13 .room-card__meta li {
  display: flex;
  align-items: center;
  gap: 0.45rem;
}
.t13 .room-card__meta svg {
  width: 15px;
  height: 15px;
  stroke: var(--teal-600);
  flex-shrink: 0;
}
.t13 .room-card__price {
  margin-top: auto;
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 0.6rem;
  flex-wrap: wrap;
}
.t13 .room-card__price strong {
  font-size: 1.35rem;
  color: var(--teal-800);
  letter-spacing: -0.01em;
}
.t13 .room-card__price small { font-size: 0.78rem; color: var(--ink-soft); }
.t13 .room-card__link {
  font-size: 0.88rem;
  font-weight: 700;
  color: var(--gold-deep);
  display: inline-flex;
  align-items: center;
  gap: 0.3rem;
  transition: gap 0.3s ease;
}
.t13 .room-card__link:hover { gap: 0.6rem; }

/* ---------- 부대시설 ---------- */
.t13 .facility-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: var(--space-2);
}
.t13 .facility-card {
  background: rgba(232, 220, 200, 0.06);
  border: 1px solid rgba(232, 220, 200, 0.16);
  border-radius: var(--radius-md);
  padding: 1.8rem 1.6rem;
  transition: background 0.35s ease, transform 0.35s var(--ease-out), border-color 0.35s ease;
}
.t13 .facility-card:hover {
  background: rgba(232, 220, 200, 0.12);
  border-color: rgba(232, 220, 200, 0.36);
  transform: translateY(-6px);
}
.t13 .facility-card__icon {
  width: 52px;
  height: 52px;
  border-radius: 14px;
  background: rgba(232, 220, 200, 0.14);
  display: grid;
  place-items: center;
  margin-bottom: 1.1rem;
}
.t13 .facility-card__icon svg {
  width: 26px;
  height: 26px;
  stroke: var(--sand-200);
  fill: none;
  stroke-width: 1.6;
  stroke-linecap: round;
  stroke-linejoin: round;
}
.t13 .facility-card h3 {
  font-size: 1.08rem;
  color: var(--sand-100);
  margin-bottom: 0.45rem;
}
.t13 .facility-card p {
  font-size: 0.9rem;
  color: var(--teal-100);
  line-height: 1.65;
}
.t13 .facility-card small {
  display: inline-block;
  margin-top: 0.8rem;
  font-size: 0.76rem;
  letter-spacing: 0.08em;
  color: var(--teal-300);
}

/* ---------- 다이닝 & 스파 ---------- */
.t13 .duo {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--space-3);
}
.t13 .duo-card {
  position: relative;
  border-radius: var(--radius-lg);
  overflow: hidden;
  min-height: 460px;
  display: flex;
  align-items: flex-end;
  box-shadow: var(--shadow-soft);
  transition: transform 0.45s var(--ease-out), box-shadow 0.45s ease;
}
.t13 .duo-card:hover { transform: translateY(-8px); box-shadow: var(--shadow-lift); }
.t13 .duo-card__bg { position: absolute; inset: 0; }
.t13 .duo-card__bg svg { width: 100%; height: 100%; }
.t13 .duo-card__body {
  position: relative;
  z-index: 2;
  padding: 2.2rem 2rem;
  width: 100%;
  background: linear-gradient(180deg, rgba(4, 38, 42, 0) 0%, rgba(4, 38, 42, 0.82) 58%, rgba(4, 38, 42, 0.94) 100%);
  color: var(--sand-100);
}
.t13 .duo-card__label {
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.3em;
  text-transform: uppercase;
  color: var(--sand-300);
}
.t13 .duo-card h3 {
  font-family: var(--font-display);
  font-size: clamp(1.4rem, 2.6vw, 1.9rem);
  margin-block: 0.5rem 0.7rem;
}
.t13 .duo-card p {
  font-size: 0.94rem;
  color: var(--teal-100);
  max-width: 46ch;
  margin-bottom: 1rem;
}
.t13 .duo-card__info {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem 1.4rem;
  font-size: 0.82rem;
  color: var(--sand-300);
}
.t13 .duo-card__info li { display: flex; align-items: center; gap: 0.4rem; }
.t13 .duo-card__info svg { width: 14px; height: 14px; stroke: var(--sand-300); }
@media (max-width: 820px) {
  .t13 .duo { grid-template-columns: 1fr; }
  .t13 .duo-card { min-height: 400px; }
}

/* ---------- 후기 ---------- */
.t13 .review-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: var(--space-3);
}
.t13 .review-card {
  background: var(--white);
  border-radius: var(--radius-md);
  padding: 2rem 1.8rem;
  box-shadow: var(--shadow-soft);
  display: flex;
  flex-direction: column;
  gap: 1.1rem;
  transition: transform 0.4s var(--ease-out), box-shadow 0.4s ease;
}
.t13 .review-card:hover { transform: translateY(-6px); box-shadow: var(--shadow-lift); }
.t13 .review-card__stars {
  display: flex;
  gap: 3px;
}
.t13 .review-card__stars svg {
  width: 17px;
  height: 17px;
  fill: var(--gold);
}
.t13 .review-card blockquote {
  font-size: 0.97rem;
  color: var(--ink-soft);
  line-height: 1.75;
  flex: 1;
}
.t13 .review-card blockquote::before { content: "\\201C"; color: var(--teal-500); font-family: var(--font-display); }
.t13 .review-card blockquote::after  { content: "\\201D"; color: var(--teal-500); font-family: var(--font-display); }
.t13 .review-card footer {
  display: flex;
  align-items: center;
  gap: 0.85rem;
  border-top: 1px solid var(--sand-100);
  padding-top: 1.1rem;
}
.t13 .review-card__avatar {
  width: 42px;
  height: 42px;
  border-radius: 50%;
  display: grid;
  place-items: center;
  font-weight: 700;
  font-size: 0.95rem;
  color: var(--sand-50);
  background: linear-gradient(135deg, var(--teal-600), var(--teal-800));
  flex-shrink: 0;
}
.t13 .review-card__avatar--b { background: linear-gradient(135deg, var(--sand-500), var(--gold-deep)); }
.t13 .review-card__avatar--c { background: linear-gradient(135deg, var(--teal-500), var(--teal-700)); }
.t13 .review-card cite {
  font-style: normal;
  font-weight: 700;
  font-size: 0.92rem;
  color: var(--teal-900);
  display: block;
}
.t13 .review-card time { font-size: 0.78rem; color: var(--ink-soft); }

/* ---------- 예약 CTA ---------- */
.t13 .cta {
  position: relative;
  overflow: hidden;
}
.t13 .cta::before {
  content: "";
  position: absolute;
  inset: 0;
  background:
    radial-gradient(90% 120% at 12% 0%, rgba(42, 139, 144, 0.35) 0%, rgba(42, 139, 144, 0) 55%),
    radial-gradient(70% 110% at 92% 100%, rgba(233, 214, 176, 0.14) 0%, rgba(233, 214, 176, 0) 50%);
  pointer-events: none;
}
.t13 .cta__inner {
  position: relative;
  display: grid;
  grid-template-columns: 1.1fr 0.9fr;
  gap: clamp(2rem, 5vw, 4rem);
  align-items: center;
}
.t13 .cta__title {
  font-family: var(--font-display);
  font-size: clamp(1.8rem, 3.4vw, 2.6rem);
  color: var(--sand-100);
  margin-bottom: var(--space-2);
}
.t13 .cta__desc { color: var(--teal-100); max-width: 46ch; margin-bottom: var(--space-3); }
.t13 .cta__actions { display: flex; flex-wrap: wrap; gap: var(--space-2); }
.t13 .cta-panel {
  background: rgba(250, 246, 238, 0.06);
  border: 1px solid rgba(232, 220, 200, 0.2);
  border-radius: var(--radius-lg);
  padding: 2rem 1.9rem;
  backdrop-filter: blur(6px);
}
.t13 .cta-panel h3 {
  font-size: 1.02rem;
  letter-spacing: 0.06em;
  color: var(--sand-200);
  margin-bottom: 1.2rem;
  display: flex;
  align-items: center;
  gap: 0.6rem;
}
.t13 .cta-panel h3::after {
  content: "";
  flex: 1;
  height: 1px;
  background: rgba(232, 220, 200, 0.25);
}
.t13 .cta-panel dl {
  display: grid;
  gap: 0.85rem;
}
.t13 .cta-panel dl > div {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: 1rem;
  font-size: 0.93rem;
}
.t13 .cta-panel dt { color: var(--teal-100); }
.t13 .cta-panel dd { color: var(--sand-100); font-weight: 700; text-align: right; }
.t13 .cta-panel__note {
  margin-top: 1.3rem;
  font-size: 0.78rem;
  color: var(--teal-300);
  line-height: 1.6;
}
@media (max-width: 820px) {
  .t13 .cta__inner { grid-template-columns: 1fr; }
}

/* ---------- 위치 & 이용시간 ---------- */
.t13 .location-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: clamp(2rem, 5vw, 4rem);
  align-items: start;
}
.t13 .location-map {
  border-radius: var(--radius-lg);
  overflow: hidden;
  box-shadow: var(--shadow-soft);
  aspect-ratio: 16 / 11;
  background: var(--teal-100);
}
.t13 .location-map svg { width: 100%; height: 100%; }
.t13 .info-list { display: grid; gap: 1.4rem; }
.t13 .info-item {
  display: flex;
  gap: 1.1rem;
  align-items: flex-start;
}
.t13 .info-item__icon {
  width: 46px;
  height: 46px;
  border-radius: 12px;
  background: var(--teal-100);
  display: grid;
  place-items: center;
  flex-shrink: 0;
}
.t13 .info-item__icon svg {
  width: 22px;
  height: 22px;
  stroke: var(--teal-700);
  fill: none;
  stroke-width: 1.7;
  stroke-linecap: round;
  stroke-linejoin: round;
}
.t13 .info-item h3 { font-size: 1rem; color: var(--teal-900); margin-bottom: 0.25rem; }
.t13 .info-item p { font-size: 0.92rem; color: var(--ink-soft); }
.t13 .info-item p strong { color: var(--teal-800); }
@media (max-width: 820px) {
  .t13 .location-grid { grid-template-columns: 1fr; }
}

/* ---------- FAQ 아코디언 ---------- */
.t13 .faq-list {
  max-width: 780px;
  margin-inline: auto;
  display: grid;
  gap: 0.9rem;
}
.t13 .faq-item {
  background: var(--white);
  border: 1px solid var(--sand-200);
  border-radius: var(--radius-md);
  overflow: hidden;
  transition: box-shadow 0.35s ease, border-color 0.35s ease;
}
.t13 .faq-item.is-open {
  border-color: var(--teal-300);
  box-shadow: var(--shadow-soft);
}
.t13 .faq-item__q {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  text-align: left;
  padding: 1.25rem 1.5rem;
  font-weight: 700;
  font-size: 1rem;
  color: var(--teal-900);
  transition: background 0.3s ease;
}
.t13 .faq-item__q:hover { background: var(--sand-50); }
.t13 .faq-item__q svg {
  width: 20px;
  height: 20px;
  stroke: var(--teal-700);
  stroke-width: 2;
  fill: none;
  stroke-linecap: round;
  flex-shrink: 0;
  transition: transform 0.4s var(--ease-out);
}
.t13 .faq-item.is-open .faq-item__q svg { transform: rotate(45deg); }
.t13 .faq-item__a {
  display: grid;
  grid-template-rows: 0fr;
  transition: grid-template-rows 0.45s var(--ease-out);
}
.t13 .faq-item.is-open .faq-item__a { grid-template-rows: 1fr; }
.t13 .faq-item__a > div { overflow: hidden; }
.t13 .faq-item__a p {
  padding: 0 1.5rem 1.35rem;
  font-size: 0.94rem;
  color: var(--ink-soft);
}

/* ---------- 푸터 ---------- */
.t13 .site-footer {
  background: var(--teal-950);
  color: var(--teal-100);
  padding-block: var(--space-5) var(--space-3);
  position: relative;
  overflow: hidden;
}
.t13 .footer-wave {
  position: absolute;
  top: -1px;
  left: 0;
  right: 0;
  height: 60px;
  pointer-events: none;
}
.t13 .footer-wave svg { width: 100%; height: 100%; }
.t13 .footer-grid {
  display: grid;
  grid-template-columns: 1.4fr 1fr 1fr 1fr;
  gap: var(--space-4);
  padding-bottom: var(--space-4);
  border-bottom: 1px solid rgba(232, 220, 200, 0.14);
}
.t13 .footer-brand .brand__logo { font-size: 1.7rem; color: var(--sand-100); }
.t13 .footer-brand p {
  margin-top: 0.9rem;
  font-size: 0.88rem;
  color: var(--teal-300);
  max-width: 34ch;
}
.t13 .footer-col h3 {
  font-size: 0.8rem;
  letter-spacing: 0.24em;
  text-transform: uppercase;
  color: var(--sand-300);
  margin-bottom: 1.1rem;
}
.t13 .footer-col ul { display: grid; gap: 0.6rem; }
.t13 .footer-col a, .t13 .footer-col li {
  font-size: 0.9rem;
  color: var(--teal-100);
}
.t13 .footer-col a { transition: color 0.3s ease; }
.t13 .footer-col a:hover { color: var(--sand-200); }
.t13 .footer-bottom {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 0.8rem;
  padding-top: var(--space-3);
  font-size: 0.8rem;
  color: var(--teal-300);
}
@media (max-width: 880px) {
  .t13 .footer-grid { grid-template-columns: 1fr 1fr; }
}
@media (max-width: 520px) {
  .t13 .footer-grid { grid-template-columns: 1fr; gap: var(--space-3); }
}

/* ---------- 모션 감소 설정 존중 ---------- */
@media (prefers-reduced-motion: reduce) {
  .t13 *, .t13 *::before, .t13 *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
  .t13 .reveal { opacity: 1; transform: none; }
  .t13 .hero__eyebrow, .t13 .hero__title, .t13 .hero__lead, .t13 .hero__actions {
    opacity: 1;
    animation: none;
  }
}
`;

/* ============================================================
   공용 아이콘
   ============================================================ */
const IconArea = () => (
  <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
    <path d="M4 20V4m0 12h16v4M4 10h9v6" />
  </svg>
);
const IconGuest = () => (
  <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <circle cx="12" cy="8" r="3.5" />
    <path d="M5 20c1.4-3.5 4-5 7-5s5.6 1.5 7 5" />
  </svg>
);
const IconView = () => (
  <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
    <path d="M3 14c3-2 6-2 9 0s6 2 9 0M3 18c3-2 6-2 9 0s6 2 9 0" />
  </svg>
);
const IconFeature = () => (
  <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="4" y="4" width="16" height="16" rx="3" />
    <path d="M4 12h16" />
  </svg>
);
const IconClock = () => (
  <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7v5l3.5 2" />
  </svg>
);
const IconStar = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M12 2l3 6.6 7 .8-5.2 4.8L18.3 21 12 17.4 5.7 21l1.5-6.8L2 9.4l7-.8z" />
  </svg>
);
const IconPlus = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M12 5v14M5 12h14" />
  </svg>
);
const IconPhone = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.13.96.36 1.9.7 2.8a2 2 0 0 1-.45 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.45c.9.34 1.84.57 2.8.7a2 2 0 0 1 1.7 2Z" />
  </svg>
);

const ROOM_ICONS = [IconArea, IconGuest, IconView, IconFeature];

/* ============================================================
   콘텐츠 데이터
   ============================================================ */
const NAV_LINKS = [
  { id: 't13-about', label: '리조트 소개' },
  { id: 't13-rooms', label: '객실' },
  { id: 't13-facilities', label: '부대시설' },
  { id: 't13-dining', label: '다이닝·스파' },
  { id: 't13-reviews', label: '투숙 후기' },
  { id: 't13-location', label: '오시는 길' },
];

const ROOMS = [
  {
    tag: 'BEST SELLER',
    name: '디럭스 오션뷰',
    desc: '킹 베드와 통창 하나로 완성한 가장 담백한 바다. 첫 해솔이라면 이 방부터.',
    specs: ['42㎡ · 킹 1', '기준 2 · 최대 3인', '정면 오션뷰', '발코니 포함'],
    price: '₩390,000',
    delay: '0s',
    alt: '디럭스 오션뷰 객실 창밖 풍경 일러스트',
    visual: (
      <svg viewBox="0 0 480 300" preserveAspectRatio="xMidYMid slice" role="img">
        <defs>
          <linearGradient id="t13-rm1sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#f3ecdd" /><stop offset="100%" stopColor="#ddd0b4" />
          </linearGradient>
          <linearGradient id="t13-rm1sea" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#2a8b90" /><stop offset="100%" stopColor="#0e5e63" />
          </linearGradient>
        </defs>
        <rect width="480" height="300" fill="#0a4c52" />
        <rect x="52" y="34" width="376" height="232" rx="8" fill="url(#t13-rm1sky)" />
        <rect x="52" y="150" width="376" height="116" fill="url(#t13-rm1sea)" />
        <circle cx="330" cy="110" r="30" fill="#f0e2c4" />
        <path d="M80 190 C160 182 240 196 340 188" stroke="#7fc0c2" strokeWidth="2" fill="none" opacity="0.5" />
        <path d="M120 226 C220 218 300 232 400 224" stroke="#7fc0c2" strokeWidth="2" fill="none" opacity="0.35" />
        <rect x="236" y="34" width="8" height="232" fill="#073a3f" />
        <rect x="52" y="34" width="376" height="232" rx="8" fill="none" stroke="#073a3f" strokeWidth="9" />
        <rect x="30" y="266" width="420" height="14" rx="4" fill="#062f33" />
      </svg>
    ),
  },
  {
    tag: 'SUITE',
    name: '프리미어 스위트',
    desc: '거실과 침실이 분리된 65㎡. 바다를 앞에 둔 응접실에서 느린 대화가 시작됩니다.',
    specs: ['65㎡ · 킹 1', '기준 2 · 최대 4인', '코너 파노라마 뷰', '거실 · 다이닝 분리'],
    price: '₩620,000',
    delay: '0.1s',
    alt: '프리미어 스위트 거실 일러스트',
    visual: (
      <svg viewBox="0 0 480 300" preserveAspectRatio="xMidYMid slice" role="img">
        <defs>
          <linearGradient id="t13-rm2wall" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#f3ecdd" /><stop offset="100%" stopColor="#e8dcc8" />
          </linearGradient>
          <linearGradient id="t13-rm2sea" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#7fc0c2" /><stop offset="100%" stopColor="#157278" />
          </linearGradient>
        </defs>
        <rect width="480" height="300" fill="url(#t13-rm2wall)" />
        <rect x="200" y="30" width="250" height="200" rx="6" fill="url(#t13-rm2sea)" />
        <path d="M200 96 L450 96" stroke="#f3ecdd" strokeWidth="3" opacity="0.65" />
        <circle cx="392" cy="70" r="20" fill="#f7ecd4" />
        <path d="M220 140 C280 132 340 148 430 138" stroke="#d8ecec" strokeWidth="2" fill="none" opacity="0.6" />
        <rect x="200" y="30" width="250" height="200" rx="6" fill="none" stroke="#0a4c52" strokeWidth="8" />
        <rect x="34" y="168" width="150" height="58" rx="14" fill="#0e5e63" />
        <rect x="24" y="150" width="170" height="34" rx="12" fill="#157278" />
        <rect x="44" y="226" width="12" height="20" fill="#073a3f" />
        <rect x="162" y="226" width="12" height="20" fill="#073a3f" />
        <ellipse cx="260" cy="252" rx="46" ry="10" fill="#b9a37e" />
        <rect x="254" y="252" width="12" height="26" fill="#8a6c2e" />
        <path d="M96 120 l14 -34 14 34 z" fill="#cbb897" />
        <rect x="107" y="120" width="6" height="30" fill="#8a6c2e" />
        <rect y="278" width="480" height="22" fill="#ddd0b4" />
      </svg>
    ),
  },
  {
    tag: 'FAMILY',
    name: '패밀리 스위트',
    desc: '트윈+킹 투 베드룸에 키즈 어메니티까지. 세 세대가 함께 머물러도 넉넉합니다.',
    specs: ['78㎡ · 킹 1 + 트윈 2', '기준 4 · 최대 6인', '사이드 오션뷰', '키즈 어메니티'],
    price: '₩740,000',
    delay: '0.2s',
    alt: '패밀리 스위트 객실 일러스트',
    visual: (
      <svg viewBox="0 0 480 300" preserveAspectRatio="xMidYMid slice" role="img">
        <defs>
          <linearGradient id="t13-rm3wall" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#faf6ee" /><stop offset="100%" stopColor="#e8dcc8" />
          </linearGradient>
          <linearGradient id="t13-rm3sea" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#d8ecec" /><stop offset="55%" stopColor="#7fc0c2" /><stop offset="100%" stopColor="#2a8b90" />
          </linearGradient>
        </defs>
        <rect width="480" height="300" fill="url(#t13-rm3wall)" />
        <circle cx="240" cy="128" r="104" fill="url(#t13-rm3sea)" />
        <path d="M136 128 L344 128" stroke="#faf6ee" strokeWidth="3" opacity="0.7" />
        <circle cx="282" cy="92" r="17" fill="#f7ecd4" />
        <path d="M160 160 C210 152 270 166 322 158" stroke="#d8ecec" strokeWidth="2" fill="none" opacity="0.8" />
        <path d="M170 192 q8 -8 16 0 q8 -8 16 0" stroke="#faf6ee" strokeWidth="2.4" fill="none" opacity="0.8" />
        <circle cx="240" cy="128" r="104" fill="none" stroke="#0a4c52" strokeWidth="8" />
        <g>
          <rect x="46" y="238" width="130" height="34" rx="8" fill="#0e5e63" />
          <rect x="46" y="226" width="42" height="22" rx="6" fill="#e8dcc8" />
          <rect x="304" y="238" width="130" height="34" rx="8" fill="#0e5e63" />
          <rect x="392" y="226" width="42" height="22" rx="6" fill="#e8dcc8" />
        </g>
        <rect y="278" width="480" height="22" fill="#ddd0b4" />
      </svg>
    ),
  },
  {
    tag: 'PRIVATE POOL',
    name: '온더선셋 풀빌라',
    desc: '단 8동뿐인 독채. 프라이빗 온수풀에 노을이 잠기면, 그날의 바다는 오직 당신의 것.',
    specs: ['112㎡ · 킹 2', '기준 4 · 최대 6인', '선셋 파노라마 뷰', '사계절 온수풀'],
    price: '₩1,290,000',
    delay: '0.3s',
    alt: '온더선셋 풀빌라 야경 일러스트',
    visual: (
      <svg viewBox="0 0 480 300" preserveAspectRatio="xMidYMid slice" role="img">
        <defs>
          <linearGradient id="t13-rm4sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#073a3f" /><stop offset="70%" stopColor="#0e5e63" /><stop offset="100%" stopColor="#b9a37e" />
          </linearGradient>
          <linearGradient id="t13-rm4pool" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#7fc0c2" /><stop offset="100%" stopColor="#157278" />
          </linearGradient>
        </defs>
        <rect width="480" height="300" fill="url(#t13-rm4sky)" />
        <circle cx="240" cy="182" r="34" fill="#ecd9b2" />
        <rect y="196" width="480" height="8" fill="#04262a" opacity="0.55" />
        <g fill="#04262a">
          <rect x="36" y="120" width="170" height="84" rx="4" />
          <rect x="26" y="108" width="190" height="16" rx="3" />
        </g>
        <rect x="58" y="140" width="34" height="42" fill="#ecd9b2" opacity="0.9" />
        <rect x="106" y="140" width="34" height="42" fill="#ecd9b2" opacity="0.75" />
        <rect x="154" y="140" width="34" height="42" fill="#ecd9b2" opacity="0.55" />
        <rect x="40" y="216" width="400" height="62" rx="14" fill="url(#t13-rm4pool)" />
        <path d="M60 240 q10 -7 20 0 q10 -7 20 0 q10 -7 20 0" stroke="#d8ecec" strokeWidth="2.2" fill="none" opacity="0.7" />
        <path d="M280 256 q10 -7 20 0 q10 -7 20 0" stroke="#d8ecec" strokeWidth="2.2" fill="none" opacity="0.5" />
        <ellipse cx="240" cy="246" rx="30" ry="9" fill="#ecd9b2" opacity="0.35" />
        <g fill="#04262a">
          <path d="M420 216 C422 176 418 148 426 124 L432 126 C424 152 428 182 432 216 Z" />
          <path d="M426 126 C408 112 390 110 376 118 C396 104 416 108 430 122 Z" />
          <path d="M428 124 C432 104 446 92 464 88 C446 98 438 110 434 124 Z" />
          <path d="M428 126 C444 114 462 114 474 122 C458 110 438 112 426 122 Z" />
        </g>
      </svg>
    ),
  },
];

const FACILITIES = [
  {
    title: "인피니티 풀 '수평'",
    desc: '풀의 끝과 수평선이 겹치는 25m 야외 온수풀. 해 질 무렵엔 물 위로 노을이 통째로 내려앉습니다.',
    hours: '07:00 – 21:00 · 사계절 운영',
    delay: '0s',
    icon: (
      <svg viewBox="0 0 24 24">
        <path d="M2 16c2.5-1.8 5-1.8 7.5 0s5 1.8 7.5 0 4-1.4 5 0" />
        <path d="M2 20c2.5-1.8 5-1.8 7.5 0s5 1.8 7.5 0 4-1.4 5 0" />
        <path d="M7 12V5a2 2 0 0 1 4 0M15 12V5a2 2 0 0 1 4 0" />
        <path d="M7 9h8" />
      </svg>
    ),
  },
  {
    title: "스파 '솔결'",
    desc: '남해 유자와 해송 오일로 이어지는 시그니처 트리트먼트. 파도 소리를 배경음으로 두는 오션뷰 스파룸 6실.',
    hours: '10:00 – 21:00 · 사전 예약제',
    delay: '0.08s',
    icon: (
      <svg viewBox="0 0 24 24">
        <path d="M12 3c-2 2.6-2 4.6 0 6.4 2-1.8 2-3.8 0-6.4Z" />
        <path d="M7.5 6c-1.2 1.8-1 3.2.5 4.4 1.4-1.2 1.4-2.7-.5-4.4ZM16.5 6c1.2 1.8 1 3.2-.5 4.4-1.4-1.2-1.4-2.7.5-4.4Z" />
        <path d="M4 14h16v2a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5v-2Z" />
      </svg>
    ),
  },
  {
    title: "루프탑 바 '노을장'",
    desc: '남해 막걸리로 빚은 시그니처 칵테일과 라이브 재즈. 일몰 30분 전 좌석이 가장 먼저 찹니다.',
    hours: '17:00 – 24:00 · 13세 이상',
    delay: '0.16s',
    icon: (
      <svg viewBox="0 0 24 24">
        <path d="M8 21h8M12 17v4" />
        <path d="M5 4h14l-1.2 7.2A5.8 5.8 0 0 1 12 16a5.8 5.8 0 0 1-5.8-4.8Z" />
        <path d="M5 7H3.5A1.5 1.5 0 0 0 2 8.5 2.5 2.5 0 0 0 4.5 11H5M19 7h1.5A1.5 1.5 0 0 1 22 8.5 2.5 2.5 0 0 1 19.5 11H19" />
      </svg>
    ),
  },
  {
    title: "키즈 라운지 '모래알'",
    desc: '실내 모래 놀이터와 그림책 240권, 보육교사 상주. 부모의 스파 시간 동안 아이는 바다를 그립니다.',
    hours: '09:00 – 18:00 · 36개월 이상',
    delay: '0.24s',
    icon: (
      <svg viewBox="0 0 24 24">
        <rect x="3" y="9" width="18" height="11" rx="2" />
        <path d="M8 9V6a4 4 0 0 1 8 0v3" />
        <circle cx="9" cy="14" r="1.2" fill="currentColor" stroke="none" />
        <circle cx="15" cy="14" r="1.2" fill="currentColor" stroke="none" />
        <path d="M9.5 17c1.5 1 3.5 1 5 0" />
      </svg>
    ),
  },
  {
    title: '피트니스 & 요가 데크',
    desc: '테크노짐 풀 라인업의 오션뷰 짐, 그리고 매일 아침 7시 해변 데크에서 열리는 선라이즈 요가 클래스.',
    hours: '06:00 – 22:00 · 요가 무료 참여',
    delay: '0.32s',
    icon: (
      <svg viewBox="0 0 24 24">
        <path d="M4 21V10l8-6 8 6v11" />
        <path d="M4 21h16" />
        <path d="M9 21v-6h6v6" />
        <path d="M12 4v3" />
      </svg>
    ),
  },
  {
    title: '프라이빗 비치',
    desc: '투숙객만 오를 수 있는 320m 은모래 해변. 선베드와 파라솔, 비치 컨시어지가 준비되어 있습니다.',
    hours: '일출 – 일몰 · 하절기 안전요원 상주',
    delay: '0.4s',
    icon: (
      <svg viewBox="0 0 24 24">
        <path d="M3 20c3-1 5-4 5-8V6l4-2 4 2v6c0 4 2 7 5 8" />
        <path d="M8 13h8" />
        <path d="M12 4v16" />
      </svg>
    ),
  },
  {
    title: '솔숲 산책로',
    desc: '리조트 뒤편 해송 숲을 잇는 1.8km 맨발 산책로. 아침 안개가 걷히는 시간이 가장 아름답습니다.',
    hours: '상시 개방 · 야간 조명 운영',
    delay: '0.48s',
    icon: (
      <svg viewBox="0 0 24 24">
        <path d="M4 19h16" />
        <path d="M6 19V9a6 6 0 0 1 12 0v10" />
        <path d="M9 19v-4h6v4" />
        <circle cx="12" cy="7" r="1.4" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    title: '24시간 컨시어지',
    desc: '새벽 낚싯배 예약부터 기념일 케이크까지. 전담 게스트 매니저가 머무는 내내 함께합니다.',
    hours: '24시간 · 객실 내선 0번',
    delay: '0.56s',
    icon: (
      <svg viewBox="0 0 24 24">
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3.5 2" />
      </svg>
    ),
  },
];

const REVIEWS = [
  {
    quote: '새벽에 눈이 떠져서 커튼을 열었는데, 그 순간을 아직도 잊지 못해요. 방 안까지 파도 소리가 낮게 깔리는데 이상하게 마음이 조용해지더라고요. 결혼 10주년마다 오기로 남편과 약속했습니다.',
    name: '김지원',
    initial: '지',
    variant: '',
    dateTime: '2026-05-17',
    dateLabel: '2026년 5월 · 디럭스 오션뷰 2박',
    delay: '0s',
  },
  {
    quote: '다섯 살 아이와 부모님까지 삼대가 함께 갔는데, 키즈 라운지 선생님이 아이 이름을 기억하고 불러주셔서 감동했어요. 덕분에 아내와 둘이서 스파도 다녀왔습니다. 가족여행의 정답을 찾은 기분.',
    name: '박성호',
    initial: '성',
    variant: ' review-card__avatar--b',
    dateTime: '2026-04-03',
    dateLabel: '2026년 4월 · 패밀리 스위트 3박',
    delay: '0.12s',
  },
  {
    quote: "풀빌라 온수풀에서 노을을 보다가 그대로 밤하늘 별까지 봤습니다. '물때' 디너의 죽방멸치 요리는 지금도 생각나요. 조용히 사치스러운, 제가 아는 가장 어른스러운 휴가였습니다.",
    name: '이은재',
    initial: '은',
    variant: ' review-card__avatar--c',
    dateTime: '2026-06-21',
    dateLabel: '2026년 6월 · 온더선셋 풀빌라 1박',
    delay: '0.24s',
  },
];

const RATES = [
  ['체크인', '15:00 (홈페이지 예약 13:00)'],
  ['체크아웃', '11:00'],
  ['디럭스 오션뷰', '₩390,000~ / 1박'],
  ['프리미어 스위트', '₩620,000~ / 1박'],
  ['패밀리 스위트', '₩740,000~ / 1박'],
  ['온더선셋 풀빌라', '₩1,290,000~ / 1박'],
  ['조식 뷔페', '성인 ₩48,000 · 아동 ₩26,000'],
];

const INFO_ITEMS = [
  {
    title: '주소',
    delay: '0s',
    body: (
      <p>경상남도 남해군 상주면 해솔로 1 (우 52440)<br />내비게이션에 <strong>"해솔 리조트"</strong> 검색</p>
    ),
    icon: (
      <svg viewBox="0 0 24 24">
        <path d="M12 21s-7-6.1-7-11a7 7 0 0 1 14 0c0 4.9-7 11-7 11Z" />
        <circle cx="12" cy="10" r="2.6" />
      </svg>
    ),
  },
  {
    title: '자가용',
    delay: '0.08s',
    body: (
      <p>남해 IC에서 해안도로 경유 <strong>약 25분</strong> · 투숙객 발레파킹 무료<br />전기차 충전기 8기 (급속 2 · 완속 6)</p>
    ),
    icon: (
      <svg viewBox="0 0 24 24">
        <path d="M5 17h14M6 17l1.2-6.5A2 2 0 0 1 9.2 9h5.6a2 2 0 0 1 2 1.5L18 17M7.5 20a1.5 1.5 0 1 0 0-3M16.5 20a1.5 1.5 0 1 1 0-3" />
        <path d="M9 9V6.5A1.5 1.5 0 0 1 10.5 5h3A1.5 1.5 0 0 1 15 6.5V9" />
      </svg>
    ),
  },
  {
    title: '셔틀 서비스',
    delay: '0.16s',
    body: (
      <p>사천공항 · 남해공용터미널 무료 셔틀 <strong>1일 4회</strong> 운행<br />전일 18시까지 컨시어지 예약 필수</p>
    ),
    icon: (
      <svg viewBox="0 0 24 24">
        <rect x="4" y="3" width="16" height="14" rx="3" />
        <path d="M4 9h16M8 21l1.5-4M16 21l-1.5-4" />
        <circle cx="8.5" cy="13.5" r="1" fill="currentColor" stroke="none" />
        <circle cx="15.5" cy="13.5" r="1" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    title: '프런트 · 이용시간',
    delay: '0.24s',
    body: (
      <p>프런트 데스크 <strong>24시간</strong> · 체크인 15:00 · 체크아웃 11:00<br />인피니티 풀 07:00–21:00 · 조식 07:00–10:30</p>
    ),
    icon: (
      <svg viewBox="0 0 24 24">
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3.5 2" />
      </svg>
    ),
  },
  {
    title: '문의',
    delay: '0.32s',
    body: (
      <p>예약실 <strong>055-770-0100</strong> (09:00–19:00)<br />이메일 stay@haesol-resort.kr</p>
    ),
    icon: (
      <svg viewBox="0 0 24 24">
        <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.13.96.36 1.9.7 2.8a2 2 0 0 1-.45 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.45c.9.34 1.84.57 2.8.7a2 2 0 0 1 1.7 2Z" />
      </svg>
    ),
  },
];

const FAQS = [
  {
    q: '체크인 전, 체크아웃 후에도 시설을 이용할 수 있나요?',
    a: '네, 가능합니다. 체크인 전 도착 시 짐을 맡기고 인피니티 풀·프라이빗 비치·솔숲 산책로를 바로 이용하실 수 있으며, 체크아웃 후에도 당일 18시까지 라운지와 샤워 시설이 열려 있습니다.',
    delay: '0s',
  },
  {
    q: '반려동물과 함께 투숙할 수 있나요?',
    a: '온더선셋 풀빌라 2개 동이 반려동물 동반 전용으로 운영됩니다(10kg 이하 2마리까지, 1박 5만원). 전용 어메니티와 펜스형 마당이 준비되어 있으며, 일반 객실과 공용 시설은 동반이 어렵습니다.',
    delay: '0.06s',
  },
  {
    q: '취소·환불 규정은 어떻게 되나요?',
    a: '공식 홈페이지 예약 기준, 체크인 3일 전 18시까지 전액 무료 취소가 가능합니다. 2일 전 취소 시 50%, 1일 전~당일 취소 및 노쇼는 100%의 위약금이 발생합니다. 성수기(7~8월, 연말)에는 별도 규정이 적용되니 예약 시 안내를 확인해 주세요.',
    delay: '0.12s',
  },
  {
    q: '인피니티 풀은 겨울에도 이용할 수 있나요?',
    a: "네. 인피니티 풀 '수평'은 사계절 34도 온수로 운영됩니다. 특히 12~2월에는 수면 위로 김이 피어오르는 겨울 바다 수영을 즐기실 수 있어 투숙객 만족도가 가장 높은 계절입니다. 가운과 온열 라운지 체어가 풀사이드에 준비되어 있습니다.",
    delay: '0.18s',
  },
  {
    q: '기념일 이벤트를 준비하고 싶어요. 도움을 받을 수 있나요?',
    a: "컨시어지의 '기념일 디자인' 서비스를 이용해 보세요. 객실 플라워 데코, 남해 유자 케이크, 프라이빗 비치 디너 세팅, 폴라로이드 촬영까지 원하는 구성으로 준비해 드립니다. 투숙 5일 전까지 예약실 또는 이메일로 신청해 주시면 됩니다.",
    delay: '0.24s',
  },
  {
    q: '조식은 어떻게 운영되나요?',
    a: "올데이 다이닝 '아침바다'에서 07:00~10:30에 뷔페로 운영됩니다. 남해 시금치 솥밥, 멸치쌈밥, 즉석 해물라면 스테이션 등 지역 식재료 코너가 함께 준비되며, 창가 좌석은 선착순입니다. 성인 48,000원, 만 12세 이하 26,000원입니다.",
    delay: '0.3s',
  },
];

const FOOTER_COLS = [
  {
    heading: 'Stay',
    links: [
      { label: '디럭스 오션뷰', to: 't13-rooms' },
      { label: '프리미어 스위트', to: 't13-rooms' },
      { label: '패밀리 스위트', to: 't13-rooms' },
      { label: '온더선셋 풀빌라', to: 't13-rooms' },
    ],
  },
  {
    heading: 'Experience',
    links: [
      { label: '인피니티 풀', to: 't13-facilities' },
      { label: "파인다이닝 '물때'", to: 't13-dining' },
      { label: "스파 '솔결'", to: 't13-dining' },
      { label: '프라이빗 비치', to: 't13-facilities' },
    ],
  },
];

const WAVE_PATHS = [
  {
    cls: 'wave-layer wave-layer--back',
    fill: '#2a8b90',
    opacity: 0.55,
    d: 'M0,120 C240,80 480,160 720,130 C960,100 1200,60 1440,110 C1680,160 1920,90 2160,120 C2400,150 2640,80 2880,120 L2880,220 L0,220 Z',
  },
  {
    cls: 'wave-layer wave-layer--mid',
    fill: '#157278',
    opacity: 0.8,
    d: 'M0,140 C200,100 440,170 720,140 C1000,110 1160,70 1440,120 C1720,170 1880,100 2160,130 C2440,160 2680,110 2880,140 L2880,220 L0,220 Z',
  },
  {
    cls: 'wave-layer wave-layer--front',
    fill: '#faf6ee',
    opacity: 1,
    d: 'M0,160 C240,120 480,190 720,160 C960,130 1200,100 1440,150 C1680,200 1920,120 2160,150 C2400,180 2640,130 2880,160 L2880,220 L0,220 Z',
  },
];

/* ============================================================
   컴포넌트
   ============================================================ */
export default function T13HotelResort() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [openFaq, setOpenFaq] = useState(-1);
  const rootRef = useRef(null);
  const sunRef = useRef(null);
  const heroInnerRef = useRef(null);
  const reduceRef = useRef(false);

  /* Gowun Batang 디스플레이 폰트 로드 (실패 시 시스템 세리프 폴백) */
  useEffect(() => {
    const id = 't13-gowun-batang';
    if (document.getElementById(id)) return;
    const link = document.createElement('link');
    link.id = id;
    link.rel = 'stylesheet';
    link.href = 'https://fonts.googleapis.com/css2?family=Gowun+Batang:wght@400;700&display=swap';
    document.head.appendChild(link);
  }, []);

  /* 헤더 스크롤 상태 + 모션 감소 설정 감지 */
  useEffect(() => {
    reduceRef.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  /* IntersectionObserver 스크롤 등장 */
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const els = root.querySelectorAll('.reveal');
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce || !('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('is-visible'));
      return;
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

  /* 히어로 패럴랙스 (모션 감소 시 비활성) */
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const y = window.scrollY;
        if (y < window.innerHeight * 1.2) {
          if (sunRef.current) sunRef.current.style.transform = `translateY(${y * 0.18}px)`;
          if (heroInnerRef.current) heroInnerRef.current.style.transform = `translateY(${y * 0.1}px)`;
        }
        ticking = false;
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  /* ESC 키 · 바깥 클릭으로 모바일 메뉴 닫기 */
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    const onClick = (e) => {
      if (!e.target.closest('.t13 .nav')) setMenuOpen(false);
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('click', onClick);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('click', onClick);
    };
  }, [menuOpen]);

  /* 부드러운 앵커 스크롤 (헤더 높이 보정) */
  const scrollToId = (e, id) => {
    e.preventDefault();
    setMenuOpen(false);
    const target = document.getElementById(id);
    if (!target) return;
    const top = target.getBoundingClientRect().top + window.scrollY - 76 + 4;
    window.scrollTo({ top: Math.max(top, 0), behavior: reduceRef.current ? 'auto' : 'smooth' });
  };

  return (
    <div className="t13" ref={rootRef} id="t13-top">
      <style>{styles}</style>

      {/* ==================== 헤더 ==================== */}
      <header className={scrolled || menuOpen ? 'site-header is-scrolled' : 'site-header'}>
        <nav className="nav" aria-label="주 메뉴">
          <a href="#t13-top" className="brand" aria-label="해솔 리조트 홈으로" onClick={(e) => scrollToId(e, 't13-top')}>
            <span className="brand__logo">해솔</span>
            <span className="brand__sub">HAESOL RESORT</span>
          </a>
          <button
            className="nav__toggle"
            aria-expanded={menuOpen}
            aria-controls="t13-nav-links"
            aria-label={menuOpen ? '메뉴 닫기' : '메뉴 열기'}
            onClick={() => setMenuOpen((o) => !o)}
          >
            <span></span><span></span><span></span>
          </button>
          <div className={menuOpen ? 'nav__links is-open' : 'nav__links'} id="t13-nav-links">
            {NAV_LINKS.map((link) => (
              <a key={link.id} href={'#' + link.id} onClick={(e) => scrollToId(e, link.id)}>
                {link.label}
              </a>
            ))}
            <a href="#t13-reserve" className="nav__cta" onClick={(e) => scrollToId(e, 't13-reserve')}>
              예약하기
            </a>
          </div>
        </nav>
      </header>

      <main>
        {/* ==================== 히어로 ==================== */}
        <section className="hero" aria-label="해솔 리조트 소개 배너">
          <div className="hero__sun" ref={sunRef} aria-hidden="true"></div>
          <div className="hero__glow" aria-hidden="true"></div>

          <div className="container hero__inner" ref={heroInnerRef}>
            <p className="hero__eyebrow">Namhae · Since 2018</p>
            <h1 className="hero__title serif">
              수평선이 창이 되는 곳,<br />
              <em>해솔에 머무는 시간</em>
            </h1>
            <p className="hero__lead">
              남해 상주은모래비치 언덕 위, 모든 객실이 바다를 향해 열려 있습니다.
              파도 소리로 아침을 열고, 노을빛 인피니티 풀에서 하루를 닫는
              5성급 리조트 해솔이 당신의 계절을 기다립니다.
            </p>
            <div className="hero__actions">
              <a href="#t13-reserve" className="btn btn--sand" onClick={(e) => scrollToId(e, 't13-reserve')}>
                객실 예약하기
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </a>
              <a href="#t13-rooms" className="btn btn--ghost" onClick={(e) => scrollToId(e, 't13-rooms')}>
                객실 둘러보기
              </a>
            </div>
          </div>

          {/* 레이어드 웨이브 (인라인 SVG + CSS 애니메이션) */}
          <div className="hero__waves" aria-hidden="true">
            {WAVE_PATHS.map((wave) => (
              <div className={wave.cls} key={wave.cls}>
                <svg viewBox="0 0 2880 220" preserveAspectRatio="none">
                  <path fill={wave.fill} fillOpacity={wave.opacity} d={wave.d} />
                </svg>
              </div>
            ))}
          </div>

          <div className="hero__scroll" aria-hidden="true">
            SCROLL
            <span></span>
          </div>
        </section>

        {/* ==================== 소개 ==================== */}
        <section className="section" id="t13-about" aria-label="리조트 소개">
          <div className="container">
            <div className="about-grid">
              <div className="about-visual reveal">
                {/* 남해 풍경 일러스트: 수평선 · 섬 · 야자수 */}
                <svg viewBox="0 0 400 460" preserveAspectRatio="xMidYMid slice" role="img" aria-label="해솔 리조트에서 바라본 남해 풍경 일러스트">
                  <defs>
                    <linearGradient id="t13-skyGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#f3ecdd" />
                      <stop offset="55%" stopColor="#e8dcc8" />
                      <stop offset="100%" stopColor="#ddd0b4" />
                    </linearGradient>
                    <linearGradient id="t13-seaGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#2a8b90" />
                      <stop offset="60%" stopColor="#0e5e63" />
                      <stop offset="100%" stopColor="#073a3f" />
                    </linearGradient>
                    <linearGradient id="t13-sunGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#f7ecd4" />
                      <stop offset="100%" stopColor="#dcc294" />
                    </linearGradient>
                  </defs>
                  <rect width="400" height="240" fill="url(#t13-skyGrad)" />
                  <circle cx="290" cy="150" r="46" fill="url(#t13-sunGrad)" />
                  <ellipse cx="80" cy="215" rx="70" ry="14" fill="#0a4c52" opacity="0.5" />
                  <ellipse cx="330" cy="225" rx="55" ry="10" fill="#0a4c52" opacity="0.35" />
                  <rect y="238" width="400" height="222" fill="url(#t13-seaGrad)" />
                  <path d="M244 238 C258 250 300 252 336 244" stroke="#f3ecdd" strokeWidth="2.5" fill="none" opacity="0.6" />
                  <path d="M30 290 C90 282 150 296 210 288" stroke="#7fc0c2" strokeWidth="2" fill="none" opacity="0.4" />
                  <path d="M160 340 C230 332 290 348 370 338" stroke="#7fc0c2" strokeWidth="2" fill="none" opacity="0.3" />
                  <path d="M10 396 C90 388 170 402 250 392" stroke="#7fc0c2" strokeWidth="2" fill="none" opacity="0.22" />
                  <g fill="#04262a">
                    <path d="M52 460 C56 400 54 350 62 316 L70 318 C60 356 64 404 70 460 Z" />
                    <path d="M64 318 C40 300 18 298 2 310 C26 292 52 296 66 312 Z" />
                    <path d="M64 316 C52 288 34 274 12 272 C40 266 62 288 70 310 Z" />
                    <path d="M66 314 C70 286 86 268 110 262 C86 274 76 292 74 314 Z" />
                    <path d="M68 316 C88 300 112 298 130 308 C108 292 82 298 66 310 Z" />
                    <circle cx="70" cy="316" r="5" />
                  </g>
                  <g stroke="#073a3f" strokeWidth="2.4" fill="none" strokeLinecap="round">
                    <path d="M300 88 q7 -7 14 0 q7 -7 14 0" />
                    <path d="M340 112 q5 -5 10 0 q5 -5 10 0" />
                  </g>
                </svg>
                <div className="about-visual__badge">
                  <strong>바다 조망률 100%</strong>
                  <small>전 객실 오션뷰 · 발코니 기본 제공</small>
                </div>
              </div>

              <div className="about-copy">
                <p className="eyebrow reveal">About Haesol</p>
                <h2 className="section-title reveal">서두르지 않는 바다,<br />해솔의 환대</h2>
                <p className="reveal">
                  해솔은 '바다(海)를 품은 솔숲'이라는 이름처럼, 남해 금산 자락의 해송 숲과
                  상주 앞바다 사이에 자리한 프라이빗 리조트입니다. 121개의 객실은 모두
                  수평선을 향해 배치되어, 커튼을 걷는 순간 바다가 방 안으로 들어옵니다.
                </p>
                <p className="reveal">
                  체크인 데스크 대신 라운지 소파에서, 종이 안내문 대신 웰컴 티 한 잔과 함께.
                  해솔의 환대는 절차를 줄이고 여백을 늘리는 방식으로 완성됩니다.
                  머무는 동안 필요한 모든 것은 전담 게스트 매니저가 조용히 준비해 둡니다.
                </p>
                <div className="about-stats">
                  <div className="reveal" style={{ '--reveal-delay': '0.05s' }}>
                    <strong>121실</strong>
                    <span>전 객실 오션뷰</span>
                  </div>
                  <div className="reveal" style={{ '--reveal-delay': '0.15s' }}>
                    <strong>4.9점</strong>
                    <span>투숙객 만족도</span>
                  </div>
                  <div className="reveal" style={{ '--reveal-delay': '0.25s' }}>
                    <strong>25m</strong>
                    <span>인피니티 풀 길이</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ==================== 객실 ==================== */}
        <section className="section section--sand" id="t13-rooms" aria-label="객실 안내">
          <div className="container">
            <div className="section-head">
              <p className="eyebrow reveal">Rooms &amp; Suites</p>
              <h2 className="section-title reveal">머무름의 결이 다른 네 가지 객실</h2>
              <p className="section-lead reveal">
                어느 객실을 선택하셔도 바다는 늘 정면에 있습니다.
                여행의 목적에 맞춰 공간의 깊이만 달라질 뿐입니다.
              </p>
            </div>

            <div className="rooms-grid">
              {ROOMS.map((room) => (
                <article className="room-card reveal" key={room.name} style={{ '--reveal-delay': room.delay }}>
                  <div className="room-card__visual" aria-label={room.alt}>
                    {room.visual}
                    <span className="room-card__tag">{room.tag}</span>
                  </div>
                  <div className="room-card__body">
                    <h3 className="room-card__name">{room.name}</h3>
                    <p className="room-card__desc">{room.desc}</p>
                    <ul className="room-card__meta">
                      {room.specs.map((spec, i) => {
                        const Icon = ROOM_ICONS[i];
                        return (
                          <li key={spec}>
                            <Icon />
                            {spec}
                          </li>
                        );
                      })}
                    </ul>
                    <div className="room-card__price">
                      <div>
                        <strong>{room.price}</strong>
                        <small> / 1박 · 세금 포함</small>
                      </div>
                      <a href="#t13-reserve" className="room-card__link" onClick={(e) => scrollToId(e, 't13-reserve')}>
                        예약 →
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ==================== 부대시설 ==================== */}
        <section className="section section--deep" id="t13-facilities" aria-label="부대시설 안내">
          <div className="container">
            <div className="section-head">
              <p className="eyebrow reveal">Facilities</p>
              <h2 className="section-title reveal">하루가 모자란 여덟 개의 공간</h2>
              <p className="section-lead reveal">
                객실 밖에서도 해솔의 시간은 이어집니다.
                바다와 나란한 인피니티 풀부터 아이들의 첫 바다 친구가 되어줄 키즈 라운지까지.
              </p>
            </div>

            <div className="facility-grid">
              {FACILITIES.map((f) => (
                <div className="facility-card reveal" key={f.title} style={{ '--reveal-delay': f.delay }}>
                  <div className="facility-card__icon">{f.icon}</div>
                  <h3>{f.title}</h3>
                  <p>{f.desc}</p>
                  <small>{f.hours}</small>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ==================== 다이닝 & 스파 ==================== */}
        <section className="section" id="t13-dining" aria-label="다이닝 및 스파 소개">
          <div className="container">
            <div className="section-head">
              <p className="eyebrow reveal">Dining &amp; Spa</p>
              <h2 className="section-title reveal">남해의 계절을 접시와 손끝에</h2>
              <p className="section-lead reveal">
                아침에 경매로 들어온 생선이 저녁 코스에 오르고,
                남해 유자밭의 향이 스파 오일이 됩니다. 해솔의 미식과 휴식은 모두 이 땅에서 납니다.
              </p>
            </div>

            <div className="duo">
              <article className="duo-card reveal">
                <div className="duo-card__bg" aria-hidden="true">
                  <svg viewBox="0 0 600 500" preserveAspectRatio="xMidYMid slice">
                    <defs>
                      <linearGradient id="t13-dine1" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#e8dcc8" />
                        <stop offset="45%" stopColor="#cbb897" />
                        <stop offset="100%" stopColor="#0e5e63" />
                      </linearGradient>
                    </defs>
                    <rect width="600" height="500" fill="url(#t13-dine1)" />
                    <circle cx="300" cy="205" r="120" fill="#faf6ee" opacity="0.92" />
                    <circle cx="300" cy="205" r="96" fill="none" stroke="#0e5e63" strokeWidth="2" opacity="0.4" />
                    <path d="M258 208 C270 178 330 178 342 208 C330 224 270 224 258 208 Z" fill="#157278" />
                    <path d="M342 206 l22 -12 v24 Z" fill="#157278" />
                    <circle cx="282" cy="200" r="3" fill="#e8dcc8" />
                    <path d="M246 236 q54 16 108 0" stroke="#b9a37e" strokeWidth="3" fill="none" />
                    <g stroke="#f3ecdd" strokeWidth="2.5" fill="none" opacity="0.85">
                      <path d="M180 90 c0 14 12 14 12 28M206 82 c0 14 12 14 12 28" />
                    </g>
                    <path d="M60 420 q60 -18 120 0 q60 18 120 0 q60 -18 120 0 q60 18 120 0" stroke="#0a4c52" strokeWidth="3" fill="none" opacity="0.5" />
                  </svg>
                </div>
                <div className="duo-card__body">
                  <p className="duo-card__label">Fine Dining</p>
                  <h3 className="serif">파인다이닝 '물때'</h3>
                  <p>
                    남해 죽방렴 멸치, 미조항 갈치, 창선도 시금치. 그날의 물때가 정하는
                    9코스 컨템포러리 한식입니다. 통창 너머 수평선을 정면에 두고,
                    셰프 정한별이 접시마다 바다의 시간을 담아냅니다.
                  </p>
                  <ul className="duo-card__info">
                    <li>
                      <IconClock />
                      디너 17:30 / 20:00 2부제
                    </li>
                    <li>코스 ₩180,000부터</li>
                    <li>2주 전 예약 권장</li>
                  </ul>
                </div>
              </article>

              <article className="duo-card reveal" style={{ '--reveal-delay': '0.12s' }}>
                <div className="duo-card__bg" aria-hidden="true">
                  <svg viewBox="0 0 600 500" preserveAspectRatio="xMidYMid slice">
                    <defs>
                      <linearGradient id="t13-spa1" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#d8ecec" />
                        <stop offset="50%" stopColor="#7fc0c2" />
                        <stop offset="100%" stopColor="#0a4c52" />
                      </linearGradient>
                    </defs>
                    <rect width="600" height="500" fill="url(#t13-spa1)" />
                    <ellipse cx="300" cy="290" rx="120" ry="34" fill="#073a3f" opacity="0.35" />
                    <ellipse cx="300" cy="252" rx="104" ry="42" fill="#0e5e63" />
                    <ellipse cx="300" cy="204" rx="80" ry="34" fill="#157278" />
                    <ellipse cx="300" cy="166" rx="56" ry="26" fill="#2a8b90" />
                    <g stroke="#faf6ee" strokeWidth="2.5" fill="none" opacity="0.8">
                      <path d="M282 128 c-6 -12 6 -18 0 -30M300 122 c-6 -12 6 -18 0 -30M318 128 c-6 -12 6 -18 0 -30" />
                    </g>
                    <g fill="#e8dcc8" opacity="0.9">
                      <circle cx="140" cy="360" r="16" />
                      <path d="M156 348 q14 -12 26 -4 q-14 12 -26 4Z" fill="#157278" />
                      <circle cx="452" cy="386" r="13" />
                      <path d="M464 376 q12 -10 22 -3 q-12 10 -22 3Z" fill="#157278" />
                    </g>
                    <path d="M40 440 q70 -16 140 0 q70 16 140 0 q70 -16 140 0 q50 12 100 0" stroke="#04262a" strokeWidth="3" fill="none" opacity="0.4" />
                  </svg>
                </div>
                <div className="duo-card__body">
                  <p className="duo-card__label">Signature Spa</p>
                  <h3 className="serif">스파 '솔결' 시그니처</h3>
                  <p>
                    남해 유자 오일 아로마와 해송잎 스팀 테라피로 이어지는 90분.
                    트리트먼트 베드에 누우면 창 아래로 파도가 밀려오고,
                    마지막 순서인 족욕 티 세러머니까지 서두르는 손길이 없습니다.
                  </p>
                  <ul className="duo-card__info">
                    <li>
                      <IconClock />
                      10:00 – 21:00
                    </li>
                    <li>시그니처 90분 ₩220,000</li>
                    <li>커플룸 2실 보유</li>
                  </ul>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* ==================== 후기 ==================== */}
        <section className="section section--sand" id="t13-reviews" aria-label="투숙 후기">
          <div className="container">
            <div className="section-head section-head--center">
              <p className="eyebrow reveal">Guest Stories</p>
              <h2 className="section-title reveal">머물다 간 사람들의 문장</h2>
              <p className="section-lead reveal">지난 계절, 해솔에서 하루를 보낸 분들이 남긴 기록입니다.</p>
            </div>

            <div className="review-grid">
              {REVIEWS.map((review) => (
                <article className="review-card reveal" key={review.name} style={{ '--reveal-delay': review.delay }}>
                  <div className="review-card__stars" aria-label="별점 5점 만점에 5점">
                    <IconStar /><IconStar /><IconStar /><IconStar /><IconStar />
                  </div>
                  <blockquote>{review.quote}</blockquote>
                  <footer>
                    <span className={'review-card__avatar' + review.variant} aria-hidden="true">
                      {review.initial}
                    </span>
                    <div>
                      <cite>{review.name}</cite>
                      <time dateTime={review.dateTime}>{review.dateLabel}</time>
                    </div>
                  </footer>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ==================== 예약 CTA ==================== */}
        <section className="section section--deep cta" id="t13-reserve" aria-label="예약 안내">
          <div className="container cta__inner">
            <div>
              <p className="eyebrow reveal">Reservation</p>
              <h2 className="cta__title serif reveal">이번 계절의 바다를<br />미리 잡아두세요</h2>
              <p className="cta__desc reveal">
                해솔의 성수기 주말은 평균 6주 전에 마감됩니다.
                공식 홈페이지 예약 시 얼리 체크인(13:00)과 웰컴 스파클링이 제공되며,
                투숙 3일 전까지 무료 취소가 가능합니다.
              </p>
              <div className="cta__actions reveal">
                <a href="tel:0557700100" className="btn btn--sand">
                  <IconPhone />
                  055-770-0100 예약실
                </a>
                <a href="#t13-faq" className="btn btn--ghost" onClick={(e) => scrollToId(e, 't13-faq')}>
                  이용 안내 보기
                </a>
              </div>
            </div>

            <div className="cta-panel reveal" style={{ '--reveal-delay': '0.15s' }}>
              <h3>예약 기본 안내</h3>
              <dl>
                {RATES.map(([term, value]) => (
                  <div key={term}>
                    <dt>{term}</dt>
                    <dd>{value}</dd>
                  </div>
                ))}
              </dl>
              <p className="cta-panel__note">
                * 표기 요금은 비수기 주중 기준이며 세금·봉사료가 포함되어 있습니다.
                시즌·요일에 따라 요금이 변동될 수 있습니다.
              </p>
            </div>
          </div>
        </section>

        {/* ==================== 위치 & 이용시간 ==================== */}
        <section className="section" id="t13-location" aria-label="오시는 길 및 이용 안내">
          <div className="container">
            <div className="section-head">
              <p className="eyebrow reveal">Location</p>
              <h2 className="section-title reveal">오시는 길</h2>
              <p className="section-lead reveal">
                경남 남해군 상주면, 은모래비치가 내려다보이는 언덕 위입니다.
                남해 IC에서 해안도로를 따라 25분, 그 길부터 이미 여행입니다.
              </p>
            </div>

            <div className="location-grid">
              <div className="location-map reveal">
                {/* 약도 일러스트 */}
                <svg viewBox="0 0 560 385" preserveAspectRatio="xMidYMid slice" role="img" aria-label="해솔 리조트 약도 일러스트">
                  <defs>
                    <linearGradient id="t13-mapSea" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#7fc0c2" />
                      <stop offset="100%" stopColor="#2a8b90" />
                    </linearGradient>
                  </defs>
                  <rect width="560" height="385" fill="#f3ecdd" />
                  <path d="M0 240 C90 210 180 260 280 235 C380 210 470 250 560 225 L560 385 L0 385 Z" fill="url(#t13-mapSea)" />
                  <path d="M0 240 C90 210 180 260 280 235 C380 210 470 250 560 225" stroke="#0e5e63" strokeWidth="3" fill="none" />
                  <path d="M60 300 q14 -9 28 0 q14 -9 28 0M320 330 q14 -9 28 0 q14 -9 28 0M440 290 q12 -8 24 0" stroke="#d8ecec" strokeWidth="2.5" fill="none" opacity="0.8" />
                  <path d="M50 0 C80 80 60 150 130 200 C180 236 240 220 300 228" stroke="#cbb897" strokeWidth="12" fill="none" strokeLinecap="round" />
                  <path d="M50 0 C80 80 60 150 130 200 C180 236 240 220 300 228" stroke="#faf6ee" strokeWidth="2.5" fill="none" strokeDasharray="10 12" />
                  <g fontFamily="Pretendard Variable, Pretendard, sans-serif">
                    <rect x="28" y="24" width="112" height="30" rx="15" fill="#0e5e63" />
                    <text x="84" y="44" textAnchor="middle" fill="#faf6ee" fontSize="14" fontWeight="700">남해 IC 25분</text>
                    <rect x="152" y="130" width="96" height="28" rx="14" fill="#faf6ee" stroke="#ddd0b4" />
                    <text x="200" y="149" textAnchor="middle" fill="#4c5c5a" fontSize="13">금산 보리암</text>
                    <rect x="360" y="150" width="120" height="28" rx="14" fill="#faf6ee" stroke="#ddd0b4" />
                    <text x="420" y="169" textAnchor="middle" fill="#4c5c5a" fontSize="13">상주은모래비치</text>
                    <text x="300" y="205" textAnchor="middle" fill="#073a3f" fontSize="15" fontWeight="800" fontFamily="Gowun Batang, serif">해솔 리조트</text>
                  </g>
                  <g transform="translate(300 224)">
                    <path d="M0 -46 C-15 -46 -24 -35 -24 -23 C-24 -8 0 12 0 12 C0 12 24 -8 24 -23 C24 -35 15 -46 0 -46Z" fill="#0e5e63" />
                    <circle cx="0" cy="-25" r="9" fill="#e8dcc8" />
                  </g>
                  <g transform="translate(470 320)">
                    <path d="M-22 0 L22 0 L14 10 L-14 10 Z" fill="#073a3f" />
                    <path d="M0 -2 L0 -22 L14 -6 Z" fill="#faf6ee" />
                  </g>
                </svg>
              </div>

              <div className="info-list">
                {INFO_ITEMS.map((item) => (
                  <div className="info-item reveal" key={item.title} style={{ '--reveal-delay': item.delay }}>
                    <div className="info-item__icon">{item.icon}</div>
                    <div>
                      <h3>{item.title}</h3>
                      {item.body}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ==================== FAQ ==================== */}
        <section className="section section--sand" id="t13-faq" aria-label="자주 묻는 질문">
          <div className="container">
            <div className="section-head section-head--center">
              <p className="eyebrow reveal">FAQ</p>
              <h2 className="section-title reveal">자주 묻는 질문</h2>
              <p className="section-lead reveal">궁금한 점이 남았다면 24시간 컨시어지가 답해 드립니다.</p>
            </div>

            <div className="faq-list">
              {FAQS.map((faq, i) => (
                <div
                  className={openFaq === i ? 'faq-item reveal is-open' : 'faq-item reveal'}
                  key={faq.q}
                  style={{ '--reveal-delay': faq.delay }}
                >
                  <button
                    className="faq-item__q"
                    aria-expanded={openFaq === i}
                    onClick={() => setOpenFaq(openFaq === i ? -1 : i)}
                  >
                    {faq.q}
                    <IconPlus />
                  </button>
                  <div className="faq-item__a">
                    <div>
                      <p>{faq.a}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* ==================== 푸터 ==================== */}
      <footer className="site-footer">
        <div className="footer-wave" aria-hidden="true">
          <svg viewBox="0 0 1440 60" preserveAspectRatio="none">
            <path fill="#f3ecdd" d="M0,0 L1440,0 L1440,12 C1200,44 960,4 720,24 C480,44 240,10 0,30 Z" />
          </svg>
        </div>
        <div className="container">
          <div className="footer-grid">
            <div className="footer-brand">
              <span className="brand__logo serif">해솔</span>
              <p>
                바다를 품은 솔숲, 해솔 리조트.
                남해의 계절과 함께 느리게 흐르는 5성급 호스피탈리티를 약속합니다.
              </p>
            </div>
            {FOOTER_COLS.map((col) => (
              <div className="footer-col" key={col.heading}>
                <h3>{col.heading}</h3>
                <ul>
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <a href={'#' + link.to} onClick={(e) => scrollToId(e, link.to)}>
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <div className="footer-col">
              <h3>Contact</h3>
              <ul>
                <li>경남 남해군 상주면 해솔로 1</li>
                <li><a href="tel:0557700100">055-770-0100</a></li>
                <li><a href="mailto:stay@haesol-resort.kr">stay@haesol-resort.kr</a></li>
                <li>프런트 24시간 운영</li>
              </ul>
            </div>
          </div>
          <div className="footer-bottom">
            <p>© 2026 HAESOL RESORT. All rights reserved.</p>
            <p>(주)해솔호스피탈리티 · 대표 한바다 · 사업자등록번호 613-81-00000 · 통신판매업 2026-경남남해-0001</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
