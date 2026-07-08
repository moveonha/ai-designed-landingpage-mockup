// Template 25: STUDIO YEOBAEK 여백 — 인테리어 디자인 스튜디오 랜딩페이지
// 갤러리 화이트 미니멀 / Main: #fafaf8 + Terracotta #a5533a
import { useEffect, useRef, useState } from 'react'

export const meta = {
  id: '25',
  name: '인테리어 디자인 스튜디오',
  brand: '스튜디오 여백',
  category: '전문 서비스',
  color: 'linear-gradient(135deg, #fafaf8 0%, #e8cfc0 55%, #a5533a 100%)',
  concept: '갤러리 화이트 미니멀 — 비움으로 완성하는 공간, 비포/애프터 포트폴리오',
}

/* ==========================================================
   Scoped CSS — 모든 선택자는 .t25 하위
   ========================================================== */
const CSS = `
.t25{
  --bg:#fafaf8;
  --bg-soft:#f3f1ec;
  --bg-deep:#eceae4;
  --ink:#26221e;
  --ink-soft:#57504a;
  --ink-faint:#8a827a;
  --line:#dedad2;
  --line-strong:#c9c3b8;
  --accent:#a5533a;
  --accent-deep:#8c4430;
  --accent-tint:#f4e6df;
  --white:#ffffff;
  --maxw:1240px;
  --gutter:clamp(20px,5vw,64px);
  --font:"Pretendard Variable",Pretendard,-apple-system,BlinkMacSystemFont,"Apple SD Gothic Neo","Malgun Gothic","Segoe UI",Roboto,sans-serif;
  --ease:cubic-bezier(.23,1,.32,1);
  --dur:.7s;

  font-family:var(--font);
  background:var(--bg);
  color:var(--ink-soft);
  font-size:16px;
  line-height:1.75;
  letter-spacing:-.01em;
  font-weight:400;
  overflow-x:hidden;
}
.t25 *,.t25 *::before,.t25 *::after{margin:0;padding:0;box-sizing:border-box}
.t25 img,.t25 svg{display:block;max-width:100%}
.t25 a{color:inherit;text-decoration:none}
.t25 ul,.t25 ol{list-style:none}
.t25 button{font-family:inherit;cursor:pointer;background:none;border:0;color:inherit}
.t25 input,.t25 select,.t25 textarea{font-family:inherit;font-size:inherit;color:inherit}
.t25 ::selection{background:var(--accent);color:#fff}

.t25 .container{max-width:var(--maxw);margin:0 auto;padding-inline:var(--gutter)}

/* 스크롤 등장 애니메이션 */
.t25 .reveal{opacity:0;transform:translateY(28px);transition:opacity var(--dur) var(--ease),transform var(--dur) var(--ease)}
.t25 .reveal.in{opacity:1;transform:none}
.t25 .reveal[data-delay="1"]{transition-delay:.1s}
.t25 .reveal[data-delay="2"]{transition-delay:.2s}
.t25 .reveal[data-delay="3"]{transition-delay:.3s}
.t25 .reveal[data-delay="4"]{transition-delay:.4s}

@media (prefers-reduced-motion:reduce){
  .t25 *,.t25 *::before,.t25 *::after{animation-duration:.01ms!important;animation-iteration-count:1!important;transition-duration:.01ms!important}
  .t25 .reveal{opacity:1;transform:none}
}

/* ==========================================================
   Typography — 얇은 디스플레이 타이포
   ========================================================== */
.t25 .display{
  font-weight:200;
  font-size:clamp(2.6rem,7.2vw,5.4rem);
  line-height:1.14;
  letter-spacing:.01em;
  color:var(--ink);
}
.t25 .display strong{font-weight:400;color:var(--accent)}
.t25 h2.sec-title{
  font-weight:250;
  font-size:clamp(1.9rem,4.4vw,3.1rem);
  line-height:1.25;
  letter-spacing:.005em;
  color:var(--ink);
}
.t25 h2.sec-title em{font-style:normal;color:var(--accent);font-weight:350}
.t25 .eyebrow{
  display:inline-flex;align-items:center;gap:12px;
  font-size:.78rem;font-weight:500;
  letter-spacing:.32em;text-transform:uppercase;
  color:var(--accent);
  margin-bottom:22px;
}
.t25 .eyebrow::before{content:"";width:36px;height:1px;background:var(--accent)}
.t25 .sec-desc{max-width:560px;margin-top:20px;font-weight:350;color:var(--ink-soft)}
.t25 .sec-head{margin-bottom:clamp(44px,7vw,84px)}
.t25 section{padding-block:clamp(84px,12vw,160px)}

/* ==========================================================
   Header / Navigation
   ========================================================== */
.t25 .site-header{
  position:fixed;inset:0 0 auto 0;z-index:100;
  background:rgba(250,250,248,0);
  border-bottom:1px solid transparent;
  transition:background .4s ease,border-color .4s ease,box-shadow .4s ease;
}
.t25 .site-header.scrolled{
  background:rgba(250,250,248,.92);
  backdrop-filter:blur(14px);
  -webkit-backdrop-filter:blur(14px);
  border-bottom-color:var(--line);
}
.t25 .nav-inner{
  max-width:var(--maxw);margin:0 auto;
  padding:0 var(--gutter);
  height:76px;
  display:flex;align-items:center;justify-content:space-between;gap:24px;
}
.t25 .brand{display:flex;align-items:baseline;gap:10px}
.t25 .brand .logo-ko{font-size:1.35rem;font-weight:250;letter-spacing:.42em;color:var(--ink)}
.t25 .brand .logo-en{font-size:.68rem;font-weight:500;letter-spacing:.26em;color:var(--ink-faint);text-transform:uppercase}
.t25 .gnb{display:flex;align-items:center;gap:clamp(20px,3vw,40px)}
.t25 .gnb a{
  font-size:.88rem;font-weight:450;letter-spacing:.06em;
  color:var(--ink-soft);
  position:relative;padding:6px 0;
  transition:color .3s ease;
}
.t25 .gnb a::after{
  content:"";position:absolute;left:0;bottom:0;
  width:100%;height:1px;background:var(--accent);
  transform:scaleX(0);transform-origin:right;
  transition:transform .35s var(--ease);
}
.t25 .gnb a:hover{color:var(--ink)}
.t25 .gnb a:hover::after{transform:scaleX(1);transform-origin:left}
.t25 .nav-cta{
  font-size:.85rem;font-weight:500;letter-spacing:.08em;
  color:var(--accent);
  border:1px solid var(--accent);
  padding:10px 26px;border-radius:999px;
  transition:background .3s ease,color .3s ease;
  white-space:nowrap;
}
.t25 .nav-cta:hover{background:var(--accent);color:#fff}

/* 햄버거 */
.t25 .hamburger{display:none;width:44px;height:44px;position:relative;z-index:120;flex-direction:column;align-items:center;justify-content:center;gap:7px}
.t25 .hamburger span{display:block;width:24px;height:1.5px;background:var(--ink);transition:transform .35s var(--ease),opacity .25s ease}
.t25 .hamburger[aria-expanded="true"] span:nth-child(1){transform:translateY(8.5px) rotate(45deg)}
.t25 .hamburger[aria-expanded="true"] span:nth-child(2){opacity:0}
.t25 .hamburger[aria-expanded="true"] span:nth-child(3){transform:translateY(-8.5px) rotate(-45deg)}

/* 모바일 메뉴 */
.t25 .mobile-menu{
  position:fixed;inset:0;z-index:110;
  background:var(--bg);
  display:flex;flex-direction:column;justify-content:center;
  padding:0 var(--gutter);
  opacity:0;visibility:hidden;
  transition:opacity .4s ease,visibility .4s ease;
}
.t25 .mobile-menu.open{opacity:1;visibility:visible}
.t25 .mobile-menu nav{display:flex;flex-direction:column;gap:6px}
.t25 .mobile-menu a{
  font-size:clamp(1.7rem,7vw,2.4rem);font-weight:250;color:var(--ink);
  padding:12px 0;border-bottom:1px solid var(--line);
  display:flex;justify-content:space-between;align-items:center;
  letter-spacing:.04em;
  opacity:0;transform:translateY(16px);
  transition:opacity .5s var(--ease),transform .5s var(--ease),color .3s ease;
}
.t25 .mobile-menu.open a{opacity:1;transform:none}
.t25 .mobile-menu.open a:nth-child(1){transition-delay:.08s}
.t25 .mobile-menu.open a:nth-child(2){transition-delay:.14s}
.t25 .mobile-menu.open a:nth-child(3){transition-delay:.2s}
.t25 .mobile-menu.open a:nth-child(4){transition-delay:.26s}
.t25 .mobile-menu.open a:nth-child(5){transition-delay:.32s}
.t25 .mobile-menu.open a:nth-child(6){transition-delay:.38s}
.t25 .mobile-menu a small{font-size:.7rem;letter-spacing:.3em;color:var(--ink-faint);text-transform:uppercase}
.t25 .mobile-menu a:hover{color:var(--accent)}
.t25 .mobile-menu .mm-foot{margin-top:40px;font-size:.85rem;color:var(--ink-faint);letter-spacing:.04em}

@media (max-width:900px){
  .t25 .gnb,.t25 .nav-cta{display:none}
  .t25 .hamburger{display:flex}
}

/* ==========================================================
   Hero
   ========================================================== */
.t25 .hero{
  min-height:100svh;
  display:flex;align-items:center;
  padding-top:120px;padding-bottom:60px;
  position:relative;
}
.t25 .hero-grid{
  display:grid;grid-template-columns:minmax(0,1.15fr) minmax(0,.85fr);
  gap:clamp(40px,6vw,90px);align-items:center;
}
.t25 .hero-copy .eyebrow{margin-bottom:30px}
.t25 .hero-copy .display{margin-bottom:34px}
.t25 .hero-lead{
  max-width:480px;font-size:1.06rem;font-weight:350;
  color:var(--ink-soft);margin-bottom:48px;
}
.t25 .hero-actions{display:flex;flex-wrap:wrap;gap:16px;align-items:center}
.t25 .btn-primary{
  display:inline-flex;align-items:center;gap:12px;
  background:var(--accent);color:#fff;
  font-size:.92rem;font-weight:500;letter-spacing:.06em;
  padding:16px 36px;border-radius:999px;
  transition:background .3s ease,transform .3s var(--ease),box-shadow .3s ease;
}
.t25 .btn-primary svg{transition:transform .3s var(--ease)}
.t25 .btn-primary:hover{background:var(--accent-deep);transform:translateY(-2px);box-shadow:0 12px 28px rgba(165,83,58,.22)}
.t25 .btn-primary:hover svg{transform:translateX(4px)}
.t25 .btn-ghost{
  display:inline-flex;align-items:center;gap:10px;
  font-size:.92rem;font-weight:450;letter-spacing:.05em;color:var(--ink);
  padding:16px 8px;border-bottom:1px solid var(--line-strong);
  transition:border-color .3s ease,color .3s ease;
}
.t25 .btn-ghost:hover{color:var(--accent);border-color:var(--accent)}
.t25 .hero-meta{
  display:flex;gap:clamp(24px,4vw,56px);
  margin-top:64px;padding-top:32px;border-top:1px solid var(--line);
}
.t25 .hero-meta div{display:flex;flex-direction:column;gap:4px}
.t25 .hero-meta b{font-size:1.35rem;font-weight:300;color:var(--ink);letter-spacing:.02em}
.t25 .hero-meta span{font-size:.78rem;letter-spacing:.14em;color:var(--ink-faint)}

/* 히어로 평면도 비주얼 */
.t25 .hero-visual{position:relative}
.t25 .plan-frame{
  background:var(--white);
  border:1px solid var(--line);
  padding:clamp(20px,3vw,36px);
  box-shadow:0 30px 80px -30px rgba(38,34,30,.14);
  position:relative;
}
.t25 .plan-frame::after{
  content:"PLAN 01 — 성수 34PY RESIDENCE";
  display:block;margin-top:18px;
  font-size:.66rem;letter-spacing:.28em;color:var(--ink-faint);
}
.t25 .plan-svg{width:100%;height:auto}
.t25 .plan-svg .wall{stroke:var(--ink);stroke-width:2.2;fill:none;stroke-linecap:square}
.t25 .plan-svg .thin{stroke:var(--ink-faint);stroke-width:.9;fill:none}
.t25 .plan-svg .furn{stroke:var(--accent);stroke-width:1.1;fill:none}
.t25 .plan-svg .zone{fill:var(--bg-soft)}
.t25 .plan-svg .zone-accent{fill:var(--accent-tint)}
.t25 .plan-svg text{font-family:var(--font);font-size:9px;letter-spacing:.18em;fill:var(--ink-faint)}
.t25 .hero-chip{
  position:absolute;left:-18px;bottom:52px;
  background:var(--bg);border:1px solid var(--line);
  padding:14px 20px;display:flex;align-items:center;gap:12px;
  box-shadow:0 14px 34px rgba(38,34,30,.1);
}
.t25 .hero-chip .dot{width:8px;height:8px;border-radius:50%;background:var(--accent);flex:none}
.t25 .hero-chip p{font-size:.8rem;line-height:1.5;color:var(--ink-soft)}
.t25 .hero-chip p b{display:block;font-weight:550;color:var(--ink);font-size:.84rem}
.t25 .scroll-hint{
  position:absolute;left:50%;bottom:26px;transform:translateX(-50%);
  display:flex;flex-direction:column;align-items:center;gap:10px;
  font-size:.64rem;letter-spacing:.34em;color:var(--ink-faint);
}
.t25 .scroll-hint::after{
  content:"";width:1px;height:44px;
  background:linear-gradient(var(--ink-faint),transparent);
  animation:t25drip 2.2s ease infinite;
}
@keyframes t25drip{0%{transform:scaleY(0);transform-origin:top}55%{transform:scaleY(1);transform-origin:top}56%{transform-origin:bottom}100%{transform:scaleY(0);transform-origin:bottom}}

@media (max-width:900px){
  .t25 .hero-grid{grid-template-columns:1fr}
  .t25 .hero-visual{max-width:520px}
  .t25 .hero-chip{left:auto;right:-6px}
  .t25 .scroll-hint{display:none}
}

/* ==========================================================
   Philosophy strip
   ========================================================== */
.t25 .philosophy{background:var(--white);border-block:1px solid var(--line)}
.t25 .philosophy .container{display:grid;grid-template-columns:minmax(0,.9fr) minmax(0,1.1fr);gap:clamp(36px,6vw,90px);align-items:start}
.t25 .phil-quote{
  font-size:clamp(1.5rem,3.2vw,2.3rem);
  font-weight:250;line-height:1.5;color:var(--ink);letter-spacing:.005em;
}
.t25 .phil-quote span{color:var(--accent);font-weight:350}
.t25 .phil-body p{font-weight:350;margin-bottom:20px}
.t25 .phil-body p:last-of-type{margin-bottom:0}
.t25 .phil-sign{margin-top:34px;display:flex;align-items:center;gap:14px}
.t25 .phil-sign svg{flex:none}
.t25 .phil-sign small{font-size:.8rem;letter-spacing:.1em;color:var(--ink-faint)}
@media (max-width:820px){.t25 .philosophy .container{grid-template-columns:1fr}}

/* ==========================================================
   Services
   ========================================================== */
.t25 .services-grid{
  display:grid;grid-template-columns:repeat(4,1fr);
  border-top:1px solid var(--line);border-left:1px solid var(--line);
}
.t25 .svc{
  border-right:1px solid var(--line);border-bottom:1px solid var(--line);
  padding:clamp(28px,3vw,44px) clamp(22px,2.5vw,36px) clamp(34px,3.4vw,48px);
  background:var(--bg);
  position:relative;overflow:hidden;
  transition:background .45s ease;
}
.t25 .svc::before{
  content:"";position:absolute;inset:auto 0 0 0;height:2px;
  background:var(--accent);
  transform:scaleX(0);transform-origin:left;
  transition:transform .5s var(--ease);
}
.t25 .svc:hover{background:var(--white)}
.t25 .svc:hover::before{transform:scaleX(1)}
.t25 .svc .svc-no{
  font-size:.72rem;letter-spacing:.3em;color:var(--ink-faint);
  display:block;margin-bottom:30px;
}
.t25 .svc .svc-icon{margin-bottom:26px;height:56px;display:flex;align-items:flex-end}
.t25 .svc .svc-icon svg{stroke:var(--ink);transition:stroke .4s ease,transform .5s var(--ease)}
.t25 .svc:hover .svc-icon svg{stroke:var(--accent);transform:translateY(-4px)}
.t25 .svc h3{font-size:1.22rem;font-weight:450;color:var(--ink);letter-spacing:.02em;margin-bottom:6px}
.t25 .svc .svc-en{font-size:.68rem;letter-spacing:.26em;text-transform:uppercase;color:var(--ink-faint);display:block;margin-bottom:18px}
.t25 .svc p{font-size:.9rem;font-weight:350;line-height:1.8}
.t25 .svc ul{margin-top:20px;display:flex;flex-direction:column;gap:8px}
.t25 .svc li{
  font-size:.8rem;color:var(--ink-faint);letter-spacing:.03em;
  display:flex;align-items:center;gap:10px;
}
.t25 .svc li::before{content:"";width:12px;height:1px;background:var(--line-strong);flex:none}
@media (max-width:1024px){.t25 .services-grid{grid-template-columns:repeat(2,1fr)}}
@media (max-width:560px){.t25 .services-grid{grid-template-columns:1fr}}

/* ==========================================================
   Stats — 카운트업
   ========================================================== */
.t25 .stats{background:var(--ink);color:#e9e5df;padding-block:clamp(70px,9vw,120px)}
.t25 .stats .container{display:grid;grid-template-columns:repeat(4,1fr);gap:clamp(30px,4vw,50px)}
.t25 .stat{border-left:1px solid rgba(233,229,223,.22);padding-left:clamp(18px,2.4vw,32px)}
.t25 .stat .num{
  font-size:clamp(2.6rem,5.6vw,4.2rem);
  font-weight:200;letter-spacing:.01em;color:#fff;
  line-height:1.1;display:flex;align-items:baseline;gap:2px;
}
.t25 .stat .num .suffix{font-size:.45em;font-weight:300;color:var(--accent-tint)}
.t25 .stat .label{margin-top:14px;font-size:.86rem;font-weight:400;letter-spacing:.06em;color:#cfc9c1}
.t25 .stat .sub{margin-top:4px;font-size:.74rem;color:#948d84;letter-spacing:.04em}
@media (max-width:900px){.t25 .stats .container{grid-template-columns:repeat(2,1fr);row-gap:48px}}

/* ==========================================================
   Portfolio — Before/After 분할 카드
   ========================================================== */
.t25 .portfolio{background:var(--bg)}
.t25 .pf-grid{
  display:grid;grid-template-columns:repeat(3,1fr);
  gap:clamp(18px,2.4vw,32px);
}
.t25 .pf-card{background:var(--white);border:1px solid var(--line);overflow:hidden;display:flex;flex-direction:column;transition:box-shadow .5s ease,transform .5s var(--ease)}
.t25 .pf-card:hover{box-shadow:0 26px 60px -24px rgba(38,34,30,.18);transform:translateY(-6px)}
.t25 .ba{
  position:relative;aspect-ratio:4/3.1;overflow:hidden;isolation:isolate;
}
.t25 .ba .after-layer{position:absolute;inset:0}
.t25 .ba .after-layer svg{width:100%;height:100%}
.t25 .ba .before-layer{
  position:absolute;inset:0;
  clip-path:inset(0 52% 0 0);
  transition:clip-path .9s var(--ease);
}
.t25 .pf-card:hover .ba .before-layer{clip-path:inset(0 100% 0 0)}
.t25 .ba .before-layer svg{width:100%;height:100%}
.t25 .ba .divider{
  position:absolute;top:0;bottom:0;left:48%;width:1px;
  background:rgba(255,255,255,.85);z-index:3;
  transition:left .9s var(--ease),opacity .6s ease;
  box-shadow:0 0 0 .5px rgba(38,34,30,.15);
}
.t25 .pf-card:hover .ba .divider{left:0;opacity:0}
.t25 .ba .tag-ba{
  position:absolute;top:14px;z-index:4;
  font-size:.6rem;font-weight:600;letter-spacing:.24em;
  padding:5px 11px;border-radius:999px;
  transition:opacity .5s ease;
}
.t25 .ba .tag-before{left:14px;background:rgba(38,34,30,.72);color:#f1ede7}
.t25 .ba .tag-after{right:14px;background:rgba(250,250,248,.9);color:var(--accent-deep)}
.t25 .pf-card:hover .ba .tag-before{opacity:0}
.t25 .pf-body{padding:24px 26px 28px;display:flex;flex-direction:column;gap:12px;flex:1}
.t25 .pf-labels{display:flex;flex-wrap:wrap;gap:8px}
.t25 .pf-labels span{
  font-size:.68rem;font-weight:500;letter-spacing:.1em;
  color:var(--ink-faint);
  border:1px solid var(--line);border-radius:999px;
  padding:4px 12px;
}
.t25 .pf-labels span.hl{color:var(--accent);border-color:var(--accent-tint);background:var(--accent-tint)}
.t25 .pf-body h3{font-size:1.06rem;font-weight:500;color:var(--ink);letter-spacing:.01em}
.t25 .pf-body p{font-size:.86rem;font-weight:350;line-height:1.7;color:var(--ink-soft)}
.t25 .pf-more{
  margin-top:auto;padding-top:14px;
  font-size:.76rem;letter-spacing:.18em;color:var(--ink-faint);
  display:flex;align-items:center;gap:8px;
  transition:color .3s ease,gap .3s var(--ease);
}
.t25 .pf-card:hover .pf-more{color:var(--accent);gap:14px}
.t25 .pf-note{
  margin-top:clamp(30px,4vw,48px);
  display:flex;justify-content:space-between;align-items:center;gap:20px;flex-wrap:wrap;
  padding-top:26px;border-top:1px solid var(--line);
}
.t25 .pf-note p{font-size:.84rem;color:var(--ink-faint);letter-spacing:.02em}
@media (max-width:1024px){.t25 .pf-grid{grid-template-columns:repeat(2,1fr)}}
@media (max-width:600px){.t25 .pf-grid{grid-template-columns:1fr}}

/* ==========================================================
   Process — 5 Steps
   ========================================================== */
.t25 .process{background:var(--white);border-block:1px solid var(--line)}
.t25 .steps{
  display:grid;grid-template-columns:repeat(5,1fr);
  position:relative;gap:clamp(14px,2vw,24px);
}
.t25 .steps::before{
  content:"";position:absolute;top:31px;left:6%;right:6%;
  height:1px;background:var(--line-strong);z-index:0;
}
.t25 .step{position:relative;z-index:1;text-align:left;padding-top:0}
.t25 .step .bullet{
  width:62px;height:62px;border-radius:50%;
  background:var(--bg);border:1px solid var(--line-strong);
  display:flex;align-items:center;justify-content:center;
  font-size:1rem;font-weight:300;color:var(--ink);letter-spacing:.06em;
  margin-bottom:24px;
  transition:background .4s ease,border-color .4s ease,color .4s ease,transform .4s var(--ease);
}
.t25 .step:hover .bullet{background:var(--accent);border-color:var(--accent);color:#fff;transform:translateY(-4px)}
.t25 .step h3{font-size:1.05rem;font-weight:500;color:var(--ink);margin-bottom:4px;letter-spacing:.02em}
.t25 .step .step-en{font-size:.64rem;letter-spacing:.26em;text-transform:uppercase;color:var(--ink-faint);display:block;margin-bottom:14px}
.t25 .step p{font-size:.85rem;font-weight:350;line-height:1.75}
.t25 .step .dur-chip{
  display:inline-block;margin-top:14px;
  font-size:.68rem;letter-spacing:.12em;color:var(--accent);
  background:var(--accent-tint);border-radius:999px;padding:4px 12px;
}
@media (max-width:960px){
  .t25 .steps{grid-template-columns:1fr;gap:0}
  .t25 .steps::before{top:0;bottom:0;left:31px;right:auto;width:1px;height:auto}
  .t25 .step{display:grid;grid-template-columns:62px 1fr;column-gap:24px;padding-bottom:44px}
  .t25 .step:last-child{padding-bottom:0}
  .t25 .step .bullet{margin-bottom:0;grid-row:span 3}
  .t25 .step h3{margin-top:8px}
}

/* ==========================================================
   Designers
   ========================================================== */
.t25 .designers-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:clamp(20px,2.6vw,36px)}
.t25 .dsg{
  background:var(--white);border:1px solid var(--line);
  padding:clamp(26px,3vw,38px);
  transition:transform .5s var(--ease),box-shadow .5s ease;
}
.t25 .dsg:hover{transform:translateY(-6px);box-shadow:0 24px 52px -26px rgba(38,34,30,.16)}
.t25 .dsg .avatar{
  width:96px;height:96px;border-radius:50%;
  margin-bottom:26px;position:relative;overflow:hidden;
  border:1px solid var(--line);
}
.t25 .dsg .avatar svg{width:100%;height:100%}
.t25 .dsg h3{font-size:1.14rem;font-weight:500;color:var(--ink);letter-spacing:.02em}
.t25 .dsg .role{font-size:.74rem;letter-spacing:.2em;color:var(--accent);text-transform:uppercase;display:block;margin:6px 0 18px}
.t25 .dsg p{font-size:.88rem;font-weight:350;line-height:1.75}
.t25 .dsg .career{margin-top:20px;padding-top:18px;border-top:1px solid var(--line);display:flex;flex-direction:column;gap:6px}
.t25 .dsg .career li{font-size:.78rem;color:var(--ink-faint);display:flex;gap:10px;align-items:baseline}
.t25 .dsg .career li::before{content:"—";color:var(--line-strong)}
@media (max-width:900px){.t25 .designers-grid{grid-template-columns:1fr;max-width:560px}}

/* ==========================================================
   Testimonials
   ========================================================== */
.t25 .reviews{background:var(--bg-soft);border-block:1px solid var(--line)}
.t25 .rv-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:clamp(20px,2.6vw,36px)}
.t25 .rv{
  background:var(--white);border:1px solid var(--line);
  padding:clamp(26px,3vw,38px);
  display:flex;flex-direction:column;gap:22px;
  position:relative;
}
.t25 .rv .qmark{
  font-size:3.4rem;font-weight:200;line-height:.6;color:var(--accent);
  font-family:Georgia,serif;
}
.t25 .rv blockquote{font-size:.95rem;font-weight:350;line-height:1.85;color:var(--ink-soft);flex:1}
.t25 .rv .rv-foot{display:flex;justify-content:space-between;align-items:flex-end;gap:14px;padding-top:18px;border-top:1px solid var(--line)}
.t25 .rv .who b{display:block;font-size:.9rem;font-weight:550;color:var(--ink)}
.t25 .rv .who span{font-size:.74rem;color:var(--ink-faint);letter-spacing:.04em}
.t25 .rv .stars{display:flex;gap:3px}
.t25 .rv .stars svg{fill:var(--accent)}
@media (max-width:900px){.t25 .rv-grid{grid-template-columns:1fr;max-width:560px}}

/* ==========================================================
   Contact CTA + Form
   ========================================================== */
.t25 .contact{background:var(--ink);color:#e9e5df;position:relative;overflow:hidden}
.t25 .contact::before{
  content:"";position:absolute;right:-140px;top:-140px;
  width:520px;height:520px;border-radius:50%;
  border:1px solid rgba(233,229,223,.12);
}
.t25 .contact::after{
  content:"";position:absolute;right:-40px;top:-40px;
  width:320px;height:320px;border-radius:50%;
  border:1px solid rgba(165,83,58,.4);
}
.t25 .contact .container{display:grid;grid-template-columns:minmax(0,.95fr) minmax(0,1.05fr);gap:clamp(44px,7vw,110px);position:relative;z-index:1}
.t25 .contact .eyebrow{color:var(--accent-tint)}
.t25 .contact .eyebrow::before{background:var(--accent-tint)}
.t25 .contact h2{font-weight:200;font-size:clamp(2rem,4.8vw,3.4rem);line-height:1.22;color:#fff;letter-spacing:.005em}
.t25 .contact h2 strong{font-weight:400;color:#e8a68f}
.t25 .contact .c-desc{margin-top:26px;font-weight:300;color:#bcb5ac;max-width:420px}
.t25 .contact-info{margin-top:48px;display:flex;flex-direction:column;gap:18px}
.t25 .contact-info li{display:flex;gap:16px;align-items:flex-start;font-size:.92rem;color:#cfc9c1}
.t25 .contact-info li svg{flex:none;margin-top:4px;stroke:#e8a68f}
.t25 .contact-info li b{color:#fff;font-weight:500;margin-right:8px}
.t25 .cform{
  background:rgba(250,250,248,.04);
  border:1px solid rgba(233,229,223,.16);
  padding:clamp(26px,3.4vw,44px);
  backdrop-filter:blur(4px);
}
.t25 .cform h3{font-size:1.1rem;font-weight:450;color:#fff;letter-spacing:.06em;margin-bottom:8px}
.t25 .cform .form-note{font-size:.8rem;color:#948d84;margin-bottom:30px}
.t25 .f-row{display:grid;grid-template-columns:1fr 1fr;gap:18px;margin-bottom:18px}
.t25 .f-field{display:flex;flex-direction:column;gap:8px}
.t25 .f-field.full{grid-column:1/-1}
.t25 .f-field label{font-size:.74rem;font-weight:500;letter-spacing:.16em;color:#bcb5ac;text-transform:uppercase}
.t25 .f-field label .req{color:#e8a68f}
.t25 .f-field input,.t25 .f-field select,.t25 .f-field textarea{
  background:transparent;
  border:0;border-bottom:1px solid rgba(233,229,223,.28);
  padding:12px 2px;
  color:#fff;font-size:.95rem;font-weight:300;letter-spacing:.02em;
  border-radius:0;
  transition:border-color .3s ease;
  appearance:none;-webkit-appearance:none;
}
.t25 .f-field select{
  background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8' fill='none'%3E%3Cpath d='M1 1.5 6 6.5 11 1.5' stroke='%23bcb5ac' stroke-width='1.2'/%3E%3C/svg%3E");
  background-repeat:no-repeat;background-position:right 4px center;
  cursor:pointer;
}
.t25 .f-field select option{color:var(--ink);background:var(--bg)}
.t25 .f-field textarea{resize:vertical;min-height:96px;line-height:1.7}
.t25 .f-field input::placeholder,.t25 .f-field textarea::placeholder{color:#7d766d}
.t25 .f-field input:focus,.t25 .f-field select:focus,.t25 .f-field textarea:focus{outline:none;border-bottom-color:#e8a68f}
.t25 .f-agree{display:flex;align-items:center;gap:10px;margin:8px 0 28px;font-size:.78rem;color:#948d84}
.t25 .f-agree input{width:16px;height:16px;accent-color:var(--accent);cursor:pointer}
.t25 .f-agree a{text-decoration:underline;text-underline-offset:3px;color:#bcb5ac}
.t25 .f-submit{
  width:100%;
  background:var(--accent);color:#fff;
  font-size:.95rem;font-weight:500;letter-spacing:.14em;
  padding:18px;border-radius:2px;
  display:flex;align-items:center;justify-content:center;gap:12px;
  transition:background .3s ease,transform .3s var(--ease);
}
.t25 .f-submit:hover{background:#b8623f;transform:translateY(-2px)}
.t25 .form-done{text-align:center;padding:60px 20px}
.t25 .form-done .ok-ring{
  width:72px;height:72px;border-radius:50%;
  border:1px solid #e8a68f;margin:0 auto 26px;
  display:flex;align-items:center;justify-content:center;
}
.t25 .form-done h4{font-size:1.3rem;font-weight:300;color:#fff;margin-bottom:12px;letter-spacing:.04em}
.t25 .form-done p{font-size:.88rem;color:#bcb5ac;line-height:1.8}
@media (max-width:920px){
  .t25 .contact .container{grid-template-columns:1fr}
  .t25 .f-row{grid-template-columns:1fr}
}

/* ==========================================================
   FAQ
   ========================================================== */
.t25 .faq-list{max-width:820px;border-top:1px solid var(--line-strong)}
.t25 .faq-item{border-bottom:1px solid var(--line)}
.t25 .faq-q{
  width:100%;text-align:left;
  display:flex;align-items:baseline;gap:clamp(14px,2.6vw,28px);
  padding:clamp(20px,2.6vw,28px) 4px;
  transition:color .3s ease;
}
.t25 .faq-q .q-no{font-size:.72rem;letter-spacing:.2em;color:var(--ink-faint);flex:none;font-weight:500;transform:translateY(-1px)}
.t25 .faq-q .q-txt{flex:1;font-size:clamp(.98rem,1.6vw,1.12rem);font-weight:450;color:var(--ink);letter-spacing:.01em;line-height:1.5}
.t25 .faq-q .q-icon{
  flex:none;width:30px;height:30px;border-radius:50%;
  border:1px solid var(--line-strong);
  display:flex;align-items:center;justify-content:center;
  align-self:center;
  transition:transform .45s var(--ease),background .35s ease,border-color .35s ease;
}
.t25 .faq-q .q-icon svg{stroke:var(--ink-soft);transition:stroke .35s ease}
.t25 .faq-q:hover .q-txt{color:var(--accent)}
.t25 .faq-item.open .q-icon{transform:rotate(45deg);background:var(--accent);border-color:var(--accent)}
.t25 .faq-item.open .q-icon svg{stroke:#fff}
.t25 .faq-a{
  display:grid;grid-template-rows:0fr;
  transition:grid-template-rows .55s var(--ease);
}
.t25 .faq-item.open .faq-a{grid-template-rows:1fr}
.t25 .faq-a-wrap{overflow:hidden;min-height:0}
.t25 .faq-a-inner{
  padding:0 4px 30px calc(clamp(14px,2.6vw,28px) + 2.1em);
  font-size:.92rem;font-weight:350;line-height:1.85;color:var(--ink-soft);
  max-width:640px;
}
@media (max-width:560px){.t25 .faq-a-inner{padding-left:4px}}

/* ==========================================================
   Footer
   ========================================================== */
.t25 .site-footer{background:var(--bg);border-top:1px solid var(--line);padding:clamp(56px,8vw,90px) 0 40px}
.t25 .ft-top{display:grid;grid-template-columns:minmax(0,1.3fr) repeat(3,minmax(0,.7fr));gap:clamp(30px,4vw,60px);margin-bottom:clamp(44px,6vw,70px)}
.t25 .ft-brand .logo-ko{font-size:1.5rem;font-weight:250;letter-spacing:.42em;color:var(--ink);display:block;margin-bottom:6px}
.t25 .ft-brand .logo-en{font-size:.66rem;letter-spacing:.3em;color:var(--ink-faint);text-transform:uppercase;display:block;margin-bottom:22px}
.t25 .ft-brand p{font-size:.85rem;font-weight:350;max-width:300px;line-height:1.8}
.t25 .ft-col h4{font-size:.72rem;font-weight:600;letter-spacing:.24em;color:var(--ink-faint);text-transform:uppercase;margin-bottom:20px}
.t25 .ft-col ul{display:flex;flex-direction:column;gap:12px}
.t25 .ft-col a,.t25 .ft-col span{font-size:.88rem;font-weight:400;color:var(--ink-soft);transition:color .3s ease}
.t25 .ft-col a:hover{color:var(--accent)}
.t25 .ft-bottom{
  border-top:1px solid var(--line);padding-top:28px;
  display:flex;justify-content:space-between;align-items:center;gap:16px;flex-wrap:wrap;
}
.t25 .ft-bottom p{font-size:.76rem;color:var(--ink-faint);letter-spacing:.03em;line-height:1.8}
.t25 .ft-links{display:flex;gap:22px}
.t25 .ft-links a{font-size:.76rem;color:var(--ink-faint);letter-spacing:.04em}
.t25 .ft-links a:hover{color:var(--accent)}
@media (max-width:820px){.t25 .ft-top{grid-template-columns:1fr 1fr}}
@media (max-width:480px){.t25 .ft-top{grid-template-columns:1fr}}

/* 맨 위로 */
.t25 .to-top{
  position:fixed;right:26px;bottom:26px;z-index:90;
  width:48px;height:48px;border-radius:50%;
  background:var(--white);border:1px solid var(--line-strong);
  display:flex;align-items:center;justify-content:center;
  opacity:0;visibility:hidden;transform:translateY(10px);
  transition:opacity .4s ease,visibility .4s ease,transform .4s var(--ease),background .3s ease,border-color .3s ease;
  box-shadow:0 10px 26px rgba(38,34,30,.12);
}
.t25 .to-top svg{stroke:var(--ink)}
.t25 .to-top.show{opacity:1;visibility:visible;transform:none}
.t25 .to-top:hover{background:var(--accent);border-color:var(--accent)}
.t25 .to-top:hover svg{stroke:#fff}
`

