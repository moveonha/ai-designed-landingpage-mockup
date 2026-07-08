// 템플릿 16: 피트니스 짐 — 프리미엄 퍼스널 트레이닝 스튜디오 랜딩 | 메인 컬러: 블랙 #0A0A0A + 라임 #C8FF00
import { useState, useEffect, useRef, useCallback } from 'react';

export const meta = {
  id: '16',
  name: '피트니스 짐',
  brand: 'VOLT LAB 볼트랩',
  category: '헬스·웰니스',
  color: 'linear-gradient(135deg, #0A0A0A 0%, #1A2000 55%, #C8FF00 100%)',
  concept: '하이 컨트라스트 블랙+라임 네온, 이탤릭 스큐 디스플레이 타이포의 데이터 기반 프리미엄 PT짐',
};

/* ============================================================
   보조 컴포넌트: 숫자 카운트업 (IntersectionObserver 트리거)
   ============================================================ */
function CountUp({ to, decimals = 0, comma = false, suffix = '' }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;

    const format = (value) => {
      let fixed = value.toFixed(decimals);
      if (comma) {
        const parts = fixed.split('.');
        parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
        fixed = parts.join('.');
      }
      return fixed + suffix;
    };

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || !('IntersectionObserver' in window)) {
      el.textContent = format(to);
      return undefined;
    }

    let rafId = 0;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          io.unobserve(el);
          const duration = 1800;
          let startTime = null;
          const tick = (now) => {
            if (startTime === null) startTime = now;
            const progress = Math.min((now - startTime) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 4); /* easeOutQuart */
            el.textContent = format(to * eased);
            if (progress < 1) rafId = requestAnimationFrame(tick);
          };
          rafId = requestAnimationFrame(tick);
        });
      },
      { threshold: 0.4 }
    );
    io.observe(el);

    return () => {
      io.disconnect();
      cancelAnimationFrame(rafId);
    };
  }, [to, decimals, comma, suffix]);

  return <span ref={ref}>0{suffix}</span>;
}

/* ============================================================
   보조 컴포넌트: 체크 아이콘 (가격표)
   ============================================================ */
function CheckIcon() {
  return (
    <svg className="chk" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M4 12.5 10 18 20 6" />
    </svg>
  );
}

/* ============================================================
   보조 컴포넌트: FAQ 아코디언 항목
   ============================================================ */
