// ============================================================
//  템플릿: T04Fintech — 온다(ONDA) 자산관리 핀테크 랜딩페이지
//  용도: 로보어드바이저/자산관리 서비스 소개 및 가입 전환
//  메인 컬러: 딥블루 #0B2A5B ~ #1E40AF + 화이트 미니멀
// ============================================================
import { useEffect, useRef, useState } from 'react'

export const meta = {
  id: '04',
  name: '온다 자산관리',
  brand: '온다(ONDA)',
  category: '금융·핀테크',
  color: 'linear-gradient(135deg,#2653D4 0%,#0B2A5B 100%)',
  concept: '신뢰의 딥블루 + 화이트 미니멀 — AI 로보어드바이저 자산관리, 카운트업 지표와 보안 배지로 쌓는 금융 신뢰감',
}

/* ---------- 반복 아이콘 컴포넌트 ---------- */
const Star = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
    <path d="M8 1.5l2 4.1 4.5.7-3.2 3.1.7 4.5L8 11.8l-4 2.1.7-4.5L1.5 6.3 6 5.6 8 1.5z" fill="#C9A24B" />
  </svg>
)
const Check = () => (
  <svg width="15" height="15" viewBox="0 0 15 15" fill="none" aria-hidden="true">
    <path d="m3 8 3 3 6-7" stroke="#1E40AF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)
const Cross = () => (
  <svg width="15" height="15" viewBox="0 0 15 15" fill="none" aria-hidden="true">
    <path d="M4 4l7 7M11 4l-7 7" stroke="#98A6C3" strokeWidth="1.8" strokeLinecap="round" />
  </svg>
)
const ShieldSm = () => (
  <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <path d="M8 1.5 13.5 4v3.6c0 3.4-2.3 5.9-5.5 6.9-3.2-1-5.5-3.5-5.5-6.9V4L8 1.5Z" stroke="#0E9F6E" strokeWidth="1.5" strokeLinejoin="round" />
    <path d="m5.7 8 1.6 1.6 3-3.2" stroke="#0E9F6E" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)
const ArrowMore = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
    <path d="M2.5 7h9m0 0L8 3.5M11.5 7 8 10.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)
const CheckCircle = () => (
  <span className="ci">
    <svg width="13" height="13" viewBox="0 0 13 13" fill="none" aria-hidden="true">
      <path d="m2.5 7 3 3 5-6.5" stroke="#1E40AF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  </span>
)
const Logo = ({ size = 30, gradId }) => (
  <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
    <rect width="32" height="32" rx="9" fill={'url(#' + gradId + ')'} />
    <path d="M8 20.5 13 14l4 4.5L24 10" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
    <circle cx="24" cy="10" r="2.4" fill="#7DE8B8" />
    <defs>
      <linearGradient id={gradId} x1="0" y1="0" x2="32" y2="32">
        <stop stopColor="#2653D4" />
        <stop offset="1" stopColor="#0B2A5B" />
      </linearGradient>
    </defs>
  </svg>
)

/* ---------- 데이터 ---------- */
const FAQS = [
  {
    q: '정말 10만원으로 시작할 수 있나요?',
    a: '네, 최소 투자금은 10만원입니다. 소액으로도 분산 투자가 가능하도록 소수점 단위 ETF 매매를 지원합니다. 자동 적립식 투자를 설정하면 매달 원하는 날짜에 원하는 금액이 자동으로 투자됩니다.',
  },
  {
    q: '원금 손실 가능성이 있나요?',
    a: '있습니다. 온다는 예·적금이 아닌 투자 상품이므로 시장 상황에 따라 원금 손실이 발생할 수 있으며, 예금자보호법의 보호 대상이 아닙니다. 다만 전 세계 분산 투자와 하방 방어 시스템으로 변동성을 체계적으로 관리하며, 투자 성향 진단을 통해 감내 가능한 위험 수준 안에서만 운용합니다.',
  },
  {
    q: '중도에 해지하면 수수료가 있나요?',
    a: '해지 수수료는 없습니다. 언제든 앱에서 전액 또는 일부 출금을 신청할 수 있으며, 보유 자산 매도 후 영업일 기준 2~3일 내에 연결 계좌로 입금됩니다. 이용한 기간만큼의 운용 수수료만 일할 계산되어 정산됩니다.',
  },
  {
    q: '회사가 망하면 제 돈은 어떻게 되나요?',
    a: '고객의 예치금과 증권은 온다의 회사 자산과 법적으로 분리되어 있습니다. 현금은 세종자산신탁에 신탁 보관되고, 증권은 한국예탁결제원에 고객 명의로 예탁됩니다. 따라서 회사에 문제가 생기더라도 고객 자산은 그대로 보호되며 반환 절차를 통해 돌려받을 수 있습니다.',
  },
  {
    q: 'ISA나 연금저축 계좌로도 이용할 수 있나요?',
    a: '네, 스탠다드 플랜 이상에서 ISA(개인종합자산관리계좌)와 연금저축 계좌 운용을 지원합니다. 계좌별 세제 혜택 한도를 자동으로 추적하고, 절세 효과가 큰 계좌부터 채우는 납입 순서까지 안내해 드립니다. 기존 타사 연금저축의 이전(계약이전)도 앱에서 신청할 수 있습니다.',
  },
  {
    q: 'AI가 운용한다는데, 사람의 관리는 없나요?',
    a: 'AI 엔진의 모든 운용 전략은 평균 경력 14년의 자산운용 전문가로 구성된 투자위원회가 매주 검증합니다. 알고리즘이 제안한 리밸런싱이라도 시장 특이 상황에서는 위원회 승인 후 집행되는 이중 안전장치를 두고 있습니다.',
  },
]

const REVIEWS = [
  {
    quote: (
      <>주식 앱을 하루에 서른 번씩 열어보던 제가, 이제는 <b>주간 리포트만 확인</b>합니다. 지난 4월 급락장에서 방어 모드가 작동하는 걸 보고 완전히 신뢰하게 됐어요. 마음이 편한 투자가 뭔지 처음 알았습니다.</>
    ),
    initial: '김', avClass: 'av-1', name: '김지현', role: '직장인 · 스탠다드 플랜 2년차',
  },
  {
    quote: (
      <>은퇴 자금이라 겁이 많았는데, 예치금이 <b>신탁으로 분리 보관</b>된다는 설명에 안심하고 시작했습니다. 연금저축 계좌 세금까지 챙겨주는 건 기존 PB 서비스에서도 못 받아본 관리예요. 아들 내외에게도 추천했습니다.</>
    ),
    initial: '박', avClass: 'av-2', name: '박성만', role: '은퇴 준비 중 · 프라이빗 플랜',
  },
  {
    quote: (
      <>사회초년생이라 10만원으로 시작했어요. 매달 30만원씩 자동이체 걸어두니 <b>18개월 만에 목표 달성률 62%</b>. 목표가 눈에 보이니까 소비 습관까지 바뀌더라고요. 수수료 계산이 투명한 것도 마음에 듭니다.</>
    ),
    initial: '이', avClass: 'av-3', name: '이수아', role: '사회초년생 · 라이트 플랜 18개월차',
  },
]

const STATS = [
  { target: 38500, suffix: '억', unit: '원', label: '누적 관리 자산', delay: undefined },
  { target: 1284000, suffix: '', unit: '명', label: '함께하는 투자자', delay: '1' },
  { target: 12.4, decimals: 1, suffix: '', unit: '%', label: '최근 3년 연평균 수익률*', delay: '2' },
  { target: 4.9, decimals: 1, suffix: '', unit: '점', label: '앱스토어 평균 평점', delay: '3' },
]

const ALLOCS = [
  { color: '#1E40AF', name: '글로벌 주식 ETF', pct: 46 },
  { color: '#3B6AF0', name: '국내 주식 ETF', pct: 18 },
  { color: '#8FB0F5', name: '글로벌 채권', pct: 24 },
  { color: '#C9A24B', name: '금 · 대체자산', pct: 12 },
]

const NAV_LINKS = [
  { href: '#t04-features', label: '서비스' },
  { href: '#t04-portfolio', label: '포트폴리오' },
  { href: '#t04-security', label: '보안' },
  { href: '#t04-pricing', label: '수수료' },
  { href: '#t04-faq', label: 'FAQ' },
]

export default function T04Fintech() {
  const rootRef = useRef(null)
  const faqRefs = useRef([])
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [openFaq, setOpenFaq] = useState(-1)
  const [email, setEmail] = useState('')
  const [ctaMsg, setCtaMsg] = useState(null) // { text, ok }

  /* 내비게이션 스크롤 상태 + 데스크톱 전환 시 메뉴 닫기 */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    const onResize = () => { if (window.innerWidth > 820) setMenuOpen(false) }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onResize)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onResize)
    }
  }, [])

  /* 스크롤 등장 애니메이션 + 숫자 카운트업 (IntersectionObserver) */
  useEffect(() => {
    const root = rootRef.current
    if (!root) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const reveals = root.querySelectorAll('.reveal')
    const counts = root.querySelectorAll('.countup')
    const rafIds = new Set()

    const format = (value, decimals) =>
      value.toLocaleString('ko-KR', { minimumFractionDigits: decimals, maximumFractionDigits: decimals })

    const setFinal = (el) => {
      const target = parseFloat(el.dataset.target)
      const decimals = parseInt(el.dataset.decimals || '0', 10)
      el.textContent = format(target, decimals) + (el.dataset.suffix || '')
    }

    const animateCount = (el) => {
      if (reduced) { setFinal(el); return }
      const target = parseFloat(el.dataset.target)
      const decimals = parseInt(el.dataset.decimals || '0', 10)
      const suffix = el.dataset.suffix || ''
      const duration = 2000
      const start = performance.now()
      const tick = (now) => {
        const progress = Math.min((now - start) / duration, 1)
        // easeOutExpo — 끝으로 갈수록 부드럽게 감속
        const eased = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress)
        el.textContent = format(target * eased, decimals) + suffix
        if (progress < 1) rafIds.add(requestAnimationFrame(tick))
        else el.textContent = format(target, decimals) + suffix
      }
      rafIds.add(requestAnimationFrame(tick))
    }

    let io = null
    let countIO = null
    if (!('IntersectionObserver' in window) || reduced) {
      reveals.forEach((el) => el.classList.add('is-in'))
      counts.forEach(setFinal)
    } else {
      io = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in')
            io.unobserve(entry.target)
          }
        })
      }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' })
      reveals.forEach((el) => io.observe(el))

      countIO = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCount(entry.target)
            countIO.unobserve(entry.target)
          }
        })
      }, { threshold: 0.5 })
      counts.forEach((el) => countIO.observe(el))
    }

    return () => {
      if (io) io.disconnect()
      if (countIO) countIO.disconnect()
      rafIds.forEach((id) => cancelAnimationFrame(id))
    }
  }, [])

  /* 부드러운 앵커 스크롤 (고정 헤더 오프셋 보정) */
  const handleAnchor = (e) => {
    const href = e.currentTarget.getAttribute('href')
    if (!href || href.length < 2 || !href.startsWith('#')) return
    const target = rootRef.current ? rootRef.current.querySelector(href) : null
    if (!target) return
    e.preventDefault()
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const top = target.getBoundingClientRect().top + window.scrollY - 84
    window.scrollTo({ top, behavior: reduced ? 'auto' : 'smooth' })
    setMenuOpen(false)
  }

  const toggleFaq = (i) => setOpenFaq((prev) => (prev === i ? -1 : i))

  const onSubmit = (e) => {
    e.preventDefault()
    const value = email.trim()
    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value)
    if (!valid) {
      setCtaMsg({ text: '올바른 이메일 주소를 입력해 주세요.', ok: false })
      return
    }
    setCtaMsg({ text: '신청 완료! 진단 링크와 쿠폰을 메일로 보내드렸어요.', ok: true })
    setEmail('')
  }

  return (
    <div className="t04" ref={rootRef} id="t04-top">
      <style>{`
/* ==========================================================
   0. 디자인 토큰 (T04 스코프)
========================================================== */
.t04{
  --navy-900:#081D40;
  --navy-800:#0B2A5B;
  --navy-700:#123A78;
  --blue-600:#1E40AF;
  --blue-500:#2653D4;
  --blue-400:#3B6AF0;
  --blue-100:#DCE6FB;
  --blue-50:#EFF4FD;
  --ink-900:#0E1526;
  --ink-700:#33415C;
  --ink-500:#5A6A8A;
  --ink-300:#98A6C3;
  --line:#E3E9F4;
  --bg:#FFFFFF;
  --bg-soft:#F6F9FE;
  --gold:#C9A24B;
  --green:#0E9F6E;
  --radius-lg:24px;
  --radius-md:16px;
  --shadow-sm:0 2px 8px rgba(11,42,91,.06);
  --shadow-md:0 10px 30px rgba(11,42,91,.10);
  --shadow-lg:0 24px 60px rgba(8,29,64,.18);
  --t04-font:"Pretendard Variable",Pretendard,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;
  --maxw:1180px;
}
/* ==========================================================
   1. 리셋 & 베이스 (스코프 한정)
========================================================== */
.t04,.t04 *,.t04 *::before,.t04 *::after{margin:0;padding:0;box-sizing:border-box}
.t04{
  font-family:var(--t04-font);
  color:var(--ink-900);
  background:var(--bg);
  line-height:1.6;
  font-size:16px;
  letter-spacing:-0.01em;
  overflow-x:clip;
}
.t04 img,.t04 svg{max-width:100%;display:block}
.t04 button{font-family:inherit;cursor:pointer;border:none;background:none}
.t04 a{color:inherit;text-decoration:none}
.t04 ul,.t04 ol{list-style:none}
.t04 input{font-family:inherit}
.t04 ::selection{background:var(--blue-400);color:#fff}
.t04 .container{max-width:var(--maxw);margin:0 auto;padding:0 24px}
.t04 .section{padding:104px 0}
.t04 .section-soft{background:var(--bg-soft)}
.t04 .eyebrow{
  display:inline-flex;align-items:center;gap:8px;
  font-size:13px;font-weight:700;letter-spacing:.12em;
  color:var(--blue-500);text-transform:uppercase;
  margin-bottom:16px;
}
.t04 .eyebrow::before{content:"";width:24px;height:2px;background:var(--blue-500);border-radius:2px}
.t04 .h2{
  font-size:clamp(28px,4vw,42px);
  font-weight:800;line-height:1.28;letter-spacing:-0.03em;
  color:var(--navy-900);
}
.t04 .sub{
  margin-top:16px;font-size:clamp(15px,1.6vw,18px);
  color:var(--ink-500);max-width:620px;
}
.t04 .center{text-align:center}
.t04 .center .sub{margin-left:auto;margin-right:auto}
/* ==========================================================
   2. 스크롤 등장 애니메이션
========================================================== */
.t04 .reveal{opacity:0;transform:translateY(28px);transition:opacity .7s cubic-bezier(.22,.61,.36,1),transform .7s cubic-bezier(.22,.61,.36,1)}
.t04 .reveal.is-in{opacity:1;transform:none}
.t04 .reveal[data-delay="1"]{transition-delay:.1s}
.t04 .reveal[data-delay="2"]{transition-delay:.2s}
.t04 .reveal[data-delay="3"]{transition-delay:.3s}
.t04 .reveal[data-delay="4"]{transition-delay:.4s}
@media (prefers-reduced-motion:reduce){
  .t04 .reveal{opacity:1;transform:none;transition:none}
  .t04 *,.t04 *::before,.t04 *::after{animation-duration:.001s!important;animation-iteration-count:1!important;transition-duration:.001s!important}
}
/* ==========================================================
   3. 내비게이션
========================================================== */
.t04 .nav{
  position:sticky;top:0;z-index:100;
  background:rgba(255,255,255,.85);
  backdrop-filter:blur(14px);
  -webkit-backdrop-filter:blur(14px);
  border-bottom:1px solid transparent;
  transition:border-color .3s,box-shadow .3s;
}
.t04 .nav.is-scrolled{border-bottom-color:var(--line);box-shadow:var(--shadow-sm)}
.t04 .nav-inner{
  max-width:var(--maxw);margin:0 auto;padding:0 24px;
  height:72px;display:flex;align-items:center;justify-content:space-between;gap:24px;
}
.t04 .logo{display:flex;align-items:center;gap:10px;font-size:22px;font-weight:800;letter-spacing:-0.02em;color:var(--navy-900)}
.t04 .logo svg{flex:none}
.t04 .nav-links{display:flex;align-items:center;gap:36px}
.t04 .nav-links a{
  font-size:15px;font-weight:600;color:var(--ink-700);
  position:relative;padding:6px 0;transition:color .2s;
}
.t04 .nav-links a::after{
  content:"";position:absolute;left:0;bottom:0;width:100%;height:2px;
  background:var(--blue-500);border-radius:2px;
  transform:scaleX(0);transform-origin:left;transition:transform .25s;
}
.t04 .nav-links a:hover{color:var(--blue-500)}
.t04 .nav-links a:hover::after{transform:scaleX(1)}
.t04 .nav-cta{display:flex;align-items:center;gap:12px}
.t04 .btn{
  display:inline-flex;align-items:center;justify-content:center;gap:8px;
  font-weight:700;font-size:15px;border-radius:12px;
  padding:13px 26px;transition:transform .18s,box-shadow .18s,background .18s,color .18s;
  will-change:transform;
}
.t04 .btn:active{transform:translateY(1px) scale(.98)}
.t04 .btn-primary{
  background:linear-gradient(135deg,var(--blue-600),var(--navy-800));
  color:#fff;box-shadow:0 8px 20px rgba(30,64,175,.28);
}
.t04 .btn-primary:hover{transform:translateY(-2px);box-shadow:0 14px 28px rgba(30,64,175,.36)}
.t04 .btn-ghost{color:var(--navy-800);border:1.5px solid var(--line);background:#fff}
.t04 .btn-ghost:hover{border-color:var(--blue-400);color:var(--blue-500);transform:translateY(-2px)}
.t04 .btn-white{background:#fff;color:var(--navy-800);box-shadow:0 8px 24px rgba(0,0,0,.18)}
.t04 .btn-white:hover{transform:translateY(-2px);box-shadow:0 14px 32px rgba(0,0,0,.25)}
.t04 .btn-lg{padding:16px 34px;font-size:16px;border-radius:14px}
.t04 .hamburger{
  display:none;width:44px;height:44px;border-radius:10px;
  align-items:center;justify-content:center;flex-direction:column;gap:5px;
}
.t04 .hamburger span{
  display:block;width:22px;height:2px;background:var(--navy-900);
  border-radius:2px;transition:transform .3s,opacity .3s;
}
.t04 .hamburger.is-open span:nth-child(1){transform:translateY(7px) rotate(45deg)}
.t04 .hamburger.is-open span:nth-child(2){opacity:0}
.t04 .hamburger.is-open span:nth-child(3){transform:translateY(-7px) rotate(-45deg)}
.t04 .mobile-menu{
  display:none;position:fixed;inset:72px 0 auto 0;z-index:99;
  background:#fff;border-bottom:1px solid var(--line);
  box-shadow:var(--shadow-md);
  padding:12px 24px 28px;
  transform:translateY(-12px);opacity:0;pointer-events:none;
  transition:transform .3s,opacity .3s;
}
.t04 .mobile-menu.is-open{transform:none;opacity:1;pointer-events:auto}
.t04 .mobile-menu a{
  display:block;padding:15px 4px;font-size:17px;font-weight:600;
  color:var(--ink-900);border-bottom:1px solid var(--bg-soft);
}
.t04 .mobile-menu a.btn{display:flex;width:100%;margin-top:18px;color:#fff;border-bottom:none}
/* ==========================================================
   4. 히어로
========================================================== */
.t04 .hero{
  position:relative;overflow:hidden;
  background:
    radial-gradient(1100px 600px at 85% -10%,rgba(59,106,240,.16),transparent 60%),
    radial-gradient(800px 500px at -10% 40%,rgba(30,64,175,.08),transparent 60%),
    linear-gradient(180deg,#FBFCFF 0%,#F2F6FD 100%);
}
.t04 .hero::before{
  content:"";position:absolute;inset:0;
  background-image:
    linear-gradient(rgba(30,64,175,.05) 1px,transparent 1px),
    linear-gradient(90deg,rgba(30,64,175,.05) 1px,transparent 1px);
  background-size:56px 56px;
  mask-image:radial-gradient(700px 500px at 70% 30%,#000 0%,transparent 75%);
  -webkit-mask-image:radial-gradient(700px 500px at 70% 30%,#000 0%,transparent 75%);
}
.t04 .hero-inner{
  position:relative;max-width:var(--maxw);margin:0 auto;
  padding:88px 24px 110px;
  display:grid;grid-template-columns:1.05fr .95fr;gap:56px;align-items:center;
}
.t04 .hero-badge{
  display:inline-flex;align-items:center;gap:8px;
  background:#fff;border:1px solid var(--blue-100);
  color:var(--navy-800);font-size:13.5px;font-weight:700;
  padding:8px 16px;border-radius:999px;box-shadow:var(--shadow-sm);
  margin-bottom:24px;
}
.t04 .hero-badge .dot{width:7px;height:7px;border-radius:50%;background:var(--green);animation:t04-pulse 2s infinite}
@keyframes t04-pulse{0%,100%{box-shadow:0 0 0 0 rgba(14,159,110,.4)}50%{box-shadow:0 0 0 6px rgba(14,159,110,0)}}
.t04 .hero h1{
  font-size:clamp(36px,5.2vw,60px);
  font-weight:900;line-height:1.18;letter-spacing:-0.04em;
  color:var(--navy-900);
}
.t04 .hero h1 .accent{
  background:linear-gradient(120deg,var(--blue-500),var(--navy-800));
  -webkit-background-clip:text;background-clip:text;color:transparent;
}
.t04 .hero-sub{
  margin-top:22px;font-size:clamp(16px,1.8vw,19px);
  color:var(--ink-500);max-width:520px;line-height:1.7;
  word-break:keep-all;
}
.t04 .hero-actions{display:flex;gap:14px;margin-top:36px;flex-wrap:wrap}
.t04 .hero-trust{
  display:flex;align-items:center;gap:18px;margin-top:40px;
  font-size:13.5px;color:var(--ink-500);flex-wrap:wrap;
}
.t04 .hero-trust li{display:flex;align-items:center;gap:7px;font-weight:600}
.t04 .hero-trust svg{flex:none}
/* ----- 히어로: 앱 카드 목업 ----- */
.t04 .hero-visual{position:relative;min-height:520px}
.t04 .phone{
  position:relative;z-index:2;width:min(340px,100%);margin:0 auto;
  background:linear-gradient(165deg,var(--navy-800),var(--navy-900));
  border-radius:36px;padding:14px;
  box-shadow:var(--shadow-lg),inset 0 1px 0 rgba(255,255,255,.12);
  animation:t04-float 7s ease-in-out infinite;
}
@keyframes t04-float{0%,100%{transform:translateY(0)}50%{transform:translateY(-14px)}}
.t04 .phone-screen{
  background:linear-gradient(180deg,#0D2C5E 0%,#0A2350 100%);
  border-radius:26px;overflow:hidden;padding:22px 18px 20px;color:#fff;
}
.t04 .phone-top{display:flex;justify-content:space-between;align-items:center;font-size:12px;color:rgba(255,255,255,.65);margin-bottom:18px}
.t04 .phone-label{font-size:12.5px;color:rgba(255,255,255,.6);letter-spacing:.02em}
.t04 .phone-amount{font-size:29px;font-weight:800;letter-spacing:-0.02em;margin-top:4px}
.t04 .phone-change{
  display:inline-flex;align-items:center;gap:5px;margin-top:8px;
  font-size:12.5px;font-weight:700;color:#7DE8B8;
  background:rgba(14,159,110,.18);padding:4px 10px;border-radius:999px;
}
.t04 .phone-chart{margin:18px -4px 6px}
.t04 .phone-chart .line-path{
  stroke-dasharray:480;stroke-dashoffset:480;
  animation:t04-draw 2.6s .5s cubic-bezier(.4,0,.2,1) forwards;
}
.t04 .phone-chart .area-path{opacity:0;animation:t04-fadein 1.2s 1.6s forwards}
@keyframes t04-draw{to{stroke-dashoffset:0}}
@keyframes t04-fadein{to{opacity:1}}
.t04 .phone-row{
  display:flex;align-items:center;justify-content:space-between;
  background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.08);
  border-radius:14px;padding:12px 14px;margin-top:10px;
}
.t04 .phone-row .name{display:flex;align-items:center;gap:10px;font-size:13.5px;font-weight:600}
.t04 .coin{
  width:30px;height:30px;border-radius:10px;display:flex;align-items:center;justify-content:center;
  font-size:11px;font-weight:800;
}
.t04 .coin-a{background:linear-gradient(135deg,#3B6AF0,#7C9BF7);color:#fff}
.t04 .coin-b{background:linear-gradient(135deg,#C9A24B,#E8CE93);color:#5A430F}
.t04 .phone-row .val{text-align:right;font-size:13px}
.t04 .phone-row .val b{display:block;font-weight:700}
.t04 .phone-row .val span{font-size:11.5px;color:#7DE8B8}
/* 플로팅 도넛 카드 */
.t04 .float-card{
  position:absolute;z-index:3;background:#fff;border-radius:18px;
  box-shadow:var(--shadow-md);border:1px solid var(--line);
  padding:16px 18px;
}
.t04 .float-donut{
  right:max(0px,calc(50% - 320px));top:44px;width:214px;
  display:flex;gap:14px;align-items:center;
  animation:t04-float 8s 1s ease-in-out infinite;
}
.t04 .float-donut .meta{font-size:12px;color:var(--ink-500);line-height:1.5}
.t04 .float-donut .meta b{display:block;font-size:14px;color:var(--navy-900);margin-bottom:6px}
.t04 .legend{display:flex;flex-direction:column;gap:4px}
.t04 .legend i{display:inline-block;width:8px;height:8px;border-radius:3px;margin-right:6px}
.t04 .float-yield{
  left:max(0px,calc(50% - 310px));bottom:52px;
  animation:t04-float 9s .6s ease-in-out infinite;
}
.t04 .float-yield .k{font-size:12px;color:var(--ink-500);font-weight:600}
.t04 .float-yield .v{font-size:22px;font-weight:800;color:var(--green);letter-spacing:-0.02em}
.t04 .float-yield .v small{font-size:12px;color:var(--ink-500);font-weight:600;margin-left:4px}
/* ==========================================================
   5. 파트너 스트립
========================================================== */
.t04 .partners{border-top:1px solid var(--line);border-bottom:1px solid var(--line);background:#fff}
.t04 .partners-inner{max-width:var(--maxw);margin:0 auto;padding:26px 24px;display:flex;align-items:center;gap:20px;flex-wrap:wrap;justify-content:center}
.t04 .partners-label{font-size:13px;font-weight:700;color:var(--ink-300);letter-spacing:.08em;white-space:nowrap}
.t04 .partners-list{display:flex;gap:36px;flex-wrap:wrap;justify-content:center}
.t04 .partners-list span{
  font-size:16px;font-weight:800;color:#B7C2D8;letter-spacing:-0.01em;
  transition:color .25s;user-select:none;
}
.t04 .partners-list span:hover{color:var(--navy-800)}
/* ==========================================================
   6. 수치 카운트업
========================================================== */
.t04 .stats{background:linear-gradient(160deg,var(--navy-800) 0%,var(--navy-900) 70%);color:#fff;position:relative;overflow:hidden}
.t04 .stats::before{
  content:"";position:absolute;inset:0;
  background:radial-gradient(700px 320px at 80% 0%,rgba(59,106,240,.3),transparent 65%);
}
.t04 .stats-grid{
  position:relative;display:grid;grid-template-columns:repeat(4,1fr);gap:32px;
  padding:74px 0;
}
.t04 .stat{text-align:center;padding:0 12px}
.t04 .stat .num{
  font-size:clamp(30px,3.6vw,44px);font-weight:900;letter-spacing:-0.03em;
  font-variant-numeric:tabular-nums;line-height:1.15;
}
.t04 .stat .num .unit{font-size:.52em;font-weight:700;color:#9FB6E8;margin-left:2px}
.t04 .stat .label{margin-top:10px;font-size:14px;color:#9FB6E8;font-weight:600}
.t04 .stat + .stat{border-left:1px solid rgba(255,255,255,.12)}
.t04 .stats-note{position:relative;text-align:center;font-size:12px;color:#7E97C9;padding-bottom:34px;margin-top:-30px}
/* ==========================================================
   7. 핵심 기능
========================================================== */
.t04 .features-grid{
  display:grid;grid-template-columns:repeat(2,1fr);gap:26px;margin-top:56px;
}
.t04 .feature{
  background:#fff;border:1px solid var(--line);border-radius:var(--radius-lg);
  padding:38px 34px;position:relative;overflow:hidden;
  transition:transform .25s,box-shadow .25s,border-color .25s;
}
.t04 .feature::after{
  content:"";position:absolute;left:0;top:0;width:100%;height:3px;
  background:linear-gradient(90deg,var(--blue-500),var(--blue-400));
  transform:scaleX(0);transform-origin:left;transition:transform .35s;
}
.t04 .feature:hover{transform:translateY(-6px);box-shadow:var(--shadow-md);border-color:var(--blue-100)}
.t04 .feature:hover::after{transform:scaleX(1)}
.t04 .feature-icon{
  width:56px;height:56px;border-radius:16px;
  background:linear-gradient(135deg,var(--blue-50),var(--blue-100));
  display:flex;align-items:center;justify-content:center;margin-bottom:22px;
}
.t04 .feature h3{font-size:20px;font-weight:800;color:var(--navy-900);letter-spacing:-0.02em;margin-bottom:10px}
.t04 .feature p{font-size:15px;color:var(--ink-500);word-break:keep-all}
.t04 .feature .more{
  display:inline-flex;align-items:center;gap:6px;margin-top:18px;
  font-size:14px;font-weight:700;color:var(--blue-500);
}
.t04 .feature .more svg{transition:transform .2s}
.t04 .feature:hover .more svg{transform:translateX(4px)}
/* ==========================================================
   8. 포트폴리오 쇼케이스
========================================================== */
.t04 .showcase{display:grid;grid-template-columns:1fr 1fr;gap:64px;align-items:center;margin-top:24px}
.t04 .showcase-card{
  background:#fff;border:1px solid var(--line);border-radius:var(--radius-lg);
  box-shadow:var(--shadow-md);padding:36px 32px;
}
.t04 .showcase-card h4{font-size:16px;font-weight:800;color:var(--navy-900)}
.t04 .showcase-card .caption{font-size:13px;color:var(--ink-500);margin-top:4px}
.t04 .donut-wrap{display:flex;align-items:center;gap:30px;margin-top:26px;flex-wrap:wrap}
.t04 .donut-center-label{fill:var(--ink-500);font-weight:600}
.t04 .donut-center-value{fill:var(--navy-900);font-weight:800;letter-spacing:-0.02em}
.t04 .alloc{flex:1;min-width:180px;display:flex;flex-direction:column;gap:14px}
.t04 .alloc-row{display:flex;align-items:center;gap:10px;font-size:14px}
.t04 .alloc-row i{width:10px;height:10px;border-radius:3px;flex:none}
.t04 .alloc-row .name{color:var(--ink-700);font-weight:600}
.t04 .alloc-row .pct{margin-left:auto;font-weight:800;color:var(--navy-900);font-variant-numeric:tabular-nums}
.t04 .alloc-bar{height:6px;border-radius:99px;background:var(--bg-soft);overflow:hidden;margin-top:-8px}
.t04 .alloc-bar span{display:block;height:100%;border-radius:99px;transform:scaleX(0);transform-origin:left;transition:transform 1s .3s cubic-bezier(.22,.61,.36,1)}
.t04 .is-in .alloc-bar span{transform:scaleX(1)}
.t04 .check-list{margin-top:28px;display:flex;flex-direction:column;gap:18px}
.t04 .check-list li{display:flex;gap:14px;align-items:flex-start}
.t04 .check-list .ci{
  flex:none;width:26px;height:26px;border-radius:50%;
  background:var(--blue-50);display:flex;align-items:center;justify-content:center;margin-top:2px;
}
.t04 .check-list b{display:block;font-size:16px;color:var(--navy-900);font-weight:700}
.t04 .check-list p{font-size:14.5px;color:var(--ink-500);word-break:keep-all}
/* ==========================================================
   9. 보안 · 신뢰 배지
========================================================== */
.t04 .trust{background:var(--navy-900);color:#fff;position:relative;overflow:hidden}
.t04 .trust::before{
  content:"";position:absolute;inset:0;
  background:radial-gradient(800px 400px at 15% 100%,rgba(38,83,212,.25),transparent 60%);
}
.t04 .trust .h2{color:#fff}
.t04 .trust .sub{color:#9FB6E8}
.t04 .trust-grid{
  position:relative;display:grid;grid-template-columns:repeat(4,1fr);gap:22px;margin-top:56px;
}
.t04 .badge-card{
  background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.12);
  border-radius:var(--radius-md);padding:30px 24px;text-align:center;
  transition:transform .25s,background .25s,border-color .25s;
}
.t04 .badge-card:hover{transform:translateY(-6px);background:rgba(255,255,255,.09);border-color:rgba(125,155,247,.5)}
.t04 .badge-icon{
  width:64px;height:64px;margin:0 auto 18px;border-radius:18px;
  background:linear-gradient(150deg,rgba(59,106,240,.35),rgba(59,106,240,.08));
  border:1px solid rgba(125,155,247,.35);
  display:flex;align-items:center;justify-content:center;
}
.t04 .badge-card h4{font-size:16px;font-weight:800;letter-spacing:-0.01em}
.t04 .badge-card p{margin-top:8px;font-size:13px;color:#9FB6E8;line-height:1.6;word-break:keep-all}
.t04 .trust-foot{
  position:relative;margin-top:44px;text-align:center;font-size:13px;color:#7E97C9;
  display:flex;justify-content:center;gap:10px;flex-wrap:wrap;
}
.t04 .trust-foot span{display:inline-flex;align-items:center;gap:6px}
/* ==========================================================
   10. 요금제
========================================================== */
.t04 .pricing-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:26px;margin-top:56px;align-items:stretch}
.t04 .price-card{
  background:#fff;border:1.5px solid var(--line);border-radius:var(--radius-lg);
  padding:40px 34px;display:flex;flex-direction:column;position:relative;
  transition:transform .25s,box-shadow .25s,border-color .25s;
}
.t04 .price-card:hover{transform:translateY(-8px);box-shadow:var(--shadow-md)}
.t04 .price-card.is-hot{
  border-color:var(--blue-500);
  box-shadow:0 20px 50px rgba(30,64,175,.16);
  background:linear-gradient(180deg,#fff 0%,var(--blue-50) 140%);
}
.t04 .hot-tag{
  position:absolute;top:-14px;left:50%;transform:translateX(-50%);
  background:linear-gradient(135deg,var(--blue-500),var(--navy-800));
  color:#fff;font-size:12px;font-weight:800;letter-spacing:.04em;
  padding:6px 16px;border-radius:999px;box-shadow:0 6px 16px rgba(30,64,175,.35);
  white-space:nowrap;
}
.t04 .price-card .plan{font-size:15px;font-weight:800;color:var(--blue-500);letter-spacing:.02em}
.t04 .price-card .fee{margin-top:14px;display:flex;align-items:baseline;gap:6px}
.t04 .price-card .fee b{font-size:42px;font-weight:900;letter-spacing:-0.03em;color:var(--navy-900);font-variant-numeric:tabular-nums}
.t04 .price-card .fee span{font-size:14px;color:var(--ink-500);font-weight:600}
.t04 .price-card .desc{margin-top:10px;font-size:14px;color:var(--ink-500);word-break:keep-all}
.t04 .price-card ul{margin:26px 0 30px;display:flex;flex-direction:column;gap:12px;flex:1}
.t04 .price-card ul li{display:flex;gap:10px;align-items:flex-start;font-size:14.5px;color:var(--ink-700)}
.t04 .price-card ul li svg{flex:none;margin-top:3px}
.t04 .price-card ul li.off{color:var(--ink-300)}
.t04 .price-card .btn{width:100%}
.t04 .pricing-note{margin-top:26px;text-align:center;font-size:12.5px;color:var(--ink-300)}
/* ==========================================================
   11. 고객 후기
========================================================== */
.t04 .reviews-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:26px;margin-top:56px}
.t04 .review{
  background:#fff;border:1px solid var(--line);border-radius:var(--radius-lg);
  padding:34px 30px;display:flex;flex-direction:column;gap:18px;
  transition:transform .25s,box-shadow .25s;
}
.t04 .review:hover{transform:translateY(-6px);box-shadow:var(--shadow-md)}
.t04 .stars{display:flex;gap:3px}
.t04 .review blockquote{font-size:15.5px;color:var(--ink-700);line-height:1.75;word-break:keep-all;flex:1}
.t04 .review blockquote b{color:var(--navy-900)}
.t04 .reviewer{display:flex;align-items:center;gap:13px;padding-top:18px;border-top:1px solid var(--bg-soft)}
.t04 .avatar{
  width:44px;height:44px;border-radius:50%;flex:none;
  display:flex;align-items:center;justify-content:center;
  font-weight:800;font-size:15px;color:#fff;
}
.t04 .av-1{background:linear-gradient(135deg,#3B6AF0,#123A78)}
.t04 .av-2{background:linear-gradient(135deg,#C9A24B,#8A6B24)}
.t04 .av-3{background:linear-gradient(135deg,#0E9F6E,#0A5C41)}
.t04 .reviewer .who b{display:block;font-size:14.5px;color:var(--navy-900)}
.t04 .reviewer .who span{font-size:12.5px;color:var(--ink-300)}
/* ==========================================================
   12. FAQ 아코디언
========================================================== */
.t04 .faq-wrap{max-width:780px;margin:52px auto 0}
.t04 .faq-item{border:1px solid var(--line);border-radius:var(--radius-md);background:#fff;margin-bottom:14px;overflow:hidden;transition:border-color .25s,box-shadow .25s}
.t04 .faq-item.is-open{border-color:var(--blue-400);box-shadow:var(--shadow-sm)}
.t04 .faq-q{
  width:100%;display:flex;align-items:center;justify-content:space-between;gap:16px;
  padding:22px 26px;text-align:left;font-size:16.5px;font-weight:700;color:var(--navy-900);
}
.t04 .faq-q .qmark{color:var(--blue-500);margin-right:10px;font-weight:900}
.t04 .faq-q .chev{flex:none;transition:transform .3s;color:var(--ink-300)}
.t04 .faq-item.is-open .chev{transform:rotate(180deg);color:var(--blue-500)}
.t04 .faq-a{max-height:0;overflow:hidden;transition:max-height .4s cubic-bezier(.22,.61,.36,1)}
.t04 .faq-a-inner{padding:0 26px 24px;font-size:15px;color:var(--ink-500);line-height:1.75;word-break:keep-all}
/* ==========================================================
   13. 최종 CTA / 뉴스레터
========================================================== */
.t04 .cta{
  position:relative;overflow:hidden;
  background:linear-gradient(140deg,var(--blue-600) 0%,var(--navy-800) 55%,var(--navy-900) 100%);
  color:#fff;border-radius:var(--radius-lg);
  padding:clamp(48px,7vw,84px) clamp(28px,6vw,80px);
  text-align:center;
}
.t04 .cta::before,.t04 .cta::after{
  content:"";position:absolute;border-radius:50%;
  background:radial-gradient(circle,rgba(255,255,255,.14),transparent 70%);
}
.t04 .cta::before{width:420px;height:420px;top:-190px;right:-120px}
.t04 .cta::after{width:340px;height:340px;bottom:-170px;left:-100px}
.t04 .cta h2{position:relative;font-size:clamp(26px,4vw,40px);font-weight:900;letter-spacing:-0.03em;line-height:1.3}
.t04 .cta p{position:relative;margin:18px auto 0;max-width:520px;font-size:16px;color:#C6D6F5;word-break:keep-all}
.t04 .cta-form{
  position:relative;margin:34px auto 0;max-width:480px;
  display:flex;gap:10px;background:rgba(255,255,255,.12);
  border:1px solid rgba(255,255,255,.25);border-radius:16px;padding:8px;
  backdrop-filter:blur(8px);
}
.t04 .cta-form input{
  flex:1;min-width:0;background:transparent;border:none;outline:none;
  color:#fff;font-size:15px;padding:10px 14px;
}
.t04 .cta-form input::placeholder{color:#A8BDE8}
.t04 .cta-form .btn{flex:none}
.t04 .cta-msg{position:relative;margin-top:14px;font-size:13.5px;font-weight:700;color:#7DE8B8;min-height:20px}
.t04 .cta-msg.is-error{color:#FFB4BC}
.t04 .cta-small{position:relative;margin-top:8px;font-size:12px;color:#8FA9DE}
/* ==========================================================
   14. 푸터
========================================================== */
.t04 .footer{background:#0A1830;color:#8FA0C4;padding:72px 0 40px;font-size:14px}
.t04 .footer-grid{display:grid;grid-template-columns:1.6fr 1fr 1fr 1fr;gap:44px}
.t04 .footer .logo{color:#fff;margin-bottom:18px}
.t04 .footer-desc{max-width:300px;line-height:1.7;color:#6E80A6;word-break:keep-all}
.t04 .footer h5{color:#fff;font-size:14px;font-weight:800;margin-bottom:18px;letter-spacing:.02em}
.t04 .footer ul{display:flex;flex-direction:column;gap:11px}
.t04 .footer ul a{color:#8FA0C4;transition:color .2s;font-size:13.5px}
.t04 .footer ul a:hover{color:#fff}
.t04 .footer-info{
  margin-top:52px;padding-top:30px;border-top:1px solid rgba(255,255,255,.08);
  font-size:12px;line-height:1.9;color:#5D6F94;
}
.t04 .footer-warn{
  margin-top:18px;padding:16px 20px;border-radius:12px;
  background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.07);
  font-size:12px;line-height:1.85;color:#7488AE;word-break:keep-all;
}
.t04 .footer-bottom{
  margin-top:26px;display:flex;justify-content:space-between;gap:16px;flex-wrap:wrap;
  font-size:12.5px;color:#5D6F94;
}
.t04 .footer-bottom .links{display:flex;gap:18px;flex-wrap:wrap}
.t04 .footer-bottom .links a:hover{color:#fff}
.t04 .footer-bottom .links a.strong{color:#B9C7E4;font-weight:700}
/* ==========================================================
   15. 반응형
========================================================== */
@media (max-width:1024px){
  .t04 .hero-inner{grid-template-columns:1fr;padding-top:64px;gap:64px}
  .t04 .hero-sub,.t04 .hero h1{max-width:640px}
  .t04 .hero-visual{min-height:auto;padding-bottom:16px}
  .t04 .float-donut{right:max(0px,calc(50% - 330px))}
  .t04 .float-yield{left:max(0px,calc(50% - 320px))}
  .t04 .features-grid{grid-template-columns:repeat(2,1fr)}
  .t04 .showcase{grid-template-columns:1fr;gap:48px}
  .t04 .trust-grid{grid-template-columns:repeat(2,1fr)}
  .t04 .stats-grid{grid-template-columns:repeat(2,1fr);gap:44px 24px}
  .t04 .stat + .stat{border-left:none}
  .t04 .reviews-grid{grid-template-columns:1fr;max-width:640px;margin-left:auto;margin-right:auto}
  .t04 .pricing-grid{grid-template-columns:1fr;max-width:520px;margin-left:auto;margin-right:auto}
  .t04 .footer-grid{grid-template-columns:1fr 1fr}
}
@media (max-width:820px){
  .t04 .nav-links,.t04 .nav-cta .btn-ghost{display:none}
  .t04 .hamburger{display:flex}
  .t04 .mobile-menu{display:block}
}
@media (max-width:640px){
  .t04 .section{padding:76px 0}
  .t04 .features-grid{grid-template-columns:1fr}
  .t04 .trust-grid{grid-template-columns:1fr 1fr;gap:14px}
  .t04 .badge-card{padding:24px 16px}
  .t04 .stats-grid{grid-template-columns:1fr 1fr;padding:56px 0}
  .t04 .hero-actions .btn{width:100%}
  .t04 .float-donut{position:static;width:100%;margin-top:18px;animation:none}
  .t04 .float-yield{display:none}
  .t04 .cta-form{flex-direction:column}
  .t04 .cta-form .btn{width:100%}
  .t04 .footer-grid{grid-template-columns:1fr;gap:34px}
  .t04 .nav-cta .btn-primary{padding:11px 18px;font-size:14px}
}
@media (max-width:400px){
  .t04 .trust-grid{grid-template-columns:1fr}
  .t04 .container{padding:0 18px}
}
      `}</style>

      {/* ================= 내비게이션 ================= */}
      <header className={'nav' + (scrolled ? ' is-scrolled' : '')}>
        <div className="nav-inner">
          <a href="#t04-top" className="logo" aria-label="온다 홈으로" onClick={handleAnchor}>
            <Logo size={30} gradId="t04-lg1" />
            온다
          </a>
          <nav className="nav-links" aria-label="주요 메뉴">
            {NAV_LINKS.map((l) => (
              <a key={l.href} href={l.href} onClick={handleAnchor}>{l.label}</a>
            ))}
          </nav>
          <div className="nav-cta">
            <a href="#t04-faq" className="btn btn-ghost" onClick={handleAnchor}>로그인</a>
            <a href="#t04-start" className="btn btn-primary" onClick={handleAnchor}>무료로 시작하기</a>
            <button
              className={'hamburger' + (menuOpen ? ' is-open' : '')}
              aria-label={menuOpen ? '메뉴 닫기' : '메뉴 열기'}
              aria-expanded={menuOpen}
              aria-controls="t04-mobile-menu"
              onClick={() => setMenuOpen((v) => !v)}
            >
              <span /><span /><span />
            </button>
          </div>
        </div>
      </header>

      {/* 모바일 메뉴 */}
      <nav className={'mobile-menu' + (menuOpen ? ' is-open' : '')} id="t04-mobile-menu" aria-label="모바일 메뉴">
        {NAV_LINKS.map((l) => (
          <a key={l.href} href={l.href} onClick={handleAnchor}>{l.label}</a>
        ))}
        <a href="#t04-start" className="btn btn-primary" onClick={handleAnchor}>무료로 시작하기</a>
      </nav>

      <main>
        {/* ================= 히어로 ================= */}
        <section className="hero">
          <div className="hero-inner">
            <div>
              <span className="hero-badge reveal"><span className="dot" />금융위원회 등록 투자일임업 · 제2024-108호</span>
              <h1 className="reveal" data-delay="1">내일의 자산이,<br /><span className="accent">온다</span></h1>
              <p className="hero-sub reveal" data-delay="2">
                시장은 예측할 수 없지만, 원칙은 지킬 수 있습니다.
                온다의 AI 엔진이 24시간 시장을 읽고, 당신의 목표에 맞춰
                포트폴리오를 스스로 조정합니다. 감정이 아닌 데이터로 하는 자산관리, 지금 시작하세요.
              </p>
              <div className="hero-actions reveal" data-delay="3">
                <a href="#t04-start" className="btn btn-primary btn-lg" onClick={handleAnchor}>
                  3분 만에 계좌 개설
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                    <path d="M3 8h10m0 0-4-4m4 4-4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </a>
                <a href="#t04-portfolio" className="btn btn-ghost btn-lg" onClick={handleAnchor}>내 투자 성향 진단하기</a>
              </div>
              <ul className="hero-trust reveal" data-delay="4">
                <li><ShieldSm />예치금 별도 신탁 보관</li>
                <li><ShieldSm />해지 수수료 0원</li>
                <li><ShieldSm />최소 투자금 10만원</li>
              </ul>
            </div>

            {/* 앱 카드 목업 */}
            <div className="hero-visual reveal" data-delay="2" aria-hidden="true">
              <div className="phone">
                <div className="phone-screen">
                  <div className="phone-top">
                    <span>9:41</span>
                    <span>온다 · 내 자산</span>
                    <span>●●●</span>
                  </div>
                  <div className="phone-label">총 평가 자산</div>
                  <div className="phone-amount">42,380,000원</div>
                  <span className="phone-change">
                    <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                      <path d="M5 8V2M5 2 2 5m3-3 3 3" stroke="#7DE8B8" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    +12.4% · 누적 수익
                  </span>
                  <div className="phone-chart">
                    <svg viewBox="0 0 300 130" width="100%" role="img" aria-label="자산 성장 그래프">
                      <defs>
                        <linearGradient id="t04-areaGrad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0" stopColor="#3B6AF0" stopOpacity=".45" />
                          <stop offset="1" stopColor="#3B6AF0" stopOpacity="0" />
                        </linearGradient>
                        <linearGradient id="t04-lineGrad" x1="0" y1="0" x2="1" y2="0">
                          <stop offset="0" stopColor="#7C9BF7" />
                          <stop offset="1" stopColor="#7DE8B8" />
                        </linearGradient>
                      </defs>
                      <g stroke="rgba(255,255,255,.08)" strokeWidth="1">
                        <line x1="0" y1="32" x2="300" y2="32" />
                        <line x1="0" y1="64" x2="300" y2="64" />
                        <line x1="0" y1="96" x2="300" y2="96" />
                      </g>
                      <path className="area-path" d="M0 108 C30 100 45 92 70 88 S110 92 135 76 S180 46 210 42 S265 30 300 18 V130 H0 Z" fill="url(#t04-areaGrad)" />
                      <path className="line-path" d="M0 108 C30 100 45 92 70 88 S110 92 135 76 S180 46 210 42 S265 30 300 18" fill="none" stroke="url(#t04-lineGrad)" strokeWidth="2.6" strokeLinecap="round" />
                      <circle cx="300" cy="18" r="4" fill="#7DE8B8" />
                      <circle cx="300" cy="18" r="8" fill="#7DE8B8" opacity=".25" />
                    </svg>
                  </div>
                  <div className="phone-row">
                    <span className="name"><span className="coin coin-a">주식</span>글로벌 성장 ETF</span>
                    <span className="val"><b>21,830,000원</b><span>+16.2%</span></span>
                  </div>
                  <div className="phone-row">
                    <span className="name"><span className="coin coin-b">채권</span>우량 채권 믹스</span>
                    <span className="val"><b>12,940,000원</b><span>+4.8%</span></span>
                  </div>
                </div>
              </div>

              {/* 플로팅 도넛 카드 */}
              <div className="float-card float-donut">
                <svg width="86" height="86" viewBox="0 0 42 42" role="img" aria-label="포트폴리오 배분 도넛 차트">
                  <circle cx="21" cy="21" r="15.9" fill="none" stroke="#EFF4FD" strokeWidth="6" />
                  <circle cx="21" cy="21" r="15.9" fill="none" stroke="#2653D4" strokeWidth="6" strokeDasharray="52 48" strokeDashoffset="25" />
                  <circle cx="21" cy="21" r="15.9" fill="none" stroke="#7C9BF7" strokeWidth="6" strokeDasharray="30 70" strokeDashoffset="-27" />
                  <circle cx="21" cy="21" r="15.9" fill="none" stroke="#C9A24B" strokeWidth="6" strokeDasharray="18 82" strokeDashoffset="-57" />
                </svg>
                <div className="meta">
                  <b>자산 배분</b>
                  <div className="legend">
                    <span><i style={{ background: '#2653D4' }} />주식 52%</span>
                    <span><i style={{ background: '#7C9BF7' }} />채권 30%</span>
                    <span><i style={{ background: '#C9A24B' }} />대체 18%</span>
                  </div>
                </div>
              </div>

              <div className="float-card float-yield">
                <div className="k">이번 달 리밸런싱 효과</div>
                <div className="v">+2.1%<small>위험 대비 초과 성과</small></div>
              </div>
            </div>
          </div>
        </section>

        {/* ================= 파트너 스트립 ================= */}
        <section className="partners" aria-label="제휴 기관">
          <div className="partners-inner">
            <span className="partners-label">TRUSTED PARTNERS</span>
            <div className="partners-list">
              <span>한빛증권</span>
              <span>KDB미래은행</span>
              <span>세종자산신탁</span>
              <span>클라우드페이</span>
              <span>NICE평가정보</span>
            </div>
          </div>
        </section>

        {/* ================= 수치 카운트업 ================= */}
        <section className="stats" aria-label="온다 주요 지표">
          <div className="container">
            <div className="stats-grid">
              {STATS.map((s) => (
                <div className="stat reveal" data-delay={s.delay} key={s.label}>
                  <div className="num">
                    <span
                      className="countup"
                      data-target={s.target}
                      data-decimals={s.decimals}
                      data-suffix={s.suffix || undefined}
                    >0</span>
                    <span className="unit">{s.unit}</span>
                  </div>
                  <div className="label">{s.label}</div>
                </div>
              ))}
            </div>
            <p className="stats-note">* 대표 포트폴리오(성장형) 기준, 2023.06~2026.06 시뮬레이션 포함 성과이며 미래 수익을 보장하지 않습니다.</p>
          </div>
        </section>

        {/* ================= 핵심 기능 ================= */}
        <section className="section" id="t04-features">
          <div className="container">
            <div className="center reveal">
              <span className="eyebrow" style={{ justifyContent: 'center' }}>Core Features</span>
              <h2 className="h2">자산관리의 기준을<br />다시 세웁니다</h2>
              <p className="sub">지점 방문도, 어려운 용어도 필요 없습니다. 목표를 입력하면 나머지는 온다가 해냅니다.</p>
            </div>

            <div className="features-grid">
              <article className="feature reveal">
                <div className="feature-icon">
                  <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
                    <path d="M4 22 10.5 14l4.5 5L24 7" stroke="#1E40AF" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                    <circle cx="24" cy="7" r="3" fill="#3B6AF0" />
                    <path d="M4 25h20" stroke="#98A6C3" strokeWidth="1.6" strokeLinecap="round" />
                  </svg>
                </div>
                <h3>AI 자동 리밸런싱</h3>
                <p>시장 변동성이 커지면 엔진이 먼저 움직입니다. 하루 1,400만 건의 시장 데이터를 분석해 자산 비중이 목표에서 벗어나는 순간 자동으로 균형을 되찾습니다. 새벽 폭락장에도 당신은 잠들어 있어도 됩니다.</p>
                <span className="more">자세히 보기 <ArrowMore /></span>
              </article>

              <article className="feature reveal" data-delay="1">
                <div className="feature-icon">
                  <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
                    <circle cx="14" cy="14" r="10" stroke="#1E40AF" strokeWidth="2.2" />
                    <circle cx="14" cy="14" r="5.5" stroke="#3B6AF0" strokeWidth="2" />
                    <circle cx="14" cy="14" r="1.8" fill="#1E40AF" />
                  </svg>
                </div>
                <h3>목표 기반 포트폴리오</h3>
                <p>"5년 뒤 전세 보증금", "은퇴 후 월 300만원". 목표와 기간을 입력하면 달성 확률을 계산해 최적의 자산 배분을 설계합니다. 목표 달성률은 매주 리포트로 확인할 수 있습니다.</p>
                <span className="more">자세히 보기 <ArrowMore /></span>
              </article>

              <article className="feature reveal" data-delay="2">
                <div className="feature-icon">
                  <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
                    <rect x="4" y="6" width="20" height="16" rx="3" stroke="#1E40AF" strokeWidth="2.2" />
                    <path d="M4 11h20" stroke="#1E40AF" strokeWidth="2.2" />
                    <rect x="8" y="15" width="6" height="3" rx="1" fill="#3B6AF0" />
                  </svg>
                </div>
                <h3>흩어진 자산 한눈에</h3>
                <p>마이데이터 연동으로 은행·증권·연금·부동산까지 모든 자산을 하나의 대시보드에 모읍니다. 숨어 있던 휴면 계좌와 과도한 현금 비중까지 찾아내 개선안을 제시합니다.</p>
                <span className="more">자세히 보기 <ArrowMore /></span>
              </article>

              <article className="feature reveal" data-delay="3">
                <div className="feature-icon">
                  <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
                    <path d="M14 3 24 7v6c0 6-4.2 10.4-10 12C8.2 23.4 4 19 4 13V7l10-4Z" stroke="#1E40AF" strokeWidth="2.2" strokeLinejoin="round" />
                    <path d="m10 13.5 3 3 5.5-6" stroke="#3B6AF0" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                <h3>하방 방어 시스템</h3>
                <p>수익보다 중요한 것은 잃지 않는 것. 시장 급락 신호가 감지되면 안전자산 비중을 자동으로 높이는 방어 모드가 작동합니다. 2025년 4월 급락장에서 대표 포트폴리오의 낙폭을 시장 대비 41% 줄였습니다.</p>
                <span className="more">자세히 보기 <ArrowMore /></span>
              </article>
            </div>
          </div>
        </section>

        {/* ================= 포트폴리오 쇼케이스 ================= */}
        <section className="section section-soft" id="t04-portfolio">
          <div className="container">
            <div className="showcase">
              <div className="showcase-card reveal">
                <h4>성장형 포트폴리오 · 위험등급 3</h4>
                <p className="caption">2026년 7월 기준 모델 포트폴리오 구성 예시</p>
                <div className="donut-wrap">
                  <svg width="180" height="180" viewBox="0 0 42 42" role="img" aria-label="성장형 포트폴리오 자산 배분: 글로벌 주식 46%, 국내 주식 18%, 채권 24%, 금·대체 12%">
                    <circle cx="21" cy="21" r="15.9" fill="none" stroke="#EFF4FD" strokeWidth="5" />
                    <circle cx="21" cy="21" r="15.9" fill="none" stroke="#1E40AF" strokeWidth="5" strokeDasharray="46 54" strokeDashoffset="25" />
                    <circle cx="21" cy="21" r="15.9" fill="none" stroke="#3B6AF0" strokeWidth="5" strokeDasharray="18 82" strokeDashoffset="-21" />
                    <circle cx="21" cy="21" r="15.9" fill="none" stroke="#8FB0F5" strokeWidth="5" strokeDasharray="24 76" strokeDashoffset="-39" />
                    <circle cx="21" cy="21" r="15.9" fill="none" stroke="#C9A24B" strokeWidth="5" strokeDasharray="12 88" strokeDashoffset="-63" />
                    <text x="21" y="19.4" textAnchor="middle" className="donut-center-label" style={{ fontSize: '3px' }}>기대 수익률</text>
                    <text x="21" y="25.4" textAnchor="middle" className="donut-center-value" style={{ fontSize: '5px' }}>연 9~13%</text>
                  </svg>
                  <div className="alloc">
                    {ALLOCS.map((a) => (
                      <div key={a.name} style={{ display: 'contents' }}>
                        <div className="alloc-row">
                          <i style={{ background: a.color }} />
                          <span className="name">{a.name}</span>
                          <span className="pct">{a.pct}%</span>
                        </div>
                        <div className="alloc-bar">
                          <span style={{ width: a.pct + '%', background: a.color }} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="showcase-copy reveal" data-delay="1">
                <span className="eyebrow">Portfolio Engine</span>
                <h2 className="h2">7개의 질문이면,<br />나만의 포트폴리오가 완성됩니다</h2>
                <ul className="check-list">
                  <li>
                    <CheckCircle />
                    <div><b>투자 성향 정밀 진단</b><p>손실 감내 수준, 투자 기간, 유동성 필요를 분석해 5단계 위험등급 중 나에게 맞는 유형을 찾아드립니다.</p></div>
                  </li>
                  <li>
                    <CheckCircle />
                    <div><b>전 세계 분산 투자</b><p>미국, 유럽, 신흥국을 아우르는 30여 개 ETF로 특정 국가·산업 쏠림 없이 위험을 분산합니다.</p></div>
                  </li>
                  <li>
                    <CheckCircle />
                    <div><b>세금까지 계산하는 운용</b><p>매도 시점과 계좌 유형(ISA·연금저축)을 고려해 세후 수익률을 극대화하는 순서로 매매합니다.</p></div>
                  </li>
                </ul>
                <div className="hero-actions" style={{ marginTop: 34 }}>
                  <a href="#t04-start" className="btn btn-primary btn-lg" onClick={handleAnchor}>내 포트폴리오 받아보기</a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ================= 보안 · 신뢰 배지 ================= */}
        <section className="section trust" id="t04-security">
          <div className="container">
            <div className="center reveal">
              <span className="eyebrow" style={{ justifyContent: 'center', color: '#7C9BF7' }}>Security &amp; Compliance</span>
              <h2 className="h2">돈을 다루는 회사답게,<br />보안에는 타협이 없습니다</h2>
              <p className="sub">온다는 금융회사에 요구되는 가장 엄격한 기준을 스스로에게 적용합니다.</p>
            </div>

            <div className="trust-grid">
              <div className="badge-card reveal">
                <div className="badge-icon">
                  <svg width="30" height="30" viewBox="0 0 30 30" fill="none" aria-hidden="true">
                    <path d="M15 2.5 26 7v6.5c0 6.6-4.6 11.5-11 13.5C8.6 25 4 20.1 4 13.5V7l11-4.5Z" stroke="#7C9BF7" strokeWidth="1.8" strokeLinejoin="round" />
                    <path d="M10.5 14.5 14 18l6-7" stroke="#7DE8B8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                <h4>금융위원회 등록</h4>
                <p>투자일임업 등록 제2024-108호. 자본시장법에 따라 감독 당국의 정기 검사를 받습니다.</p>
              </div>

              <div className="badge-card reveal" data-delay="1">
                <div className="badge-icon">
                  <svg width="30" height="30" viewBox="0 0 30 30" fill="none" aria-hidden="true">
                    <circle cx="15" cy="15" r="11" stroke="#7C9BF7" strokeWidth="1.8" />
                    <path d="M15 4v22M4 15h22" stroke="#7C9BF7" strokeWidth="1.2" opacity=".5" />
                    <path d="m11 15 2.7 2.7L19.5 12" stroke="#7DE8B8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                <h4>ISMS-P 인증</h4>
                <p>과기정통부·개인정보위가 인정한 정보보호 및 개인정보보호 관리체계 인증을 획득했습니다.</p>
              </div>

              <div className="badge-card reveal" data-delay="2">
                <div className="badge-icon">
                  <svg width="30" height="30" viewBox="0 0 30 30" fill="none" aria-hidden="true">
                    <rect x="6" y="13" width="18" height="12" rx="3" stroke="#7C9BF7" strokeWidth="1.8" />
                    <path d="M10 13V9.5a5 5 0 0 1 10 0V13" stroke="#7C9BF7" strokeWidth="1.8" />
                    <circle cx="15" cy="19" r="2" fill="#7DE8B8" />
                    <path d="M15 21v1.6" stroke="#7DE8B8" strokeWidth="1.8" strokeLinecap="round" />
                  </svg>
                </div>
                <h4>AES-256 암호화</h4>
                <p>모든 데이터는 은행급 256bit 암호화로 전송·보관되며, 생체 인증으로 이중 보호됩니다.</p>
              </div>

              <div className="badge-card reveal" data-delay="3">
                <div className="badge-icon">
                  <svg width="30" height="30" viewBox="0 0 30 30" fill="none" aria-hidden="true">
                    <path d="M6 24V11l9-6 9 6v13" stroke="#7C9BF7" strokeWidth="1.8" strokeLinejoin="round" />
                    <path d="M3.5 24.5h23" stroke="#7C9BF7" strokeWidth="1.8" strokeLinecap="round" />
                    <path d="M11 24v-6h8v6" stroke="#7DE8B8" strokeWidth="1.8" strokeLinejoin="round" />
                  </svg>
                </div>
                <h4>예치금 신탁 보관</h4>
                <p>고객 예치금은 회사 자산과 분리되어 세종자산신탁에 별도 보관됩니다. 회사에 문제가 생겨도 내 돈은 안전합니다.</p>
              </div>
            </div>

            <div className="trust-foot reveal">
              <span>정보보호 전담 조직 운영</span>·
              <span>연 2회 외부 모의해킹 진단</span>·
              <span>금융보안원 이상거래탐지(FDS) 연동</span>·
              <span>개인정보 국외 이전 없음</span>
            </div>
          </div>
        </section>

        {/* ================= 요금제 ================= */}
        <section className="section" id="t04-pricing">
          <div className="container">
            <div className="center reveal">
              <span className="eyebrow" style={{ justifyContent: 'center' }}>Pricing</span>
              <h2 className="h2">숨은 비용 없는, 투명한 수수료</h2>
              <p className="sub">가입비·해지비·성과보수 없이, 오직 연 운용 수수료 하나뿐입니다. 수익이 나지 않은 달에는 수수료를 받지 않습니다.</p>
            </div>

            <div className="pricing-grid">
              <article className="price-card reveal">
                <span className="plan">라이트</span>
                <div className="fee"><b>0.3</b><span>% / 연</span></div>
                <p className="desc">투자를 처음 시작하는 분을 위한 기본 플랜</p>
                <ul>
                  <li><Check />AI 포트폴리오 운용 (10만원부터)</li>
                  <li><Check />분기별 자동 리밸런싱</li>
                  <li><Check />월간 운용 리포트</li>
                  <li className="off"><Cross />세금 최적화 매매</li>
                  <li className="off"><Cross />전문가 1:1 상담</li>
                </ul>
                <a href="#t04-start" className="btn btn-ghost" onClick={handleAnchor}>라이트로 시작</a>
              </article>

              <article className="price-card is-hot reveal" data-delay="1">
                <span className="hot-tag">가장 많이 선택</span>
                <span className="plan">스탠다드</span>
                <div className="fee"><b>0.5</b><span>% / 연</span></div>
                <p className="desc">온다의 모든 엔진을 사용하는 대표 플랜</p>
                <ul>
                  <li><Check />라이트 플랜의 모든 기능</li>
                  <li><Check />실시간 자동 리밸런싱 + 하방 방어 모드</li>
                  <li><Check />ISA·연금저축 세금 최적화 매매</li>
                  <li><Check />목표 달성률 주간 리포트</li>
                  <li><Check />수익 없는 달 수수료 면제</li>
                </ul>
                <a href="#t04-start" className="btn btn-primary" onClick={handleAnchor}>스탠다드로 시작</a>
              </article>

              <article className="price-card reveal" data-delay="2">
                <span className="plan">프라이빗</span>
                <div className="fee"><b>0.8</b><span>% / 연</span></div>
                <p className="desc">1억원 이상 고액 자산가 전용 플랜</p>
                <ul>
                  <li><Check />스탠다드 플랜의 모든 기능</li>
                  <li><Check />전담 PB 1:1 화상 상담 (월 1회)</li>
                  <li><Check />절세·증여 플래닝 리포트</li>
                  <li><Check />비상장·대체투자 기회 우선 안내</li>
                  <li><Check />공항 라운지 등 라이프 혜택</li>
                </ul>
                <a href="#t04-start" className="btn btn-ghost" onClick={handleAnchor}>상담 신청하기</a>
              </article>
            </div>
            <p className="pricing-note">수수료는 일할 계산되어 월말에 청산됩니다. ETF 자체 보수는 별도이며 평균 연 0.09% 수준입니다.</p>
          </div>
        </section>

        {/* ================= 고객 후기 ================= */}
        <section className="section section-soft" id="t04-reviews">
          <div className="container">
            <div className="center reveal">
              <span className="eyebrow" style={{ justifyContent: 'center' }}>Reviews</span>
              <h2 className="h2">128만 투자자의 진짜 이야기</h2>
              <p className="sub">광고 문구가 아닌, 실제 고객이 남긴 후기입니다.</p>
            </div>

            <div className="reviews-grid">
              {REVIEWS.map((r, i) => (
                <article className="review reveal" data-delay={i > 0 ? String(i) : undefined} key={r.name}>
                  <div className="stars" aria-label="별점 5점 만점에 5점">
                    {[0, 1, 2, 3, 4].map((n) => <Star key={n} />)}
                  </div>
                  <blockquote>{r.quote}</blockquote>
                  <div className="reviewer">
                    <span className={'avatar ' + r.avClass}>{r.initial}</span>
                    <div className="who"><b>{r.name}</b><span>{r.role}</span></div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ================= FAQ ================= */}
        <section className="section" id="t04-faq">
          <div className="container">
            <div className="center reveal">
              <span className="eyebrow" style={{ justifyContent: 'center' }}>FAQ</span>
              <h2 className="h2">자주 묻는 질문</h2>
              <p className="sub">더 궁금한 점은 앱 내 채팅 상담(평일 09:00~18:00)으로 문의해 주세요.</p>
            </div>

            <div className="faq-wrap reveal">
              {FAQS.map((f, i) => {
                const open = openFaq === i
                return (
                  <div className={'faq-item' + (open ? ' is-open' : '')} key={f.q}>
                    <button className="faq-q" aria-expanded={open} onClick={() => toggleFaq(i)}>
                      <span><span className="qmark">Q.</span>{f.q}</span>
                      <svg className="chev" width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
                        <path d="m4 7 5 5 5-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </button>
                    <div
                      className="faq-a"
                      style={{ maxHeight: open && faqRefs.current[i] ? faqRefs.current[i].scrollHeight + 'px' : '0px' }}
                    >
                      <div className="faq-a-inner" ref={(el) => { faqRefs.current[i] = el }}>{f.a}</div>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        {/* ================= 최종 CTA ================= */}
        <section className="section" id="t04-start" style={{ paddingTop: 0 }}>
          <div className="container">
            <div className="cta reveal">
              <h2>오늘 시작하면,<br />1년 뒤의 당신이 고마워할 겁니다</h2>
              <p>이메일을 남기시면 투자 성향 진단 링크와 첫 달 수수료 면제 쿠폰을 보내드립니다.</p>
              <form className="cta-form" onSubmit={onSubmit} noValidate>
                <input
                  type="email"
                  placeholder="이메일 주소를 입력하세요"
                  aria-label="이메일 주소"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
                <button type="submit" className="btn btn-white">시작하기</button>
              </form>
              <p className={'cta-msg' + (ctaMsg && !ctaMsg.ok ? ' is-error' : '')} role="status" aria-live="polite">
                {ctaMsg ? ctaMsg.text : ''}
              </p>
              <p className="cta-small">스팸은 보내지 않습니다. 언제든 수신 거부할 수 있어요.</p>
            </div>
          </div>
        </section>
      </main>

      {/* ================= 푸터 ================= */}
      <footer className="footer">
        <div className="container">
          <div className="footer-grid">
            <div>
              <a href="#t04-top" className="logo" onClick={handleAnchor}>
                <Logo size={28} gradId="t04-lg2" />
                온다
              </a>
              <p className="footer-desc">데이터가 관리하는 나의 자산. 온다는 모든 사람이 전문가 수준의 자산관리를 누리는 세상을 만듭니다.</p>
            </div>
            <div>
              <h5>서비스</h5>
              <ul>
                <li><a href="#t04-features" onClick={handleAnchor}>AI 자동 리밸런싱</a></li>
                <li><a href="#t04-portfolio" onClick={handleAnchor}>포트폴리오 진단</a></li>
                <li><a href="#t04-pricing" onClick={handleAnchor}>수수료 안내</a></li>
                <li><a href="#t04-security" onClick={handleAnchor}>보안 · 자산 보호</a></li>
              </ul>
            </div>
            <div>
              <h5>회사</h5>
              <ul>
                <li><a href="#t04-top" onClick={handleAnchor}>회사 소개</a></li>
                <li><a href="#t04-reviews" onClick={handleAnchor}>고객 이야기</a></li>
                <li><a href="#t04-top" onClick={handleAnchor}>채용</a></li>
                <li><a href="#t04-top" onClick={handleAnchor}>공시자료</a></li>
              </ul>
            </div>
            <div>
              <h5>고객지원</h5>
              <ul>
                <li><a href="#t04-faq" onClick={handleAnchor}>자주 묻는 질문</a></li>
                <li><a href="#t04-start" onClick={handleAnchor}>1:1 문의</a></li>
                <li><a href="#t04-top" onClick={handleAnchor}>공지사항</a></li>
                <li><a href="#t04-top" onClick={handleAnchor}>투자자 유의사항</a></li>
              </ul>
            </div>
          </div>

          <div className="footer-info">
            (주)온다인베스트먼트 &nbsp;|&nbsp; 대표이사: 서지훈 &nbsp;|&nbsp; 사업자등록번호: 284-88-01642<br />
            투자일임업 등록번호: 금융위원회 제2024-108호 &nbsp;|&nbsp; 주소: 서울특별시 영등포구 여의대로 108, 파크원타워 21층<br />
            고객센터: 1600-2470 (평일 09:00~18:00) &nbsp;|&nbsp; 이메일: help@onda.kr
          </div>

          <div className="footer-warn">
            <b>투자 유의사항</b> — 온다가 제공하는 투자일임 서비스는 예금자보호법에 따라 예금보험공사가 보호하지 않으며, 운용 결과에 따라 투자 원금의 손실이 발생할 수 있고 그 손실은 투자자에게 귀속됩니다. 과거의 운용 실적이 미래의 수익률을 보장하지 않습니다. 본 페이지에 표시된 수익률·기대 수익률은 특정 시점의 시뮬레이션 및 과거 성과에 근거한 것으로 실제 결과와 다를 수 있습니다. 투자 전 반드시 투자설명서 및 계약 권유 문서를 읽어보시기 바랍니다. 계약 체결 전 상품의 내용과 위험을 충분히 이해하였는지 확인하시기 바랍니다.
          </div>

          <div className="footer-bottom">
            <span>© 2026 ONDA Investment Inc. All rights reserved.</span>
            <div className="links">
              <a href="#t04-top" className="strong" onClick={handleAnchor}>개인정보처리방침</a>
              <a href="#t04-top" onClick={handleAnchor}>이용약관</a>
              <a href="#t04-top" onClick={handleAnchor}>신용정보활용체제</a>
              <a href="#t04-top" onClick={handleAnchor}>고객권리안내</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