/* ==========================================================
   콘텐츠 데이터
   ========================================================== */
const NAV_LINKS = [
  { id: 't25-services', ko: '서비스', en: 'Services' },
  { id: 't25-portfolio', ko: '포트폴리오', en: 'Portfolio' },
  { id: 't25-process', ko: '프로세스', en: 'Process' },
  { id: 't25-designers', ko: '디자이너', en: 'Designers' },
  { id: 't25-faq', ko: 'FAQ', en: 'FAQ' },
]

const SERVICES = [
  {
    no: '01',
    title: '주거 공간',
    en: 'Residential',
    desc: '아파트·단독주택·빌라의 전체 리노베이션. 가족의 생활 패턴을 실측 단계부터 기록해 동선과 수납을 다시 설계합니다.',
    items: ['구조 변경 · 확장 설계', '맞춤 가구 제작', '조명 · 마감재 큐레이션'],
    icon: (
      <svg width="52" height="52" viewBox="0 0 52 52" fill="none" strokeWidth="1.2" aria-hidden="true">
        <path d="M8 24 26 9l18 15" /><path d="M13 21v22h26V21" /><path d="M22 43V31h8v12" />
      </svg>
    ),
  },
  {
    no: '02',
    title: '상업 공간',
    en: 'Commercial',
    desc: '카페·오피스·리테일. 브랜드의 언어를 공간의 재료와 조도로 번역해 머무는 시간이 곧 브랜딩이 되도록 만듭니다.',
    items: ['브랜드 공간 컨설팅', '파사드 · 사인 디자인', '운영 동선 최적화'],
    icon: (
      <svg width="52" height="52" viewBox="0 0 52 52" fill="none" strokeWidth="1.2" aria-hidden="true">
        <rect x="9" y="14" width="34" height="29" /><path d="M9 22h34M17 22v21M9 14l4-6h26l4 6" /><circle cx="30" cy="32" r="3.5" />
      </svg>
    ),
  },
  {
    no: '03',
    title: '홈 스타일링',
    en: 'Styling',
    desc: '공사 없이 가구·패브릭·조명·아트월 구성만으로 분위기를 바꾸는 원데이 스타일링. 이사·홈스테이징에 적합합니다.',
    items: ['가구 · 소품 셀렉션', '이사 후 정리 스타일링', '매매용 홈스테이징'],
    icon: (
      <svg width="52" height="52" viewBox="0 0 52 52" fill="none" strokeWidth="1.2" aria-hidden="true">
        <path d="M10 40h32" /><path d="M14 40V26a6 6 0 0 1 6-6h12a6 6 0 0 1 6 6v14" /><path d="M14 30h24" /><path d="M17 40v4M35 40v4" /><path d="M26 20v-8m0 0c3 0 5-2 5-5-3 0-5 2-5 5Z" />
      </svg>
    ),
  },
  {
    no: '04',
    title: '부분 시공',
    en: 'Partial Reno',
    desc: '주방·욕실·현관 등 한 공간만 집중적으로. 전체 톤과 이어지도록 기존 마감과의 연결부까지 설계에 포함합니다.',
    items: ['주방 · 욕실 리모델링', '중문 · 현관 개선', '도장 · 필름 · 바닥재'],
    icon: (
      <svg width="52" height="52" viewBox="0 0 52 52" fill="none" strokeWidth="1.2" aria-hidden="true">
        <path d="M10 42V14h22v28" /><path d="M32 22h10v20H10" /><path d="M16 20h5M16 27h5M16 34h5" /><circle cx="37" cy="32" r="2.5" />
      </svg>
    ),
  },
]

