// 템플릿 18: 온빛내과 건강검진센터 — 내과/건강검진센터 랜딩페이지 / 메인 컬러: Clean Teal #0D9488 + White
import { useEffect, useRef, useState } from 'react'

export const meta = {
  id: '18',
  name: '메디컬 클리닉',
  brand: '온빛내과 건강검진센터',
  category: '의료',
  color: 'linear-gradient(135deg, #14B8A6 0%, #0F766E 100%)',
  concept: '클린 틸+화이트의 의료 신뢰 디자인 — 진료과목 아이콘 그리드, 검진 프로그램 3단 비교표, 전문의 프로필 중심의 내과/건강검진센터 랜딩',
}

/* ─────────────────────────────────────────────
   공용 아이콘 컴포넌트
   ───────────────────────────────────────────── */
const CheckMark = ({ size = 13 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="m5 13 4 4L19 7" />
  </svg>
)

const Included = () => (
  <span className="check" aria-label="포함"><CheckMark /></span>
)

const Optional = () => (
  <span className="check check--opt" aria-label="선택 추가">+</span>
)

const NotIncluded = () => (
  <span className="dash" aria-label="미포함">—</span>
)

const StarIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="m12 2 3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
  </svg>
)

const PhoneIcon = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" />
  </svg>
)

const ShieldIcon = ({ size = 18, check = false }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M12 2 3.5 6v6c0 5 3.6 8.4 8.5 10 4.9-1.6 8.5-5 8.5-10V6L12 2z" />
    {check && <path d="m9 12 2 2 4-4" />}
  </svg>
)

const MedalIcon = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <circle cx="12" cy="8" r="6" />
    <path d="M15.5 13 17 22l-5-3-5 3 1.5-9" />
  </svg>
)

const CrossMark = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M12 4v16M4 12h16" />
  </svg>
)

const ListCheck = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="m5 13 4 4L19 7" />
  </svg>
)

/* 십자 패턴 배경 */
const CrossPattern = ({ patternId, className, cell = 72, opacity = 0.14 }) => (
  <svg className={className} aria-hidden="true" width="100%" height="100%" preserveAspectRatio="none">
    <defs>
      <pattern id={patternId} width={cell} height={cell} patternUnits="userSpaceOnUse">
        <path
          d={'M' + cell / 2 + ' ' + (cell / 2 - 6) + 'v12M' + (cell / 2 - 6) + ' ' + cell / 2 + 'h12'}
          stroke="currentColor" strokeWidth="1.3" opacity={opacity} strokeLinecap="round"
        />
      </pattern>
    </defs>
    <rect width="100%" height="100%" fill={'url(#' + patternId + ')'} />
  </svg>
)

/* 의사 아바타 실루엣 (전공별 소품이 다른 인라인 SVG) */
const DoctorAvatar = ({ gradId, from, to, tool }) => (
  <svg width="200" height="180" viewBox="0 0 200 180" aria-hidden="true">
    <defs>
      <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor={from} />
        <stop offset="1" stopColor={to} />
      </linearGradient>
    </defs>
    <circle cx="100" cy="66" r="34" fill={'url(#' + gradId + ')'} />
    {tool === 'ecg' && (
      <path d="M100 62c-14 0-26 4-34 12 2-22 16-38 34-38s32 16 34 38c-8-8-20-12-34-12z" fill="#0F766E" opacity=".85" />
    )}
    <path d="M100 108c-38 0-58 22-62 52-1 8 4 14 12 14h100c8 0 13-6 12-14-4-30-24-52-62-52z" fill="#fff" stroke="#99E5DB" strokeWidth="2" />
    <path d="M100 108c-10 0-18 2-25 5l12 26 13-15 13 15 12-26c-7-3-15-5-25-5z" fill={'url(#' + gradId + ')'} opacity=".9" />
    <path d="M74 122c-3 10-4 20-4 30m56-30c3 10 4 20 4 30" stroke="#CCFBF1" strokeWidth="2.4" strokeLinecap="round" />
    {tool === 'stetho' && (
      <g>
        <path d="M86 128v14a14 14 0 0 0 28 0v-6" fill="none" stroke="#0F766E" strokeWidth="2.6" strokeLinecap="round" />
        <circle cx="114" cy="132" r="5" fill="none" stroke="#0F766E" strokeWidth="2.6" />
      </g>
    )}
    {tool === 'ecg' && (
      <path d="M82 138h10l4-8 5 14 5-10 3 4h9" fill="none" stroke="#0F766E" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
    )}
    {tool === 'pill' && (
      <g>
        <rect x="88" y="128" width="24" height="14" rx="7" fill="none" stroke="#0F766E" strokeWidth="2.6" transform="rotate(-30 100 135)" />
        <path d="m96 131 8 6" stroke="#0F766E" strokeWidth="2.6" strokeLinecap="round" />
      </g>
    )}
  </svg>
)

/* ─────────────────────────────────────────────
   숫자 카운트업 (IntersectionObserver + rAF)
   ───────────────────────────────────────────── */
function CountUp({ target, duration = 1500 }) {
  const ref = useRef(null)
  const [value, setValue] = useState(0)

  useEffect(() => {
    const el = ref.current
    if (!el) return undefined
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce || !('IntersectionObserver' in window)) {
      setValue(target)
      return undefined
    }
    let raf = 0
    const io = new IntersectionObserver((entries) => {
      if (!entries[0].isIntersecting) return
      io.disconnect()
      let start = null
      const ease = (t) => 1 - Math.pow(1 - t, 3)
      const frame = (ts) => {
        if (start === null) start = ts
        const p = Math.min((ts - start) / duration, 1)
        setValue(Math.round(target * ease(p)))
        if (p < 1) raf = requestAnimationFrame(frame)
      }
      raf = requestAnimationFrame(frame)
    }, { threshold: 0.5 })
    io.observe(el)
    return () => { io.disconnect(); cancelAnimationFrame(raf) }
  }, [target, duration])

  return <span ref={ref}>{value.toLocaleString('ko-KR')}</span>
}

/* ─────────────────────────────────────────────
   FAQ 아코디언 항목 (높이 트랜지션 + 리사이즈 대응)
   ───────────────────────────────────────────── */
function FaqItem({ question, answer, open, onToggle }) {
  const panelRef = useRef(null)
  const [maxH, setMaxH] = useState(0)

  useEffect(() => {
    const update = () => {
      setMaxH(open && panelRef.current ? panelRef.current.scrollHeight : 0)
    }
    update()
    window.addEventListener('resize', update)
    return () => window.removeEventListener('resize', update)
  }, [open])

  return (
    <div className={'faq' + (open ? ' is-open' : '')}>
      <button type="button" className="faq__q" aria-expanded={open} onClick={onToggle}>
        <span><span className="q-mark">Q.</span>{question}</span>
        <span className="faq__chevron" aria-hidden="true">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
            <path d="m6 9 6 6 6-6" />
          </svg>
        </span>
      </button>
      <div className="faq__a" ref={panelRef} style={{ maxHeight: maxH + 'px' }}>
        <p className="faq__a-inner">{answer}</p>
      </div>
    </div>
  )
}

/* ─────────────────────────────────────────────
   콘텐츠 데이터
   ───────────────────────────────────────────── */
const NAV_LINKS = [
  { id: 't18-departments', label: '진료과목' },
  { id: 't18-programs', label: '검진 프로그램' },
  { id: 't18-doctors', label: '의료진' },
  { id: 't18-reviews', label: '후기' },
  { id: 't18-location', label: '위치·시간' },
  { id: 't18-faq', label: '자주 묻는 질문' },
]

const DEPARTMENTS = [
  {
    name: '소화기내과',
    desc: '위·대장 내시경, 역류성 식도염, 위염·장염, 과민성 대장 증후군, 간·담도 질환',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M7 3v4a4 4 0 0 0 8 0V3" /><path d="M11 11v4a5 5 0 0 0 10 0v-1" /><circle cx="21" cy="11" r="2.4" />
      </svg>
    ),
  },
  {
    name: '순환기내과',
    desc: '고혈압, 이상지질혈증, 부정맥, 심전도·심장초음파 검사, 흉통·두근거림 클리닉',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M19.5 12.6 12 20l-7.5-7.4A5 5 0 1 1 12 6.3a5 5 0 1 1 7.5 6.3z" /><path d="M3.5 12h4l1.5-2.5 2 5 2-4 1 1.5h6.5" />
      </svg>
    ),
  },
  {
    name: '호흡기내과',
    desc: '감기·독감, 만성 기침, 천식, 만성폐쇄성폐질환(COPD), 폐기능 검사',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M9.5 3.5c-3 1.2-5 4.1-5 7.5 0 4.4 3.4 8 7.5 8s7.5-3.6 7.5-8c0-3.4-2-6.3-5-7.5" />
        <path d="M12 2v6m0 0-2.2-2.2M12 8l2.2-2.2M8.5 14h7M9.5 17h5" />
      </svg>
    ),
  },
  {
    name: '내분비내과',
    desc: '당뇨병, 갑상선 질환, 골다공증, 대사증후군, 갑상선 초음파·호르몬 검사',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="8.5" /><path d="M12 3.5v3M12 17.5v3M3.5 12h3M17.5 12h3" />
        <path d="M9 12a3 3 0 0 1 6 0 3 3 0 0 1-6 0z" />
      </svg>
    ),
  },
  {
    name: '만성질환 클리닉',
    desc: '고혈압·당뇨·고지혈증 통합 관리, 정기 처방과 합병증 추적 검사',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M15.5 4.5a4.5 4.5 0 0 1 0 9l-7-0.01a4.5 4.5 0 1 1 0-9z" transform="rotate(-45 12 9)" />
        <path d="m9.2 7.5 5.6 5.6" />
      </svg>
    ),
  },
  {
    name: '예방접종 클리닉',
    desc: '독감·폐렴구균·대상포진·A/B형 간염 등 성인 예방접종, 접종 전 항체 검사',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="m18 2 4 4-3.5 3.5-4-4L18 2zM13 7l-8.5 8.5L3 21l5.5-1.5L17 11M9 15l-2 2" />
      </svg>
    ),
  },
  {
    name: '소화기 초음파',
    desc: '복부(간·담낭·췌장·신장) 초음파, 갑상선·경동맥 초음파 정밀 판독',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="4" width="18" height="16" rx="2" />
        <path d="M3 9h18M8 13h.01M12 13h.01M16 13h.01M8 16.5h.01M12 16.5h.01" />
      </svg>
    ),
  },
  {
    name: '검진 후 관리',
    desc: '유소견 재검·상급병원 연계, 생활습관 처방, 1:1 결과 상담',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 21c4.5-2 8-5.5 8-10V5l-8-3-8 3v6c0 4.5 3.5 8 8 10z" /><path d="M12 8v5M12 16h.01" />
      </svg>
    ),
  },
]

