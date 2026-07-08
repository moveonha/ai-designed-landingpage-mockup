// 템플릿 22: 경영 컨설팅펌 랜딩페이지 (스위스 그리드 / International Typographic Style) | 메인 컬러: 코발트 블루 #0038CC + 화이트
import { useEffect, useRef, useState } from 'react'

export const meta = {
  id: '22',
  name: '컨설팅펌 — 스위스 그리드',
  brand: '프락시스 파트너스',
  category: '전문 서비스',
  color: 'linear-gradient(135deg, #0038cc 0%, #0047e0 60%, #3f6ce0 100%)',
  concept: '코발트 블루와 엄격한 12컬럼 스위스 그리드, 스크롤에 그려지는 SVG 데이터 차트로 신뢰를 설계한 경영 컨설팅 랜딩',
}

/* ============================================================
   스코프드 스타일 — 모든 선택자는 .t22 하위
   ============================================================ */
const css = `
.t22, .t22 *, .t22 *::before, .t22 *::after { margin: 0; padding: 0; box-sizing: border-box; }

.t22 {
  --blue: #0038cc;
  --blue-deep: #002a99;
  --blue-bright: #0047e0;
  --blue-t2: #3f6ce0;
  --blue-t3: #7d9cec;
  --blue-t4: #b8c9f5;
  --blue-faint: #eef2fd;
  --ink: #0b0e1a;
  --ink-soft: #3c4256;
  --gray: #5a607a;
  --line: #d9deec;
  --line-strong: #0b0e1a;
  --bg: #ffffff;
  --bg-alt: #f6f8fd;
  --max: 1280px;
  --gutter: clamp(20px, 4vw, 48px);
  --t22-font: "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont,
          system-ui, "Helvetica Neue", "Segoe UI", "Apple SD Gothic Neo",
          "Noto Sans KR", "Malgun Gothic", sans-serif;
  --ease: cubic-bezier(0.22, 1, 0.36, 1);

  font-family: var(--t22-font);
  background: var(--bg);
  color: var(--ink);
  line-height: 1.6;
  letter-spacing: -0.01em;
  -webkit-font-smoothing: antialiased;
  overflow-x: hidden;
  position: relative;
}

.t22 img, .t22 svg { max-width: 100%; display: block; }
.t22 a { color: inherit; text-decoration: none; }
.t22 ul, .t22 ol { list-style: none; }
.t22 button { font-family: inherit; cursor: pointer; background: none; border: none; color: inherit; }
.t22 input, .t22 select, .t22 textarea { font-family: inherit; font-size: 1rem; color: var(--ink); }
.t22 ::selection { background: var(--blue); color: #fff; }
.t22 :focus-visible { outline: 2px solid var(--blue); outline-offset: 3px; }

/* ---------- 레이아웃 프리미티브 — 12컬럼 스위스 그리드 ---------- */
.t22 .wrap { max-width: var(--max); margin: 0 auto; padding-left: var(--gutter); padding-right: var(--gutter); }
.t22 .grid12 { display: grid; grid-template-columns: repeat(12, 1fr); column-gap: clamp(16px, 2vw, 28px); }
.t22 .rule-top { border-top: 1px solid var(--line-strong); }

.t22 .kicker {
  display: flex; align-items: baseline; gap: 14px;
  font-size: 0.78rem; font-weight: 700; letter-spacing: 0.14em;
  text-transform: uppercase; color: var(--blue);
}
.t22 .kicker::before { content: ""; width: 34px; height: 8px; background: var(--blue); align-self: center; flex: none; }

.t22 .sec-head { padding-top: 26px; margin-bottom: clamp(40px, 6vw, 72px); }
.t22 .sec-index { font-size: 0.82rem; font-weight: 700; letter-spacing: 0.08em; color: var(--gray); font-variant-numeric: tabular-nums; }
.t22 .sec-title { font-size: clamp(1.9rem, 4.2vw, 3.2rem); font-weight: 800; letter-spacing: -0.035em; line-height: 1.14; word-break: keep-all; }
.t22 .sec-desc { font-size: clamp(0.98rem, 1.4vw, 1.08rem); color: var(--gray); max-width: 46ch; word-break: keep-all; }
.t22 section { padding: clamp(72px, 10vw, 130px) 0; }

/* ---------- 스크롤 등장 애니메이션 ---------- */
.t22 .reveal {
  opacity: 0; transform: translateY(26px);
  transition: opacity 0.8s var(--ease), transform 0.8s var(--ease);
  transition-delay: var(--d, 0s);
}
.t22 .reveal.in { opacity: 1; transform: none; }

@media (prefers-reduced-motion: reduce) {
  .t22 .reveal { opacity: 1; transform: none; transition: none; }
  .t22 * { animation-duration: 0.001s !important; transition-duration: 0.001s !important; }
}

/* ---------- 내비게이션 ---------- */
.t22 .site-header {
  position: fixed; inset: 0 0 auto 0; z-index: 100;
  background: rgba(255, 255, 255, 0.92);
  backdrop-filter: blur(12px); -webkit-backdrop-filter: blur(12px);
  border-bottom: 1px solid var(--line);
  transition: box-shadow 0.3s ease;
  font-family: var(--t22-font);
  color: var(--ink);
}
.t22 .site-header.scrolled { box-shadow: 0 6px 24px rgba(11, 14, 26, 0.07); }
.t22 .nav-bar { display: flex; align-items: center; justify-content: space-between; height: 68px; gap: 24px; }

.t22 .brand { display: flex; align-items: center; gap: 12px; font-weight: 800; letter-spacing: -0.02em; font-size: 1.05rem; line-height: 1.3; }
.t22 .brand-mark {
  width: 30px; height: 30px; background: var(--blue); color: #fff;
  display: grid; place-items: center; font-size: 0.8rem; font-weight: 800; letter-spacing: 0; flex: none;
}
.t22 .brand small { display: block; font-size: 0.62rem; font-weight: 600; letter-spacing: 0.22em; color: var(--gray); text-transform: uppercase; }

.t22 .nav-links { display: flex; align-items: center; gap: clamp(18px, 2.4vw, 34px); }
.t22 .nav-links a { font-size: 0.92rem; font-weight: 600; color: var(--ink-soft); position: relative; padding: 6px 0; transition: color 0.2s ease; }
.t22 .nav-links a::after {
  content: ""; position: absolute; left: 0; bottom: 0; width: 100%; height: 2px;
  background: var(--blue); transform: scaleX(0); transform-origin: left; transition: transform 0.28s var(--ease);
}
.t22 .nav-links a:hover { color: var(--blue); }
.t22 .nav-links a:hover::after { transform: scaleX(1); }

.t22 .btn {
  display: inline-flex; align-items: center; justify-content: center; gap: 10px;
  font-weight: 700; font-size: 0.95rem; padding: 13px 26px;
  border: 1px solid var(--blue);
  transition: background 0.22s ease, color 0.22s ease, transform 0.22s var(--ease), box-shadow 0.22s ease;
  white-space: nowrap;
}
.t22 .btn-solid { background: var(--blue); color: #fff; }
.t22 .btn-solid:hover { background: var(--blue-bright); transform: translateY(-2px); box-shadow: 0 10px 24px rgba(0, 56, 204, 0.28); }
.t22 .btn-ghost { background: transparent; color: var(--blue); }
.t22 .btn-ghost:hover { background: var(--blue); color: #fff; }
.t22 .btn .arr { transition: transform 0.22s var(--ease); }
.t22 .btn:hover .arr { transform: translateX(4px); }
.t22 .nav-cta { padding: 10px 20px; font-size: 0.88rem; }

/* 햄버거 */
.t22 .hamburger { display: none; flex-direction: column; justify-content: center; gap: 6px; width: 44px; height: 44px; padding: 10px; }
.t22 .hamburger span { display: block; height: 2px; width: 100%; background: var(--ink); transition: transform 0.3s var(--ease), opacity 0.2s ease; }
.t22 .hamburger.open span:nth-child(1) { transform: translateY(8px) rotate(45deg); }
.t22 .hamburger.open span:nth-child(2) { opacity: 0; }
.t22 .hamburger.open span:nth-child(3) { transform: translateY(-8px) rotate(-45deg); }

.t22 .mobile-menu {
  display: none; position: fixed; top: 68px; left: 0; right: 0; z-index: 99;
  background: #fff; border-bottom: 1px solid var(--line-strong);
  padding: 12px var(--gutter) 28px;
  transform: translateY(-12px); opacity: 0; pointer-events: none;
  transition: transform 0.32s var(--ease), opacity 0.32s ease;
  font-family: var(--t22-font); color: var(--ink);
}
.t22 .mobile-menu.open { transform: none; opacity: 1; pointer-events: auto; }
.t22 .mobile-menu a {
  display: flex; justify-content: space-between; align-items: center;
  padding: 15px 4px; font-size: 1.05rem; font-weight: 700; border-bottom: 1px solid var(--line);
}
.t22 .mobile-menu a .no { font-size: 0.75rem; color: var(--blue); font-weight: 700; font-variant-numeric: tabular-nums; }
.t22 .mobile-menu .btn { width: 100%; margin-top: 20px; border-bottom: 1px solid var(--blue); }

@media (max-width: 900px) {
  .t22 .nav-links, .t22 .nav-cta { display: none; }
  .t22 .hamburger { display: flex; }
  .t22 .mobile-menu { display: block; }
}

/* ---------- 히어로 ---------- */
.t22 .hero { padding: calc(68px + clamp(64px, 9vw, 120px)) 0 0; position: relative; }
.t22 .hero-grid-bg { position: absolute; inset: 0; pointer-events: none; max-width: var(--max); margin: 0 auto; padding: 0 var(--gutter); }
.t22 .hero-grid-bg i { position: absolute; top: 0; bottom: 0; width: 1px; background: var(--line); opacity: 0.55; }
.t22 .hero-grid-bg i:nth-child(1) { left: 25%; }
.t22 .hero-grid-bg i:nth-child(2) { left: 50%; }
.t22 .hero-grid-bg i:nth-child(3) { left: 75%; }
.t22 .hero-inner { position: relative; }

.t22 .hero-meta {
  display: flex; flex-wrap: wrap; gap: 8px 28px;
  font-size: 0.78rem; font-weight: 600; letter-spacing: 0.1em; text-transform: uppercase;
  color: var(--gray); padding-bottom: 20px; border-bottom: 1px solid var(--line-strong);
  font-variant-numeric: tabular-nums;
}
.t22 .hero-meta strong { color: var(--blue); font-weight: 700; }

.t22 .hero-title {
  font-size: clamp(2.5rem, 7.4vw, 5.9rem); font-weight: 800; letter-spacing: -0.045em;
  line-height: 1.05; margin: clamp(30px, 5vw, 56px) 0 0; word-break: keep-all;
}
.t22 .hero-title em { font-style: normal; color: var(--blue); }
.t22 .hero-title .bar {
  display: inline-block; width: 0.72em; height: 0.72em; background: var(--blue);
  vertical-align: baseline; transform: translateY(0.08em); margin-right: 0.12em;
}

.t22 .hero-sub-row { margin-top: clamp(34px, 5vw, 60px); align-items: end; row-gap: 32px; }
.t22 .hero-lede { grid-column: 1 / span 6; font-size: clamp(1.02rem, 1.5vw, 1.18rem); color: var(--ink-soft); max-width: 42ch; word-break: keep-all; }
.t22 .hero-lede strong { color: var(--ink); font-weight: 700; }
.t22 .hero-actions { grid-column: 8 / span 5; display: flex; flex-wrap: wrap; gap: 12px; justify-content: flex-end; }

.t22 .hero-strip { margin-top: clamp(44px, 6vw, 76px); border-top: 1px solid var(--line-strong); border-bottom: 1px solid var(--line-strong); }
.t22 .hero-strip .grid12 { align-items: stretch; }
.t22 .hero-fact { grid-column: span 3; padding: 22px 20px 22px 0; border-right: 1px solid var(--line); }
.t22 .hero-fact:last-child { border-right: 0; }
.t22 .hero-fact b {
  display: block; font-size: clamp(1.7rem, 3vw, 2.3rem); font-weight: 800;
  letter-spacing: -0.04em; font-variant-numeric: tabular-nums; line-height: 1.1;
}
.t22 .hero-fact b sup { font-size: 0.5em; color: var(--blue); font-weight: 800; }
.t22 .hero-fact span { font-size: 0.82rem; color: var(--gray); font-weight: 500; }

@media (max-width: 900px) {
  .t22 .hero-lede { grid-column: 1 / -1; }
  .t22 .hero-actions { grid-column: 1 / -1; justify-content: flex-start; }
  .t22 .hero-fact { grid-column: span 6; }
  .t22 .hero-fact:nth-child(2) { border-right: 0; }
  .t22 .hero-fact:nth-child(1), .t22 .hero-fact:nth-child(2) { border-bottom: 1px solid var(--line); }
}
@media (max-width: 520px) {
  .t22 .hero-fact { grid-column: 1 / -1; border-right: 0; border-bottom: 1px solid var(--line); }
  .t22 .hero-fact:last-child { border-bottom: 0; }
}

/* 고객사 스트립 */
.t22 .clients { padding: 26px 0; border-bottom: 1px solid var(--line); }
.t22 .clients-row { display: flex; flex-wrap: wrap; gap: 14px 40px; align-items: center; justify-content: space-between; }
.t22 .clients-label { font-size: 0.72rem; font-weight: 700; letter-spacing: 0.16em; text-transform: uppercase; color: var(--gray); flex: none; }
.t22 .clients-list { display: flex; flex-wrap: wrap; gap: 12px 34px; }
.t22 .clients-list span { font-weight: 800; font-size: 0.98rem; letter-spacing: 0.04em; color: #9aa0b8; transition: color 0.25s ease; }
.t22 .clients-list span:hover { color: var(--blue); }

/* ---------- 서비스 (비대칭 그리드 로우) ---------- */
.t22 .svc-head { align-items: end; row-gap: 20px; }
.t22 .svc-head .kicker-col { grid-column: 1 / span 5; }
.t22 .svc-head .sec-title { grid-column: 1 / span 8; margin-top: 18px; }
.t22 .svc-head .sec-desc { grid-column: 9 / span 4; justify-self: end; }

.t22 .svc-row {
  border-top: 1px solid var(--line-strong);
  padding: clamp(28px, 4vw, 44px) 0;
  align-items: start; row-gap: 20px;
  transition: background 0.3s ease; position: relative;
}
.t22 .svc-row:last-of-type { border-bottom: 1px solid var(--line-strong); }
.t22 .svc-row:hover { background: var(--bg-alt); }

.t22 .svc-no {
  grid-column: 1 / span 2; font-size: clamp(2rem, 4.5vw, 3.4rem); font-weight: 800;
  letter-spacing: -0.04em; color: var(--blue); line-height: 1; font-variant-numeric: tabular-nums;
}
.t22 .svc-name { grid-column: 3 / span 3; font-size: clamp(1.2rem, 2vw, 1.5rem); font-weight: 800; letter-spacing: -0.025em; line-height: 1.3; word-break: keep-all; }
.t22 .svc-name small {
  display: block; font-size: 0.72rem; font-weight: 700; letter-spacing: 0.14em;
  text-transform: uppercase; color: var(--gray); margin-top: 8px;
}
.t22 .svc-body { grid-column: 6 / span 5; }
.t22 .svc-body p { color: var(--ink-soft); font-size: 0.98rem; word-break: keep-all; }
.t22 .svc-tags { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 18px; }
.t22 .svc-tags li {
  font-size: 0.78rem; font-weight: 600; color: var(--blue);
  border: 1px solid var(--blue-t3); padding: 5px 12px;
  transition: background 0.2s ease, color 0.2s ease;
}
.t22 .svc-tags li:hover { background: var(--blue); color: #fff; border-color: var(--blue); }
.t22 .svc-link {
  grid-column: 12 / span 1; justify-self: end; width: 46px; height: 46px;
  border: 1px solid var(--line-strong); display: grid; place-items: center;
  transition: background 0.22s ease, transform 0.22s var(--ease);
}
.t22 .svc-link svg { width: 18px; height: 18px; stroke: currentColor; }
.t22 .svc-row:hover .svc-link { background: var(--blue); color: #fff; border-color: var(--blue); transform: translate(3px, -3px); }

@media (max-width: 900px) {
  .t22 .svc-head .sec-title, .t22 .svc-head .sec-desc, .t22 .svc-head .kicker-col { grid-column: 1 / -1; justify-self: start; }
  .t22 .svc-no { grid-column: 1 / span 2; }
  .t22 .svc-name { grid-column: 3 / span 10; }
  .t22 .svc-body { grid-column: 3 / span 10; }
  .t22 .svc-link { display: none; }
}
@media (max-width: 560px) {
  .t22 .svc-no, .t22 .svc-name, .t22 .svc-body { grid-column: 1 / -1; }
}

/* ---------- 실적 수치 카운트업 (코발트 밴드) ---------- */
.t22 .stats { background: var(--blue); color: #fff; position: relative; overflow: hidden; }
.t22 .stats::before {
  content: ""; position: absolute; inset: 0;
  background:
    linear-gradient(rgba(255,255,255,0.06) 1px, transparent 1px) 0 0 / 100% 25%,
    linear-gradient(90deg, rgba(255,255,255,0.06) 1px, transparent 1px) 0 0 / 25% 100%;
  pointer-events: none;
}
.t22 .stats .kicker { color: #fff; }
.t22 .stats .kicker::before { background: #fff; }
.t22 .stats .sec-title { color: #fff; }
.t22 .stats .sec-head { border-top: 1px solid rgba(255,255,255,0.4); }

.t22 .stat-grid { row-gap: 44px; position: relative; }
.t22 .stat-cell { grid-column: span 3; border-top: 1px solid rgba(255,255,255,0.45); padding-top: 18px; }
.t22 .stat-cell b {
  display: block; font-size: clamp(2.6rem, 5.6vw, 4.6rem); font-weight: 800;
  letter-spacing: -0.045em; line-height: 1; font-variant-numeric: tabular-nums;
}
.t22 .stat-cell b .unit { font-size: 0.42em; font-weight: 700; margin-left: 2px; }
.t22 .stat-cell .stat-label { display: block; margin-top: 12px; font-size: 0.92rem; font-weight: 600; color: rgba(255,255,255,0.92); }
.t22 .stat-cell .stat-note { display: block; font-size: 0.78rem; color: rgba(255,255,255,0.66); margin-top: 3px; }
@media (max-width: 900px) { .t22 .stat-cell { grid-column: span 6; } }
@media (max-width: 480px) { .t22 .stat-cell { grid-column: 1 / -1; } }

/* ---------- 데이터 차트 섹션 ---------- */
.t22 .charts { background: var(--bg-alt); }
.t22 .chart-grid { row-gap: clamp(28px, 4vw, 44px); }
.t22 .chart-card {
  background: #fff; border: 1px solid var(--line); border-top: 2px solid var(--blue);
  padding: clamp(22px, 3vw, 34px);
  display: flex; flex-direction: column; gap: 8px;
  transition: transform 0.3s var(--ease), box-shadow 0.3s ease;
}
.t22 .chart-card:hover { transform: translateY(-4px); box-shadow: 0 18px 40px rgba(11, 14, 26, 0.08); }
.t22 .chart-card.span7 { grid-column: span 7; }
.t22 .chart-card.span5 { grid-column: span 5; }
.t22 .chart-card.span12 { grid-column: 1 / -1; }
.t22 .chart-card h3 { font-size: 1.06rem; font-weight: 800; letter-spacing: -0.02em; }
.t22 .chart-card .chart-sub { font-size: 0.82rem; color: var(--gray); }
.t22 .chart-card figure { margin-top: 14px; }
.t22 .chart-card figcaption, .t22 .chart-caption {
  font-size: 0.75rem; color: var(--gray); margin-top: 12px; padding-top: 10px;
  border-top: 1px solid var(--line); font-variant-numeric: tabular-nums;
}
@media (max-width: 900px) {
  .t22 .chart-card.span7, .t22 .chart-card.span5 { grid-column: 1 / -1; }
}

/* SVG 차트 공통 */
.t22 .axis-text { font-family: var(--t22-font); font-size: 11px; fill: var(--gray); font-weight: 600; }
.t22 .grid-line { stroke: #e7eaf4; stroke-width: 1; }
.t22 .base-line { stroke: var(--ink); stroke-width: 1; }
.t22 .val-label { font-family: var(--t22-font); font-size: 12px; font-weight: 700; fill: var(--ink); }

/* 막대 차트: scaleY로 그려짐 */
.t22 .bar-rect {
  fill: var(--blue);
  transform-origin: center bottom; transform-box: fill-box;
  transform: scaleY(0);
  transition: transform 0.9s var(--ease);
  transition-delay: var(--d, 0s);
}
.t22 .bar-rect:hover { fill: var(--blue-bright); }
.t22 .chart-live .bar-rect { transform: scaleY(1); }
.t22 .bar-val { opacity: 0; transition: opacity 0.5s ease 0.9s; }
.t22 .chart-live .bar-val { opacity: 1; }

/* 라인 차트: stroke-dashoffset로 그려짐 */
.t22 .line-path {
  fill: none; stroke: var(--blue); stroke-width: 2.5;
  stroke-linecap: round; stroke-linejoin: round;
  stroke-dasharray: 1; stroke-dashoffset: 1;
  transition: stroke-dashoffset 1.6s var(--ease) 0.15s;
}
.t22 .chart-live .line-path { stroke-dashoffset: 0; }
.t22 .line-area { fill: url(#t22AreaFill); opacity: 0; transition: opacity 0.9s ease 1s; }
.t22 .chart-live .line-area { opacity: 1; }
.t22 .line-dot { fill: #fff; stroke: var(--blue); stroke-width: 2.5; opacity: 0; transition: opacity 0.4s ease; }
.t22 .chart-live .line-dot { opacity: 1; transition-delay: 1.2s; }
.t22 .line-end-label { opacity: 0; transition: opacity 0.5s ease 1.4s; }
.t22 .chart-live .line-end-label { opacity: 1; }

/* 도넛 차트 */
.t22 .donut-wrap { display: flex; flex-wrap: wrap; gap: 26px; align-items: center; margin-top: 14px; }
.t22 .donut-svg { width: 190px; height: 190px; flex: none; margin: 0 auto; }
.t22 .donut-seg {
  fill: none; stroke-width: 30;
  stroke-dashoffset: 502.65;
  transition: stroke-dashoffset 1.3s var(--ease);
  transition-delay: var(--d, 0s);
}
.t22 .chart-live .donut-seg { stroke-dashoffset: var(--target); }
.t22 .donut-center { font-family: var(--t22-font); font-weight: 800; }
.t22 .donut-legend { flex: 1; min-width: 200px; display: flex; flex-direction: column; }
.t22 .donut-legend li {
  display: flex; align-items: center; gap: 10px;
  padding: 10px 2px; border-bottom: 1px solid var(--line);
  font-size: 0.9rem; font-weight: 600;
}
.t22 .donut-legend li:first-child { border-top: 1px solid var(--line-strong); }
.t22 .donut-legend .swatch { width: 12px; height: 12px; flex: none; }
.t22 .donut-legend .pct { margin-left: auto; font-weight: 800; font-variant-numeric: tabular-nums; }

@media (prefers-reduced-motion: reduce) {
  .t22 .bar-rect { transform: scaleY(1); transition: none; }
  .t22 .line-path { stroke-dashoffset: 0; transition: none; }
  .t22 .line-area, .t22 .line-dot, .t22 .bar-val, .t22 .line-end-label { opacity: 1; transition: none; }
  .t22 .donut-seg { stroke-dashoffset: var(--target); transition: none; }
}

/* ---------- 인사이트 리포트 ---------- */
.t22 .insight-list { border-top: 1px solid var(--line-strong); }
.t22 .insight-item {
  display: grid; grid-template-columns: 110px 1fr auto;
  gap: 12px 30px; align-items: center;
  padding: clamp(22px, 3vw, 32px) 0;
  border-bottom: 1px solid var(--line);
  transition: background 0.25s ease, padding-left 0.25s var(--ease);
}
.t22 .insight-item:hover { background: var(--blue-faint); padding-left: 14px; }
.t22 .insight-date { font-size: 0.8rem; font-weight: 700; color: var(--gray); font-variant-numeric: tabular-nums; letter-spacing: 0.02em; }
.t22 .insight-main h3 {
  font-size: clamp(1.05rem, 1.8vw, 1.3rem); font-weight: 800;
  letter-spacing: -0.02em; word-break: keep-all; transition: color 0.2s ease;
}
.t22 .insight-item:hover .insight-main h3 { color: var(--blue); }
.t22 .insight-main p { font-size: 0.9rem; color: var(--gray); margin-top: 6px; word-break: keep-all; max-width: 62ch; }
.t22 .insight-meta { display: flex; align-items: center; gap: 10px; }
.t22 .tag {
  font-size: 0.72rem; font-weight: 700; letter-spacing: 0.06em;
  padding: 5px 11px; border: 1px solid var(--blue); color: var(--blue); white-space: nowrap;
}
.t22 .tag.fill { background: var(--blue); color: #fff; }
.t22 .insight-arrow { width: 20px; height: 20px; stroke: var(--ink); flex: none; transition: transform 0.25s var(--ease), stroke 0.2s ease; }
.t22 .insight-item:hover .insight-arrow { transform: translate(4px, -4px); stroke: var(--blue); }
@media (max-width: 700px) {
  .t22 .insight-item { grid-template-columns: 1fr; gap: 10px; }
  .t22 .insight-meta { order: -1; }
}

/* ---------- 구성원 (파트너) ---------- */
.t22 .people { background: var(--bg-alt); }
.t22 .people-grid { row-gap: 40px; }
.t22 .person { grid-column: span 3; }
.t22 .person-visual {
  aspect-ratio: 3 / 3.4;
  border: 1px solid var(--line-strong);
  position: relative; overflow: hidden;
  display: grid; place-items: center;
  background: linear-gradient(135deg, var(--blue-faint) 0%, #fff 60%);
  transition: background 0.3s ease;
}
.t22 .person-visual::after {
  content: ""; position: absolute; left: 0; bottom: 0; width: 100%; height: 8px;
  background: var(--blue); transform: scaleX(0); transform-origin: left;
  transition: transform 0.35s var(--ease);
}
.t22 .person:hover .person-visual::after { transform: scaleX(1); }
.t22 .person-initial { font-size: clamp(3.4rem, 6vw, 5rem); font-weight: 800; letter-spacing: -0.05em; color: var(--blue); line-height: 1; }
.t22 .person-visual .pv-no { position: absolute; top: 12px; left: 14px; font-size: 0.72rem; font-weight: 700; color: var(--gray); font-variant-numeric: tabular-nums; }
.t22 .person h3 { margin-top: 16px; font-size: 1.12rem; font-weight: 800; letter-spacing: -0.02em; }
.t22 .person .role { font-size: 0.82rem; font-weight: 700; color: var(--blue); letter-spacing: 0.04em; }
.t22 .person .bio { font-size: 0.86rem; color: var(--gray); margin-top: 8px; word-break: keep-all; }
@media (max-width: 900px) { .t22 .person { grid-column: span 6; } }
@media (max-width: 480px) { .t22 .person { grid-column: 1 / -1; } }

/* ---------- 프로세스 ---------- */
.t22 .process { background: var(--ink); color: #fff; }
.t22 .process .kicker { color: var(--blue-t4); }
.t22 .process .kicker::before { background: var(--blue-t4); }
.t22 .process .sec-head { border-top: 1px solid rgba(255,255,255,0.35); }
.t22 .process .sec-title { color: #fff; }
.t22 .process .sec-desc { color: rgba(255,255,255,0.72); }
.t22 .proc-grid { row-gap: 36px; }
.t22 .proc-step { grid-column: span 4; border-top: 1px solid rgba(255,255,255,0.35); padding-top: 20px; position: relative; }
.t22 .proc-step .p-no { font-size: 0.82rem; font-weight: 800; letter-spacing: 0.1em; color: var(--blue-t3); font-variant-numeric: tabular-nums; }
.t22 .proc-step h3 { font-size: 1.28rem; font-weight: 800; letter-spacing: -0.02em; margin: 12px 0 10px; }
.t22 .proc-step p { font-size: 0.9rem; color: rgba(255,255,255,0.72); word-break: keep-all; }
.t22 .proc-step .p-dur {
  display: inline-block; margin-top: 16px; font-size: 0.74rem; font-weight: 700;
  letter-spacing: 0.08em; border: 1px solid rgba(255,255,255,0.4);
  padding: 4px 10px; color: rgba(255,255,255,0.85);
}
@media (max-width: 900px) { .t22 .proc-step { grid-column: span 6; } }
@media (max-width: 560px) { .t22 .proc-step { grid-column: 1 / -1; } }

/* ---------- 고객 후기 ---------- */
.t22 .quotes-grid { row-gap: 28px; }
.t22 .quote-card {
  grid-column: span 6;
  border: 1px solid var(--line-strong);
  padding: clamp(24px, 3.4vw, 40px);
  display: flex; flex-direction: column; gap: 20px;
  transition: transform 0.3s var(--ease), box-shadow 0.3s ease;
}
.t22 .quote-card:hover { transform: translateY(-4px); box-shadow: 10px 10px 0 var(--blue-faint), 0 16px 34px rgba(11,14,26,0.07); }
.t22 .quote-mark { font-size: 3rem; font-weight: 800; color: var(--blue); line-height: 0.6; }
.t22 .quote-card blockquote { font-size: clamp(1rem, 1.5vw, 1.12rem); font-weight: 600; line-height: 1.66; word-break: keep-all; color: var(--ink-soft); }
.t22 .quote-who { margin-top: auto; border-top: 1px solid var(--line); padding-top: 16px; }
.t22 .quote-who b { display: block; font-size: 0.95rem; font-weight: 800; }
.t22 .quote-who span { font-size: 0.8rem; color: var(--gray); }
@media (max-width: 800px) { .t22 .quote-card { grid-column: 1 / -1; } }

/* ---------- CTA + 문의 폼 ---------- */
.t22 .contact { background: var(--blue); color: #fff; position: relative; overflow: hidden; }
.t22 .contact::before {
  content: ""; position: absolute; right: -140px; top: -140px;
  width: 460px; height: 460px; border: 1px solid rgba(255,255,255,0.22);
  border-radius: 50%; pointer-events: none;
}
.t22 .contact::after {
  content: ""; position: absolute; right: -40px; top: -40px;
  width: 260px; height: 260px; border: 1px solid rgba(255,255,255,0.22);
  border-radius: 50%; pointer-events: none;
}
.t22 .contact-grid { row-gap: 44px; position: relative; }
.t22 .contact-copy { grid-column: 1 / span 5; }
.t22 .contact-copy .kicker { color: #fff; }
.t22 .contact-copy .kicker::before { background: #fff; }
.t22 .contact-copy h2 {
  font-size: clamp(2rem, 4.6vw, 3.4rem); font-weight: 800; letter-spacing: -0.04em;
  line-height: 1.12; margin-top: 22px; word-break: keep-all;
}
.t22 .contact-copy > p { margin-top: 20px; color: rgba(255,255,255,0.82); max-width: 40ch; word-break: keep-all; }
.t22 .contact-points { margin-top: 30px; display: flex; flex-direction: column; }
.t22 .contact-points li {
  display: flex; gap: 14px; align-items: baseline;
  padding: 13px 0; border-top: 1px solid rgba(255,255,255,0.28);
  font-size: 0.92rem; font-weight: 600;
}
.t22 .contact-points li i { font-style: normal; font-size: 0.75rem; font-weight: 800; color: var(--blue-t4); font-variant-numeric: tabular-nums; }

.t22 .contact-form {
  grid-column: 7 / span 6;
  background: #fff; color: var(--ink);
  padding: clamp(26px, 3.6vw, 44px);
  border: 1px solid var(--blue-deep);
  box-shadow: 12px 12px 0 rgba(0, 20, 80, 0.35);
}
.t22 .contact-form h3 { font-size: 1.2rem; font-weight: 800; letter-spacing: -0.02em; }
.t22 .contact-form .form-sub { font-size: 0.85rem; color: var(--gray); margin-top: 6px; }
.t22 .form-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; margin-top: 24px; }
.t22 .field { display: flex; flex-direction: column; gap: 7px; }
.t22 .field.full { grid-column: 1 / -1; }
.t22 .field label { font-size: 0.8rem; font-weight: 700; letter-spacing: 0.02em; }
.t22 .field label em, .t22 .req { font-style: normal; color: var(--blue); }
.t22 .field input, .t22 .field select, .t22 .field textarea {
  border: 1px solid var(--line); border-radius: 0;
  padding: 13px 14px; background: #fff;
  transition: border-color 0.2s ease, box-shadow 0.2s ease;
  width: 100%; appearance: none;
}
.t22 .field select {
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8'%3E%3Cpath d='M1 1l5 5 5-5' fill='none' stroke='%230b0e1a' stroke-width='1.6'/%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-position: right 14px center;
}
.t22 .field textarea { resize: vertical; min-height: 110px; }
.t22 .field input:focus, .t22 .field select:focus, .t22 .field textarea:focus {
  outline: none; border-color: var(--blue);
  box-shadow: 0 0 0 3px rgba(0, 56, 204, 0.15);
}
.t22 .form-foot { margin-top: 22px; display: flex; flex-direction: column; gap: 14px; }
.t22 .form-agree { display: flex; gap: 10px; align-items: flex-start; font-size: 0.8rem; color: var(--gray); }
.t22 .form-agree input { width: 16px; height: 16px; margin-top: 2px; accent-color: var(--blue); flex: none; }
.t22 .form-msg {
  border: 1px solid var(--blue); background: var(--blue-faint); color: var(--blue-deep);
  font-size: 0.88rem; font-weight: 600; padding: 13px 16px;
}
.t22 .form-msg.error { border-color: #c22525; background: #fdf0f0; color: #8f1d1d; }
@media (max-width: 900px) {
  .t22 .contact-copy, .t22 .contact-form { grid-column: 1 / -1; }
  .t22 .form-grid { grid-template-columns: 1fr; }
  .t22 .contact-form { box-shadow: 8px 8px 0 rgba(0, 20, 80, 0.35); }
}

/* ---------- FAQ 아코디언 ---------- */
.t22 .faq-wrap { max-width: 860px; }
.t22 .faq-item { border-bottom: 1px solid var(--line); }
.t22 .faq-item:first-of-type { border-top: 1px solid var(--line-strong); }
.t22 .faq-q {
  width: 100%; display: flex; align-items: center; gap: 18px;
  text-align: left; padding: 22px 4px;
  font-size: clamp(0.98rem, 1.6vw, 1.12rem); font-weight: 700; letter-spacing: -0.015em;
  transition: color 0.2s ease; word-break: keep-all;
}
.t22 .faq-q:hover { color: var(--blue); }
.t22 .faq-q .q-no { font-size: 0.78rem; font-weight: 800; color: var(--blue); font-variant-numeric: tabular-nums; flex: none; }
.t22 .faq-q .q-icon {
  margin-left: auto; flex: none; width: 34px; height: 34px;
  border: 1px solid var(--line-strong); display: grid; place-items: center;
  position: relative; transition: background 0.25s ease, border-color 0.25s ease;
}
.t22 .faq-q .q-icon::before, .t22 .faq-q .q-icon::after {
  content: ""; position: absolute; background: currentColor;
  transition: transform 0.3s var(--ease);
}
.t22 .faq-q .q-icon::before { width: 14px; height: 2px; }
.t22 .faq-q .q-icon::after { width: 2px; height: 14px; }
.t22 .faq-item.open .faq-q { color: var(--blue); }
.t22 .faq-item.open .q-icon { background: var(--blue); border-color: var(--blue); color: #fff; }
.t22 .faq-item.open .q-icon::after { transform: rotate(90deg); }
.t22 .faq-a { overflow: hidden; transition: max-height 0.45s var(--ease); }
.t22 .faq-a-inner {
  padding: 2px 4px 26px 54px; color: var(--ink-soft);
  font-size: 0.95rem; max-width: 66ch; word-break: keep-all;
}
@media (max-width: 560px) { .t22 .faq-a-inner { padding-left: 4px; } }

/* ---------- 푸터 ---------- */
.t22 .site-footer { background: var(--ink); color: #fff; padding: clamp(56px, 8vw, 90px) 0 36px; }
.t22 .foot-top { row-gap: 40px; padding-bottom: clamp(40px, 6vw, 64px); border-bottom: 1px solid rgba(255,255,255,0.2); }
.t22 .foot-brand { grid-column: 1 / span 4; }
.t22 .foot-brand .brand { color: #fff; }
.t22 .foot-brand .brand small { color: rgba(255,255,255,0.55); }
.t22 .foot-brand .brand-mark { width: 38px; height: 38px; font-size: 0.95rem; }
.t22 .foot-brand p { margin-top: 18px; font-size: 0.88rem; color: rgba(255,255,255,0.62); word-break: keep-all; max-width: 34ch; }
.t22 .foot-col { grid-column: span 2; }
.t22 .foot-col.wide { grid-column: span 3; }
.t22 .foot-col h4 {
  font-size: 0.75rem; font-weight: 700; letter-spacing: 0.14em;
  text-transform: uppercase; color: var(--blue-t3); margin-bottom: 18px;
}
.t22 .foot-col li { margin-bottom: 11px; }
.t22 .foot-col a, .t22 .foot-col span { font-size: 0.9rem; color: rgba(255,255,255,0.78); transition: color 0.2s ease; }
.t22 .foot-col a:hover { color: #fff; }
.t22 .foot-bottom {
  display: flex; flex-wrap: wrap; gap: 10px 30px; justify-content: space-between;
  padding-top: 26px; font-size: 0.78rem; color: rgba(255,255,255,0.5);
}
.t22 .foot-bottom a { color: rgba(255,255,255,0.5); }
.t22 .foot-bottom a:hover { color: #fff; }
@media (max-width: 900px) {
  .t22 .foot-brand { grid-column: 1 / -1; }
  .t22 .foot-col, .t22 .foot-col.wide { grid-column: span 4; }
}
@media (max-width: 560px) { .t22 .foot-col, .t22 .foot-col.wide { grid-column: span 6; } }

/* 맨 위로 */
.t22 .to-top {
  position: fixed; right: 22px; bottom: 22px; z-index: 90;
  width: 48px; height: 48px; background: var(--blue); color: #fff;
  display: grid; place-items: center;
  opacity: 0; pointer-events: none; transform: translateY(10px);
  transition: opacity 0.3s ease, transform 0.3s var(--ease), background 0.2s ease;
  box-shadow: 0 10px 26px rgba(0, 56, 204, 0.35);
}
.t22 .to-top.show { opacity: 1; pointer-events: auto; transform: none; }
.t22 .to-top:hover { background: var(--blue-bright); }
.t22 .to-top svg { width: 18px; height: 18px; stroke: #fff; }
`