const STATS = [
  { target: 486, suffix: '건', label: '누적 시공 프로젝트', sub: '2013년 이후 주거 312 · 상업 174' },
  { target: 12, suffix: '년', label: '평균 파트너 시공팀 경력', sub: '목공 · 설비 · 전기 전속 협력' },
  { target: 98, suffix: '%', label: '재의뢰 · 지인 소개 비율', sub: '최근 3년 계약 기준' },
  { target: 24, suffix: '개월', label: '무상 AS 보증 기간', sub: '하자보수 전담팀 48시간 내 방문' },
]

const PORTFOLIO = [
  {
    aria: '성수 34평 아파트 비포 애프터',
    labels: ['아파트', '34평'],
    hl: '웜 미니멀',
    title: '성수 W 레지던스 — 거실을 서재처럼',
    desc: 'TV를 치우고 6m 벽면 서가를 세웠습니다. 낮은 조도의 간접광과 오크 원목이 하루의 속도를 늦춥니다.',
    delay: null,
    after: (
      <svg viewBox="0 0 400 310" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          <linearGradient id="t25af1" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#f6ede6" /><stop offset=".55" stopColor="#e8cfc0" /><stop offset="1" stopColor="#c98a6d" />
          </linearGradient>
        </defs>
        <rect width="400" height="310" fill="url(#t25af1)" />
        <rect x="0" y="238" width="400" height="72" fill="#b06a4d" opacity=".5" />
        <path d="M60 238V150a8 8 0 0 1 8-8h96a8 8 0 0 1 8 8v88" fill="none" stroke="#8c4430" strokeWidth="2" />
        <path d="M48 238v-58h16m92 58v-58h16M60 196h112" fill="none" stroke="#8c4430" strokeWidth="2" />
        <circle cx="300" cy="86" r="26" fill="none" stroke="#8c4430" strokeWidth="1.6" />
        <path d="M300 112v56M282 168h36" stroke="#8c4430" strokeWidth="1.6" />
        <path d="M232 238v-70h84v70" fill="none" stroke="#8c4430" strokeWidth="1.8" />
      </svg>
    ),
    before: (
      <svg viewBox="0 0 400 310" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          <linearGradient id="t25bf1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#d4d2cc" /><stop offset="1" stopColor="#a9a6a0" /></linearGradient>
          <pattern id="t25hz1" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="10" stroke="#8f8c86" strokeWidth="1" /></pattern>
        </defs>
        <rect width="400" height="310" fill="url(#t25bf1)" />
        <rect width="400" height="310" fill="url(#t25hz1)" opacity=".35" />
        <rect x="40" y="60" width="120" height="150" fill="none" stroke="#76736d" strokeWidth="2" strokeDasharray="6 6" />
        <path d="M0 250h400" stroke="#76736d" strokeWidth="2" />
      </svg>
    ),
  },
  {
    aria: '연희동 카페 비포 애프터',
    labels: ['카페', '28평'],
    hl: '테라코타 아치',
    title: '연희 클레이 커피 — 흙의 톤으로',
    desc: '낡은 세탁소를 아치 개구부 두 개로 나눴습니다. 라임 미장 벽과 테라코타 타일이 커피의 온도를 대신 말합니다.',
    delay: '1',
    after: (
      <svg viewBox="0 0 400 310" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          <linearGradient id="t25af2" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#f2efe7" /><stop offset=".6" stopColor="#d9d3c2" /><stop offset="1" stopColor="#a5533a" />
          </linearGradient>
        </defs>
        <rect width="400" height="310" fill="url(#t25af2)" />
        <path d="M0 220h400" stroke="#8c4430" strokeWidth="2" />
        <path d="M70 220v-90a30 30 0 0 1 60 0v90M250 220v-90a30 30 0 0 1 60 0v90" fill="none" stroke="#8c4430" strokeWidth="2" />
        <circle cx="200" cy="70" r="16" fill="none" stroke="#8c4430" strokeWidth="1.6" />
        <path d="M200 30v24" stroke="#8c4430" strokeWidth="1.6" />
        <rect x="160" y="180" width="80" height="40" fill="#8c4430" opacity=".28" />
      </svg>
    ),
    before: (
      <svg viewBox="0 0 400 310" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          <linearGradient id="t25bf2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ccc9c3" /><stop offset="1" stopColor="#9d9a94" /></linearGradient>
          <pattern id="t25hz2" width="14" height="14" patternUnits="userSpaceOnUse"><path d="M0 14 14 0" stroke="#87847e" strokeWidth="1" /></pattern>
        </defs>
        <rect width="400" height="310" fill="url(#t25bf2)" />
        <rect width="400" height="310" fill="url(#t25hz2)" opacity=".4" />
        <rect x="60" y="80" width="280" height="130" fill="none" stroke="#76736d" strokeWidth="2" strokeDasharray="8 6" />
        <path d="M60 145h280M200 80v130" stroke="#76736d" strokeWidth="1" strokeDasharray="4 6" />
      </svg>
    ),
  },
  {
    aria: '판교 25평 아파트 비포 애프터',
    labels: ['아파트', '25평'],
    hl: '소프트 커브',
    title: '판교 H 하우스 — 신혼의 첫 리듬',
    desc: '주방과 거실 사이 벽을 허물고 곡선 아일랜드를 두었습니다. 두 사람이 마주 서는 자리가 집의 중심이 됩니다.',
    delay: '2',
    after: (
      <svg viewBox="0 0 400 310" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          <linearGradient id="t25af3" x1="0" y1="0" x2="1" y2=".9">
            <stop offset="0" stopColor="#faf7f0" /><stop offset=".55" stopColor="#ead9cd" /><stop offset="1" stopColor="#b86a4b" />
          </linearGradient>
        </defs>
        <rect width="400" height="310" fill="url(#t25af3)" />
        <rect x="50" y="150" width="180" height="60" rx="12" fill="none" stroke="#8c4430" strokeWidth="2" />
        <path d="M50 178h180M70 210v30M210 210v30M50 162v-26a10 10 0 0 1 10-10h160a10 10 0 0 1 10 10v26" fill="none" stroke="#8c4430" strokeWidth="2" />
        <circle cx="310" cy="90" r="30" fill="#8c4430" opacity=".22" />
        <path d="M310 124v70m-22 0h44" stroke="#8c4430" strokeWidth="1.8" fill="none" />
        <path d="M0 262h400" stroke="#8c4430" strokeWidth="1.4" opacity=".6" />
      </svg>
    ),
    before: (
      <svg viewBox="0 0 400 310" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          <linearGradient id="t25bf3" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#d7d5cf" /><stop offset="1" stopColor="#a3a09a" /></linearGradient>
          <pattern id="t25hz3" width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(-45)"><line x1="0" y1="0" x2="0" y2="12" stroke="#8b8882" strokeWidth="1" /></pattern>
        </defs>
        <rect width="400" height="310" fill="url(#t25bf3)" />
        <rect width="400" height="310" fill="url(#t25hz3)" opacity=".35" />
        <rect x="70" y="70" width="110" height="170" fill="none" stroke="#76736d" strokeWidth="2" strokeDasharray="6 6" />
        <rect x="220" y="70" width="110" height="80" fill="none" stroke="#76736d" strokeWidth="2" strokeDasharray="6 6" />
      </svg>
    ),
  },
  {
    aria: '을지로 오피스 비포 애프터',
    labels: ['오피스', '72평'],
    hl: '라이트 그리드',
    title: '을지로 P 오피스 — 집중과 환기의 격자',
    desc: '파티션 대신 유리 격자 프레임으로 시선은 열고 소리는 닫았습니다. 회의실 세 칸이 리듬을 만듭니다.',
    delay: null,
    after: (
      <svg viewBox="0 0 400 310" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          <linearGradient id="t25af4" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#f4f2ec" /><stop offset=".5" stopColor="#ddd6c8" /><stop offset="1" stopColor="#96543c" />
          </linearGradient>
        </defs>
        <rect width="400" height="310" fill="url(#t25af4)" />
        <path d="M40 60h90v190H40zM155 60h90v190h-90zM270 60h90v190h-90z" fill="none" stroke="#8c4430" strokeWidth="1.8" />
        <path d="M40 108h90M155 108h90M270 108h90" stroke="#8c4430" strokeWidth="1.2" />
        <rect x="176" y="150" width="48" height="60" fill="#8c4430" opacity=".24" />
        <circle cx="85" cy="180" r="20" fill="none" stroke="#8c4430" strokeWidth="1.4" />
      </svg>
    ),
    before: (
      <svg viewBox="0 0 400 310" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          <linearGradient id="t25bf4" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#d0cec8" /><stop offset="1" stopColor="#9b9892" /></linearGradient>
          <pattern id="t25hz4" width="16" height="16" patternUnits="userSpaceOnUse"><rect width="8" height="8" fill="#8f8c86" opacity=".25" /><rect x="8" y="8" width="8" height="8" fill="#8f8c86" opacity=".25" /></pattern>
        </defs>
        <rect width="400" height="310" fill="url(#t25bf4)" />
        <rect width="400" height="310" fill="url(#t25hz4)" />
        <path d="M0 90h400M0 170h400M0 250h400" stroke="#76736d" strokeWidth="1.6" strokeDasharray="10 8" />
      </svg>
    ),
  },
  {
    aria: '제주 스테이 비포 애프터',
    labels: ['스테이', '19평'],
    hl: '제주 돌담 톤',
    title: '제주 무해 스테이 — 창이 액자가 되는 집',
    desc: '돌창고의 낮은 천장을 살리고 남향 창 하나만 크게 냈습니다. 계절이 바뀔 때마다 그림이 바뀝니다.',
    delay: '1',
    after: (
      <svg viewBox="0 0 400 310" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          <linearGradient id="t25af5" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#f7f3ea" /><stop offset=".5" stopColor="#e4d4c4" /><stop offset="1" stopColor="#a45a3e" />
          </linearGradient>
        </defs>
        <rect width="400" height="310" fill="url(#t25af5)" />
        <path d="M0 210h400" stroke="#8c4430" strokeWidth="2" />
        <path d="M120 210 200 90l80 120" fill="none" stroke="#8c4430" strokeWidth="2" />
        <path d="M160 210v-52h80v52" fill="none" stroke="#8c4430" strokeWidth="1.6" />
        <circle cx="322" cy="72" r="22" fill="#8c4430" opacity=".26" />
        <path d="M40 210c20-16 44-16 64 0" fill="none" stroke="#8c4430" strokeWidth="1.4" />
      </svg>
    ),
    before: (
      <svg viewBox="0 0 400 310" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          <linearGradient id="t25bf5" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#d2d0ca" /><stop offset="1" stopColor="#a09d97" /></linearGradient>
          <pattern id="t25hz5" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(30)"><line x1="0" y1="0" x2="0" y2="9" stroke="#8b8882" strokeWidth="1" /></pattern>
        </defs>
        <rect width="400" height="310" fill="url(#t25bf5)" />
        <rect width="400" height="310" fill="url(#t25hz5)" opacity=".4" />
        <path d="M120 240 200 120l80 120z" fill="none" stroke="#76736d" strokeWidth="2" strokeDasharray="7 7" />
      </svg>
    ),
  },
  {
    aria: '한남동 빌라 비포 애프터',
    labels: ['빌라', '42평'],
    hl: '갤러리 화이트',
    title: '한남 O 빌라 — 컬렉션을 위한 여백',
    desc: '수집한 가구와 그림이 주인공이 되도록 벽과 바닥은 세 가지 백색으로만. 조명 레일이 유일한 장식입니다.',
    delay: '2',
    after: (
      <svg viewBox="0 0 400 310" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          <linearGradient id="t25af6" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#f5f1e9" /><stop offset=".55" stopColor="#e0cdbd" /><stop offset="1" stopColor="#8f4b34" />
          </linearGradient>
        </defs>
        <rect width="400" height="310" fill="url(#t25af6)" />
        <path d="M60 250V80m0 0c60 0 60 40 0 40m0 0c80 0 80 50 0 50" fill="none" stroke="#8c4430" strokeWidth="2" />
        <rect x="180" y="120" width="150" height="90" rx="45" fill="none" stroke="#8c4430" strokeWidth="2" />
        <path d="M205 250v-24m100 24v-24" stroke="#8c4430" strokeWidth="1.8" />
        <path d="M0 250h400" stroke="#8c4430" strokeWidth="1.6" />
        <circle cx="255" cy="70" r="12" fill="#8c4430" opacity=".3" />
      </svg>
    ),
    before: (
      <svg viewBox="0 0 400 310" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          <linearGradient id="t25bf6" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#d5d3cd" /><stop offset="1" stopColor="#a29f99" /></linearGradient>
          <pattern id="t25hz6" width="12" height="12" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.1" fill="#8b8882" /></pattern>
        </defs>
        <rect width="400" height="310" fill="url(#t25bf6)" />
        <rect width="400" height="310" fill="url(#t25hz6)" opacity=".5" />
        <rect x="90" y="70" width="220" height="150" fill="none" stroke="#76736d" strokeWidth="2" strokeDasharray="6 8" />
        <path d="M90 145h220" stroke="#76736d" strokeWidth="1.2" strokeDasharray="4 6" />
      </svg>
    ),
  },
]

