// 초록걸음 재단 랜딩 / 환경 비영리단체 후원 캠페인 템플릿 / 메인 컬러: 웜 그린 #2f6b3f + 어스톤(베이지·테라코타·샌드)
import { useEffect, useRef, useState } from 'react'

export const meta = {
  id: '30',
  name: '초록걸음 후원 캠페인',
  brand: '초록걸음 재단',
  category: '교육·이벤트',
  color: 'linear-gradient(135deg, #2f6b3f 0%, #559a66 55%, #c96f4a 100%)',
  concept: '웜 그린과 어스톤, 자연 모티프 라인 일러스트로 신뢰를 쌓는 환경 비영리 후원 랜딩',
}

/* ===================== 아이콘 헬퍼 ===================== */
function IconCheck({ size = 15 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M20 6 9 17l-5-5" />
    </svg>
  )
}

function IconLeaf({ size = 30, strokeWidth = 1.8 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 22v-7" />
      <path d="M12 15c-4.5 0-7-2.8-7-7 0-2 .5-3.5 1.5-5C8 5.5 12 8 12 15z" />
      <path d="M12 15c4.5 0 7-2.8 7-7 0-2-.5-3.5-1.5-5C16 5.5 12 8 12 15z" />
    </svg>
  )
}

function IconWave({ size = 30, strokeWidth = 1.8, rows = 2 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {rows >= 3 && <path d="M2 7q2.5-3 5 0t5 0 5 0 5 0" />}
      <path d="M2 12q2.5-3 5 0t5 0 5 0 5 0" />
      <path d="M2 17q2.5-3 5 0t5 0 5 0 5 0" />
    </svg>
  )
}

function BrandMark({ inverted = false }) {
  return (
    <svg width="34" height="34" viewBox="0 0 34 34" fill="none" aria-hidden="true">
      <circle cx="17" cy="17" r="16" fill={inverted ? '#fffdf8' : '#2f6b3f'} />
      <path d="M17 26c0-7 2.5-12 8-15-1 7-3 12-8 15z" fill={inverted ? '#2f6b3f' : '#fffdf8'} />
      <path d="M17 26c0-6-2-10.5-6.5-13 .8 6 2.6 10.3 6.5 13z" fill={inverted ? '#559a66' : '#cfe3c6'} />
      <path d="M17 26v3" stroke={inverted ? '#2f6b3f' : '#fffdf8'} strokeWidth="2" strokeLinecap="round" />
    </svg>
  )
}

/* ===================== 카운트업 ===================== */
function CountUp({ target, decimals = 0 }) {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const fmt = (v) =>
      v.toLocaleString('ko-KR', { minimumFractionDigits: decimals, maximumFractionDigits: decimals })

    if (reduced || !('IntersectionObserver' in window)) {
      el.textContent = fmt(target)
      return
    }

    let rafId = null
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return
          io.unobserve(el)
          const duration = 1900
          let start = null
          const step = (ts) => {
            if (start === null) start = ts
            const p = Math.min((ts - start) / duration, 1)
            const eased = 1 - Math.pow(1 - p, 3) /* easeOutCubic */
            el.textContent = fmt(target * eased)
            if (p < 1) rafId = requestAnimationFrame(step)
          }
          rafId = requestAnimationFrame(step)
        })
      },
      { threshold: 0.5 }
    )
    io.observe(el)

    return () => {
      io.disconnect()
      if (rafId) cancelAnimationFrame(rafId)
    }
  }, [target, decimals])

  return <span ref={ref}>0</span>
}

/* ===================== 콘텐츠 데이터 ===================== */
const NAV_LINKS = [
  { id: 'mission', label: '우리의 일' },
  { id: 'impact', label: '임팩트' },
  { id: 'stories', label: '현장 이야기' },
  { id: 'schedule', label: '연간 캠페인' },
  { id: 'faq', label: '자주 묻는 질문' },
]

const AMOUNT_OPTIONS = [
  { value: 10000, label: '1만원', sub: '나무 4그루' },
  { value: 30000, label: '3만원', sub: '해안 정화 1회' },
  { value: 50000, label: '5만원', sub: '생태 교실 1개월' },
]

const IMPACT_MAP = {
  10000: '나무 4그루를 심고 3년간 돌봅니다',
  30000: '해안 정화 활동 1회분 장비를 지원합니다',
  50000: '한 학급의 생태 교육 한 달 과정을 엽니다',
}

const FAQ_ITEMS = [
  {
    q: '기부금 영수증은 어떻게 받나요?',
    a: '후원 신청 시 주민등록번호를 등록하시면 별도 신청 없이 국세청 연말정산 간소화 서비스에 자동 반영됩니다. 종이 영수증이 필요하신 경우 후원자 마이페이지 또는 전화로 요청하시면 우편·이메일로 발송해 드립니다. 기부금은 연말정산 시 15%(1천만원 초과분은 30%) 세액공제를 받을 수 있습니다.',
  },
  {
    q: '정기 후원 해지는 어떻게 하나요? 위약금이 있나요?',
    a: "위약금이나 최소 유지 기간은 전혀 없습니다. 전화(02-1234-5678), 카카오톡 채널, 홈페이지 마이페이지 중 편한 방법으로 신청하시면 접수 즉시 처리되며, 다음 출금일부터 결제가 중단됩니다. 해지 사유를 묻는 절차도 생략할 수 있으니 부담 갖지 마세요. 잠시 쉬어가고 싶으시다면 최대 6개월 '후원 일시정지'도 가능합니다.",
  },
  {
    q: '후원금 사용 내역은 어디서 확인할 수 있나요?',
    a: "매 분기 이메일 리포트로 사업별 집행 내역을 보내드리며, 연 1회 외부 회계법인 감사보고서 전문을 홈페이지 '투명 공시' 메뉴에 게시합니다. 국세청 공익법인 결산서류 공시 시스템에서도 열람하실 수 있습니다. 12월 연차 보고회에서는 후원자가 직접 질의응답에 참여할 수 있습니다.",
  },
  {
    q: '결제일과 결제 수단을 바꿀 수 있나요?',
    a: '네, 언제든 가능합니다. 출금일은 매월 5일·15일·25일 중 선택할 수 있고, 결제 수단은 신용카드, 계좌 자동이체(CMS), 휴대폰 결제를 지원합니다. 변경 신청은 마이페이지에서 직접 하시거나 전화 한 통이면 다음 결제 회차부터 적용됩니다.',
  },
  {
    q: '현장 활동에 직접 참여하고 싶어요. 후원자가 아니어도 되나요?',
    a: '해안 정화·식목 행사 등 대부분의 시민 참여 프로그램은 후원 여부와 관계없이 누구나 신청할 수 있습니다. 다만 모집 인원이 제한된 프로그램(어린이 캠프, 시민 과학자 워크숍 등)은 정기 후원자에게 1주일 먼저 신청 기회가 열립니다. 참가비는 전 프로그램 무료이며, 안전 보험은 재단이 가입합니다.',
  },
  {
    q: '기업·단체 후원이나 자원봉사 협약도 가능한가요?',
    a: '가능합니다. 임직원 봉사활동 연계, ESG 캠페인 공동 기획, 지정 기탁(특정 사업 지정 후원) 등 다양한 형태로 협력하고 있습니다. 파트너십 제안은 partner@greensteps.or.kr 로 보내주시면 담당 활동가가 3영업일 내에 회신드립니다. 법인 기부금 역시 손금산입 처리가 가능합니다.',
  },
]

const TIMELINE = [
  {
    month: '3월 — 4월',
    title: '봄 식목 대행진 "천 개의 뿌리"',
    desc: '강원 고성·경북 울진 식재지에서 후원자 가족과 함께하는 식수 행사. 내 이름표를 단 나무를 직접 심습니다.',
    icon: 'leaf',
  },
  {
    month: '5월 — 6월',
    title: '서해안 릴레이 정화 캠페인',
    desc: '신안부터 태안까지 6주간 이어지는 릴레이 해안 정화. 수거 데이터는 실시간 대시보드로 공개됩니다.',
    icon: 'wave',
  },
  {
    month: '7월 — 8월',
    title: '어린이 초록 캠프 & 야간 생태 탐사',
    desc: '후원자 자녀 우선 모집. 반딧불이 서식지에서 1박 2일, 여름밤의 생태계를 관찰합니다.',
    icon: 'sun',
  },
  {
    month: '9월 — 10월',
    title: '가을 숲 모니터링 & 시민 과학자 워크숍',
    desc: '식재지 활착률 조사에 시민 과학자로 참여하세요. 조사 방법 교육부터 데이터 입력까지 함께합니다.',
    icon: 'book',
  },
  {
    month: '11월 — 12월',
    title: '연차 보고회 "올해의 걸음"',
    desc: '1년의 성과와 재정을 후원자 앞에서 직접 보고합니다. 온라인 생중계와 질의응답이 함께 진행됩니다.',
    icon: 'people',
  },
]

const VOICES = [
  {
    text: '첫 아이가 태어난 달부터 월 3만원씩 후원했어요. 매년 4월에 오는 활착률 리포트를 아이 성장앨범 옆에 같이 모아둡니다. 아이와 나무가 같이 크는 기분이에요. 내년 봄엔 고성 식재지에 가족 식수 행사로 직접 가보려고요.',
    initial: '지',
    name: '김지원 님',
    role: '정기 후원 6년차 · 서울',
    avatarClass: 'a1',
  },
  {
    text: "여러 단체를 비교하다가 재정보고서를 항목별로 다 공개하는 걸 보고 결정했습니다. 어디에 얼마가 쓰였는지 원 단위까지 나와요. 회사 동료 넷을 데려왔는데, 이제 저희 팀 이름으로 '팀 숲' 명패가 고성에 하나 있습니다.",
    initial: '태',
    name: '박태준 님',
    role: '정기 후원 3년차 · 대전',
    avatarClass: 'a2',
  },
  {
    text: '은퇴하고 시작한 해안 정화 봉사가 후원으로 이어졌어요. 현장에서 활동가들이 일하는 걸 직접 보면 이 단체가 돈을 어떻게 쓰는지 설명이 필요 없습니다. 몸이 힘들어진 뒤로는 월 1만원으로 계속 함께 걷는 중입니다.',
    initial: '순',
    name: '정순애 님',
    role: '정기 후원 8년차 · 목포',
    avatarClass: 'a3',
  },
]