/* ============================================================
   콘텐츠 데이터
   ============================================================ */
const NAV_ITEMS = [
  { href: 't22-services', label: '서비스', no: '01' },
  { href: 't22-results', label: '성과', no: '02' },
  { href: 't22-insights', label: '인사이트', no: '03' },
  { href: 't22-people', label: '구성원', no: '04' },
  { href: 't22-process', label: '프로세스', no: '05' },
  { href: 't22-faq', label: 'FAQ', no: '06' },
]

const HERO_FACTS = [
  { num: '1,240', sup: '+', label: '누적 프로젝트 수행' },
  { num: '94', sup: '%', label: '고객사 재계약률' },
  { num: '18', sup: '개', label: '산업 도메인 전문성' },
  { num: '140', sup: '명', label: '컨설턴트 · 데이터 전문가' },
]

const CLIENTS = ['HANIL GROUP', '대성중공업', 'KB네트웍스', '세운유통', 'NOVA BIO', '미래에셋라이프', 'TAEHA E&C']

const SERVICES = [
  {
    no: '01', name: '전략 컨설팅', en: 'Strategy',
    desc: '성장 전략, 신사업 진출, M&A 실사, 포트폴리오 재편. 시장 데이터와 자체 산업 데이터베이스를 기반으로 3~5년의 성장 시나리오를 수립하고, 이사회가 즉시 의사결정할 수 있는 수준의 근거를 제시합니다.',
    tags: ['성장 전략', '신사업 타당성', 'M&A 자문', '시장 진입 전략'],
  },
  {
    no: '02', name: '운영 혁신', en: 'Operations',
    desc: '공급망 최적화, 원가 구조 개선, 생산성 혁신. 현장 데이터를 4주 안에 수치화하고, 평균 12~18%의 운영비 절감을 프로젝트 종료 후 12개월 내 실측 검증하는 것을 원칙으로 합니다.',
    tags: ['SCM 최적화', '원가 혁신', '구매 전략', '생산성 진단'],
  },
  {
    no: '03', name: '디지털 전환', en: 'Digital & AI',
    desc: 'AI 도입 전략, 데이터 거버넌스, 레거시 시스템 현대화. 기술 자체가 아니라 손익에 연결되는 유스케이스부터 시작합니다. 사내 데이터사이언스팀 42명이 PoC부터 전사 확산까지 직접 구축합니다.',
    tags: ['AI 전략', '데이터 거버넌스', '프로세스 자동화', 'DT 로드맵'],
  },
  {
    no: '04', name: '조직 · 인사', en: 'Organization',
    desc: '조직 재설계, 보상 체계, 경영진 승계 계획, 변화관리. 전략이 실패하는 가장 큰 이유는 조직입니다. 진단 서베이와 리더십 인터뷰를 결합해 실행이 뿌리내리는 조직 구조를 설계합니다.',
    tags: ['조직 설계', '보상 · 평가', '승계 계획', '변화관리'],
  },
]