const STEPS = [
  { no: '01', title: '상담', en: 'Consulting', desc: '라이프스타일 인터뷰와 레퍼런스 정리. 예산의 상한과 우선순위를 먼저 합의합니다.', chip: '방문 · 무료' },
  { no: '02', title: '실측', en: 'Survey', desc: '레이저 실측과 배관·전기 상태 점검. 숨은 하자를 계약 전에 모두 문서화합니다.', chip: '1일 소요' },
  { no: '03', title: '디자인', en: 'Design', desc: '공간 설계 · 3D 시안 · 마감재 보드 제안. 수정 2회가 기본으로 포함됩니다.', chip: '2–3주' },
  { no: '04', title: '시공', en: 'Construction', desc: '전속 시공팀 진행, 주 2회 현장 리포트 발송. 공정표 그대로, 추가 견적 없이.', chip: '4–8주' },
  { no: '05', title: 'AS', en: 'After Service', desc: '준공 후 24개월 무상 보증. 하자 접수 시 48시간 내 전담팀이 방문합니다.', chip: '24개월 보증' },
]

const DESIGNERS = [
  {
    name: '서이현',
    role: 'Founder · Design Director',
    desc: '“설계는 결국 그 사람의 하루를 편드는 일이에요.” 주거 공간의 동선과 수납 설계를 총괄합니다.',
    career: ['홍익대 실내건축 · 前 글로벌 설계사 7년', '2023 코리아 디자인 어워드 리빙 부문', '담당: 주거 리노베이션 전체'],
    avatar: (
      <svg viewBox="0 0 96 96"><rect width="96" height="96" fill="#f4e6df" /><circle cx="48" cy="38" r="16" fill="none" stroke="#a5533a" strokeWidth="1.6" /><path d="M20 88c4-20 15-28 28-28s24 8 28 28" fill="none" stroke="#a5533a" strokeWidth="1.6" /></svg>
    ),
  },
  {
    name: '김도윤',
    role: 'Commercial Lead',
    desc: '브랜드 전략서부터 읽고 도면을 그립니다. 카페 42곳, 오피스 31곳의 공간 언어를 만들었습니다.',
    career: ['국민대 공간디자인 · F&B 브랜딩 스튜디오 출신', '연희 클레이 커피 · 을지로 P 오피스 담당', '담당: 상업 공간 · 파사드'],
    avatar: (
      <svg viewBox="0 0 96 96"><rect width="96" height="96" fill="#eceae4" /><circle cx="48" cy="38" r="16" fill="none" stroke="#57504a" strokeWidth="1.6" /><path d="M20 88c4-20 15-28 28-28s24 8 28 28" fill="none" stroke="#57504a" strokeWidth="1.6" /><path d="M34 30h28" stroke="#a5533a" strokeWidth="1.6" /></svg>
    ),
  },
  {
    name: '박세인',
    role: 'Styling Director',
    desc: '마지막 10%가 공간의 인상을 결정합니다. 조명 온도와 패브릭 결까지 손끝으로 마무리합니다.',
    career: ['런던 첼시 예술대 텍스타일 전공', '리빙 매거진 스타일링 협업 60회+', '담당: 홈 스타일링 · 홈스테이징'],
    avatar: (
      <svg viewBox="0 0 96 96"><rect width="96" height="96" fill="#f3f1ec" /><circle cx="48" cy="38" r="16" fill="none" stroke="#8c4430" strokeWidth="1.6" /><path d="M20 88c4-20 15-28 28-28s24 8 28 28" fill="none" stroke="#8c4430" strokeWidth="1.6" /><circle cx="48" cy="38" r="24" fill="none" stroke="#a5533a" strokeWidth="1" strokeDasharray="3 5" /></svg>
    ),
  },
]