/* ===================== 타임라인 아이콘 ===================== */
function TlIcon({ kind }) {
  const common = {
    width: 18, height: 18, viewBox: '0 0 24 24', fill: 'none',
    stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round',
  }
  if (kind === 'leaf') return <IconLeaf size={18} strokeWidth={2} />
  if (kind === 'wave') return <IconWave size={18} strokeWidth={2} />
  if (kind === 'sun') {
    return (
      <svg {...common} aria-hidden="true">
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v3M12 19v3M2 12h3M19 12h3" />
      </svg>
    )
  }
  if (kind === 'book') {
    return (
      <svg {...common} aria-hidden="true">
        <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
        <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
      </svg>
    )
  }
  return (
    <svg {...common} aria-hidden="true">
      <path d="M17 21v-2a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v2" />
      <circle cx="10" cy="7" r="4" />
    </svg>
  )
}

/* ===================== 메인 컴포넌트 ===================== */
export default function T30Nonprofit() {
  const rootRef = useRef(null)
  const customInputRef = useRef(null)

  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [openFaq, setOpenFaq] = useState(-1)

  const [donType, setDonType] = useState('monthly') /* 'monthly' | 'once' */
  const [selectedAmount, setSelectedAmount] = useState(10000) /* number | 'custom' */
  const [customValue, setCustomValue] = useState('')

  const donationAmount =
    selectedAmount === 'custom'
      ? parseInt(customValue.replace(/[^\d]/g, ''), 10) || 0
      : selectedAmount

  /* 내비게이션 스크롤 배경 */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  /* 모바일 메뉴 열림 시 배경 스크롤 잠금 + ESC 닫기 */
  useEffect(() => {
    if (!menuOpen) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e) => {
      if (e.key === 'Escape') setMenuOpen(false)
    }
    document.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prevOverflow
      document.removeEventListener('keydown', onKey)
    }
  }, [menuOpen])

  /* 스크롤 등장 애니메이션 */
  useEffect(() => {
    const root = rootRef.current
    if (!root) return
    const els = root.querySelectorAll('.reveal')
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (reduced || !('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('visible'))
      return
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
            io.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  /* 직접 입력 선택 시 입력창 포커스 */
  useEffect(() => {
    if (selectedAmount === 'custom' && customInputRef.current) {
      customInputRef.current.focus()
    }
  }, [selectedAmount])

  /* 부드러운 앵커 스크롤 */
  const scrollToSection = (e, id) => {
    e.preventDefault()
    setMenuOpen(false)
    const el = document.getElementById(`t30-${id}`)
    if (!el) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' })
  }

  /* 후원 문구 계산 */
  const describeImpact = (amount) => {
    const prefix = donType === 'monthly' ? '매월 ' : ''
    if (IMPACT_MAP[amount]) return prefix + IMPACT_MAP[amount]
    if (amount >= 1000) {
      const trees = Math.max(1, Math.floor(amount / 2500))
      return `${prefix}어린나무 약 ${trees.toLocaleString('ko-KR')}그루를 심을 수 있습니다`
    }
    return '1,000원 이상부터 후원하실 수 있어요'
  }

  const ctaText =
    donationAmount < 1000
      ? '후원 금액을 입력해 주세요'
      : donType === 'monthly'
        ? `월 ${donationAmount.toLocaleString('ko-KR')}원 정기후원 시작하기`
        : `${donationAmount.toLocaleString('ko-KR')}원 일시후원 하기`

  const onCustomChange = (e) => {
    const digits = e.target.value.replace(/[^\d]/g, '').slice(0, 9)
    const num = digits ? parseInt(digits, 10) : 0
    setCustomValue(num ? num.toLocaleString('ko-KR') : '')
  }

  const onDonate = () => {
    if (donationAmount < 1000) {
      if (customInputRef.current) customInputRef.current.focus()
      return
    }
    const typeLabel = donType === 'monthly' ? '정기 후원(매월)' : '일시 후원'
    window.alert(
      `[데모] 후원 신청 정보\n\n유형: ${typeLabel}\n금액: ${donationAmount.toLocaleString('ko-KR')}원\n\n실제 서비스에서는 이 단계에서 결제 페이지로 이동합니다.`
    )
  }

  return (
    <div className="t30" ref={rootRef}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Gowun+Batang:wght@400;700&display=swap');

        .t30 {
          --green-900: #1d4229;
          --green-800: #275434;
          --green-700: #2f6b3f;
          --green-600: #3d7f4e;
          --green-500: #559a66;
          --green-100: #dcead9;
          --green-050: #eef4ea;
          --sand-050: #faf6ed;
          --sand-100: #f4ecdb;
          --sand-200: #e9dcc2;
          --terra-600: #b45a38;
          --terra-500: #c96f4a;
          --terra-100: #f4e0d5;
          --ink-900: #26221a;
          --ink-700: #4a443a;
          --ink-500: #6b6355;
          --white: #fffdf8;
          --radius-lg: 28px;
          --radius-md: 18px;
          --radius-sm: 12px;
          --shadow-soft: 0 10px 30px rgba(38, 34, 26, 0.08);
          --shadow-lift: 0 18px 44px rgba(38, 34, 26, 0.14);
          --font-body: "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont,
            system-ui, Roboto, "Helvetica Neue", "Segoe UI", "Apple SD Gothic Neo",
            "Noto Sans KR", "Malgun Gothic", sans-serif;
          --font-display: "Gowun Batang", "Pretendard Variable", Pretendard, serif;
          --ease-out: cubic-bezier(0.22, 1, 0.36, 1);

          font-family: var(--font-body);
          color: var(--ink-900);
          background: var(--sand-050);
          line-height: 1.7;
          overflow-x: hidden;
          word-break: keep-all;
        }

        .t30 *, .t30 *::before, .t30 *::after { margin: 0; padding: 0; box-sizing: border-box; }

        .t30 img, .t30 svg { max-width: 100%; display: block; }
        .t30 a { color: inherit; text-decoration: none; }
        .t30 button { font-family: inherit; cursor: pointer; border: none; background: none; color: inherit; }
        .t30 section[id], .t30 main[id] { scroll-margin-top: 84px; }

        .t30 .container { width: min(1160px, 100% - 48px); margin-inline: auto; }
        .t30 .section { padding: clamp(72px, 10vw, 128px) 0; position: relative; }

        .t30 .eyebrow {
          display: inline-flex; align-items: center; gap: 8px;
          font-size: 0.85rem; font-weight: 700; letter-spacing: 0.14em;
          color: var(--green-700); text-transform: uppercase; margin-bottom: 14px;
        }
        .t30 .eyebrow::before {
          content: ""; width: 26px; height: 2px;
          background: var(--terra-500); border-radius: 2px;
        }

        .t30 .section-title {
          font-family: var(--font-display);
          font-size: clamp(1.7rem, 3.6vw, 2.6rem);
          line-height: 1.35; color: var(--green-900); margin-bottom: 16px;
        }
        .t30 .section-lead {
          font-size: clamp(1rem, 1.6vw, 1.125rem);
          color: var(--ink-700); max-width: 620px;
        }

        /* ===================== 내비게이션 ===================== */
        .t30 .nav {
          position: fixed; inset: 0 0 auto 0; z-index: 100; padding: 18px 0;
          transition: background 0.35s ease, box-shadow 0.35s ease, padding 0.35s ease;
        }
        .t30 .nav.scrolled {
          background: rgba(255, 253, 248, 0.92);
          backdrop-filter: blur(12px); -webkit-backdrop-filter: blur(12px);
          box-shadow: 0 2px 20px rgba(38, 34, 26, 0.08);
          padding: 12px 0;
        }
        .t30 .nav-inner { display: flex; align-items: center; justify-content: space-between; gap: 24px; }
        .t30 .brand {
          display: flex; align-items: center; gap: 10px;
          font-weight: 800; font-size: 1.15rem; color: var(--green-900);
        }
        .t30 .brand svg { flex: none; }
        .t30 .nav-links { display: flex; align-items: center; gap: 30px; list-style: none; }
        .t30 .nav-links a {
          font-size: 0.95rem; font-weight: 600; color: var(--ink-700);
          position: relative; padding: 4px 0;
        }
        .t30 .nav-links a::after {
          content: ""; position: absolute; left: 0; bottom: -2px;
          width: 100%; height: 2px; background: var(--terra-500); border-radius: 2px;
          transform: scaleX(0); transform-origin: left;
          transition: transform 0.3s var(--ease-out);
        }
        .t30 .nav-links a:hover::after { transform: scaleX(1); }
        .t30 .nav-cta {
          background: var(--green-700); color: #fff !important;
          padding: 10px 22px; border-radius: 999px; font-weight: 700;
          transition: background 0.25s ease, transform 0.25s ease, box-shadow 0.25s ease;
        }
        .t30 .nav-cta:hover {
          background: var(--green-800); transform: translateY(-2px);
          box-shadow: 0 8px 20px rgba(47, 107, 63, 0.3);
        }
        .t30 .nav-cta::after { display: none; }

        .t30 .hamburger {
          display: none; flex-direction: column; justify-content: center; gap: 5px;
          width: 44px; height: 44px; align-items: center; border-radius: 12px;
          transition: background 0.2s ease;
        }
        .t30 .hamburger:hover { background: rgba(47, 107, 63, 0.08); }
        .t30 .hamburger span {
          display: block; width: 22px; height: 2px;
          background: var(--green-900); border-radius: 2px;
          transition: transform 0.3s var(--ease-out), opacity 0.2s ease;
        }
        .t30 .hamburger.open span:nth-child(1) { transform: translateY(7px) rotate(45deg); }
        .t30 .hamburger.open span:nth-child(2) { opacity: 0; }
        .t30 .hamburger.open span:nth-child(3) { transform: translateY(-7px) rotate(-45deg); }

        .t30 .mobile-menu {
          display: none; position: fixed; top: 0; right: 0;
          width: min(320px, 84vw); height: 100dvh;
          background: var(--white);
          box-shadow: -12px 0 40px rgba(38, 34, 26, 0.15);
          z-index: 99; padding: 96px 32px 40px;
          transform: translateX(105%);
          transition: transform 0.4s var(--ease-out);
        }
        .t30 .mobile-menu.open { transform: translateX(0); }
        .t30 .mobile-menu ul { list-style: none; display: grid; gap: 6px; }
        .t30 .mobile-menu a {
          display: block; padding: 14px 12px;
          font-size: 1.05rem; font-weight: 600; color: var(--ink-900);
          border-radius: 12px; transition: background 0.2s ease, color 0.2s ease;
        }
        .t30 .mobile-menu a:hover { background: var(--green-050); color: var(--green-800); }
        .t30 .mobile-menu .mobile-donate {
          margin-top: 20px; background: var(--green-700); color: #fff;
          text-align: center; border-radius: 999px; font-weight: 700;
        }
        .t30 .menu-backdrop {
          position: fixed; inset: 0; background: rgba(38, 34, 26, 0.4); z-index: 98;
          opacity: 0; pointer-events: none; transition: opacity 0.3s ease;
        }
        .t30 .menu-backdrop.show { opacity: 1; pointer-events: auto; }

        /* ===================== 히어로 ===================== */
        .t30 .hero {
          position: relative;
          padding: clamp(140px, 18vw, 200px) 0 0;
          background:
            radial-gradient(900px 480px at 85% -10%, rgba(201, 111, 74, 0.12), transparent 60%),
            linear-gradient(180deg, #f2ead8 0%, var(--sand-050) 70%);
          overflow: hidden;
        }
        .t30 .hero-grid {
          display: grid; grid-template-columns: 1.05fr 0.95fr;
          gap: clamp(32px, 5vw, 72px); align-items: center;
        }
        .t30 .hero-badge {
          display: inline-flex; align-items: center; gap: 8px;
          background: var(--white); border: 1px solid var(--sand-200);
          border-radius: 999px; padding: 8px 18px;
          font-size: 0.85rem; font-weight: 700; color: var(--green-800);
          box-shadow: var(--shadow-soft); margin-bottom: 22px;
        }
        .t30 .hero-badge .dot {
          width: 8px; height: 8px; border-radius: 50%;
          background: var(--terra-500);
          animation: t30-pulse 2s ease-in-out infinite;
        }
        @keyframes t30-pulse {
          0%, 100% { transform: scale(1); opacity: 1; }
          50% { transform: scale(1.5); opacity: 0.5; }
        }
        .t30 .hero h1 {
          font-family: var(--font-display);
          font-size: clamp(2.1rem, 5vw, 3.5rem);
          line-height: 1.3; color: var(--green-900); margin-bottom: 22px;
        }
        .t30 .hero h1 em { font-style: normal; color: var(--terra-600); position: relative; }
        .t30 .hero h1 em::after {
          content: ""; position: absolute; left: 0; bottom: 4px;
          width: 100%; height: 10px;
          background: rgba(201, 111, 74, 0.18); border-radius: 4px; z-index: -1;
        }
        .t30 .hero-lead {
          font-size: clamp(1rem, 1.8vw, 1.15rem);
          color: var(--ink-700); max-width: 480px; margin-bottom: 34px;
        }
        .t30 .hero-actions { display: flex; flex-wrap: wrap; gap: 14px; margin-bottom: 40px; }

        .t30 .btn {
          display: inline-flex; align-items: center; justify-content: center; gap: 10px;
          padding: 16px 32px; border-radius: 999px;
          font-size: 1rem; font-weight: 700;
          transition: transform 0.25s var(--ease-out), box-shadow 0.25s ease, background 0.25s ease;
        }
        .t30 .btn-primary {
          background: var(--green-700); color: #fff;
          box-shadow: 0 10px 24px rgba(47, 107, 63, 0.28);
        }
        .t30 .btn-primary:hover {
          background: var(--green-800); transform: translateY(-3px);
          box-shadow: 0 16px 32px rgba(47, 107, 63, 0.34);
        }
        .t30 .btn-ghost {
          background: var(--white); color: var(--green-800);
          border: 1.5px solid var(--sand-200);
        }
        .t30 .btn-ghost:hover {
          border-color: var(--green-600); transform: translateY(-3px);
          box-shadow: var(--shadow-soft);
        }

        .t30 .hero-trust {
          display: flex; flex-wrap: wrap; gap: 10px 26px;
          font-size: 0.88rem; color: var(--ink-500); font-weight: 600;
          list-style: none;
        }
        .t30 .hero-trust li { display: flex; align-items: center; gap: 7px; }
        .t30 .hero-trust svg { color: var(--green-600); }

        .t30 .hero-art { position: relative; }
        .t30 .hero-art svg { width: 100%; height: auto; }
        .t30 .leaf-float { animation: t30-floatY 5s ease-in-out infinite; transform-origin: center; }
        .t30 .leaf-float.d2 { animation-delay: 1.2s; }
        .t30 .leaf-float.d3 { animation-delay: 2.4s; }
        @keyframes t30-floatY {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-12px); }
        }
        .t30 .wave-divider { display: block; width: 100%; height: auto; margin-bottom: -1px; }

        /* ===================== 가치 / 프로그램 ===================== */
        .t30 .values { background: var(--white); }
        .t30 .card-grid {
          display: grid; grid-template-columns: repeat(4, 1fr);
          gap: 22px; margin-top: 48px;
        }
        .t30 .value-card {
          background: var(--sand-050); border: 1px solid var(--sand-200);
          border-radius: var(--radius-lg); padding: 34px 28px;
          transition: transform 0.3s var(--ease-out), box-shadow 0.3s ease, border-color 0.3s ease;
        }
        .t30 .value-card:hover {
          transform: translateY(-8px); box-shadow: var(--shadow-lift);
          border-color: var(--green-100);
        }
        .t30 .value-icon {
          width: 62px; height: 62px; border-radius: 20px;
          display: grid; place-items: center; margin-bottom: 20px;
          background: var(--green-050); color: var(--green-700);
          transition: transform 0.3s var(--ease-out);
        }
        .t30 .value-card:nth-child(even) .value-icon { background: var(--terra-100); color: var(--terra-600); }
        .t30 .value-card:hover .value-icon { transform: rotate(-6deg) scale(1.08); }
        .t30 .value-card h3 { font-size: 1.15rem; color: var(--green-900); margin-bottom: 10px; }
        .t30 .value-card p { font-size: 0.94rem; color: var(--ink-700); }
        .t30 .value-card .tag {
          display: inline-block; margin-top: 16px;
          font-size: 0.78rem; font-weight: 700; color: var(--green-700);
          background: var(--green-050); border-radius: 999px; padding: 4px 12px;
        }

        /* ===================== 임팩트 수치 ===================== */
        .t30 .impact {
          background: linear-gradient(160deg, var(--green-800), var(--green-700) 55%, #3a7a4a);
          color: #f2f7ee; overflow: hidden;
        }
        .t30 .impact::before {
          content: ""; position: absolute; inset: 0;
          background:
            radial-gradient(600px 300px at 10% 110%, rgba(255, 253, 248, 0.08), transparent 65%),
            radial-gradient(500px 260px at 95% -10%, rgba(201, 111, 74, 0.22), transparent 60%);
          pointer-events: none;
        }
        .t30 .impact .section-title { color: #fffdf8; }
        .t30 .impact .section-lead { color: #d8e6d2; }
        .t30 .impact .eyebrow { color: #bcd8b4; }

        .t30 .stat-grid {
          display: grid; grid-template-columns: repeat(4, 1fr);
          gap: 20px; margin-top: 52px; position: relative;
        }
        .t30 .stat-card {
          background: rgba(255, 253, 248, 0.07);
          border: 1px solid rgba(255, 253, 248, 0.16);
          border-radius: var(--radius-md); padding: 30px 24px; text-align: center;
          transition: transform 0.3s var(--ease-out), background 0.3s ease;
        }
        .t30 .stat-card:hover { transform: translateY(-6px); background: rgba(255, 253, 248, 0.12); }
        .t30 .stat-card > svg { margin: 0 auto 14px; color: #cfe3c6; }
        .t30 .stat-num {
          font-size: clamp(1.9rem, 3.4vw, 2.6rem);
          font-weight: 800; letter-spacing: -0.02em; color: #fffdf8;
          font-variant-numeric: tabular-nums; line-height: 1.2;
        }
        .t30 .stat-num .unit { font-size: 0.55em; font-weight: 700; margin-left: 2px; color: #cfe3c6; }
        .t30 .stat-label { margin-top: 8px; font-size: 0.92rem; color: #d8e6d2; font-weight: 600; }
        .t30 .stat-note {
          margin-top: 28px; font-size: 0.82rem; color: #b9d2b0;
          text-align: center; position: relative;
        }

        /* ===================== 활동 스토리 ===================== */
        .t30 .stories { background: var(--sand-050); }
        .t30 .story-list { display: grid; gap: 34px; margin-top: 52px; }
        .t30 .story-card {
          display: grid; grid-template-columns: 0.9fr 1.1fr;
          background: var(--white); border: 1px solid var(--sand-200);
          border-radius: var(--radius-lg); overflow: hidden;
          transition: transform 0.3s var(--ease-out), box-shadow 0.3s ease;
        }
        .t30 .story-card:hover { transform: translateY(-6px); box-shadow: var(--shadow-lift); }
        .t30 .story-card:nth-child(even) { grid-template-columns: 1.1fr 0.9fr; }
        .t30 .story-card:nth-child(even) .story-visual { order: 2; }
        .t30 .story-visual {
          position: relative; min-height: 260px;
          display: grid; place-items: center; padding: 24px;
        }
        .t30 .story-visual svg { width: min(320px, 88%); height: auto; }
        .t30 .sv-forest { background: linear-gradient(165deg, #e4eedd, #cfe3c6); }
        .t30 .sv-coast { background: linear-gradient(165deg, #ddeae9, #c4dcd8); }
        .t30 .sv-school { background: linear-gradient(165deg, #f4e6d4, #ecd7ba); }
        .t30 .story-body { padding: clamp(28px, 4vw, 48px); }
        .t30 .story-meta {
          display: flex; gap: 10px; align-items: center;
          font-size: 0.8rem; font-weight: 700; color: var(--terra-600);
          margin-bottom: 14px; letter-spacing: 0.06em;
        }
        .t30 .story-meta .line { width: 22px; height: 1.5px; background: var(--terra-500); }
        .t30 .story-body h3 {
          font-family: var(--font-display);
          font-size: clamp(1.25rem, 2.4vw, 1.6rem);
          color: var(--green-900); line-height: 1.4; margin-bottom: 14px;
        }
        .t30 .story-body > p { font-size: 0.96rem; color: var(--ink-700); margin-bottom: 20px; }
        .t30 .story-quote {
          border-left: 3px solid var(--green-600);
          background: var(--green-050);
          border-radius: 0 var(--radius-sm) var(--radius-sm) 0;
          padding: 16px 20px; font-size: 0.92rem; color: var(--green-900);
        }
        .t30 .story-quote footer {
          margin-top: 8px; font-size: 0.82rem; font-weight: 700; color: var(--green-700);
        }

        /* ===================== 후원자 후기 ===================== */
        .t30 .voices { background: var(--white); }
        .t30 .voice-grid {
          display: grid; grid-template-columns: repeat(3, 1fr);
          gap: 22px; margin-top: 48px;
        }
        .t30 .voice-card {
          background: var(--sand-050); border: 1px solid var(--sand-200);
          border-radius: var(--radius-lg); padding: 32px 28px;
          display: flex; flex-direction: column; gap: 18px;
          transition: transform 0.3s var(--ease-out), box-shadow 0.3s ease;
        }
        .t30 .voice-card:hover { transform: translateY(-8px); box-shadow: var(--shadow-lift); }
        .t30 .voice-card .quote-mark {
          font-family: var(--font-display);
          font-size: 2.6rem; line-height: 1; color: var(--terra-500);
        }
        .t30 .voice-card p { font-size: 0.95rem; color: var(--ink-700); flex: 1; }
        .t30 .voice-person { display: flex; align-items: center; gap: 12px; }
        .t30 .voice-avatar {
          width: 46px; height: 46px; border-radius: 50%;
          display: grid; place-items: center;
          font-weight: 800; font-size: 0.95rem; color: #fff;
        }
        .t30 .voice-avatar.a1 { background: linear-gradient(135deg, var(--green-600), var(--green-800)); }
        .t30 .voice-avatar.a2 { background: linear-gradient(135deg, var(--terra-500), var(--terra-600)); }
        .t30 .voice-avatar.a3 { background: linear-gradient(135deg, #a9853c, #8a6a2a); }
        .t30 .voice-person strong { display: block; font-size: 0.92rem; color: var(--ink-900); }
        .t30 .voice-person span:not(.voice-avatar) { font-size: 0.8rem; color: var(--ink-500); }
        .t30 .voice-person .voice-avatar { font-size: 0.95rem; color: #fff; }

        /* ===================== 후원 CTA ===================== */
        .t30 .donate {
          background:
            radial-gradient(700px 380px at 12% 0%, rgba(85, 154, 102, 0.14), transparent 60%),
            var(--sand-100);
        }
        .t30 .donate-grid {
          display: grid; grid-template-columns: 1fr 1fr;
          gap: clamp(36px, 5vw, 72px); align-items: center;
        }
        .t30 .impact-hints { list-style: none; display: grid; gap: 14px; margin-top: 30px; }
        .t30 .impact-hints li {
          display: flex; align-items: flex-start; gap: 12px;
          font-size: 0.95rem; color: var(--ink-700);
        }
        .t30 .impact-hints svg { flex: none; margin-top: 3px; color: var(--green-700); }
        .t30 .impact-hints strong { color: var(--green-900); }

        .t30 .donate-panel {
          background: var(--white); border: 1px solid var(--sand-200);
          border-radius: var(--radius-lg);
          padding: clamp(28px, 4vw, 44px);
          box-shadow: var(--shadow-lift);
        }
        .t30 .donate-panel h3 {
          font-size: 1.25rem; color: var(--green-900);
          margin-bottom: 22px; text-align: center;
        }
        .t30 .type-toggle {
          display: grid; grid-template-columns: 1fr 1fr;
          background: var(--sand-100); border-radius: 999px; padding: 5px;
          margin-bottom: 24px; position: relative;
        }
        .t30 .type-btn {
          padding: 12px 10px; border-radius: 999px;
          font-size: 0.95rem; font-weight: 700; color: var(--ink-500);
          transition: color 0.25s ease, background 0.25s ease, box-shadow 0.25s ease;
        }
        .t30 .type-btn.active {
          background: var(--green-700); color: #fff;
          box-shadow: 0 6px 16px rgba(47, 107, 63, 0.3);
        }
        .t30 .amount-grid {
          display: grid; grid-template-columns: repeat(2, 1fr);
          gap: 12px; margin-bottom: 18px;
        }
        .t30 .amount-btn {
          border: 1.5px solid var(--sand-200); border-radius: var(--radius-sm);
          padding: 18px 10px; text-align: center;
          font-weight: 700; font-size: 1.02rem; color: var(--ink-700);
          background: var(--white);
          transition: border-color 0.2s ease, background 0.2s ease, color 0.2s ease, transform 0.2s var(--ease-out);
          position: relative;
        }
        .t30 .amount-btn small {
          display: block; font-size: 0.75rem; font-weight: 600;
          color: var(--ink-500); margin-top: 4px;
        }
        .t30 .amount-btn:hover { border-color: var(--green-500); transform: translateY(-2px); }
        .t30 .amount-btn.selected {
          border-color: var(--green-700); background: var(--green-050); color: var(--green-900);
        }
        .t30 .amount-btn.selected::after {
          content: ""; position: absolute; top: 10px; right: 10px;
          width: 18px; height: 18px; border-radius: 50%;
          background: var(--green-700) url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>') center/10px no-repeat;
        }
        .t30 .amount-btn.selected small { color: var(--green-700); }

        .t30 .custom-wrap {
          display: none; align-items: center; gap: 10px;
          border: 1.5px solid var(--green-700); border-radius: var(--radius-sm);
          background: var(--green-050); padding: 6px 16px; margin-bottom: 18px;
        }
        .t30 .custom-wrap.show { display: flex; }
        .t30 .custom-wrap input {
          flex: 1; min-width: 0; border: none; background: transparent;
          font: inherit; font-weight: 700; font-size: 1.05rem;
          color: var(--green-900); padding: 10px 0; outline: none; text-align: right;
        }
        .t30 .custom-wrap .won { font-weight: 700; color: var(--green-800); }
        .t30 .custom-wrap label { font-size: 0.85rem; font-weight: 600; color: var(--ink-500); flex: none; }

        .t30 .donate-impact-line {
          text-align: center; font-size: 0.88rem;
          color: var(--terra-600); font-weight: 600;
          min-height: 1.6em; margin-bottom: 18px;
        }
        .t30 .donate-cta {
          width: 100%; padding: 18px; border-radius: 999px;
          background: var(--terra-500); color: #fff;
          font-size: 1.08rem; font-weight: 800;
          box-shadow: 0 12px 28px rgba(201, 111, 74, 0.32);
          transition: background 0.25s ease, transform 0.25s var(--ease-out), box-shadow 0.25s ease;
        }
        .t30 .donate-cta:hover {
          background: var(--terra-600); transform: translateY(-3px);
          box-shadow: 0 18px 36px rgba(201, 111, 74, 0.38);
        }
        .t30 .donate-fineprint {
          margin-top: 16px; font-size: 0.78rem; color: var(--ink-500);
          text-align: center; line-height: 1.6;
        }

        /* ===================== 연간 일정 타임라인 ===================== */
        .t30 .timeline-section { background: var(--white); }
        .t30 .timeline {
          position: relative; margin-top: 56px; padding-left: 6px;
          display: grid; gap: 34px;
        }
        .t30 .timeline::before {
          content: ""; position: absolute;
          left: 25px; top: 8px; bottom: 8px; width: 2px;
          background: linear-gradient(180deg, var(--green-500), var(--terra-500));
          border-radius: 2px;
        }
        .t30 .tl-item {
          display: grid; grid-template-columns: 52px 1fr;
          gap: 20px; align-items: flex-start;
        }
        .t30 .tl-dot {
          width: 40px; height: 40px; border-radius: 50%;
          background: var(--white); border: 2px solid var(--green-600);
          display: grid; place-items: center; color: var(--green-700);
          position: relative; z-index: 1; margin-left: 6px;
          transition: transform 0.3s var(--ease-out), background 0.3s ease;
        }
        .t30 .tl-item:hover .tl-dot { transform: scale(1.15); background: var(--green-050); }
        .t30 .tl-content {
          background: var(--sand-050); border: 1px solid var(--sand-200);
          border-radius: var(--radius-md); padding: 22px 26px;
          transition: transform 0.3s var(--ease-out), box-shadow 0.3s ease;
        }
        .t30 .tl-item:hover .tl-content { transform: translateX(6px); box-shadow: var(--shadow-soft); }
        .t30 .tl-month {
          font-size: 0.8rem; font-weight: 800;
          color: var(--terra-600); letter-spacing: 0.1em;
        }
        .t30 .tl-content h3 { font-size: 1.08rem; color: var(--green-900); margin: 6px 0 6px; }
        .t30 .tl-content p { font-size: 0.92rem; color: var(--ink-700); }

        /* ===================== 투명성 ===================== */
        .t30 .transparency { background: var(--sand-050); }
        .t30 .trans-grid {
          display: grid; grid-template-columns: 1fr 1fr;
          gap: clamp(32px, 5vw, 64px); align-items: center; margin-top: 48px;
        }
        .t30 .donut-wrap { display: grid; place-items: center; }
        .t30 .donut-legend { list-style: none; display: grid; gap: 12px; }
        .t30 .donut-legend li {
          display: flex; align-items: center; gap: 14px;
          background: var(--white); border: 1px solid var(--sand-200);
          border-radius: var(--radius-sm); padding: 14px 18px; font-size: 0.94rem;
        }
        .t30 .donut-legend .swatch { width: 14px; height: 14px; border-radius: 4px; flex: none; }
        .t30 .donut-legend strong {
          margin-left: auto; color: var(--green-900);
          font-variant-numeric: tabular-nums;
        }
        .t30 .trans-note {
          margin-top: 26px; font-size: 0.85rem; color: var(--ink-500);
          display: flex; gap: 8px; align-items: flex-start;
        }
        .t30 .trans-note svg { flex: none; margin-top: 3px; color: var(--green-700); }

        /* ===================== FAQ ===================== */
        .t30 .faq { background: var(--white); }
        .t30 .faq-list { max-width: 780px; margin: 48px auto 0; display: grid; gap: 14px; }
        .t30 .faq-item {
          border: 1px solid var(--sand-200); border-radius: var(--radius-md);
          background: var(--sand-050); overflow: hidden;
          transition: border-color 0.25s ease, box-shadow 0.25s ease;
        }
        .t30 .faq-item.open { border-color: var(--green-500); box-shadow: var(--shadow-soft); }
        .t30 .faq-q {
          width: 100%; display: flex; align-items: center;
          justify-content: space-between; gap: 16px; text-align: left;
          padding: 20px 24px; font-size: 1rem; font-weight: 700; color: var(--ink-900);
        }
        .t30 .faq-q .chev {
          flex: none; width: 28px; height: 28px; border-radius: 50%;
          background: var(--green-050); display: grid; place-items: center;
          color: var(--green-700);
          transition: transform 0.35s var(--ease-out), background 0.25s ease;
        }
        .t30 .faq-item.open .faq-q .chev {
          transform: rotate(180deg); background: var(--green-700); color: #fff;
        }
        .t30 .faq-a {
          display: grid; grid-template-rows: 0fr;
          transition: grid-template-rows 0.45s var(--ease-out);
        }
        .t30 .faq-item.open .faq-a { grid-template-rows: 1fr; }
        .t30 .faq-a-clip { overflow: hidden; min-height: 0; }
        .t30 .faq-a-inner { padding: 0 24px 22px; font-size: 0.94rem; color: var(--ink-700); }

        /* ===================== 푸터 ===================== */
        .t30 .footer { background: var(--green-900); color: #cfe0c8; padding: 72px 0 40px; }
        .t30 .footer-grid {
          display: grid; grid-template-columns: 1.4fr 1fr 1fr;
          gap: 40px; margin-bottom: 48px;
        }
        .t30 .footer .brand { color: #fffdf8; margin-bottom: 18px; }
        .t30 .footer p { font-size: 0.88rem; line-height: 1.8; }
        .t30 .footer h4 {
          font-size: 0.85rem; letter-spacing: 0.12em; color: #9dbf93;
          margin-bottom: 16px; text-transform: uppercase;
        }
        .t30 .footer ul { list-style: none; display: grid; gap: 10px; font-size: 0.9rem; }
        .t30 .footer ul a { transition: color 0.2s ease; }
        .t30 .footer ul a:hover { color: #fffdf8; }
        .t30 .footer-info {
          border-top: 1px solid rgba(255, 253, 248, 0.14);
          padding-top: 28px; font-size: 0.78rem; color: #9dbf93; line-height: 1.9;
          display: flex; flex-wrap: wrap; gap: 8px 24px; justify-content: space-between;
        }

        /* ===================== 스크롤 등장 ===================== */
        .t30 .reveal {
          opacity: 0; transform: translateY(28px);
          transition: opacity 0.7s var(--ease-out), transform 0.7s var(--ease-out);
          transition-delay: var(--d, 0s);
        }
        .t30 .reveal.visible { opacity: 1; transform: none; }

        @media (prefers-reduced-motion: reduce) {
          .t30 *, .t30 *::before, .t30 *::after {
            animation-duration: 0.001s !important;
            animation-iteration-count: 1 !important;
            transition-duration: 0.001s !important;
          }
          .t30 .reveal { opacity: 1; transform: none; }
        }

        /* ===================== 반응형 ===================== */
        @media (max-width: 1024px) {
          .t30 .card-grid { grid-template-columns: repeat(2, 1fr); }
          .t30 .stat-grid { grid-template-columns: repeat(2, 1fr); }
          .t30 .hero-grid { grid-template-columns: 1fr; }
          .t30 .hero-art { max-width: 520px; margin: 0 auto; }
          .t30 .voice-grid { grid-template-columns: 1fr; max-width: 620px; margin-inline: auto; }
          .t30 .donate-grid { grid-template-columns: 1fr; }
          .t30 .trans-grid { grid-template-columns: 1fr; }
          .t30 .footer-grid { grid-template-columns: 1fr 1fr; }
        }

        @media (max-width: 768px) {
          .t30 .nav-links { display: none; }
          .t30 .hamburger { display: flex; }
          .t30 .mobile-menu { display: block; }
          .t30 .story-card,
          .t30 .story-card:nth-child(even) { grid-template-columns: 1fr; }
          .t30 .story-card:nth-child(even) .story-visual { order: 0; }
          .t30 .story-visual { min-height: 200px; }
        }

        @media (max-width: 480px) {
          .t30 .container { width: min(1160px, 100% - 40px); }
          .t30 .card-grid { grid-template-columns: 1fr; }
          .t30 .stat-grid { grid-template-columns: 1fr 1fr; gap: 14px; }
          .t30 .stat-card { padding: 22px 14px; }
          .t30 .amount-grid { grid-template-columns: 1fr 1fr; }
          .t30 .footer-grid { grid-template-columns: 1fr; }
          .t30 .hero-actions .btn { width: 100%; }
          .t30 .tl-item { grid-template-columns: 44px 1fr; gap: 14px; }
        }
      `}</style>

      {/* ===================== 내비게이션 ===================== */}
      <header>
        <nav className={`nav${scrolled ? ' scrolled' : ''}`} aria-label="주 메뉴">
          <div className="container nav-inner">
            <a href="#t30-top" className="brand" aria-label="초록걸음 재단 홈" onClick={(e) => scrollToSection(e, 'top')}>
              <BrandMark />
              초록걸음 재단
            </a>
            <ul className="nav-links">
              {NAV_LINKS.map((link) => (
                <li key={link.id}>
                  <a href={`#t30-${link.id}`} onClick={(e) => scrollToSection(e, link.id)}>{link.label}</a>
                </li>
              ))}
              <li>
                <a href="#t30-donate" className="nav-cta" onClick={(e) => scrollToSection(e, 'donate')}>후원하기</a>
              </li>
            </ul>
            <button
              type="button"
              className={`hamburger${menuOpen ? ' open' : ''}`}
              aria-label={menuOpen ? '메뉴 닫기' : '메뉴 열기'}
              aria-expanded={menuOpen}
              aria-controls="t30-mobile-menu"
              onClick={() => setMenuOpen((v) => !v)}
            >
              <span /><span /><span />
            </button>
          </div>
        </nav>
        <div
          className={`menu-backdrop${menuOpen ? ' show' : ''}`}
          aria-hidden="true"
          onClick={() => setMenuOpen(false)}
        />
        <div className={`mobile-menu${menuOpen ? ' open' : ''}`} id="t30-mobile-menu" aria-label="모바일 메뉴">
          <ul>
            {NAV_LINKS.map((link) => (
              <li key={link.id}>
                <a href={`#t30-${link.id}`} onClick={(e) => scrollToSection(e, link.id)}>{link.label}</a>
              </li>
            ))}
            <li>
              <a href="#t30-donate" className="mobile-donate" onClick={(e) => scrollToSection(e, 'donate')}>지금 후원하기</a>
            </li>
          </ul>
        </div>
      </header>

      <main id="t30-top">

        {/* ===================== 히어로 ===================== */}
        <section className="hero" aria-labelledby="t30-hero-title">
          <div className="container hero-grid">
            <div>
              <span className="hero-badge reveal"><span className="dot" />2026 봄, 스물세 번째 숲을 심습니다</span>
              <h1 id="t30-hero-title" className="reveal" style={{ '--d': '.08s' }}>
                당신의 만원이<br />
                <em>천 그루의 숲</em>이 되는 곳
              </h1>
              <p className="hero-lead reveal" style={{ '--d': '.16s' }}>
                초록걸음 재단은 2013년부터 훼손된 숲을 되살리고, 해안의 쓰레기를 걷어내고,
                아이들에게 자연을 가르쳐 왔습니다. 거창한 약속 대신, 매달 조금씩 나아가는
                꾸준한 걸음을 약속드립니다.
              </p>
              <div className="hero-actions reveal" style={{ '--d': '.24s' }}>
                <a href="#t30-donate" className="btn btn-primary" onClick={(e) => scrollToSection(e, 'donate')}>
                  월 1만원으로 함께하기
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
                </a>
                <a href="#t30-stories" className="btn btn-ghost" onClick={(e) => scrollToSection(e, 'stories')}>현장 이야기 보기</a>
              </div>
              <ul className="hero-trust reveal" style={{ '--d': '.32s' }}>
                <li><IconCheck />기획재정부 지정기부금단체</li>
                <li><IconCheck />연말정산 세액공제 가능</li>
                <li><IconCheck />매년 외부 회계감사 공개</li>
              </ul>
            </div>

            <div className="hero-art reveal" style={{ '--d': '.2s' }} aria-hidden="true">
              <svg viewBox="0 0 520 440" fill="none" role="img" aria-label="언덕 위 나무와 새, 태양이 있는 자연 일러스트">
                {/* 태양 */}
                <circle cx="410" cy="86" r="42" fill="#e9b96b" opacity="0.9" />
                <circle cx="410" cy="86" r="56" stroke="#e9b96b" strokeWidth="2" strokeDasharray="4 10" opacity="0.6" />
                {/* 뒷산 언덕 */}
                <path d="M0 330 Q130 240 260 300 T520 290 V440 H0 Z" fill="#cfe3c6" />
                <path d="M0 360 Q160 290 320 340 T520 330 V440 H0 Z" fill="#9cc48e" />
                <path d="M0 395 Q180 340 360 385 T520 375 V440 H0 Z" fill="#5f9a63" />
                {/* 큰 나무 */}
                <path d="M186 372 Q182 300 190 236" stroke="#7a5236" strokeWidth="14" strokeLinecap="round" />
                <path d="M190 300 Q160 280 148 252" stroke="#7a5236" strokeWidth="8" strokeLinecap="round" />
                <path d="M188 272 Q216 252 228 226" stroke="#7a5236" strokeWidth="8" strokeLinecap="round" />
                <ellipse cx="190" cy="196" rx="86" ry="72" fill="#3d7f4e" />
                <ellipse cx="132" cy="230" rx="48" ry="40" fill="#559a66" />
                <ellipse cx="248" cy="222" rx="52" ry="42" fill="#2f6b3f" />
                <circle cx="160" cy="180" r="7" fill="#e9b96b" />
                <circle cx="216" cy="164" r="6" fill="#e9b96b" />
                <circle cx="238" cy="206" r="6" fill="#c96f4a" />
                {/* 작은 묘목 */}
                <path d="M330 392 Q330 362 332 344" stroke="#7a5236" strokeWidth="6" strokeLinecap="round" />
                <ellipse cx="332" cy="330" rx="30" ry="26" fill="#559a66" />
                <ellipse cx="352" cy="346" rx="18" ry="14" fill="#3d7f4e" />
                {/* 물결 */}
                <path d="M40 424 q20 -10 40 0 t40 0 t40 0" stroke="#8fb9b0" strokeWidth="3" strokeLinecap="round" fill="none" opacity="0.8" />
                <path d="M380 420 q18 -9 36 0 t36 0" stroke="#8fb9b0" strokeWidth="3" strokeLinecap="round" fill="none" opacity="0.8" />
                {/* 새 */}
                <g className="leaf-float">
                  <path d="M300 96 q10 -12 22 -4 q10 -14 24 -6 q-12 22 -46 10 z" fill="#4a443a" />
                </g>
                <g className="leaf-float d2">
                  <path d="M96 130 q8 -9 17 -3 q8 -11 18 -5 q-9 17 -35 8 z" fill="#6b6355" />
                </g>
                {/* 떠다니는 잎사귀 */}
                <g className="leaf-float d3">
                  <path d="M424 210 q22 -18 44 -6 q-10 26 -44 6z" fill="#559a66" />
                  <path d="M428 208 q18 -8 34 -4" stroke="#2f6b3f" strokeWidth="1.6" strokeLinecap="round" />
                </g>
                <g className="leaf-float d2">
                  <path d="M64 300 q18 -16 38 -6 q-8 22 -38 6z" fill="#9cc48e" />
                </g>
              </svg>
            </div>
          </div>

          <svg className="wave-divider" viewBox="0 0 1440 90" preserveAspectRatio="none" aria-hidden="true">
            <path d="M0 50 C240 90 480 6 720 40 C960 74 1200 20 1440 55 L1440 90 L0 90 Z" fill="#fffdf8" />
          </svg>
        </section>

        {/* ===================== 우리의 일 ===================== */}
        <section className="section values" id="t30-mission" aria-labelledby="t30-mission-title">
          <div className="container">
            <span className="eyebrow reveal">OUR WORK</span>
            <h2 className="section-title reveal" id="t30-mission-title" style={{ '--d': '.06s' }}>
              천천히, 그러나 멈추지 않는<br />네 가지 걸음
            </h2>
            <p className="section-lead reveal" style={{ '--d': '.12s' }}>
              초록걸음의 모든 사업은 "10년 뒤에도 지속 가능한가"라는 질문에서 출발합니다.
              일회성 이벤트가 아니라, 지역과 함께 뿌리내리는 프로그램만 만듭니다.
            </p>

            <div className="card-grid">
              <article className="value-card reveal">
                <div className="value-icon" aria-hidden="true"><IconLeaf /></div>
                <h3>숲 되살리기</h3>
                <p>산불·개발로 훼손된 산림에 지역 자생 수종을 심습니다. 심고 끝이 아니라, 3년간 활착률을 추적 관리해 살아남는 숲을 만듭니다.</p>
                <span className="tag">강원 고성 · 경북 울진</span>
              </article>

              <article className="value-card reveal" style={{ '--d': '.1s' }}>
                <div className="value-icon" aria-hidden="true"><IconWave rows={3} /></div>
                <h3>바다 닦기</h3>
                <p>매월 넷째 주 토요일, 서해·남해 12개 해안에서 시민과 함께 해양 쓰레기를 수거하고 성분을 기록해 정책 제안 자료로 만듭니다.</p>
                <span className="tag">시민 정화단 1,800명</span>
              </article>

              <article className="value-card reveal" style={{ '--d': '.2s' }}>
                <div className="value-icon" aria-hidden="true">
                  <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
                    <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
                    <path d="M9 8h6M9 12h4" />
                  </svg>
                </div>
                <h3>초록 교실</h3>
                <p>도서 지역과 소규모 학교를 찾아가는 생태 교육. 아이들이 교과서가 아닌 흙과 갯벌에서 배우도록 1년 과정 커리큘럼을 운영합니다.</p>
                <span className="tag">연 64개 학급 · 무상 운영</span>
              </article>

              <article className="value-card reveal" style={{ '--d': '.3s' }}>
                <div className="value-icon" aria-hidden="true">
                  <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M5.6 18.4l2.1-2.1M16.3 7.7l2.1-2.1" />
                    <circle cx="12" cy="12" r="4" />
                  </svg>
                </div>
                <h3>기후 감시</h3>
                <p>전국 28곳에 시민 관측소를 두고 개화 시기·철새 도래일을 기록합니다. 12년치 데이터는 누구나 쓸 수 있게 전면 공개합니다.</p>
                <span className="tag">오픈 데이터 12년치</span>
              </article>
            </div>
          </div>
        </section>

        {/* ===================== 임팩트 수치 ===================== */}
        <section className="section impact" id="t30-impact" aria-labelledby="t30-impact-title">
          <div className="container">
            <span className="eyebrow reveal">IMPACT REPORT</span>
            <h2 className="section-title reveal" id="t30-impact-title" style={{ '--d': '.06s' }}>숫자로 남긴 13년의 걸음</h2>
            <p className="section-lead reveal" style={{ '--d': '.12s' }}>
              아래 수치는 2013년 창립부터 2025년 12월 결산까지, 외부 회계감사와
              현장 실측으로 검증된 누적 기록입니다.
            </p>

            <div className="stat-grid">
              <div className="stat-card reveal">
                <IconLeaf />
                <div className="stat-num"><CountUp target={284650} /><span className="unit">그루</span></div>
                <div className="stat-label">함께 심은 나무</div>
              </div>
              <div className="stat-card reveal" style={{ '--d': '.1s' }}>
                <IconWave />
                <div className="stat-num"><CountUp target={312.7} decimals={1} /><span className="unit">km</span></div>
                <div className="stat-label">정화한 해안선</div>
              </div>
              <div className="stat-card reveal" style={{ '--d': '.2s' }}>
                <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M17 21v-2a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v2" />
                  <circle cx="10" cy="7" r="4" />
                  <path d="M21 21v-2a4 4 0 0 0-3-3.87" />
                  <path d="M15 3.13a4 4 0 0 1 0 7.75" />
                </svg>
                <div className="stat-num"><CountUp target={18492} /><span className="unit">명</span></div>
                <div className="stat-label">함께하는 정기 후원자</div>
              </div>
              <div className="stat-card reveal" style={{ '--d': '.3s' }}>
                <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M17.5 19a4.5 4.5 0 1 0 0-9h-1.1A7 7 0 1 0 4 14.9" />
                  <path d="M12 12v9M9 18l3 3 3-3" />
                </svg>
                <div className="stat-num"><CountUp target={9340} /><span className="unit">tCO₂</span></div>
                <div className="stat-label">연간 탄소 흡수량 환산</div>
              </div>
            </div>
            <p className="stat-note reveal" style={{ '--d': '.2s' }}>* 탄소 흡수량은 국립산림과학원 수종별 흡수계수를 적용한 추정치입니다.</p>
          </div>
        </section>

        <svg className="wave-divider" viewBox="0 0 1440 80" preserveAspectRatio="none" aria-hidden="true" style={{ background: '#faf6ed', marginTop: '-1px' }}>
          <path d="M0 80 C240 20 480 70 720 40 C960 10 1200 60 1440 30 L1440 0 L0 0 Z" fill="#3a7a4a" />
        </svg>

        {/* ===================== 활동 스토리 ===================== */}
        <section className="section stories" id="t30-stories" aria-labelledby="t30-stories-title">
          <div className="container">
            <span className="eyebrow reveal">FIELD STORIES</span>
            <h2 className="section-title reveal" id="t30-stories-title" style={{ '--d': '.06s' }}>현장에서 보내온 이야기</h2>
            <p className="section-lead reveal" style={{ '--d': '.12s' }}>
              보고서의 숫자 뒤에는 사람이 있습니다. 활동가들이 직접 기록한
              올해의 현장을 전해드립니다.
            </p>

            <div className="story-list">
              <article className="story-card reveal">
                <div className="story-visual sv-forest" aria-hidden="true">
                  <svg viewBox="0 0 320 220" fill="none">
                    <path d="M0 190 Q80 150 160 175 T320 165 V220 H0 Z" fill="#3d7f4e" opacity="0.5" />
                    <path d="M110 178 V120" stroke="#7a5236" strokeWidth="8" strokeLinecap="round" />
                    <ellipse cx="110" cy="100" rx="42" ry="36" fill="#2f6b3f" />
                    <path d="M200 182 V145" stroke="#7a5236" strokeWidth="6" strokeLinecap="round" />
                    <ellipse cx="200" cy="130" rx="30" ry="26" fill="#559a66" />
                    <path d="M258 186 V162" stroke="#7a5236" strokeWidth="5" strokeLinecap="round" />
                    <ellipse cx="258" cy="150" rx="22" ry="19" fill="#3d7f4e" />
                    <circle cx="52" cy="60" r="20" fill="#e9b96b" opacity="0.9" />
                    <path d="M40 196 q10 -6 20 0 M70 202 q10 -6 20 0" stroke="#2f6b3f" strokeWidth="3" strokeLinecap="round" />
                    <path d="M150 70 q8 -10 18 -3 q8 -11 19 -4 q-10 18 -37 7z" fill="#4a443a" />
                  </svg>
                </div>
                <div className="story-body">
                  <div className="story-meta"><span className="line" />2026년 4월 · 강원 고성</div>
                  <h3>산불이 지나간 자리에, 4년 만에 새들이 돌아왔습니다</h3>
                  <p>
                    2022년 대형 산불로 잿더미가 된 고성 죽왕면 일대. 우리는 빨리 자라는 외래종 대신
                    소나무·굴참나무 등 자생 수종을 골라 심는 느린 길을 택했습니다. 올봄 모니터링에서
                    활착률 87%를 확인했고, 4년 만에 처음으로 박새 둥지 세 개를 발견했습니다.
                  </p>
                  <blockquote className="story-quote">
                    "새소리가 들린 날, 현장에 있던 주민 어르신이 우셨어요. 숲이 돌아온다는 건
                    마을의 시간이 돌아온다는 뜻이더라고요."
                    <footer>— 산림복원팀 김도현 활동가</footer>
                  </blockquote>
                </div>
              </article>

              <article className="story-card reveal">
                <div className="story-visual sv-coast" aria-hidden="true">
                  <svg viewBox="0 0 320 220" fill="none">
                    <path d="M0 150 q40 -14 80 0 t80 0 t80 0 t80 0 V220 H0 Z" fill="#5b9a90" opacity="0.55" />
                    <path d="M0 170 q40 -12 80 0 t80 0 t80 0 t80 0 V220 H0 Z" fill="#3d7f76" opacity="0.6" />
                    <path d="M20 120 q16 -8 32 0 M60 105 q14 -7 28 0" stroke="#8fb9b0" strokeWidth="3" strokeLinecap="round" />
                    <circle cx="250" cy="52" r="22" fill="#e9b96b" opacity="0.9" />
                    <path d="M120 140 l14 -30 14 30z" fill="#c96f4a" />
                    <rect x="130" y="108" width="8" height="10" rx="2" fill="#b45a38" />
                    <path d="M180 70 q7 -9 16 -3 q7 -10 17 -4 q-9 16 -33 7z" fill="#4a443a" />
                    <path d="M225 90 q6 -7 13 -2 q6 -8 14 -3 q-8 13 -27 5z" fill="#6b6355" />
                  </svg>
                </div>
                <div className="story-body">
                  <div className="story-meta"><span className="line" />2026년 5월 · 전남 신안</div>
                  <h3>2.4톤의 쓰레기, 그리고 다시 알을 낳은 흰물떼새</h3>
                  <p>
                    신안 임자도 대광해수욕장 북단은 폐어구가 쌓여 새들이 둥지를 틀지 못하던 곳이었습니다.
                    시민 정화단 140명이 세 차례에 걸쳐 2.4톤을 수거했고, 수거물 성분 기록은 해양수산부
                    어구 보증금제 확대 건의 자료로 제출됐습니다. 지난달, 그 모래밭에서 흰물떼새 알 두 개를 확인했습니다.
                  </p>
                  <blockquote className="story-quote">
                    "쓰레기를 줍는 일은 사실 자리를 비워주는 일이에요. 우리가 비켜나면
                    바다는 스스로 돌아옵니다."
                    <footer>— 해양보전팀 박서연 활동가</footer>
                  </blockquote>
                </div>
              </article>

              <article className="story-card reveal">
                <div className="story-visual sv-school" aria-hidden="true">
                  <svg viewBox="0 0 320 220" fill="none">
                    <path d="M0 185 Q90 155 180 175 T320 168 V220 H0 Z" fill="#c9a86a" opacity="0.5" />
                    <rect x="70" y="110" width="90" height="70" rx="6" fill="#fffdf8" />
                    <path d="M60 112 L115 76 L170 112 Z" fill="#c96f4a" />
                    <rect x="100" y="140" width="28" height="40" rx="3" fill="#8a6a2a" />
                    <rect x="82" y="124" width="14" height="14" rx="2" fill="#9cc48e" />
                    <rect x="134" y="124" width="14" height="14" rx="2" fill="#9cc48e" />
                    <path d="M225 180 V140" stroke="#7a5236" strokeWidth="6" strokeLinecap="round" />
                    <ellipse cx="225" cy="122" rx="32" ry="27" fill="#559a66" />
                    <circle cx="272" cy="58" r="18" fill="#e9b96b" opacity="0.9" />
                    <path d="M195 196 q8 -5 16 0 M240 200 q8 -5 16 0" stroke="#2f6b3f" strokeWidth="3" strokeLinecap="round" />
                  </svg>
                </div>
                <div className="story-body">
                  <div className="story-meta"><span className="line" />2026년 6월 · 인천 덕적도</div>
                  <h3>전교생 아홉 명의 학교에 갯벌 교실이 열렸습니다</h3>
                  <p>
                    덕적초등학교 아이들은 바다를 매일 보지만, 갯벌 생물의 이름을 배울 기회는 없었습니다.
                    초록 교실은 한 학기 동안 격주로 섬을 찾아 조간대 관찰 수업을 열었고, 아이들은 직접
                    만든 '덕적도 갯벌 도감'을 마을회관에 전시했습니다. 도감의 첫 페이지 제목은
                    "우리 동네 보물 지도"입니다.
                  </p>
                  <blockquote className="story-quote">
                    "아이들이 '칠게'와 '엽낭게'를 구분하기 시작하면, 그 갯벌은 이제
                    함부로 메울 수 없는 곳이 됩니다. 이름을 안다는 건 지키겠다는 약속이니까요."
                    <footer>— 환경교육팀 이하람 활동가</footer>
                  </blockquote>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* ===================== 후원자 후기 ===================== */}
        <section className="section voices" aria-labelledby="t30-voices-title">
          <div className="container">
            <span className="eyebrow reveal">SUPPORTERS</span>
            <h2 className="section-title reveal" id="t30-voices-title" style={{ '--d': '.06s' }}>먼저 걷고 있는 후원자들의 이야기</h2>

            <div className="voice-grid">
              {VOICES.map((voice, i) => (
                <article className="voice-card reveal" key={voice.name} style={{ '--d': `${i * 0.1}s` }}>
                  <span className="quote-mark" aria-hidden="true">"</span>
                  <p>{voice.text}</p>
                  <div className="voice-person">
                    <span className={`voice-avatar ${voice.avatarClass}`} aria-hidden="true">{voice.initial}</span>
                    <div>
                      <strong>{voice.name}</strong>
                      <span>{voice.role}</span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <svg className="wave-divider" viewBox="0 0 1440 80" preserveAspectRatio="none" aria-hidden="true" style={{ background: '#f4ecdb', marginTop: '-1px' }}>
          <path d="M0 0 C240 60 480 10 720 45 C960 80 1200 25 1440 55 L1440 0 Z" fill="#fffdf8" />
        </svg>

        {/* ===================== 후원 CTA ===================== */}
        <section className="section donate" id="t30-donate" aria-labelledby="t30-donate-title">
          <div className="container donate-grid">
            <div className="donate-copy">
              <span className="eyebrow reveal">JOIN US</span>
              <h2 className="section-title reveal" id="t30-donate-title" style={{ '--d': '.06s' }}>
                오늘, 첫 걸음을<br />함께 내디뎌 주세요
              </h2>
              <p className="section-lead reveal" style={{ '--d': '.12s' }}>
                후원금의 사용처는 매 분기 이메일 리포트와 홈페이지로 투명하게 보고드립니다.
                해지는 전화 한 통, 문자 한 건이면 즉시 처리됩니다.
              </p>
              <ul className="impact-hints">
                <li className="reveal" style={{ '--d': '.18s' }}>
                  <IconCheck size={18} />
                  <span><strong>월 10,000원</strong>이면 자생 수종 어린나무 4그루를 심고 3년간 돌볼 수 있습니다.</span>
                </li>
                <li className="reveal" style={{ '--d': '.24s' }}>
                  <IconCheck size={18} />
                  <span><strong>월 30,000원</strong>이면 해안 정화 활동 1회분의 수거·운반 장비를 지원합니다.</span>
                </li>
                <li className="reveal" style={{ '--d': '.3s' }}>
                  <IconCheck size={18} />
                  <span><strong>월 50,000원</strong>이면 도서 지역 한 학급의 생태 교육 한 달 과정을 엽니다.</span>
                </li>
              </ul>
            </div>

            <div className="donate-panel reveal" style={{ '--d': '.15s' }}>
              <h3>후원 방법 선택</h3>

              <div className="type-toggle" role="tablist" aria-label="후원 유형 선택">
                <button
                  type="button"
                  className={`type-btn${donType === 'monthly' ? ' active' : ''}`}
                  role="tab"
                  aria-selected={donType === 'monthly'}
                  onClick={() => setDonType('monthly')}
                >
                  정기 후원
                </button>
                <button
                  type="button"
                  className={`type-btn${donType === 'once' ? ' active' : ''}`}
                  role="tab"
                  aria-selected={donType === 'once'}
                  onClick={() => setDonType('once')}
                >
                  일시 후원
                </button>
              </div>

              <div className="amount-grid">
                {AMOUNT_OPTIONS.map((opt) => (
                  <button
                    type="button"
                    key={opt.value}
                    className={`amount-btn${selectedAmount === opt.value ? ' selected' : ''}`}
                    onClick={() => setSelectedAmount(opt.value)}
                  >
                    {donType === 'monthly' && <span className="amt-prefix">월 </span>}
                    {opt.label}
                    <small>{opt.sub}</small>
                  </button>
                ))}
                <button
                  type="button"
                  className={`amount-btn${selectedAmount === 'custom' ? ' selected' : ''}`}
                  onClick={() => setSelectedAmount('custom')}
                >
                  직접 입력
                  <small>원하는 금액으로</small>
                </button>
              </div>

              <div className={`custom-wrap${selectedAmount === 'custom' ? ' show' : ''}`}>
                <label htmlFor="t30-custom-amount">금액 입력</label>
                <input
                  type="text"
                  id="t30-custom-amount"
                  ref={customInputRef}
                  inputMode="numeric"
                  placeholder="20,000"
                  autoComplete="off"
                  aria-label="직접 입력 후원 금액(원)"
                  value={customValue}
                  onChange={onCustomChange}
                />
                <span className="won">원</span>
              </div>

              <p className="donate-impact-line" aria-live="polite">{describeImpact(donationAmount)}</p>

              <button type="button" className="donate-cta" onClick={onDonate}>{ctaText}</button>

              <p className="donate-fineprint">
                기부금 영수증 자동 발급 · 연말정산 세액공제(기부금의 15~30%) ·
                카드/계좌이체/휴대폰 결제 지원
              </p>
            </div>
          </div>
        </section>

        {/* ===================== 연간 캠페인 일정 ===================== */}
        <section className="section timeline-section" id="t30-schedule" aria-labelledby="t30-schedule-title">
          <div className="container">
            <span className="eyebrow reveal">2026 CALENDAR</span>
            <h2 className="section-title reveal" id="t30-schedule-title" style={{ '--d': '.06s' }}>올해 우리가 함께 걷는 길</h2>
            <p className="section-lead reveal" style={{ '--d': '.12s' }}>
              후원자는 모든 현장 프로그램에 우선 초대됩니다. 일정은 기상 상황에 따라
              조정될 수 있으며, 확정 안내는 매월 첫 주 뉴스레터로 보내드립니다.
            </p>

            <div className="timeline">
              {TIMELINE.map((item, i) => (
                <div className="tl-item reveal" key={item.month} style={{ '--d': `${i * 0.08}s` }}>
                  <div className="tl-dot" aria-hidden="true"><TlIcon kind={item.icon} /></div>
                  <div className="tl-content">
                    <span className="tl-month">{item.month}</span>
                    <h3>{item.title}</h3>
                    <p>{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ===================== 재정 투명성 ===================== */}
        <section className="section transparency" aria-labelledby="t30-trans-title">
          <div className="container">
            <span className="eyebrow reveal">TRANSPARENCY</span>
            <h2 className="section-title reveal" id="t30-trans-title" style={{ '--d': '.06s' }}>후원금은 이렇게 쓰입니다</h2>
            <p className="section-lead reveal" style={{ '--d': '.12s' }}>
              2025년 결산 기준. 초록걸음 재단은 매년 외부 회계법인의 감사를 받으며,
              감사보고서 전문과 기부금 활용 명세를 국세청 공시와 홈페이지에 공개합니다.
            </p>

            <div className="trans-grid">
              <div className="donut-wrap reveal" style={{ '--d': '.1s' }} aria-hidden="true">
                <svg width="280" height="280" viewBox="0 0 200 200" role="img" aria-label="후원금 사용 비율 도넛 차트">
                  <circle cx="100" cy="100" r="70" fill="none" stroke="#e9dcc2" strokeWidth="30" />
                  {/* 사업비 68% */}
                  <circle cx="100" cy="100" r="70" fill="none" stroke="#2f6b3f" strokeWidth="30"
                    strokeDasharray="299.1 440" strokeDashoffset="0" transform="rotate(-90 100 100)" strokeLinecap="butt" />
                  {/* 모금·홍보 14% */}
                  <circle cx="100" cy="100" r="70" fill="none" stroke="#559a66" strokeWidth="30"
                    strokeDasharray="61.6 440" strokeDashoffset="-299.1" transform="rotate(-90 100 100)" />
                  {/* 운영비 12% */}
                  <circle cx="100" cy="100" r="70" fill="none" stroke="#c96f4a" strokeWidth="30"
                    strokeDasharray="52.8 440" strokeDashoffset="-360.7" transform="rotate(-90 100 100)" />
                  {/* 적립 6% */}
                  <circle cx="100" cy="100" r="70" fill="none" stroke="#c9a86a" strokeWidth="30"
                    strokeDasharray="26.4 440" strokeDashoffset="-413.5" transform="rotate(-90 100 100)" />
                  <text x="100" y="94" textAnchor="middle" fontSize="26" fontWeight="800" fill="#1d4229" fontFamily="Pretendard Variable, sans-serif">68%</text>
                  <text x="100" y="116" textAnchor="middle" fontSize="11" fill="#4a443a" fontFamily="Pretendard Variable, sans-serif">현장 사업비</text>
                </svg>
              </div>

              <div>
                <ul className="donut-legend">
                  <li className="reveal"><span className="swatch" style={{ background: '#2f6b3f' }} />숲·바다·교육 현장 사업비 <strong>68%</strong></li>
                  <li className="reveal" style={{ '--d': '.08s' }}><span className="swatch" style={{ background: '#559a66' }} />모금·캠페인 및 후원자 소통 <strong>14%</strong></li>
                  <li className="reveal" style={{ '--d': '.16s' }}><span className="swatch" style={{ background: '#c96f4a' }} />인건비·운영비 <strong>12%</strong></li>
                  <li className="reveal" style={{ '--d': '.24s' }}><span className="swatch" style={{ background: '#c9a86a' }} />비상 대응 기금 적립 <strong>6%</strong></li>
                </ul>
                <p className="trans-note reveal" style={{ '--d': '.3s' }}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <circle cx="12" cy="12" r="10" />
                    <path d="M12 16v-4M12 8h.01" />
                  </svg>
                  비상 대응 기금은 대형 산불·기름 유출 등 긴급 재난 시 즉시 투입하기 위한 적립금으로, 이사회 의결 없이는 다른 용도로 사용할 수 없습니다.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ===================== FAQ ===================== */}
        <section className="section faq" id="t30-faq" aria-labelledby="t30-faq-title">
          <div className="container">
            <span className="eyebrow reveal">FAQ</span>
            <h2 className="section-title reveal" id="t30-faq-title" style={{ '--d': '.06s' }}>자주 묻는 질문</h2>
            <p className="section-lead reveal" style={{ '--d': '.12s' }}>
              더 궁금한 점은 후원자 전용 상담 전화(02-1234-5678, 평일 9~18시)나
              카카오톡 채널 '초록걸음'으로 언제든 물어보세요.
            </p>

            <div className="faq-list">
              {FAQ_ITEMS.map((item, i) => (
                <div className={`faq-item reveal${openFaq === i ? ' open' : ''}`} key={item.q} style={{ '--d': `${i * 0.06}s` }}>
                  <button
                    type="button"
                    className="faq-q"
                    aria-expanded={openFaq === i}
                    onClick={() => setOpenFaq(openFaq === i ? -1 : i)}
                  >
                    {item.q}
                    <span className="chev" aria-hidden="true">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M6 9l6 6 6-6" /></svg>
                    </span>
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
        <div className="container">
          <div className="footer-grid">
            <div>
              <a href="#t30-top" className="brand" onClick={(e) => scrollToSection(e, 'top')}>
                <BrandMark inverted />
                초록걸음 재단
              </a>
              <p>
                사단법인 초록걸음은 숲 복원, 해양 보전, 생태 교육을 통해
                다음 세대에게 건강한 자연을 물려주기 위해 2013년 설립된
                비영리 환경단체입니다.
              </p>
            </div>
            <div>
              <h4>바로가기</h4>
              <ul>
                <li><a href="#t30-mission" onClick={(e) => scrollToSection(e, 'mission')}>우리의 일</a></li>
                <li><a href="#t30-impact" onClick={(e) => scrollToSection(e, 'impact')}>임팩트 리포트</a></li>
                <li><a href="#t30-stories" onClick={(e) => scrollToSection(e, 'stories')}>현장 이야기</a></li>
                <li><a href="#t30-donate" onClick={(e) => scrollToSection(e, 'donate')}>후원하기</a></li>
                <li><a href="#t30-faq" onClick={(e) => scrollToSection(e, 'faq')}>자주 묻는 질문</a></li>
              </ul>
            </div>
            <div>
              <h4>문의</h4>
              <ul>
                <li>후원 상담 02-1234-5678 (평일 9~18시)</li>
                <li>이메일 hello@greensteps.or.kr</li>
                <li>파트너십 partner@greensteps.or.kr</li>
                <li>카카오톡 채널 @초록걸음</li>
              </ul>
            </div>
          </div>
          <div className="footer-info">
            <span>
              사단법인 초록걸음 · 이사장 한여름 · 고유번호 110-82-34567<br />
              서울특별시 마포구 성미산로 12길 34, 초록빌딩 3층 (04057)
            </span>
            <span>
              기획재정부 지정기부금단체 (지정번호 2014-152호)<br />
              © 2026 Green Steps Foundation. All rights reserved.
            </span>
          </div>
        </div>
      </footer>
    </div>
  )
}
