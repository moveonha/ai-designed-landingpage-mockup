// ============================================================
// 템플릿 01: SaaS 데이터 대시보드 — B2B 데이터 분석 플랫폼 랜딩
// 브랜드: 델타 애널리틱스 / 다크 글래스모피즘
// 메인 컬러: 딥네이비 #0a0f1e · 시안 #22d3ee · 퍼플 #a78bfa
// ============================================================
import { useEffect, useRef, useState } from 'react'

export const meta = {
  id: '01',
  name: 'SaaS 데이터 대시보드',
  brand: '델타 애널리틱스',
  category: '테크·SaaS',
  color: 'linear-gradient(135deg, #0a0f1e 0%, #164e63 45%, #22d3ee 72%, #a78bfa 100%)',
  concept: '딥네이비 다크 글래스모피즘 위에 시안·퍼플 포인트와 인라인 SVG 대시보드 목업을 얹은 B2B 데이터 분석 랜딩',
}

/* ---------- 작은 공용 아이콘 ---------- */
const Check = ({ color = '#22d3ee' }) => (
  <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <path d="M3 8.5 6.5 12 13 4.5" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)
const Dash = () => (
  <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <path d="M4 8h8" stroke="#8b99b5" strokeWidth="2" strokeLinecap="round" />
  </svg>
)
const Star = () => (
  <svg width="15" height="15" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
    <path d="m8 1.5 1.9 4.1 4.5.5-3.3 3 .9 4.4L8 11.3l-4 2.2.9-4.4-3.3-3 4.5-.5L8 1.5Z" />
  </svg>
)
const Chev = () => (
  <svg className="chev" width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <path d="m3.5 6 4.5 4.5L12.5 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)
const ArrowR = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
    <path d="M2 7h9M8 3.5 11.5 7 8 10.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)
const BrandMark = () => (
  <span className="brand__mark" aria-hidden="true">
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
      <path d="M2 15c3-6 5-6 8 0s5 6 8 0" stroke="#22d3ee" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M4 9c2.5-4.5 4-4.5 6.5 0S15 13.5 20 6" stroke="#a78bfa" strokeWidth="2" strokeLinecap="round" opacity="0.85" />
    </svg>
  </span>
)

/* ---------- 콘텐츠 데이터 ---------- */
const NAV_LINKS = [
  ['핵심 기능', 't01-features'],
  ['시작 방법', 't01-workflow'],
  ['고객 사례', 't01-testimonials'],
  ['요금제', 't01-pricing'],
  ['FAQ', 't01-faq'],
]

const KPIS = [
  { label: '월 반복 매출 (MRR)', value: '₩4.2억', delta: '▲ 12.4%', dir: 'up', color: '#22d3ee', points: '0,20 14,17 28,18 42,13 56,14 70,9 84,10 100,4' },
  { label: '주간 활성 사용자', value: '28,410', delta: '▲ 8.1%', dir: 'up', color: '#a78bfa', points: '0,18 14,19 28,14 42,15 56,11 70,12 84,7 100,6' },
  { label: '전환율', value: '4.8%', delta: '▲ 0.6%p', dir: 'up', color: '#22d3ee', points: '0,16 14,14 28,17 42,12 56,13 70,10 84,11 100,7' },
  { label: '고객 이탈률', value: '1.9%', delta: '▼ 0.3%p', dir: 'down', color: '#a78bfa', points: '0,8 14,10 28,9 42,13 56,12 70,16 84,15 100,19' },
]

const STATS = [
  { count: 40, suffix: '+', label: '코드 없이 연결되는 데이터 소스' },
  { count: 87, suffix: '%', label: '리포트 제작 시간 절감' },
  { count: 12, suffix: '억+', label: '매일 처리하는 이벤트 수' },
  { count: 99.98, suffix: '%', decimals: 2, label: '최근 12개월 가동률' },
]

const LOGOS = [
  ['핀테크노바', <svg key="i" width="18" height="18" viewBox="0 0 18 18" fill="none"><circle cx="9" cy="9" r="7" stroke="currentColor" strokeWidth="2" /><circle cx="9" cy="9" r="2.6" fill="currentColor" /></svg>],
  ['마켓루프', <svg key="i" width="18" height="18" viewBox="0 0 18 18" fill="none"><path d="M2 13 9 3l7 10H2Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" /></svg>],
  ['클라우드핏', <svg key="i" width="18" height="18" viewBox="0 0 18 18" fill="none"><rect x="2.5" y="2.5" width="13" height="13" rx="4" stroke="currentColor" strokeWidth="2" /></svg>],
  ['셀러문', <svg key="i" width="18" height="18" viewBox="0 0 18 18" fill="none"><path d="M9 2v14M2 9h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>],
  ['로지스원', <svg key="i" width="18" height="18" viewBox="0 0 18 18" fill="none"><path d="M3 12c2-6 10-6 12 0" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /><circle cx="9" cy="14" r="1.8" fill="currentColor" /></svg>],
  ['브레이브랩스', <svg key="i" width="18" height="18" viewBox="0 0 18 18" fill="none"><path d="m9 2 2 5h5l-4 3.4L13.5 16 9 12.8 4.5 16 6 10.4 2 7h5l2-5Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" /></svg>],
]

const STEPS = [
  { no: 1, title: '데이터 소스 연결', body: '쓰고 있는 도구를 목록에서 고르고 로그인하면 끝. 스키마 분석과 초기 동기화는 델타가 알아서 처리합니다.', time: '평균 3분' },
  { no: 2, title: '질문하거나, 템플릿 선택', body: '한국어로 질문해 차트를 만들거나, 그로스·커머스·SaaS 지표 템플릿 30여 종에서 골라 바로 시작하세요.', time: '평균 2분' },
  { no: 3, title: '공유하고 자동화', body: '대시보드를 팀에 공유하고, 주간 리포트와 이상 감지 알림을 걸어두세요. 이후는 델타가 지켜봅니다.', time: '그리고 계속, 자동으로' },
]

const QUOTES = [
  {
    avatar: '김서', avatarClass: 'quote__avatar--1', name: '김서연', role: '핀테크노바 · 데이터 리드',
    body: <>&ldquo;매주 화요일마다 리포트 만드느라 반나절을 썼는데, 지금은 <b>월요일 아침에 슬랙으로 자동 도착</b>합니다. 데이터 요청 티켓이 한 달 만에 70% 줄었어요. 분석가들이 드디어 분석을 합니다.&rdquo;</>,
  },
  {
    avatar: '박준', avatarClass: 'quote__avatar--2', name: '박준호', role: '마켓루프 · 퍼포먼스 마케팅 팀장',
    body: <>&ldquo;SQL을 못 하는 저도 캠페인 성과를 직접 봅니다. 한국어로 물어보면 차트가 나오니까 <b>회의에서 &lsquo;데이터 뽑아줄 사람&rsquo;을 기다리는 시간이 사라졌어요.</b> 도입 첫 주에 ROAS 낮은 캠페인 두 개를 바로 껐습니다.&rdquo;</>,
  },
  {
    avatar: '이하', avatarClass: 'quote__avatar--3', name: '이하늘', role: '클라우드핏 · CTO',
    body: <>&ldquo;이상 감지 알림 덕분에 결제 모듈 오류를 <b>고객 문의가 오기 40분 전에</b> 잡았습니다. 그 한 번으로 연간 구독료 이상을 회수했다고 생각해요. 보안 심사도 SSO와 감사 로그 덕에 수월하게 통과했습니다.&rdquo;</>,
  },
]

const PLANS = [
  {
    name: '스타터', desc: '데이터 분석을 시작하는 소규모 팀',
    m: '9.9', y: '8.25', unit: '만원 / 월', hot: false, btn: 'ghost', cta: '무료 체험 시작', iconColor: '#22d3ee',
    feats: [
      { t: '편집 계정 5명 · 뷰어 무제한' },
      { t: '데이터 소스 5개 연결' },
      { t: 'AI 질의 월 500회' },
      { t: '대시보드 무제한 · 15분 갱신' },
      { t: '실시간 스트리밍 · 이상 감지', mute: true },
    ],
  },
  {
    name: '그로스', desc: '지표로 움직이는 성장 단계 팀',
    m: '29', y: '24', unit: '만원 / 월', hot: true, btn: 'primary', cta: '무료 체험 시작', iconColor: '#22d3ee',
    feats: [
      { t: '편집 계정 20명 · 뷰어 무제한' },
      { t: '데이터 소스 무제한' },
      { t: 'AI 질의 월 5,000회' },
      { t: '실시간 스트리밍 · 초 단위 갱신' },
      { t: '이상 감지 알림 · 슬랙/웹훅 연동' },
    ],
  },
  {
    name: '엔터프라이즈', desc: '보안·규모·지원이 중요한 조직',
    m: null, y: null, unit: '견적', hot: false, btn: 'ghost', cta: '도입 상담 신청', iconColor: '#a78bfa',
    feats: [
      { t: '그로스 플랜의 모든 기능' },
      { t: 'SSO/SAML · 감사 로그 · IP 제한' },
      { t: '전용 인프라 · 국내 리전 보장' },
      { t: '온보딩 전담 매니저 · SLA 99.99%' },
      { t: 'ISMS·ISO 27001 대응 문서 제공' },
    ],
  },
]

const FAQS = [
  { q: '개발자 없이도 정말 도입할 수 있나요?', a: '네. 데이터 소스 연결은 각 서비스에 로그인해 권한을 승인하는 방식이라 코드 작업이 전혀 필요 없습니다. 실제 고객사의 62%가 개발자 참여 없이 마케팅·운영 담당자가 직접 도입을 완료했습니다. 데이터베이스를 직접 연결할 때만 읽기 전용 계정 발급을 위해 한 번의 협조가 필요합니다.' },
  { q: '기존에 쓰던 스프레드시트 리포트는 어떻게 되나요?', a: '구글 시트와 엑셀 파일도 데이터 소스로 연결됩니다. 기존 리포트 구조를 그대로 가져와 대시보드로 전환하는 마이그레이션 도우미를 제공하며, 반대로 델타의 차트 데이터를 시트로 내보내는 것도 가능합니다. 갈아엎는 게 아니라 이어서 쓰는 방식입니다.' },
  { q: '데이터 보안은 어떻게 보장되나요?', a: '모든 데이터는 전송 구간(TLS 1.3)과 저장 구간(AES-256)에서 암호화됩니다. 국내 리전에 데이터를 보관하며, ISO 27001 인증을 보유하고 ISMS 심사 대응 문서를 제공합니다. 엔터프라이즈 플랜에서는 SSO, IP 접근 제한, 전체 감사 로그를 지원합니다. 고객 데이터를 AI 모델 학습에 사용하지 않습니다.' },
  { q: 'AI 질의는 얼마나 정확한가요?', a: 'AI가 생성한 쿼리는 항상 화면에 함께 표시되어 누구나 검증할 수 있고, 지표 정의(예: "활성 사용자"의 기준)를 팀 사전에 등록해두면 그 정의를 따릅니다. 사내 벤치마크 기준 일반적인 지표 질문의 96%가 수정 없이 통과하며, 모호한 질문에는 되물어 확인한 뒤 답합니다.' },
  { q: '무료 체험이 끝나면 데이터는 어떻게 되나요?', a: '체험 종료 후 30일간 워크스페이스가 읽기 전용으로 보존되며, 그 사이 언제든 결제해 이어서 쓸 수 있습니다. 계속 쓰지 않기로 하셨다면 대시보드 정의와 데이터 전체를 표준 포맷으로 내보내드리고, 요청 즉시 완전 삭제를 보장합니다. 데이터를 볼모로 잡지 않습니다.' },
  { q: '중간에 플랜을 바꾸거나 해지할 수 있나요?', a: '네, 언제든 가능합니다. 업그레이드는 즉시 적용되고 차액은 일할 계산됩니다. 다운그레이드와 해지는 현재 결제 주기가 끝나는 시점에 적용되며 위약금은 없습니다. 연간 결제 중 해지 시 남은 기간은 월간 요금 기준으로 정산해 환불해드립니다.' },
]

/* ==========================================================
   컴포넌트
========================================================== */
export default function T01SaasDashboard() {
  const rootRef = useRef(null)
  const errTimer = useRef(null)
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [openFaq, setOpenFaq] = useState(-1)
  const [yearly, setYearly] = useState(false)
  const [email, setEmail] = useState('')
  const [emailErr, setEmailErr] = useState(false)
  const [ctaDone, setCtaDone] = useState(false)

  /* 스크롤 시 내비 배경 */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  /* 모바일 메뉴: 스크롤 잠금 + ESC/리사이즈 닫기 */
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    const onKey = (e) => { if (e.key === 'Escape') setMenuOpen(false) }
    const onResize = () => { if (window.innerWidth > 900) setMenuOpen(false) }
    window.addEventListener('keydown', onKey)
    window.addEventListener('resize', onResize)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('resize', onResize)
    }
  }, [menuOpen])

  /* 스크롤 등장 애니메이션 + 숫자 카운트업 */
  useEffect(() => {
    const root = rootRef.current
    if (!root) return undefined
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const reveals = root.querySelectorAll('.reveal')
    const counts = root.querySelectorAll('.count')
    const rafIds = []
    const fmt = (n, d) => n.toFixed(d).replace(/\B(?=(\d{3})+(?!\d))/g, ',')

    const animateCount = (el) => {
      const target = parseFloat(el.dataset.count)
      const decimals = parseInt(el.dataset.decimals || '0', 10)
      const suffix = el.dataset.suffix || ''
      if (reduced) { el.textContent = fmt(target, decimals) + suffix; return }
      const dur = 1600
      let t0 = null
      const frame = (t) => {
        if (t0 === null) t0 = t
        const p = Math.min((t - t0) / dur, 1)
        const eased = 1 - Math.pow(1 - p, 3)
        el.textContent = fmt(target * eased, decimals) + suffix
        if (p < 1) rafIds.push(requestAnimationFrame(frame))
      }
      rafIds.push(requestAnimationFrame(frame))
    }

    if (reduced || !('IntersectionObserver' in window)) {
      reveals.forEach((el) => el.classList.add('is-in'))
      counts.forEach(animateCount)
      return undefined
    }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in')
          io.unobserve(entry.target)
        }
      })
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' })
    reveals.forEach((el) => io.observe(el))

    const cio = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateCount(entry.target)
          cio.unobserve(entry.target)
        }
      })
    }, { threshold: 0.6 })
    counts.forEach((el) => cio.observe(el))

    return () => {
      io.disconnect()
      cio.disconnect()
      rafIds.forEach((id) => cancelAnimationFrame(id))
    }
  }, [])

  /* 언마운트 시 에러 타이머 정리 */
  useEffect(() => () => clearTimeout(errTimer.current), [])

  /* 부드러운 앵커 스크롤 */
  const goTo = (e, id) => {
    e.preventDefault()
    setMenuOpen(false)
    const el = document.getElementById(id)
    if (!el) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' })
  }

  /* 카드 호버 글로우 좌표 */
  const onCardMove = (e) => {
    const card = e.currentTarget
    const r = card.getBoundingClientRect()
    card.style.setProperty('--mx', `${((e.clientX - r.left) / r.width) * 100}%`)
    card.style.setProperty('--my', `${((e.clientY - r.top) / r.height) * 100}%`)
  }

  /* 뉴스레터 폼 */
  const onSubmit = (e) => {
    e.preventDefault()
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setEmailErr(true)
      clearTimeout(errTimer.current)
      errTimer.current = setTimeout(() => setEmailErr(false), 1800)
      return
    }
    setCtaDone(true)
  }

  return (
    <div className="t01" ref={rootRef} id="t01-top">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&display=swap');

        /* ===== 0. 토큰 & 베이스 (모두 .t01 하위로 스코프) ===== */
        .t01 {
          --bg: #0a0f1e;
          --glass: rgba(18, 27, 51, 0.55);
          --glass-strong: rgba(20, 30, 58, 0.78);
          --stroke: rgba(148, 184, 255, 0.13);
          --stroke-bright: rgba(148, 184, 255, 0.26);
          --cyan: #22d3ee;
          --purple: #a78bfa;
          --ink: #eaf0fa;
          --ink-2: #b6c2d9;
          --ink-3: #8b99b5;
          --good: #34d399;
          --warn: #fbbf24;
          --radius-lg: 24px;
          --radius-md: 16px;
          --font-sans: "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
          --font-display: "Space Grotesk", "Pretendard Variable", -apple-system, sans-serif;
          --shadow-card: 0 18px 50px -18px rgba(2, 8, 24, 0.85);
          --shadow-glow-cyan: 0 0 42px -8px rgba(34, 211, 238, 0.45);
          --nav-h: 72px;
          --ease-out: cubic-bezier(0.22, 1, 0.36, 1);
          position: relative;
          overflow-x: clip;
          min-width: 320px;
          font-family: var(--font-sans);
          color: var(--ink);
          line-height: 1.65;
          letter-spacing: -0.011em;
        }
        .t01, .t01 *, .t01 *::before, .t01 *::after { box-sizing: border-box; margin: 0; padding: 0; }
        .t01 img, .t01 svg { max-width: 100%; display: block; }
        .t01 a { color: inherit; text-decoration: none; }
        .t01 button { font: inherit; color: inherit; background: none; border: none; cursor: pointer; }
        .t01 ul, .t01 ol { list-style: none; }
        .t01 ::selection { background: rgba(34, 211, 238, 0.32); color: #fff; }
        .t01 [id] { scroll-margin-top: calc(var(--nav-h) + 16px); }
        .t01 .container { width: min(1160px, 100% - 48px); margin-inline: auto; }
        @media (max-width: 560px) { .t01 .container { width: min(1160px, 100% - 40px); } }

        /* ===== 배경 오로라 & 그리드 ===== */
        .t01 .bg-scene {
          position: fixed; inset: 0; z-index: -2; overflow: hidden;
          background:
            radial-gradient(1100px 620px at 85% -10%, rgba(167, 139, 250, 0.16), transparent 60%),
            radial-gradient(1000px 640px at 8% 12%, rgba(34, 211, 238, 0.13), transparent 62%),
            radial-gradient(900px 700px at 50% 115%, rgba(56, 130, 246, 0.10), transparent 60%),
            linear-gradient(180deg, #0a0f1e 0%, #0a0f22 55%, #090e1c 100%);
        }
        .t01 .bg-scene::before {
          content: "";
          position: absolute; inset: -2px;
          background-image:
            linear-gradient(rgba(148, 184, 255, 0.05) 1px, transparent 1px),
            linear-gradient(90deg, rgba(148, 184, 255, 0.05) 1px, transparent 1px);
          background-size: 56px 56px;
          mask-image: radial-gradient(900px 560px at 50% 8%, rgba(0,0,0,0.9), transparent 78%);
          -webkit-mask-image: radial-gradient(900px 560px at 50% 8%, rgba(0,0,0,0.9), transparent 78%);
        }
        .t01 .aurora {
          position: absolute; border-radius: 50%; filter: blur(90px); opacity: 0.5;
          animation: t01-drift 22s var(--ease-out) infinite alternate;
        }
        .t01 .aurora--1 { width: 560px; height: 560px; left: -160px; top: -140px; background: radial-gradient(circle, rgba(34,211,238,0.30), transparent 68%); }
        .t01 .aurora--2 { width: 640px; height: 640px; right: -220px; top: 60px; background: radial-gradient(circle, rgba(167,139,250,0.28), transparent 68%); animation-duration: 28s; animation-delay: -8s; }
        .t01 .aurora--3 { width: 480px; height: 480px; left: 34%; top: 46%; background: radial-gradient(circle, rgba(59,130,246,0.20), transparent 70%); animation-duration: 26s; animation-delay: -14s; }
        @keyframes t01-drift {
          from { transform: translate3d(0, 0, 0) scale(1); }
          to   { transform: translate3d(70px, 46px, 0) scale(1.12); }
        }

        /* ===== 내비게이션 ===== */
        .t01 .nav {
          position: sticky; top: 0; z-index: 60;
          height: var(--nav-h);
          display: flex; align-items: center;
          transition: background 0.35s ease, border-color 0.35s ease, box-shadow 0.35s ease;
          border-bottom: 1px solid transparent;
        }
        .t01 .nav.is-scrolled {
          background: rgba(10, 15, 30, 0.82);
          backdrop-filter: blur(18px);
          -webkit-backdrop-filter: blur(18px);
          border-bottom-color: var(--stroke);
          box-shadow: 0 12px 34px -20px rgba(2, 8, 24, 0.9);
        }
        .t01 .nav__inner { display: flex; align-items: center; gap: 32px; }
        .t01 .brand { display: inline-flex; align-items: center; gap: 10px; font-family: var(--font-display); font-weight: 700; font-size: 1.18rem; letter-spacing: -0.01em; }
        .t01 .brand__mark {
          width: 34px; height: 34px; border-radius: 10px; display: grid; place-items: center; flex: none;
          background: linear-gradient(135deg, rgba(34,211,238,0.18), rgba(167,139,250,0.18));
          border: 1px solid var(--stroke-bright);
          box-shadow: inset 0 0 18px rgba(34, 211, 238, 0.15);
        }
        .t01 .brand strong { background: linear-gradient(92deg, #eaf0fa 30%, #9be7f5 70%, #c4b2fd); -webkit-background-clip: text; background-clip: text; -webkit-text-fill-color: transparent; }
        .t01 .nav__links { display: flex; align-items: center; gap: 6px; margin-inline: auto; }
        .t01 .nav__links a {
          padding: 8px 14px; border-radius: 999px; font-size: 0.94rem; font-weight: 500; color: var(--ink-2);
          transition: color 0.2s ease, background 0.2s ease;
        }
        .t01 .nav__links a:hover { color: var(--ink); background: rgba(148, 184, 255, 0.09); }
        .t01 .nav__cta { display: flex; align-items: center; gap: 10px; margin-left: auto; }
        .t01 .nav__login { font-size: 0.94rem; font-weight: 500; color: var(--ink-2); padding: 8px 12px; border-radius: 999px; transition: color 0.2s ease; }
        .t01 .nav__login:hover { color: var(--ink); }

        .t01 .btn {
          display: inline-flex; align-items: center; justify-content: center; gap: 8px;
          padding: 12px 22px; border-radius: 999px; font-weight: 600; font-size: 0.97rem;
          transition: transform 0.25s var(--ease-out), box-shadow 0.25s ease, background 0.25s ease, border-color 0.25s ease;
          white-space: nowrap;
        }
        .t01 .btn--primary {
          color: #05222b;
          background: linear-gradient(120deg, #38e0f8, #22d3ee 45%, #7dd3fc);
          box-shadow: 0 10px 28px -10px rgba(34, 211, 238, 0.55);
        }
        .t01 .btn--primary:hover { transform: translateY(-2px); box-shadow: 0 16px 36px -10px rgba(34, 211, 238, 0.65); }
        .t01 .btn--ghost {
          color: var(--ink);
          border: 1px solid var(--stroke-bright);
          background: rgba(148, 184, 255, 0.06);
          backdrop-filter: blur(8px);
          -webkit-backdrop-filter: blur(8px);
        }
        .t01 .btn--ghost:hover { transform: translateY(-2px); border-color: rgba(167, 139, 250, 0.55); background: rgba(167, 139, 250, 0.10); }
        .t01 .btn--sm { padding: 9px 18px; font-size: 0.92rem; }
        .t01 .btn--lg { padding: 15px 30px; font-size: 1.05rem; }
        .t01 .btn--block { width: 100%; }

        .t01 .nav__burger {
          display: none; width: 44px; height: 44px; margin-left: auto;
          border-radius: 12px; border: 1px solid var(--stroke-bright);
          background: rgba(148, 184, 255, 0.06);
          position: relative; z-index: 70;
        }
        .t01 .nav__burger span {
          position: absolute; left: 12px; right: 12px; height: 2px; border-radius: 2px; background: var(--ink);
          transition: transform 0.3s var(--ease-out), opacity 0.2s ease, top 0.3s var(--ease-out);
        }
        .t01 .nav__burger span:nth-child(1) { top: 15px; }
        .t01 .nav__burger span:nth-child(2) { top: 21px; }
        .t01 .nav__burger span:nth-child(3) { top: 27px; }
        .t01 .nav__burger[aria-expanded="true"] span:nth-child(1) { top: 21px; transform: rotate(45deg); }
        .t01 .nav__burger[aria-expanded="true"] span:nth-child(2) { opacity: 0; }
        .t01 .nav__burger[aria-expanded="true"] span:nth-child(3) { top: 21px; transform: rotate(-45deg); }

        .t01 .mobile-menu {
          position: fixed; inset: 0; z-index: 55;
          background: rgba(8, 12, 24, 0.9);
          backdrop-filter: blur(22px);
          -webkit-backdrop-filter: blur(22px);
          display: flex; flex-direction: column; justify-content: center; padding: 48px 32px;
          opacity: 0; visibility: hidden; transform: translateY(-12px);
          transition: opacity 0.3s ease, visibility 0.3s ease, transform 0.3s var(--ease-out);
        }
        .t01 .mobile-menu.is-open { opacity: 1; visibility: visible; transform: translateY(0); }
        .t01 .mobile-menu a {
          font-size: 1.6rem; font-weight: 700; padding: 14px 4px; color: var(--ink);
          border-bottom: 1px solid var(--stroke);
        }
        .t01 .mobile-menu a:active { color: var(--cyan); }
        .t01 .mobile-menu .btn { margin-top: 28px; border-bottom: none; }

        /* ===== 히어로 ===== */
        .t01 .hero { padding: clamp(56px, 9vw, 110px) 0 clamp(48px, 6vw, 88px); text-align: center; position: relative; }
        .t01 .hero__badge {
          display: inline-flex; align-items: center; gap: 9px;
          padding: 8px 16px; border-radius: 999px; font-size: 0.86rem; font-weight: 600; color: var(--ink-2);
          background: rgba(148, 184, 255, 0.07);
          border: 1px solid var(--stroke-bright);
          backdrop-filter: blur(8px);
          -webkit-backdrop-filter: blur(8px);
        }
        .t01 .hero__badge em { font-style: normal; color: var(--cyan); }
        .t01 .dot { width: 7px; height: 7px; border-radius: 50%; background: var(--cyan); animation: t01-pulse 2.2s infinite; }
        @keyframes t01-pulse {
          0% { box-shadow: 0 0 0 0 rgba(34, 211, 238, 0.55); }
          70% { box-shadow: 0 0 0 9px rgba(34, 211, 238, 0); }
          100% { box-shadow: 0 0 0 0 rgba(34, 211, 238, 0); }
        }
        .t01 .hero h1 {
          margin: 26px auto 0; max-width: 22ch;
          font-size: clamp(2.15rem, 5.4vw, 3.85rem);
          font-weight: 800; line-height: 1.18; letter-spacing: -0.032em;
        }
        .t01 .hero h1 .grad {
          background: linear-gradient(94deg, #4be3fa 8%, #22d3ee 38%, #a78bfa 78%, #c4b2fd);
          background-size: 200% 100%;
          -webkit-background-clip: text; background-clip: text; -webkit-text-fill-color: transparent;
          animation: t01-shimmer 7s ease-in-out infinite alternate;
        }
        @keyframes t01-shimmer { from { background-position: 0% 0; } to { background-position: 100% 0; } }
        .t01 .hero__sub {
          margin: 22px auto 0; max-width: 620px;
          font-size: clamp(1rem, 1.6vw, 1.16rem); color: var(--ink-2); line-height: 1.75;
        }
        .t01 .hero__actions { margin-top: 34px; display: flex; justify-content: center; gap: 14px; flex-wrap: wrap; }
        .t01 .hero__meta { margin-top: 18px; display: flex; justify-content: center; gap: 20px; flex-wrap: wrap; font-size: 0.87rem; color: var(--ink-3); }
        .t01 .hero__meta span { display: inline-flex; align-items: center; gap: 7px; }
        .t01 .hero__meta svg { flex: none; }

        /* ---- 대시보드 목업 ---- */
        .t01 .hero__stage { position: relative; margin: clamp(46px, 6vw, 74px) auto 0; max-width: 1020px; }
        .t01 .hero__stage::before {
          content: "";
          position: absolute; inset: 8% -6% -14%;
          background: radial-gradient(60% 55% at 50% 40%, rgba(34, 211, 238, 0.17), transparent 65%),
                      radial-gradient(55% 50% at 70% 55%, rgba(167, 139, 250, 0.15), transparent 65%);
          filter: blur(30px); z-index: -1;
        }
        .t01 .dash {
          display: grid; grid-template-columns: 208px 1fr; text-align: left;
          border-radius: var(--radius-lg);
          border: 1px solid var(--stroke-bright);
          background: linear-gradient(160deg, rgba(22, 32, 62, 0.85), rgba(12, 18, 38, 0.92));
          backdrop-filter: blur(22px);
          -webkit-backdrop-filter: blur(22px);
          box-shadow: 0 40px 90px -30px rgba(2, 8, 24, 0.95), inset 0 1px 0 rgba(255, 255, 255, 0.07);
          overflow: hidden;
        }
        .t01 .dash__side {
          border-right: 1px solid var(--stroke);
          padding: 20px 14px;
          background: rgba(9, 14, 29, 0.45);
          display: flex; flex-direction: column; gap: 4px;
        }
        .t01 .dash__side-brand { display: flex; align-items: center; gap: 9px; padding: 4px 10px 16px; font-family: var(--font-display); font-weight: 700; font-size: 0.95rem; }
        .t01 .dash__side-brand i {
          width: 24px; height: 24px; border-radius: 7px; flex: none;
          background: linear-gradient(135deg, var(--cyan), var(--purple));
          box-shadow: 0 4px 14px -4px rgba(34, 211, 238, 0.6);
        }
        .t01 .dash__nav-item {
          display: flex; align-items: center; gap: 10px;
          padding: 9px 10px; border-radius: 10px;
          font-size: 0.83rem; font-weight: 500; color: var(--ink-3);
        }
        .t01 .dash__nav-item svg { flex: none; opacity: 0.8; }
        .t01 .dash__nav-item.is-active {
          color: #dffaff;
          background: linear-gradient(120deg, rgba(34, 211, 238, 0.16), rgba(167, 139, 250, 0.10));
          border: 1px solid rgba(34, 211, 238, 0.28);
          box-shadow: inset 0 0 16px rgba(34, 211, 238, 0.08);
        }
        .t01 .dash__side-foot {
          margin-top: auto; padding: 12px; border-radius: 12px;
          border: 1px dashed rgba(167, 139, 250, 0.4);
          background: rgba(167, 139, 250, 0.08);
          font-size: 0.72rem; color: var(--ink-2); line-height: 1.5;
        }
        .t01 .dash__side-foot b { color: #ddd1fe; display: block; font-size: 0.78rem; }
        .t01 .dash__main { padding: 18px 20px 22px; min-width: 0; }
        .t01 .dash__top { display: flex; align-items: center; gap: 12px; margin-bottom: 16px; }
        .t01 .dash__title { font-size: 0.95rem; font-weight: 700; }
        .t01 .dash__title small { display: block; font-size: 0.72rem; font-weight: 500; color: var(--ink-3); }
        .t01 .dash__live {
          display: inline-flex; align-items: center; gap: 6px; margin-left: auto;
          font-size: 0.72rem; font-weight: 600; color: #86efac;
          padding: 5px 11px; border-radius: 999px;
          background: rgba(52, 211, 153, 0.10); border: 1px solid rgba(52, 211, 153, 0.30);
        }
        .t01 .dash__live .dot { width: 6px; height: 6px; background: var(--good); animation-duration: 2s; }
        .t01 .dash__range {
          font-size: 0.72rem; color: var(--ink-2); padding: 5px 12px; border-radius: 999px;
          border: 1px solid var(--stroke-bright); background: rgba(148, 184, 255, 0.05);
        }
        .t01 .dash__avatars { display: flex; }
        .t01 .dash__avatars i {
          width: 22px; height: 22px; border-radius: 50%; border: 2px solid #101a35; margin-left: -7px;
          background: linear-gradient(135deg, #38bdf8, #6366f1);
        }
        .t01 .dash__avatars i:nth-child(2) { background: linear-gradient(135deg, #a78bfa, #ec4899); }
        .t01 .dash__avatars i:nth-child(3) { background: linear-gradient(135deg, #22d3ee, #34d399); }

        .t01 .kpis { display: grid; grid-template-columns: repeat(4, 1fr); gap: 10px; }
        .t01 .kpi {
          border: 1px solid var(--stroke); border-radius: 14px; padding: 11px 13px;
          background: rgba(148, 184, 255, 0.045); min-width: 0;
        }
        .t01 .kpi__label { font-size: 0.68rem; color: var(--ink-3); font-weight: 500; }
        .t01 .kpi__row { display: flex; align-items: flex-end; gap: 8px; margin-top: 3px; }
        .t01 .kpi__value { font-family: var(--font-display); font-size: 1.14rem; font-weight: 700; letter-spacing: -0.01em; }
        .t01 .kpi__delta { font-size: 0.66rem; font-weight: 700; padding: 2px 7px; border-radius: 999px; margin-bottom: 3px; }
        .t01 .kpi__delta.up { color: #86efac; background: rgba(52, 211, 153, 0.12); }
        .t01 .kpi__delta.down { color: #fda4af; background: rgba(251, 113, 133, 0.12); }
        .t01 .kpi svg { margin-top: 7px; width: 100%; height: 26px; }

        .t01 .dash__charts { display: grid; grid-template-columns: 1.75fr 1fr; gap: 10px; margin-top: 10px; }
        .t01 .panel {
          border: 1px solid var(--stroke); border-radius: 14px; padding: 13px 14px;
          background: rgba(148, 184, 255, 0.045); min-width: 0;
        }
        .t01 .panel__head { display: flex; align-items: center; gap: 8px; margin-bottom: 8px; }
        .t01 .panel__title { font-size: 0.78rem; font-weight: 700; }
        .t01 .panel__legend { margin-left: auto; display: flex; gap: 12px; font-size: 0.66rem; color: var(--ink-3); }
        .t01 .panel__legend i { display: inline-block; width: 8px; height: 8px; border-radius: 3px; margin-right: 5px; }
        .t01 .panel--stack { display: grid; gap: 10px; }
        .t01 .donut-wrap { display: flex; align-items: center; gap: 14px; }
        .t01 .donut-legend { font-size: 0.68rem; color: var(--ink-2); display: grid; gap: 6px; }
        .t01 .donut-legend i { display: inline-block; width: 8px; height: 8px; border-radius: 3px; margin-right: 6px; }
        .t01 .donut-legend b { color: var(--ink); font-family: var(--font-display); font-weight: 600; }

        .t01 .float-card {
          position: absolute; z-index: 3;
          border-radius: 14px; padding: 12px 15px;
          border: 1px solid var(--stroke-bright);
          background: var(--glass-strong);
          backdrop-filter: blur(16px);
          -webkit-backdrop-filter: blur(16px);
          box-shadow: var(--shadow-card);
          display: flex; align-items: center; gap: 11px;
          font-size: 0.8rem; animation: t01-floaty 6s ease-in-out infinite;
        }
        .t01 .float-card b { display: block; font-size: 0.84rem; }
        .t01 .float-card small { color: var(--ink-3); font-size: 0.72rem; }
        .t01 .float-card--alert { top: -26px; right: -14px; animation-delay: -2s; }
        .t01 .float-card--report { bottom: 36px; left: -30px; animation-delay: -4s; }
        .t01 .float-card__icon { width: 36px; height: 36px; border-radius: 10px; display: grid; place-items: center; flex: none; }
        .t01 .float-card__icon--cyan { background: rgba(34, 211, 238, 0.14); border: 1px solid rgba(34, 211, 238, 0.35); }
        .t01 .float-card__icon--purple { background: rgba(167, 139, 250, 0.14); border: 1px solid rgba(167, 139, 250, 0.4); }
        @keyframes t01-floaty {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-11px); }
        }

        /* ===== 고객사 로고 ===== */
        .t01 .logos { padding: clamp(34px, 5vw, 56px) 0 clamp(20px, 3vw, 34px); }
        .t01 .logos__label { text-align: center; font-size: 0.86rem; color: var(--ink-3); margin-bottom: 26px; }
        .t01 .logos__label b { color: var(--ink-2); }
        .t01 .logos__track { display: flex; justify-content: center; align-items: center; gap: clamp(26px, 5vw, 58px); flex-wrap: wrap; }
        .t01 .logos__item {
          font-family: var(--font-display); font-weight: 700; font-size: 1.06rem; letter-spacing: 0.01em;
          color: var(--ink-3); opacity: 0.85; display: inline-flex; align-items: center; gap: 8px;
          transition: color 0.25s ease, opacity 0.25s ease, transform 0.25s var(--ease-out);
        }
        .t01 .logos__item:hover { color: var(--ink); opacity: 1; transform: translateY(-2px); }
        .t01 .logos__item svg { flex: none; }

        /* ===== 공통 섹션 & 리빌 ===== */
        .t01 section { position: relative; }
        .t01 .section { padding: clamp(64px, 9vw, 118px) 0; }
        .t01 .eyebrow {
          display: inline-flex; align-items: center; gap: 8px;
          font-size: 0.83rem; font-weight: 700; letter-spacing: 0.06em; text-transform: uppercase;
          color: var(--cyan);
        }
        .t01 .eyebrow::before { content: ""; width: 22px; height: 2px; border-radius: 2px; background: linear-gradient(90deg, var(--cyan), var(--purple)); }
        .t01 .eyebrow--purple { color: var(--purple); }
        .t01 .section__head { max-width: 640px; margin-bottom: clamp(36px, 5vw, 58px); }
        .t01 .section__head--center { margin-inline: auto; text-align: center; }
        .t01 .section__head--center .eyebrow { justify-content: center; }
        .t01 .section__head h2 {
          margin-top: 14px; font-size: clamp(1.6rem, 3.4vw, 2.5rem);
          font-weight: 800; letter-spacing: -0.028em; line-height: 1.24;
        }
        .t01 .section__head p { margin-top: 14px; color: var(--ink-2); font-size: clamp(0.96rem, 1.4vw, 1.06rem); }

        .t01 .reveal { opacity: 0; transform: translateY(26px); transition: opacity 0.7s ease, transform 0.7s var(--ease-out); transition-delay: var(--d, 0s); }
        .t01 .reveal.is-in { opacity: 1; transform: none; }

        /* ===== 지표 밴드 ===== */
        .t01 .stats {
          border-block: 1px solid var(--stroke);
          background: linear-gradient(90deg, rgba(34,211,238,0.05), rgba(167,139,250,0.05));
          padding: clamp(36px, 5vw, 54px) 0;
        }
        .t01 .stats__grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 26px; text-align: center; }
        .t01 .stat__num {
          font-family: var(--font-display); font-size: clamp(1.7rem, 3.6vw, 2.6rem); font-weight: 700; letter-spacing: -0.02em;
          background: linear-gradient(120deg, #d9fbff, #7fe6f7 55%, #c4b2fd); -webkit-background-clip: text; background-clip: text; -webkit-text-fill-color: transparent;
        }
        .t01 .stat__label { margin-top: 6px; color: var(--ink-3); font-size: 0.9rem; }

        /* ===== 기능 카드 ===== */
        .t01 .features__grid { display: grid; grid-template-columns: repeat(12, 1fr); gap: 18px; }
        .t01 .card {
          position: relative; overflow: hidden;
          border-radius: var(--radius-lg);
          border: 1px solid var(--stroke);
          background: var(--glass);
          backdrop-filter: blur(18px);
          -webkit-backdrop-filter: blur(18px);
          padding: clamp(24px, 3vw, 34px);
          transition: transform 0.35s var(--ease-out), border-color 0.35s ease, box-shadow 0.35s ease;
        }
        .t01 .card::before {
          content: ""; position: absolute; inset: 0; pointer-events: none;
          background: radial-gradient(420px 220px at var(--mx, 50%) var(--my, 0%), rgba(34, 211, 238, 0.10), transparent 60%);
          opacity: 0; transition: opacity 0.35s ease;
        }
        .t01 .card:hover { transform: translateY(-5px); border-color: var(--stroke-bright); box-shadow: var(--shadow-card); }
        .t01 .card:hover::before { opacity: 1; }
        .t01 .card--6 { grid-column: span 6; }
        .t01 .card--4 { grid-column: span 4; }
        .t01 .card__icon {
          width: 50px; height: 50px; border-radius: 14px; display: grid; place-items: center; margin-bottom: 20px;
          background: linear-gradient(135deg, rgba(34, 211, 238, 0.15), rgba(167, 139, 250, 0.15));
          border: 1px solid var(--stroke-bright);
          box-shadow: inset 0 0 20px rgba(34, 211, 238, 0.1);
        }
        .t01 .card h3 { font-size: 1.22rem; font-weight: 700; letter-spacing: -0.02em; }
        .t01 .card > p { margin-top: 10px; color: var(--ink-2); font-size: 0.96rem; }
        .t01 .card__tags { margin-top: 18px; display: flex; gap: 8px; flex-wrap: wrap; }
        .t01 .card__tags span {
          font-size: 0.76rem; font-weight: 600; padding: 5px 11px; border-radius: 999px;
          color: var(--ink-2); border: 1px solid var(--stroke-bright); background: rgba(148, 184, 255, 0.05);
        }
        .t01 .card__visual { margin-top: 22px; border-radius: 14px; border: 1px solid var(--stroke); background: rgba(9, 14, 29, 0.5); padding: 14px; overflow: hidden; }

        .t01 .query-demo { display: grid; gap: 10px; font-size: 0.82rem; }
        .t01 .query-demo__q {
          justify-self: end; max-width: 88%;
          padding: 9px 14px; border-radius: 14px 14px 4px 14px;
          background: rgba(167, 139, 250, 0.16); border: 1px solid rgba(167, 139, 250, 0.35); color: #e9e2ff;
        }
        .t01 .query-demo__a {
          justify-self: start; max-width: 92%;
          padding: 10px 14px; border-radius: 14px 14px 14px 4px;
          background: rgba(34, 211, 238, 0.10); border: 1px solid rgba(34, 211, 238, 0.3); color: var(--ink-2);
        }
        .t01 .query-demo__a b { color: #a5f0fb; }
        .t01 .pipe { display: flex; align-items: center; gap: 8px; font-size: 0.74rem; color: var(--ink-2); flex-wrap: wrap; }
        .t01 .pipe__node {
          padding: 7px 12px; border-radius: 10px; font-weight: 600;
          border: 1px solid var(--stroke-bright); background: rgba(148, 184, 255, 0.06); white-space: nowrap;
        }
        .t01 .pipe__node--hot { border-color: rgba(34, 211, 238, 0.5); color: #a5f0fb; background: rgba(34, 211, 238, 0.09); }
        .t01 .pipe svg { flex: none; opacity: 0.6; }

        /* ===== 워크플로 ===== */
        .t01 .steps { display: grid; grid-template-columns: repeat(3, 1fr); gap: 18px; }
        .t01 .step {
          position: relative; padding: clamp(24px, 3vw, 32px);
          border-radius: var(--radius-lg); border: 1px solid var(--stroke);
          background: var(--glass); backdrop-filter: blur(18px); -webkit-backdrop-filter: blur(18px);
          transition: transform 0.35s var(--ease-out), border-color 0.35s ease;
        }
        .t01 .step:hover { transform: translateY(-5px); border-color: rgba(167, 139, 250, 0.45); }
        .t01 .step__no {
          font-family: var(--font-display); font-weight: 700; font-size: 0.9rem;
          width: 40px; height: 40px; border-radius: 50%; display: grid; place-items: center; margin-bottom: 18px;
          color: #05222b; background: linear-gradient(135deg, var(--cyan), #7dd3fc);
          box-shadow: 0 8px 20px -8px rgba(34, 211, 238, 0.6);
        }
        .t01 .step:nth-child(2) .step__no { color: #1d1145; background: linear-gradient(135deg, var(--purple), #c4b2fd); box-shadow: 0 8px 20px -8px rgba(167, 139, 250, 0.6); }
        .t01 .step:nth-child(3) .step__no { color: #05222b; background: linear-gradient(135deg, #34d399, #6ee7b7); box-shadow: 0 8px 20px -8px rgba(52, 211, 153, 0.55); }
        .t01 .step h3 { font-size: 1.12rem; font-weight: 700; }
        .t01 .step p { margin-top: 9px; color: var(--ink-2); font-size: 0.94rem; }
        .t01 .step__time { margin-top: 16px; display: inline-block; font-size: 0.78rem; font-weight: 700; color: var(--cyan); }

        /* ===== 후기 ===== */
        .t01 .quotes { display: grid; grid-template-columns: repeat(3, 1fr); gap: 18px; }
        .t01 .quote {
          display: flex; flex-direction: column; gap: 16px;
          padding: clamp(24px, 3vw, 30px); border-radius: var(--radius-lg);
          border: 1px solid var(--stroke); background: var(--glass);
          backdrop-filter: blur(18px); -webkit-backdrop-filter: blur(18px);
          transition: transform 0.35s var(--ease-out), border-color 0.35s ease, box-shadow 0.35s ease;
        }
        .t01 .quote:hover { transform: translateY(-5px); border-color: var(--stroke-bright); box-shadow: var(--shadow-card); }
        .t01 .quote__stars { display: flex; gap: 3px; color: var(--warn); }
        .t01 .quote__body { color: var(--ink-2); font-size: 0.97rem; line-height: 1.75; }
        .t01 .quote__body b { color: var(--ink); }
        .t01 .quote__who { display: flex; align-items: center; gap: 12px; margin-top: auto; padding-top: 6px; }
        .t01 .quote__avatar {
          width: 44px; height: 44px; border-radius: 50%; flex: none;
          display: grid; place-items: center; font-weight: 700; font-size: 0.9rem; color: #fff;
          border: 1px solid rgba(255, 255, 255, 0.18);
        }
        .t01 .quote__avatar--1 { background: linear-gradient(135deg, #22d3ee, #6366f1); }
        .t01 .quote__avatar--2 { background: linear-gradient(135deg, #a78bfa, #ec4899); }
        .t01 .quote__avatar--3 { background: linear-gradient(135deg, #34d399, #22d3ee); }
        .t01 .quote__who b { display: block; font-size: 0.94rem; }
        .t01 .quote__who small { color: var(--ink-3); font-size: 0.82rem; }

        /* ===== 가격 ===== */
        .t01 .billing-toggle {
          display: inline-flex; align-items: center; gap: 6px; margin: 26px auto 0;
          padding: 5px; border-radius: 999px; border: 1px solid var(--stroke-bright);
          background: rgba(148, 184, 255, 0.06);
        }
        .t01 .billing-toggle button {
          padding: 9px 20px; border-radius: 999px; font-size: 0.9rem; font-weight: 600; color: var(--ink-3);
          transition: background 0.25s ease, color 0.25s ease;
        }
        .t01 .billing-toggle button.is-on { color: #05222b; background: linear-gradient(120deg, #38e0f8, #7dd3fc); }
        .t01 .billing-toggle .save { font-size: 0.72rem; font-weight: 700; color: var(--purple); margin-left: 4px; }
        .t01 .billing-toggle button.is-on .save { color: #4c1d95; }
        .t01 .plans { margin-top: 40px; display: grid; grid-template-columns: repeat(3, 1fr); gap: 18px; align-items: stretch; }
        .t01 .plan {
          position: relative; display: flex; flex-direction: column;
          padding: clamp(26px, 3vw, 34px); border-radius: var(--radius-lg);
          border: 1px solid var(--stroke); background: var(--glass);
          backdrop-filter: blur(18px); -webkit-backdrop-filter: blur(18px);
          transition: transform 0.35s var(--ease-out), border-color 0.35s ease, box-shadow 0.35s ease;
        }
        .t01 .plan:hover { transform: translateY(-6px); box-shadow: var(--shadow-card); }
        .t01 .plan--hot {
          border-color: rgba(34, 211, 238, 0.45);
          background: linear-gradient(165deg, rgba(34, 211, 238, 0.10), rgba(167, 139, 250, 0.08) 55%, var(--glass));
          box-shadow: var(--shadow-glow-cyan);
        }
        .t01 .plan__flag {
          position: absolute; top: -13px; left: 50%; transform: translateX(-50%);
          font-size: 0.74rem; font-weight: 700; padding: 5px 14px; border-radius: 999px; white-space: nowrap;
          color: #05222b; background: linear-gradient(120deg, #38e0f8, #a78bfa);
        }
        .t01 .plan__name { font-size: 1.05rem; font-weight: 700; }
        .t01 .plan__desc { margin-top: 5px; font-size: 0.86rem; color: var(--ink-3); }
        .t01 .plan__price { margin-top: 20px; display: flex; align-items: baseline; gap: 6px; }
        .t01 .plan__price .num { font-family: var(--font-display); font-size: 2.35rem; font-weight: 700; letter-spacing: -0.02em; }
        .t01 .plan__price .unit { color: var(--ink-3); font-size: 0.88rem; }
        .t01 .plan__note { font-size: 0.76rem; color: var(--ink-3); margin-top: 4px; min-height: 1.2em; }
        .t01 .plan ul { margin: 22px 0 26px; display: grid; gap: 11px; }
        .t01 .plan li { display: flex; gap: 10px; align-items: flex-start; font-size: 0.91rem; color: var(--ink-2); }
        .t01 .plan li svg { flex: none; margin-top: 4px; }
        .t01 .plan li.mute { color: var(--ink-3); opacity: 0.65; }
        .t01 .plan .btn { margin-top: auto; }

        /* ===== FAQ ===== */
        .t01 .faq { max-width: 760px; margin-inline: auto; display: grid; gap: 12px; }
        .t01 .faq__item {
          border: 1px solid var(--stroke); border-radius: var(--radius-md);
          background: var(--glass); backdrop-filter: blur(16px); -webkit-backdrop-filter: blur(16px);
          overflow: hidden; transition: border-color 0.3s ease;
        }
        .t01 .faq__item.is-open { border-color: rgba(34, 211, 238, 0.4); }
        .t01 .faq__q {
          width: 100%; display: flex; align-items: center; gap: 14px; text-align: left;
          padding: 20px 22px; font-size: 1.0rem; font-weight: 600; color: var(--ink);
        }
        .t01 .faq__q:hover { color: #c9f6fd; }
        .t01 .faq__q .chev { margin-left: auto; flex: none; transition: transform 0.35s var(--ease-out); color: var(--cyan); }
        .t01 .faq__item.is-open .chev { transform: rotate(180deg); }
        .t01 .faq__a-wrap { display: grid; grid-template-rows: 0fr; transition: grid-template-rows 0.4s var(--ease-out); }
        .t01 .faq__item.is-open .faq__a-wrap { grid-template-rows: 1fr; }
        .t01 .faq__a { overflow: hidden; min-height: 0; }
        .t01 .faq__a p { padding: 0 22px 22px; color: var(--ink-2); font-size: 0.95rem; line-height: 1.75; }

        /* ===== CTA ===== */
        .t01 .cta {
          position: relative; overflow: hidden; text-align: center;
          border-radius: calc(var(--radius-lg) + 6px);
          border: 1px solid var(--stroke-bright);
          background:
            radial-gradient(640px 300px at 20% -20%, rgba(34, 211, 238, 0.20), transparent 60%),
            radial-gradient(640px 320px at 85% 120%, rgba(167, 139, 250, 0.20), transparent 60%),
            var(--glass-strong);
          backdrop-filter: blur(20px); -webkit-backdrop-filter: blur(20px);
          padding: clamp(48px, 7vw, 84px) clamp(24px, 5vw, 64px);
        }
        .t01 .cta h2 { font-size: clamp(1.55rem, 3.4vw, 2.4rem); font-weight: 800; letter-spacing: -0.028em; line-height: 1.25; }
        .t01 .cta > p { margin: 16px auto 0; max-width: 520px; color: var(--ink-2); }
        .t01 .cta__form {
          margin: 30px auto 0; max-width: 480px;
          display: flex; gap: 10px;
          padding: 7px; border-radius: 999px;
          border: 1px solid var(--stroke-bright); background: rgba(9, 14, 29, 0.6);
        }
        .t01 .cta__form input {
          flex: 1; min-width: 0; border: none; background: transparent; outline: none;
          color: var(--ink); font: inherit; font-size: 0.95rem; padding: 8px 12px 8px 18px;
        }
        .t01 .cta__form input::placeholder { color: var(--ink-3); }
        .t01 .cta__form input.is-error { color: #fda4af; }
        .t01 .cta__form input.is-error::placeholder { color: #fda4af; }
        .t01 .cta__form .btn { flex: none; }
        .t01 .cta__hint { margin-top: 14px; font-size: 0.8rem; color: var(--ink-3); }
        .t01 .cta__done { margin-top: 18px; font-weight: 600; color: #86efac; }
        .t01 .sr-only { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; }

        /* ===== 푸터 ===== */
        .t01 footer { border-top: 1px solid var(--stroke); background: rgba(8, 12, 24, 0.6); }
        .t01 .footer__grid {
          display: grid; grid-template-columns: 1.6fr 1fr 1fr 1fr; gap: 36px;
          padding: clamp(48px, 6vw, 68px) 0 40px;
        }
        .t01 .footer__about p { margin-top: 16px; color: var(--ink-3); font-size: 0.88rem; max-width: 300px; }
        .t01 .footer__col h4 { font-size: 0.85rem; font-weight: 700; letter-spacing: 0.05em; color: var(--ink-2); text-transform: uppercase; margin-bottom: 16px; }
        .t01 .footer__col a { display: block; padding: 5px 0; color: var(--ink-3); font-size: 0.92rem; transition: color 0.2s ease; }
        .t01 .footer__col a:hover { color: var(--cyan); }
        .t01 .footer__base {
          border-top: 1px solid var(--stroke);
          padding: 22px 0 30px; display: flex; align-items: center; gap: 16px; flex-wrap: wrap;
          color: var(--ink-3); font-size: 0.82rem;
        }
        .t01 .footer__base .links { margin-left: auto; display: flex; gap: 18px; }
        .t01 .footer__base a:hover { color: var(--ink-2); }

        /* ===== 반응형 ===== */
        @media (max-width: 1024px) {
          .t01 .features__grid .card--4 { grid-column: span 6; }
          .t01 .stats__grid { grid-template-columns: repeat(2, 1fr); }
        }
        @media (max-width: 900px) {
          .t01 .nav__links, .t01 .nav__cta { display: none; }
          .t01 .nav__burger { display: block; }
          .t01 .dash { grid-template-columns: 1fr; }
          .t01 .dash__side { display: none; }
          .t01 .quotes, .t01 .steps, .t01 .plans { grid-template-columns: 1fr; max-width: 560px; margin-inline: auto; }
          .t01 .plans { margin-top: 40px; }
          .t01 .plan--hot { order: -1; }
          .t01 .float-card--report { display: none; }
          .t01 .float-card--alert { top: -22px; right: 4px; }
        }
        @media (max-width: 720px) {
          .t01 .features__grid .card--6, .t01 .features__grid .card--4 { grid-column: span 12; }
          .t01 .kpis { grid-template-columns: repeat(2, 1fr); }
          .t01 .dash__charts { grid-template-columns: 1fr; }
          .t01 .dash__range, .t01 .dash__avatars { display: none; }
          .t01 .footer__grid { grid-template-columns: 1fr 1fr; }
          .t01 .cta__form { flex-direction: column; border-radius: 20px; padding: 10px; }
          .t01 .cta__form input { padding: 12px 14px; }
          .t01 .float-card--alert { display: none; }
        }
        @media (max-width: 480px) {
          .t01 .stats__grid { grid-template-columns: 1fr 1fr; gap: 20px; }
          .t01 .footer__grid { grid-template-columns: 1fr; gap: 28px; }
          .t01 .hero__actions .btn { width: 100%; }
        }

        /* ===== 모션 감소 설정 존중 ===== */
        @media (prefers-reduced-motion: reduce) {
          .t01 *, .t01 *::before, .t01 *::after {
            animation-duration: 0.01ms !important;
            animation-iteration-count: 1 !important;
            transition-duration: 0.01ms !important;
          }
          .t01 .reveal { opacity: 1; transform: none; }
        }
      `}</style>

      {/* 배경 오로라 */}
      <div className="bg-scene" aria-hidden="true">
        <div className="aurora aurora--1" />
        <div className="aurora aurora--2" />
        <div className="aurora aurora--3" />
      </div>

      {/* ======================= 내비게이션 ======================= */}
      <header className={`nav${scrolled ? ' is-scrolled' : ''}`}>
        <div className="container nav__inner">
          <a className="brand" href="#t01-top" onClick={(e) => goTo(e, 't01-top')} aria-label="델타 애널리틱스 홈">
            <BrandMark />
            <strong>델타<span style={{ fontWeight: 500, opacity: 0.75 }}> Analytics</span></strong>
          </a>
          <nav className="nav__links" aria-label="주요 메뉴">
            {NAV_LINKS.map(([label, id]) => (
              <a key={id} href={`#${id}`} onClick={(e) => goTo(e, id)}>{label}</a>
            ))}
          </nav>
          <div className="nav__cta">
            <a className="nav__login" href="#t01-pricing" onClick={(e) => goTo(e, 't01-pricing')}>로그인</a>
            <a className="btn btn--primary btn--sm" href="#t01-cta" onClick={(e) => goTo(e, 't01-cta')}>무료로 시작하기</a>
          </div>
          <button
            className="nav__burger"
            aria-expanded={menuOpen}
            aria-controls="t01-mobile-menu"
            aria-label={menuOpen ? '메뉴 닫기' : '메뉴 열기'}
            onClick={() => setMenuOpen((v) => !v)}
          >
            <span /><span /><span />
          </button>
        </div>
      </header>

      {/* 모바일 메뉴 */}
      <nav className={`mobile-menu${menuOpen ? ' is-open' : ''}`} id="t01-mobile-menu" aria-label="모바일 메뉴">
        {NAV_LINKS.map(([label, id]) => (
          <a key={id} href={`#${id}`} onClick={(e) => goTo(e, id)}>{label}</a>
        ))}
        <a className="btn btn--primary btn--lg" href="#t01-cta" onClick={(e) => goTo(e, 't01-cta')}>무료로 시작하기</a>
      </nav>

      <main>
        {/* ======================= 히어로 ======================= */}
        <section className="hero" aria-labelledby="t01-hero-title">
          <div className="container">
            <p className="hero__badge reveal"><span className="dot" aria-hidden="true" /> 신규 <em>AI 질의 엔진 2.0</em> 출시 — 한국어 질문을 SQL 없이</p>
            <h1 id="t01-hero-title" className="reveal" style={{ '--d': '.08s' }}>
              흩어진 데이터가<br /><span className="grad">인사이트가 되기까지, 단 5분</span>
            </h1>
            <p className="hero__sub reveal" style={{ '--d': '.16s' }}>
              델타는 스프레드시트부터 데이터 웨어하우스까지 40여 개 소스를 코드 없이 연결하고,
              팀 누구나 한국어로 질문하면 실시간 차트로 답하는 B2B 데이터 분석 플랫폼입니다.
              엔지니어를 기다리는 분석은 이제 그만두세요.
            </p>
            <div className="hero__actions reveal" style={{ '--d': '.24s' }}>
              <a className="btn btn--primary btn--lg" href="#t01-cta" onClick={(e) => goTo(e, 't01-cta')}>14일 무료 체험 시작</a>
              <a className="btn btn--ghost btn--lg" href="#t01-features" onClick={(e) => goTo(e, 't01-features')}>
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M4 2.8v10.4L13 8 4 2.8Z" fill="currentColor" /></svg>
                제품 둘러보기
              </a>
            </div>
            <div className="hero__meta reveal" style={{ '--d': '.32s' }}>
              <span><Check color="#34d399" />신용카드 등록 불필요</span>
              <span><Check color="#34d399" />5분 만에 첫 대시보드</span>
              <span><Check color="#34d399" />언제든 해지 가능</span>
            </div>

            {/* ---------- 대시보드 목업 ---------- */}
            <div className="hero__stage reveal" style={{ '--d': '.4s' }}>
              <div className="dash" role="img" aria-label="델타 애널리틱스 대시보드 화면 예시: KPI 카드, 매출 추이 차트, 채널별 성과, 유입 비중 도넛 차트">
                {/* 사이드바 */}
                <aside className="dash__side" aria-hidden="true">
                  <div className="dash__side-brand"><i />ONDA</div>
                  <div className="dash__nav-item is-active">
                    <svg width="15" height="15" viewBox="0 0 16 16" fill="none"><rect x="1.5" y="1.5" width="5.4" height="5.4" rx="1.4" stroke="currentColor" strokeWidth="1.4" /><rect x="9.1" y="1.5" width="5.4" height="5.4" rx="1.4" stroke="currentColor" strokeWidth="1.4" /><rect x="1.5" y="9.1" width="5.4" height="5.4" rx="1.4" stroke="currentColor" strokeWidth="1.4" /><rect x="9.1" y="9.1" width="5.4" height="5.4" rx="1.4" stroke="currentColor" strokeWidth="1.4" /></svg>
                    대시보드
                  </div>
                  <div className="dash__nav-item">
                    <svg width="15" height="15" viewBox="0 0 16 16" fill="none"><path d="M2 13.5V9m4 4.5V5.5m4 8V7.5m4 6v-10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /></svg>
                    리포트
                  </div>
                  <div className="dash__nav-item">
                    <svg width="15" height="15" viewBox="0 0 16 16" fill="none"><circle cx="8" cy="8" r="6" stroke="currentColor" strokeWidth="1.4" /><path d="M8 4.5V8l2.4 1.6" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" /></svg>
                    실시간 스트림
                  </div>
                  <div className="dash__nav-item">
                    <svg width="15" height="15" viewBox="0 0 16 16" fill="none"><path d="M13.5 8A5.5 5.5 0 1 1 8 2.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" /><path d="M8 8h5.5A5.5 5.5 0 0 0 8 2.5V8Z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" /></svg>
                    세그먼트
                  </div>
                  <div className="dash__nav-item">
                    <svg width="15" height="15" viewBox="0 0 16 16" fill="none"><path d="M5 5.5 2.5 8 5 10.5m6-5L13.5 8 11 10.5M9 3.5l-2 9" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
                    데이터 소스
                  </div>
                  <div className="dash__side-foot">
                    <b>AI 질의 잔여 1,240회</b>
                    이번 달 팀 사용량의 38%를 썼어요.
                  </div>
                </aside>

                {/* 메인 */}
                <div className="dash__main" aria-hidden="true">
                  <div className="dash__top">
                    <div className="dash__title">그로스 대시보드<small>마지막 동기화 방금 전</small></div>
                    <span className="dash__live"><span className="dot" />실시간</span>
                    <span className="dash__range">최근 30일 ▾</span>
                    <div className="dash__avatars"><i /><i /><i /></div>
                  </div>

                  {/* KPI 카드 */}
                  <div className="kpis">
                    {KPIS.map((k) => (
                      <div className="kpi" key={k.label}>
                        <div className="kpi__label">{k.label}</div>
                        <div className="kpi__row">
                          <span className="kpi__value">{k.value}</span>
                          <span className={`kpi__delta ${k.dir}`}>{k.delta}</span>
                        </div>
                        <svg viewBox="0 0 100 26" preserveAspectRatio="none">
                          <polyline points={k.points} fill="none" stroke={k.color} strokeWidth="2" strokeLinecap="round" />
                        </svg>
                      </div>
                    ))}
                  </div>

                  <div className="dash__charts">
                    {/* 에어리어 차트 */}
                    <div className="panel">
                      <div className="panel__head">
                        <span className="panel__title">매출 · 활성 사용자 추이</span>
                        <span className="panel__legend">
                          <span><i style={{ background: '#22d3ee' }} />매출</span>
                          <span><i style={{ background: '#a78bfa' }} />활성 사용자</span>
                        </span>
                      </div>
                      <svg viewBox="0 0 560 218" width="100%" height="auto" preserveAspectRatio="xMidYMid meet" role="presentation">
                        <defs>
                          <linearGradient id="t01AreaCyan" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.32" />
                            <stop offset="100%" stopColor="#22d3ee" stopOpacity="0" />
                          </linearGradient>
                          <linearGradient id="t01AreaPurple" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#a78bfa" stopOpacity="0.18" />
                            <stop offset="100%" stopColor="#a78bfa" stopOpacity="0" />
                          </linearGradient>
                        </defs>
                        <g stroke="rgba(148,184,255,0.10)" strokeWidth="1">
                          <line x1="42" y1="18" x2="548" y2="18" />
                          <line x1="42" y1="62" x2="548" y2="62" />
                          <line x1="42" y1="106" x2="548" y2="106" />
                          <line x1="42" y1="150" x2="548" y2="150" />
                          <line x1="42" y1="194" x2="548" y2="194" />
                        </g>
                        <g fill="#8b99b5" fontSize="10" fontFamily="Space Grotesk, sans-serif">
                          <text x="34" y="21" textAnchor="end">8억</text>
                          <text x="34" y="65" textAnchor="end">6억</text>
                          <text x="34" y="109" textAnchor="end">4억</text>
                          <text x="34" y="153" textAnchor="end">2억</text>
                          <text x="34" y="197" textAnchor="end">0</text>
                          <text x="42" y="212">1주</text>
                          <text x="168" y="212">2주</text>
                          <text x="295" y="212">3주</text>
                          <text x="421" y="212">4주</text>
                          <text x="528" y="212">현재</text>
                        </g>
                        {/* 퍼플: 활성 사용자 */}
                        <path d="M42,164 C86,158 108,148 152,144 C196,140 218,150 262,138 C306,126 328,132 372,116 C416,100 438,108 482,92 C512,81 530,78 548,72 L548,194 L42,194 Z" fill="url(#t01AreaPurple)" />
                        <path d="M42,164 C86,158 108,148 152,144 C196,140 218,150 262,138 C306,126 328,132 372,116 C416,100 438,108 482,92 C512,81 530,78 548,72" fill="none" stroke="#a78bfa" strokeWidth="2" strokeLinecap="round" />
                        {/* 시안: 매출 */}
                        <path d="M42,148 C86,138 108,124 152,120 C196,116 218,126 262,108 C306,90 328,96 372,78 C416,60 438,66 482,50 C512,39 530,38 548,32 L548,194 L42,194 Z" fill="url(#t01AreaCyan)" />
                        <path d="M42,148 C86,138 108,124 152,120 C196,116 218,126 262,108 C306,90 328,96 372,78 C416,60 438,66 482,50 C512,39 530,38 548,32" fill="none" stroke="#22d3ee" strokeWidth="2.4" strokeLinecap="round" />
                        {/* 포커스 포인트 + 툴팁 */}
                        <line x1="482" y1="24" x2="482" y2="194" stroke="rgba(34,211,238,0.35)" strokeWidth="1" strokeDasharray="3 4" />
                        <circle cx="482" cy="50" r="5" fill="#22d3ee" stroke="#0a0f1e" strokeWidth="2.5" />
                        <circle cx="482" cy="92" r="4.5" fill="#a78bfa" stroke="#0a0f1e" strokeWidth="2.5" />
                        <g transform="translate(388,26)">
                          <rect width="128" height="46" rx="10" fill="rgba(10,16,32,0.92)" stroke="rgba(148,184,255,0.28)" />
                          <text x="12" y="19" fill="#8b99b5" fontSize="9.5">6월 4주차</text>
                          <circle cx="16" cy="32" r="3.4" fill="#22d3ee" />
                          <text x="26" y="36" fill="#eaf0fa" fontSize="11" fontWeight="600" fontFamily="Space Grotesk, sans-serif">₩6.6억 · 2.7만</text>
                        </g>
                      </svg>
                    </div>

                    {/* 도넛 + 바 차트 */}
                    <div className="panel--stack">
                      <div className="panel">
                        <div className="panel__head"><span className="panel__title">유입 채널 비중</span></div>
                        <div className="donut-wrap">
                          <svg viewBox="0 0 120 120" width="104" height="104" role="presentation">
                            <g transform="rotate(-90 60 60)" strokeLinecap="butt" fill="none" strokeWidth="14">
                              <circle cx="60" cy="60" r="44" stroke="rgba(148,184,255,0.10)" />
                              <circle cx="60" cy="60" r="44" stroke="#22d3ee" strokeDasharray="119 157.5" strokeDashoffset="0" />
                              <circle cx="60" cy="60" r="44" stroke="#a78bfa" strokeDasharray="74.3 202.2" strokeDashoffset="-122" />
                              <circle cx="60" cy="60" r="44" stroke="#38bdf8" strokeDasharray="44.5 232" strokeDashoffset="-199.3" />
                              <circle cx="60" cy="60" r="44" stroke="#64748b" strokeDasharray="27.7 248.8" strokeDashoffset="-246.8" />
                            </g>
                            <text x="60" y="57" textAnchor="middle" fill="#eaf0fa" fontSize="17" fontWeight="700" fontFamily="Space Grotesk, sans-serif">12.4만</text>
                            <text x="60" y="73" textAnchor="middle" fill="#8b99b5" fontSize="9">월간 세션</text>
                          </svg>
                          <div className="donut-legend">
                            <span><i style={{ background: '#22d3ee' }} />검색 · 오가닉 <b>44%</b></span>
                            <span><i style={{ background: '#a78bfa' }} />유료 광고 <b>27%</b></span>
                            <span><i style={{ background: '#38bdf8' }} />추천 · 제휴 <b>17%</b></span>
                            <span><i style={{ background: '#64748b' }} />기타 <b>12%</b></span>
                          </div>
                        </div>
                      </div>
                      <div className="panel">
                        <div className="panel__head"><span className="panel__title">요일별 신규 가입</span></div>
                        <svg viewBox="0 0 240 132" width="100%" height="auto" preserveAspectRatio="xMidYMid meet" role="presentation">
                          <line x1="10" y1="110" x2="230" y2="110" stroke="rgba(148,184,255,0.14)" />
                          <g>
                            <rect x="18" y="62" width="18" height="48" rx="4" fill="rgba(34,211,238,0.45)" />
                            <rect x="48" y="50" width="18" height="60" rx="4" fill="rgba(34,211,238,0.45)" />
                            <rect x="78" y="70" width="18" height="40" rx="4" fill="rgba(34,211,238,0.45)" />
                            <rect x="108" y="42" width="18" height="68" rx="4" fill="rgba(34,211,238,0.45)" />
                            <rect x="138" y="26" width="18" height="84" rx="4" fill="#a78bfa" />
                            <rect x="168" y="56" width="18" height="54" rx="4" fill="rgba(34,211,238,0.45)" />
                            <rect x="198" y="76" width="18" height="34" rx="4" fill="rgba(34,211,238,0.45)" />
                          </g>
                          <text x="147" y="17" textAnchor="middle" fill="#ddd1fe" fontSize="10.5" fontWeight="700" fontFamily="Space Grotesk, sans-serif">+842</text>
                          <g fill="#8b99b5" fontSize="9.5" textAnchor="middle">
                            <text x="27" y="125">월</text><text x="57" y="125">화</text><text x="87" y="125">수</text>
                            <text x="117" y="125">목</text><text x="147" y="125">금</text><text x="177" y="125">토</text><text x="207" y="125">일</text>
                          </g>
                        </svg>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* 플로팅 카드 */}
              <div className="float-card float-card--alert" aria-hidden="true">
                <span className="float-card__icon float-card__icon--cyan">
                  <svg width="17" height="17" viewBox="0 0 16 16" fill="none"><path d="M8 1.8 14.5 13H1.5L8 1.8Z" stroke="#22d3ee" strokeWidth="1.5" strokeLinejoin="round" /><path d="M8 6.4v3" stroke="#22d3ee" strokeWidth="1.6" strokeLinecap="round" /><circle cx="8" cy="11.4" r="0.9" fill="#22d3ee" /></svg>
                </span>
                <div><b>이상 징후 감지</b><small>결제 전환율이 평소보다 18% 상승했어요</small></div>
              </div>
              <div className="float-card float-card--report" aria-hidden="true">
                <span className="float-card__icon float-card__icon--purple">
                  <svg width="17" height="17" viewBox="0 0 16 16" fill="none"><rect x="2.5" y="1.8" width="11" height="12.4" rx="2" stroke="#a78bfa" strokeWidth="1.5" /><path d="M5.4 5.4h5.2M5.4 8h5.2M5.4 10.6h3" stroke="#a78bfa" strokeWidth="1.4" strokeLinecap="round" /></svg>
                </span>
                <div><b>주간 리포트 자동 발송</b><small>월요일 9시, 슬랙 #growth 채널로</small></div>
              </div>
            </div>
          </div>
        </section>

        {/* ======================= 고객사 로고 ======================= */}
        <section className="logos" aria-label="주요 고객사">
          <div className="container">
            <p className="logos__label reveal"><b>1,200개 이상의 데이터 팀</b>이 델타로 의사결정하고 있습니다</p>
            <div className="logos__track reveal" style={{ '--d': '.1s' }}>
              {LOGOS.map(([name, icon]) => (
                <span className="logos__item" key={name}>{icon}{name}</span>
              ))}
            </div>
          </div>
        </section>

        {/* ======================= 지표 밴드 ======================= */}
        <section className="stats" aria-label="델타 성과 지표">
          <div className="container stats__grid">
            {STATS.map((s, i) => (
              <div className="stat reveal" key={s.label} style={{ '--d': `${i * 0.08}s` }}>
                <div className="stat__num">
                  <span className="count" data-count={s.count} data-suffix={s.suffix} data-decimals={s.decimals || 0}>0</span>
                </div>
                <div className="stat__label">{s.label}</div>
              </div>
            ))}
          </div>
        </section>

        {/* ======================= 핵심 기능 ======================= */}
        <section className="section" id="t01-features" aria-labelledby="t01-features-title">
          <div className="container">
            <div className="section__head section__head--center reveal">
              <span className="eyebrow">핵심 기능</span>
              <h2 id="t01-features-title">데이터 팀의 하루를<br />통째로 바꾸는 네 가지</h2>
              <p>수집부터 시각화, 공유, 이상 감지까지 — 분석 파이프라인 전체를 하나의 워크스페이스에서 끝냅니다.</p>
            </div>

            <div className="features__grid">
              <article className="card card--6 reveal" onPointerMove={onCardMove}>
                <div className="card__icon" aria-hidden="true">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M8 8 4 12l4 4m8-8 4 4-4 4M13.5 5l-3 14" stroke="#22d3ee" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
                </div>
                <h3>노코드 데이터 연결</h3>
                <p>구글 시트, 애널리틱스, 광고 계정, PostgreSQL, BigQuery, Snowflake까지. 클릭 몇 번이면 스키마를 자동으로 읽고 동기화 스케줄까지 잡아드립니다. ETL 코드는 한 줄도 필요 없습니다.</p>
                <div className="card__visual">
                  <div className="pipe">
                    <span className="pipe__node">GA4</span>
                    <ArrowR />
                    <span className="pipe__node">BigQuery</span>
                    <ArrowR />
                    <span className="pipe__node pipe__node--hot">델타 모델링</span>
                    <ArrowR />
                    <span className="pipe__node">대시보드</span>
                  </div>
                </div>
                <div className="card__tags"><span>40+ 커넥터</span><span>자동 스키마 인식</span><span>증분 동기화</span></div>
              </article>

              <article className="card card--6 reveal" style={{ '--d': '.08s' }} onPointerMove={onCardMove}>
                <div className="card__icon" aria-hidden="true">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M12 3c-1 3.5-3.5 6-7 7 3.5 1 6 3.5 7 7 1-3.5 3.5-6 7-7-3.5-1-6-3.5-7-7Z" stroke="#a78bfa" strokeWidth="1.8" strokeLinejoin="round" /><circle cx="19" cy="5" r="1.6" fill="#a78bfa" /></svg>
                </div>
                <h3>한국어 AI 질의</h3>
                <p>&ldquo;지난 분기 채널별 CAC 알려줘&rdquo;라고 물으면 델타가 쿼리를 만들고, 가장 알맞은 차트로 답합니다. SQL을 몰라도 마케터와 기획자가 직접 데이터에 질문할 수 있습니다.</p>
                <div className="card__visual">
                  <div className="query-demo">
                    <div className="query-demo__q">지난 분기 채널별 고객 획득 비용 비교해줘</div>
                    <div className="query-demo__a">유료 검색 CAC가 <b>₩38,200</b>으로 가장 높고, 추천 유입이 <b>₩9,700</b>으로 가장 효율적이에요. 막대 차트로 정리했어요. 📊</div>
                  </div>
                </div>
                <div className="card__tags"><span>자연어 → SQL</span><span>차트 자동 추천</span><span>질문 히스토리</span></div>
              </article>

              <article className="card card--4 reveal" onPointerMove={onCardMove}>
                <div className="card__icon" aria-hidden="true">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="8.5" stroke="#22d3ee" strokeWidth="1.8" /><path d="M12 7.5V12l3 2" stroke="#22d3ee" strokeWidth="1.8" strokeLinecap="round" /></svg>
                </div>
                <h3>초 단위 실시간 대시보드</h3>
                <p>스트리밍 파이프라인 위에서 지표가 초 단위로 갱신됩니다. 캠페인 론칭 직후의 반응도, 장애 상황의 매출 영향도 놓치지 않습니다.</p>
                <div className="card__tags"><span>스트리밍 수집</span><span>1초 갱신</span></div>
              </article>

              <article className="card card--4 reveal" style={{ '--d': '.08s' }} onPointerMove={onCardMove}>
                <div className="card__icon" aria-hidden="true">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M12 3.5 4.5 7v5c0 4.4 3.2 7.6 7.5 8.5 4.3-.9 7.5-4.1 7.5-8.5V7L12 3.5Z" stroke="#a78bfa" strokeWidth="1.8" strokeLinejoin="round" /><path d="m9 11.8 2.2 2.2L15.4 9.8" stroke="#a78bfa" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
                </div>
                <h3>이상 감지 &amp; 알림</h3>
                <p>지표의 평소 패턴을 학습해 이상 변동을 자동 감지하고, 슬랙·이메일·웹훅으로 즉시 알립니다. 문제를 고객보다 먼저 알게 됩니다.</p>
                <div className="card__tags"><span>패턴 학습</span><span>슬랙 연동</span></div>
              </article>

              <article className="card card--4 reveal" style={{ '--d': '.16s' }} onPointerMove={onCardMove}>
                <div className="card__icon" aria-hidden="true">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none"><circle cx="9" cy="8.5" r="3.2" stroke="#22d3ee" strokeWidth="1.8" /><path d="M3.5 19c.8-3 2.9-4.5 5.5-4.5s4.7 1.5 5.5 4.5" stroke="#22d3ee" strokeWidth="1.8" strokeLinecap="round" /><circle cx="17" cy="9.5" r="2.4" stroke="#a78bfa" strokeWidth="1.6" /><path d="M16 14.7c2.5 0 4 1.3 4.6 3.8" stroke="#a78bfa" strokeWidth="1.6" strokeLinecap="round" /></svg>
                </div>
                <h3>팀 단위 공유와 권한</h3>
                <p>대시보드를 링크 하나로 공유하고, 부서·역할별로 열람 범위를 세밀하게 제어합니다. SSO와 감사 로그로 보안팀도 안심합니다.</p>
                <div className="card__tags"><span>SSO / SAML</span><span>감사 로그</span></div>
              </article>
            </div>
          </div>
        </section>

        {/* ======================= 워크플로 ======================= */}
        <section className="section" id="t01-workflow" aria-labelledby="t01-workflow-title" style={{ paddingTop: 0 }}>
          <div className="container">
            <div className="section__head section__head--center reveal">
              <span className="eyebrow eyebrow--purple">시작 방법</span>
              <h2 id="t01-workflow-title">오늘 오후, 첫 대시보드가 완성됩니다</h2>
              <p>온보딩 전담 매니저가 없어도 괜찮습니다. 세 단계면 팀 전체가 같은 숫자를 보게 됩니다.</p>
            </div>
            <div className="steps">
              {STEPS.map((s, i) => (
                <article className="step reveal" key={s.no} style={{ '--d': `${i * 0.1}s` }}>
                  <div className="step__no">{s.no}</div>
                  <h3>{s.title}</h3>
                  <p>{s.body}</p>
                  <span className="step__time">{s.time}</span>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ======================= 고객 후기 ======================= */}
        <section className="section" id="t01-testimonials" aria-labelledby="t01-testimonials-title" style={{ paddingTop: 0 }}>
          <div className="container">
            <div className="section__head section__head--center reveal">
              <span className="eyebrow">고객 사례</span>
              <h2 id="t01-testimonials-title">데이터 팀이 먼저 추천하는 이유</h2>
              <p>스타트업부터 상장사까지, 델타를 도입한 팀들의 이야기입니다.</p>
            </div>
            <div className="quotes">
              {QUOTES.map((q, i) => (
                <article className="quote reveal" key={q.name} style={{ '--d': `${i * 0.1}s` }}>
                  <div className="quote__stars" aria-label="별점 5점 만점에 5점">
                    <Star /><Star /><Star /><Star /><Star />
                  </div>
                  <p className="quote__body">{q.body}</p>
                  <div className="quote__who">
                    <span className={`quote__avatar ${q.avatarClass}`} aria-hidden="true">{q.avatar}</span>
                    <span><b>{q.name}</b><small>{q.role}</small></span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ======================= 가격 ======================= */}
        <section className="section" id="t01-pricing" aria-labelledby="t01-pricing-title" style={{ paddingTop: 0 }}>
          <div className="container">
            <div className="section__head section__head--center reveal">
              <span className="eyebrow eyebrow--purple">요금제</span>
              <h2 id="t01-pricing-title">팀 크기에 맞게, 투명하게</h2>
              <p>모든 플랜에서 14일 동안 전체 기능을 무료로 써볼 수 있습니다. 숨은 비용도, 데이터 볼모도 없습니다.</p>
              <div className="billing-toggle" role="group" aria-label="결제 주기 선택">
                <button type="button" className={yearly ? '' : 'is-on'} aria-pressed={!yearly} onClick={() => setYearly(false)}>월간 결제</button>
                <button type="button" className={yearly ? 'is-on' : ''} aria-pressed={yearly} onClick={() => setYearly(true)}>연간 결제<span className="save">-17%</span></button>
              </div>
            </div>

            <div className="plans">
              {PLANS.map((p, i) => (
                <article className={`plan${p.hot ? ' plan--hot' : ''} reveal`} key={p.name} style={{ '--d': `${i * 0.1}s` }}>
                  {p.hot && <span className="plan__flag">가장 많이 선택</span>}
                  <h3 className="plan__name">{p.name}</h3>
                  <p className="plan__desc">{p.desc}</p>
                  <div className="plan__price">
                    <span className="num">{p.m === null ? '맞춤' : (yearly ? p.y : p.m)}</span>
                    <span className="unit">{p.unit}</span>
                  </div>
                  <p className="plan__note">{p.m !== null && yearly ? '연간 결제 시, 월 환산 금액' : ' '}</p>
                  <ul>
                    {p.feats.map((f) => (
                      <li key={f.t} className={f.mute ? 'mute' : ''}>
                        {f.mute ? <Dash /> : <Check color={p.iconColor} />}
                        {f.t}
                      </li>
                    ))}
                  </ul>
                  <a className={`btn btn--${p.btn} btn--block`} href="#t01-cta" onClick={(e) => goTo(e, 't01-cta')}>{p.cta}</a>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ======================= FAQ ======================= */}
        <section className="section" id="t01-faq" aria-labelledby="t01-faq-title" style={{ paddingTop: 0 }}>
          <div className="container">
            <div className="section__head section__head--center reveal">
              <span className="eyebrow">자주 묻는 질문</span>
              <h2 id="t01-faq-title">궁금한 점을 미리 정리했습니다</h2>
            </div>
            <div className="faq">
              {FAQS.map((f, i) => (
                <div className={`faq__item reveal${openFaq === i ? ' is-open' : ''}`} key={f.q} style={{ '--d': `${i * 0.05}s` }}>
                  <button
                    className="faq__q"
                    aria-expanded={openFaq === i}
                    onClick={() => setOpenFaq(openFaq === i ? -1 : i)}
                  >
                    {f.q}
                    <Chev />
                  </button>
                  <div className="faq__a-wrap">
                    <div className="faq__a"><p>{f.a}</p></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ======================= CTA ======================= */}
        <section className="section" id="t01-cta" aria-labelledby="t01-cta-title" style={{ paddingTop: 0 }}>
          <div className="container">
            <div className="cta reveal">
              <h2 id="t01-cta-title">다음 분기 계획, 감이 아니라<br />숫자로 세워보세요</h2>
              <p>업무용 이메일만 남기면 14일 무료 체험 링크와 함께, 데이터 팀을 위한 주간 인사이트 레터를 보내드립니다.</p>
              {ctaDone ? (
                <p className="cta__done" role="status">신청 완료! 받은편지함에서 체험 시작 링크를 확인해주세요. 🎉</p>
              ) : (
                <>
                  <form className="cta__form" onSubmit={onSubmit} noValidate>
                    <label htmlFor="t01-email" className="sr-only">업무용 이메일</label>
                    <input
                      type="email"
                      id="t01-email"
                      name="email"
                      className={emailErr ? 'is-error' : ''}
                      placeholder={emailErr ? '올바른 이메일 주소를 입력해주세요' : 'name@company.co.kr'}
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      autoComplete="email"
                      required
                    />
                    <button className="btn btn--primary" type="submit">무료로 시작하기</button>
                  </form>
                  <p className="cta__hint">스팸은 보내지 않아요. 원클릭으로 구독 해지할 수 있습니다.</p>
                </>
              )}
            </div>
          </div>
        </section>
      </main>

      {/* ======================= 푸터 ======================= */}
      <footer>
        <div className="container">
          <div className="footer__grid">
            <div className="footer__about">
              <a className="brand" href="#t01-top" onClick={(e) => goTo(e, 't01-top')} aria-label="델타 애널리틱스 홈">
                <BrandMark />
                <strong>델타<span style={{ fontWeight: 500, opacity: 0.75 }}> Analytics</span></strong>
              </a>
              <p>흩어진 데이터가 하나의 답이 될 때까지. 한국 팀을 가장 잘 이해하는 실시간 데이터 분석 플랫폼.</p>
            </div>
            <nav className="footer__col" aria-label="제품">
              <h4>제품</h4>
              <a href="#t01-features" onClick={(e) => goTo(e, 't01-features')}>핵심 기능</a>
              <a href="#t01-workflow" onClick={(e) => goTo(e, 't01-workflow')}>시작 방법</a>
              <a href="#t01-pricing" onClick={(e) => goTo(e, 't01-pricing')}>요금제</a>
              <a href="#t01-faq" onClick={(e) => goTo(e, 't01-faq')}>FAQ</a>
            </nav>
            <nav className="footer__col" aria-label="회사">
              <h4>회사</h4>
              <a href="#t01-top" onClick={(e) => goTo(e, 't01-top')}>팀 소개</a>
              <a href="#t01-testimonials" onClick={(e) => goTo(e, 't01-testimonials')}>고객 사례</a>
              <a href="#t01-cta" onClick={(e) => goTo(e, 't01-cta')}>채용</a>
              <a href="#t01-cta" onClick={(e) => goTo(e, 't01-cta')}>블로그</a>
            </nav>
            <nav className="footer__col" aria-label="지원">
              <h4>지원</h4>
              <a href="#t01-faq" onClick={(e) => goTo(e, 't01-faq')}>도움말 센터</a>
              <a href="#t01-cta" onClick={(e) => goTo(e, 't01-cta')}>도입 문의</a>
              <a href="#t01-cta" onClick={(e) => goTo(e, 't01-cta')}>파트너 프로그램</a>
              <a href="#t01-cta" onClick={(e) => goTo(e, 't01-cta')}>개발자 API</a>
            </nav>
          </div>
          <div className="footer__base">
            <span>© 2026 델타 애널리틱스(주). All rights reserved.</span>
            <div className="links">
              <a href="#t01-top" onClick={(e) => goTo(e, 't01-top')}>이용약관</a>
              <a href="#t01-top" onClick={(e) => goTo(e, 't01-top')}>개인정보처리방침</a>
              <a href="#t01-top" onClick={(e) => goTo(e, 't01-top')}>보안</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