const REVIEWS = [
  {
    quote: '공사 기간 내내 주 2회 사진과 함께 리포트가 왔어요. 추가 비용 얘기가 단 한 번도 없었다는 게 지금도 신기합니다. 입주 8개월째, 아침마다 거실 서가 앞에서 커피를 마셔요. 이 집에서 제일 좋아하는 자리예요.',
    who: '김민서 님',
    where: '성수 W 레지던스 · 34평 리노베이션',
  },
  {
    quote: '오픈 3개월 만에 "공간 보러 왔다"는 손님이 생겼습니다. 브랜드 미팅 때 저희 원두 이야기를 한 시간 넘게 들어주신 게 도면에 그대로 담겼어요. 매출 이전에, 저희가 이 가게를 더 좋아하게 됐습니다.',
    who: '이재원 님',
    where: '연희 클레이 커피 · 대표',
  },
  {
    quote: '반년 뒤 걸레받이 미세 들뜸으로 AS를 요청했는데, 이틀 만에 오셔서 다른 곳까지 점검하고 가셨어요. 공사보다 그 뒤가 더 중요하다는 걸 이 팀은 알고 있습니다. 부모님 댁도 여백에 맡겼어요.',
    who: '정하윤 님',
    where: '판교 H 하우스 · 25평 리노베이션',
  },
]