const STATS = [
  { count: 1240, suffix: '+', unit: '', label: '누적 프로젝트', note: '2011–2026, 전 산업군 합산', d: '0s' },
  { count: 94, suffix: '%', unit: '', label: '재계약 · 재의뢰율', note: '최근 3개년 평균', d: '.08s' },
  { count: 4.2, suffix: '', decimals: 1, unit: '조원', label: '고객사 재무 개선 효과', note: '프로젝트 종료 12개월 내 실측 합계', d: '.16s' },
  { count: 32, suffix: '', unit: '명', label: '파트너', note: '평균 경력 19년, 산업별 전담 체계', d: '.24s' },
]

/* 막대 차트: 값 × 0.55px, 기준선 y=260 */
const BARS = [
  { x: 90, y: 159.9, h: 100.1, val: '182', year: '2021', d: '0s' },
  { x: 186, y: 141.2, h: 118.8, val: '216', year: '2022', d: '.1s' },
  { x: 282, y: 124.7, h: 135.3, val: '246', year: '2023', d: '.2s' },
  { x: 378, y: 102.1, h: 157.9, val: '287', year: '2024', d: '.3s' },
  { x: 474, y: 83.5, h: 176.5, val: '321', year: '2025', d: '.4s' },
]

/* 도넛: r=80, 둘레 502.65, 2px 백색 간격 */
const DONUT = [
  { color: '#0038cc', dash: '168.9 333.75', rotate: 0, target: 331.7, d: '0s', label: '제조 · 중공업', pct: '34%' },
  { color: '#3f6ce0', dash: '128.7 373.95', rotate: 122.4, target: 159.8, d: '.15s', label: '금융 · 보험', pct: '26%' },
  { color: '#7d9cec', dash: '108.6 394.05', rotate: 216, target: 139.7, d: '.3s', label: '유통 · 소비재', pct: '22%' },
  { color: '#b8c9f5', dash: '88.5 414.15', rotate: 295.2, target: 119.5, d: '.45s', label: '테크 · 기타', pct: '18%' },
]

