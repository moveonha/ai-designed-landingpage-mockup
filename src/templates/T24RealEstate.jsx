// 템플릿 24: 센트라움 더 클래스 — 프리미엄 부동산/아파트 분양 랜딩페이지 | 딥 포레스트 그린 #0f2e22 + 골드 #c9a24b
import { useEffect, useRef, useState } from 'react'

export const meta = {
  id: '24',
  name: '프리미엄 아파트 분양',
  brand: '센트라움 더 클래스',
  category: '전문 서비스',
  color: 'linear-gradient(135deg,#0f2e22 0%,#14382b 55%,#c9a24b 130%)',
  concept: '딥 포레스트 그린과 골드로 완성한 하이엔드 숲세권 분양 랜딩페이지',
}

const UNIT_TABS = [
  { key: '84a', label: '84A' },
  { key: '84b', label: '84B' },
  { key: '102', label: '102' },
  { key: '115', label: '115' },
]

const FAQS = [
  {
    q: '관심고객 등록만 해도 청약에서 유리한가요?',
    a: '관심고객 등록은 청약 가점이나 당첨 확률과는 무관합니다. 다만 모델하우스 사전 관람 초청, 모집공고·청약 일정 안내 등 분양 정보를 가장 빠르게 받아보실 수 있어 준비에 큰 도움이 됩니다.',
  },
  {
    q: '중도금 대출은 어떻게 진행되나요?',
    a: '계약금 10%(정액제), 중도금 60%, 잔금 30% 구조로 계획하고 있으며, 중도금 60%에 대해 시행사가 금융기관 대출을 알선할 예정입니다. 금리 및 조건은 모집공고 시점의 금융 환경에 따라 확정되며, 계약 시 상세히 안내드립니다.',
  },
  {
    q: '발코니 확장과 시스템 에어컨은 기본인가요?',
    a: '발코니 확장은 유상 옵션이며, 홈페이지와 유니트에 표기된 평면은 확장 기준입니다. 시스템 에어컨·빌트인 가전 등 세부 옵션 구성과 금액은 입주자 모집공고문에서 확인하실 수 있습니다.',
  },
  {
    q: '전매 제한이나 실거주 의무가 있나요?',
    a: '전매 제한 기간과 실거주 의무 여부는 모집공고 시점의 관련 법령 및 지역 규제에 따라 결정됩니다. 확정 내용은 입주자 모집공고문에 명시되며, 관심고객 등록 시 변경 사항을 문자로 안내해 드립니다.',
  },
  {
    q: '모델하우스는 언제, 어디서 볼 수 있나요?',
    a: '2026년 10월 그랜드 오픈 예정이며, 위치는 확정 즉시 관심고객께 우선 안내됩니다. 혼잡 방지를 위해 사전 예약 방문제로 운영할 예정이니, 등록 후 초청 문자를 확인해 주세요.',
  },
]