const FAQS = [
  {
    q: '상담과 견적은 정말 무료인가요?',
    a: '네. 방문 상담, 레이저 실측, 개략 견적까지 비용이 발생하지 않습니다. 3D 시안이 포함되는 상세 디자인 단계부터 설계비가 발생하며, 시공 계약 시 설계비 전액이 공사 금액에서 차감됩니다.',
  },
  {
    q: '공사 중 추가 비용이 생기지는 않나요?',
    a: '실측 단계에서 배관·전기·누수 등 숨은 하자를 먼저 점검해 계약 전에 견적에 반영합니다. 고객 요청으로 사양이 변경되는 경우를 제외하면, 계약 금액 그대로 준공하는 것이 여백의 원칙입니다. 최근 3년 추가 청구 발생률은 2% 미만입니다.',
  },
  {
    q: '거주 중인 집도 공사가 가능한가요?',
    a: '부분 시공(주방·욕실·도장 등)은 거주 중에도 구역을 나눠 진행할 수 있습니다. 다만 전체 리노베이션은 분진과 소음 때문에 비운 상태에서의 공사를 권장드리며, 필요 시 단기 거처와 이삿짐 보관 파트너를 연결해 드립니다.',
  },
  {
    q: '공사 기간은 보통 얼마나 걸리나요?',
    a: '30평대 아파트 전체 리노베이션 기준 시공 4–6주, 디자인 기간을 포함하면 총 7–9주입니다. 상업 공간은 규모에 따라 3–10주 사이이며, 계약 시 주 단위 공정표를 확정해 공유합니다. 공정표는 주 2회 현장 리포트로 함께 업데이트됩니다.',
  },
  {
    q: 'AS는 어디까지 보증되나요?',
    a: '준공일로부터 24개월간 시공 하자에 대해 무상 보증합니다. 도배 들뜸, 타일 크랙, 도장 박리, 설비 누수 등이 포함되며 하자 접수 후 48시간 내 전담팀이 방문합니다. 소모품 교체와 사용상 파손은 실비로 지원해 드립니다.',
  },
  {
    q: '지방 프로젝트도 진행하시나요?',
    a: '수도권은 전 지역, 그 외 지역은 프로젝트 규모에 따라 진행 여부를 결정합니다. 제주·부산·강릉의 스테이 프로젝트 경험이 있으며, 원거리 현장은 상주 감리와 일일 사진 리포트로 품질을 관리합니다. 상담 시 지역을 알려주시면 가능 여부를 바로 안내드립니다.',
  },
]

/* ==========================================================
   공용 소형 컴포넌트
   ========================================================== */
function ArrowIcon({ w = 16, h = 12 }) {
  return (
    <svg width={w} height={h} viewBox="0 0 16 12" fill="none" aria-hidden="true">
      <path d="M1 6h13M10 1.5 14.5 6 10 10.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  )
}

function SmallArrow() {
  return (
    <svg width="14" height="10" viewBox="0 0 14 10" fill="none" aria-hidden="true">
      <path d="M1 5h11M8.5 1.5 12 5 8.5 8.5" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  )
}

function Stars() {
  return (
    <div className="stars" aria-label="별점 5점 만점에 5점">
      {[0, 1, 2, 3, 4].map((i) => (
        <svg key={i} width="12" height="12" viewBox="0 0 12 12">
          <path d="M6 .8l1.6 3.3 3.6.5-2.6 2.5.6 3.6L6 9l-3.2 1.7.6-3.6L.8 4.6l3.6-.5z" />
        </svg>
      ))}
    </div>
  )
}

/* 실적 수치 카운트업 — IntersectionObserver 트리거 */
function CountUp({ target, suffix }) {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let raf = 0
    const run = () => {
      if (reduced) {
        el.textContent = target.toLocaleString('ko-KR')
        return
      }
      const duration = 1800
      let start = null
      const tick = (ts) => {
        if (start === null) start = ts
        const p = Math.min((ts - start) / duration, 1)
        const eased = 1 - Math.pow(1 - p, 4) /* easeOutQuart */
        el.textContent = Math.round(target * eased).toLocaleString('ko-KR')
        if (p < 1) raf = requestAnimationFrame(tick)
      }
      raf = requestAnimationFrame(tick)
    }
    if (!('IntersectionObserver' in window)) {
      el.textContent = target.toLocaleString('ko-KR')
      return
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            run()
            io.unobserve(el)
          }
        })
      },
      { threshold: 0.5 },
    )
    io.observe(el)
    return () => {
      io.disconnect()
      cancelAnimationFrame(raf)
    }
  }, [target])
  return (
    <span className="num">
      <span ref={ref}>0</span>
      <span className="suffix">{suffix}</span>
    </span>
  )
}

/* ==========================================================
   메인 컴포넌트
   ========================================================== */