const LINE_X_LABELS = ['착수', '1분기', '2분기', '3분기', '4분기', '5분기', '6분기', '7분기', '8분기']
const LINE_DOTS = [
  { cx: 80, cy: 260, r: 4.5 },
  { cx: 310, cy: 231.7, r: 4.5 },
  { cx: 540, cy: 168.9, r: 4.5 },
  { cx: 770, cy: 115.4, r: 4.5 },
  { cx: 1000, cy: 77.7, r: 5.5 },
]

const INSIGHTS = [
  {
    date: '2026.06.24', tag: '디지털 전환', fill: true, d: '0s',
    title: '제조업 AI 에이전트 도입 실태 조사: 도입률 41%, 그러나 ROI 실현은 12%',
    desc: '국내 매출 상위 200개 제조사 설문 · AI 투자가 손익으로 이어지지 못하는 세 가지 구조적 원인과 해법.',
  },
  {
    date: '2026.05.12', tag: '운영 혁신', fill: false, d: '.06s',
    title: '2026 하반기 공급망 리스크 아웃룩: 조달 다변화의 실제 비용',
    desc: '탈중국 조달 전환 기업 68개사 원가 데이터 분석 · 다변화 프리미엄을 상쇄하는 4가지 운영 레버.',
  },
  {
    date: '2026.04.03', tag: '조직 · 거버넌스', fill: false, d: '.12s',
    title: '중견기업 승계 리포트: 지분 승계보다 어려운 ‘의사결정 구조’ 승계',
    desc: '오너 2·3세 경영 전환기 기업 34개사 심층 인터뷰 · 승계 이후 3년을 좌우하는 거버넌스 설계 원칙.',
  },
  {
    date: '2026.02.17', tag: '전략', fill: false, d: '.18s',
    title: 'K-소비재의 다음 10년: 동남아 프리미엄 시장 진입 전략',
    desc: '베트남 · 인도네시아 · 태국 소비 데이터 분석 · 가격대별 포지셔닝 매트릭스와 진입 순서 제안.',
  },
]