function FaqItem({ num, question, answer, open, onToggle }) {
  const panelRef = useRef(null);
  const [maxH, setMaxH] = useState(0);

  useEffect(() => {
    const panel = panelRef.current;
    if (!panel) return undefined;
    setMaxH(open ? panel.scrollHeight : 0);
    if (!open) return undefined;
    const onResize = () => setMaxH(panel.scrollHeight);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [open]);

  return (
    <div className={open ? 'faq-item open' : 'faq-item'}>
      <button type="button" className="faq-q" aria-expanded={open} onClick={onToggle}>
        <span className="qmark">{num}</span>
        {question}
        <span className="plus" aria-hidden="true" />
      </button>
      <div className="faq-a" ref={panelRef} style={{ maxHeight: maxH + 'px' }}>
        <div className="faq-a-inner">{answer}</div>
      </div>
    </div>
  );
}

/* ============================================================
   데이터
   ============================================================ */
const NAV_LINKS = [
  { href: '#t16-programs', label: '프로그램' },
  { href: '#t16-trainers', label: '트레이너' },
  { href: '#t16-reviews', label: '변화 후기' },
  { href: '#t16-pricing', label: '멤버십' },
  { href: '#t16-visit', label: '오시는 길' },
  { href: '#t16-faq', label: 'FAQ' },
];

const FAQS = [
  {
    q: '운동을 한 번도 해본 적이 없는데 따라갈 수 있을까요?',
    a: (
      <>
        볼트랩 회원의 <b>약 60%가 운동 경험이 없는 상태</b>로 시작합니다. 첫 2주는 중량 운동 대신 호흡, 관절 가동성,
        기본 움직임 패턴만 다루기 때문에 체력 부담이 거의 없습니다. 오히려 잘못된 습관이 없어 교정이 빠른 경우가 많습니다.
      </>
    ),
  },
  {
    q: '식단 관리는 어떤 방식으로 진행되나요?',
    a: (
      <>
        Signature 이상 플랜은 <b>카카오톡 전담 채널</b>로 매 끼니 사진을 보내면 담당 코치가 당일 피드백을 드립니다.
        무조건 닭가슴살 식단이 아니라, 회원의 생활 패턴(회식, 야근, 외식)을 반영해 지속 가능한 식단으로 조정하는 것이 원칙입니다.
      </>
    ),
  },
  {
    q: '수업 취소나 변경은 언제까지 가능한가요?',
    a: (
      <>
        수업 시작 <b>4시간 전까지</b> 앱 또는 카카오톡으로 무료 변경·취소가 가능합니다. 이후 취소는 1회 차감되지만,
        갑작스러운 질병·경조사의 경우 증빙 없이도 월 1회 예외 처리해 드립니다.
      </>
    ),
  },
  {
    q: '허리 디스크 진단을 받았는데 운동해도 되나요?',
    a: (
      <>
        물리치료사 면허를 보유한 재활 전담 코치가 <b>FMS 움직임 평가</b> 후 통증 유발 동작을 제외한 프로그램을 설계합니다.
        급성기이거나 의사의 운동 제한 소견이 있는 경우에는 수업을 시작하지 않고 병원 치료를 먼저 권해 드립니다.
      </>
    ),
  },
  {
    q: '환불과 홀딩(일시정지) 규정이 궁금합니다.',
    a: (
      <>
        첫 세션 후 불만족 시 <b>전액 환불</b>됩니다. 이후에는 사용 회차를 정가로 정산하고 잔여 금액을 환불하는 표준 약관을 따릅니다.
        홀딩은 Signature 30 기준 최대 30일, Black 50은 최대 60일까지 무료이며 앱에서 바로 신청할 수 있습니다.
      </>
    ),
  },
  {
    q: '샤워 시설과 주차가 가능한가요?',
    a: (
      <>
        개인 샤워실 4실을 운영하며 수건, 운동복, 어메니티가 모두 무료로 제공됩니다. 출근 전 6시 얼리버드 수업 후 바로
        출근하는 회원이 많습니다. 주차는 볼트타워 지하 주차장에서 <b>2시간 무료</b> 지원됩니다.
      </>
    ),
  },
];

const MARQUEE_WORDS = ['NO EXCUSES', 'DATA DRIVEN', '1:1 PRIVATE', 'STRENGTH', 'DISCIPLINE', 'BODY RECOMP', 'VOLT LAB SEOUL', 'SINCE 2019'];

/* ============================================================
   메인 컴포넌트
   ============================================================ */
export default function T16FitnessGym() {
  const rootRef = useRef(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState(-1);
  const [showTop, setShowTop] = useState(false);

  /* ---------- 부드러운 앵커 스크롤 (고정 내비 높이 보정) ---------- */
  const handleAnchor = useCallback((e) => {
    const href = e.currentTarget.getAttribute('href');
    if (!href || href.length < 2 || !href.startsWith('#')) return;
    const target = document.querySelector(href);
    if (!target) return;
    e.preventDefault();
    setMenuOpen(false);
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const top = target.getBoundingClientRect().top + window.pageYOffset - 72 + 2;
    window.scrollTo({ top, behavior: reduced ? 'auto' : 'smooth' });
  }, []);

  const scrollToTop = useCallback(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
  }, []);

  /* ---------- IntersectionObserver 스크롤 등장 애니메이션 ---------- */
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;
    const els = root.querySelectorAll('.reveal');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reduced || !('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('in'));
      return undefined;
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  /* ---------- 모바일 메뉴: 바디 스크롤 잠금 + ESC 닫기 + 리사이즈 닫기 ---------- */
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    const onKey = (e) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth > 860) setMenuOpen(false);
    };
    if (menuOpen) {
      document.addEventListener('keydown', onKey);
      window.addEventListener('resize', onResize);
    }
    return () => {
      document.body.style.overflow = '';
      document.removeEventListener('keydown', onKey);
      window.removeEventListener('resize', onResize);
    };
  }, [menuOpen]);

  /* ---------- 맨 위로 버튼 표시 ---------- */
  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        setShowTop(window.scrollY > 700);
        ticking = false;
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className="t16" ref={rootRef} id="t16-top">
      <style>{`
@import url('https://fonts.googleapis.com/css2?family=Archivo:ital,wght@0,700;0,800;0,900;1,700;1,800;1,900&display=swap');

/* ============================================================
   0. 토큰 & 스코프 리셋 (.t16 하위 전용)
   ============================================================ */
.t16{
  --black:#0A0A0A;
  --black-2:#111311;
  --black-3:#181B16;
  --line:#262A22;
  --lime:#C8FF00;
  --lime-dim:#9FCC00;
  --lime-soft:rgba(200,255,0,.12);
  --white:#F4F6EE;
  --gray:#A9AFA0;
  --gray-2:#6E7566;
  --danger:#FF5A3C;
  --display:'Archivo','Pretendard Variable',Pretendard,-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;
  --body:'Pretendard Variable',Pretendard,-apple-system,BlinkMacSystemFont,'Segoe UI','Malgun Gothic',sans-serif;
  --max:1200px;
  --nav-h:72px;
  --shadow-lime:0 0 60px rgba(200,255,0,.18);
  font-family:var(--body);
  background:var(--black);
  color:var(--white);
  line-height:1.6;
  overflow-x:hidden;
  word-break:keep-all;
  -webkit-text-size-adjust:100%;
}
.t16 *,.t16 *::before,.t16 *::after{margin:0;padding:0;box-sizing:border-box}
.t16 img,.t16 svg{max-width:100%;display:block}
.t16 a{color:inherit;text-decoration:none}
.t16 ul,.t16 ol{list-style:none}
.t16 button{font-family:inherit;cursor:pointer;border:none;background:none;color:inherit}
.t16 ::selection{background:var(--lime);color:var(--black)}

/* ============================================================
   1. 공통 유틸
   ============================================================ */
.t16 .wrap{width:min(var(--max),calc(100% - 48px));margin-inline:auto}
.t16 .section{padding:clamp(80px,10vw,140px) 0;position:relative}
.t16 .eyebrow{
  display:inline-flex;align-items:center;gap:10px;
  font-family:var(--display);font-style:italic;font-weight:800;
  font-size:13px;letter-spacing:.22em;text-transform:uppercase;
  color:var(--lime);margin-bottom:18px;
}
.t16 .eyebrow::before{content:"";width:34px;height:3px;background:var(--lime);transform:skewX(-20deg)}
.t16 .h2{
  font-family:var(--display);font-style:italic;font-weight:900;
  font-size:clamp(34px,5.2vw,62px);line-height:1.02;
  text-transform:uppercase;letter-spacing:-.01em;
  transform:skewX(-4deg);transform-origin:left bottom;
}
.t16 .h2 .lime{color:var(--lime)}
.t16 .h2 .stroke{color:transparent;-webkit-text-stroke:1.5px var(--gray-2)}
.t16 .section-desc{color:var(--gray);max-width:560px;margin-top:20px;font-size:clamp(15px,1.4vw,17px)}
.t16 .sec-head{margin-bottom:clamp(40px,6vw,72px)}

/* 스크롤 등장 애니메이션 */
.t16 .reveal{opacity:0;transform:translateY(36px);transition:opacity .8s cubic-bezier(.22,1,.36,1),transform .8s cubic-bezier(.22,1,.36,1)}
.t16 .reveal.in{opacity:1;transform:translateY(0)}
.t16 .reveal-d1{transition-delay:.08s}
.t16 .reveal-d2{transition-delay:.16s}
.t16 .reveal-d3{transition-delay:.24s}

/* 버튼 */
.t16 .btn{
  display:inline-flex;align-items:center;justify-content:center;gap:10px;
  font-family:var(--display);font-style:italic;font-weight:800;
  text-transform:uppercase;letter-spacing:.06em;
  font-size:15px;padding:16px 34px;
  transform:skewX(-10deg);
  transition:transform .25s ease,box-shadow .25s ease,background .25s ease,color .25s ease;
  position:relative;overflow:hidden;
}
.t16 .btn>span{display:inline-block;transform:skewX(10deg)}
.t16 .btn-lime{background:var(--lime);color:var(--black)}
.t16 .btn-lime:hover{transform:skewX(-10deg) translateY(-3px);box-shadow:0 10px 40px rgba(200,255,0,.35)}
.t16 .btn-ghost{border:2px solid var(--line);color:var(--white)}
.t16 .btn-ghost:hover{border-color:var(--lime);color:var(--lime);transform:skewX(-10deg) translateY(-3px)}
.t16 .btn:focus-visible{outline:3px solid var(--lime);outline-offset:3px}
.t16 a:focus-visible,.t16 button:focus-visible{outline:2px solid var(--lime);outline-offset:3px}

/* ============================================================
   2. 내비게이션
   ============================================================ */
.t16 .nav{
  position:fixed;inset:0 0 auto 0;z-index:100;height:var(--nav-h);
  display:flex;align-items:center;
  background:rgba(10,10,10,.82);
  backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);
  border-bottom:1px solid var(--line);
}
.t16 .nav-inner{display:flex;align-items:center;justify-content:space-between;gap:24px}
.t16 .logo{
  display:flex;align-items:center;gap:10px;
  font-family:var(--display);font-style:italic;font-weight:900;
  font-size:22px;text-transform:uppercase;letter-spacing:.02em;
}
.t16 .logo b{color:var(--lime)}
.t16 .logo-bolt{width:26px;height:26px;flex:none}
.t16 .nav-links{display:flex;align-items:center;gap:6px}
.t16 .nav-links a{
  font-size:14px;font-weight:600;color:var(--gray);
  padding:10px 14px;position:relative;transition:color .2s ease;
}
.t16 .nav-links a::after{
  content:"";position:absolute;left:14px;right:14px;bottom:4px;height:2px;
  background:var(--lime);transform:scaleX(0);transform-origin:left;
  transition:transform .25s ease;
}
.t16 .nav-links a:hover{color:var(--white)}
.t16 .nav-links a:hover::after{transform:scaleX(1)}
.t16 .nav-cta{margin-left:10px;padding:11px 22px;font-size:13px}
.t16 .nav-cta::after{display:none}
.t16 .burger{
  display:none;width:44px;height:44px;position:relative;z-index:110;
  align-items:center;justify-content:center;
}
.t16 .burger span{
  position:absolute;left:10px;right:10px;height:2px;background:var(--white);
  transition:transform .3s ease,opacity .3s ease,top .3s ease;
}
.t16 .burger span:nth-child(1){top:15px}
.t16 .burger span:nth-child(2){top:22px}
.t16 .burger span:nth-child(3){top:29px}
.t16 .burger.open span:nth-child(1){top:22px;transform:rotate(45deg);background:var(--lime)}
.t16 .burger.open span:nth-child(2){opacity:0}
.t16 .burger.open span:nth-child(3){top:22px;transform:rotate(-45deg);background:var(--lime)}
.t16 .mobile-menu{
  position:fixed;inset:0;z-index:99;background:rgba(10,10,10,.97);
  display:flex;flex-direction:column;justify-content:center;padding:0 28px;gap:4px;
  opacity:0;visibility:hidden;transform:translateY(-16px);
  transition:opacity .35s ease,transform .35s ease,visibility .35s;
}
.t16 .mobile-menu.open{opacity:1;visibility:visible;transform:translateY(0)}
.t16 .mobile-menu a{
  font-family:var(--display);font-style:italic;font-weight:900;
  font-size:clamp(30px,8vw,44px);text-transform:uppercase;
  color:var(--white);padding:10px 0;border-bottom:1px solid var(--line);
  display:flex;align-items:baseline;gap:14px;
  transition:color .2s ease,padding-left .2s ease;
}
.t16 .mobile-menu a small{font-size:12px;letter-spacing:.2em;color:var(--gray-2);font-style:normal;font-weight:700}
.t16 .mobile-menu a:hover{color:var(--lime);padding-left:10px}
.t16 .mobile-menu .mm-cta{color:var(--lime);border-bottom:none}

/* ============================================================
   3. 히어로
   ============================================================ */
.t16 .hero{
  min-height:100svh;display:flex;align-items:center;
  padding:calc(var(--nav-h) + 48px) 0 72px;
  position:relative;overflow:hidden;
  background:
    radial-gradient(900px 520px at 82% 30%,rgba(200,255,0,.10),transparent 60%),
    radial-gradient(700px 500px at 10% 90%,rgba(200,255,0,.05),transparent 60%),
    var(--black);
}
.t16 .hero::before{
  content:"";position:absolute;inset:0;pointer-events:none;
  background-image:repeating-linear-gradient(-45deg,rgba(200,255,0,.05) 0 2px,transparent 2px 16px);
  mask-image:linear-gradient(115deg,transparent 55%,#000 85%);
  -webkit-mask-image:linear-gradient(115deg,transparent 55%,#000 85%);
}
.t16 .hero-grid{display:grid;grid-template-columns:1.15fr .85fr;gap:40px;align-items:center;position:relative}
.t16 .hero-kicker{
  display:inline-flex;align-items:center;gap:10px;
  border:1px solid var(--line);padding:8px 16px;margin-bottom:26px;
  font-size:13px;font-weight:700;letter-spacing:.14em;color:var(--gray);
  transform:skewX(-10deg);
}
.t16 .hero-kicker>span{display:inline-block;transform:skewX(10deg)}
.t16 .hero-kicker .dot{width:8px;height:8px;border-radius:50%;background:var(--lime);box-shadow:0 0 12px var(--lime);transform:skewX(10deg)}
.t16 .hero h1{
  font-family:var(--display);font-style:italic;font-weight:900;
  text-transform:uppercase;line-height:.94;letter-spacing:-.015em;
  font-size:clamp(52px,9.2vw,124px);
  transform:skewX(-5deg);transform-origin:left bottom;
}
.t16 .hero h1 .row{display:block}
.t16 .hero h1 .stroke{color:transparent;-webkit-text-stroke:2px var(--white)}
.t16 .hero h1 .lime{color:var(--lime);text-shadow:0 0 44px rgba(200,255,0,.35)}
.t16 .hero-sub{margin-top:26px;max-width:520px;color:var(--gray);font-size:clamp(15px,1.5vw,18px)}
.t16 .hero-sub b{color:var(--white)}
.t16 .hero-ctas{display:flex;flex-wrap:wrap;gap:14px;margin-top:38px}
.t16 .hero-meta{
  display:flex;flex-wrap:wrap;gap:26px;margin-top:44px;
  padding-top:26px;border-top:1px solid var(--line);
}
.t16 .hero-meta li{display:flex;flex-direction:column;gap:2px}
.t16 .hero-meta .k{font-family:var(--display);font-style:italic;font-weight:900;font-size:22px;color:var(--lime)}
.t16 .hero-meta .v{font-size:12.5px;color:var(--gray-2);letter-spacing:.04em}
.t16 .hero-art{position:relative;display:flex;justify-content:center}
.t16 .hero-art .figure-svg{
  width:min(440px,100%);filter:drop-shadow(0 0 40px rgba(200,255,0,.22));
  animation:t16Float 5.5s ease-in-out infinite;
}
@keyframes t16Float{0%,100%{transform:translateY(0)}50%{transform:translateY(-14px)}}
.t16 .hero-badge{
  position:absolute;bottom:6%;left:0;
  background:var(--black-2);border:1px solid var(--line);
  padding:14px 18px;transform:skewX(-8deg);
  display:flex;gap:12px;align-items:center;
  box-shadow:0 20px 50px rgba(0,0,0,.5);
}
.t16 .hero-badge>*{transform:skewX(8deg)}
.t16 .hero-badge .num{font-family:var(--display);font-style:italic;font-weight:900;font-size:26px;color:var(--lime)}
.t16 .hero-badge .lbl{font-size:12px;color:var(--gray);line-height:1.4}
.t16 .marquee{
  position:absolute;left:0;right:0;bottom:0;overflow:hidden;
  border-top:1px solid var(--line);background:rgba(17,19,17,.6);
  padding:12px 0;white-space:nowrap;
}
.t16 .marquee-track{display:inline-flex;gap:0;animation:t16Marquee 26s linear infinite;will-change:transform}
.t16 .marquee span{
  font-family:var(--display);font-style:italic;font-weight:800;
  text-transform:uppercase;font-size:14px;letter-spacing:.18em;
  color:var(--gray-2);padding:0 22px;
}
.t16 .marquee span.on{color:var(--lime)}
@keyframes t16Marquee{to{transform:translateX(-50%)}}

/* ============================================================
   4. 성과 지표 카운트업
   ============================================================ */
.t16 .stats{background:var(--lime);color:var(--black);position:relative;overflow:hidden;padding:clamp(56px,7vw,88px) 0}
.t16 .stats::after{
  content:"";position:absolute;inset:0;pointer-events:none;opacity:.5;
  background-image:repeating-linear-gradient(-45deg,rgba(10,10,10,.06) 0 3px,transparent 3px 22px);
}
.t16 .stats-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:28px;position:relative;z-index:1}
.t16 .stat{border-left:3px solid var(--black);padding-left:22px;transform:skewX(-4deg)}
.t16 .stat>*{transform:skewX(4deg)}
.t16 .stat .n{
  font-family:var(--display);font-style:italic;font-weight:900;
  font-size:clamp(42px,5vw,66px);line-height:1;letter-spacing:-.02em;
  display:flex;align-items:baseline;
}
.t16 .stat .n small{font-size:.45em;margin-left:4px;font-weight:800}
.t16 .stat .t{margin-top:10px;font-weight:800;font-size:15px}
.t16 .stat .d{margin-top:2px;font-size:12.5px;color:rgba(10,10,10,.62);font-weight:600}

/* ============================================================
   5. 프로그램
   ============================================================ */
.t16 .programs{background:var(--black)}
.t16 .prog-grid{display:grid;grid-template-columns:repeat(2,1fr);gap:22px}
.t16 .prog-card{
  position:relative;background:var(--black-2);border:1px solid var(--line);
  padding:clamp(28px,3.4vw,44px);overflow:hidden;
  transition:transform .35s ease,border-color .35s ease,box-shadow .35s ease;
}
.t16 .prog-card::before{
  content:attr(data-idx);position:absolute;top:14px;right:20px;
  font-family:var(--display);font-style:italic;font-weight:900;font-size:64px;
  color:transparent;-webkit-text-stroke:1px var(--line);line-height:1;
  transition:-webkit-text-stroke .35s ease;
}
.t16 .prog-card::after{
  content:"";position:absolute;left:0;top:0;bottom:0;width:4px;
  background:var(--lime);transform:scaleY(0);transform-origin:top;
  transition:transform .35s ease;
}
.t16 .prog-card:hover{transform:translateY(-6px);border-color:rgba(200,255,0,.4);box-shadow:var(--shadow-lime)}
.t16 .prog-card:hover::after{transform:scaleY(1)}
.t16 .prog-card:hover::before{-webkit-text-stroke:1px rgba(200,255,0,.5)}
.t16 .prog-icon{
  width:64px;height:64px;display:grid;place-items:center;
  background:var(--lime-soft);border:1px solid rgba(200,255,0,.25);
  transform:skewX(-8deg);margin-bottom:22px;
}
.t16 .prog-icon svg{width:34px;height:34px;transform:skewX(8deg)}
.t16 .prog-card h3{
  font-family:var(--display);font-style:italic;font-weight:900;
  font-size:clamp(21px,2vw,26px);text-transform:uppercase;letter-spacing:.01em;
}
.t16 .prog-card h3 em{font-style:italic;color:var(--lime)}
.t16 .prog-card .ko{display:block;font-family:var(--body);font-style:normal;font-weight:700;font-size:14px;color:var(--gray);margin-top:4px;text-transform:none;letter-spacing:0}
.t16 .prog-card p{margin-top:14px;color:var(--gray);font-size:14.5px}
.t16 .prog-tags{display:flex;flex-wrap:wrap;gap:8px;margin-top:20px}
.t16 .prog-tags span{
  font-size:11.5px;font-weight:700;letter-spacing:.06em;
  border:1px solid var(--line);color:var(--gray);padding:5px 10px;
  transform:skewX(-8deg);
}
.t16 .prog-tags span i{display:inline-block;transform:skewX(8deg);font-style:normal}

/* ============================================================
   6. 트레이너
   ============================================================ */
.t16 .trainers{background:var(--black-2);border-top:1px solid var(--line);border-bottom:1px solid var(--line)}
.t16 .trainer-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:22px}
.t16 .trainer-card{
  background:var(--black);border:1px solid var(--line);overflow:hidden;
  transition:transform .35s ease,border-color .35s ease;
}
.t16 .trainer-card:hover{transform:translateY(-6px);border-color:rgba(200,255,0,.45)}
.t16 .trainer-visual{
  position:relative;height:250px;display:grid;place-items:center;
  background:
    radial-gradient(360px 220px at 50% 100%,rgba(200,255,0,.14),transparent 70%),
    var(--black-3);
  border-bottom:1px solid var(--line);overflow:hidden;
}
.t16 .trainer-visual::before{
  content:"";position:absolute;inset:0;
  background-image:repeating-linear-gradient(-45deg,rgba(200,255,0,.06) 0 2px,transparent 2px 14px);
  mask-image:linear-gradient(180deg,#000,transparent 70%);
  -webkit-mask-image:linear-gradient(180deg,#000,transparent 70%);
}
.t16 .trainer-visual svg{height:190px;width:auto;position:relative;transition:transform .4s ease}
.t16 .trainer-card:hover .trainer-visual svg{transform:scale(1.06)}
.t16 .trainer-body{padding:26px 26px 30px}
.t16 .trainer-role{
  font-family:var(--display);font-style:italic;font-weight:800;
  font-size:12px;letter-spacing:.2em;text-transform:uppercase;color:var(--lime);
}
.t16 .trainer-body h3{font-size:22px;font-weight:800;margin-top:6px}
.t16 .trainer-body h3 small{font-family:var(--display);font-style:italic;font-weight:800;font-size:13px;color:var(--gray-2);margin-left:8px;text-transform:uppercase}
.t16 .trainer-body .exp{color:var(--gray);font-size:13.5px;margin-top:10px;line-height:1.7}
.t16 .certs{margin-top:16px;display:flex;flex-direction:column;gap:8px;border-top:1px dashed var(--line);padding-top:16px}
.t16 .certs li{display:flex;gap:10px;font-size:13px;color:var(--gray)}
.t16 .certs li::before{content:"";flex:none;width:14px;height:14px;margin-top:4px;background:var(--lime);clip-path:polygon(0 40%,35% 40%,35% 0,65% 0,65% 40%,100% 40%,100% 60%,65% 60%,65% 100%,35% 100%,35% 60%,0 60%)}
.t16 .trainer-stat{
  display:flex;gap:18px;margin-top:18px;padding:14px 16px;
  background:var(--lime-soft);border:1px solid rgba(200,255,0,.2);transform:skewX(-6deg);
}
.t16 .trainer-stat>div{transform:skewX(6deg)}
.t16 .trainer-stat .k{font-family:var(--display);font-style:italic;font-weight:900;color:var(--lime);font-size:19px}
.t16 .trainer-stat .v{font-size:11px;color:var(--gray);margin-top:1px}

/* ============================================================
   7. 후기 · 비포애프터
   ============================================================ */
.t16 .reviews{background:var(--black);overflow:hidden}
.t16 .review-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:22px}
.t16 .review-card{
  background:var(--black-2);border:1px solid var(--line);padding:30px 28px;
  display:flex;flex-direction:column;position:relative;
  transition:transform .35s ease,border-color .35s ease;
}
.t16 .review-card:hover{transform:translateY(-6px);border-color:rgba(200,255,0,.4)}
.t16 .review-card::before{
  content:"\\201C";position:absolute;top:6px;right:22px;
  font-family:var(--display);font-style:italic;font-weight:900;
  font-size:88px;line-height:1;color:rgba(200,255,0,.14);
}
.t16 .ba{
  display:grid;grid-template-columns:1fr auto 1fr;align-items:center;gap:12px;
  background:var(--black);border:1px solid var(--line);padding:18px 16px;margin-bottom:22px;
}
.t16 .ba .col{text-align:center}
.t16 .ba .lab{font-size:10.5px;font-weight:800;letter-spacing:.18em;color:var(--gray-2);text-transform:uppercase}
.t16 .ba .val{font-family:var(--display);font-style:italic;font-weight:900;font-size:26px;margin-top:4px}
.t16 .ba .col.after .val{color:var(--lime)}
.t16 .ba .arrow{width:30px;height:30px;color:var(--lime)}
.t16 .ba-delta{
  align-self:flex-start;margin-bottom:16px;
  font-family:var(--display);font-style:italic;font-weight:900;font-size:14px;
  background:var(--lime);color:var(--black);padding:6px 14px;transform:skewX(-10deg);
}
.t16 .ba-delta span{display:inline-block;transform:skewX(10deg)}
.t16 .review-card blockquote{color:var(--gray);font-size:14.5px;flex:1}
.t16 .review-card blockquote b{color:var(--white)}
.t16 .reviewer{display:flex;align-items:center;gap:12px;margin-top:22px;padding-top:18px;border-top:1px dashed var(--line)}
.t16 .reviewer .avatar{
  width:44px;height:44px;flex:none;border-radius:50%;
  display:grid;place-items:center;
  font-family:var(--display);font-style:italic;font-weight:900;font-size:16px;color:var(--black);
  background:linear-gradient(135deg,var(--lime),var(--lime-dim));
}
.t16 .reviewer .who{font-size:14px;font-weight:700}
.t16 .reviewer .what{font-size:12px;color:var(--gray-2)}
.t16 .review-note{margin-top:28px;text-align:center;color:var(--gray-2);font-size:12.5px}

/* ============================================================
   8. 멤버십 가격
   ============================================================ */
.t16 .pricing{background:var(--black-2);border-top:1px solid var(--line);border-bottom:1px solid var(--line);overflow:hidden}
.t16 .pricing::before{
  content:"";position:absolute;top:0;right:-10%;width:50%;height:100%;pointer-events:none;
  background-image:repeating-linear-gradient(-45deg,rgba(200,255,0,.05) 0 2px,transparent 2px 18px);
  mask-image:linear-gradient(255deg,#000,transparent 70%);
  -webkit-mask-image:linear-gradient(255deg,#000,transparent 70%);
}
.t16 .price-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:22px;align-items:stretch;position:relative}
.t16 .price-card{
  background:var(--black);border:1px solid var(--line);padding:36px 30px;
  display:flex;flex-direction:column;position:relative;
  transition:transform .35s ease,border-color .35s ease,box-shadow .35s ease;
}
.t16 .price-card:hover{transform:translateY(-6px)}
.t16 .price-card.hot{
  border-color:var(--lime);box-shadow:var(--shadow-lime);
  background:linear-gradient(180deg,rgba(200,255,0,.07),transparent 40%),var(--black);
}
.t16 .price-card.hot:hover{transform:translateY(-10px)}
.t16 .hot-flag{
  position:absolute;top:0;right:26px;transform:translateY(-50%) skewX(-10deg);
  background:var(--lime);color:var(--black);
  font-family:var(--display);font-style:italic;font-weight:900;font-size:12px;
  letter-spacing:.1em;text-transform:uppercase;padding:7px 16px;
}
.t16 .hot-flag span{display:inline-block;transform:skewX(10deg)}
.t16 .price-name{font-family:var(--display);font-style:italic;font-weight:900;font-size:22px;text-transform:uppercase}
.t16 .price-card.hot .price-name{color:var(--lime)}
.t16 .price-for{font-size:13px;color:var(--gray-2);margin-top:6px;min-height:2.6em}
.t16 .price-amount{margin:24px 0 4px;display:flex;align-items:baseline;gap:8px;flex-wrap:wrap}
.t16 .price-amount .cur{font-size:15px;font-weight:700;color:var(--gray)}
.t16 .price-amount .num{
  font-family:var(--display);font-style:italic;font-weight:900;
  font-size:clamp(38px,3.6vw,50px);line-height:1;letter-spacing:-.02em;
}
.t16 .price-amount .per{font-size:13px;color:var(--gray-2)}
.t16 .price-was{font-size:13px;color:var(--gray-2)}
.t16 .price-was s{margin-right:8px}
.t16 .price-was em{font-style:normal;color:var(--lime);font-weight:700}
.t16 .price-feats{margin:26px 0 30px;display:flex;flex-direction:column;gap:12px;flex:1}
.t16 .price-feats li{display:flex;gap:11px;font-size:14px;color:var(--gray)}
.t16 .price-feats li.off{color:var(--gray-2);text-decoration:line-through}
.t16 .price-feats .chk{flex:none;width:18px;height:18px;margin-top:3px;color:var(--lime)}
.t16 .price-feats li.off .chk{color:var(--line)}
.t16 .price-card .btn{width:100%}
.t16 .price-foot{margin-top:34px;text-align:center;color:var(--gray-2);font-size:13px}
.t16 .price-foot b{color:var(--gray)}

/* ============================================================
   9. 위치 · 운영시간
   ============================================================ */
.t16 .visit{background:var(--black)}
.t16 .visit-grid{display:grid;grid-template-columns:1.05fr .95fr;gap:clamp(28px,4vw,60px);align-items:start}
.t16 .map-card{
  position:relative;border:1px solid var(--line);background:var(--black-2);
  overflow:hidden;aspect-ratio:16/11;
}
.t16 .map-card svg{width:100%;height:100%;display:block}
.t16 .map-pin-pulse{animation:t16PinPulse 2.2s ease-out infinite;transform-origin:center;transform-box:fill-box}
@keyframes t16PinPulse{0%{opacity:.8;transform:scale(.4)}100%{opacity:0;transform:scale(1.8)}}
.t16 .map-tag{
  position:absolute;left:18px;bottom:18px;background:var(--black);
  border:1px solid var(--line);padding:12px 18px;transform:skewX(-8deg);
}
.t16 .map-tag>div{transform:skewX(8deg)}
.t16 .map-tag .t1{font-family:var(--display);font-style:italic;font-weight:900;font-size:15px;color:var(--lime);text-transform:uppercase}
.t16 .map-tag .t2{font-size:12px;color:var(--gray)}
.t16 .info-rows{display:flex;flex-direction:column;border-top:2px solid var(--lime)}
.t16 .info-row{
  display:grid;grid-template-columns:120px 1fr;gap:18px;
  padding:22px 4px;border-bottom:1px solid var(--line);
}
.t16 .info-row dt{
  font-family:var(--display);font-style:italic;font-weight:800;font-size:13px;
  letter-spacing:.16em;text-transform:uppercase;color:var(--lime);padding-top:2px;
}
.t16 .info-row dd{color:var(--gray);font-size:14.5px}
.t16 .info-row dd b{color:var(--white)}
.t16 .hours-table{width:100%;border-collapse:collapse;font-size:14px}
.t16 .hours-table td{padding:6px 0;color:var(--gray)}
.t16 .hours-table td:last-child{text-align:right;color:var(--white);font-weight:600;font-variant-numeric:tabular-nums}
.t16 .hours-table tr.off td:last-child{color:var(--danger)}
.t16 .hours-note{margin-top:10px;font-size:12.5px;color:var(--gray-2)}

/* ============================================================
   10. FAQ
   ============================================================ */
.t16 .faq{background:var(--black-2);border-top:1px solid var(--line)}
.t16 .faq-list{max-width:820px;margin-inline:auto;border-top:2px solid var(--lime)}
.t16 .faq-item{border-bottom:1px solid var(--line)}
.t16 .faq-q{
  width:100%;display:flex;align-items:center;gap:18px;text-align:left;
  padding:24px 8px;font-size:clamp(15.5px,1.6vw,17.5px);font-weight:700;color:var(--white);
  transition:color .2s ease;
}
.t16 .faq-q:hover{color:var(--lime)}
.t16 .faq-q .qmark{
  flex:none;font-family:var(--display);font-style:italic;font-weight:900;
  color:var(--lime);font-size:15px;width:34px;
}
.t16 .faq-q .plus{flex:none;margin-left:auto;width:22px;height:22px;position:relative}
.t16 .faq-q .plus::before,.t16 .faq-q .plus::after{
  content:"";position:absolute;background:var(--lime);transition:transform .3s ease;
}
.t16 .faq-q .plus::before{left:0;right:0;top:10px;height:2px}
.t16 .faq-q .plus::after{top:0;bottom:0;left:10px;width:2px}
.t16 .faq-item.open .faq-q .plus::after{transform:scaleY(0)}
.t16 .faq-a{max-height:0;overflow:hidden;transition:max-height .45s cubic-bezier(.22,1,.36,1)}
.t16 .faq-a-inner{padding:0 8px 26px 60px;color:var(--gray);font-size:14.5px;line-height:1.75}
.t16 .faq-a-inner b{color:var(--white)}

/* ============================================================
   11. 최종 CTA
   ============================================================ */
.t16 .cta{
  background:var(--lime);color:var(--black);text-align:center;
  padding:clamp(80px,10vw,130px) 0;position:relative;overflow:hidden;
}
.t16 .cta::before,.t16 .cta::after{
  content:"";position:absolute;top:0;bottom:0;width:180px;opacity:.55;
  background-image:repeating-linear-gradient(-45deg,rgba(10,10,10,.16) 0 12px,transparent 12px 24px);
}
.t16 .cta::before{left:0;mask-image:linear-gradient(90deg,#000,transparent);-webkit-mask-image:linear-gradient(90deg,#000,transparent)}
.t16 .cta::after{right:0;mask-image:linear-gradient(270deg,#000,transparent);-webkit-mask-image:linear-gradient(270deg,#000,transparent)}
.t16 .cta h2{
  font-family:var(--display);font-style:italic;font-weight:900;
  font-size:clamp(36px,6.4vw,80px);line-height:.98;text-transform:uppercase;
  transform:skewX(-4deg);letter-spacing:-.01em;
}
.t16 .cta p{margin:22px auto 0;max-width:560px;font-weight:600;color:rgba(10,10,10,.72);font-size:clamp(14.5px,1.5vw,17px)}
.t16 .cta .btn{margin-top:38px;background:var(--black);color:var(--lime);font-size:16px;padding:19px 46px}
.t16 .cta .btn:hover{box-shadow:0 14px 44px rgba(10,10,10,.4)}
.t16 .cta .fine{margin-top:18px;font-size:12.5px;color:rgba(10,10,10,.55);font-weight:600;position:relative}

/* ============================================================
   12. 푸터
   ============================================================ */
.t16 .footer{background:var(--black);border-top:1px solid var(--line);padding:64px 0 36px}
.t16 .footer-grid{display:grid;grid-template-columns:1.4fr 1fr 1fr 1fr;gap:36px}
.t16 .footer .logo{font-size:24px;margin-bottom:16px}
.t16 .footer-desc{color:var(--gray-2);font-size:13.5px;max-width:300px}
.t16 .footer h4{
  font-family:var(--display);font-style:italic;font-weight:800;font-size:13px;
  letter-spacing:.18em;text-transform:uppercase;color:var(--lime);margin-bottom:18px;
}
.t16 .footer-col li{margin-bottom:10px}
.t16 .footer-col a,.t16 .footer-col span{color:var(--gray);font-size:13.5px;transition:color .2s ease}
.t16 .footer-col a:hover{color:var(--lime)}
.t16 .footer-bottom{
  margin-top:52px;padding-top:24px;border-top:1px solid var(--line);
  display:flex;flex-wrap:wrap;justify-content:space-between;gap:12px;
  color:var(--gray-2);font-size:12.5px;
}
.t16 .top-btn{
  position:fixed;right:22px;bottom:22px;z-index:90;
  width:52px;height:52px;background:var(--lime);color:var(--black);
  display:grid;place-items:center;transform:skewX(-8deg) translateY(20px);
  opacity:0;visibility:hidden;transition:opacity .3s ease,transform .3s ease,visibility .3s;
  box-shadow:0 10px 30px rgba(200,255,0,.3);
}
.t16 .top-btn svg{width:20px;height:20px;transform:skewX(8deg)}
.t16 .top-btn.show{opacity:1;visibility:visible;transform:skewX(-8deg) translateY(0)}
.t16 .top-btn:hover{transform:skewX(-8deg) translateY(-4px)}

/* ============================================================
   13. 반응형
   ============================================================ */
@media (max-width:1024px){
  .t16 .hero-grid{grid-template-columns:1fr;gap:52px}
  .t16 .hero-art{order:-1;margin-top:8px}
  .t16 .hero-art .figure-svg{width:min(320px,72vw)}
  .t16 .hero{min-height:auto}
  .t16 .stats-grid{grid-template-columns:repeat(2,1fr);gap:36px 28px}
  .t16 .trainer-grid,.t16 .review-grid,.t16 .price-grid{grid-template-columns:1fr;max-width:560px;margin-inline:auto}
  .t16 .price-card.hot{order:-1}
  .t16 .visit-grid{grid-template-columns:1fr}
  .t16 .footer-grid{grid-template-columns:1fr 1fr}
}
@media (max-width:860px){
  .t16 .nav-links{display:none}
  .t16 .burger{display:flex}
  .t16 .prog-grid{grid-template-columns:1fr}
}
@media (max-width:520px){
  .t16 .wrap{width:calc(100% - 40px)}
  .t16 .stats-grid{grid-template-columns:1fr}
  .t16 .footer-grid{grid-template-columns:1fr}
  .t16 .info-row{grid-template-columns:1fr;gap:8px}
  .t16 .hero-badge{position:static;margin-top:20px;display:inline-flex}
  .t16 .hero-art{flex-direction:column;align-items:center}
  .t16 .hero h1{font-size:clamp(44px,13.5vw,60px)}
  .t16 .ba .val{font-size:22px}
  .t16 .faq-a-inner{padding-left:8px}
}

/* ============================================================
   14. 모션 최소화
   ============================================================ */
@media (prefers-reduced-motion:reduce){
  .t16 *,.t16 *::before,.t16 *::after{
    animation-duration:.01ms!important;animation-iteration-count:1!important;
    transition-duration:.01ms!important;
  }
  .t16 .reveal{opacity:1;transform:none}
  .t16 .marquee-track{animation:none}
  .t16 .hero-art .figure-svg{animation:none}
}
      `}</style>

      {/* ================= 내비게이션 ================= */}
      <header>
        <nav className="nav" aria-label="주 메뉴">
          <div className="wrap nav-inner">
            <a href="#t16-top" className="logo" aria-label="볼트랩 홈으로" onClick={handleAnchor}>
              <svg className="logo-bolt" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M13.5 2 4 13.5h6L9.5 22 20 9.5h-6L13.5 2Z" fill="#C8FF00" />
              </svg>
              VOLT<b>LAB</b>
            </a>
            <div className="nav-links">
              {NAV_LINKS.map((link) => (
                <a key={link.href} href={link.href} onClick={handleAnchor}>{link.label}</a>
              ))}
              <a href="#t16-contact" className="btn btn-lime nav-cta" onClick={handleAnchor}><span>무료 체험 신청</span></a>
            </div>
            <button
              type="button"
              className={menuOpen ? 'burger open' : 'burger'}
              aria-label={menuOpen ? '메뉴 닫기' : '메뉴 열기'}
              aria-expanded={menuOpen}
              aria-controls="t16-mobile-menu"
              onClick={() => setMenuOpen((v) => !v)}
            >
              <span /><span /><span />
            </button>
          </div>
        </nav>
        <div className={menuOpen ? 'mobile-menu open' : 'mobile-menu'} id="t16-mobile-menu" aria-hidden={!menuOpen}>
          {NAV_LINKS.map((link, i) => (
            <a key={link.href} href={link.href} onClick={handleAnchor}>
              <small>{String(i + 1).padStart(2, '0')}</small>{link.label}
            </a>
          ))}
          <a href="#t16-contact" className="mm-cta" onClick={handleAnchor}><small>→</small>무료 체험 신청</a>
        </div>
      </header>

      <main>
        {/* ================= 히어로 ================= */}
        <section className="hero" aria-label="볼트랩 소개">
          <div className="wrap hero-grid">
            <div>
              <p className="hero-kicker">
                <span className="dot" aria-hidden="true" />
                <span>강남역 4번 출구 · 프리미엄 1:1 PT 스튜디오</span>
              </p>
              <h1>
                <span className="row stroke">몸은</span>
                <span className="row">거짓말을</span>
                <span className="row lime">안 한다.</span>
              </h1>
              <p className="hero-sub">
                볼트랩은 인바디 데이터와 3D 체형 분석으로 시작하는 <b>과학적 퍼스널 트레이닝 스튜디오</b>입니다.
                감으로 하는 운동은 끝났습니다. 12주, 숫자로 증명되는 변화를 설계합니다.
              </p>
              <div className="hero-ctas">
                <a href="#t16-contact" className="btn btn-lime" onClick={handleAnchor}><span>무료 체험 + 체형분석 받기</span></a>
                <a href="#t16-programs" className="btn btn-ghost" onClick={handleAnchor}><span>프로그램 보기</span></a>
              </div>
              <ul className="hero-meta">
                <li><span className="k">1:1</span><span className="v">전담 트레이너 배정</span></li>
                <li><span className="k">100%</span><span className="v">예약제 프라이빗 운영</span></li>
                <li><span className="k">06:00</span><span className="v">얼리버드 오픈</span></li>
                <li><span className="k">4주</span><span className="v">중간 성과 리포트</span></li>
              </ul>
            </div>
            <div className="hero-art" aria-hidden="true">
              {/* 바벨 스쿼트 실루엣 */}
              <svg className="figure-svg" viewBox="0 0 300 340" fill="none" role="img" aria-label="바벨 스쿼트를 하는 운동 실루엣">
                <defs>
                  <linearGradient id="t16LimeGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stopColor="#C8FF00" />
                    <stop offset="1" stopColor="#8FB800" />
                  </linearGradient>
                </defs>
                {/* 바닥 라인 */}
                <path d="M30 312h240" stroke="#262A22" strokeWidth="3" strokeLinecap="round" />
                <path d="M52 322h90M170 322h60" stroke="#1B1E18" strokeWidth="3" strokeLinecap="round" />
                {/* 바벨 바 */}
                <path d="M34 96h232" stroke="url(#t16LimeGrad)" strokeWidth="7" strokeLinecap="round" />
                {/* 플레이트 (좌) */}
                <rect x="44" y="62" width="15" height="68" rx="6" fill="url(#t16LimeGrad)" />
                <rect x="63" y="72" width="12" height="48" rx="5" fill="#C8FF00" opacity=".78" />
                <rect x="79" y="80" width="9" height="32" rx="4" fill="#C8FF00" opacity=".5" />
                {/* 플레이트 (우) */}
                <rect x="241" y="62" width="15" height="68" rx="6" fill="url(#t16LimeGrad)" />
                <rect x="225" y="72" width="12" height="48" rx="5" fill="#C8FF00" opacity=".78" />
                <rect x="212" y="80" width="9" height="32" rx="4" fill="#C8FF00" opacity=".5" />
                {/* 인체: 머리 */}
                <circle cx="150" cy="120" r="17" fill="#C8FF00" />
                {/* 몸통 (약간 전경사) */}
                <path d="M150 138c-2 16-5 33-9 48" stroke="#C8FF00" strokeWidth="15" strokeLinecap="round" />
                {/* 팔: 어깨에서 바를 잡음 */}
                <path d="M149 146c-14-6-26-20-33-40" stroke="#C8FF00" strokeWidth="11" strokeLinecap="round" />
                <path d="M151 146c14-6 26-20 33-40" stroke="#C8FF00" strokeWidth="11" strokeLinecap="round" />
                <circle cx="114" cy="99" r="8" fill="#C8FF00" />
                <circle cx="186" cy="99" r="8" fill="#C8FF00" />
                {/* 다리: 딥 스쿼트 */}
                <path d="M141 186c-15 6-29 8-42 24" stroke="#C8FF00" strokeWidth="15" strokeLinecap="round" />
                <path d="M99 210c2 32 3 62 3 92" stroke="#C8FF00" strokeWidth="13" strokeLinecap="round" />
                <path d="M141 186c15 6 29 8 42 24" stroke="#C8FF00" strokeWidth="15" strokeLinecap="round" />
                <path d="M183 210c-2 32-3 62-3 92" stroke="#C8FF00" strokeWidth="13" strokeLinecap="round" />
                {/* 발 */}
                <path d="M100 306h24M180 306h24" stroke="#C8FF00" strokeWidth="9" strokeLinecap="round" />
                {/* 에너지 스파크 */}
                <path d="M243 178 234 195h11l-9 17" stroke="#C8FF00" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" opacity=".7" />
                <path d="M58 168l-7 13h9l-7 13" stroke="#C8FF00" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" opacity=".45" />
              </svg>
              <div className="hero-badge">
                <div className="num"><CountUp to={94} suffix="%" /></div>
                <div className="lbl">12개월 평균 재등록률<br />2025년 회원 결제 데이터 기준</div>
              </div>
            </div>
          </div>
          <div className="marquee" aria-hidden="true">
            <div className="marquee-track">
              {[0, 1].map((dup) =>
                MARQUEE_WORDS.map((word, i) => (
                  <span key={dup + '-' + word} className={i % 2 === 0 ? 'on' : undefined}>{word}</span>
                ))
              )}
            </div>
          </div>
        </section>

        {/* ================= 성과 지표 ================= */}
        <section className="stats" aria-label="볼트랩 성과 지표">
          <div className="wrap">
            <div className="stats-grid">
              <div className="stat reveal">
                <div className="n"><CountUp to={12840} comma /><small>kg</small></div>
                <div className="t">누적 회원 감량</div>
                <div className="d">2019~2026 인바디 측정 합산</div>
              </div>
              <div className="stat reveal reveal-d1">
                <div className="n"><CountUp to={3.8} decimals={1} /><small>kg</small></div>
                <div className="t">평균 골격근량 증가</div>
                <div className="d">12주 프로그램 수료 회원 평균</div>
              </div>
              <div className="stat reveal reveal-d2">
                <div className="n"><CountUp to={94} /><small>%</small></div>
                <div className="t">재등록률</div>
                <div className="d">첫 등록 후 12개월 내 재결제 비율</div>
              </div>
              <div className="stat reveal reveal-d3">
                <div className="n"><CountUp to={47000} comma /><small>+</small></div>
                <div className="t">누적 1:1 세션</div>
                <div className="d">노쇼 제외 실제 진행 수업 기준</div>
              </div>
            </div>
          </div>
        </section>

        {/* ================= 프로그램 ================= */}
        <section className="section programs" id="t16-programs">
          <div className="wrap">
            <div className="sec-head reveal">
              <p className="eyebrow">Programs</p>
              <h2 className="h2">목표가 다르면<br /><span className="lime">설계도</span> <span className="stroke">달라야 한다</span></h2>
              <p className="section-desc">
                모든 프로그램은 첫 상담에서 진행하는 인바디·체형·움직임 평가 결과를 바탕으로 개인별 커리큘럼을 새로 설계합니다.
                복사-붙여넣기 루틴은 없습니다.
              </p>
            </div>
            <div className="prog-grid">
              <article className="prog-card reveal" data-idx="01">
                <div className="prog-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="#C8FF00" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M6.5 6.5v11M17.5 6.5v11" />
                    <rect x="3" y="8.5" width="3.5" height="7" rx="1" fill="rgba(200,255,0,.25)" />
                    <rect x="17.5" y="8.5" width="3.5" height="7" rx="1" fill="rgba(200,255,0,.25)" />
                    <path d="M6.5 12h11" />
                  </svg>
                </div>
                <h3>Signature <em>1:1 PT</em><span className="ko">시그니처 퍼스널 트레이닝</span></h3>
                <p>
                  전담 트레이너가 스트렝스·체지방·컨디션 데이터를 매 세션 기록하고, 4주마다 리포트로 진행 상황을 공유합니다.
                  식단 코칭과 회복 관리까지 포함된 볼트랩의 대표 프로그램입니다.
                </p>
                <div className="prog-tags">
                  <span><i>50분 세션</i></span><span><i>4주 리포트</i></span><span><i>식단 코칭 포함</i></span>
                </div>
              </article>
              <article className="prog-card reveal reveal-d1" data-idx="02">
                <div className="prog-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="#C8FF00" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="8" cy="6" r="2.4" /><circle cx="16" cy="6" r="2.4" />
                    <path d="M4.5 20v-4.5c0-2 1.5-3.5 3.5-3.5s3.5 1.5 3.5 3.5V20M12.5 20v-4.5c0-2 1.5-3.5 3.5-3.5s3.5 1.5 3.5 3.5V20" />
                  </svg>
                </div>
                <h3>Duo &amp; Small <em>Group</em><span className="ko">듀오 · 소수 정예 그룹</span></h3>
                <p>
                  친구, 커플, 동료와 함께하는 2~4인 클래스입니다. 서로의 페이스가 동기부여가 되도록 레벨 매칭 후 편성하며,
                  인원이 늘어도 자세 교정 밀도는 1:1 수준으로 유지합니다.
                </p>
                <div className="prog-tags">
                  <span><i>최대 4인</i></span><span><i>레벨 매칭</i></span><span><i>주 2~3회</i></span>
                </div>
              </article>
              <article className="prog-card reveal reveal-d2" data-idx="03">
                <div className="prog-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="#C8FF00" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 3c2.5 3 5.5 5.6 5.5 9.3A5.5 5.5 0 0 1 12 17.8a5.5 5.5 0 0 1-5.5-5.5C6.5 8.6 9.5 6 12 3Z" />
                    <path d="M9.5 13.5a2.5 2.5 0 0 0 2.5 2.5" opacity=".7" />
                    <path d="M5 21h14" />
                  </svg>
                </div>
                <h3>Burn <em>12 Weeks</em><span className="ko">12주 다이어트 집중 과정</span></h3>
                <p>
                  주 3회 트레이닝 + 매일 식단 피드백 + 주간 인바디 체크로 구성된 감량 특화 과정입니다. 굶는 다이어트가 아니라
                  근육량을 지키면서 체지방만 걷어내는 리컴프 방식으로 진행합니다.
                </p>
                <div className="prog-tags">
                  <span><i>주간 인바디</i></span><span><i>매일 식단 피드백</i></span><span><i>요요 방지 4주 케어</i></span>
                </div>
              </article>
              <article className="prog-card reveal reveal-d3" data-idx="04">
                <div className="prog-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="#C8FF00" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 4v16M12 4c-3 2-5.5 2.6-8 2.6M12 4c3 2 5.5 2.6 8 2.6" />
                    <path d="M6 12c1.8 1.2 3.8 1.8 6 1.8s4.2-.6 6-1.8" opacity=".7" />
                    <circle cx="12" cy="20" r="1.6" fill="rgba(200,255,0,.25)" />
                  </svg>
                </div>
                <h3>Reset <em>&amp; Rehab</em><span className="ko">체형 교정 · 재활 트레이닝</span></h3>
                <p>
                  거북목, 라운드숄더, 골반 불균형, 수술 후 근력 회복까지. 물리치료사 출신 트레이너가 움직임 평가(FMS) 기반으로
                  통증 없는 몸의 정렬을 먼저 만든 뒤 근력을 쌓습니다.
                </p>
                <div className="prog-tags">
                  <span><i>FMS 움직임 평가</i></span><span><i>물리치료사 출신 전담</i></span><span><i>병원 연계 가능</i></span>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* ================= 트레이너 ================= */}
        <section className="section trainers" id="t16-trainers">
          <div className="wrap">
            <div className="sec-head reveal">
              <p className="eyebrow">Coaches</p>
              <h2 className="h2">검증된 이력의<br /><span className="lime">코치진</span>이 책임집니다</h2>
              <p className="section-desc">
                볼트랩의 모든 트레이너는 공인 자격과 5년 이상의 현장 경력을 갖추고, 분기마다 내부 티칭 평가를 통과해야
                수업을 배정받습니다.
              </p>
            </div>
            <div className="trainer-grid">
              <article className="trainer-card reveal">
                <div className="trainer-visual" aria-hidden="true">
                  {/* 덤벨 프레스 실루엣 */}
                  <svg viewBox="0 0 200 220" fill="none" role="img" aria-label="덤벨 오버헤드 프레스 자세 실루엣">
                    <path d="M40 206h120" stroke="#262A22" strokeWidth="3" strokeLinecap="round" />
                    <path d="M48 34h30M122 34h30" stroke="#C8FF00" strokeWidth="5" strokeLinecap="round" />
                    <rect x="42" y="24" width="8" height="20" rx="3" fill="#C8FF00" />
                    <rect x="76" y="24" width="8" height="20" rx="3" fill="#C8FF00" />
                    <rect x="116" y="24" width="8" height="20" rx="3" fill="#C8FF00" />
                    <rect x="150" y="24" width="8" height="20" rx="3" fill="#C8FF00" />
                    <circle cx="100" cy="66" r="13" fill="#C8FF00" />
                    <path d="M100 80v52" stroke="#C8FF00" strokeWidth="13" strokeLinecap="round" />
                    <path d="M97 88c-10-6-24-24-33-46" stroke="#C8FF00" strokeWidth="9" strokeLinecap="round" />
                    <path d="M103 88c10-6 24-24 33-46" stroke="#C8FF00" strokeWidth="9" strokeLinecap="round" />
                    <path d="M96 130c-4 24-6 48-6 70" stroke="#C8FF00" strokeWidth="11" strokeLinecap="round" />
                    <path d="M104 130c4 24 6 48 6 70" stroke="#C8FF00" strokeWidth="11" strokeLinecap="round" />
                    <path d="M84 202h14M108 202h14" stroke="#C8FF00" strokeWidth="7" strokeLinecap="round" />
                  </svg>
                </div>
                <div className="trainer-body">
                  <p className="trainer-role">Head Coach · Strength</p>
                  <h3>김도현 <small>Kim Dohyun</small></h3>
                  <p className="exp">
                    경력 11년 · 前 국가대표 역도 상비군 · 파워리프팅 대회 코칭 12회.
                    3대 운동(스쾃·벤치·데드리프트) 중심의 스트렝스 설계가 전문입니다.
                  </p>
                  <ul className="certs">
                    <li>NSCA-CSCS (공인 스트렝스 &amp; 컨디셔닝 스페셜리스트)</li>
                    <li>생활스포츠지도사 2급 (보디빌딩)</li>
                    <li>대한역도연맹 지도자 자격</li>
                  </ul>
                  <div className="trainer-stat">
                    <div><div className="k">2,100+</div><div className="v">세션 진행</div></div>
                    <div><div className="k">96%</div><div className="v">담당 재등록률</div></div>
                  </div>
                </div>
              </article>
              <article className="trainer-card reveal reveal-d1">
                <div className="trainer-visual" aria-hidden="true">
                  {/* 런지 실루엣 */}
                  <svg viewBox="0 0 200 220" fill="none" role="img" aria-label="런지 자세 실루엣">
                    <path d="M30 206h140" stroke="#262A22" strokeWidth="3" strokeLinecap="round" />
                    <circle cx="96" cy="46" r="13" fill="#C8FF00" />
                    <path d="M96 60c1 18 2 34 2 50" stroke="#C8FF00" strokeWidth="13" strokeLinecap="round" />
                    <path d="M96 70c-14 6-24 16-30 30" stroke="#C8FF00" strokeWidth="9" strokeLinecap="round" />
                    <path d="M98 70c13 4 22 2 34-6" stroke="#C8FF00" strokeWidth="9" strokeLinecap="round" />
                    <path d="M98 110c14 8 26 18 30 34" stroke="#C8FF00" strokeWidth="13" strokeLinecap="round" />
                    <path d="M128 144c1 20 1 40 1 58" stroke="#C8FF00" strokeWidth="11" strokeLinecap="round" />
                    <path d="M124 202h18" stroke="#C8FF00" strokeWidth="7" strokeLinecap="round" />
                    <path d="M96 110c-12 12-22 26-30 44" stroke="#C8FF00" strokeWidth="13" strokeLinecap="round" />
                    <path d="M66 154c-6 16-12 30-20 44" stroke="#C8FF00" strokeWidth="11" strokeLinecap="round" />
                    <path d="M40 200l14 4" stroke="#C8FF00" strokeWidth="7" strokeLinecap="round" />
                    <path d="M158 96l-6 11h8l-6 11" stroke="#C8FF00" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" opacity=".6" />
                  </svg>
                </div>
                <div className="trainer-body">
                  <p className="trainer-role">Coach · Body Recomposition</p>
                  <h3>박세라 <small>Park Sera</small></h3>
                  <p className="exp">
                    경력 8년 · 머슬마니아 비키니 그랑프리 · 다이어트/바디리컴프 누적 담당 회원 400명 이상.
                    식단 설계와 감량 후 유지 관리에 강점이 있습니다.
                  </p>
                  <ul className="certs">
                    <li>NASM-CPT (미국스포츠의학회 공인 트레이너)</li>
                    <li>스포츠영양코치 1급 (KSNCA)</li>
                    <li>생활스포츠지도사 2급 (보디빌딩)</li>
                  </ul>
                  <div className="trainer-stat">
                    <div><div className="k">-9.2kg</div><div className="v">담당 평균 감량</div></div>
                    <div><div className="k">400+</div><div className="v">감량 성공 회원</div></div>
                  </div>
                </div>
              </article>
              <article className="trainer-card reveal reveal-d2">
                <div className="trainer-visual" aria-hidden="true">
                  {/* 밴드 교정 스트레칭 실루엣 */}
                  <svg viewBox="0 0 200 220" fill="none" role="img" aria-label="교정 스트레칭 자세 실루엣">
                    <path d="M30 206h140" stroke="#262A22" strokeWidth="3" strokeLinecap="round" />
                    <circle cx="100" cy="44" r="13" fill="#C8FF00" />
                    <path d="M100 58v56" stroke="#C8FF00" strokeWidth="13" strokeLinecap="round" />
                    <path d="M97 70c-16 2-30 0-42-8" stroke="#C8FF00" strokeWidth="9" strokeLinecap="round" />
                    <path d="M103 70c16 2 30 0 42-8" stroke="#C8FF00" strokeWidth="9" strokeLinecap="round" />
                    <path d="M55 62C70 46 130 46 145 62" stroke="#C8FF00" strokeWidth="2.6" strokeDasharray="5 6" opacity=".65" />
                    <path d="M96 114c-3 26-4 54-4 86" stroke="#C8FF00" strokeWidth="11" strokeLinecap="round" />
                    <path d="M104 114c3 26 4 54 4 86" stroke="#C8FF00" strokeWidth="11" strokeLinecap="round" />
                    <path d="M80 202h16M104 202h16" stroke="#C8FF00" strokeWidth="7" strokeLinecap="round" />
                    <path d="M100 20v10M100 190v8" stroke="#C8FF00" strokeWidth="2" strokeDasharray="3 5" opacity=".5" />
                  </svg>
                </div>
                <div className="trainer-body">
                  <p className="trainer-role">Coach · Rehab &amp; Posture</p>
                  <h3>이준영 <small>Lee Junyoung</small></h3>
                  <p className="exp">
                    경력 9년 · 물리치료사 면허 보유 · 재활의학과 운동치료실 4년 근무.
                    통증·수술 이력이 있는 회원의 교정 트레이닝과 복귀 프로그램을 전담합니다.
                  </p>
                  <ul className="certs">
                    <li>물리치료사 면허 (보건복지부)</li>
                    <li>FMS Level 2 (기능성 움직임 평가)</li>
                    <li>NSCA-CPT · 대한운동사협회 임상운동사</li>
                  </ul>
                  <div className="trainer-stat">
                    <div><div className="k">1,700+</div><div className="v">교정 세션</div></div>
                    <div><div className="k">120+</div><div className="v">수술 후 복귀 지원</div></div>
                  </div>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* ================= 후기 · 변화 수치 ================= */}
        <section className="section reviews" id="t16-reviews">
          <div className="wrap">
            <div className="sec-head reveal">
              <p className="eyebrow">Real Results</p>
              <h2 className="h2">숫자로 말하는<br /><span className="stroke">비포</span> <span className="lime">애프터</span></h2>
              <p className="section-desc">
                모든 수치는 회원 동의를 받아 공개하는 실제 인바디 측정 기록입니다. 시작일과 종료일, 같은 기기,
                같은 조건에서 측정했습니다.
              </p>
            </div>
            <div className="review-grid">
              <article className="review-card reveal">
                <div className="ba" role="group" aria-label="체중 변화 82.4kg에서 68.9kg">
                  <div className="col before"><div className="lab">Before</div><div className="val">82.4<small>kg</small></div></div>
                  <svg className="arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 12h15M13 6l6 6-6 6" /></svg>
                  <div className="col after"><div className="lab">After</div><div className="val">68.9<small>kg</small></div></div>
                </div>
                <p className="ba-delta"><span>12주 · 체지방 -13.5kg · 골격근 +1.2kg</span></p>
                <blockquote>
                  헬스장 3년 다니면서 못 뺀 살을 여기서 12주 만에 뺐어요. 매일 아침 식단 사진 보내면 <b>10분 안에 피드백</b>이 옵니다.
                  혼자였으면 백 번은 포기했을 텐데, 주간 인바디로 숫자가 계속 줄어드는 걸 보니까 멈출 수가 없더라고요.
                </blockquote>
                <div className="reviewer">
                  <div className="avatar" aria-hidden="true">J</div>
                  <div><div className="who">정○은 님 (34)</div><div className="what">Burn 12주 과정 · 박세라 코치 담당</div></div>
                </div>
              </article>
              <article className="review-card reveal reveal-d1">
                <div className="ba" role="group" aria-label="골격근량 변화 31.2kg에서 36.5kg">
                  <div className="col before"><div className="lab">Before</div><div className="val">31.2<small>kg</small></div></div>
                  <svg className="arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 12h15M13 6l6 6-6 6" /></svg>
                  <div className="col after"><div className="lab">After</div><div className="val">36.5<small>kg</small></div></div>
                </div>
                <p className="ba-delta"><span>16주 · 골격근 +5.3kg · 3대 중량 +85kg</span></p>
                <blockquote>
                  마른 체형이 콤플렉스였는데 <b>16주 만에 골격근 5.3kg</b>이 붙었습니다. 매 세션 중량과 세트를 기록해 주셔서
                  그래프가 우상향하는 게 눈에 보여요. 데드리프트 60kg에서 시작해서 지금 140kg 칩니다.
                </blockquote>
                <div className="reviewer">
                  <div className="avatar" aria-hidden="true">K</div>
                  <div><div className="who">김○수 님 (29)</div><div className="what">시그니처 1:1 PT · 김도현 코치 담당</div></div>
                </div>
              </article>
              <article className="review-card reveal reveal-d2">
                <div className="ba" role="group" aria-label="체지방률 변화 34.1퍼센트에서 24.8퍼센트">
                  <div className="col before"><div className="lab">Before</div><div className="val">34.1<small>%</small></div></div>
                  <svg className="arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 12h15M13 6l6 6-6 6" /></svg>
                  <div className="col after"><div className="lab">After</div><div className="val">24.8<small>%</small></div></div>
                </div>
                <p className="ba-delta"><span>20주 · 체지방률 -9.3%p · 허리둘레 -11cm</span></p>
                <blockquote>
                  출산 후 허리 통증 때문에 운동을 못 했는데, 이준영 코치님이 <b>교정 8주 → 근력 12주</b>로 단계를 나눠 주셨어요.
                  지금은 통증 없이 스쿼트 하고, 체지방률이 20주 동안 9%포인트 넘게 빠졌습니다.
                </blockquote>
                <div className="reviewer">
                  <div className="avatar" aria-hidden="true">L</div>
                  <div><div className="who">이○진 님 (38)</div><div className="what">Reset 교정 + 1:1 PT · 이준영 코치 담당</div></div>
                </div>
              </article>
            </div>
            <p className="review-note reveal">
              ※ 개인의 신체 조건과 참여도에 따라 결과는 다를 수 있습니다. 위 수치는 특정 회원의 실제 측정 기록이며 평균값이 아닙니다.
            </p>
          </div>
        </section>

        {/* ================= 멤버십 가격 ================= */}
        <section className="section pricing" id="t16-pricing">
          <div className="wrap">
            <div className="sec-head reveal">
              <p className="eyebrow">Membership</p>
              <h2 className="h2">투자할 가치가 있는<br /><span className="lime">멤버십</span></h2>
              <p className="section-desc">
                모든 플랜은 첫 결제 전 무료 체험 세션 1회와 체형 분석이 포함됩니다. 세션은 회당 50분,
                유효기간 내 자유 예약제로 운영됩니다.
              </p>
            </div>
            <div className="price-grid">
              <article className="price-card reveal">
                <h3 className="price-name">Starter 10</h3>
                <p className="price-for">PT가 처음이라 기본기와 운동 습관부터 잡고 싶은 분</p>
                <div className="price-amount">
                  <span className="cur">회당</span><span className="num">79,000</span><span className="per">원 · 총 10회</span>
                </div>
                <p className="price-was"><s>회당 88,000원</s><em>10% 할인 적용가</em></p>
                <ul className="price-feats">
                  <li><CheckIcon />1:1 퍼스널 트레이닝 10회 (유효기간 2개월)</li>
                  <li><CheckIcon />인바디 측정 월 1회 + 기초 체형 분석</li>
                  <li><CheckIcon />운동복 · 수건 · 개인 락커 무료</li>
                  <li className="off"><CheckIcon />매일 식단 피드백</li>
                  <li className="off"><CheckIcon />4주 성과 리포트</li>
                </ul>
                <a href="#t16-contact" className="btn btn-ghost" onClick={handleAnchor}><span>상담 신청</span></a>
              </article>
              <article className="price-card hot reveal reveal-d1">
                <p className="hot-flag"><span>Best · 회원 68% 선택</span></p>
                <h3 className="price-name">Signature 30</h3>
                <p className="price-for">확실한 몸의 변화를 원하는 분을 위한 볼트랩 대표 플랜</p>
                <div className="price-amount">
                  <span className="cur">회당</span><span className="num">69,000</span><span className="per">원 · 총 30회</span>
                </div>
                <p className="price-was"><s>회당 88,000원</s><em>22% 할인 + 체험 1회 추가</em></p>
                <ul className="price-feats">
                  <li><CheckIcon />1:1 퍼스널 트레이닝 30회 (유효기간 5개월)</li>
                  <li><CheckIcon />매일 식단 피드백 (카카오톡 전담 채널)</li>
                  <li><CheckIcon />4주마다 인바디 + 성과 리포트 발행</li>
                  <li><CheckIcon />수업 없는 날 셀프 트레이닝존 무제한</li>
                  <li><CheckIcon />중도 목표 달성 시 잔여 회차 홀딩 가능</li>
                </ul>
                <a href="#t16-contact" className="btn btn-lime" onClick={handleAnchor}><span>가장 인기 플랜 상담</span></a>
              </article>
              <article className="price-card reveal reveal-d2">
                <h3 className="price-name">Black 50</h3>
                <p className="price-for">장기 목표와 최고 수준의 관리를 원하는 분을 위한 프리미엄</p>
                <div className="price-amount">
                  <span className="cur">회당</span><span className="num">59,000</span><span className="per">원 · 총 50회</span>
                </div>
                <p className="price-was"><s>회당 88,000원</s><em>33% 할인 + 듀오 세션 4회</em></p>
                <ul className="price-feats">
                  <li><CheckIcon />1:1 퍼스널 트레이닝 50회 (유효기간 9개월)</li>
                  <li><CheckIcon />Signature 30 혜택 전부 포함</li>
                  <li><CheckIcon />가족·지인과 나눠 쓰는 듀오 세션 4회</li>
                  <li><CheckIcon />분기별 3D 체형 스캔 + 혈액검사 연계 상담</li>
                  <li><CheckIcon />휴가·출장 시 최대 60일 홀딩</li>
                </ul>
                <a href="#t16-contact" className="btn btn-ghost" onClick={handleAnchor}><span>프리미엄 상담</span></a>
              </article>
            </div>
            <p className="price-foot reveal">
              모든 플랜 <b>부가세 포함</b> · 카드 12개월 무이자 할부 가능 · 첫 세션 후 불만족 시 <b>전액 환불</b> 보장
              (잔여 회차 기준 환불 규정은 상담 시 안내)
            </p>
          </div>
        </section>

        {/* ================= 위치 · 운영시간 ================= */}
        <section className="section visit" id="t16-visit">
          <div className="wrap">
            <div className="sec-head reveal">
              <p className="eyebrow">Visit Us</p>
              <h2 className="h2">강남역에서<br /><span className="lime">도보 3분</span></h2>
            </div>
            <div className="visit-grid">
              <div className="map-card reveal" role="img" aria-label="볼트랩 위치 약도: 강남역 4번 출구에서 테헤란로 방면 도보 3분, 볼트타워 5층">
                <svg viewBox="0 0 640 440" fill="none" aria-hidden="true">
                  <rect width="640" height="440" fill="#111311" />
                  {/* 도로망 */}
                  <path d="M-20 300 L660 240" stroke="#262A22" strokeWidth="34" />
                  <path d="M240 -20 L300 460" stroke="#262A22" strokeWidth="26" />
                  <path d="M-20 120 L660 90" stroke="#1C1F1A" strokeWidth="16" />
                  <path d="M480 -20 L520 460" stroke="#1C1F1A" strokeWidth="14" />
                  <path d="M-20 300 L660 240" stroke="#0A0A0A" strokeWidth="2" strokeDasharray="14 12" />
                  <path d="M240 -20 L300 460" stroke="#0A0A0A" strokeWidth="2" strokeDasharray="14 12" />
                  {/* 블록 건물들 */}
                  <rect x="330" y="60" width="90" height="60" fill="#181B16" stroke="#262A22" />
                  <rect x="70" y="150" width="110" height="80" fill="#181B16" stroke="#262A22" />
                  <rect x="360" y="300" width="100" height="70" fill="#181B16" stroke="#262A22" />
                  <rect x="80" y="330" width="90" height="60" fill="#181B16" stroke="#262A22" />
                  <rect x="540" y="140" width="70" height="90" fill="#181B16" stroke="#262A22" />
                  {/* 지하철역 */}
                  <circle cx="268" cy="272" r="17" fill="#0A0A0A" stroke="#C8FF00" strokeWidth="3" />
                  <text x="268" y="278" textAnchor="middle" fill="#C8FF00" fontSize="15" fontWeight="800" fontFamily="Archivo, sans-serif">2</text>
                  <text x="268" y="312" textAnchor="middle" fill="#A9AFA0" fontSize="13" fontFamily="Pretendard, sans-serif">강남역 4번 출구</text>
                  {/* 도보 경로 */}
                  <path d="M286 260 C330 232 360 220 398 196" stroke="#C8FF00" strokeWidth="3" strokeDasharray="2 9" strokeLinecap="round" />
                  {/* 볼트랩 핀 */}
                  <circle cx="410" cy="186" r="30" fill="#C8FF00" opacity=".18" className="map-pin-pulse" />
                  <path d="M410 150c-14 0-24 10-24 23 0 16 24 37 24 37s24-21 24-37c0-13-10-23-24-23Z" fill="#C8FF00" />
                  <path d="M413 160l-8 11h7l-6 11 14-14h-8l6-8h-5Z" fill="#0A0A0A" />
                  <text x="410" y="140" textAnchor="middle" fill="#F4F6EE" fontSize="15" fontWeight="800" fontFamily="Pretendard, sans-serif">VOLT LAB · 볼트타워 5F</text>
                  {/* 나침반 */}
                  <circle cx="588" cy="52" r="20" fill="none" stroke="#262A22" strokeWidth="2" />
                  <path d="M588 38v14M588 38l-5 12M588 38l5 12" stroke="#C8FF00" strokeWidth="2" strokeLinecap="round" />
                  <text x="588" y="86" textAnchor="middle" fill="#6E7566" fontSize="11" fontFamily="Archivo, sans-serif" fontStyle="italic" fontWeight="700">N</text>
                </svg>
                <div className="map-tag">
                  <div>
                    <div className="t1">Gangnam St. Exit 4</div>
                    <div className="t2">도보 3분 · 건물 지하 주차 2시간 무료</div>
                  </div>
                </div>
              </div>
              <dl className="info-rows reveal reveal-d1">
                <div className="info-row">
                  <dt>Address</dt>
                  <dd><b>서울 강남구 테헤란로 12길 24, 볼트타워 5층</b><br />강남역 4번 출구에서 테헤란로 방면 도보 3분</dd>
                </div>
                <div className="info-row">
                  <dt>Hours</dt>
                  <dd>
                    <table className="hours-table">
                      <tbody>
                        <tr><td>평일 (월~금)</td><td>06:00 – 23:00</td></tr>
                        <tr><td>토요일</td><td>08:00 – 20:00</td></tr>
                        <tr><td>일요일 · 공휴일</td><td>09:00 – 18:00</td></tr>
                        <tr className="off"><td>설날 · 추석 당일</td><td>휴무</td></tr>
                      </tbody>
                    </table>
                    <p className="hours-note">※ 100% 예약제로 운영되어 대기 없이 수업이 시작됩니다. 마지막 세션은 마감 1시간 전 시작입니다.</p>
                  </dd>
                </div>
                <div className="info-row">
                  <dt>Contact</dt>
                  <dd><b>02-555-0416</b> · 카카오톡 채널 <b>@voltlab</b><br />상담 가능 시간: 매일 10:00 – 21:00</dd>
                </div>
                <div className="info-row">
                  <dt>Facility</dt>
                  <dd>프라이빗 트레이닝룸 6실 · 개인 샤워실 · 운동복/수건 무료 · 인바디 970 · 3D 체형 스캐너 · 지하 주차 2시간 무료</dd>
                </div>
              </dl>
            </div>
          </div>
        </section>

        {/* ================= FAQ ================= */}
        <section className="section faq" id="t16-faq">
          <div className="wrap">
            <div className="sec-head reveal" style={{ textAlign: 'center' }}>
              <p className="eyebrow" style={{ justifyContent: 'center' }}>FAQ</p>
              <h2 className="h2" style={{ transform: 'skewX(-4deg)' }}>자주 묻는 <span className="lime">질문</span></h2>
            </div>
            <div className="faq-list reveal">
              {FAQS.map((item, i) => (
                <FaqItem
                  key={i}
                  num={'Q' + (i + 1)}
                  question={item.q}
                  answer={item.a}
                  open={openFaq === i}
                  onToggle={() => setOpenFaq((cur) => (cur === i ? -1 : i))}
                />
              ))}
            </div>
          </div>
        </section>

        {/* ================= 최종 CTA ================= */}
        <section className="cta" id="t16-contact">
          <div className="wrap">
            <h2 className="reveal">첫 걸음은<br />공짜다.</h2>
            <p className="reveal reveal-d1">
              무료 체험 세션 1회 + 인바디 측정 + 3D 체형 분석 리포트까지. 결제 권유 없는 상담을 약속합니다.
              이번 달 신규 상담은 <strong>선착순 20명</strong>만 받습니다.
            </p>
            <a href="tel:025550416" className="btn reveal reveal-d2"><span>02-555-0416 전화 상담</span></a>
            <p className="fine reveal reveal-d3">카카오톡 채널 @voltlab 로 문의하시면 10분 내 답변드립니다 (10:00–21:00)</p>
          </div>
        </section>
      </main>

      {/* ================= 푸터 ================= */}
      <footer className="footer">
        <div className="wrap">
          <div className="footer-grid">
            <div>
              <a href="#t16-top" className="logo" aria-label="볼트랩 홈으로" onClick={handleAnchor}>
                <svg className="logo-bolt" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="M13.5 2 4 13.5h6L9.5 22 20 9.5h-6L13.5 2Z" fill="#C8FF00" />
                </svg>
                VOLT<b>LAB</b>
              </a>
              <p className="footer-desc">
                데이터로 설계하고 숫자로 증명하는 강남 프리미엄 퍼스널 트레이닝 스튜디오.
                2019년 오픈 이후 누적 47,000회 이상의 1:1 세션을 진행했습니다.
              </p>
            </div>
            <div className="footer-col">
              <h4>Programs</h4>
              <ul>
                <li><a href="#t16-programs" onClick={handleAnchor}>시그니처 1:1 PT</a></li>
                <li><a href="#t16-programs" onClick={handleAnchor}>듀오 · 소수 그룹</a></li>
                <li><a href="#t16-programs" onClick={handleAnchor}>12주 다이어트</a></li>
                <li><a href="#t16-programs" onClick={handleAnchor}>체형 교정 · 재활</a></li>
              </ul>
            </div>
            <div className="footer-col">
              <h4>Shortcuts</h4>
              <ul>
                <li><a href="#t16-trainers" onClick={handleAnchor}>트레이너 소개</a></li>
                <li><a href="#t16-reviews" onClick={handleAnchor}>변화 후기</a></li>
                <li><a href="#t16-pricing" onClick={handleAnchor}>멤버십 안내</a></li>
                <li><a href="#t16-faq" onClick={handleAnchor}>자주 묻는 질문</a></li>
              </ul>
            </div>
            <div className="footer-col">
              <h4>Contact</h4>
              <ul>
                <li><span>서울 강남구 테헤란로 12길 24, 볼트타워 5층</span></li>
                <li><a href="tel:025550416">02-555-0416</a></li>
                <li><span>카카오톡 @voltlab</span></li>
                <li><span>평일 06:00–23:00 · 주말 별도</span></li>
              </ul>
            </div>
          </div>
          <div className="footer-bottom">
            <span>© 2026 VOLT LAB. All rights reserved. | 사업자등록번호 220-81-00416 | 대표 김도현</span>
            <span>본 페이지는 데모용 템플릿이며 모든 정보는 예시입니다.</span>
          </div>
        </div>
      </footer>

      <button type="button" className={showTop ? 'top-btn show' : 'top-btn'} aria-label="맨 위로 이동" onClick={scrollToTop}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"><path d="M12 19V5M5 12l7-7 7 7" /></svg>
      </button>
    </div>
  );
}