export default function T25InteriorDesign() {
  const rootRef = useRef(null)
  const reducedRef = useRef(false)
  const [scrolled, setScrolled] = useState(false)
  const [showTop, setShowTop] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [openFaq, setOpenFaq] = useState(-1)
  const [formDone, setFormDone] = useState(false)
  const [form, setForm] = useState({ name: '', phone: '', spaceType: '', budget: '', message: '', agree: false })

  /* 헤더 스크롤 상태 & 맨 위로 버튼 + reduced-motion 감지 */
  useEffect(() => {
    reducedRef.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const onScroll = () => {
      const y = window.scrollY || document.documentElement.scrollTop
      setScrolled(y > 24)
      setShowTop(y > 700)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  /* IntersectionObserver 스크롤 등장 애니메이션 */
  useEffect(() => {
    const root = rootRef.current
    if (!root) return
    const targets = root.querySelectorAll('.reveal')
    if (!('IntersectionObserver' in window) || reducedRef.current) {
      targets.forEach((el) => el.classList.add('in'))
      return
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in')
            io.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.14, rootMargin: '0px 0px -6% 0px' },
    )
    targets.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  /* 모바일 메뉴 열림 시 배경 스크롤 잠금 + ESC 닫기 */
  useEffect(() => {
    if (!menuOpen) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e) => {
      if (e.key === 'Escape') setMenuOpen(false)
    }
    document.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prev
      document.removeEventListener('keydown', onKey)
    }
  }, [menuOpen])

  /* 부드러운 앵커 스크롤 (고정 헤더 오프셋 보정) */
  const scrollToId = (e, id) => {
    e.preventDefault()
    setMenuOpen(false)
    const target = rootRef.current && rootRef.current.querySelector('#' + id)
    if (!target) return
    const top = target.getBoundingClientRect().top + window.scrollY - 76
    window.scrollTo({ top, behavior: reducedRef.current ? 'auto' : 'smooth' })
  }

  const scrollToTop = (e) => {
    if (e) e.preventDefault()
    setMenuOpen(false)
    window.scrollTo({ top: 0, behavior: reducedRef.current ? 'auto' : 'smooth' })
  }

  /* 상담 폼 (데모 제출) */
  const setField = (key) => (e) => {
    const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value
    setForm((prev) => ({ ...prev, [key]: value }))
  }
  const onSubmit = (e) => {
    e.preventDefault()
    if (!form.name.trim() || !form.phone.trim() || !form.spaceType) return
    if (!form.agree) {
      window.alert('개인정보 수집·이용에 동의해 주세요.')
      return
    }
    /* 실제 서비스에서는 이 지점에서 fetch()로 서버에 전송합니다. */
    setFormDone(true)
  }

  return (
    <div className="t25" ref={rootRef}>
      <style>{CSS}</style>

      {/* ============ Header ============ */}
      <header className={'site-header' + (scrolled ? ' scrolled' : '')}>
        <div className="nav-inner">
          <a href="#t25-top" className="brand" aria-label="스튜디오 여백 홈으로" onClick={scrollToTop}>
            <span className="logo-ko">여백</span>
            <span className="logo-en">Studio Yeobaek</span>
          </a>
          <nav className="gnb" aria-label="주요 메뉴">
            {NAV_LINKS.map((l) => (
              <a key={l.id} href={'#' + l.id} onClick={(e) => scrollToId(e, l.id)}>
                {l.ko}
              </a>
            ))}
          </nav>
          <a href="#t25-contact" className="nav-cta" onClick={(e) => scrollToId(e, 't25-contact')}>
            무료 상담 신청
          </a>
          <button
            className="hamburger"
            aria-expanded={menuOpen}
            aria-controls="t25-mobile-menu"
            aria-label={menuOpen ? '메뉴 닫기' : '메뉴 열기'}
            onClick={() => setMenuOpen((v) => !v)}
          >
            <span /><span /><span />
          </button>
        </div>
      </header>

      {/* 모바일 메뉴 */}
      <div className={'mobile-menu' + (menuOpen ? ' open' : '')} id="t25-mobile-menu" aria-hidden={!menuOpen}>
        <nav aria-label="모바일 메뉴">
          {NAV_LINKS.map((l) => (
            <a key={l.id} href={'#' + l.id} onClick={(e) => scrollToId(e, l.id)}>
              {l.ko === 'FAQ' ? '자주 묻는 질문' : l.ko} <small>{l.en}</small>
            </a>
          ))}
          <a href="#t25-contact" onClick={(e) => scrollToId(e, 't25-contact')}>
            상담 신청 <small>Contact</small>
          </a>
        </nav>
        <p className="mm-foot">서울 성동구 연무장길 41, 3F · 02-6403-1104</p>
      </div>

      <main id="t25-top">
        {/* ============ Hero ============ */}
        <section className="hero" aria-label="스튜디오 소개">
          <div className="container hero-grid">
            <div className="hero-copy">
              <span className="eyebrow">Interior Design Studio</span>
              <h1 className="display">
                채우기 전에,
                <br />
                먼저 <strong>비웁니다</strong>
              </h1>
              <p className="hero-lead">
                스튜디오 여백은 공간의 소음을 걷어내는 일부터 시작합니다. 빛의 방향, 동선의 리듬, 손끝에 닿는 재료의
                온도 — 꼭 필요한 것만 남긴 공간은 사는 사람을 닮아갑니다.
              </p>
              <div className="hero-actions">
                <a href="#t25-contact" className="btn-primary" onClick={(e) => scrollToId(e, 't25-contact')}>
                  무료 방문 상담
                  <ArrowIcon />
                </a>
                <a href="#t25-portfolio" className="btn-ghost" onClick={(e) => scrollToId(e, 't25-portfolio')}>
                  프로젝트 둘러보기
                </a>
              </div>
              <div className="hero-meta">
                <div><b>2013 —</b><span>SINCE</span></div>
                <div><b>486건</b><span>누적 시공</span></div>
                <div><b>4.9 / 5.0</b><span>고객 만족도</span></div>
              </div>
            </div>

            <div className="hero-visual reveal" data-delay="2">
              <div className="plan-frame">
                <svg className="plan-svg" viewBox="0 0 440 340" role="img" aria-label="아파트 평면도 라인 드로잉">
                  {/* 존 */}
                  <rect className="zone" x="24" y="24" width="240" height="180" />
                  <rect className="zone-accent" x="264" y="24" width="152" height="120" />
                  <rect className="zone" x="264" y="144" width="152" height="172" />
                  <rect className="zone" x="24" y="204" width="130" height="112" />
                  {/* 외벽 */}
                  <path className="wall" d="M24 24H416V316H24V24Z" />
                  {/* 내벽 */}
                  <path className="wall" d="M264 24V96M264 128V316" />
                  <path className="wall" d="M24 204H100M132 204H264" />
                  <path className="wall" d="M264 144H340M372 144H416" />
                  <path className="wall" d="M154 204V260M154 288V316" />
                  {/* 문 스윙 */}
                  <path className="thin" d="M264 96a32 32 0 0 1 32 32M100 204a32 32 0 0 1 32-32M340 144a32 32 0 0 1 32 32M154 260a28 28 0 0 1 28 28" />
                  {/* 거실: 소파 + 테이블 + 러그 */}
                  <rect className="furn" x="52" y="64" width="118" height="34" rx="6" />
                  <rect className="furn" x="52" y="106" width="30" height="52" rx="6" />
                  <rect className="furn" x="112" y="118" width="52" height="30" rx="2" />
                  <ellipse className="furn" cx="138" cy="133" rx="76" ry="46" strokeDasharray="3 5" />
                  <rect className="furn" x="196" y="52" width="46" height="10" />
                  {/* 침실: 침대 + 협탁 */}
                  <rect className="furn" x="288" y="40" width="72" height="88" rx="3" />
                  <line className="furn" x1="288" y1="64" x2="360" y2="64" />
                  <rect className="furn" x="368" y="40" width="24" height="22" />
                  {/* 주방: 아일랜드 + 싱크 */}
                  <rect className="furn" x="284" y="170" width="112" height="26" />
                  <rect className="furn" x="284" y="256" width="70" height="34" rx="3" />
                  <circle className="furn" cx="376" cy="184" r="7" />
                  <circle className="furn" cx="356" cy="184" r="7" />
                  {/* 서재: 책상 + 의자 */}
                  <rect className="furn" x="44" y="236" width="72" height="22" />
                  <circle className="furn" cx="80" cy="278" r="11" />
                  {/* 치수선 */}
                  <path className="thin" d="M24 330h392M24 326v8M416 326v8" />
                  <path className="thin" d="M430 24v292M426 24h8M426 316h8" />
                  {/* 라벨 */}
                  <text x="40" y="46">LIVING</text>
                  <text x="280" y="90">BED</text>
                  <text x="280" y="222">KITCHEN</text>
                  <text x="40" y="226">STUDY</text>
                  <text x="196" y="336" fill="#8a827a">11,400</text>
                </svg>
              </div>
              <div className="hero-chip">
                <span className="dot" aria-hidden="true" />
                <p>
                  <b>이번 주 상담 가능</b>실측 · 견적까지 무료로 진행됩니다
                </p>
              </div>
            </div>
          </div>
          <span className="scroll-hint" aria-hidden="true">SCROLL</span>
        </section>

        {/* ============ Philosophy ============ */}
        <section className="philosophy" aria-label="디자인 철학">
          <div className="container">
            <p className="phil-quote reveal">
              “좋은 공간은 말이 없습니다.
              <br />
              대신 <span>사는 사람의 하루</span>가
              <br />
              조용히 흐르게 둡니다.”
            </p>
            <div className="phil-body reveal" data-delay="1">
              <p>
                여백은 2013년, 성수동의 작은 작업실에서 시작했습니다. 유행하는 스타일을 얹기보다 그 집에 사는 사람의
                습관을 관찰하는 것 — 아침에 커피를 내리는 자리, 아이가 숙제를 펼치는 식탁, 밤에 조도를 낮추고 앉는
                구석. 우리는 그 장면들에서 도면을 시작합니다.
              </p>
              <p>
                설계와 시공, 스타일링까지 한 팀이 끝까지 책임지기에 도면 위의 감도가 현장에서 흐트러지지 않습니다.
                지난 12년, 486개의 공간이 그렇게 완성되었습니다.
              </p>
              <div className="phil-sign">
                <svg width="54" height="30" viewBox="0 0 54 30" fill="none" aria-hidden="true">
                  <path d="M4 24C10 8 16 4 20 8s-2 14 4 14 8-16 14-16 4 18 12 12" stroke="#a5533a" strokeWidth="1.3" strokeLinecap="round" />
                </svg>
                <small>대표 디자이너 서이현 · STUDIO YEOBAEK</small>
              </div>
            </div>
          </div>
        </section>

        {/* ============ Services ============ */}
        <section id="t25-services" aria-label="서비스">
          <div className="container">
            <div className="sec-head reveal">
              <span className="eyebrow">Services</span>
              <h2 className="sec-title">
                공간의 쓰임에 따라,
                <br />
                필요한 만큼만 <em>정확하게</em>
              </h2>
              <p className="sec-desc">
                전체 리노베이션부터 부분 스타일링까지. 예산과 목적에 맞는 네 가지 방식으로 제안합니다.
              </p>
            </div>
            <div className="services-grid">
              {SERVICES.map((s, i) => (
                <article key={s.no} className="svc reveal" data-delay={i > 0 ? String(i) : undefined}>
                  <span className="svc-no">{s.no}</span>
                  <div className="svc-icon">{s.icon}</div>
                  <h3>{s.title}</h3>
                  <span className="svc-en">{s.en}</span>
                  <p>{s.desc}</p>
                  <ul>
                    {s.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ============ Stats ============ */}
        <section className="stats" aria-label="주요 실적">
          <div className="container">
            {STATS.map((st, i) => (
              <div key={st.label} className="stat reveal" data-delay={i > 0 ? String(i) : undefined}>
                <CountUp target={st.target} suffix={st.suffix} />
                <p className="label">{st.label}</p>
                <p className="sub">{st.sub}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ============ Portfolio ============ */}
        <section id="t25-portfolio" className="portfolio" aria-label="포트폴리오">
          <div className="container">
            <div className="sec-head reveal">
              <span className="eyebrow">Portfolio</span>
              <h2 className="sec-title">
                비포에서 애프터로,
                <br />
                공간이 <em>숨을 고르는</em> 과정
              </h2>
              <p className="sec-desc">
                카드 위에 마우스를 올리면 완성된 공간이 드러납니다. 왼쪽은 시공 전, 오른쪽은 시공 후의 톤입니다.
              </p>
            </div>

            <div className="pf-grid">
              {PORTFOLIO.map((p) => (
                <article key={p.title} className="pf-card reveal" data-delay={p.delay || undefined}>
                  <div className="ba" aria-label={p.aria}>
                    <div className="after-layer">{p.after}</div>
                    <div className="before-layer">{p.before}</div>
                    <span className="divider" aria-hidden="true" />
                    <span className="tag-ba tag-before">BEFORE</span>
                    <span className="tag-ba tag-after">AFTER</span>
                  </div>
                  <div className="pf-body">
                    <div className="pf-labels">
                      {p.labels.map((l) => (
                        <span key={l}>{l}</span>
                      ))}
                      <span className="hl">{p.hl}</span>
                    </div>
                    <h3>{p.title}</h3>
                    <p>{p.desc}</p>
                    <span className="pf-more">
                      VIEW PROJECT
                      <SmallArrow />
                    </span>
                  </div>
                </article>
              ))}
            </div>

            <div className="pf-note reveal">
              <p>* 위 그래픽은 실제 프로젝트의 공간 구성을 추상화한 다이어그램입니다. 전체 시공 기록은 상담 시 열람하실 수 있습니다.</p>
              <a href="#t25-contact" className="btn-ghost" onClick={(e) => scrollToId(e, 't25-contact')}>
                전체 포트폴리오 요청하기
              </a>
            </div>
          </div>
        </section>

        {/* ============ Process ============ */}
        <section id="t25-process" className="process" aria-label="시공 프로세스">
          <div className="container">
            <div className="sec-head reveal">
              <span className="eyebrow">Process</span>
              <h2 className="sec-title">
                상담에서 AS까지,
                <br />
                하나의 <em>호흡</em>으로
              </h2>
              <p className="sec-desc">
                모든 단계의 담당자가 같은 도면을 봅니다. 중간에서 말이 바뀌는 일이 없도록, 여백은 다섯 단계를 한 팀이
                끝까지 책임집니다.
              </p>
            </div>
            <ol className="steps">
              {STEPS.map((st, i) => (
                <li key={st.no} className="step reveal" data-delay={i > 0 ? String(i) : undefined}>
                  <span className="bullet">{st.no}</span>
                  <h3>{st.title}</h3>
                  <span className="step-en">{st.en}</span>
                  <p>{st.desc}</p>
                  <span className="dur-chip">{st.chip}</span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ============ Designers ============ */}
        <section id="t25-designers" aria-label="디자이너 소개">
          <div className="container">
            <div className="sec-head reveal">
              <span className="eyebrow">Designers</span>
              <h2 className="sec-title">
                도면 뒤에 있는 <em>사람들</em>
              </h2>
              <p className="sec-desc">
                여백의 디자이너는 담당 프로젝트를 준공까지 직접 지킵니다. 상담에서 만난 사람이 현장에도 있습니다.
              </p>
            </div>
            <div className="designers-grid">
              {DESIGNERS.map((d, i) => (
                <article key={d.name} className="dsg reveal" data-delay={i > 0 ? String(i) : undefined}>
                  <div className="avatar" aria-hidden="true">{d.avatar}</div>
                  <h3>{d.name}</h3>
                  <span className="role">{d.role}</span>
                  <p>{d.desc}</p>
                  <ul className="career">
                    {d.career.map((c) => (
                      <li key={c}>{c}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ============ Reviews ============ */}
        <section className="reviews" aria-label="고객 후기">
          <div className="container">
            <div className="sec-head reveal">
              <span className="eyebrow">Reviews</span>
              <h2 className="sec-title">
                먼저 살아본 사람들의 <em>문장</em>
              </h2>
            </div>
            <div className="rv-grid">
              {REVIEWS.map((r, i) => (
                <article key={r.who} className="rv reveal" data-delay={i > 0 ? String(i) : undefined}>
                  <span className="qmark" aria-hidden="true">“</span>
                  <blockquote>{r.quote}</blockquote>
                  <div className="rv-foot">
                    <div className="who">
                      <b>{r.who}</b>
                      <span>{r.where}</span>
                    </div>
                    <Stars />
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ============ Contact ============ */}
        <section id="t25-contact" className="contact" aria-label="상담 문의">
          <div className="container">
            <div className="contact-copy reveal">
              <span className="eyebrow">Contact</span>
              <h2>
                당신의 공간에도
                <br />
                <strong>여백</strong>이 필요하다면
              </h2>
              <p className="c-desc">
                도면 한 장, 사진 몇 장이면 충분합니다. 방문 상담과 실측, 개략 견적까지 비용 없이 진행됩니다. 영업일
                기준 24시간 내에 담당 디자이너가 직접 연락드립니다.
              </p>
              <ul className="contact-info">
                <li>
                  <svg width="18" height="18" viewBox="0 0 18 18" fill="none" strokeWidth="1.3" aria-hidden="true">
                    <path d="M3 3h4l1.5 4L6 9a12 12 0 0 0 3 3l2-2.5 4 1.5v4a1 1 0 0 1-1 1A13 13 0 0 1 2 4a1 1 0 0 1 1-1Z" />
                  </svg>
                  <span><b>전화</b>02-6403-1104 (평일 10:00–19:00)</span>
                </li>
                <li>
                  <svg width="18" height="18" viewBox="0 0 18 18" fill="none" strokeWidth="1.3" aria-hidden="true">
                    <rect x="2" y="4" width="14" height="11" rx="1" />
                    <path d="m2 5 7 5 7-5" />
                  </svg>
                  <span><b>메일</b>hello@yeobaek.studio</span>
                </li>
                <li>
                  <svg width="18" height="18" viewBox="0 0 18 18" fill="none" strokeWidth="1.3" aria-hidden="true">
                    <path d="M9 16s6-5.2 6-9.5A6 6 0 0 0 3 6.5C3 10.8 9 16 9 16Z" />
                    <circle cx="9" cy="6.6" r="2" />
                  </svg>
                  <span><b>쇼룸</b>서울 성동구 연무장길 41, 3F · 예약제</span>
                </li>
              </ul>
            </div>

            <div className="cform reveal" data-delay="1">
              {!formDone ? (
                <form onSubmit={onSubmit} noValidate>
                  <h3>무료 상담 신청</h3>
                  <p className="form-note">남겨주신 정보는 상담 목적 외에는 사용되지 않습니다.</p>
                  <div className="f-row">
                    <div className="f-field">
                      <label htmlFor="t25-f-name">이름 <span className="req">*</span></label>
                      <input
                        type="text"
                        id="t25-f-name"
                        placeholder="홍길동"
                        autoComplete="name"
                        required
                        value={form.name}
                        onChange={setField('name')}
                      />
                    </div>
                    <div className="f-field">
                      <label htmlFor="t25-f-phone">연락처 <span className="req">*</span></label>
                      <input
                        type="tel"
                        id="t25-f-phone"
                        placeholder="010-0000-0000"
                        autoComplete="tel"
                        required
                        value={form.phone}
                        onChange={setField('phone')}
                      />
                    </div>
                  </div>
                  <div className="f-row">
                    <div className="f-field">
                      <label htmlFor="t25-f-type">공간 유형 <span className="req">*</span></label>
                      <select id="t25-f-type" required value={form.spaceType} onChange={setField('spaceType')}>
                        <option value="" disabled>선택해 주세요</option>
                        <option value="apartment">아파트 · 주거</option>
                        <option value="house">단독주택 · 빌라</option>
                        <option value="cafe">카페 · F&amp;B</option>
                        <option value="office">오피스</option>
                        <option value="retail">리테일 · 쇼룸</option>
                        <option value="stay">스테이 · 숙박</option>
                        <option value="etc">기타</option>
                      </select>
                    </div>
                    <div className="f-field">
                      <label htmlFor="t25-f-budget">예상 예산</label>
                      <select id="t25-f-budget" value={form.budget} onChange={setField('budget')}>
                        <option value="" disabled>선택해 주세요</option>
                        <option value="u30">3,000만 원 미만</option>
                        <option value="30-50">3,000–5,000만 원</option>
                        <option value="50-80">5,000–8,000만 원</option>
                        <option value="80-120">8,000만–1억 2,000만 원</option>
                        <option value="o120">1억 2,000만 원 이상</option>
                        <option value="undecided">아직 미정</option>
                      </select>
                    </div>
                  </div>
                  <div className="f-row">
                    <div className="f-field full">
                      <label htmlFor="t25-f-msg">공간에 대해 들려주세요</label>
                      <textarea
                        id="t25-f-msg"
                        placeholder="위치, 평수, 입주 희망 시기, 바라는 분위기 등을 자유롭게 적어주세요."
                        value={form.message}
                        onChange={setField('message')}
                      />
                    </div>
                  </div>
                  <div className="f-agree">
                    <input type="checkbox" id="t25-f-agree" checked={form.agree} onChange={setField('agree')} required />
                    <label htmlFor="t25-f-agree">
                      <a href="#t25-contact" onClick={(e) => e.preventDefault()}>개인정보 수집·이용</a>에 동의합니다. (상담 목적, 6개월 보관)
                    </label>
                  </div>
                  <button type="submit" className="f-submit">
                    상담 신청하기
                    <ArrowIcon />
                  </button>
                </form>
              ) : (
                <div className="form-done" role="status">
                  <div className="ok-ring" aria-hidden="true">
                    <svg width="28" height="22" viewBox="0 0 28 22" fill="none">
                      <path d="M2 11.5 10 19.5 26 2.5" stroke="#e8a68f" strokeWidth="1.6" strokeLinecap="round" />
                    </svg>
                  </div>
                  <h4>신청이 접수되었습니다</h4>
                  <p>
                    영업일 기준 24시간 내에 담당 디자이너가
                    <br />
                    남겨주신 번호로 연락드리겠습니다.
                  </p>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* ============ FAQ ============ */}
        <section id="t25-faq" aria-label="자주 묻는 질문">
          <div className="container">
            <div className="sec-head reveal">
              <span className="eyebrow">FAQ</span>
              <h2 className="sec-title">
                자주 받는 <em>질문들</em>
              </h2>
            </div>
            <div className="faq-list reveal" data-delay="1">
              {FAQS.map((f, i) => (
                <div key={f.q} className={'faq-item' + (openFaq === i ? ' open' : '')}>
                  <button
                    className="faq-q"
                    aria-expanded={openFaq === i}
                    onClick={() => setOpenFaq((prev) => (prev === i ? -1 : i))}
                  >
                    <span className="q-no">Q{i + 1}</span>
                    <span className="q-txt">{f.q}</span>
                    <span className="q-icon" aria-hidden="true">
                      <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                        <path d="M6 1v10M1 6h10" strokeWidth="1.3" />
                      </svg>
                    </span>
                  </button>
                  <div className="faq-a">
                    <div className="faq-a-wrap">
                      <div className="faq-a-inner">{f.a}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* ============ Footer ============ */}
      <footer className="site-footer">
        <div className="container">
          <div className="ft-top">
            <div className="ft-brand">
              <span className="logo-ko">여백</span>
              <span className="logo-en">Studio Yeobaek — Interior Design</span>
              <p>
                채우기 전에 먼저 비우는 인테리어 디자인 스튜디오. 주거와 상업 공간의 설계·시공·스타일링을 한 팀이
                끝까지 책임집니다.
              </p>
            </div>
            <div className="ft-col">
              <h4>Services</h4>
              <ul>
                {['주거 공간', '상업 공간', '홈 스타일링', '부분 시공'].map((s) => (
                  <li key={s}>
                    <a href="#t25-services" onClick={(e) => scrollToId(e, 't25-services')}>{s}</a>
                  </li>
                ))}
              </ul>
            </div>
            <div className="ft-col">
              <h4>Studio</h4>
              <ul>
                <li><a href="#t25-portfolio" onClick={(e) => scrollToId(e, 't25-portfolio')}>포트폴리오</a></li>
                <li><a href="#t25-process" onClick={(e) => scrollToId(e, 't25-process')}>프로세스</a></li>
                <li><a href="#t25-designers" onClick={(e) => scrollToId(e, 't25-designers')}>디자이너</a></li>
                <li><a href="#t25-faq" onClick={(e) => scrollToId(e, 't25-faq')}>FAQ</a></li>
              </ul>
            </div>
            <div className="ft-col">
              <h4>Contact</h4>
              <ul>
                <li><span>02-6403-1104</span></li>
                <li><span>hello@yeobaek.studio</span></li>
                <li><span>서울 성동구 연무장길 41, 3F</span></li>
                <li><span>평일 10:00–19:00 · 주말 예약제</span></li>
              </ul>
            </div>
          </div>
          <div className="ft-bottom">
            <p>
              © 2026 STUDIO YEOBAEK. All rights reserved.
              <br />
              사업자등록번호 000-00-00000 · 대표 서이현 · 실내건축공사업 면허 보유
            </p>
            <div className="ft-links">
              <a href="#t25-faq" onClick={(e) => e.preventDefault()}>개인정보처리방침</a>
              <a href="#t25-faq" onClick={(e) => e.preventDefault()}>이용약관</a>
              <a href="#t25-top" onClick={scrollToTop}>TOP ↑</a>
            </div>
          </div>
        </div>
      </footer>

      <button className={'to-top' + (showTop ? ' show' : '')} aria-label="맨 위로 이동" onClick={() => scrollToTop()}>
        <svg width="14" height="16" viewBox="0 0 14 16" fill="none" strokeWidth="1.4">
          <path d="M7 15V1M1.5 6.5 7 1l5.5 5.5" />
        </svg>
      </button>
    </div>
  )
}