const PEOPLE = [
  { no: 'P.01', initial: 'KJ', name: '김정환', role: '대표 파트너 · 전략 부문', bio: '글로벌 전략펌 시니어 파트너 출신, 22년 경력. 제조 · 에너지 대기업 성장 전략 및 M&A 자문 140여 건 리드.', d: '0s' },
  { no: 'P.02', initial: 'SY', name: '서유진', role: '파트너 · 운영 혁신 부문', bio: '글로벌 완성차 구매총괄 임원 출신. 공급망 재설계와 원가 혁신으로 누적 9,800억 원의 검증된 절감 성과 창출.', d: '.08s' },
  { no: 'P.03', initial: 'LD', name: '이도현', role: '파트너 · 디지털 & AI 부문', bio: '빅테크 ML 엔지니어링 디렉터 출신. 금융 · 유통사 AI 전환 프로젝트 60여 건 총괄, KAIST 전산학 박사.', d: '.16s' },
  { no: 'P.04', initial: 'HM', name: '한미래', role: '파트너 · 조직 · 인사 부문', bio: '대기업 그룹 CHRO 출신, 18년 경력. 지주사 전환 · 승계 국면의 조직 설계와 보상 체계 개편 전문.', d: '.24s' },
]

const PROCESS_STEPS = [
  { no: 'STEP 01', title: '무료 사전 진단', desc: '담당 파트너가 직접 참여하는 2시간 워크숍. 문제 정의와 예상 개선 범위를 정량 가설로 제시합니다.', dur: '1주', d: '0s' },
  { no: 'STEP 02', title: '정밀 진단 · 데이터 분석', desc: '재무 · 운영 · 조직 데이터를 통합 분석하고 현장 인터뷰로 검증합니다. 개선 기회를 금액으로 환산합니다.', dur: '3–4주', d: '.08s' },
  { no: 'STEP 03', title: '전략 · 실행안 설계', desc: '이니셔티브별 KPI, 책임자, 일정이 명시된 실행 로드맵을 설계하고 경영진과 합의합니다.', dur: '4–6주', d: '.16s' },
  { no: 'STEP 04', title: '실행 지원 · 정착', desc: '고객사 실무진과 통합 팀을 구성해 실행을 직접 지원합니다. 주간 단위로 성과를 트래킹합니다.', dur: '3–9개월', d: '.24s' },
  { no: 'STEP 05', title: '성과 검증 · 이관', desc: '종료 후 12개월간 분기별 성과를 실측 검증하고, 내재화를 위한 역량 이전 프로그램을 제공합니다.', dur: '12개월', d: '.32s' },
  { no: 'PRINCIPLE', title: '성과 연동 보수', desc: '운영 혁신 프로젝트는 절감액이 목표에 미달하면 보수 일부를 반환하는 성과 연동형 계약을 선택할 수 있습니다.', dur: '전 프로젝트 적용 가능', d: '.4s' },
]

const QUOTES = [
  {
    text: '보고서가 아니라 숫자가 남았습니다. 프로젝트 종료 14개월 후 원가율이 실제로 3.1%p 내려갔고, 그 과정이 우리 팀의 역량으로 남았다는 점이 가장 큰 자산입니다.',
    who: '국내 중공업 그룹 · CFO', proj: '원가 구조 혁신 프로젝트, 2024', d: '0s',
  },
  {
    text: '여러 펌과 일해 봤지만 파트너가 매주 현장에 오는 곳은 처음이었습니다. AI 도입 우선순위를 손익 기준으로 다시 세워준 것이 전환점이 됐습니다.',
    who: '금융지주 계열 보험사 · CDO', proj: 'AI 전환 로드맵 · 실행 프로젝트, 2025', d: '.1s',
  },
]

const CONTACT_POINTS = [
  '산업 담당 파트너가 직접 회신',
  '모든 자료는 NDA 체결 후 열람',
  '사전 진단 결과 리포트 무료 제공',
  '성과 연동형 계약 선택 가능',
]

const FAQS = [
  {
    q: '프로젝트 비용은 어느 정도인가요?',
    a: '과제 범위와 기간에 따라 다르지만, 정밀 진단 단계는 통상 4천만~8천만 원, 설계·실행 지원을 포함한 풀 프로젝트는 2억~8억 원 규모입니다. 사전 진단(무료) 후 범위별 견적을 서면으로 제시하며, 운영 혁신 과제는 절감 성과에 연동해 보수를 정산하는 계약도 선택할 수 있습니다.',
  },
  {
    q: '중견·중소기업도 의뢰할 수 있나요?',
    a: '가능합니다. 최근 3개년 프로젝트의 38%가 매출 500억~5,000억 원 규모의 중견기업 과제였습니다. 중견기업 전담 팀이 과제 범위를 핵심 이슈로 압축해 대기업 대비 40~50% 수준의 예산으로 설계합니다.',
  },
  {
    q: '프로젝트 기간은 보통 얼마나 걸리나요?',
    a: '진단·설계 단계는 8~10주가 표준이며, 실행 지원을 포함하면 6~12개월입니다. 모든 프로젝트는 착수 시점에 주 단위 마일스톤을 확정하고, 격주로 경영진 스티어링 커미티에 진척과 리스크를 보고합니다.',
  },
  {
    q: '사내 정보 보안은 어떻게 관리되나요?',
    a: '착수 전 NDA 체결은 기본이며, 모든 데이터는 고객사별로 분리된 보안 환경에서만 처리합니다. 프로젝트 종료 시 데이터 파기 확인서를 발행하고, 동일 산업 경쟁사 프로젝트는 최소 24개월의 이해상충 쿨링오프 기간을 적용합니다.',
  },
  {
    q: '보고서만 받고 끝나는 것은 아닌가요?',
    a: "아닙니다. 프락시스의 산출물은 보고서가 아니라 '검증된 성과'입니다. 실행 지원 단계에서 고객사 실무진과 통합 팀으로 일하고, 종료 후 12개월간 분기별로 성과를 실측합니다. 재계약률 94%가 이 방식에 대한 고객의 평가라고 생각합니다.",
  },
]

/* ============================================================
   유틸
   ============================================================ */
function formatNumber(value, decimals) {
  const fixed = value.toFixed(decimals)
  if (decimals > 0) {
    const parts = fixed.split('.')
    return Number(parts[0]).toLocaleString('ko-KR') + '.' + parts[1]
  }
  return Math.round(value).toLocaleString('ko-KR')
}

const ArrowUpRight = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" strokeWidth="2" aria-hidden="true">
    <path d="M7 17L17 7M9 7h8v8" />
  </svg>
)