/* 비교표 행: [항목명, 기본, 정밀, 프리미엄] — 1 포함 / 2 선택 / 0 미포함 */
const PROGRAM_ROWS = [
  ['기본 신체계측·혈압', 1, 1, 1],
  ['혈액검사 (간·신장·지질·혈당)', 1, 1, 1],
  ['소변·심전도 검사', 1, 1, 1],
  ['흉부 X-ray', 1, 1, 1],
  ['위내시경 (수면 선택 가능)', 2, 1, 1],
  ['복부 초음파', 0, 1, 1],
  ['갑상선·경동맥 초음파', 0, 2, 1],
  ['대장내시경 (수면)', 0, 2, 1],
  ['종양표지자 검사 (6종)', 0, 0, 1],
  ['심장초음파·동맥경화도 검사', 0, 0, 1],
  ['전문의 1:1 결과 상담', 1, 1, 1],
]

const CELL = { 0: <NotIncluded />, 1: <Included />, 2: <Optional /> }

const CARE_POINTS = [
  {
    num: 'POINT 01',
    title: '전문의가 직접 시행하는 내시경',
    desc: '위·대장 내시경은 소화기내시경 세부전문의가 처음부터 끝까지 직접 시행하고 판독합니다.',
    items: [
      '대장내시경 중 용종 발견 시 당일 즉시 절제',
      '내시경 소독 가이드라인 전 과정 준수',
      '수면 검사 시 회복실 전담 간호 인력 배치',
    ],
  },
  {
    num: 'POINT 02',
    title: '당일 결과, 당일 상담',
    desc: '혈액검사·초음파·내시경 결과의 대부분을 검사 당일 확인하고, 전문의가 직접 설명해 드립니다.',
    items: [
      '검사 당일 1차 결과 브리핑 (92% 당일 안내)',
      '종합 결과지 카카오 알림톡·우편 발송',
      '유소견 항목은 재검 일정까지 함께 설계',
    ],
  },
  {
    num: 'POINT 03',
    title: '검진 이후를 책임지는 연계 시스템',
    desc: '정밀 치료가 필요한 경우 협력 상급종합병원으로 신속하게 연계하고 경과를 함께 추적합니다.',
    items: [
      '주요 대학병원 진료 의뢰서 당일 발급',
      '만성질환 등록 환자 정기 리콜 서비스',
      '영양·운동 생활습관 처방전 제공',
    ],
  },
]

const DOCTORS = [
  {
    dept: '소화기내과',
    name: '김도현',
    role: '대표원장',
    spec: '위·대장 내시경 / 간·담도 질환',
    avatar: { gradId: 't18-dr1', from: '#14B8A6', to: '#0F766E', tool: 'stetho' },
    career: [
      '내과 전문의 · 소화기내시경 세부전문의',
      '서울대학교 의과대학 졸업, 동 대학원 의학박사',
      '전 서울대학교병원 소화기내과 임상교수',
      '대한소화기내시경학회 정회원 · 누적 내시경 4만 8천여 건',
    ],
  },
  {
    dept: '순환기내과',
    name: '박서연',
    role: '원장',
    spec: '고혈압·부정맥 / 심장초음파',
    avatar: { gradId: 't18-dr2', from: '#2DD4BF', to: '#0D9488', tool: 'ecg' },
    career: [
      '내과 전문의 · 순환기내과 분과전문의',
      '연세대학교 의과대학 졸업',
      '전 세브란스병원 심장내과 전임의',
      '대한심장학회 정회원 · 심장초음파 인증의',
    ],
  },
  {
    dept: '내분비내과',
    name: '이준호',
    role: '원장',
    spec: '당뇨병·갑상선 / 대사증후군',
    avatar: { gradId: 't18-dr3', from: '#0D9488', to: '#134E4A', tool: 'pill' },
    career: [
      '내과 전문의 · 내분비대사내과 분과전문의',
      '고려대학교 의과대학 졸업, 동 대학원 석사',
      '전 고려대학교안암병원 내분비내과 전임의',
      '대한당뇨병학회 정회원 · 갑상선 초음파 인증의',
    ],
  },
]

const STATS = [
  { target: 15, duration: 1400, unit: '년차', label: '2011년 개원, 한자리에서' },
  { target: 12000, duration: 1800, unit: '건+', label: '연간 건강검진 (2025년)' },
  { target: 48000, duration: 1800, unit: '건+', label: '누적 내시경 시행' },
  { target: 94, duration: 1400, unit: '%', label: '검진 고객 재방문율' },
]

const REVIEWS = [
  {
    text: '"수면 위·대장내시경을 같은 날 받았는데, 검사 전 설명부터 회복실 케어까지 정말 세심했습니다. 용종이 발견됐는데 그 자리에서 바로 제거해 주시고, 원장님이 사진을 보여주며 차분히 설명해 주셔서 불안하지 않았어요."',
    initial: '김', avatarClass: 'review-card__avatar--1',
    who: '김○정 님 (48세)', when: '정밀 검진 + 대장내시경 · 2026. 5.',
  },
  {
    text: '"아버지 당뇨 때문에 10년 넘게 다니고 있습니다. 이준호 원장님이 수치 변화를 매번 그래프로 보여주시면서 약과 식단을 조정해 주세요. 대기 시간이 짧고 직원분들이 어르신께 친절해서 멀어도 계속 옵니다."',
    initial: '박', avatarClass: 'review-card__avatar--2',
    who: '박○수 님 (55세)', when: '만성질환 클리닉 · 2026. 4.',
  },
  {
    text: '"직장인이라 토요일 검진을 예약했는데, 접수부터 결과 상담까지 두 시간이 안 걸렸어요. 결과지를 카카오톡으로 바로 받아볼 수 있고, 유소견 항목은 따로 전화까지 주셔서 회사 검진보다 훨씬 만족스러웠습니다."',
    initial: '이', avatarClass: 'review-card__avatar--3',
    who: '이○은 님 (34세)', when: '기본 검진 (토요일) · 2026. 6.',
  },
]

const STEPS = [
  {
    title: '전화·온라인 예약',
    desc: '희망 날짜와 프로그램을 선택하면 검진 전 주의사항을 안내해 드립니다.',
    icon: <PhoneIcon size={30} />,
  },
  {
    title: '문진표 작성·상담',
    desc: '가족력·복용 약을 확인하고 필요 시 추가 검사를 맞춤 설계합니다.',
    icon: (
      <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6z" />
        <path d="M14 2v6h6M9 13h6M9 17h4" />
      </svg>
    ),
  },
  {
    title: '당일 검사 진행',
    desc: '동선을 최소화한 원내 검사실에서 평균 90분 내에 모든 검사를 마칩니다.',
    icon: (
      <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M7 3v4a4 4 0 0 0 8 0V3" /><path d="M11 11v4a5 5 0 0 0 10 0v-1" /><circle cx="21" cy="11" r="2.4" />
      </svg>
    ),
  },
  {
    title: '결과 상담·사후 관리',
    desc: '전문의 1:1 상담 후 필요 시 재검 일정과 생활습관 처방을 제공합니다.',
    icon: (
      <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9.5" cy="7" r="4" /><path d="m16 11 2 2 4-4" />
      </svg>
    ),
  },
]

const FAQS = [
  {
    q: '국가건강검진 대상자인지 어떻게 확인하나요?',
    a: '국민건강보험공단 홈페이지 또는 The건강보험 앱에서 대상자 여부를 확인할 수 있으며, 신분증을 지참하고 내원하시면 접수 시 저희가 직접 조회해 드립니다. 일반 검진은 출생연도 기준 2년 주기(비사무직 근로자는 매년)로 시행되며, 만 50세 이상은 분변잠혈검사 결과에 따라 대장내시경 국가검진도 가능합니다.',
  },
  {
    q: '검진 전 금식은 몇 시간 해야 하나요?',
    a: '혈액검사·복부 초음파·위내시경이 포함된 경우 검사 전날 밤 9시 이후부터 물을 포함한 모든 음식을 금해 주세요(최소 8시간 금식). 대장내시경은 예약 시 제공되는 장정결제 복용 안내에 따라 전날 식이 조절이 필요합니다. 혈압약은 소량의 물과 함께 복용 가능하며, 당뇨약·혈전용해제는 예약 시 반드시 미리 알려주세요.',
  },
  {
    q: '수면내시경 후 바로 일상생활이 가능한가요?',
    a: '검사 후 30분~1시간 정도 회복실에서 안정을 취하면 대부분 일상 복귀가 가능합니다. 다만 진정제 영향이 최대 24시간 지속될 수 있어 당일 자가 운전, 중요한 의사결정, 음주는 피하셔야 합니다. 가급적 보호자와 동행하시거나 대중교통을 이용해 주세요.',
  },
  {
    q: '검진 결과는 언제, 어떻게 받아보나요?',
    a: '혈액검사·초음파·내시경 육안 소견은 대부분 검사 당일 전문의가 1차로 설명해 드립니다. 조직검사가 포함된 경우 7~10일 후 종합 결과지가 완성되며, 카카오 알림톡과 우편으로 발송해 드립니다. 유소견 항목이 있으면 담당 의료진이 직접 전화로 안내하고 재검 또는 진료 일정을 잡아 드립니다.',
  },
  {
    q: '회사(직장) 검진도 가능한가요? 서류 발급은요?',
    a: '네, 직장인 일반검진(사무직/비사무직)과 채용 신체검사 모두 가능합니다. 채용 검진은 당일 결과 발급이 가능한 항목으로 구성되어 있으며(일부 항목은 2~3일 소요), 진단서·소견서·영문 진단서 등 각종 서류는 접수처에 요청하시면 당일 발급해 드립니다. 단체 검진(10인 이상)은 별도 할인과 출장 상담을 제공합니다.',
  },
  {
    q: '실손보험 청구용 서류도 챙겨주시나요?',
    a: '용종 절제 등 치료 행위가 동반된 내시경은 실손보험 청구 대상이 될 수 있습니다. 진료비 세부내역서, 초진기록지, 조직검사 결과지 등 청구에 필요한 서류 일체를 원내에서 바로 발급해 드리며, 전자 서류 전송(실손 간편청구)도 지원합니다.',
  },
]