export default function T24RealEstate() {
  const rootRef = useRef(null)
  const [navOpen, setNavOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [activeTab, setActiveTab] = useState('84a')
  const [openFaq, setOpenFaq] = useState(null)
  const tabRefs = useRef([])
  const faqRefs = useRef([])

  // 폼 상태
  const [regName, setRegName] = useState('')
  const [regPhone, setRegPhone] = useState('')
  const [regType, setRegType] = useState('')
  const [regAgree, setRegAgree] = useState(false)
  const [formMsg, setFormMsg] = useState(null) // {type:'ok'|'err', text}

  const prefersReduced = () =>
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches

  /* 스크롤 등장 애니메이션 */
  useEffect(() => {
    const root = rootRef.current
    if (!root) return
    const reveals = root.querySelectorAll('.reveal')
    if (!('IntersectionObserver' in window) || prefersReduced()) {
      reveals.forEach((el) => el.classList.add('is-visible'))
      return
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.14, rootMargin: '0px 0px -40px 0px' },
    )
    reveals.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  /* 수치 카운트업 */
  useEffect(() => {
    const root = rootRef.current
    if (!root) return
    const counters = root.querySelectorAll('.count')
    const rafIds = new Set()

    const animate = (el) => {
      const target = parseFloat(el.dataset.target)
      const useComma = el.dataset.comma === 'true'
      const duration = 1800
      const format = (v) => {
        const n = Math.round(v)
        return useComma ? n.toLocaleString('ko-KR') : String(n)
      }
      if (prefersReduced()) {
        el.textContent = format(target)
        return
      }
      let start = null
      const step = (ts) => {
        if (!start) start = ts
        const progress = Math.min((ts - start) / duration, 1)
        const eased = 1 - Math.pow(1 - progress, 3)
        el.textContent = format(target * eased)
        if (progress < 1) rafIds.add(requestAnimationFrame(step))
      }
      rafIds.add(requestAnimationFrame(step))
    }

    let observer
    if ('IntersectionObserver' in window) {
      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              animate(entry.target)
              observer.unobserve(entry.target)
            }
          })
        },
        { threshold: 0.5 },
      )
      counters.forEach((el) => observer.observe(el))
    } else {
      counters.forEach(animate)
    }
    return () => {
      if (observer) observer.disconnect()
      rafIds.forEach((id) => cancelAnimationFrame(id))
    }
  }, [])

  /* 헤더 스크롤 톤 강화 */
  useEffect(() => {
    let ticking = false
    const onScroll = () => {
      if (ticking) return
      ticking = true
      requestAnimationFrame(() => {
        setScrolled(window.pageYOffset > 40)
        ticking = false
      })
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  /* 모바일 메뉴 열림: 스크롤 잠금 + ESC 닫기 + 리사이즈 닫기 */
  useEffect(() => {
    if (!navOpen) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e) => {
      if (e.key === 'Escape') setNavOpen(false)
    }
    const onResize = () => {
      if (window.innerWidth > 900) setNavOpen(false)
    }
    document.addEventListener('keydown', onKey)
    window.addEventListener('resize', onResize)
    return () => {
      document.body.style.overflow = prevOverflow
      document.removeEventListener('keydown', onKey)
      window.removeEventListener('resize', onResize)
    }
  }, [navOpen])

  /* 부드러운 앵커 스크롤 (고정 헤더 오프셋 보정) */
  const scrollToId = (e, id) => {
    e.preventDefault()
    setNavOpen(false)
    const target = rootRef.current?.querySelector(id)
    if (!target) return
    const top = target.getBoundingClientRect().top + window.pageYOffset - 70
    window.scrollTo({ top, behavior: prefersReduced() ? 'auto' : 'smooth' })
  }

  /* 평형 탭 키보드 내비게이션 */
  const onTabKeyDown = (e, index) => {
    let next = null
    if (e.key === 'ArrowRight') next = (index + 1) % UNIT_TABS.length
    if (e.key === 'ArrowLeft') next = (index - 1 + UNIT_TABS.length) % UNIT_TABS.length
    if (e.key === 'Home') next = 0
    if (e.key === 'End') next = UNIT_TABS.length - 1
    if (next !== null) {
      e.preventDefault()
      setActiveTab(UNIT_TABS[next].key)
      tabRefs.current[next]?.focus()
    }
  }

  /* 연락처 자동 하이픈 */
  const onPhoneChange = (e) => {
    const digits = e.target.value.replace(/\D/g, '').slice(0, 11)
    let formatted = digits
    if (digits.length > 7) formatted = digits.slice(0, 3) + '-' + digits.slice(3, 7) + '-' + digits.slice(7)
    else if (digits.length > 3) formatted = digits.slice(0, 3) + '-' + digits.slice(3)
    setRegPhone(formatted)
  }

  /* 관심고객 등록 폼 제출 */
  const onSubmit = (e) => {
    e.preventDefault()
    const name = regName.trim()
    const phone = regPhone.replace(/\D/g, '')
    if (name.length < 2) {
      setFormMsg({ type: 'err', text: '성함을 정확히 입력해 주세요.' })
      return
    }
    if (!/^01[016789]\d{7,8}$/.test(phone)) {
      setFormMsg({ type: 'err', text: '연락처를 010-0000-0000 형식으로 입력해 주세요.' })
      return
    }
    if (!regAgree) {
      setFormMsg({ type: 'err', text: '개인정보 수집·이용 동의(필수)에 체크해 주세요.' })
      return
    }
    setFormMsg({
      type: 'ok',
      text: `${name} 고객님, 관심고객 등록이 완료되었습니다. 확인 문자를 보내드리겠습니다.`,
    })
    setRegName('')
    setRegPhone('')
    setRegType('')
    setRegAgree(false)
  }

  const toggleFaq = (i) => setOpenFaq(openFaq === i ? null : i)

  return (
    <div className="t24" ref={rootRef}>
      <style>{`
@import url('https://fonts.googleapis.com/css2?family=Noto+Serif+KR:wght@400;500;600;700&display=swap');

/* ==========================================================================
   0. 디자인 토큰 & 베이스 (모든 선택자 .t24 하위 스코프)
   ========================================================================== */
.t24{
  --green-950:#0a221a;
  --green-900:#0f2e22;
  --green-850:#123527;
  --green-800:#14382b;
  --green-700:#1b4636;
  --green-600:#245743;
  --green-line:rgba(201,162,75,.22);
  --gold:#c9a24b;
  --gold-light:#d4af6a;
  --gold-pale:#e8cf9a;
  --ivory:#f5f1e6;
  --ivory-dim:#d8d2c2;
  --ivory-mute:#b3ac99;
  --shadow-soft:0 18px 50px rgba(4,14,10,.45);
  --shadow-card:0 10px 30px rgba(4,14,10,.35);
  --font-sans:"Pretendard Variable",Pretendard,-apple-system,BlinkMacSystemFont,system-ui,"Apple SD Gothic Neo","Malgun Gothic","맑은 고딕",sans-serif;
  --font-serif:"Noto Serif KR","Nanum Myeongjo",Batang,serif;
  --ease-out:cubic-bezier(.22,1,.36,1);
  --radius:14px;

  font-family:var(--font-sans);
  background:var(--green-900);
  color:var(--ivory);
  line-height:1.7;
  letter-spacing:-.01em;
  overflow-x:hidden;
  word-break:keep-all;
}
.t24 *,.t24 *::before,.t24 *::after{margin:0;padding:0;box-sizing:border-box}
.t24 img,.t24 svg{max-width:100%;display:block}
.t24 a{color:inherit;text-decoration:none}
.t24 ul,.t24 ol{list-style:none}
.t24 button{font-family:inherit;cursor:pointer;background:none;border:none;color:inherit}
.t24 input,.t24 select{font-family:inherit;font-size:1rem}
.t24 ::selection{background:var(--gold);color:var(--green-950)}

.t24 .container{width:min(1160px,92%);margin-inline:auto}

/* 섹션 공통 */
.t24 section{padding:110px 0}
.t24 .section-eyebrow{
  display:inline-flex;align-items:center;gap:12px;
  font-size:.82rem;font-weight:600;letter-spacing:.34em;
  color:var(--gold);text-transform:uppercase;margin-bottom:18px;
}
.t24 .section-eyebrow::before{content:"";width:34px;height:1px;background:var(--gold)}
.t24 .section-title{
  font-family:var(--font-serif);
  font-size:clamp(1.7rem,3.6vw,2.6rem);
  font-weight:600;line-height:1.35;letter-spacing:-.02em;
  margin-bottom:16px;
}
.t24 .section-title em{font-style:normal;color:var(--gold-light)}
.t24 .section-desc{color:var(--ivory-dim);max-width:640px;font-size:clamp(.95rem,1.4vw,1.06rem)}
.t24 .section-head{margin-bottom:56px}
.t24 .section-head.center{text-align:center}
.t24 .section-head.center .section-eyebrow{justify-content:center}
.t24 .section-head.center .section-eyebrow::before{display:none}
.t24 .section-head.center .section-desc{margin-inline:auto}

/* 스크롤 등장 애니메이션 */
.t24 .reveal{opacity:0;transform:translateY(34px);transition:opacity .9s var(--ease-out),transform .9s var(--ease-out)}
.t24 .reveal.is-visible{opacity:1;transform:none}
.t24 .reveal-delay-1{transition-delay:.12s}
.t24 .reveal-delay-2{transition-delay:.24s}
.t24 .reveal-delay-3{transition-delay:.36s}

@media (prefers-reduced-motion:reduce){
  .t24 *,.t24 *::before,.t24 *::after{animation-duration:.001s!important;animation-iteration-count:1!important;transition-duration:.001s!important}
  .t24 .reveal{opacity:1;transform:none}
}

/* ==========================================================================
   1. 헤더 / 내비게이션
   ========================================================================== */
.t24 .site-header{
  position:fixed;inset:0 0 auto 0;z-index:100;
  background:linear-gradient(180deg,rgba(10,34,26,.92),rgba(10,34,26,.78));
  backdrop-filter:blur(14px);
  -webkit-backdrop-filter:blur(14px);
  border-bottom:1px solid var(--green-line);
  transition:background .3s ease;
}
.t24 .site-header.is-scrolled{background:rgba(10,34,26,.97)}
.t24 .header-inner{
  display:flex;align-items:center;justify-content:space-between;
  height:74px;
}
.t24 .brand{display:flex;flex-direction:column;line-height:1.2}
.t24 .brand-name{
  font-family:var(--font-serif);font-size:1.22rem;font-weight:700;
  color:var(--ivory);letter-spacing:.02em;
}
.t24 .brand-name em{font-style:normal;color:var(--gold)}
.t24 .brand-sub{font-size:.62rem;letter-spacing:.42em;color:var(--gold-light);text-transform:uppercase}
.t24 .gnb{display:flex;align-items:center;gap:6px}
.t24 .gnb a{
  padding:10px 16px;font-size:.93rem;font-weight:500;color:var(--ivory-dim);
  border-radius:999px;transition:color .25s,background .25s;
}
.t24 .gnb a:hover,.t24 .gnb a:focus-visible{color:var(--gold-pale);background:rgba(201,162,75,.1)}
.t24 .header-cta{
  margin-left:14px;padding:11px 22px;border-radius:999px;
  background:linear-gradient(135deg,var(--gold),var(--gold-light));
  color:var(--green-950);font-weight:700;font-size:.9rem;
  box-shadow:0 6px 18px rgba(201,162,75,.35);
  transition:transform .25s var(--ease-out),box-shadow .25s;
  display:inline-block;
}
.t24 .gnb a.header-cta{color:var(--green-950)}
.t24 .gnb a.header-cta:hover{transform:translateY(-2px);box-shadow:0 10px 24px rgba(201,162,75,.45);background:linear-gradient(135deg,var(--gold),var(--gold-light))}

/* 햄버거 */
.t24 .nav-toggle{
  display:none;width:46px;height:46px;position:relative;z-index:120;
  border-radius:10px;border:1px solid var(--green-line);
}
.t24 .nav-toggle span{
  position:absolute;left:12px;right:12px;height:2px;background:var(--gold-pale);
  border-radius:2px;transition:transform .3s var(--ease-out),opacity .25s,top .3s;
}
.t24 .nav-toggle span:nth-child(1){top:15px}
.t24 .nav-toggle span:nth-child(2){top:22px}
.t24 .nav-toggle span:nth-child(3){top:29px}
.t24 .nav-toggle[aria-expanded="true"] span:nth-child(1){top:22px;transform:rotate(45deg)}
.t24 .nav-toggle[aria-expanded="true"] span:nth-child(2){opacity:0}
.t24 .nav-toggle[aria-expanded="true"] span:nth-child(3){top:22px;transform:rotate(-45deg)}

@media (max-width:900px){
  .t24 .nav-toggle{display:block}
  .t24 .gnb{
    position:fixed;inset:0;z-index:110;
    flex-direction:column;justify-content:center;gap:10px;
    background:linear-gradient(160deg,var(--green-950) 0%,var(--green-800) 100%);
    opacity:0;visibility:hidden;transform:translateY(-12px);
    transition:opacity .35s var(--ease-out),transform .35s var(--ease-out),visibility .35s;
  }
  .t24 .gnb.is-open{opacity:1;visibility:visible;transform:none}
  .t24 .gnb a{font-size:1.25rem;font-weight:600;color:var(--ivory)}
  .t24 .gnb a.header-cta{margin:18px 0 0;font-size:1rem;padding:14px 34px;color:var(--green-950)}
}

/* ==========================================================================
   2. 히어로
   ========================================================================== */
.t24 .hero{
  position:relative;min-height:100svh;
  display:flex;align-items:center;
  padding:150px 0 0;
  background:
    radial-gradient(1100px 520px at 78% 4%,rgba(201,162,75,.16),transparent 62%),
    radial-gradient(900px 600px at 8% 92%,rgba(36,87,67,.55),transparent 60%),
    linear-gradient(178deg,var(--green-950) 0%,var(--green-900) 46%,var(--green-850) 100%);
  overflow:hidden;
}
.t24 .hero-inner{position:relative;z-index:2;width:100%}
.t24 .hero-badge{
  display:inline-flex;align-items:center;gap:10px;
  padding:9px 18px;border:1px solid var(--green-line);border-radius:999px;
  font-size:.82rem;font-weight:600;color:var(--gold-pale);
  background:rgba(201,162,75,.08);margin-bottom:26px;
}
.t24 .hero-badge .dot{width:7px;height:7px;border-radius:50%;background:var(--gold);box-shadow:0 0 10px var(--gold)}
.t24 .hero-title{
  font-family:var(--font-serif);
  font-size:clamp(2.2rem,5.6vw,4.1rem);
  font-weight:700;line-height:1.28;letter-spacing:-.02em;
  margin-bottom:24px;
}
.t24 .hero-title .gold-line{color:var(--gold-light)}
.t24 .hero-lead{
  font-size:clamp(1rem,1.6vw,1.15rem);color:var(--ivory-dim);
  max-width:560px;margin-bottom:40px;
}
.t24 .hero-actions{display:flex;flex-wrap:wrap;gap:14px;margin-bottom:64px}
.t24 .btn{
  display:inline-flex;align-items:center;gap:10px;
  padding:16px 32px;border-radius:999px;font-weight:700;font-size:.98rem;
  transition:transform .25s var(--ease-out),box-shadow .25s,background .25s,border-color .25s;
}
.t24 .btn-gold{
  background:linear-gradient(135deg,var(--gold) 0%,var(--gold-light) 100%);
  color:var(--green-950);box-shadow:0 10px 26px rgba(201,162,75,.35);
}
.t24 .btn-gold:hover{transform:translateY(-3px);box-shadow:0 16px 34px rgba(201,162,75,.45)}
.t24 .btn-ghost{
  border:1px solid rgba(212,175,106,.5);color:var(--gold-pale);
  background:rgba(201,162,75,.05);
}
.t24 .btn-ghost:hover{background:rgba(201,162,75,.14);border-color:var(--gold-light);transform:translateY(-3px)}
.t24 .btn .arrow{transition:transform .25s var(--ease-out)}
.t24 .btn:hover .arrow{transform:translateX(4px)}

/* 히어로 정보 스트립 */
.t24 .hero-strip{
  display:grid;grid-template-columns:repeat(4,1fr);
  border-top:1px solid var(--green-line);
}
.t24 .hero-strip-item{padding:22px 20px 26px;border-right:1px solid var(--green-line)}
.t24 .hero-strip-item:last-child{border-right:0}
.t24 .hero-strip-item dt{font-size:.78rem;letter-spacing:.18em;color:var(--gold);font-weight:600;margin-bottom:6px}
.t24 .hero-strip-item dd{font-family:var(--font-serif);font-size:1.14rem;font-weight:600;color:var(--ivory)}
@media (max-width:760px){
  .t24 .hero-strip{grid-template-columns:repeat(2,1fr)}
  .t24 .hero-strip-item:nth-child(2){border-right:0}
  .t24 .hero-strip-item:nth-child(1),.t24 .hero-strip-item:nth-child(2){border-bottom:1px solid var(--green-line)}
}

/* 히어로 배경 SVG(단지 조감 실루엣) */
.t24 .hero-art{
  position:absolute;inset:auto 0 0 0;z-index:1;
  pointer-events:none;line-height:0;
  opacity:.9;
}
.t24 .hero-art svg{width:100%;height:auto;min-height:220px}
.t24 .scroll-hint{
  position:absolute;left:50%;bottom:26px;transform:translateX(-50%);z-index:3;
  display:flex;flex-direction:column;align-items:center;gap:8px;
  font-size:.7rem;letter-spacing:.32em;color:var(--gold-light);
}
.t24 .scroll-hint::after{
  content:"";width:1px;height:38px;
  background:linear-gradient(180deg,var(--gold),transparent);
  animation:t24hint 2.2s ease-in-out infinite;
}
@keyframes t24hint{0%,100%{opacity:.25;transform:scaleY(.6)}50%{opacity:1;transform:scaleY(1)}}

/* ==========================================================================
   3. 프리미엄 수치(카운트업)
   ========================================================================== */
.t24 .stats{background:var(--green-950);padding:84px 0;border-block:1px solid var(--green-line)}
.t24 .stats-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:20px}
.t24 .stat-card{
  text-align:center;padding:38px 16px;border-radius:var(--radius);
  background:linear-gradient(180deg,rgba(27,70,54,.4),rgba(20,56,43,.15));
  border:1px solid var(--green-line);
  transition:transform .3s var(--ease-out),border-color .3s;
}
.t24 .stat-card:hover{transform:translateY(-6px);border-color:rgba(212,175,106,.5)}
.t24 .stat-value{
  font-family:var(--font-serif);
  font-size:clamp(2rem,4vw,2.9rem);font-weight:700;color:var(--gold-light);
  line-height:1.15;
}
.t24 .stat-value .unit{font-size:.5em;font-weight:600;color:var(--gold);margin-left:2px}
.t24 .stat-label{margin-top:10px;font-size:.92rem;color:var(--ivory-dim)}
@media (max-width:760px){.t24 .stats-grid{grid-template-columns:repeat(2,1fr);gap:14px}}

/* ==========================================================================
   4. 단지 안내(조감 일러스트)
   ========================================================================== */
.t24 .complex{background:linear-gradient(180deg,var(--green-900),var(--green-850))}
.t24 .complex-art{
  border-radius:20px;overflow:hidden;
  border:1px solid var(--green-line);
  box-shadow:var(--shadow-soft);
  background:linear-gradient(180deg,#0c281e,#123527);
  line-height:0;
}
.t24 .complex-grid{
  display:grid;grid-template-columns:repeat(3,1fr);gap:22px;margin-top:56px;
}
.t24 .complex-card{
  padding:34px 30px;border-radius:var(--radius);
  background:rgba(15,46,34,.7);
  border:1px solid var(--green-line);
  transition:transform .3s var(--ease-out),border-color .3s,background .3s;
}
.t24 .complex-card:hover{transform:translateY(-6px);border-color:rgba(212,175,106,.55);background:rgba(27,70,54,.55)}
.t24 .complex-card .num{
  font-family:var(--font-serif);font-size:.95rem;font-weight:600;
  color:var(--gold);letter-spacing:.2em;margin-bottom:16px;display:block;
}
.t24 .complex-card h3{
  font-family:var(--font-serif);font-size:1.22rem;font-weight:600;margin-bottom:12px;
}
.t24 .complex-card p{font-size:.93rem;color:var(--ivory-dim)}
@media (max-width:860px){.t24 .complex-grid{grid-template-columns:1fr}}

/* ==========================================================================
   5. 평형별 정보 탭
   ========================================================================== */
.t24 .units{background:var(--green-950)}
.t24 .unit-tabs{
  display:flex;flex-wrap:wrap;gap:10px;margin-bottom:44px;
}
.t24 .unit-tab{
  padding:13px 28px;border-radius:999px;font-weight:600;font-size:.96rem;
  border:1px solid var(--green-line);color:var(--ivory-dim);
  transition:all .28s var(--ease-out);
}
.t24 .unit-tab:hover{border-color:var(--gold);color:var(--gold-pale)}
.t24 .unit-tab.is-active{
  background:linear-gradient(135deg,var(--gold),var(--gold-light));
  color:var(--green-950);border-color:transparent;
  box-shadow:0 8px 22px rgba(201,162,75,.32);
}
.t24 .unit-panel{display:none}
.t24 .unit-panel.is-active{display:grid;animation:t24panelIn .55s var(--ease-out)}
@keyframes t24panelIn{from{opacity:0;transform:translateY(18px)}to{opacity:1;transform:none}}
.t24 .unit-panel{
  grid-template-columns:1.05fr .95fr;gap:44px;align-items:center;
}
.t24 .unit-plan{
  border-radius:18px;padding:28px;
  background:linear-gradient(160deg,rgba(27,70,54,.5),rgba(15,46,34,.7));
  border:1px solid var(--green-line);
  box-shadow:var(--shadow-card);
  line-height:0;
}
.t24 .unit-info h3{
  font-family:var(--font-serif);font-size:clamp(1.5rem,2.6vw,2rem);
  font-weight:700;margin-bottom:6px;
}
.t24 .unit-info .unit-sub{color:var(--gold-light);font-weight:600;font-size:.95rem;margin-bottom:26px}
.t24 .unit-spec{display:grid;grid-template-columns:repeat(2,1fr);gap:1px;background:var(--green-line);border:1px solid var(--green-line);border-radius:12px;overflow:hidden;margin-bottom:26px}
.t24 .unit-spec div{background:var(--green-900);padding:16px 18px}
.t24 .unit-spec dt{font-size:.78rem;color:var(--gold);letter-spacing:.1em;font-weight:600;margin-bottom:4px}
.t24 .unit-spec dd{font-size:1.02rem;font-weight:600;color:var(--ivory)}
.t24 .unit-features{display:flex;flex-direction:column;gap:12px}
.t24 .unit-features li{
  position:relative;padding-left:26px;color:var(--ivory-dim);font-size:.95rem;
}
.t24 .unit-features li::before{
  content:"";position:absolute;left:0;top:.62em;width:14px;height:1.5px;background:var(--gold);
}
@media (max-width:900px){.t24 .unit-panel{grid-template-columns:1fr;gap:30px}}

/* ==========================================================================
   6. 입지 가치
   ========================================================================== */
.t24 .location{background:linear-gradient(180deg,var(--green-850),var(--green-900))}
.t24 .location-layout{display:grid;grid-template-columns:1fr 1fr;gap:48px;align-items:center}
.t24 .location-map{
  border-radius:20px;overflow:hidden;border:1px solid var(--green-line);
  box-shadow:var(--shadow-soft);line-height:0;
  background:#0c281e;
}
.t24 .loc-cards{display:flex;flex-direction:column;gap:18px}
.t24 .loc-card{
  display:flex;gap:20px;align-items:flex-start;
  padding:26px 28px;border-radius:var(--radius);
  background:rgba(15,46,34,.75);border:1px solid var(--green-line);
  transition:transform .3s var(--ease-out),border-color .3s;
}
.t24 .loc-card:hover{transform:translateX(8px);border-color:rgba(212,175,106,.55)}
.t24 .loc-icon{
  flex:0 0 52px;width:52px;height:52px;border-radius:14px;
  display:grid;place-items:center;
  background:linear-gradient(140deg,rgba(201,162,75,.22),rgba(201,162,75,.06));
  border:1px solid var(--green-line);
}
.t24 .loc-icon svg{width:26px;height:26px}
.t24 .loc-card h3{font-family:var(--font-serif);font-size:1.1rem;font-weight:600;margin-bottom:6px;color:var(--gold-pale)}
.t24 .loc-card p{font-size:.92rem;color:var(--ivory-dim)}
@media (max-width:900px){.t24 .location-layout{grid-template-columns:1fr}}

/* ==========================================================================
   7. 커뮤니티
   ========================================================================== */
.t24 .community{background:var(--green-950)}
.t24 .community-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:22px}
.t24 .comm-card{
  position:relative;overflow:hidden;
  border-radius:18px;padding:40px 30px 34px;
  background:linear-gradient(165deg,var(--green-800),var(--green-900));
  border:1px solid var(--green-line);
  transition:transform .32s var(--ease-out),border-color .32s;
}
.t24 .comm-card::before{
  content:"";position:absolute;inset:auto -30% -55% auto;width:220px;height:220px;
  border-radius:50%;
  background:radial-gradient(circle,rgba(201,162,75,.16),transparent 70%);
  transition:transform .4s var(--ease-out);
}
.t24 .comm-card:hover{transform:translateY(-8px);border-color:rgba(212,175,106,.55)}
.t24 .comm-card:hover::before{transform:scale(1.5)}
.t24 .comm-icon{
  width:58px;height:58px;border-radius:16px;margin-bottom:22px;
  display:grid;place-items:center;
  background:rgba(201,162,75,.1);border:1px solid var(--green-line);
}
.t24 .comm-icon svg{width:28px;height:28px}
.t24 .comm-card h3{font-family:var(--font-serif);font-size:1.18rem;font-weight:600;margin-bottom:10px}
.t24 .comm-card p{font-size:.92rem;color:var(--ivory-dim)}
.t24 .comm-card .tag{
  display:inline-block;margin-top:18px;padding:5px 13px;border-radius:999px;
  font-size:.74rem;font-weight:600;letter-spacing:.06em;
  color:var(--gold-pale);border:1px solid var(--green-line);
}
@media (max-width:900px){.t24 .community-grid{grid-template-columns:1fr 1fr}}
@media (max-width:620px){.t24 .community-grid{grid-template-columns:1fr}}

/* ==========================================================================
   8. 분양 일정
   ========================================================================== */
.t24 .schedule{background:linear-gradient(180deg,var(--green-900),var(--green-850))}
.t24 .timeline{position:relative;margin-top:20px}
.t24 .timeline::before{
  content:"";position:absolute;left:23px;top:8px;bottom:8px;width:1px;
  background:linear-gradient(180deg,var(--gold),rgba(201,162,75,.1));
}
.t24 .timeline-item{
  position:relative;padding:0 0 44px 72px;
}
.t24 .timeline-item:last-child{padding-bottom:0}
.t24 .timeline-dot{
  position:absolute;left:12px;top:4px;width:23px;height:23px;border-radius:50%;
  background:var(--green-900);border:1.5px solid var(--gold);
  display:grid;place-items:center;
}
.t24 .timeline-dot::after{content:"";width:9px;height:9px;border-radius:50%;background:var(--gold)}
.t24 .timeline-date{
  font-family:var(--font-serif);font-size:.92rem;font-weight:600;
  color:var(--gold-light);letter-spacing:.06em;margin-bottom:4px;
}
.t24 .timeline-item h3{font-size:1.14rem;font-weight:700;margin-bottom:6px}
.t24 .timeline-item p{font-size:.93rem;color:var(--ivory-dim);max-width:560px}
.t24 .schedule-note{
  margin-top:44px;padding:20px 26px;border-radius:12px;
  background:rgba(201,162,75,.07);border:1px solid var(--green-line);
  font-size:.86rem;color:var(--ivory-mute);
}

/* ==========================================================================
   9. 관심고객 등록
   ========================================================================== */
.t24 .register{
  position:relative;overflow:hidden;
  background:
    radial-gradient(800px 400px at 85% 10%,rgba(201,162,75,.14),transparent 60%),
    var(--green-950);
}
.t24 .register-layout{display:grid;grid-template-columns:1fr 1fr;gap:56px;align-items:center}
.t24 .register-copy .benefit{display:flex;flex-direction:column;gap:16px;margin-top:34px}
.t24 .register-copy .benefit li{
  display:flex;gap:14px;align-items:flex-start;color:var(--ivory-dim);font-size:.96rem;
}
.t24 .register-copy .benefit .check{
  flex:0 0 24px;width:24px;height:24px;border-radius:50%;
  display:grid;place-items:center;margin-top:2px;
  background:rgba(201,162,75,.15);color:var(--gold-light);
  font-size:.72rem;font-weight:800;
}
.t24 .register-form{
  padding:42px 38px;border-radius:20px;
  background:linear-gradient(170deg,rgba(27,70,54,.55),rgba(15,46,34,.85));
  border:1px solid rgba(212,175,106,.35);
  box-shadow:var(--shadow-soft);
}
.t24 .register-form h3{
  font-family:var(--font-serif);font-size:1.4rem;font-weight:700;margin-bottom:8px;
}
.t24 .register-form .form-sub{font-size:.88rem;color:var(--ivory-mute);margin-bottom:28px}
.t24 .field{margin-bottom:18px}
.t24 .field label{
  display:block;font-size:.83rem;font-weight:600;color:var(--gold-pale);
  margin-bottom:8px;letter-spacing:.04em;
}
.t24 .field label .req{color:var(--gold);margin-left:3px}
.t24 .field input,.t24 .field select{
  width:100%;padding:14px 16px;border-radius:10px;
  border:1px solid var(--green-line);
  background:rgba(10,34,26,.7);color:var(--ivory);
  transition:border-color .25s,box-shadow .25s;
  appearance:none;-webkit-appearance:none;
}
.t24 .field select{
  background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8'%3E%3Cpath d='M1 1l5 5 5-5' fill='none' stroke='%23c9a24b' stroke-width='1.6'/%3E%3C/svg%3E");
  background-repeat:no-repeat;background-position:right 16px center;
}
.t24 .field input::placeholder{color:var(--ivory-mute)}
.t24 .field input:focus,.t24 .field select:focus{
  outline:none;border-color:var(--gold);
  box-shadow:0 0 0 3px rgba(201,162,75,.18);
}
.t24 .agree{
  display:flex;gap:10px;align-items:flex-start;
  font-size:.82rem;color:var(--ivory-mute);margin:22px 0 24px;cursor:pointer;
}
.t24 .agree input{
  width:18px;height:18px;margin-top:2px;accent-color:var(--gold);cursor:pointer;flex:0 0 18px;
  appearance:auto;-webkit-appearance:auto;
}
.t24 .agree a{color:var(--gold-light);text-decoration:underline;text-underline-offset:3px}
.t24 .submit-btn{
  width:100%;padding:17px;border-radius:12px;
  background:linear-gradient(135deg,var(--gold),var(--gold-light));
  color:var(--green-950);font-weight:800;font-size:1.02rem;
  transition:transform .25s var(--ease-out),box-shadow .25s,filter .25s;
  box-shadow:0 10px 26px rgba(201,162,75,.32);
}
.t24 .submit-btn:hover{transform:translateY(-2px);filter:brightness(1.05)}
.t24 .form-msg{
  margin-top:16px;padding:14px 16px;border-radius:10px;
  font-size:.88rem;font-weight:600;text-align:center;
}
.t24 .form-msg.ok{background:rgba(201,162,75,.14);color:var(--gold-pale);border:1px solid var(--green-line)}
.t24 .form-msg.err{background:rgba(160,60,50,.18);color:#f0c3ba;border:1px solid rgba(224,122,105,.35)}
@media (max-width:900px){.t24 .register-layout{grid-template-columns:1fr}}
@media (max-width:480px){.t24 .register-form{padding:32px 22px}}

/* ==========================================================================
   10. FAQ
   ========================================================================== */
.t24 .faq{background:linear-gradient(180deg,var(--green-850),var(--green-900))}
.t24 .faq-list{max-width:820px;margin-inline:auto}
.t24 .faq-item{
  border:1px solid var(--green-line);border-radius:14px;margin-bottom:14px;
  background:rgba(15,46,34,.6);overflow:hidden;
  transition:border-color .3s;
}
.t24 .faq-item.is-open{border-color:rgba(212,175,106,.55)}
.t24 .faq-q{
  width:100%;display:flex;align-items:center;justify-content:space-between;gap:16px;
  padding:22px 26px;text-align:left;font-size:1rem;font-weight:600;color:var(--ivory);
  transition:color .25s;
}
.t24 .faq-q:hover{color:var(--gold-pale)}
.t24 .faq-q .q-mark{
  font-family:var(--font-serif);color:var(--gold);font-weight:700;margin-right:12px;
}
.t24 .faq-q .chev{
  flex:0 0 auto;width:24px;height:24px;border-radius:50%;
  display:grid;place-items:center;
  border:1px solid var(--green-line);
  transition:transform .35s var(--ease-out),background .3s;
}
.t24 .faq-q .chev svg{width:10px;height:10px}
.t24 .faq-item.is-open .chev{transform:rotate(180deg);background:rgba(201,162,75,.14)}
.t24 .faq-a{
  max-height:0;overflow:hidden;
  transition:max-height .45s var(--ease-out);
}
.t24 .faq-a-inner{
  color:var(--ivory-dim);font-size:.94rem;
  border-top:1px dashed var(--green-line);
  padding-top:18px;margin:0 26px 24px;
}

/* ==========================================================================
   11. 푸터
   ========================================================================== */
.t24 .site-footer{
  background:var(--green-950);border-top:1px solid var(--green-line);
  padding:70px 0 46px;
}
.t24 .footer-top{
  display:grid;grid-template-columns:1.3fr 1fr 1fr;gap:40px;margin-bottom:48px;
}
.t24 .footer-brand .brand-name{font-size:1.35rem}
.t24 .footer-brand p{margin-top:14px;font-size:.86rem;color:var(--ivory-mute);max-width:340px}
.t24 .footer-col h4{
  font-size:.8rem;letter-spacing:.24em;color:var(--gold);font-weight:700;margin-bottom:18px;
}
.t24 .footer-col li{font-size:.88rem;color:var(--ivory-dim);margin-bottom:10px}
.t24 .footer-col li strong{color:var(--ivory);font-weight:600}
.t24 .footer-tel{
  font-family:var(--font-serif);font-size:1.7rem;font-weight:700;color:var(--gold-light);
  letter-spacing:.02em;line-height:1.3;
}
.t24 .footer-tel-sub{font-size:.8rem;color:var(--ivory-mute);margin-top:6px}
.t24 .footer-bottom{
  border-top:1px solid var(--green-line);padding-top:28px;
  display:flex;flex-wrap:wrap;gap:14px;justify-content:space-between;align-items:center;
  font-size:.78rem;color:var(--ivory-mute);
}
.t24 .footer-legal{max-width:660px;line-height:1.8}
@media (max-width:860px){.t24 .footer-top{grid-template-columns:1fr;gap:32px}}

/* 플로팅 CTA(모바일) */
.t24 .floating-cta{
  position:fixed;right:18px;bottom:18px;z-index:90;
  padding:15px 24px;border-radius:999px;
  background:linear-gradient(135deg,var(--gold),var(--gold-light));
  color:var(--green-950);font-weight:800;font-size:.9rem;
  box-shadow:0 12px 30px rgba(4,14,10,.5);
  display:none;align-items:center;gap:8px;
  transition:transform .25s var(--ease-out);
}
.t24 .floating-cta:hover{transform:translateY(-3px)}
@media (max-width:900px){.t24 .floating-cta{display:inline-flex}}
      `}</style>

      {/* ======================= 헤더 ======================= */}
      <header className={`site-header${scrolled ? ' is-scrolled' : ''}`}>
        <div className="container header-inner">
          <a href="#t24-hero" className="brand" aria-label="센트라움 더 클래스 홈으로" onClick={(e) => scrollToId(e, '#t24-hero')}>
            <span className="brand-name">센트라움 <em>더 클래스</em></span>
            <span className="brand-sub">Centraum the Class</span>
          </a>
          <button
            className="nav-toggle"
            aria-expanded={navOpen}
            aria-controls="t24-gnb"
            aria-label={navOpen ? '메뉴 닫기' : '메뉴 열기'}
            onClick={() => setNavOpen(!navOpen)}
          >
            <span></span><span></span><span></span>
          </button>
          <nav className={`gnb${navOpen ? ' is-open' : ''}`} id="t24-gnb" aria-label="주요 메뉴">
            <a href="#t24-complex" onClick={(e) => scrollToId(e, '#t24-complex')}>단지안내</a>
            <a href="#t24-units" onClick={(e) => scrollToId(e, '#t24-units')}>평형안내</a>
            <a href="#t24-location" onClick={(e) => scrollToId(e, '#t24-location')}>입지환경</a>
            <a href="#t24-community" onClick={(e) => scrollToId(e, '#t24-community')}>커뮤니티</a>
            <a href="#t24-schedule" onClick={(e) => scrollToId(e, '#t24-schedule')}>분양일정</a>
            <a href="#t24-faq" onClick={(e) => scrollToId(e, '#t24-faq')}>자주 묻는 질문</a>
            <a href="#t24-register" className="header-cta" onClick={(e) => scrollToId(e, '#t24-register')}>관심고객 등록</a>
          </nav>
        </div>
      </header>

      <main>
        {/* ======================= 히어로 ======================= */}
        <section className="hero" id="t24-hero">
          <div className="container hero-inner">
            <span className="hero-badge reveal"><span className="dot" aria-hidden="true"></span>2026년 하반기 분양 예정 · 관심고객 사전 등록 접수 중</span>
            <h1 className="hero-title reveal reveal-delay-1">
              숲이 품은 하이엔드,<br />
              <span className="gold-line">센트라움 더 클래스</span>
            </h1>
            <p className="hero-lead reveal reveal-delay-2">
              도심 한복판에서 만나는 12만 평 규모의 숲세권 프리미엄.
              총 1,286세대 브랜드 대단지가 전하는 품격의 주거,
              당신의 삶에 클래스를 더하다.
            </p>
            <div className="hero-actions reveal reveal-delay-3">
              <a href="#t24-register" className="btn btn-gold" onClick={(e) => scrollToId(e, '#t24-register')}>관심고객 등록하기 <span className="arrow" aria-hidden="true">→</span></a>
              <a href="#t24-units" className="btn btn-ghost" onClick={(e) => scrollToId(e, '#t24-units')}>평형 안내 보기</a>
            </div>
            <dl className="hero-strip reveal reveal-delay-3">
              <div className="hero-strip-item"><dt>세대 규모</dt><dd>총 1,286세대</dd></div>
              <div className="hero-strip-item"><dt>전용 면적</dt><dd>84 · 102 · 115㎡</dd></div>
              <div className="hero-strip-item"><dt>입주 예정</dt><dd>2028년 3월</dd></div>
              <div className="hero-strip-item"><dt>시공</dt><dd>한백건설 하이엔드</dd></div>
            </dl>
          </div>

          {/* 단지 실루엣 조감 SVG */}
          <div className="hero-art" aria-hidden="true">
            <svg viewBox="0 0 1440 420" preserveAspectRatio="xMidYMax slice" xmlns="http://www.w3.org/2000/svg" role="img">
              <defs>
                <linearGradient id="t24skyGlow" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor="#c9a24b" stopOpacity="0" />
                  <stop offset="1" stopColor="#c9a24b" stopOpacity=".14" />
                </linearGradient>
                <linearGradient id="t24bFar" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor="#1b4636" />
                  <stop offset="1" stopColor="#123527" />
                </linearGradient>
                <linearGradient id="t24bMid" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor="#245743" />
                  <stop offset="1" stopColor="#14382b" />
                </linearGradient>
                <linearGradient id="t24bNear" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor="#2c6650" />
                  <stop offset="1" stopColor="#173f30" />
                </linearGradient>
                <linearGradient id="t24ground" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor="#0e2b20" />
                  <stop offset="1" stopColor="#0a221a" />
                </linearGradient>
                <radialGradient id="t24lamp" cx=".5" cy=".5" r=".5">
                  <stop offset="0" stopColor="#e8cf9a" stopOpacity=".9" />
                  <stop offset="1" stopColor="#e8cf9a" stopOpacity="0" />
                </radialGradient>
              </defs>
              {/* 하늘 아래 은은한 골드 글로우 */}
              <rect x="0" y="120" width="1440" height="300" fill="url(#t24skyGlow)" />
              {/* 원경 동 */}
              <g opacity=".55">
                <rect x="70" y="150" width="86" height="230" rx="3" fill="url(#t24bFar)" />
                <rect x="300" y="120" width="96" height="260" rx="3" fill="url(#t24bFar)" />
                <rect x="1120" y="135" width="90" height="245" rx="3" fill="url(#t24bFar)" />
                <rect x="1330" y="165" width="80" height="215" rx="3" fill="url(#t24bFar)" />
              </g>
              {/* 중경 동 */}
              <g>
                <rect x="170" y="95" width="110" height="290" rx="4" fill="url(#t24bMid)" />
                <rect x="170" y="88" width="110" height="10" rx="3" fill="#c9a24b" opacity=".6" />
                <rect x="960" y="80" width="118" height="305" rx="4" fill="url(#t24bMid)" />
                <rect x="960" y="73" width="118" height="10" rx="3" fill="#c9a24b" opacity=".6" />
                <rect x="1200" y="105" width="104" height="280" rx="4" fill="url(#t24bMid)" />
                <rect x="1200" y="98" width="104" height="10" rx="3" fill="#c9a24b" opacity=".5" />
              </g>
              {/* 근경 메인 타워 */}
              <g>
                <rect x="560" y="38" width="140" height="350" rx="5" fill="url(#t24bNear)" />
                <rect x="560" y="30" width="140" height="12" rx="4" fill="#d4af6a" opacity=".85" />
                <rect x="760" y="58" width="132" height="330" rx="5" fill="url(#t24bNear)" />
                <rect x="760" y="50" width="132" height="12" rx="4" fill="#d4af6a" opacity=".8" />
              </g>
              {/* 창문(불 켜진 세대) */}
              <g fill="#e8cf9a">
                <g opacity=".78">
                  <rect x="578" y="70" width="14" height="9" rx="1.5" /><rect x="608" y="70" width="14" height="9" rx="1.5" /><rect x="668" y="70" width="14" height="9" rx="1.5" />
                  <rect x="578" y="100" width="14" height="9" rx="1.5" /><rect x="638" y="100" width="14" height="9" rx="1.5" />
                  <rect x="608" y="130" width="14" height="9" rx="1.5" /><rect x="668" y="130" width="14" height="9" rx="1.5" />
                  <rect x="578" y="160" width="14" height="9" rx="1.5" /><rect x="638" y="160" width="14" height="9" rx="1.5" /><rect x="668" y="190" width="14" height="9" rx="1.5" />
                  <rect x="608" y="220" width="14" height="9" rx="1.5" /><rect x="578" y="250" width="14" height="9" rx="1.5" /><rect x="668" y="250" width="14" height="9" rx="1.5" />
                  <rect x="638" y="280" width="14" height="9" rx="1.5" /><rect x="578" y="310" width="14" height="9" rx="1.5" /><rect x="668" y="310" width="14" height="9" rx="1.5" />
                </g>
                <g opacity=".65">
                  <rect x="778" y="90" width="13" height="9" rx="1.5" /><rect x="836" y="90" width="13" height="9" rx="1.5" />
                  <rect x="806" y="120" width="13" height="9" rx="1.5" /><rect x="864" y="120" width="13" height="9" rx="1.5" />
                  <rect x="778" y="150" width="13" height="9" rx="1.5" /><rect x="836" y="180" width="13" height="9" rx="1.5" />
                  <rect x="806" y="210" width="13" height="9" rx="1.5" /><rect x="864" y="210" width="13" height="9" rx="1.5" />
                  <rect x="778" y="240" width="13" height="9" rx="1.5" /><rect x="836" y="270" width="13" height="9" rx="1.5" />
                  <rect x="806" y="300" width="13" height="9" rx="1.5" /><rect x="864" y="330" width="13" height="9" rx="1.5" />
                </g>
                <g opacity=".5">
                  <rect x="190" y="130" width="12" height="8" rx="1.5" /><rect x="240" y="160" width="12" height="8" rx="1.5" />
                  <rect x="190" y="220" width="12" height="8" rx="1.5" /><rect x="240" y="280" width="12" height="8" rx="1.5" />
                  <rect x="982" y="120" width="12" height="8" rx="1.5" /><rect x="1036" y="150" width="12" height="8" rx="1.5" />
                  <rect x="982" y="210" width="12" height="8" rx="1.5" /><rect x="1036" y="270" width="12" height="8" rx="1.5" />
                  <rect x="1222" y="150" width="12" height="8" rx="1.5" /><rect x="1268" y="210" width="12" height="8" rx="1.5" /><rect x="1222" y="290" width="12" height="8" rx="1.5" />
                </g>
              </g>
              {/* 지면 */}
              <rect x="0" y="368" width="1440" height="52" fill="url(#t24ground)" />
              {/* 조경 수목 */}
              <g>
                <g transform="translate(120,368)"><rect x="-2.5" y="-26" width="5" height="26" fill="#0c281e" /><circle cx="0" cy="-42" r="22" fill="#1b4636" /><circle cx="-13" cy="-32" r="14" fill="#245743" /><circle cx="12" cy="-34" r="13" fill="#173f30" /></g>
                <g transform="translate(430,368)"><rect x="-3" y="-32" width="6" height="32" fill="#0c281e" /><circle cx="0" cy="-52" r="26" fill="#1b4636" /><circle cx="-16" cy="-40" r="16" fill="#245743" /><circle cx="15" cy="-42" r="15" fill="#173f30" /></g>
                <g transform="translate(722,368)"><rect x="-2.5" y="-24" width="5" height="24" fill="#0c281e" /><circle cx="0" cy="-40" r="20" fill="#245743" /><circle cx="-11" cy="-30" r="12" fill="#1b4636" /><circle cx="11" cy="-31" r="11" fill="#173f30" /></g>
                <g transform="translate(930,368)"><rect x="-3" y="-30" width="6" height="30" fill="#0c281e" /><circle cx="0" cy="-49" r="24" fill="#1b4636" /><circle cx="-14" cy="-37" r="14" fill="#245743" /><circle cx="14" cy="-38" r="13" fill="#173f30" /></g>
                <g transform="translate(1130,368)"><rect x="-2.5" y="-24" width="5" height="24" fill="#0c281e" /><circle cx="0" cy="-39" r="19" fill="#245743" /><circle cx="-10" cy="-29" r="11" fill="#1b4636" /></g>
                <g transform="translate(1345,368)"><rect x="-2.5" y="-27" width="5" height="27" fill="#0c281e" /><circle cx="0" cy="-44" r="21" fill="#1b4636" /><circle cx="12" cy="-33" r="12" fill="#245743" /></g>
              </g>
              {/* 가로등 조명 */}
              <g>
                <g transform="translate(520,368)"><rect x="-1.5" y="-44" width="3" height="44" fill="#123527" /><ellipse cx="0" cy="-48" rx="26" ry="16" fill="url(#t24lamp)" opacity=".6" /><circle cx="0" cy="-46" r="3.4" fill="#e8cf9a" /></g>
                <g transform="translate(848,368)"><rect x="-1.5" y="-44" width="3" height="44" fill="#123527" /><ellipse cx="0" cy="-48" rx="26" ry="16" fill="url(#t24lamp)" opacity=".6" /><circle cx="0" cy="-46" r="3.4" fill="#e8cf9a" /></g>
                <g transform="translate(1250,368)"><rect x="-1.5" y="-40" width="3" height="40" fill="#123527" /><ellipse cx="0" cy="-44" rx="22" ry="14" fill="url(#t24lamp)" opacity=".55" /><circle cx="0" cy="-42" r="3" fill="#e8cf9a" /></g>
              </g>
            </svg>
          </div>
          <div className="scroll-hint" aria-hidden="true">SCROLL</div>
        </section>

        {/* ======================= 수치 카운트업 ======================= */}
        <section className="stats" aria-label="단지 주요 수치">
          <div className="container">
            <div className="stats-grid">
              <div className="stat-card reveal">
                <div className="stat-value"><span className="count" data-target="1286" data-comma="true">0</span><span className="unit">세대</span></div>
                <p className="stat-label">브랜드 대단지 총 세대수</p>
              </div>
              <div className="stat-card reveal reveal-delay-1">
                <div className="stat-value"><span className="count" data-target="350">0</span><span className="unit">m</span></div>
                <p className="stat-label">센트라움역(예정)까지 도보 거리</p>
              </div>
              <div className="stat-card reveal reveal-delay-2">
                <div className="stat-value"><span className="count" data-target="42">0</span><span className="unit">%</span></div>
                <p className="stat-label">단지 내 녹지율 · 중앙 가든</p>
              </div>
              <div className="stat-card reveal reveal-delay-3">
                <div className="stat-value"><span className="count" data-target="12">0</span><span className="unit">개소</span></div>
                <p className="stat-label">호텔급 커뮤니티 시설</p>
              </div>
            </div>
          </div>
        </section>

        {/* ======================= 단지 안내 ======================= */}
        <section className="complex" id="t24-complex">
          <div className="container">
            <div className="section-head reveal">
              <span className="section-eyebrow">Complex</span>
              <h2 className="section-title">숲과 빛으로 완성한<br /><em>프리미엄 마스터플랜</em></h2>
              <p className="section-desc">
                전 세대 남향 위주 배치와 동 간 거리 최대 72m 설계.
                단지 중앙을 가로지르는 420m 센트럴 가든이 계절의 풍경을 매일의 일상으로 들여옵니다.
              </p>
            </div>

            {/* 단지 배치 조감 SVG */}
            <div className="complex-art reveal" role="img" aria-label="센트라움 더 클래스 단지 배치 조감 일러스트">
              <svg viewBox="0 0 1120 460" xmlns="http://www.w3.org/2000/svg">
                <defs>
                  <linearGradient id="t24cgSky" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stopColor="#0a221a" />
                    <stop offset=".55" stopColor="#0f2e22" />
                    <stop offset="1" stopColor="#14382b" />
                  </linearGradient>
                  <linearGradient id="t24cgTower" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stopColor="#2c6650" />
                    <stop offset="1" stopColor="#173f30" />
                  </linearGradient>
                  <linearGradient id="t24cgPath" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0" stopColor="#c9a24b" stopOpacity=".05" />
                    <stop offset=".5" stopColor="#c9a24b" stopOpacity=".5" />
                    <stop offset="1" stopColor="#c9a24b" stopOpacity=".05" />
                  </linearGradient>
                  <radialGradient id="t24cgGlow" cx=".5" cy=".35" r=".65">
                    <stop offset="0" stopColor="#c9a24b" stopOpacity=".2" />
                    <stop offset="1" stopColor="#c9a24b" stopOpacity="0" />
                  </radialGradient>
                </defs>
                <rect width="1120" height="460" fill="url(#t24cgSky)" />
                <rect width="1120" height="460" fill="url(#t24cgGlow)" />
                {/* 센트럴 가든 산책로 */}
                <path d="M40 400 C 300 340, 820 350, 1080 396" fill="none" stroke="url(#t24cgPath)" strokeWidth="20" strokeLinecap="round" />
                <path d="M40 400 C 300 340, 820 350, 1080 396" fill="none" stroke="#e8cf9a" strokeWidth="1.4" strokeDasharray="2 12" opacity=".7" />
                {/* 타워 동: 101~106동 */}
                <g>
                  <g transform="translate(95,150)">
                    <rect width="90" height="220" rx="4" fill="url(#t24cgTower)" />
                    <rect y="-8" width="90" height="9" rx="3" fill="#c9a24b" opacity=".7" />
                    <g fill="#e8cf9a" opacity=".7"><rect x="14" y="24" width="11" height="7" rx="1.5" /><rect x="60" y="24" width="11" height="7" rx="1.5" /><rect x="37" y="58" width="11" height="7" rx="1.5" /><rect x="14" y="92" width="11" height="7" rx="1.5" /><rect x="60" y="126" width="11" height="7" rx="1.5" /><rect x="37" y="160" width="11" height="7" rx="1.5" /></g>
                    <text x="45" y="245" textAnchor="middle" fill="#d4af6a" fontSize="15" fontFamily="Noto Serif KR,serif" fontWeight="600">101동</text>
                  </g>
                  <g transform="translate(260,105)">
                    <rect width="96" height="265" rx="4" fill="url(#t24cgTower)" />
                    <rect y="-8" width="96" height="9" rx="3" fill="#d4af6a" opacity=".8" />
                    <g fill="#e8cf9a" opacity=".7"><rect x="16" y="26" width="11" height="7" rx="1.5" /><rect x="64" y="26" width="11" height="7" rx="1.5" /><rect x="40" y="64" width="11" height="7" rx="1.5" /><rect x="16" y="102" width="11" height="7" rx="1.5" /><rect x="64" y="140" width="11" height="7" rx="1.5" /><rect x="40" y="178" width="11" height="7" rx="1.5" /><rect x="16" y="216" width="11" height="7" rx="1.5" /></g>
                    <text x="48" y="293" textAnchor="middle" fill="#d4af6a" fontSize="15" fontFamily="Noto Serif KR,serif" fontWeight="600">102동</text>
                  </g>
                  <g transform="translate(455,70)">
                    <rect width="104" height="300" rx="4" fill="url(#t24cgTower)" />
                    <rect y="-9" width="104" height="10" rx="3" fill="#d4af6a" opacity=".9" />
                    <g fill="#e8cf9a" opacity=".78"><rect x="18" y="28" width="12" height="7" rx="1.5" /><rect x="72" y="28" width="12" height="7" rx="1.5" /><rect x="45" y="70" width="12" height="7" rx="1.5" /><rect x="18" y="112" width="12" height="7" rx="1.5" /><rect x="72" y="154" width="12" height="7" rx="1.5" /><rect x="45" y="196" width="12" height="7" rx="1.5" /><rect x="18" y="238" width="12" height="7" rx="1.5" /><rect x="72" y="266" width="12" height="7" rx="1.5" /></g>
                    <text x="52" y="328" textAnchor="middle" fill="#d4af6a" fontSize="15" fontFamily="Noto Serif KR,serif" fontWeight="600">103동</text>
                  </g>
                  <g transform="translate(645,95)">
                    <rect width="98" height="275" rx="4" fill="url(#t24cgTower)" />
                    <rect y="-8" width="98" height="9" rx="3" fill="#d4af6a" opacity=".8" />
                    <g fill="#e8cf9a" opacity=".7"><rect x="16" y="26" width="11" height="7" rx="1.5" /><rect x="66" y="26" width="11" height="7" rx="1.5" /><rect x="41" y="66" width="11" height="7" rx="1.5" /><rect x="16" y="106" width="11" height="7" rx="1.5" /><rect x="66" y="146" width="11" height="7" rx="1.5" /><rect x="41" y="186" width="11" height="7" rx="1.5" /><rect x="66" y="226" width="11" height="7" rx="1.5" /></g>
                    <text x="49" y="298" textAnchor="middle" fill="#d4af6a" fontSize="15" fontFamily="Noto Serif KR,serif" fontWeight="600">104동</text>
                  </g>
                  <g transform="translate(830,135)">
                    <rect width="92" height="235" rx="4" fill="url(#t24cgTower)" />
                    <rect y="-8" width="92" height="9" rx="3" fill="#c9a24b" opacity=".7" />
                    <g fill="#e8cf9a" opacity=".68"><rect x="15" y="24" width="11" height="7" rx="1.5" /><rect x="62" y="24" width="11" height="7" rx="1.5" /><rect x="38" y="60" width="11" height="7" rx="1.5" /><rect x="15" y="96" width="11" height="7" rx="1.5" /><rect x="62" y="132" width="11" height="7" rx="1.5" /><rect x="38" y="168" width="11" height="7" rx="1.5" /></g>
                    <text x="46" y="258" textAnchor="middle" fill="#d4af6a" fontSize="15" fontFamily="Noto Serif KR,serif" fontWeight="600">105동</text>
                  </g>
                  <g transform="translate(985,175)">
                    <rect width="84" height="195" rx="4" fill="url(#t24cgTower)" />
                    <rect y="-7" width="84" height="8" rx="3" fill="#c9a24b" opacity=".65" />
                    <g fill="#e8cf9a" opacity=".62"><rect x="14" y="22" width="10" height="7" rx="1.5" /><rect x="58" y="22" width="10" height="7" rx="1.5" /><rect x="36" y="56" width="10" height="7" rx="1.5" /><rect x="14" y="90" width="10" height="7" rx="1.5" /><rect x="58" y="124" width="10" height="7" rx="1.5" /></g>
                    <text x="42" y="218" textAnchor="middle" fill="#d4af6a" fontSize="15" fontFamily="Noto Serif KR,serif" fontWeight="600">106동</text>
                  </g>
                </g>
                {/* 지면 & 수목 */}
                <rect y="370" width="1120" height="90" fill="#0a221a" />
                <g>
                  <g transform="translate(220,398)"><rect x="-2" y="-20" width="4" height="20" fill="#0c281e" /><circle cx="0" cy="-32" r="16" fill="#1b4636" /><circle cx="-9" cy="-24" r="10" fill="#245743" /></g>
                  <g transform="translate(415,410)"><rect x="-2.5" y="-24" width="5" height="24" fill="#0c281e" /><circle cx="0" cy="-38" r="19" fill="#245743" /><circle cx="11" cy="-28" r="11" fill="#1b4636" /></g>
                  <g transform="translate(605,402)"><rect x="-2" y="-20" width="4" height="20" fill="#0c281e" /><circle cx="0" cy="-32" r="16" fill="#1b4636" /><circle cx="9" cy="-24" r="10" fill="#245743" /></g>
                  <g transform="translate(790,412)"><rect x="-2.5" y="-24" width="5" height="24" fill="#0c281e" /><circle cx="0" cy="-38" r="18" fill="#245743" /><circle cx="-10" cy="-28" r="11" fill="#1b4636" /></g>
                  <g transform="translate(955,400)"><rect x="-2" y="-18" width="4" height="18" fill="#0c281e" /><circle cx="0" cy="-29" r="14" fill="#1b4636" /></g>
                </g>
                {/* 라벨 */}
                <g fontFamily="Pretendard Variable,Pretendard,sans-serif">
                  <rect x="470" y="404" width="180" height="34" rx="17" fill="#0f2e22" stroke="#c9a24b" strokeOpacity=".4" />
                  <text x="560" y="426" textAnchor="middle" fill="#e8cf9a" fontSize="13.5" fontWeight="600">센트럴 가든 420m</text>
                </g>
              </svg>
            </div>

            <div className="complex-grid">
              <article className="complex-card reveal">
                <span className="num">POINT 01</span>
                <h3>전 세대 남향 위주 배치</h3>
                <p>일조와 조망을 최우선으로 한 6개 동 배치 설계. 판상형 위주 구성으로 맞통풍과 채광을 극대화했습니다.</p>
              </article>
              <article className="complex-card reveal reveal-delay-1">
                <span className="num">POINT 02</span>
                <h3>지상에 차 없는 안심 단지</h3>
                <p>전 주차 공간 지하화(세대당 1.42대)로 지상 전체를 보행자와 아이들을 위한 정원으로 조성합니다.</p>
              </article>
              <article className="complex-card reveal reveal-delay-2">
                <span className="num">POINT 03</span>
                <h3>스카이라운지 & 시그니처 게이트</h3>
                <p>103동 최상층 스카이라운지와 호텔 로비를 연상시키는 시그니처 게이트가 단지의 품격을 완성합니다.</p>
              </article>
            </div>
          </div>
        </section>

        {/* ======================= 평형 안내(탭) ======================= */}
        <section className="units" id="t24-units">
          <div className="container">
            <div className="section-head reveal">
              <span className="section-eyebrow">Unit Plan</span>
              <h2 className="section-title">삶의 방식에 맞춘<br /><em>네 가지 평면 설계</em></h2>
              <p className="section-desc">
                전용 84㎡부터 115㎡까지, 라이프스타일에 최적화된 특화 평면.
                원하시는 타입을 선택해 상세 정보를 확인하세요.
              </p>
            </div>

            <div className="unit-tabs reveal" role="tablist" aria-label="평형 선택">
              {UNIT_TABS.map((tab, i) => (
                <button
                  key={tab.key}
                  ref={(el) => { tabRefs.current[i] = el }}
                  className={`unit-tab${activeTab === tab.key ? ' is-active' : ''}`}
                  role="tab"
                  aria-selected={activeTab === tab.key}
                  aria-controls={`t24-panel-${tab.key}`}
                  id={`t24-tab-${tab.key}`}
                  tabIndex={activeTab === tab.key ? 0 : -1}
                  onClick={() => setActiveTab(tab.key)}
                  onKeyDown={(e) => onTabKeyDown(e, i)}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* 84A */}
            <div className={`unit-panel${activeTab === '84a' ? ' is-active' : ''}`} id="t24-panel-84a" role="tabpanel" aria-labelledby="t24-tab-84a" hidden={activeTab !== '84a'}>
              <div className="unit-plan" aria-label="84A 타입 평면 다이어그램">
                <svg viewBox="0 0 520 400" xmlns="http://www.w3.org/2000/svg" role="img">
                  <rect x="30" y="30" width="460" height="340" rx="6" fill="none" stroke="#d4af6a" strokeWidth="2.4" />
                  <g fill="none" stroke="#c9a24b" strokeWidth="1.3" opacity=".85">
                    <line x1="210" y1="30" x2="210" y2="200" />
                    <line x1="30" y1="200" x2="330" y2="200" />
                    <line x1="330" y1="140" x2="330" y2="370" />
                    <line x1="330" y1="140" x2="490" y2="140" />
                    <line x1="120" y1="200" x2="120" y2="370" />
                    <line x1="210" y1="270" x2="330" y2="270" />
                  </g>
                  <g stroke="#e8cf9a" strokeWidth="4" opacity=".9">
                    <line x1="60" y1="30" x2="130" y2="30" /><line x1="250" y1="30" x2="320" y2="30" /><line x1="370" y1="30" x2="450" y2="30" />
                  </g>
                  <g fill="#e8cf9a" fontSize="14.5" fontFamily="Pretendard Variable,Pretendard,sans-serif" fontWeight="600" textAnchor="middle">
                    <text x="120" y="120">침실 2</text>
                    <text x="270" y="110">거실</text>
                    <text x="410" y="90">침실 1</text>
                    <text x="410" y="260">주방·식당</text>
                    <text x="75" y="290">침실 3</text>
                    <text x="165" y="290">욕실</text>
                    <text x="270" y="240">현관</text>
                    <text x="270" y="330">드레스룸</text>
                  </g>
                  <g fill="#c9a24b" fontSize="11.5" fontFamily="Pretendard Variable,Pretendard,sans-serif" opacity=".8" textAnchor="middle">
                    <text x="260" y="392">발코니 확장 시 기준 평면 · 84A TYPE</text>
                  </g>
                </svg>
              </div>
              <div className="unit-info">
                <h3>84A 타입 <span aria-hidden="true">·</span> 국민평형의 정석</h3>
                <p className="unit-sub">전용 84.92㎡ | 판상형 4베이 | 남향 위주</p>
                <dl className="unit-spec">
                  <div><dt>전용면적</dt><dd>84.92㎡</dd></div>
                  <div><dt>공급면적</dt><dd>112.4㎡ (약 34PY)</dd></div>
                  <div><dt>세대수</dt><dd>486세대</dd></div>
                  <div><dt>구조</dt><dd>침실 3 · 욕실 2</dd></div>
                </dl>
                <ul className="unit-features">
                  <li>채광과 통풍이 뛰어난 정통 판상형 4베이 구조</li>
                  <li>발코니 확장 시 광폭 거실 + 알파룸 확보</li>
                  <li>주방 팬트리와 현관 대형 수납창고 기본 제공</li>
                  <li>안방 드레스룸 및 부부 욕실 조적 파티션 특화</li>
                </ul>
              </div>
            </div>

            {/* 84B */}
            <div className={`unit-panel${activeTab === '84b' ? ' is-active' : ''}`} id="t24-panel-84b" role="tabpanel" aria-labelledby="t24-tab-84b" hidden={activeTab !== '84b'}>
              <div className="unit-plan" aria-label="84B 타입 평면 다이어그램">
                <svg viewBox="0 0 520 400" xmlns="http://www.w3.org/2000/svg" role="img">
                  <rect x="30" y="30" width="460" height="340" rx="6" fill="none" stroke="#d4af6a" strokeWidth="2.4" />
                  <g fill="none" stroke="#c9a24b" strokeWidth="1.3" opacity=".85">
                    <line x1="190" y1="30" x2="190" y2="180" />
                    <line x1="30" y1="180" x2="360" y2="180" />
                    <line x1="360" y1="30" x2="360" y2="290" />
                    <line x1="190" y1="290" x2="490" y2="290" />
                    <line x1="100" y1="180" x2="100" y2="370" />
                    <line x1="190" y1="180" x2="190" y2="290" />
                  </g>
                  <g stroke="#e8cf9a" strokeWidth="4" opacity=".9">
                    <line x1="55" y1="30" x2="125" y2="30" /><line x1="230" y1="30" x2="320" y2="30" /><line x1="390" y1="30" x2="460" y2="30" />
                  </g>
                  <g fill="#e8cf9a" fontSize="14.5" fontFamily="Pretendard Variable,Pretendard,sans-serif" fontWeight="600" textAnchor="middle">
                    <text x="110" y="110">침실 2</text>
                    <text x="275" y="105">거실 (L-자 확장)</text>
                    <text x="425" y="110">침실 1</text>
                    <text x="65" y="280">욕실</text>
                    <text x="145" y="280">침실 3</text>
                    <text x="275" y="240">주방·다이닝</text>
                    <text x="425" y="240">서재 알파룸</text>
                    <text x="340" y="335">현관 · 복도</text>
                  </g>
                  <g fill="#c9a24b" fontSize="11.5" fontFamily="Pretendard Variable,Pretendard,sans-serif" opacity=".8" textAnchor="middle">
                    <text x="260" y="392">발코니 확장 시 기준 평면 · 84B TYPE</text>
                  </g>
                </svg>
              </div>
              <div className="unit-info">
                <h3>84B 타입 <span aria-hidden="true">·</span> 다이닝 특화형</h3>
                <p className="unit-sub">전용 84.87㎡ | 타워형 3.5베이 | 남동향</p>
                <dl className="unit-spec">
                  <div><dt>전용면적</dt><dd>84.87㎡</dd></div>
                  <div><dt>공급면적</dt><dd>111.8㎡ (약 34PY)</dd></div>
                  <div><dt>세대수</dt><dd>342세대</dd></div>
                  <div><dt>구조</dt><dd>침실 3 · 욕실 2 · 알파룸</dd></div>
                </dl>
                <ul className="unit-features">
                  <li>L자형 광폭 거실과 아일랜드 다이닝 일체형 주방</li>
                  <li>재택근무에 최적화된 독립 서재 알파룸 제공</li>
                  <li>2면 개방 코너 세대 — 파노라마 조망 특화</li>
                  <li>세대창고 및 대형 팬트리 수납 강화 설계</li>
                </ul>
              </div>
            </div>

            {/* 102 */}
            <div className={`unit-panel${activeTab === '102' ? ' is-active' : ''}`} id="t24-panel-102" role="tabpanel" aria-labelledby="t24-tab-102" hidden={activeTab !== '102'}>
              <div className="unit-plan" aria-label="102 타입 평면 다이어그램">
                <svg viewBox="0 0 520 400" xmlns="http://www.w3.org/2000/svg" role="img">
                  <rect x="20" y="30" width="480" height="340" rx="6" fill="none" stroke="#d4af6a" strokeWidth="2.4" />
                  <g fill="none" stroke="#c9a24b" strokeWidth="1.3" opacity=".85">
                    <line x1="150" y1="30" x2="150" y2="190" />
                    <line x1="20" y1="190" x2="290" y2="190" />
                    <line x1="290" y1="30" x2="290" y2="280" />
                    <line x1="290" y1="280" x2="500" y2="280" />
                    <line x1="390" y1="30" x2="390" y2="280" />
                    <line x1="90" y1="190" x2="90" y2="370" />
                    <line x1="180" y1="190" x2="180" y2="370" />
                    <line x1="180" y1="280" x2="290" y2="280" />
                  </g>
                  <g stroke="#e8cf9a" strokeWidth="4" opacity=".9">
                    <line x1="45" y1="30" x2="115" y2="30" /><line x1="180" y1="30" x2="260" y2="30" /><line x1="315" y1="30" x2="365" y2="30" /><line x1="415" y1="30" x2="475" y2="30" />
                  </g>
                  <g fill="#e8cf9a" fontSize="14.5" fontFamily="Pretendard Variable,Pretendard,sans-serif" fontWeight="600" textAnchor="middle">
                    <text x="85" y="115">침실 3</text>
                    <text x="220" y="110">거실</text>
                    <text x="340" y="115">침실 2</text>
                    <text x="445" y="115">침실 1</text>
                    <text x="55" y="285">욕실 2</text>
                    <text x="135" y="285">침실 4</text>
                    <text x="235" y="240">현관</text>
                    <text x="235" y="330">가족실</text>
                    <text x="395" y="330">주방·식당</text>
                    <text x="445" y="235">드레스룸</text>
                  </g>
                  <g fill="#c9a24b" fontSize="11.5" fontFamily="Pretendard Variable,Pretendard,sans-serif" opacity=".8" textAnchor="middle">
                    <text x="260" y="392">발코니 확장 시 기준 평면 · 102 TYPE</text>
                  </g>
                </svg>
              </div>
              <div className="unit-info">
                <h3>102 타입 <span aria-hidden="true">·</span> 4인 가족 완성형</h3>
                <p className="unit-sub">전용 102.35㎡ | 판상형 4베이 | 정남향</p>
                <dl className="unit-spec">
                  <div><dt>전용면적</dt><dd>102.35㎡</dd></div>
                  <div><dt>공급면적</dt><dd>134.6㎡ (약 41PY)</dd></div>
                  <div><dt>세대수</dt><dd>316세대</dd></div>
                  <div><dt>구조</dt><dd>침실 4 · 욕실 2 · 가족실</dd></div>
                </dl>
                <ul className="unit-features">
                  <li>침실 4개 + 세컨드 거실(가족실)의 여유로운 구성</li>
                  <li>주방과 분리된 보조주방 및 다용도실 확장 설계</li>
                  <li>안방 전용 파우더룸 + 워크인 드레스룸</li>
                  <li>센트럴 가든을 내려다보는 정남향 우선 배치</li>
                </ul>
              </div>
            </div>

            {/* 115 */}
            <div className={`unit-panel${activeTab === '115' ? ' is-active' : ''}`} id="t24-panel-115" role="tabpanel" aria-labelledby="t24-tab-115" hidden={activeTab !== '115'}>
              <div className="unit-plan" aria-label="115 타입 평면 다이어그램">
                <svg viewBox="0 0 520 400" xmlns="http://www.w3.org/2000/svg" role="img">
                  <rect x="20" y="24" width="480" height="352" rx="6" fill="none" stroke="#d4af6a" strokeWidth="2.4" />
                  <g fill="none" stroke="#c9a24b" strokeWidth="1.3" opacity=".85">
                    <line x1="160" y1="24" x2="160" y2="200" />
                    <line x1="20" y1="200" x2="310" y2="200" />
                    <line x1="310" y1="24" x2="310" y2="300" />
                    <line x1="310" y1="300" x2="500" y2="300" />
                    <line x1="410" y1="24" x2="410" y2="300" />
                    <line x1="95" y1="200" x2="95" y2="376" />
                    <line x1="200" y1="200" x2="200" y2="376" />
                    <line x1="200" y1="290" x2="310" y2="290" />
                    <line x1="410" y1="150" x2="500" y2="150" />
                  </g>
                  <g stroke="#e8cf9a" strokeWidth="4" opacity=".9">
                    <line x1="50" y1="24" x2="130" y2="24" /><line x1="195" y1="24" x2="280" y2="24" /><line x1="335" y1="24" x2="385" y2="24" /><line x1="430" y1="24" x2="485" y2="24" />
                  </g>
                  <g fill="#e8cf9a" fontSize="14.5" fontFamily="Pretendard Variable,Pretendard,sans-serif" fontWeight="600" textAnchor="middle">
                    <text x="90" y="118">침실 3</text>
                    <text x="235" y="115">그랜드 거실</text>
                    <text x="360" y="120">침실 2</text>
                    <text x="455" y="95">침실 1</text>
                    <text x="455" y="230">마스터 스위트</text>
                    <text x="58" y="295">욕실 2</text>
                    <text x="148" y="295">침실 4</text>
                    <text x="255" y="250">현관 라운지</text>
                    <text x="255" y="340">팬트리</text>
                    <text x="405" y="345">프라이빗 다이닝</text>
                  </g>
                  <g fill="#c9a24b" fontSize="11.5" fontFamily="Pretendard Variable,Pretendard,sans-serif" opacity=".8" textAnchor="middle">
                    <text x="260" y="394">발코니 확장 시 기준 평면 · 115 PENTHOUSE TYPE</text>
                  </g>
                </svg>
              </div>
              <div className="unit-info">
                <h3>115 타입 <span aria-hidden="true">·</span> 펜트하우스급 프리미엄</h3>
                <p className="unit-sub">전용 115.68㎡ | 코너 개방형 | 최상층 우선 배치</p>
                <dl className="unit-spec">
                  <div><dt>전용면적</dt><dd>115.68㎡</dd></div>
                  <div><dt>공급면적</dt><dd>151.2㎡ (약 46PY)</dd></div>
                  <div><dt>세대수</dt><dd>142세대</dd></div>
                  <div><dt>구조</dt><dd>침실 4 · 욕실 2 · 마스터 스위트</dd></div>
                </dl>
                <ul className="unit-features">
                  <li>호텔 스위트를 옮겨 놓은 마스터 스위트 존</li>
                  <li>천장고 2.6m 그랜드 거실 + 프라이빗 다이닝룸</li>
                  <li>3면 개방 코너 설계 — 도시와 숲의 파노라마</li>
                  <li>스카이라운지 인접 최상층 라인 우선 배정</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* ======================= 입지 가치 ======================= */}
        <section className="location" id="t24-location">
          <div className="container">
            <div className="section-head reveal">
              <span className="section-eyebrow">Location</span>
              <h2 className="section-title">모든 프리미엄의 중심,<br /><em>더 가까워진 도시</em></h2>
              <p className="section-desc">
                역세권·숲세권·학세권을 하나의 주소로. 걸어서 누리는 인프라가 자산의 가치를 증명합니다.
              </p>
            </div>

            <div className="location-layout">
              {/* 추상 지도 SVG */}
              <div className="location-map reveal" role="img" aria-label="센트라움 더 클래스 입지 다이어그램 — 역, 학교, 공원, 쇼핑몰과의 거리">
                <svg viewBox="0 0 560 520" xmlns="http://www.w3.org/2000/svg">
                  <defs>
                    <radialGradient id="t24mapGlow" cx=".5" cy=".5" r=".6">
                      <stop offset="0" stopColor="#c9a24b" stopOpacity=".22" />
                      <stop offset="1" stopColor="#c9a24b" stopOpacity="0" />
                    </radialGradient>
                  </defs>
                  <rect width="560" height="520" fill="#0c281e" />
                  {/* 도로망 */}
                  <g stroke="#1b4636" strokeWidth="14" strokeLinecap="round" fill="none">
                    <path d="M-20 150 L 580 190" />
                    <path d="M120 -20 L 180 540" />
                    <path d="M-20 400 C 200 360, 380 420, 580 370" />
                    <path d="M430 -20 L 400 540" />
                  </g>
                  <g stroke="#245743" strokeWidth="2" strokeDasharray="4 10" fill="none" opacity=".9">
                    <path d="M-20 150 L 580 190" />
                    <path d="M120 -20 L 180 540" />
                    <path d="M-20 400 C 200 360, 380 420, 580 370" />
                    <path d="M430 -20 L 400 540" />
                  </g>
                  {/* 지하철 라인 */}
                  <path d="M-20 260 C 160 250, 420 300, 580 270" fill="none" stroke="#c9a24b" strokeWidth="5" opacity=".85" />
                  <circle cx="298" cy="277" r="11" fill="#0f2e22" stroke="#d4af6a" strokeWidth="3.5" />
                  <text x="298" y="316" textAnchor="middle" fill="#e8cf9a" fontSize="14" fontWeight="700" fontFamily="Pretendard Variable,Pretendard,sans-serif">센트라움역(예정)</text>
                  {/* 단지 위치 */}
                  <circle cx="265" cy="205" r="72" fill="url(#t24mapGlow)" />
                  <g transform="translate(265,205)">
                    <circle r="30" fill="#14382b" stroke="#d4af6a" strokeWidth="2.6" />
                    <g fill="#e8cf9a"><rect x="-14" y="-12" width="8" height="22" rx="1.5" /><rect x="-3" y="-18" width="8" height="28" rx="1.5" /><rect x="8" y="-8" width="8" height="18" rx="1.5" /></g>
                    <text y="52" textAnchor="middle" fill="#d4af6a" fontSize="15" fontWeight="800" fontFamily="Pretendard Variable,Pretendard,sans-serif">센트라움 더 클래스</text>
                  </g>
                  {/* POI */}
                  <g fontFamily="Pretendard Variable,Pretendard,sans-serif" fontSize="12.5" fontWeight="600">
                    <g transform="translate(95,105)">
                      <circle r="17" fill="#173f30" stroke="#c9a24b" strokeWidth="1.6" />
                      <path d="M-7 3 L0 -7 L7 3 Z M -5 3 h10 v5 h-10 Z" fill="#e8cf9a" />
                      <text y="34" textAnchor="middle" fill="#d8d2c2">센트럴 초등학교</text>
                      <text y="50" textAnchor="middle" fill="#c9a24b" fontSize="11">도보 5분</text>
                    </g>
                    <g transform="translate(465,120)">
                      <circle r="17" fill="#173f30" stroke="#c9a24b" strokeWidth="1.6" />
                      <path d="M-8 6 v-9 h5 v-4 h6 v4 h5 v9 Z" fill="#e8cf9a" />
                      <text y="34" textAnchor="middle" fill="#d8d2c2">복합 쇼핑몰</text>
                      <text y="50" textAnchor="middle" fill="#c9a24b" fontSize="11">차량 4분</text>
                    </g>
                    <g transform="translate(90,330)">
                      <circle r="17" fill="#173f30" stroke="#c9a24b" strokeWidth="1.6" />
                      <circle cx="0" cy="-3" r="6.5" fill="#245743" stroke="#e8cf9a" strokeWidth="1.4" /><rect x="-1.2" y="2" width="2.4" height="7" fill="#e8cf9a" />
                      <text y="34" textAnchor="middle" fill="#d8d2c2">시민 대공원</text>
                      <text y="50" textAnchor="middle" fill="#c9a24b" fontSize="11">도보 7분</text>
                    </g>
                    <g transform="translate(468,420)">
                      <circle r="17" fill="#173f30" stroke="#c9a24b" strokeWidth="1.6" />
                      <path d="M-7 -6 h14 v12 h-14 Z M-2 -6 v12 M-7 0 h14" stroke="#e8cf9a" strokeWidth="1.4" fill="none" />
                      <text y="34" textAnchor="middle" fill="#d8d2c2">종합병원</text>
                      <text y="50" textAnchor="middle" fill="#c9a24b" fontSize="11">차량 6분</text>
                    </g>
                  </g>
                  {/* 연결선 */}
                  <g stroke="#c9a24b" strokeWidth="1.2" strokeDasharray="3 7" opacity=".55">
                    <line x1="240" y1="180" x2="115" y2="115" />
                    <line x1="292" y1="182" x2="448" y2="128" />
                    <line x1="242" y1="228" x2="110" y2="318" />
                    <line x1="290" y1="232" x2="450" y2="406" />
                    <line x1="272" y1="235" x2="295" y2="266" />
                  </g>
                  <text x="280" y="498" textAnchor="middle" fill="#b3ac99" fontSize="11" fontFamily="Pretendard Variable,Pretendard,sans-serif">※ 본 이미지는 이해를 돕기 위한 개념도로 실제와 차이가 있을 수 있습니다.</text>
                </svg>
              </div>

              <div className="loc-cards">
                <article className="loc-card reveal">
                  <span className="loc-icon" aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="none" stroke="#d4af6a" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><rect x="5" y="3" width="14" height="14" rx="3" /><path d="M5 12h14M9 21l1.5-4M15 21l-1.5-4" /><circle cx="9" cy="14.5" r=".8" fill="#d4af6a" /><circle cx="15" cy="14.5" r=".8" fill="#d4af6a" /></svg>
                  </span>
                  <div>
                    <h3>초역세권 트리플 교통망</h3>
                    <p>센트라움역(예정) 도보 350m 초역세권. 광역급행노선 개통 시 주요 업무지구까지 20분대 진입, 도시고속화도로 IC 3분.</p>
                  </div>
                </article>
                <article className="loc-card reveal reveal-delay-1">
                  <span className="loc-icon" aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="none" stroke="#d4af6a" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3L2 8l10 5 10-5-10-5z" /><path d="M6 10.5V15c0 1.5 2.7 3 6 3s6-1.5 6-3v-4.5" /><path d="M22 8v6" /></svg>
                  </span>
                  <div>
                    <h3>걸어서 통학하는 학세권</h3>
                    <p>단지 바로 앞 초등학교(도보 5분) 배정 예정. 중·고교와 대형 학원가를 도보권에 둔 안심 교육 환경.</p>
                  </div>
                </article>
                <article className="loc-card reveal reveal-delay-2">
                  <span className="loc-icon" aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="none" stroke="#d4af6a" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="M3 21h18" /><path d="M5 21V7l7-4 7 4v14" /><path d="M9 21v-5h6v5" /><path d="M9 10h.01M15 10h.01M12 12.5h.01" /></svg>
                  </span>
                  <div>
                    <h3>원스톱 생활 인프라</h3>
                    <p>복합 쇼핑몰·대형마트 차량 4분, 종합병원 6분. 문화·의료·쇼핑을 모두 가까이 두는 컴팩트 시티 라이프.</p>
                  </div>
                </article>
                <article className="loc-card reveal reveal-delay-3">
                  <span className="loc-icon" aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="none" stroke="#d4af6a" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="M12 21v-6" /><path d="M12 15c-4 0-6.5-2.5-6.5-6C8 9 10 10 12 12c2-2 4-3 6.5-3 0 3.5-2.5 6-6.5 6z" /><path d="M4 21h16" /></svg>
                  </span>
                  <div>
                    <h3>시민 대공원 숲세권</h3>
                    <p>도보 7분 거리 23만 평 시민 대공원과 단지 녹지가 하나로 이어지는 그린 네트워크. 매일 아침이 산책이 됩니다.</p>
                  </div>
                </article>
              </div>
            </div>
          </div>
        </section>

        {/* ======================= 커뮤니티 ======================= */}
        <section className="community" id="t24-community">
          <div className="container">
            <div className="section-head center reveal">
              <span className="section-eyebrow">Community</span>
              <h2 className="section-title">집 안의 리조트,<br /><em>클래스 라운지 12</em></h2>
              <p className="section-desc">호텔의 서비스와 리조트의 여유를 담은 12개소 커뮤니티. 입주민 전용 멤버십 공간이 일상의 격을 높입니다.</p>
            </div>
            <div className="community-grid">
              <article className="comm-card reveal">
                <span className="comm-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="#d4af6a" strokeWidth="1.7" strokeLinecap="round"><path d="M3 16c2-1.5 4-1.5 6 0s4 1.5 6 0 4-1.5 6 0" /><path d="M3 20c2-1.5 4-1.5 6 0s4 1.5 6 0 4-1.5 6 0" /><path d="M6 12V6a3 3 0 013-3h0a3 3 0 013 3" /><path d="M6 9h9" /></svg>
                </span>
                <h3>인피니티 수영장</h3>
                <p>25m 4레인 실내 수영장과 유아 풀. 통창 너머 센트럴 가든을 바라보며 즐기는 리조트급 스윔.</p>
                <span className="tag">클럽하우스 B1</span>
              </article>
              <article className="comm-card reveal reveal-delay-1">
                <span className="comm-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="#d4af6a" strokeWidth="1.7" strokeLinecap="round"><path d="M6.5 6.5v11M17.5 6.5v11M3 9v6M21 9v6M6.5 12h11" /></svg>
                </span>
                <h3>피트니스 & GX 스튜디오</h3>
                <p>프리미엄 웨이트 존과 필라테스·요가 GX룸. 전문 트레이너 상주 프로그램 운영 예정.</p>
                <span className="tag">클럽하우스 1F</span>
              </article>
              <article className="comm-card reveal reveal-delay-2">
                <span className="comm-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="#d4af6a" strokeWidth="1.7" strokeLinecap="round"><path d="M4 19.5A2.5 2.5 0 016.5 17H20" /><path d="M6.5 2H20v20H6.5A2.5 2.5 0 014 19.5v-15A2.5 2.5 0 016.5 2z" /></svg>
                </span>
                <h3>북 라운지 & 독서실</h3>
                <p>층고 6m 개방형 북 라운지와 1인 집중 독서실. 아이와 어른이 함께 머무는 지식의 거실.</p>
                <span className="tag">103동 1~2F</span>
              </article>
              <article className="comm-card reveal">
                <span className="comm-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="#d4af6a" strokeWidth="1.7" strokeLinecap="round"><circle cx="12" cy="8" r="4" /><path d="M4 21c0-4 3.5-6.5 8-6.5s8 2.5 8 6.5" /></svg>
                </span>
                <h3>키즈 클래스 & 돌봄 센터</h3>
                <p>계절 프로그램이 열리는 키즈 스튜디오와 등하원 돌봄 서비스. 아이의 하루가 단지 안에서 완성됩니다.</p>
                <span className="tag">102동 1F</span>
              </article>
              <article className="comm-card reveal reveal-delay-1">
                <span className="comm-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="#d4af6a" strokeWidth="1.7" strokeLinecap="round"><path d="M17 8h1.5a2.5 2.5 0 010 5H17" /><path d="M4 8h13v6a4 4 0 01-4 4H8a4 4 0 01-4-4V8z" /><path d="M8 2v2.5M12 2v2.5" /></svg>
                </span>
                <h3>스카이라운지 & 카페</h3>
                <p>103동 최상층, 도시의 스카이라인을 담은 입주민 전용 라운지. 게스트 초청 프라이빗 다이닝 지원.</p>
                <span className="tag">103동 최상층</span>
              </article>
              <article className="comm-card reveal reveal-delay-2">
                <span className="comm-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="#d4af6a" strokeWidth="1.7" strokeLinecap="round"><rect x="3" y="7" width="18" height="13" rx="2" /><path d="M8 7V5a4 4 0 018 0v2" /><path d="M12 12v3" /></svg>
                </span>
                <h3>게스트하우스 & 세대창고</h3>
                <p>호텔식 게스트 스위트 4실과 전 세대 개별 창고. 손님도, 짐도 품격 있게 맞이합니다.</p>
                <span className="tag">클럽하우스 2F</span>
              </article>
            </div>
          </div>
        </section>

        {/* ======================= 분양 일정 ======================= */}
        <section className="schedule" id="t24-schedule">
          <div className="container">
            <div className="section-head reveal">
              <span className="section-eyebrow">Schedule</span>
              <h2 className="section-title">분양 프로세스 &<br /><em>주요 일정 안내</em></h2>
              <p className="section-desc">청약 전 관심고객으로 등록하시면 모델하우스 사전 초청과 일정 안내 문자를 가장 먼저 받아보실 수 있습니다.</p>
            </div>
            <ol className="timeline">
              <li className="timeline-item reveal">
                <span className="timeline-dot" aria-hidden="true"></span>
                <p className="timeline-date">2026. 07 ~</p>
                <h3>관심고객 사전 등록</h3>
                <p>홈페이지 및 분양 문의 대표번호를 통한 관심고객 접수. 등록 고객 대상 우선 안내 서비스를 제공합니다.</p>
              </li>
              <li className="timeline-item reveal reveal-delay-1">
                <span className="timeline-dot" aria-hidden="true"></span>
                <p className="timeline-date">2026. 10 (예정)</p>
                <h3>모델하우스 그랜드 오픈</h3>
                <p>84A·102 타입 유니트 공개. 관심고객 대상 프라이빗 사전 관람회를 오픈 3일 전 진행합니다.</p>
              </li>
              <li className="timeline-item reveal reveal-delay-2">
                <span className="timeline-dot" aria-hidden="true"></span>
                <p className="timeline-date">2026. 11 (예정)</p>
                <h3>입주자 모집공고 & 청약 접수</h3>
                <p>특별공급 → 1순위 → 2순위 순 청약 접수. 청약홈을 통한 온라인 접수로 진행됩니다.</p>
              </li>
              <li className="timeline-item reveal reveal-delay-3">
                <span className="timeline-dot" aria-hidden="true"></span>
                <p className="timeline-date">2026. 12 (예정)</p>
                <h3>당첨자 발표 & 정당 계약</h3>
                <p>당첨자 발표 후 서류 검증을 거쳐 정당 계약 체결. 계약금 10% 정액제, 중도금 60% 대출 알선 예정.</p>
              </li>
              <li className="timeline-item reveal reveal-delay-3">
                <span className="timeline-dot" aria-hidden="true"></span>
                <p className="timeline-date">2028. 03 (예정)</p>
                <h3>입주 개시</h3>
                <p>사전 점검 행사 후 순차 입주. 입주 지원 센터 운영으로 이사 첫날까지 세심하게 함께합니다.</p>
              </li>
            </ol>
            <p className="schedule-note">
              ※ 상기 일정은 사업 추진 과정에서 변경될 수 있으며, 확정 내용은 입주자 모집공고문을 반드시 확인하시기 바랍니다.
            </p>
          </div>
        </section>

        {/* ======================= 관심고객 등록 ======================= */}
        <section className="register" id="t24-register">
          <div className="container register-layout">
            <div className="register-copy reveal">
              <span className="section-eyebrow">Registration</span>
              <h2 className="section-title">지금 등록하고<br /><em>프리미엄을 먼저 만나세요</em></h2>
              <p className="section-desc">관심고객 등록은 청약 자격과 무관하며, 비용이 발생하지 않습니다.</p>
              <ul className="benefit">
                <li><span className="check" aria-hidden="true">✓</span>모델하우스 프라이빗 사전 관람회 우선 초청</li>
                <li><span className="check" aria-hidden="true">✓</span>모집공고·청약 일정 1:1 문자 안내 서비스</li>
                <li><span className="check" aria-hidden="true">✓</span>희망 평형 기반 맞춤 분양 상담 예약</li>
                <li><span className="check" aria-hidden="true">✓</span>등록 고객 한정 런칭 기념 사은품 증정</li>
              </ul>
            </div>
            <form className="register-form reveal reveal-delay-1" onSubmit={onSubmit} noValidate>
              <h3>관심고객 등록</h3>
              <p className="form-sub">남겨주신 정보는 분양 안내 목적으로만 사용됩니다.</p>
              <div className="field">
                <label htmlFor="t24-regName">성함<span className="req" aria-hidden="true">*</span></label>
                <input type="text" id="t24-regName" name="name" placeholder="홍길동" autoComplete="name" required value={regName} onChange={(e) => setRegName(e.target.value)} />
              </div>
              <div className="field">
                <label htmlFor="t24-regPhone">연락처<span className="req" aria-hidden="true">*</span></label>
                <input type="tel" id="t24-regPhone" name="phone" placeholder="010-0000-0000" autoComplete="tel" inputMode="numeric" required value={regPhone} onChange={onPhoneChange} />
              </div>
              <div className="field">
                <label htmlFor="t24-regType">희망 평형</label>
                <select id="t24-regType" name="unitType" value={regType} onChange={(e) => setRegType(e.target.value)}>
                  <option value="">선택해 주세요</option>
                  <option value="84A">84A — 전용 84.92㎡ (약 34PY)</option>
                  <option value="84B">84B — 전용 84.87㎡ (약 34PY)</option>
                  <option value="102">102 — 전용 102.35㎡ (약 41PY)</option>
                  <option value="115">115 — 전용 115.68㎡ (약 46PY)</option>
                  <option value="미정">아직 결정하지 못했어요</option>
                </select>
              </div>
              <label className="agree">
                <input type="checkbox" checked={regAgree} onChange={(e) => setRegAgree(e.target.checked)} required />
                <span>[필수] <a href="#t24-register" onClick={(e) => e.preventDefault()}>개인정보 수집·이용</a>에 동의합니다. 수집 항목: 성함, 연락처, 희망 평형 / 보유 기간: 분양 완료 시까지 / 동의를 거부할 수 있으나 등록이 제한됩니다.</span>
              </label>
              <button type="submit" className="submit-btn">관심고객 등록 완료하기</button>
              {formMsg && (
                <p className={`form-msg ${formMsg.type}`} role="status" aria-live="polite">{formMsg.text}</p>
              )}
            </form>
          </div>
        </section>

        {/* ======================= FAQ ======================= */}
        <section className="faq" id="t24-faq">
          <div className="container">
            <div className="section-head center reveal">
              <span className="section-eyebrow">FAQ</span>
              <h2 className="section-title">자주 묻는 질문</h2>
              <p className="section-desc">더 궁금하신 내용은 분양 문의 대표번호 1800-2028로 연락해 주세요.</p>
            </div>
            <div className="faq-list">
              {FAQS.map((item, i) => {
                const isOpen = openFaq === i
                return (
                  <div className={`faq-item reveal${isOpen ? ' is-open' : ''}`} key={i}>
                    <button className="faq-q" aria-expanded={isOpen} onClick={() => toggleFaq(i)}>
                      <span><span className="q-mark" aria-hidden="true">Q.</span>{item.q}</span>
                      <span className="chev" aria-hidden="true"><svg viewBox="0 0 12 8" fill="none"><path d="M1 1l5 5 5-5" stroke="#d4af6a" strokeWidth="1.8" strokeLinecap="round" /></svg></span>
                    </button>
                    <div
                      className="faq-a"
                      ref={(el) => { faqRefs.current[i] = el }}
                      style={{ maxHeight: isOpen ? `${faqRefs.current[i]?.scrollHeight ?? 400}px` : '0px' }}
                    >
                      <p className="faq-a-inner">{item.a}</p>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </section>
      </main>

      {/* ======================= 푸터 ======================= */}
      <footer className="site-footer">
        <div className="container">
          <div className="footer-top">
            <div className="footer-brand">
              <span className="brand-name">센트라움 <em>더 클래스</em></span>
              <p>숲과 도시가 만나는 자리, 1,286세대 하이엔드 레지던스. 센트라움 더 클래스가 주거의 새로운 기준을 제시합니다.</p>
            </div>
            <div className="footer-col">
              <h4>PROJECT</h4>
              <ul>
                <li><strong>시행</strong> · 주식회사 센트라움개발</li>
                <li><strong>시공</strong> · 한백건설 주식회사</li>
                <li><strong>신탁</strong> · 한빛자산신탁 주식회사</li>
                <li><strong>분양대행</strong> · (주)클래스파트너스</li>
              </ul>
            </div>
            <div className="footer-col">
              <h4>분양 문의</h4>
              <p className="footer-tel">1800-2028</p>
              <p className="footer-tel-sub">상담 시간 10:00 ~ 18:00 (연중무휴) · 홍보관 방문은 사전 예약제로 운영됩니다.</p>
            </div>
          </div>
          <div className="footer-bottom">
            <p className="footer-legal">
              본 홈페이지에 사용된 이미지와 일러스트는 소비자의 이해를 돕기 위해 제작된 것으로 실제와 차이가 있을 수 있습니다.
              단지 규모·평면·일정·옵션 등은 사업 계획 및 인허가 과정에서 변경될 수 있으며, 계약 체결 전 입주자 모집공고문을 반드시 확인하시기 바랍니다.
            </p>
            <p>© 2026 CENTRAUM THE CLASS. All rights reserved.</p>
          </div>
        </div>
      </footer>

      <a href="#t24-register" className="floating-cta" onClick={(e) => scrollToId(e, '#t24-register')}>📋 관심고객 등록</a>
    </div>
  )
}