/* ============================================================
   컴포넌트
   ============================================================ */
export default function T22Consulting() {
  const rootRef = useRef(null)
  const faqPanelRefs = useRef([])
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [showTop, setShowTop] = useState(false)
  const [openFaq, setOpenFaq] = useState(-1)
  const [formResult, setFormResult] = useState(null) // { type: 'ok' | 'error', msg }

  /* ---------- 스크롤 상태 (헤더 그림자 · 맨 위로 버튼) ---------- */
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY || document.documentElement.scrollTop
      setScrolled(y > 8)
      setShowTop(y > 700)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  /* ---------- ESC로 모바일 메뉴 닫기 ---------- */
  useEffect(() => {
    if (!menuOpen) return
    const onKey = (e) => { if (e.key === 'Escape') setMenuOpen(false) }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [menuOpen])

  /* ---------- IntersectionObserver: 등장 · 카운트업 · 차트 드로우 ---------- */
  useEffect(() => {
    const root = rootRef.current
    if (!root) return
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const observers = []
    const rafs = []

    /* 등장 애니메이션 */
    const revealEls = root.querySelectorAll('.reveal')
    if ('IntersectionObserver' in window && !reduceMotion) {
      const revealIO = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in')
            revealIO.unobserve(entry.target)
          }
        })
      }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' })
      revealEls.forEach((el) => revealIO.observe(el))
      observers.push(revealIO)
    } else {
      revealEls.forEach((el) => el.classList.add('in'))
    }

    /* 숫자 카운트업 */
    const animateCount = (el) => {
      const target = parseFloat(el.getAttribute('data-count')) || 0
      const decimals = parseInt(el.getAttribute('data-decimals') || '0', 10)
      const suffix = el.getAttribute('data-suffix') || ''
      const duration = 1800
      if (reduceMotion) {
        el.textContent = formatNumber(target, decimals) + suffix
        return
      }
      let start = null
      const step = (ts) => {
        if (start === null) start = ts
        const p = Math.min((ts - start) / duration, 1)
        const eased = 1 - Math.pow(1 - p, 4) /* easeOutQuart */
        el.textContent = formatNumber(target * eased, decimals) + suffix
        if (p < 1) rafs.push(requestAnimationFrame(step))
      }
      rafs.push(requestAnimationFrame(step))
    }
    const counters = root.querySelectorAll('.count')
    if ('IntersectionObserver' in window) {
      const countIO = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCount(entry.target)
            countIO.unobserve(entry.target)
          }
        })
      }, { threshold: 0.5 })
      counters.forEach((el) => countIO.observe(el))
      observers.push(countIO)
    } else {
      counters.forEach(animateCount)
    }

    /* 차트 드로우 트리거 */
    const chartCards = root.querySelectorAll('.chart-anim')
    if ('IntersectionObserver' in window) {
      const chartIO = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('chart-live')
            chartIO.unobserve(entry.target)
          }
        })
      }, { threshold: 0.35 })
      chartCards.forEach((el) => chartIO.observe(el))
      observers.push(chartIO)
    } else {
      chartCards.forEach((el) => el.classList.add('chart-live'))
    }

    return () => {
      observers.forEach((io) => io.disconnect())
      rafs.forEach((id) => cancelAnimationFrame(id))
    }
  }, [])

  /* ---------- 부드러운 앵커 스크롤 (고정 헤더 오프셋 보정) ---------- */
  const goTo = (e, id) => {
    e.preventDefault()
    setMenuOpen(false)
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (id === 'top') {
      window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' })
      return
    }
    const target = rootRef.current && rootRef.current.querySelector('#' + id)
    if (!target) return
    const top = target.getBoundingClientRect().top + window.scrollY - 68 - 8
    window.scrollTo({ top: Math.max(top, 0), behavior: reduceMotion ? 'auto' : 'smooth' })
  }

  /* ---------- FAQ 토글 ---------- */
  const toggleFaq = (i) => setOpenFaq((prev) => (prev === i ? -1 : i))

  /* ---------- 문의 폼 ---------- */
  const onSubmit = (e) => {
    e.preventDefault()
    const f = e.target.elements
    const name = f.name.value.trim()
    const company = f.company.value.trim()
    const email = f.email.value.trim()
    const topic = f.topic.value
    const agree = f.agree.checked

    const fail = (msg, el) => {
      setFormResult({ type: 'error', msg })
      if (el) el.focus()
    }
    if (!name) return fail('성함을 입력해 주세요.', f.name)
    if (!company) return fail('회사명을 입력해 주세요.', f.company)
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) return fail('올바른 업무용 이메일 주소를 입력해 주세요.', f.email)
    if (!topic) return fail('관심 분야를 선택해 주세요.', f.topic)
    if (!agree) return fail('개인정보 수집 및 이용에 동의해 주세요.', f.agree)

    setFormResult({
      type: 'ok',
      msg: `신청이 접수되었습니다. ${name} 님, 영업일 기준 24시간 내에 담당 파트너가 ${email} 로 연락드리겠습니다.`,
    })
    e.target.reset()
  }

  return (
    <div className="t22" ref={rootRef} id="t22-top">
      <style>{css}</style>

      {/* ==================== 내비게이션 ==================== */}
      <header className={`site-header${scrolled ? ' scrolled' : ''}`}>
        <div className="wrap nav-bar">
          <a className="brand" href="#t22-top" onClick={(e) => goTo(e, 'top')} aria-label="프락시스 파트너스 홈으로">
            <span className="brand-mark" aria-hidden="true">PX</span>
            <span>프락시스 파트너스<small>PRAXIS PARTNERS</small></span>
          </a>
          <nav className="nav-links" aria-label="주요 메뉴">
            {NAV_ITEMS.map((item) => (
              <a key={item.href} href={`#${item.href}`} onClick={(e) => goTo(e, item.href)}>{item.label}</a>
            ))}
          </nav>
          <a href="#t22-contact" className="btn btn-solid nav-cta" onClick={(e) => goTo(e, 't22-contact')}>
            상담 문의 <span className="arr" aria-hidden="true">&rarr;</span>
          </a>
          <button
            className={`hamburger${menuOpen ? ' open' : ''}`}
            aria-label={menuOpen ? '메뉴 닫기' : '메뉴 열기'}
            aria-expanded={menuOpen}
            aria-controls="t22-mobile-menu"
            onClick={() => setMenuOpen((v) => !v)}
          >
            <span /><span /><span />
          </button>
        </div>
      </header>

      <nav className={`mobile-menu${menuOpen ? ' open' : ''}`} id="t22-mobile-menu" aria-label="모바일 메뉴">
        {NAV_ITEMS.map((item) => (
          <a key={item.href} href={`#${item.href}`} onClick={(e) => goTo(e, item.href)}>
            {item.label} <span className="no">{item.no}</span>
          </a>
        ))}
        <a href="#t22-contact" className="btn btn-solid" onClick={(e) => goTo(e, 't22-contact')}>상담 문의하기</a>
      </nav>

      <main>
        {/* ==================== 히어로 ==================== */}
        <section className="hero" aria-label="소개">
          <div className="hero-grid-bg" aria-hidden="true"><i /><i /><i /></div>
          <div className="wrap hero-inner">
            <div className="hero-meta reveal">
              <span><strong>PRAXIS</strong> PARTNERS&reg;</span>
              <span>SEOUL &middot; PANGYO &middot; BUSAN</span>
              <span>EST. 2011</span>
              <span>MANAGEMENT CONSULTING</span>
            </div>
            <h1 className="hero-title reveal" style={{ '--d': '.08s' }}>
              <span className="bar" aria-hidden="true" />불확실성을<br />
              실행 가능한 <em>구조</em>로<br />
              바꾸는 컨설팅.
            </h1>
            <div className="grid12 hero-sub-row">
              <p className="hero-lede reveal" style={{ '--d': '.16s' }}>
                프락시스 파트너스는 전략 수립에서 멈추지 않습니다.{' '}
                <strong>진단 &rarr; 설계 &rarr; 실행 &rarr; 정착</strong>까지 책임지는
                국내 대표 독립 컨설팅펌으로, 지난 15년간 1,240건 이상의 프로젝트에서
                측정 가능한 성과를 만들어 왔습니다.
              </p>
              <div className="hero-actions reveal" style={{ '--d': '.24s' }}>
                <a href="#t22-contact" className="btn btn-solid" onClick={(e) => goTo(e, 't22-contact')}>
                  프로젝트 문의 <span className="arr" aria-hidden="true">&rarr;</span>
                </a>
                <a href="#t22-services" className="btn btn-ghost" onClick={(e) => goTo(e, 't22-services')}>서비스 살펴보기</a>
              </div>
            </div>
            <div className="hero-strip reveal" style={{ '--d': '.3s' }}>
              <div className="grid12">
                {HERO_FACTS.map((f) => (
                  <div className="hero-fact" key={f.label}>
                    <b>{f.num}<sup>{f.sup}</sup></b>
                    <span>{f.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 고객사 스트립 */}
        <div className="clients">
          <div className="wrap clients-row reveal">
            <span className="clients-label">Trusted by &mdash; 함께한 고객사</span>
            <div className="clients-list" aria-label="주요 고객사">
              {CLIENTS.map((c) => <span key={c}>{c}</span>)}
            </div>
          </div>
        </div>

        {/* ==================== 서비스 ==================== */}
        <section id="t22-services" aria-labelledby="t22-services-title">
          <div className="wrap">
            <div className="grid12 svc-head sec-head rule-top">
              <div className="kicker-col reveal">
                <p className="kicker">Services &mdash; 01</p>
              </div>
              <h2 className="sec-title reveal" id="t22-services-title" style={{ '--d': '.08s' }}>
                네 개의 서비스 라인,<br />하나의 기준 &mdash; 실행.
              </h2>
              <p className="sec-desc reveal" style={{ '--d': '.16s' }}>
                보고서로 끝나는 컨설팅은 하지 않습니다. 모든 서비스 라인은
                실행 로드맵과 정량 KPI를 기본 산출물로 포함합니다.
              </p>
            </div>

            {SERVICES.map((svc) => (
              <article className="grid12 svc-row reveal" key={svc.no}>
                <div className="svc-no" aria-hidden="true">{svc.no}</div>
                <h3 className="svc-name">{svc.name}<small>{svc.en}</small></h3>
                <div className="svc-body">
                  <p>{svc.desc}</p>
                  <ul className="svc-tags">
                    {svc.tags.map((t) => <li key={t}>{t}</li>)}
                  </ul>
                </div>
                <a className="svc-link" href="#t22-contact" onClick={(e) => goTo(e, 't22-contact')} aria-label={`${svc.name} 문의`}>
                  <ArrowUpRight />
                </a>
              </article>
            ))}
          </div>
        </section>

        {/* ==================== 실적 수치 (카운트업) ==================== */}
        <section className="stats" id="t22-results" aria-labelledby="t22-results-title">
          <div className="wrap">
            <div className="sec-head">
              <p className="kicker reveal">Results &mdash; 02</p>
              <h2 className="sec-title reveal" id="t22-results-title" style={{ '--d': '.08s', marginTop: 18 }}>
                말이 아니라 숫자로<br />증명합니다.
              </h2>
            </div>
            <div className="grid12 stat-grid">
              {STATS.map((s) => (
                <div className="stat-cell reveal" style={{ '--d': s.d }} key={s.label}>
                  <b>
                    <span
                      className="count"
                      data-count={s.count}
                      data-suffix={s.suffix}
                      data-decimals={s.decimals || 0}
                    >
                      0
                    </span>
                    {s.unit && <span className="unit">{s.unit}</span>}
                  </b>
                  <span className="stat-label">{s.label}</span>
                  <span className="stat-note">{s.note}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ==================== 데이터 차트 ==================== */}
        <section className="charts" aria-labelledby="t22-charts-title">
          <div className="wrap">
            <div className="sec-head rule-top">
              <p className="kicker reveal">Data &mdash; 03</p>
              <h2 className="sec-title reveal" id="t22-charts-title" style={{ '--d': '.08s', marginTop: 18 }}>성과 데이터</h2>
              <p className="sec-desc reveal" style={{ '--d': '.16s', marginTop: 14 }}>
                프락시스 파트너스는 모든 프로젝트의 성과를 종료 후 12개월간 추적 측정합니다.
                아래는 최근 5개년의 핵심 지표입니다.
              </p>
            </div>

            <div className="grid12 chart-grid">
              {/* 막대 차트: 연도별 프로젝트 */}
              <div className="chart-card span7 reveal chart-anim">
                <h3>연도별 프로젝트 수행 건수</h3>
                <p className="chart-sub">단위: 건 &middot; 2021&ndash;2025 회계연도 기준</p>
                <figure>
                  <svg viewBox="0 0 560 300" role="img" aria-label="연도별 프로젝트 수행 건수 막대 차트. 2021년 182건에서 2025년 321건으로 증가.">
                    {[40, 95, 150, 205].map((y) => (
                      <line key={y} className="grid-line" x1="52" y1={y} x2="540" y2={y} />
                    ))}
                    <line className="base-line" x1="52" y1="260" x2="540" y2="260" />
                    {[['0', 264], ['100', 209], ['200', 154], ['300', 99], ['400', 44]].map(([t, y]) => (
                      <text key={t} className="axis-text" x="44" y={y} textAnchor="end">{t}</text>
                    ))}
                    {BARS.map((b) => (
                      <rect key={b.year} className="bar-rect" style={{ '--d': b.d }} x={b.x} y={b.y} width="44" height={b.h} rx="3" />
                    ))}
                    {BARS.map((b, i) => (
                      <text
                        key={b.year}
                        className="val-label bar-val"
                        x={b.x + 22}
                        y={b.y - 10}
                        textAnchor="middle"
                        fill={i === BARS.length - 1 ? '#0038cc' : undefined}
                      >
                        {b.val}
                      </text>
                    ))}
                    {BARS.map((b) => (
                      <text key={b.year} className="axis-text" x={b.x + 22} y="282" textAnchor="middle">{b.year}</text>
                    ))}
                  </svg>
                  <figcaption>출처: 프락시스 파트너스 내부 집계 &middot; 자문 계약 기준, 유지보수 계약 제외</figcaption>
                </figure>
              </div>

              {/* 도넛 차트: 산업별 비중 */}
              <div className="chart-card span5 reveal chart-anim" style={{ '--d': '.1s' }}>
                <h3>산업별 프로젝트 비중</h3>
                <p className="chart-sub">최근 3개년 누적 &middot; 단위: %</p>
                <div className="donut-wrap">
                  <svg className="donut-svg" viewBox="0 0 200 200" role="img" aria-label="산업별 프로젝트 비중 도넛 차트. 제조·중공업 34%, 금융 26%, 유통·소비재 22%, 테크·기타 18%.">
                    <g transform="rotate(-90 100 100)">
                      {DONUT.map((seg) => (
                        <circle
                          key={seg.label}
                          className="donut-seg"
                          style={{ '--d': seg.d, '--target': seg.target }}
                          cx="100" cy="100" r="80"
                          stroke={seg.color}
                          strokeDasharray={seg.dash}
                          strokeDashoffset="502.65"
                          transform={seg.rotate ? `rotate(${seg.rotate} 100 100)` : undefined}
                        />
                      ))}
                    </g>
                    <text className="donut-center" x="100" y="94" textAnchor="middle" fontSize="30" fill="#0b0e1a">18</text>
                    <text className="donut-center" x="100" y="116" textAnchor="middle" fontSize="12" fill="#5a607a" fontWeight="600">개 산업</text>
                  </svg>
                  <ul className="donut-legend">
                    {DONUT.map((seg) => (
                      <li key={seg.label}>
                        <span className="swatch" style={{ background: seg.color }} />
                        {seg.label} <span className="pct">{seg.pct}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <p className="chart-caption">2023&ndash;2025 수행 프로젝트 749건 기준</p>
              </div>

              {/* 라인 차트: 영업이익률 개선 */}
              <div className="chart-card span12 reveal chart-anim" style={{ '--d': '.15s' }}>
                <h3>고객사 평균 영업이익률 개선 추이</h3>
                <p className="chart-sub">프로젝트 착수 시점 대비 개선폭 &middot; 단위: %p &middot; 착수 후 경과 분기 기준</p>
                <figure>
                  <svg viewBox="0 0 1080 300" role="img" aria-label="고객사 평균 영업이익률 개선 추이 라인 차트. 착수 시점 0에서 8분기 후 평균 5.8%p 개선.">
                    <defs>
                      <linearGradient id="t22AreaFill" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#0038cc" stopOpacity="0.14" />
                        <stop offset="100%" stopColor="#0038cc" stopOpacity="0" />
                      </linearGradient>
                    </defs>
                    {[40, 95, 150, 205].map((y) => (
                      <line key={y} className="grid-line" x1="60" y1={y} x2="1050" y2={y} />
                    ))}
                    <line className="base-line" x1="60" y1="260" x2="1050" y2="260" />
                    {[['0', 264], ['1.75', 209], ['3.5', 154], ['5.25', 99], ['7.0', 44]].map(([t, y]) => (
                      <text key={t} className="axis-text" x="52" y={y} textAnchor="end">{t}</text>
                    ))}
                    {LINE_X_LABELS.map((label, i) => (
                      <text key={label} className="axis-text" x={80 + i * 115} y="282" textAnchor="middle">{label}</text>
                    ))}
                    {/* 데이터: 0, .3, .9, 1.8, 2.9, 3.8, 4.6, 5.3, 5.8 %p */}
                    <path
                      className="line-area"
                      d="M80 260 L195 250.6 L310 231.7 L425 203.4 L540 168.9 L655 140.6 L770 115.4 L885 93.4 L1000 77.7 L1000 260 Z"
                    />
                    <path
                      className="line-path"
                      pathLength="1"
                      d="M80 260 L195 250.6 L310 231.7 L425 203.4 L540 168.9 L655 140.6 L770 115.4 L885 93.4 L1000 77.7"
                    />
                    {LINE_DOTS.map((dot) => (
                      <circle key={dot.cx} className="line-dot" cx={dot.cx} cy={dot.cy} r={dot.r} />
                    ))}
                    <g className="line-end-label">
                      <rect x="948" y="38" width="104" height="26" fill="#0038cc" />
                      <text x="1000" y="56" textAnchor="middle" fontSize="13" fontWeight="800" fill="#fff" fontFamily="inherit">+5.8%p</text>
                    </g>
                  </svg>
                  <figcaption>표본: 2022&ndash;2024 착수 운영혁신 &middot; 전략 프로젝트 214건 &middot; 고객사 공시/제공 재무 데이터 기반</figcaption>
                </figure>
              </div>
            </div>
          </div>
        </section>

        {/* ==================== 인사이트 리포트 ==================== */}
        <section id="t22-insights" aria-labelledby="t22-insights-title">
          <div className="wrap">
            <div className="grid12 svc-head sec-head rule-top">
              <div className="kicker-col reveal"><p className="kicker">Insights &mdash; 04</p></div>
              <h2 className="sec-title reveal" id="t22-insights-title" style={{ '--d': '.08s' }}>인사이트 리포트</h2>
              <p className="sec-desc reveal" style={{ '--d': '.16s' }}>
                프락시스 리서치센터가 발간하는 산업 리포트.
                경영진 3,200여 명이 구독하고 있습니다.
              </p>
            </div>

            <div className="insight-list">
              {INSIGHTS.map((ins) => (
                <a
                  className="insight-item reveal"
                  style={{ '--d': ins.d }}
                  href="#t22-contact"
                  onClick={(e) => goTo(e, 't22-contact')}
                  key={ins.title}
                >
                  <span className="insight-date">{ins.date}</span>
                  <div className="insight-main">
                    <h3>{ins.title}</h3>
                    <p>{ins.desc}</p>
                  </div>
                  <div className="insight-meta">
                    <span className={`tag${ins.fill ? ' fill' : ''}`}>{ins.tag}</span>
                    <ArrowUpRight className="insight-arrow" />
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* ==================== 구성원 ==================== */}
        <section className="people" id="t22-people" aria-labelledby="t22-people-title">
          <div className="wrap">
            <div className="grid12 svc-head sec-head rule-top">
              <div className="kicker-col reveal"><p className="kicker">People &mdash; 05</p></div>
              <h2 className="sec-title reveal" id="t22-people-title" style={{ '--d': '.08s' }}>
                문제를 끝까지<br />책임지는 파트너들
              </h2>
              <p className="sec-desc reveal" style={{ '--d': '.16s' }}>
                파트너가 제안서만 쓰고 사라지지 않습니다.
                모든 프로젝트에 담당 파트너가 주 2회 이상 현장에 상주합니다.
              </p>
            </div>

            <div className="grid12 people-grid">
              {PEOPLE.map((p) => (
                <article className="person reveal" style={{ '--d': p.d }} key={p.no}>
                  <div className="person-visual">
                    <span className="pv-no">{p.no}</span>
                    <span className="person-initial" aria-hidden="true">{p.initial}</span>
                  </div>
                  <h3>{p.name}</h3>
                  <p className="role">{p.role}</p>
                  <p className="bio">{p.bio}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ==================== 프로세스 ==================== */}
        <section className="process" id="t22-process" aria-labelledby="t22-process-title">
          <div className="wrap">
            <div className="sec-head">
              <p className="kicker reveal">Process &mdash; 06</p>
              <h2 className="sec-title reveal" id="t22-process-title" style={{ '--d': '.08s', marginTop: 18 }}>
                첫 미팅부터 성과 검증까지,<br />표준화된 5단계
              </h2>
              <p className="sec-desc reveal" style={{ '--d': '.16s', marginTop: 14 }}>
                15년간 1,240건의 프로젝트로 다듬어진 프락시스 표준 딜리버리 프로세스입니다.
              </p>
            </div>
            <div className="grid12 proc-grid">
              {PROCESS_STEPS.map((step) => (
                <div className="proc-step reveal" style={{ '--d': step.d }} key={step.no}>
                  <span className="p-no">{step.no}</span>
                  <h3>{step.title}</h3>
                  <p>{step.desc}</p>
                  <span className="p-dur">{step.dur}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ==================== 고객 후기 ==================== */}
        <section aria-labelledby="t22-quotes-title">
          <div className="wrap">
            <div className="grid12 svc-head sec-head rule-top">
              <div className="kicker-col reveal"><p className="kicker">Testimonials &mdash; 07</p></div>
              <h2 className="sec-title reveal" id="t22-quotes-title" style={{ '--d': '.08s' }}>고객이 말하는 프락시스</h2>
            </div>
            <div className="grid12 quotes-grid">
              {QUOTES.map((q) => (
                <article className="quote-card reveal" style={{ '--d': q.d }} key={q.who}>
                  <span className="quote-mark" aria-hidden="true">&ldquo;</span>
                  <blockquote>{q.text}</blockquote>
                  <div className="quote-who">
                    <b>{q.who}</b>
                    <span>{q.proj}</span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ==================== CTA + 문의 폼 ==================== */}
        <section className="contact" id="t22-contact" aria-labelledby="t22-contact-title">
          <div className="wrap">
            <div className="grid12 contact-grid">
              <div className="contact-copy">
                <p className="kicker reveal">Contact &mdash; 08</p>
                <h2 className="reveal" id="t22-contact-title" style={{ '--d': '.08s' }}>
                  첫 진단은<br />무료입니다.
                </h2>
                <p className="reveal" style={{ '--d': '.16s' }}>
                  문의를 남기시면 영업일 기준 24시간 내에 해당 산업 담당 파트너가
                  직접 연락드립니다. 2시간 사전 진단 워크숍까지 비용은 발생하지 않습니다.
                </p>
                <ul className="contact-points reveal" style={{ '--d': '.24s' }}>
                  {CONTACT_POINTS.map((point, i) => (
                    <li key={point}><i>{String(i + 1).padStart(2, '0')}</i> {point}</li>
                  ))}
                </ul>
              </div>

              <form className="contact-form reveal" style={{ '--d': '.2s' }} onSubmit={onSubmit} noValidate>
                <h3>프로젝트 상담 신청</h3>
                <p className="form-sub">필수 항목(<em className="req">*</em>)을 입력해 주세요.</p>
                <div className="form-grid">
                  <div className="field">
                    <label htmlFor="t22-f-name">성함 <em>*</em></label>
                    <input id="t22-f-name" name="name" type="text" placeholder="홍길동" required autoComplete="name" />
                  </div>
                  <div className="field">
                    <label htmlFor="t22-f-role">직함</label>
                    <input id="t22-f-role" name="role" type="text" placeholder="예: 경영기획실장" autoComplete="organization-title" />
                  </div>
                  <div className="field">
                    <label htmlFor="t22-f-company">회사명 <em>*</em></label>
                    <input id="t22-f-company" name="company" type="text" placeholder="주식회사 프락시스" required autoComplete="organization" />
                  </div>
                  <div className="field">
                    <label htmlFor="t22-f-email">업무용 이메일 <em>*</em></label>
                    <input id="t22-f-email" name="email" type="email" placeholder="name@company.co.kr" required autoComplete="email" />
                  </div>
                  <div className="field full">
                    <label htmlFor="t22-f-topic">관심 분야 <em>*</em></label>
                    <select id="t22-f-topic" name="topic" required defaultValue="">
                      <option value="">선택해 주세요</option>
                      <option>전략 컨설팅 (성장 전략 · 신사업 · M&A)</option>
                      <option>운영 혁신 (SCM · 원가 · 생산성)</option>
                      <option>디지털 전환 (AI · 데이터 · 자동화)</option>
                      <option>조직 · 인사 (조직 설계 · 보상 · 승계)</option>
                      <option>기타 / 복합 과제</option>
                    </select>
                  </div>
                  <div className="field full">
                    <label htmlFor="t22-f-msg">문의 내용</label>
                    <textarea
                      id="t22-f-msg"
                      name="message"
                      placeholder="현재 고민 중인 과제를 간략히 적어 주시면 더 정확한 파트너를 배정해 드립니다."
                    />
                  </div>
                </div>
                <div className="form-foot">
                  <label className="form-agree">
                    <input type="checkbox" name="agree" required />
                    <span>
                      개인정보 수집 및 이용에 동의합니다. 수집된 정보는 상담 목적 외에 사용되지 않으며,
                      상담 종료 후 파기됩니다. <em className="req">*</em>
                    </span>
                  </label>
                  {formResult && (
                    <p className={`form-msg${formResult.type === 'error' ? ' error' : ''}`} role="status">
                      {formResult.msg}
                    </p>
                  )}
                  <button type="submit" className="btn btn-solid" style={{ width: '100%' }}>
                    무료 사전 진단 신청하기 <span className="arr" aria-hidden="true">&rarr;</span>
                  </button>
                </div>
              </form>
            </div>
          </div>
        </section>

        {/* ==================== FAQ ==================== */}
        <section id="t22-faq" aria-labelledby="t22-faq-title">
          <div className="wrap">
            <div className="grid12 svc-head sec-head rule-top">
              <div className="kicker-col reveal"><p className="kicker">FAQ &mdash; 09</p></div>
              <h2 className="sec-title reveal" id="t22-faq-title" style={{ '--d': '.08s' }}>자주 묻는 질문</h2>
            </div>

            <div className="faq-wrap">
              {FAQS.map((faq, i) => {
                const isOpen = openFaq === i
                const panel = faqPanelRefs.current[i]
                return (
                  <div className={`faq-item reveal${isOpen ? ' open' : ''}`} style={{ '--d': `${i * 0.05}s` }} key={faq.q}>
                    <button
                      className="faq-q"
                      aria-expanded={isOpen}
                      aria-controls={`t22-faq-a-${i}`}
                      onClick={() => toggleFaq(i)}
                    >
                      <span className="q-no">Q.{String(i + 1).padStart(2, '0')}</span>
                      {faq.q}
                      <span className="q-icon" aria-hidden="true" />
                    </button>
                    <div
                      className="faq-a"
                      id={`t22-faq-a-${i}`}
                      ref={(el) => { faqPanelRefs.current[i] = el }}
                      style={{ maxHeight: isOpen ? (panel ? panel.scrollHeight : 600) : 0 }}
                    >
                      <div className="faq-a-inner">{faq.a}</div>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </section>
      </main>

      {/* ==================== 푸터 ==================== */}
      <footer className="site-footer">
        <div className="wrap">
          <div className="grid12 foot-top">
            <div className="foot-brand">
              <a className="brand" href="#t22-top" onClick={(e) => goTo(e, 'top')}>
                <span className="brand-mark">PX</span>
                <span>프락시스 파트너스<small>PRAXIS PARTNERS</small></span>
              </a>
              <p>불확실성을 실행 가능한 구조로 바꾸는 독립 컨설팅펌. 서울 &middot; 판교 &middot; 부산에서 140명의 전문가가 함께합니다.</p>
            </div>
            <div className="foot-col">
              <h4>Services</h4>
              <ul>
                {SERVICES.map((svc) => (
                  <li key={svc.no}><a href="#t22-services" onClick={(e) => goTo(e, 't22-services')}>{svc.name}</a></li>
                ))}
              </ul>
            </div>
            <div className="foot-col">
              <h4>Company</h4>
              <ul>
                <li><a href="#t22-people" onClick={(e) => goTo(e, 't22-people')}>구성원</a></li>
                <li><a href="#t22-process" onClick={(e) => goTo(e, 't22-process')}>프로세스</a></li>
                <li><a href="#t22-insights" onClick={(e) => goTo(e, 't22-insights')}>인사이트</a></li>
                <li><a href="#t22-faq" onClick={(e) => goTo(e, 't22-faq')}>FAQ</a></li>
              </ul>
            </div>
            <div className="foot-col wide">
              <h4>Contact</h4>
              <ul>
                <li><span>서울시 중구 세종대로 110, 프락시스타워 21F</span></li>
                <li><a href="tel:0221230038">02-2123-0038</a></li>
                <li><a href="mailto:hello@praxispartners.kr">hello@praxispartners.kr</a></li>
                <li><span>평일 09:00 &ndash; 18:00</span></li>
              </ul>
            </div>
            <div className="foot-col">
              <h4>Social</h4>
              <ul>
                <li><a href="#t22-top" onClick={(e) => goTo(e, 'top')}>LinkedIn</a></li>
                <li><a href="#t22-top" onClick={(e) => goTo(e, 'top')}>YouTube</a></li>
                <li><a href="#t22-top" onClick={(e) => goTo(e, 'top')}>Newsletter</a></li>
              </ul>
            </div>
          </div>
          <div className="foot-bottom">
            <span>&copy; 2026 Praxis Partners Co., Ltd. All rights reserved. 본 페이지는 데모용 템플릿이며 등장하는 기업 &middot; 인물 &middot; 수치는 가상입니다.</span>
            <span>
              <a href="#t22-top" onClick={(e) => goTo(e, 'top')}>개인정보처리방침</a>
              {' '}&middot;{' '}
              <a href="#t22-top" onClick={(e) => goTo(e, 'top')}>이용약관</a>
            </span>
          </div>
        </div>
      </footer>

      <button className={`to-top${showTop ? ' show' : ''}`} aria-label="맨 위로 이동" onClick={(e) => goTo(e, 'top')}>
        <svg viewBox="0 0 24 24" fill="none" strokeWidth="2"><path d="M12 19V5M5 12l7-7 7 7" /></svg>
      </button>
    </div>
  )
}