/* ─────────────────────────────────────────────
   메인 컴포넌트
   ───────────────────────────────────────────── */
export default function T18MedicalClinic() {
  const rootRef = useRef(null)
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [openFaq, setOpenFaq] = useState(-1)

  /* 헤더 스크롤 상태 */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  /* ESC 키로 모바일 메뉴 닫기 */
  useEffect(() => {
    if (!menuOpen) return undefined
    const onKey = (e) => { if (e.key === 'Escape') setMenuOpen(false) }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [menuOpen])

  /* 스크롤 등장 애니메이션 */
  useEffect(() => {
    const root = rootRef.current
    if (!root) return undefined
    const els = root.querySelectorAll('.reveal')
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce || !('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('is-visible'))
      return undefined
    }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible')
          io.unobserve(entry.target)
        }
      })
    }, { threshold: 0.14, rootMargin: '0px 0px -40px 0px' })
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  /* 부드러운 앵커 스크롤 (고정 헤더 오프셋 보정) */
  const scrollToId = (e, id) => {
    e.preventDefault()
    setMenuOpen(false)
    const el = document.getElementById(id)
    if (!el) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const top = el.getBoundingClientRect().top + window.scrollY - 84
    window.scrollTo({ top, behavior: reduce ? 'auto' : 'smooth' })
  }

  return (
    <div className="t18" ref={rootRef}>
      <style>{`
/* ============================================================
   T18 온빛내과 — 토큰 & 스코프 리셋 (.t18 하위로만 적용)
   ============================================================ */
.t18{
  --teal-900:#134E4A; --teal-800:#115E59; --teal-700:#0F766E;
  --teal-600:#0D9488; --teal-500:#14B8A6; --teal-100:#CCFBF1; --teal-50:#F0FDFA;
  --ink-900:#0F172A; --ink-700:#334155; --ink-600:#475569; --ink-500:#64748B;
  --line:#E2E8F0; --line-soft:#EEF2F6; --bg-soft:#F8FAFC; --amber:#B45309;
  --radius-lg:20px; --radius-md:14px;
  --shadow-sm:0 1px 2px rgba(15,23,42,.05);
  --shadow-md:0 10px 30px -12px rgba(13,148,136,.18),0 2px 8px rgba(15,23,42,.05);
  --shadow-lg:0 24px 60px -20px rgba(15,118,110,.28);
  font-family:"Pretendard Variable",Pretendard,-apple-system,BlinkMacSystemFont,"Apple SD Gothic Neo","Malgun Gothic","Segoe UI",Roboto,sans-serif;
  color:var(--ink-900); background:#fff; line-height:1.65; font-size:16px;
  letter-spacing:-.01em; word-break:keep-all; overflow-x:hidden;
}
.t18, .t18 *, .t18 *::before, .t18 *::after{margin:0;padding:0;box-sizing:border-box}
.t18 img, .t18 svg{display:block;max-width:100%}
.t18 a{color:inherit;text-decoration:none}
.t18 ul, .t18 ol{list-style:none}
.t18 button{font-family:inherit;cursor:pointer;border:none;background:none;color:inherit}
.t18 :focus-visible{outline:3px solid var(--teal-500);outline-offset:2px;border-radius:4px}
.t18 h1,.t18 h2,.t18 h3,.t18 h4{line-height:1.3}

/* ── 공통 유틸 ─────────────────────────────── */
.t18 .container{width:min(1160px,100% - 48px);margin-inline:auto}
.t18 .section{padding:96px 0}
.t18 .section--soft{background:var(--bg-soft)}
.t18 .section--teal{background:linear-gradient(180deg,var(--teal-50) 0%,#fff 100%)}
.t18 .eyebrow{
  display:inline-flex;align-items:center;gap:8px;
  font-size:13px;font-weight:700;letter-spacing:.12em;color:var(--teal-700);
  text-transform:uppercase;padding:7px 14px;border:1px solid var(--teal-100);
  background:var(--teal-50);border-radius:999px;margin-bottom:18px;
}
.t18 .eyebrow::before{content:"";width:7px;height:7px;border-radius:50%;background:var(--teal-600)}
.t18 .section-head{max-width:640px;margin-bottom:56px}
.t18 .section-head--center{margin-inline:auto;text-align:center}
.t18 .section-head h2{font-size:clamp(28px,4vw,40px);font-weight:800;line-height:1.28;letter-spacing:-.03em}
.t18 .section-head h2 em{font-style:normal;color:var(--teal-700)}
.t18 .section-head p{margin-top:16px;color:var(--ink-600);font-size:17px}
.t18 .btn{
  display:inline-flex;align-items:center;justify-content:center;gap:9px;
  font-weight:700;font-size:16px;border-radius:12px;padding:15px 28px;
  transition:transform .2s ease,box-shadow .2s ease,background .2s ease;white-space:nowrap;
}
.t18 .btn svg{flex:none}
.t18 .btn--primary{background:var(--teal-600);color:#fff;box-shadow:0 8px 20px -8px rgba(13,148,136,.55)}
.t18 .btn--primary:hover{background:var(--teal-700);transform:translateY(-2px);box-shadow:0 14px 28px -10px rgba(13,148,136,.6)}
.t18 .btn--ghost{background:#fff;color:var(--teal-800);border:1.5px solid var(--teal-100);box-shadow:var(--shadow-sm)}
.t18 .btn--ghost:hover{border-color:var(--teal-500);background:var(--teal-50);transform:translateY(-2px)}
.t18 .btn--lg{padding:18px 34px;font-size:17px;border-radius:14px}

/* 스크롤 등장 */
.t18 .reveal{opacity:0;transform:translateY(26px);transition:opacity .7s cubic-bezier(.22,.61,.36,1),transform .7s cubic-bezier(.22,.61,.36,1)}
.t18 .reveal.is-visible{opacity:1;transform:none}
.t18 .reveal[data-delay="1"]{transition-delay:.08s}
.t18 .reveal[data-delay="2"]{transition-delay:.16s}
.t18 .reveal[data-delay="3"]{transition-delay:.24s}

/* ── 상단 공지 바 & 헤더 ────────────────────── */
.t18 .topbar{background:var(--teal-900);color:#CBFBF1;font-size:13.5px;padding:8px 0}
.t18 .topbar .container{display:flex;justify-content:space-between;align-items:center;gap:16px}
.t18 .topbar strong{color:#fff;font-weight:700}
.t18 .topbar__hours{display:flex;gap:18px}
@media (max-width:720px){.t18 .topbar__hours span:nth-child(2){display:none}}
.t18 .header{
  position:sticky;top:0;z-index:100;background:rgba(255,255,255,.92);
  backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);
  border-bottom:1px solid transparent;transition:border-color .3s,box-shadow .3s;
}
.t18 .header.is-scrolled{border-bottom-color:var(--line);box-shadow:0 4px 20px rgba(15,23,42,.06)}
.t18 .nav{height:72px;display:flex;align-items:center;justify-content:space-between;gap:24px}
.t18 .brand{display:flex;align-items:center;gap:11px;font-weight:800;font-size:20px;letter-spacing:-.02em}
.t18 .brand__mark{
  width:42px;height:42px;border-radius:12px;flex:none;
  background:linear-gradient(135deg,var(--teal-500),var(--teal-700));
  display:grid;place-items:center;color:#fff;box-shadow:0 6px 14px -6px rgba(13,148,136,.6);
}
.t18 .brand small{display:block;font-size:11.5px;font-weight:600;color:var(--teal-700);letter-spacing:.06em;line-height:1.2}
.t18 .nav__links{display:flex;align-items:center;gap:4px}
.t18 .nav__links a{padding:10px 15px;font-weight:600;font-size:15.5px;color:var(--ink-700);border-radius:10px;transition:color .2s,background .2s}
.t18 .nav__links a:hover{color:var(--teal-700);background:var(--teal-50)}
.t18 .nav__cta{display:flex;align-items:center;gap:10px}
.t18 .nav__tel{display:inline-flex;align-items:center;gap:8px;font-weight:800;color:var(--teal-800);font-size:16px}
.t18 .nav__book{padding:11px 20px;font-size:15px}
.t18 .hamburger{display:none;width:46px;height:46px;border-radius:12px;place-items:center;border:1.5px solid var(--line);background:#fff}
.t18 .hamburger span{display:block;width:20px;height:2px;background:var(--ink-900);border-radius:2px;position:relative;transition:background .2s}
.t18 .hamburger span::before,.t18 .hamburger span::after{
  content:"";position:absolute;left:0;width:20px;height:2px;background:var(--ink-900);
  border-radius:2px;transition:transform .25s ease,top .25s ease;
}
.t18 .hamburger span::before{top:-6px}
.t18 .hamburger span::after{top:6px}
.t18 .hamburger[aria-expanded="true"] span{background:transparent}
.t18 .hamburger[aria-expanded="true"] span::before{top:0;transform:rotate(45deg)}
.t18 .hamburger[aria-expanded="true"] span::after{top:0;transform:rotate(-45deg)}
.t18 .mobile-menu{
  display:none;position:absolute;top:100%;left:0;right:0;z-index:99;
  background:#fff;border-bottom:1px solid var(--line);
  box-shadow:0 30px 50px -20px rgba(15,23,42,.2);padding:12px 24px 28px;
  transform:translateY(-8px);opacity:0;pointer-events:none;
  transition:transform .28s ease,opacity .28s ease;
}
.t18 .mobile-menu.is-open{transform:none;opacity:1;pointer-events:auto}
.t18 .mobile-menu a{
  display:flex;justify-content:space-between;align-items:center;
  padding:15px 6px;font-weight:600;font-size:17px;
  border-bottom:1px solid var(--line-soft);color:var(--ink-900);
}
.t18 .mobile-menu a::after{content:"→";color:var(--teal-600);font-weight:400}
.t18 .mobile-menu .btn{width:100%;margin-top:18px}
.t18 .mobile-menu .btn::after{content:none}
@media (max-width:960px){
  .t18 .nav__links,.t18 .nav__tel,.t18 .nav__book{display:none}
  .t18 .hamburger{display:grid}
  .t18 .mobile-menu{display:block}
}

/* ── 히어로 ───────────────────────────────── */
.t18 .hero{
  position:relative;overflow:hidden;padding:88px 0 96px;
  background:
    radial-gradient(1100px 500px at 85% -10%,rgba(20,184,166,.14),transparent 60%),
    radial-gradient(700px 420px at -8% 100%,rgba(13,148,136,.10),transparent 60%),
    linear-gradient(180deg,#FDFEFE 0%,var(--teal-50) 100%);
}
.t18 .hero__grid-pattern{position:absolute;inset:0;pointer-events:none;color:var(--teal-600);opacity:.5}
.t18 .hero .container{position:relative;display:grid;grid-template-columns:1.08fr .92fr;gap:64px;align-items:center}
.t18 .hero__copy h1{font-size:clamp(34px,4.8vw,54px);font-weight:900;line-height:1.22;letter-spacing:-.035em;margin-bottom:22px}
.t18 .hero__copy h1 em{font-style:normal;color:var(--teal-700);position:relative}
.t18 .hero__copy h1 em::after{
  content:"";position:absolute;left:0;right:0;bottom:4px;height:12px;
  background:var(--teal-100);z-index:-1;border-radius:4px;
}
.t18 .hero__copy>p{font-size:18px;color:var(--ink-600);max-width:520px;margin-bottom:34px}
.t18 .hero__actions{display:flex;flex-wrap:wrap;gap:12px;margin-bottom:40px}
.t18 .hero__badges{display:flex;flex-wrap:wrap;gap:10px}
.t18 .badge{
  display:inline-flex;align-items:center;gap:8px;background:#fff;border:1px solid var(--line);
  border-radius:999px;padding:9px 16px;font-size:13.5px;font-weight:700;color:var(--ink-700);
  box-shadow:var(--shadow-sm);
}
.t18 .badge svg{color:var(--teal-600)}
.t18 .hero__visual{position:relative}
.t18 .hero__card{
  background:#fff;border:1px solid var(--line);border-radius:var(--radius-lg);
  box-shadow:var(--shadow-lg);padding:30px;position:relative;z-index:2;
}
.t18 .hero__card-head{display:flex;align-items:center;gap:14px;padding-bottom:18px;border-bottom:1px dashed var(--line)}
.t18 .hero__card-head svg{flex:none}
.t18 .hero__card-head h3{font-size:17px;font-weight:800}
.t18 .hero__card-head p{font-size:13.5px;color:var(--ink-500)}
.t18 .hero__ecg{margin:20px 0 8px;border-radius:12px;background:var(--teal-50);border:1px solid var(--teal-100);overflow:hidden}
.t18 .hero__stats-row{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:16px}
.t18 .hero__stat{background:var(--bg-soft);border:1px solid var(--line-soft);border-radius:12px;padding:14px 12px;text-align:center}
.t18 .hero__stat b{display:block;font-size:20px;font-weight:800;color:var(--teal-700);letter-spacing:-.02em}
.t18 .hero__stat span{font-size:12.5px;color:var(--ink-500);font-weight:600}
.t18 .hero__float{
  position:absolute;z-index:3;background:#fff;border:1px solid var(--line);
  border-radius:14px;box-shadow:var(--shadow-md);display:flex;align-items:center;gap:10px;
  padding:12px 16px;font-size:13.5px;font-weight:700;
}
.t18 .hero__float svg{color:var(--teal-600);flex:none}
.t18 .hero__float--1{top:-18px;right:-14px;animation:t18-float 5.5s ease-in-out infinite}
.t18 .hero__float--2{bottom:-20px;left:-18px;animation:t18-float 6.5s ease-in-out .8s infinite}
.t18 .hero__float small{display:block;font-weight:500;color:var(--ink-500);font-size:12px}
@keyframes t18-float{0%,100%{transform:translateY(0)}50%{transform:translateY(-9px)}}
@media (max-width:960px){
  .t18 .hero .container{grid-template-columns:1fr;gap:56px}
  .t18 .hero__visual{max-width:520px;margin-inline:auto;width:100%}
  .t18 .hero__float--1{right:0}
  .t18 .hero__float--2{left:0}
}
@media (max-width:480px){
  .t18 .hero{padding:64px 0 80px}
  .t18 .hero__actions .btn{width:100%}
}

/* ── 신뢰 배지 스트립 ──────────────────────── */
.t18 .trust-strip{background:var(--teal-800);color:#fff;padding:22px 0}
.t18 .trust-strip .container{display:flex;flex-wrap:wrap;justify-content:center;gap:14px 44px;align-items:center}
.t18 .trust-strip__item{display:flex;align-items:center;gap:10px;font-size:14.5px;font-weight:600;color:#D6F5EF}
.t18 .trust-strip__item svg{color:var(--teal-100);flex:none}
.t18 .trust-strip__item strong{color:#fff}

/* ── 진료과목 그리드 ──────────────────────── */
.t18 .dept-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:18px}
.t18 .dept-card{
  background:#fff;border:1px solid var(--line);border-radius:var(--radius-md);
  padding:28px 24px;transition:transform .25s ease,box-shadow .25s ease,border-color .25s ease;
  position:relative;overflow:hidden;
}
.t18 .dept-card::before{
  content:"";position:absolute;inset:0 0 auto 0;height:3px;
  background:linear-gradient(90deg,var(--teal-500),var(--teal-700));
  transform:scaleX(0);transform-origin:left;transition:transform .3s ease;
}
.t18 .dept-card:hover{transform:translateY(-5px);box-shadow:var(--shadow-md);border-color:var(--teal-100)}
.t18 .dept-card:hover::before{transform:scaleX(1)}
.t18 .dept-card__icon{
  width:56px;height:56px;border-radius:14px;background:var(--teal-50);
  border:1px solid var(--teal-100);display:grid;place-items:center;color:var(--teal-700);
  margin-bottom:18px;transition:background .25s,color .25s;
}
.t18 .dept-card:hover .dept-card__icon{background:var(--teal-600);color:#fff}
.t18 .dept-card h3{font-size:18px;font-weight:800;margin-bottom:8px;letter-spacing:-.02em}
.t18 .dept-card p{font-size:14px;color:var(--ink-600);line-height:1.6}
@media (max-width:960px){.t18 .dept-grid{grid-template-columns:repeat(2,1fr)}}
@media (max-width:480px){
  .t18 .dept-grid{grid-template-columns:1fr 1fr;gap:12px}
  .t18 .dept-card{padding:20px 16px}
  .t18 .dept-card p{font-size:13px}
}

/* ── 검진 프로그램 비교표 ──────────────────── */
.t18 .compare-wrap{
  overflow-x:auto;border-radius:var(--radius-lg);border:1px solid var(--line);
  box-shadow:var(--shadow-sm);-webkit-overflow-scrolling:touch;background:#fff;
  scrollbar-width:thin;scrollbar-color:var(--teal-500) var(--teal-50);
}
.t18 .compare-hint{display:none;text-align:center;font-size:13px;color:var(--ink-500);margin-top:12px}
@media (max-width:860px){.t18 .compare-hint{display:block}}
.t18 .compare{width:100%;min-width:820px;border-collapse:separate;border-spacing:0;font-size:15px}
.t18 .compare th,.t18 .compare td{padding:16px 20px;text-align:center;border-bottom:1px solid var(--line-soft)}
.t18 .compare thead th{padding:26px 20px 22px;vertical-align:top;background:#fff}
.t18 .compare th:first-child,.t18 .compare td:first-child{
  text-align:left;font-weight:600;color:var(--ink-700);position:sticky;left:0;
  background:#fff;z-index:2;min-width:190px;border-right:1px solid var(--line-soft);
}
.t18 .compare tbody tr:last-child td{border-bottom:none}
.t18 .compare tbody tr:hover td{background:var(--teal-50)}
.t18 .compare tbody tr:hover td:first-child{background:var(--teal-50)}
.t18 .plan-name{font-size:19px;font-weight:800;letter-spacing:-.02em;display:block}
.t18 .plan-name--muted{font-size:15px;color:var(--ink-500)}
.t18 .plan-tag{
  display:inline-block;font-size:11.5px;font-weight:700;letter-spacing:.06em;
  color:var(--teal-700);background:var(--teal-50);border:1px solid var(--teal-100);
  padding:4px 10px;border-radius:999px;margin-bottom:10px;
}
.t18 .plan-price{display:block;margin-top:8px;font-size:15px;color:var(--ink-500);font-weight:500}
.t18 .plan-price b{font-size:24px;color:var(--ink-900);font-weight:800;letter-spacing:-.02em}
.t18 .compare .col-featured{background:var(--teal-50);border-left:1px solid var(--teal-100);border-right:1px solid var(--teal-100)}
.t18 .compare thead .col-featured{border-top:3px solid var(--teal-600);border-radius:2px 2px 0 0}
.t18 .compare tbody tr:hover .col-featured{background:var(--teal-100)}
.t18 .check{display:inline-grid;place-items:center;width:26px;height:26px;border-radius:50%;background:var(--teal-100);color:var(--teal-800)}
.t18 .dash{color:#CBD5E1;font-weight:700}
.t18 .check--opt{background:#FEF3C7;color:var(--amber);font-weight:800}
.t18 .compare tfoot td{padding:20px;background:var(--bg-soft);border-top:1px solid var(--line)}
.t18 .compare tfoot .btn{padding:12px 22px;font-size:14.5px}
.t18 .compare-legend{display:flex;gap:22px;justify-content:center;margin-top:20px;font-size:13.5px;color:var(--ink-600);flex-wrap:wrap}
.t18 .compare-legend span{display:inline-flex;align-items:center;gap:8px}
.t18 .compare-legend .check{width:20px;height:20px}

/* ── 케어 하이라이트 ──────────────────────── */
.t18 .care-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:20px}
.t18 .care-card{
  background:#fff;border:1px solid var(--line);border-radius:var(--radius-lg);
  padding:32px 28px;box-shadow:var(--shadow-sm);transition:transform .25s ease,box-shadow .25s ease;
}
.t18 .care-card:hover{transform:translateY(-5px);box-shadow:var(--shadow-md)}
.t18 .care-card__num{font-size:13px;font-weight:800;color:var(--teal-600);letter-spacing:.14em;display:block;margin-bottom:14px}
.t18 .care-card h3{font-size:20px;font-weight:800;margin-bottom:12px;letter-spacing:-.02em}
.t18 .care-card>p{font-size:15px;color:var(--ink-600)}
.t18 .care-card ul{margin-top:16px;display:grid;gap:9px}
.t18 .care-card li{display:flex;gap:9px;font-size:14px;color:var(--ink-700);align-items:flex-start}
.t18 .care-card li svg{flex:none;margin-top:3px;color:var(--teal-600)}
@media (max-width:860px){.t18 .care-grid{grid-template-columns:1fr}}

/* ── 의료진 프로필 ────────────────────────── */
.t18 .doctors{display:grid;grid-template-columns:repeat(3,1fr);gap:22px}
.t18 .doctor-card{
  background:#fff;border:1px solid var(--line);border-radius:var(--radius-lg);
  overflow:hidden;box-shadow:var(--shadow-sm);transition:transform .25s ease,box-shadow .25s ease;
}
.t18 .doctor-card:hover{transform:translateY(-6px);box-shadow:var(--shadow-md)}
.t18 .doctor-card__visual{position:relative;background:linear-gradient(160deg,var(--teal-50) 0%,#E6FBF6 55%,var(--teal-100) 100%);padding:26px 26px 0}
.t18 .doctor-card__visual svg{margin-inline:auto}
.t18 .doctor-card__dept{
  position:absolute;top:16px;left:16px;background:#fff;border:1px solid var(--teal-100);
  color:var(--teal-800);font-size:12.5px;font-weight:800;padding:6px 12px;border-radius:999px;
  box-shadow:var(--shadow-sm);
}
.t18 .doctor-card__body{padding:26px}
.t18 .doctor-card__body h3{font-size:21px;font-weight:800;letter-spacing:-.02em}
.t18 .doctor-card__body h3 small{font-size:14px;color:var(--ink-500);font-weight:600;margin-left:6px}
.t18 .doctor-card__spec{color:var(--teal-700);font-weight:700;font-size:14.5px;margin:6px 0 16px}
.t18 .doctor-card__list{border-top:1px dashed var(--line);padding-top:16px;display:grid;gap:8px}
.t18 .doctor-card__list li{font-size:13.5px;color:var(--ink-600);display:flex;gap:8px;align-items:flex-start}
.t18 .doctor-card__list li::before{content:"";width:4px;height:4px;border-radius:50%;background:var(--teal-500);margin-top:9px;flex:none}
@media (max-width:960px){.t18 .doctors{grid-template-columns:1fr;max-width:460px;margin-inline:auto}}

/* ── 수치 카운트업 밴드 ───────────────────── */
.t18 .stats-band{background:linear-gradient(135deg,var(--teal-800) 0%,var(--teal-900) 100%);color:#fff;position:relative;overflow:hidden}
.t18 .stats-band__pattern{position:absolute;inset:0;opacity:.35;color:var(--teal-500);pointer-events:none}
.t18 .stats-band .container{position:relative;display:grid;grid-template-columns:repeat(4,1fr);gap:32px;padding-block:72px}
.t18 .stat-item{text-align:center}
.t18 .stat-item__value{font-size:clamp(34px,4.5vw,48px);font-weight:900;letter-spacing:-.03em;line-height:1.1}
.t18 .stat-item__value .unit{font-size:.55em;font-weight:800;color:var(--teal-100);margin-left:2px}
.t18 .stat-item__label{margin-top:10px;font-size:14.5px;color:#B9E8E0;font-weight:600}
@media (max-width:860px){.t18 .stats-band .container{grid-template-columns:1fr 1fr;gap:36px 20px;padding-block:56px}}

/* ── 후기 카드 ────────────────────────────── */
.t18 .reviews{display:grid;grid-template-columns:repeat(3,1fr);gap:20px}
.t18 .review-card{
  background:#fff;border:1px solid var(--line);border-radius:var(--radius-lg);
  padding:28px;box-shadow:var(--shadow-sm);display:flex;flex-direction:column;gap:16px;
  transition:transform .25s ease,box-shadow .25s ease;
}
.t18 .review-card:hover{transform:translateY(-4px);box-shadow:var(--shadow-md)}
.t18 .review-card__stars{display:flex;gap:3px;color:#F59E0B}
.t18 .review-card__text{font-size:15px;color:var(--ink-700);line-height:1.75;flex:1}
.t18 .review-card__meta{display:flex;align-items:center;gap:12px;border-top:1px dashed var(--line);padding-top:16px}
.t18 .review-card__avatar{width:42px;height:42px;border-radius:50%;flex:none;display:grid;place-items:center;font-weight:800;font-size:15px;color:#fff}
.t18 .review-card__avatar--1{background:linear-gradient(135deg,#14B8A6,#0F766E)}
.t18 .review-card__avatar--2{background:linear-gradient(135deg,#2DD4BF,#0D9488)}
.t18 .review-card__avatar--3{background:linear-gradient(135deg,#0D9488,#134E4A)}
.t18 .review-card__meta b{display:block;font-size:14.5px}
.t18 .review-card__meta span{font-size:12.5px;color:var(--ink-500)}
@media (max-width:900px){.t18 .reviews{grid-template-columns:1fr;max-width:520px;margin-inline:auto}}

/* ── 검진 절차 스텝 ───────────────────────── */
.t18 .steps{display:grid;grid-template-columns:repeat(4,1fr);gap:0;position:relative;counter-reset:t18step}
.t18 .step{position:relative;padding:0 22px;text-align:center}
.t18 .step:not(:last-child)::after{
  content:"";position:absolute;top:34px;left:calc(50% + 44px);right:calc(-50% + 44px);height:2px;
  background:repeating-linear-gradient(90deg,var(--teal-100) 0 8px,transparent 8px 16px);
}
.t18 .step__icon{
  width:68px;height:68px;margin:0 auto 18px;border-radius:20px;background:#fff;
  border:1.5px solid var(--teal-100);display:grid;place-items:center;color:var(--teal-700);
  box-shadow:var(--shadow-sm);position:relative;transition:transform .25s ease,box-shadow .25s ease;
}
.t18 .step:hover .step__icon{transform:translateY(-4px) scale(1.04);box-shadow:var(--shadow-md)}
.t18 .step__icon::after{
  counter-increment:t18step;content:counter(t18step,decimal-leading-zero);
  position:absolute;top:-9px;right:-9px;width:26px;height:26px;border-radius:50%;
  background:var(--teal-600);color:#fff;font-size:12px;font-weight:800;
  display:grid;place-items:center;box-shadow:0 4px 8px -2px rgba(13,148,136,.5);
}
.t18 .step h3{font-size:17px;font-weight:800;margin-bottom:8px}
.t18 .step p{font-size:13.5px;color:var(--ink-600)}
@media (max-width:860px){
  .t18 .steps{grid-template-columns:1fr 1fr;gap:36px 12px}
  .t18 .step:not(:last-child)::after{display:none}
}

/* ── 예약 CTA ─────────────────────────────── */
.t18 .cta{
  position:relative;border-radius:var(--radius-lg);overflow:hidden;
  background:linear-gradient(120deg,var(--teal-700) 0%,var(--teal-900) 100%);color:#fff;
  padding:64px 56px;display:grid;grid-template-columns:1.2fr .8fr;gap:40px;align-items:center;
  box-shadow:var(--shadow-lg);
}
.t18 .cta__pattern{position:absolute;inset:0;opacity:.3;color:var(--teal-500);pointer-events:none}
.t18 .cta__copy{position:relative}
.t18 .cta__copy h2{font-size:clamp(26px,3.6vw,36px);font-weight:900;letter-spacing:-.03em;line-height:1.3;margin-bottom:14px}
.t18 .cta__copy p{color:#C9F1EA;font-size:16.5px;max-width:460px}
.t18 .cta__panel{position:relative;display:grid;gap:12px}
.t18 .cta__panel .btn--white{background:#fff;color:var(--teal-800)}
.t18 .cta__panel .btn--white:hover{background:var(--teal-50);transform:translateY(-2px)}
.t18 .cta__panel .btn--line{border:1.5px solid rgba(255,255,255,.45);color:#fff}
.t18 .cta__panel .btn--line:hover{background:rgba(255,255,255,.12);transform:translateY(-2px)}
.t18 .cta__note{font-size:13px;color:#A7E3D9;text-align:center}
@media (max-width:860px){.t18 .cta{grid-template-columns:1fr;padding:48px 28px}}

/* ── 진료시간 & 위치 ──────────────────────── */
.t18 .info-grid{display:grid;grid-template-columns:1fr 1fr;gap:24px}
.t18 .info-card{background:#fff;border:1px solid var(--line);border-radius:var(--radius-lg);padding:36px;box-shadow:var(--shadow-sm)}
.t18 .info-card__head{display:flex;align-items:center;gap:14px;margin-bottom:24px}
.t18 .info-card__head svg{color:var(--teal-700);flex:none}
.t18 .info-card__head h3{font-size:21px;font-weight:800;letter-spacing:-.02em}
.t18 .hours-table{width:100%;border-collapse:collapse;font-size:15.5px}
.t18 .hours-table th,.t18 .hours-table td{padding:13px 4px;border-bottom:1px solid var(--line-soft);text-align:left}
.t18 .hours-table th{font-weight:700;color:var(--ink-700);width:38%}
.t18 .hours-table td{color:var(--ink-600);font-variant-numeric:tabular-nums}
.t18 .hours-table tr:last-child th,.t18 .hours-table tr:last-child td{border-bottom:none}
.t18 .hours-table .closed{color:#DC2626;font-weight:700}
.t18 .hours-table .lunch td{color:var(--amber);font-weight:600}
.t18 .hours-note{
  margin-top:18px;background:var(--teal-50);border:1px solid var(--teal-100);
  border-radius:12px;padding:14px 18px;font-size:13.5px;color:var(--teal-800);
  display:flex;gap:10px;align-items:flex-start;
}
.t18 .hours-note svg{flex:none;margin-top:2px}
.t18 .map-visual{border-radius:14px;overflow:hidden;border:1px solid var(--teal-100);background:var(--teal-50);margin-bottom:22px}
.t18 .addr-list{display:grid;gap:14px}
.t18 .addr-list li{display:flex;gap:12px;align-items:flex-start;font-size:15px;color:var(--ink-700)}
.t18 .addr-list li svg{color:var(--teal-600);flex:none;margin-top:2px}
.t18 .addr-list b{color:var(--ink-900)}
@media (max-width:900px){.t18 .info-grid{grid-template-columns:1fr}}

/* ── FAQ 아코디언 ─────────────────────────── */
.t18 .faq-list{max-width:780px;margin-inline:auto;display:grid;gap:12px}
.t18 .faq{background:#fff;border:1px solid var(--line);border-radius:var(--radius-md);overflow:hidden;transition:border-color .25s,box-shadow .25s}
.t18 .faq.is-open{border-color:var(--teal-500);box-shadow:var(--shadow-md)}
.t18 .faq__q{
  width:100%;display:flex;justify-content:space-between;align-items:center;gap:16px;
  padding:22px 26px;text-align:left;font-size:16.5px;font-weight:700;
  letter-spacing:-.015em;color:var(--ink-900);
}
.t18 .faq__q .q-mark{color:var(--teal-600);font-weight:900;margin-right:4px}
.t18 .faq__chevron{
  flex:none;width:32px;height:32px;border-radius:50%;background:var(--teal-50);
  color:var(--teal-700);display:grid;place-items:center;transition:transform .3s ease,background .25s;
}
.t18 .faq.is-open .faq__chevron{transform:rotate(180deg);background:var(--teal-600);color:#fff}
.t18 .faq__a{max-height:0;overflow:hidden;transition:max-height .38s cubic-bezier(.4,0,.2,1)}
.t18 .faq__a-inner{padding:18px 26px 24px;color:var(--ink-600);font-size:15px;line-height:1.8;border-top:1px dashed var(--line)}
@media (max-width:480px){
  .t18 .faq__q{padding:18px 18px;font-size:15.5px}
  .t18 .faq__a-inner{padding:16px 18px 20px}
}

/* ── 푸터 ─────────────────────────────────── */
.t18 .footer{background:var(--ink-900);color:#94A3B8;padding:64px 0 0;font-size:14.5px}
.t18 .footer__grid{display:grid;grid-template-columns:1.4fr 1fr 1fr 1.1fr;gap:40px;padding-bottom:48px}
.t18 .footer__brand .brand{color:#fff;margin-bottom:16px}
.t18 .footer__brand .brand small{color:var(--teal-500)}
.t18 .footer__brand p{line-height:1.8;max-width:320px}
.t18 .footer h4{color:#E2E8F0;font-size:14px;font-weight:800;letter-spacing:.08em;margin-bottom:18px}
.t18 .footer ul{display:grid;gap:11px}
.t18 .footer a{transition:color .2s}
.t18 .footer a:hover{color:var(--teal-500)}
.t18 .footer__tel{font-size:24px;font-weight:900;color:#fff;letter-spacing:-.01em;margin-bottom:6px;display:block}
.t18 .footer__tel-note{font-size:13px;margin-bottom:18px}
.t18 .footer__bottom{
  border-top:1px solid #1E293B;padding:22px 0;display:flex;justify-content:space-between;
  gap:12px;flex-wrap:wrap;font-size:13px;color:#64748B;
}
@media (max-width:900px){.t18 .footer__grid{grid-template-columns:1fr 1fr}}
@media (max-width:540px){.t18 .footer__grid{grid-template-columns:1fr}}

/* ── 모션 감소 설정 존중 ───────────────────── */
@media (prefers-reduced-motion:reduce){
  .t18 *,.t18 *::before,.t18 *::after{
    animation-duration:.01ms!important;animation-iteration-count:1!important;transition-duration:.01ms!important;
  }
  .t18 .reveal{opacity:1;transform:none}
}
      `}</style>

      {/* ── 상단 공지 바 ─────────────────────────── */}
      <div className="topbar">
        <div className="container">
          <div className="topbar__hours">
            <span>평일 <strong>08:30 – 18:00</strong></span>
            <span>토요일 <strong>08:30 – 13:00</strong> (점심시간 없이 진료)</span>
          </div>
          <span>국가건강검진 <strong>당일 예약 가능</strong></span>
        </div>
      </div>

      {/* ── 고정 헤더 + 모바일 메뉴 ────────────────── */}
      <header className={'header' + (scrolled ? ' is-scrolled' : '')}>
        <nav className="nav container" aria-label="주 메뉴">
          <a href="#t18-top" className="brand" aria-label="온빛내과 건강검진센터 홈"
            onClick={(e) => { e.preventDefault(); setMenuOpen(false); window.scrollTo({ top: 0, behavior: 'smooth' }) }}>
            <span className="brand__mark" aria-hidden="true"><CrossMark /></span>
            <span>온빛내과<small>건강검진센터</small></span>
          </a>
          <ul className="nav__links">
            {NAV_LINKS.map((link) => (
              <li key={link.id}>
                <a href={'#' + link.id} onClick={(e) => scrollToId(e, link.id)}>{link.label}</a>
              </li>
            ))}
          </ul>
          <div className="nav__cta">
            <a className="nav__tel" href="tel:0212345678"><PhoneIcon size={17} />02-1234-5678</a>
            <a href="#t18-reserve" className="btn btn--primary nav__book" onClick={(e) => scrollToId(e, 't18-reserve')}>검진 예약</a>
            <button
              type="button"
              className="hamburger"
              aria-expanded={menuOpen}
              aria-controls="t18-mobile-menu"
              aria-label={menuOpen ? '메뉴 닫기' : '메뉴 열기'}
              onClick={() => setMenuOpen((v) => !v)}
            >
              <span />
            </button>
          </div>
        </nav>
        <div className={'mobile-menu' + (menuOpen ? ' is-open' : '')} id="t18-mobile-menu">
          {NAV_LINKS.map((link) => (
            <a key={link.id} href={'#' + link.id} onClick={(e) => scrollToId(e, link.id)}>{link.label}</a>
          ))}
          <a href="#t18-reserve" className="btn btn--primary" onClick={(e) => scrollToId(e, 't18-reserve')}>검진 예약하기</a>
        </div>
      </header>

      <main>
        {/* ── 히어로 ─────────────────────────────── */}
        <section className="hero" aria-labelledby="t18-hero-title">
          <CrossPattern patternId="t18-cross-hero" className="hero__grid-pattern" cell={72} opacity={0.14} />
          <div className="container">
            <div className="hero__copy reveal">
              <span className="eyebrow">국가건강검진 지정 의료기관</span>
              <h1 id="t18-hero-title">가족을 진료하는 마음으로,<br /><em>정직한 진단</em>과<br />정밀한 검진을 약속합니다</h1>
              <p>온빛내과 건강검진센터는 소화기·순환기·내분비 전문의 3인이 상주하며, 검사부터 결과 상담·사후 관리까지 한 곳에서 책임지는 원스톱 내과입니다.</p>
              <div className="hero__actions">
                <a href="#t18-reserve" className="btn btn--primary btn--lg" onClick={(e) => scrollToId(e, 't18-reserve')}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="3" y="4" width="18" height="18" rx="2" /><path d="M16 2v4M8 2v4M3 10h18M9 16l2 2 4-4" />
                  </svg>
                  검진 예약하기
                </a>
                <a href="#t18-programs" className="btn btn--ghost btn--lg" onClick={(e) => scrollToId(e, 't18-programs')}>프로그램 비교하기</a>
              </div>
              <div className="hero__badges">
                <span className="badge"><ShieldIcon size={15} check />국가검진 지정기관</span>
                <span className="badge"><MedalIcon size={15} />대한소화기내시경학회 우수 인증</span>
                <span className="badge">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M20.4 14.5 16 10 4 20M4 4h16v16H4z" />
                  </svg>
                  당일 결과 상담 시스템
                </span>
              </div>
            </div>

            <div className="hero__visual reveal" data-delay="2">
              <div className="hero__float hero__float--1">
                <ShieldIcon size={20} check />
                <span>수면내시경 안전관리<small>마취통증의학 협진</small></span>
              </div>
              <div className="hero__card">
                <div className="hero__card-head">
                  <svg width="44" height="44" viewBox="0 0 44 44" fill="none" aria-hidden="true">
                    <rect width="44" height="44" rx="12" fill="#F0FDFA" stroke="#CCFBF1" />
                    <path d="M15 13v6a5 5 0 0 0 10 0v-6M15 13h-2m2 0h2m6 0h-2m2 0h2" stroke="#0F766E" strokeWidth="1.8" strokeLinecap="round" />
                    <path d="M20 24v3a6 6 0 0 0 12 0v-2" stroke="#0F766E" strokeWidth="1.8" strokeLinecap="round" />
                    <circle cx="32" cy="22" r="3" stroke="#0D9488" strokeWidth="1.8" />
                  </svg>
                  <div>
                    <h3>오늘의 검진 현황</h3>
                    <p>실시간 검진 흐름 · 평균 대기 12분</p>
                  </div>
                </div>
                <div className="hero__ecg" aria-hidden="true">
                  <svg viewBox="0 0 420 96" width="100%" height="96" preserveAspectRatio="none">
                    <path
                      d="M0 52h56l10-14 10 24 8-44 12 62 10-34 8 6h64l10-14 10 24 8-44 12 62 10-34 8 6h60l10-14 10 24 8-44 12 62 10-34 8 6h56"
                      fill="none" stroke="#0D9488" strokeWidth="2.4" strokeLinejoin="round" strokeLinecap="round"
                    />
                    <path d="M0 52h420" stroke="#0D9488" strokeWidth="1" opacity=".18" strokeDasharray="3 6" />
                  </svg>
                </div>
                <div className="hero__stats-row">
                  <div className="hero__stat"><b>92%</b><span>당일 결과 안내</span></div>
                  <div className="hero__stat"><b>3인</b><span>상주 전문의</span></div>
                  <div className="hero__stat"><b>12분</b><span>평균 대기</span></div>
                </div>
              </div>
              <div className="hero__float hero__float--2">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
                </svg>
                <span>연간 검진 12,000건<small>2025년 기준</small></span>
              </div>
            </div>
          </div>
        </section>

        {/* ── 신뢰 배지 스트립 ────────────────────── */}
        <div className="trust-strip" role="presentation">
          <div className="container">
            <div className="trust-strip__item"><ShieldIcon />국민건강보험공단 <strong>국가검진 지정기관</strong></div>
            <div className="trust-strip__item"><MedalIcon />소화기내시경 <strong>우수 내시경실 인증</strong></div>
            <div className="trust-strip__item">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M8 2v4m8-4v4M3 10h18M5 4h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z" />
              </svg>
              개원 <strong>15년차</strong> · 마포 대표 내과
            </div>
            <div className="trust-strip__item">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" />
              </svg>
              내과 전문의 <strong>3인 상주 진료</strong>
            </div>
          </div>
        </div>

        {/* ── 진료과목 ───────────────────────────── */}
        <section className="section" id="t18-departments" aria-labelledby="t18-dept-title">
          <div className="container">
            <div className="section-head section-head--center reveal">
              <span className="eyebrow">진료 과목</span>
              <h2 id="t18-dept-title">내과 질환의 처음부터 끝까지,<br /><em>세부 분야 전문의</em>가 직접 진료합니다</h2>
              <p>흔한 감기부터 만성질환 관리, 정밀 내시경까지. 증상에 맞는 전문 진료 과목을 확인해 보세요.</p>
            </div>
            <div className="dept-grid">
              {DEPARTMENTS.map((dept, i) => (
                <article className="dept-card reveal" data-delay={String(i % 4)} key={dept.name}>
                  <div className="dept-card__icon">{dept.icon}</div>
                  <h3>{dept.name}</h3>
                  <p>{dept.desc}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ── 검진 프로그램 비교표 ─────────────────── */}
        <section className="section section--soft" id="t18-programs" aria-labelledby="t18-program-title">
          <div className="container">
            <div className="section-head section-head--center reveal">
              <span className="eyebrow">검진 프로그램</span>
              <h2 id="t18-program-title">나에게 맞는 검진,<br /><em>세 가지 프로그램</em>으로 준비했습니다</h2>
              <p>연령과 가족력, 생활 습관에 따라 필요한 검사가 다릅니다. 예약 시 전문 상담을 통해 맞춤 조정도 가능합니다.</p>
            </div>

            <div className="compare-wrap reveal" tabIndex={0} role="region" aria-label="검진 프로그램 비교표 (가로 스크롤 가능)">
              <table className="compare">
                <thead>
                  <tr>
                    <th scope="col"><span className="plan-name plan-name--muted">검사 항목</span></th>
                    <th scope="col">
                      <span className="plan-tag">첫 검진 추천</span>
                      <span className="plan-name">기본 검진</span>
                      <span className="plan-price"><b>9만원</b>대부터</span>
                    </th>
                    <th scope="col" className="col-featured">
                      <span className="plan-tag">가장 많이 선택</span>
                      <span className="plan-name">정밀 검진</span>
                      <span className="plan-price"><b>29만원</b>대부터</span>
                    </th>
                    <th scope="col">
                      <span className="plan-tag">40대 이상 권장</span>
                      <span className="plan-name">프리미엄 검진</span>
                      <span className="plan-price"><b>59만원</b>대부터</span>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {PROGRAM_ROWS.map(([label, basic, standard, premium]) => (
                    <tr key={label}>
                      <th scope="row">{label}</th>
                      <td>{CELL[basic]}</td>
                      <td className="col-featured">{CELL[standard]}</td>
                      <td>{CELL[premium]}</td>
                    </tr>
                  ))}
                </tbody>
                <tfoot>
                  <tr>
                    <td />
                    <td><a href="#t18-reserve" className="btn btn--ghost" onClick={(e) => scrollToId(e, 't18-reserve')}>기본 검진 예약</a></td>
                    <td className="col-featured"><a href="#t18-reserve" className="btn btn--primary" onClick={(e) => scrollToId(e, 't18-reserve')}>정밀 검진 예약</a></td>
                    <td><a href="#t18-reserve" className="btn btn--ghost" onClick={(e) => scrollToId(e, 't18-reserve')}>프리미엄 예약</a></td>
                  </tr>
                </tfoot>
              </table>
            </div>
            <p className="compare-hint">← 좌우로 밀어서 전체 항목을 확인하세요 →</p>
            <div className="compare-legend">
              <span><span className="check"><CheckMark size={11} /></span> 기본 포함</span>
              <span><span className="check check--opt" style={{ fontSize: '13px' }}>+</span> 선택 추가 가능</span>
              <span><span className="dash">—</span> 미포함</span>
            </div>
          </div>
        </section>

        {/* ── 케어 하이라이트 ─────────────────────── */}
        <section className="section" aria-labelledby="t18-care-title">
          <div className="container">
            <div className="section-head reveal">
              <span className="eyebrow">온빛의 검진이 다른 이유</span>
              <h2 id="t18-care-title">검사만 하고 끝나는 검진이 아니라,<br /><em>관리가 시작되는 검진</em>입니다</h2>
            </div>
            <div className="care-grid">
              {CARE_POINTS.map((point, i) => (
                <article className="care-card reveal" data-delay={String(i)} key={point.num}>
                  <span className="care-card__num">{point.num}</span>
                  <h3>{point.title}</h3>
                  <p>{point.desc}</p>
                  <ul>
                    {point.items.map((item) => (
                      <li key={item}><ListCheck />{item}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ── 의료진 소개 ─────────────────────────── */}
        <section className="section section--teal" id="t18-doctors" aria-labelledby="t18-doctors-title">
          <div className="container">
            <div className="section-head section-head--center reveal">
              <span className="eyebrow">의료진 소개</span>
              <h2 id="t18-doctors-title">한 분 한 분을 오래 아는 의사가<br /><em>가장 정확한 의사</em>라고 믿습니다</h2>
              <p>세 명의 내과 전문의가 각자의 세부 전공을 살려 협진합니다. 담당 의료진 지정 진료가 가능합니다.</p>
            </div>
            <div className="doctors">
              {DOCTORS.map((doc, i) => (
                <article className="doctor-card reveal" data-delay={String(i)} key={doc.name}>
                  <div className="doctor-card__visual">
                    <span className="doctor-card__dept">{doc.dept}</span>
                    <DoctorAvatar {...doc.avatar} />
                  </div>
                  <div className="doctor-card__body">
                    <h3>{doc.name} <small>{doc.role}</small></h3>
                    <p className="doctor-card__spec">{doc.spec}</p>
                    <ul className="doctor-card__list">
                      {doc.career.map((line) => <li key={line}>{line}</li>)}
                    </ul>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ── 수치 카운트업 밴드 ───────────────────── */}
        <section className="stats-band" aria-label="온빛내과 주요 수치">
          <CrossPattern patternId="t18-cross-stats" className="stats-band__pattern" cell={64} opacity={0.22} />
          <div className="container">
            {STATS.map((stat, i) => (
              <div className="stat-item reveal" data-delay={String(i)} key={stat.label}>
                <div className="stat-item__value">
                  <CountUp target={stat.target} duration={stat.duration} />
                  <span className="unit">{stat.unit}</span>
                </div>
                <p className="stat-item__label">{stat.label}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ── 환자 후기 ───────────────────────────── */}
        <section className="section" id="t18-reviews" aria-labelledby="t18-reviews-title">
          <div className="container">
            <div className="section-head section-head--center reveal">
              <span className="eyebrow">환자분들의 이야기</span>
              <h2 id="t18-reviews-title">숫자보다 확실한 증거,<br /><em>직접 다녀가신 분들</em>의 후기입니다</h2>
            </div>
            <div className="reviews">
              {REVIEWS.map((review, i) => (
                <article className="review-card reveal" data-delay={String(i)} key={review.who}>
                  <div className="review-card__stars" aria-label="별점 5점 만점에 5점">
                    {[0, 1, 2, 3, 4].map((n) => <StarIcon key={n} />)}
                  </div>
                  <p className="review-card__text">{review.text}</p>
                  <div className="review-card__meta">
                    <span className={'review-card__avatar ' + review.avatarClass} aria-hidden="true">{review.initial}</span>
                    <div><b>{review.who}</b><span>{review.when}</span></div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ── 검진 절차 ───────────────────────────── */}
        <section className="section section--soft" aria-labelledby="t18-steps-title">
          <div className="container">
            <div className="section-head section-head--center reveal">
              <span className="eyebrow">검진 절차 안내</span>
              <h2 id="t18-steps-title">예약부터 사후 관리까지, <em>4단계</em>면 충분합니다</h2>
            </div>
            <div className="steps">
              {STEPS.map((step, i) => (
                <div className="step reveal" data-delay={String(i)} key={step.title}>
                  <div className="step__icon">{step.icon}</div>
                  <h3>{step.title}</h3>
                  <p>{step.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── 예약 CTA ────────────────────────────── */}
        <section className="section" id="t18-reserve" aria-labelledby="t18-cta-title">
          <div className="container">
            <div className="cta reveal">
              <CrossPattern patternId="t18-cross-cta" className="cta__pattern" cell={58} opacity={0.3} />
              <div className="cta__copy">
                <h2 id="t18-cta-title">올해의 건강검진,<br />더 미루지 마세요</h2>
                <p>국가검진 대상자는 본인 부담금 없이 기본 검진이 가능합니다. 전화 한 통이면 예약부터 준비사항 안내까지 끝납니다.</p>
              </div>
              <div className="cta__panel">
                <a href="tel:0212345678" className="btn btn--lg btn--white">
                  <PhoneIcon size={19} />02-1234-5678 전화 예약
                </a>
                <a href="#t18-reserve" className="btn btn--lg btn--line" onClick={(e) => e.preventDefault()}>
                  <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
                  </svg>
                  카카오톡 온라인 예약
                </a>
                <p className="cta__note">진료 시간 외에는 온라인 예약 접수 후 다음 진료일에 확인 연락을 드립니다.</p>
              </div>
            </div>
          </div>
        </section>

        {/* ── 진료시간 & 위치 ──────────────────────── */}
        <section className="section section--soft" id="t18-location" aria-labelledby="t18-loc-title">
          <div className="container">
            <div className="section-head reveal">
              <span className="eyebrow">진료 시간 · 오시는 길</span>
              <h2 id="t18-loc-title">망원역 2번 출구 도보 3분,<br /><em>주차와 시간 걱정 없이</em> 오세요</h2>
            </div>
            <div className="info-grid">
              <div className="info-card reveal">
                <div className="info-card__head">
                  <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="9" /><path d="M12 7v5l3.5 2" />
                  </svg>
                  <h3>진료 시간 안내</h3>
                </div>
                <table className="hours-table">
                  <tbody>
                    <tr><th scope="row">평일 (월–금)</th><td>08:30 – 18:00</td></tr>
                    <tr><th scope="row">토요일</th><td>08:30 – 13:00 <small>(점심시간 없이 진료)</small></td></tr>
                    <tr className="lunch"><th scope="row">점심시간</th><td>13:00 – 14:00 (평일)</td></tr>
                    <tr><th scope="row">일요일·공휴일</th><td className="closed">휴진</td></tr>
                    <tr><th scope="row">내시경 검사</th><td>평일·토요일 오전 (예약제)</td></tr>
                  </tbody>
                </table>
                <p className="hours-note">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="9" /><path d="M12 8v4M12 16h.01" />
                  </svg>
                  <span>수면내시경은 검사 후 30분 이상 회복이 필요하므로 보호자 동반 또는 대중교통 이용을 권장합니다. 접수 마감은 진료 종료 30분 전입니다.</span>
                </p>
              </div>
              <div className="info-card reveal" data-delay="1">
                <div className="info-card__head">
                  <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z" /><circle cx="12" cy="10" r="3" />
                  </svg>
                  <h3>오시는 길 · 주차</h3>
                </div>
                <div className="map-visual" aria-hidden="true">
                  <svg viewBox="0 0 480 190" width="100%">
                    <rect width="480" height="190" fill="#F0FDFA" />
                    <path d="M0 60h480M0 130h480M90 0v190M230 0v190M370 0v190" stroke="#99E5DB" strokeWidth="6" opacity=".55" />
                    <path d="M0 95h480" stroke="#0D9488" strokeWidth="10" opacity=".28" />
                    <rect x="106" y="18" width="70" height="30" rx="6" fill="#CCFBF1" />
                    <rect x="250" y="140" width="86" height="32" rx="6" fill="#CCFBF1" />
                    <rect x="392" y="20" width="64" height="28" rx="6" fill="#CCFBF1" />
                    <circle cx="230" cy="95" r="26" fill="#0D9488" opacity=".16" />
                    <circle cx="230" cy="95" r="15" fill="#0D9488" opacity=".25" />
                    <path d="M230 72c-9 0-16 7-16 15.5 0 11 16 25.5 16 25.5s16-14.5 16-25.5C246 79 239 72 230 72z" fill="#0F766E" />
                    <path d="M225 87.5h10M230 82.5v10" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" />
                    <rect x="96" y="112" width="52" height="24" rx="12" fill="#fff" stroke="#0D9488" strokeWidth="1.6" />
                    <text x="122" y="128" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0F766E" fontFamily="sans-serif">망원역</text>
                    <text x="230" y="130" textAnchor="middle" fontSize="12" fontWeight="800" fill="#115E59" fontFamily="sans-serif">온빛내과</text>
                  </svg>
                </div>
                <ul className="addr-list">
                  <li>
                    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z" /><circle cx="12" cy="10" r="3" />
                    </svg>
                    <span><b>서울특별시 마포구 월드컵로 123, 온빛메디컬타워 3–4층</b><br />(망원동, 6호선 망원역 2번 출구 도보 3분)</span>
                  </li>
                  <li>
                    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 17h14l-1.5-6.5a2 2 0 0 0-2-1.5h-7a2 2 0 0 0-2 1.5L5 17zM7 17v2m10-2v2M8 12.5h8" />
                      <circle cx="8" cy="17" r=".5" /><circle cx="16" cy="17" r=".5" />
                    </svg>
                    <span><b>주차 안내</b> — 건물 지하 1–3층 (검진 고객 3시간 무료, 발렛 지원). 만차 시 인근 공영주차장 주차권을 드립니다.</span>
                  </li>
                  <li>
                    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="4" y="3" width="16" height="14" rx="3" /><path d="M8 21h8M9 17v4m6-4v4M8 8h8M8 12h4" />
                    </svg>
                    <span><b>버스</b> — 망원우체국 정류장 하차 (271, 673, 7013A/B, 마포08) 도보 2분</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* ── FAQ ────────────────────────────────── */}
        <section className="section" id="t18-faq" aria-labelledby="t18-faq-title">
          <div className="container">
            <div className="section-head section-head--center reveal">
              <span className="eyebrow">자주 묻는 질문</span>
              <h2 id="t18-faq-title">검진 전, <em>이것만은 확인</em>하세요</h2>
              <p>더 궁금한 점은 진료 시간 내 전화(02-1234-5678)로 문의해 주세요.</p>
            </div>
            <div className="faq-list reveal">
              {FAQS.map((faq, i) => (
                <FaqItem
                  key={faq.q}
                  question={faq.q}
                  answer={faq.a}
                  open={openFaq === i}
                  onToggle={() => setOpenFaq(openFaq === i ? -1 : i)}
                />
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* ── 푸터 ──────────────────────────────────── */}
      <footer className="footer">
        <div className="container">
          <div className="footer__grid">
            <div className="footer__brand">
              <div className="brand">
                <span className="brand__mark" aria-hidden="true"><CrossMark /></span>
                <span>온빛내과<small>건강검진센터</small></span>
              </div>
              <p>가족을 진료하는 마음으로, 과잉 없는 정직한 진료와 정밀한 검진을 약속하는 마포 망원동의 동네 주치의입니다.</p>
            </div>
            <div>
              <h4>진료 안내</h4>
              <ul>
                <li><a href="#t18-departments" onClick={(e) => scrollToId(e, 't18-departments')}>진료과목</a></li>
                <li><a href="#t18-programs" onClick={(e) => scrollToId(e, 't18-programs')}>검진 프로그램</a></li>
                <li><a href="#t18-doctors" onClick={(e) => scrollToId(e, 't18-doctors')}>의료진 소개</a></li>
                <li><a href="#t18-faq" onClick={(e) => scrollToId(e, 't18-faq')}>자주 묻는 질문</a></li>
              </ul>
            </div>
            <div>
              <h4>진료 시간</h4>
              <ul>
                <li>평일 08:30 – 18:00</li>
                <li>토요일 08:30 – 13:00</li>
                <li>점심시간 13:00 – 14:00</li>
                <li>일요일·공휴일 휴진</li>
              </ul>
            </div>
            <div>
              <h4>예약·문의</h4>
              <a className="footer__tel" href="tel:0212345678">02-1234-5678</a>
              <p className="footer__tel-note">진료 시간 내 상담 가능</p>
              <ul>
                <li>서울특별시 마포구 월드컵로 123</li>
                <li>온빛메디컬타워 3–4층</li>
                <li>onbit@onbitclinic.co.kr</li>
              </ul>
            </div>
          </div>
          <div className="footer__bottom">
            <span>© 2026 온빛내과 건강검진센터. All rights reserved.</span>
            <span>대표자: 김도현 · 사업자등록번호 123-45-67890 · 본 페이지는 데모용 템플릿입니다.</span>
          </div>
        </div>
      </footer>
    </div>
  )
}
