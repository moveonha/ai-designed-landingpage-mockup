// Template 19: 치과 랜딩페이지 (이로운치과) — 스카이블루 #38BDF8~#0EA5E9 + 화이트, 둥근 디자인 언어
import { useEffect, useRef, useState } from 'react'

export const meta = {
  id: '19',
  name: '치과 랜딩페이지',
  brand: '이로운치과',
  category: '의료',
  color: 'linear-gradient(135deg,#7DD3FC 0%,#38BDF8 45%,#0284C7 100%)',
  concept: '치과 공포를 덜어주는 스카이블루 둥근 디자인 — 무통치료 스텝 다이어그램과 안심 가격 공개로 신뢰를 주는 동네 주치의 치과',
}

/* ============================================================
   데이터
   ============================================================ */
const SERVICES = [
  {
    icon: 't19-sym-implant',
    title: '임플란트',
    desc: '3D CT 기반 네비게이션 식립으로 절개를 최소화합니다. 뼈이식·상악동거상술 등 어려운 케이스도 대학병원 수준으로.',
    tags: ['네비게이션 식립', '뼈이식', '10년 보증'],
  },
  {
    icon: 't19-sym-braces',
    title: '치아교정',
    desc: '교정과 전문의가 성장기부터 성인까지 맞춤 설계합니다. 투명교정·설측교정 등 눈에 띄지 않는 장치도 준비되어 있습니다.',
    tags: ['투명교정', '부분교정', '성장기 교정'],
  },
  {
    icon: 't19-sym-cosmetic',
    title: '심미치료',
    desc: '라미네이트·올세라믹·전문가 미백까지. 자연치아의 투명감을 살리는 색조 맞춤 설계로 어색하지 않은 미소를 만듭니다.',
    tags: ['라미네이트', '전문가 미백', '잇몸 성형'],
  },
  {
    icon: 't19-sym-brush',
    title: '일반·예방진료',
    desc: '충치·신경치료·스케일링·잇몸치료. 치아를 살릴 수 있다면 끝까지 살리는 보존 중심 진료가 저희의 원칙입니다.',
    tags: ['충치·신경치료', '스케일링', '어린이 진료'],
  },
]

const STEPS = [
  {
    title: '편안한 상담',
    desc: '불편한 곳과 걱정되는 점을 충분히 듣습니다. 진료 강요는 없습니다.',
    icon: (
      <svg viewBox="0 0 24 24" style={{ color: '#0284C7' }} aria-hidden="true">
        <use href="#t19-sym-heart" />
      </svg>
    ),
  },
  {
    title: '3D 정밀 진단',
    desc: '저선량 3D CT·구강스캐너로 눈에 보이지 않는 부분까지 확인합니다.',
    icon: (
      <svg viewBox="0 0 24 24" style={{ color: '#0284C7' }} aria-hidden="true">
        <circle cx="10.5" cy="10.5" r="6.5" fill="none" stroke="currentColor" strokeWidth="2" />
        <path d="m15.4 15.4 5 5" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
        <path d="M8 10.5h5M10.5 8v5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: '맞춤 치료 계획',
    desc: '치료 방법·기간·총비용을 서면으로 안내하고 함께 결정합니다.',
    icon: (
      <svg viewBox="0 0 24 24" style={{ color: '#0284C7' }} aria-hidden="true">
        <rect x="4" y="3.5" width="16" height="17" rx="3" fill="none" stroke="currentColor" strokeWidth="2" />
        <path d="M8 8.5h8M8 12h8M8 15.5h5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: '무통 치료',
    desc: '컴퓨터 무통마취와 수면진료 옵션으로 통증과 공포를 줄입니다.',
    icon: (
      <svg viewBox="0 0 48 48" style={{ color: '#0284C7' }} aria-hidden="true">
        <use href="#t19-sym-implant" />
      </svg>
    ),
  },
  {
    title: '평생 정기 관리',
    desc: '치료 후 리콜 검진과 관리 알림으로 건강한 상태를 오래 지킵니다.',
    icon: (
      <svg viewBox="0 0 48 48" style={{ color: '#0284C7' }} aria-hidden="true">
        <use href="#t19-sym-shield" />
      </svg>
    ),
  },
]

const DOCTORS = [
  {
    role: '대표원장',
    name: '김이로',
    title: '보철과 전문의',
    major: '임플란트 · 보철 · 전악 재건',
    avatar: 't19-sym-doctor',
    career: [
      '서울대학교 치의학대학원 졸업',
      '대한치과보철학회 인정의',
      '임플란트 식립 12,000례 이상',
      '국제임플란트학회(ICOI) 정회원',
    ],
  },
  {
    role: '교정원장',
    name: '박하늘',
    title: '교정과 전문의',
    major: '투명교정 · 성장기 교정 · 부분교정',
    avatar: 't19-sym-doctor-w',
    career: [
      '연세대학교 치과대학 졸업',
      '대한치과교정학회 인정의',
      '인비절라인 다이아몬드 등급',
      '미국교정학회(AAO) 정회원',
    ],
  },
  {
    role: '진료원장',
    name: '정미소',
    title: '통합치의학과 전문의',
    major: '보존 · 심미 · 소아 및 가족 진료',
    avatar: 't19-sym-doctor-w',
    career: [
      '경희대학교 치과대학 졸업',
      '대한심미치과학회 정회원',
      '현미경 신경치료 세부 수련',
      '겁 많은 어린이 진료 전담',
    ],
  },
]

const STATS = [
  { target: 12000, format: 'comma', suffix: '례+', label: '누적 임플란트 식립', icon: 't19-sym-implant', vb: '0 0 48 48' },
  { target: 98.7, decimals: 1, suffix: '%', label: '환자 만족도', icon: 't19-sym-heart', vb: '0 0 24 24' },
  { target: 15, suffix: '년', label: '연남동 한자리 진료', icon: 't19-sym-calendar', vb: '0 0 24 24' },
  { target: 92, suffix: '%', label: '정기검진 재방문율', icon: 't19-sym-shield', vb: '0 0 48 48' },
]

const REVIEWS = [
  {
    text: '"치과 공포증이 심해서 10년 넘게 미뤘어요. 첫날 치료 없이 상담만 하고 보내주시더라고요. 그게 오히려 믿음이 생겨서 임플란트 3개를 여기서 했습니다. 수면으로 진행해서 정말 아픈 기억이 없어요."',
    initial: '김',
    name: '김O주 님 (54세)',
    detail: '임플란트 · 수면진료',
    grad: 'linear-gradient(135deg,#38BDF8,#0284C7)',
  },
  {
    text: `"다른 곳에서 견적 700만 원 받고 왔는데, 여기서는 '이 치아 두 개는 살릴 수 있다'며 신경치료를 권해주셨어요. 결과적으로 비용이 절반 아래로 줄었습니다. 아이 정기검진도 이제 무조건 여기로 다녀요."`,
    initial: '박',
    name: '박O현 님 (38세)',
    detail: '신경치료 · 가족 정기검진',
    grad: 'linear-gradient(135deg,#2DD4BF,#0D9488)',
  },
  {
    text: '"투명교정 18개월 마치고 유지장치까지 받았습니다. 매번 진행 상황을 사진으로 비교해 보여주셔서 돈이 어디에 쓰이는지 명확했어요. 야간진료가 있어서 퇴근하고 다닐 수 있었던 것도 큰 장점."',
    initial: '이',
    name: '이O은 님 (29세)',
    detail: '투명교정 18개월',
    grad: 'linear-gradient(135deg,#A78BFA,#7C3AED)',
  },
]

const PRICES = [
  {
    featured: true,
    flag: '가장 많이 찾는 진료',
    icon: 't19-sym-implant',
    title: '임플란트',
    sub: '국산 프리미엄 ~ 수입 브랜드',
    range: [['90', '만원'], ['180', '만원']],
    per: '1개 기준 · 지르코니아 크라운 포함',
    items: [
      '3D CT 진단·식립 가이드 비용 포함',
      '뼈이식 필요 시 사전 고지 후 진행',
      '정기검진 조건 10년 보증서 발급',
      '만 65세 이상 건강보험 적용 안내',
    ],
    cta: '임플란트 상담 예약',
  },
  {
    icon: 't19-sym-braces',
    title: '치아교정',
    sub: '부분교정부터 전체 투명교정까지',
    range: [['150', '만원'], ['650', '만원']],
    per: '부분 150~250 · 전체 350~650',
    items: [
      '정밀 진단·치료 시뮬레이션 포함',
      '월 조정료 없는 총액제 운영',
      '유지장치 1회 무상 제공',
      '무이자 분납 12~24개월 가능',
    ],
    cta: '교정 상담 예약',
  },
  {
    icon: 't19-sym-cosmetic',
    title: '미백 · 심미',
    sub: '전문가 미백 · 라미네이트',
    range: [['25', '만원'], ['45', '만원']],
    per: '전문가 미백 기준 · 라미네이트 별도 상담',
    items: [
      '시린 증상 최소화 저자극 프로토콜',
      '자가 미백 키트 포함 패키지',
      '치료 전후 색조 기록 제공',
      '스케일링은 연 1회 건강보험 적용',
    ],
    cta: '미백 상담 예약',
  },
]

const FAQS = [
  {
    q: '치과 공포증이 심한데, 정말 안 아프게 치료받을 수 있나요?',
    a: '네, 걱정 마세요. 마취 주사 전 표면마취 연고를 먼저 바르고, 컴퓨터 제어 무통마취기로 아주 천천히 주입해 주삿바늘의 통증을 크게 줄입니다. 공포감이 큰 분께는 의식하진정(수면) 진료를 권해드리며, 치료 중 손을 들면 언제든 즉시 멈춥니다. 첫날은 치료 없이 상담만 받고 가셔도 됩니다.',
  },
  {
    q: '상담 후 치료를 안 받아도 되나요? 비용이 발생하나요?',
    a: '물론입니다. 구강 검진과 상담은 부담 없이 받아보시고, 치료 여부는 댁에서 충분히 고민하고 결정하세요. 타 병원 견적과 비교하셔도 좋습니다. 파노라마 촬영 등 검사가 필요한 경우에는 건강보험 수가 기준의 검사비만 발생하며, 사전에 먼저 안내드립니다.',
  },
  {
    q: '임플란트 10년 보증은 어떤 조건인가요?',
    a: '식립 후 연 1회 이상 정기검진을 받아주시면 10년간 보증서가 유효합니다. 보증 기간 내 픽스처(뿌리) 문제 발생 시 무상으로 재식립해 드립니다. 보철물(크라운) 파손은 원인에 따라 무상 또는 실비로 처리되며, 조건은 보증서에 모두 명시해 드립니다.',
  },
  {
    q: '건강보험이 적용되는 진료는 어떤 것들인가요?',
    a: '스케일링(연 1회), 충치·신경치료, 잇몸치료, 발치 등 대부분의 일반 진료는 건강보험이 적용됩니다. 만 65세 이상은 임플란트 2개, 틀니에도 보험이 적용되어 본인부담률 30% 수준으로 받으실 수 있습니다. 접수 시 자격을 확인해 가장 유리한 방향으로 안내드립니다.',
  },
  {
    q: '아이도 함께 진료받을 수 있나요?',
    a: "네, 겁 많은 어린이 진료를 전담하는 정미소 원장이 있습니다. 첫 방문에는 진료 의자에 앉아보고 기구를 구경하는 '적응 방문'부터 시작해 치과를 무서운 곳으로 기억하지 않게 합니다. 불소도포·실란트 등 예방 진료와 유치 충치 치료, 부모님 진료 중 대기 공간도 마련되어 있습니다.",
  },
  {
    q: '진료비 분납이나 카드 할부가 가능한가요?',
    a: '가능합니다. 교정은 치료 단계에 따른 무이자 분납(12~24개월)을 운영하고, 임플란트 등 외과 진료도 치료 진행 단계별 분할 결제가 가능합니다. 모든 카드사 할부를 지원하며, 현금영수증·진료비 세부 내역서는 요청 없이도 발급해 드립니다.',
  },
]

const NAV_LINKS = [
  ['#t19-services', '진료과목'],
  ['#t19-process', '치료과정'],
  ['#t19-doctors', '의료진'],
  ['#t19-reviews', '치료후기'],
  ['#t19-pricing', '진료비 안내'],
  ['#t19-location', '오시는 길'],
  ['#t19-faq', 'FAQ'],
]

/* ============================================================
   보조 컴포넌트 (파일 내 전용)
   ============================================================ */
function StepLink() {
  return (
    <span className="step-link" aria-hidden="true">
      <svg viewBox="0 0 100 14" preserveAspectRatio="none">
        <path className="dash" d="M2 7h86" />
        <path className="arrow-head" d="M88 1l10 6-10 6z" />
      </svg>
    </span>
  )
}

function Stars() {
  return (
    <div className="review-stars" aria-label="별점 5점 만점에 5점">
      {[0, 1, 2, 3, 4].map((i) => (
        <svg key={i} viewBox="0 0 24 24">
          <use href="#t19-sym-star" />
        </svg>
      ))}
    </div>
  )
}

function CheckLi({ children }) {
  return (
    <li>
      <svg viewBox="0 0 24 24" style={{ color: '#0EA5E9' }}>
        <use href="#t19-sym-check" />
      </svg>
      {children}
    </li>
  )
}

/* ============================================================
   메인 컴포넌트
   ============================================================ */
export default function T19Dental() {
  const rootRef = useRef(null)
  const menuRef = useRef(null)
  const burgerRef = useRef(null)
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [openFaq, setOpenFaq] = useState(0)

  /* 헤더 스크롤 그림자 */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  /* 모바일 메뉴 — ESC·바깥 클릭·리사이즈 닫힘 */
  useEffect(() => {
    if (!menuOpen) return
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setMenuOpen(false)
        burgerRef.current && burgerRef.current.focus()
      }
    }
    const onClickOutside = (e) => {
      if (
        menuRef.current && !menuRef.current.contains(e.target) &&
        burgerRef.current && !burgerRef.current.contains(e.target)
      ) {
        setMenuOpen(false)
      }
    }
    const onResize = () => {
      if (window.innerWidth > 920) setMenuOpen(false)
    }
    document.addEventListener('keydown', onKey)
    document.addEventListener('click', onClickOutside)
    window.addEventListener('resize', onResize)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('click', onClickOutside)
      window.removeEventListener('resize', onResize)
    }
  }, [menuOpen])

  /* IntersectionObserver 스크롤 등장 + 숫자 카운트업 */
  useEffect(() => {
    const root = rootRef.current
    if (!root) return
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const revealEls = root.querySelectorAll('.reveal, .reveal-scale')
    const counters = root.querySelectorAll('.count')
    const rafIds = []

    const fmt = (v, decimals, useComma) => {
      let s = v.toFixed(decimals)
      if (useComma) {
        const parts = s.split('.')
        parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',')
        s = parts.join('.')
      }
      return s
    }

    const animateCount = (el) => {
      const target = parseFloat(el.dataset.target)
      const decimals = parseInt(el.dataset.decimals || '0', 10)
      const useComma = el.dataset.format === 'comma'
      if (prefersReduced) {
        el.textContent = fmt(target, decimals, useComma)
        return
      }
      const duration = 1800
      let start = null
      const frame = (ts) => {
        if (start === null) start = ts
        const p = Math.min((ts - start) / duration, 1)
        const eased = 1 - Math.pow(1 - p, 3) /* easeOutCubic */
        el.textContent = fmt(target * eased, decimals, useComma)
        if (p < 1) rafIds.push(requestAnimationFrame(frame))
      }
      rafIds.push(requestAnimationFrame(frame))
    }

    if (prefersReduced || !('IntersectionObserver' in window)) {
      revealEls.forEach((el) => el.classList.add('in'))
      counters.forEach(animateCount)
      return
    }

    const revealObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in')
            obs.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.14, rootMargin: '0px 0px -6% 0px' },
    )
    revealEls.forEach((el) => revealObserver.observe(el))

    const countObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCount(entry.target)
            obs.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.5 },
    )
    counters.forEach((el) => countObserver.observe(el))

    return () => {
      revealObserver.disconnect()
      countObserver.disconnect()
      rafIds.forEach((id) => cancelAnimationFrame(id))
    }
  }, [])

  /* 부드러운 앵커 스크롤 (고정 헤더 오프셋 보정) */
  const goTo = (e, id) => {
    e.preventDefault()
    setMenuOpen(false)
    const target = rootRef.current && rootRef.current.querySelector(id)
    if (!target) return
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const top = target.getBoundingClientRect().top + window.scrollY - 66
    window.scrollTo({ top: Math.max(top, 0), behavior: prefersReduced ? 'auto' : 'smooth' })
  }

  const toggleFaq = (i) => setOpenFaq((cur) => (cur === i ? -1 : i))

  return (
    <div className="t19" ref={rootRef}>
      <style>{`
@import url('https://fonts.googleapis.com/css2?family=Jua&display=swap');

/* ============================================================
   0. 디자인 토큰 (t19 스코프)
   ============================================================ */
.t19{
  --sky-50:#F0F9FF;
  --sky-100:#E0F2FE;
  --sky-200:#BAE6FD;
  --sky-300:#7DD3FC;
  --sky-400:#38BDF8;
  --sky-500:#0EA5E9;
  --sky-600:#0284C7;
  --sky-700:#0369A1;
  --sky-800:#075985;
  --ink:#0C3A5B;
  --ink-deep:#082F49;
  --ink-soft:#3D6B8C;
  --white:#FFFFFF;
  --mint:#99F6E4;
  --peach:#FED7AA;
  --radius-sm:14px;
  --radius-md:22px;
  --radius-lg:32px;
  --radius-xl:44px;
  --shadow-soft:0 6px 24px rgba(14,165,233,.10);
  --shadow-float:0 16px 40px rgba(3,105,161,.14);
  --shadow-pop:0 22px 56px rgba(3,105,161,.20);
  --font-sans:"Pretendard Variable",Pretendard,-apple-system,BlinkMacSystemFont,"Segoe UI","Apple SD Gothic Neo","Noto Sans KR","Malgun Gothic",sans-serif;
  --font-round:"Jua",var(--font-sans);
  --nav-h:76px;
  --ease-bounce:cubic-bezier(.34,1.56,.64,1);
  --ease-out:cubic-bezier(.22,1,.36,1);

  font-family:var(--font-sans);
  color:var(--ink);
  background:var(--white);
  line-height:1.65;
  font-size:16px;
  word-break:keep-all;
  overflow-x:clip;
}

/* ============================================================
   1. 스코프 리셋
   ============================================================ */
.t19, .t19 *, .t19 *::before, .t19 *::after{margin:0;padding:0;box-sizing:border-box}
.t19 img, .t19 svg{display:block;max-width:100%}
.t19 button{font:inherit;cursor:pointer;border:none;background:none;color:inherit}
.t19 a{color:inherit;text-decoration:none}
.t19 ul, .t19 ol{list-style:none}
.t19 main{overflow-x:clip}
.t19 ::selection{background:var(--sky-200);color:var(--ink-deep)}

.t19 .skip-link{
  position:absolute;left:-9999px;top:0;z-index:2000;
  background:var(--sky-700);color:#fff;padding:12px 20px;border-radius:0 0 16px 0;font-weight:700;
}
.t19 .skip-link:focus{left:0}

.t19 .container{width:min(1160px,calc(100% - 48px));margin-inline:auto}
@media (max-width:560px){.t19 .container{width:calc(100% - 40px)}}

/* ============================================================
   2. 타이포그래피 스케일
   ============================================================ */
.t19 h1, .t19 h2, .t19 h3, .t19 h4{line-height:1.3;color:var(--ink-deep);letter-spacing:-.01em}
.t19 .sec-eyebrow{
  display:inline-flex;align-items:center;gap:8px;
  font-weight:800;font-size:.85rem;letter-spacing:.14em;
  color:var(--sky-600);text-transform:uppercase;
  background:var(--sky-50);border:1.5px solid var(--sky-200);
  padding:8px 18px;border-radius:999px;margin-bottom:18px;
}
.t19 .sec-eyebrow::before{content:"";width:8px;height:8px;border-radius:50%;background:var(--sky-400)}
.t19 .sec-title{
  font-size:clamp(1.7rem,3.6vw,2.5rem);font-weight:800;margin-bottom:14px;
}
.t19 .sec-title .accent{color:var(--sky-600)}
.t19 .sec-desc{font-size:clamp(1rem,1.6vw,1.13rem);color:var(--ink-soft);max-width:620px}
.t19 .sec-head{margin-bottom:clamp(36px,6vw,60px)}
.t19 .sec-head.center{text-align:center}
.t19 .sec-head.center .sec-desc{margin-inline:auto}

/* ============================================================
   3. 고정 내비게이션
   ============================================================ */
.t19 .site-header{
  position:fixed;inset:0 0 auto 0;z-index:1000;height:var(--nav-h);
  background:rgba(255,255,255,.86);
  -webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px);
  transition:box-shadow .3s ease,background .3s ease;
}
.t19 .site-header.scrolled{box-shadow:0 4px 24px rgba(3,105,161,.10);background:rgba(255,255,255,.96)}
.t19 .nav-wrap{height:var(--nav-h);display:flex;align-items:center;justify-content:space-between;gap:16px}
.t19 .brand{display:flex;align-items:center;gap:10px}
.t19 .brand-mark{width:42px;height:42px;flex:none}
.t19 .brand-name{font-family:var(--font-round);font-size:1.42rem;color:var(--sky-700);letter-spacing:.01em;line-height:1}
.t19 .brand-name small{display:block;font-family:var(--font-sans);font-size:.62rem;font-weight:700;color:var(--ink-soft);letter-spacing:.28em;margin-top:3px}
.t19 .nav-links{display:flex;align-items:center;gap:4px}
.t19 .nav-links a{
  padding:10px 15px;border-radius:999px;font-weight:600;font-size:.96rem;color:var(--ink);
  transition:background .25s ease,color .25s ease;
}
.t19 .nav-links a:hover{background:var(--sky-50);color:var(--sky-700)}
.t19 .nav-cta{
  display:inline-flex;align-items:center;gap:8px;
  background:linear-gradient(135deg,var(--sky-600),var(--sky-700));
  color:#fff !important;font-weight:700;padding:11px 22px !important;border-radius:999px;
  box-shadow:0 6px 18px rgba(3,105,161,.28);
  transition:transform .25s var(--ease-bounce),box-shadow .25s ease;
}
.t19 .nav-cta:hover{transform:translateY(-2px);box-shadow:0 10px 24px rgba(3,105,161,.34);background:linear-gradient(135deg,var(--sky-600),var(--sky-700))}
.t19 .hamburger{
  display:none;width:48px;height:48px;border-radius:16px;
  background:var(--sky-50);border:1.5px solid var(--sky-200);
  align-items:center;justify-content:center;flex-direction:column;gap:5px;
  transition:background .25s ease;
}
.t19 .hamburger:hover{background:var(--sky-100)}
.t19 .hamburger .bar{
  width:20px;height:2.4px;border-radius:99px;background:var(--sky-700);
  transition:transform .3s var(--ease-out),opacity .2s ease;
}
.t19 .hamburger[aria-expanded="true"] .bar:nth-child(1){transform:translateY(7.4px) rotate(45deg)}
.t19 .hamburger[aria-expanded="true"] .bar:nth-child(2){opacity:0}
.t19 .hamburger[aria-expanded="true"] .bar:nth-child(3){transform:translateY(-7.4px) rotate(-45deg)}

.t19 .mobile-menu{
  position:fixed;top:var(--nav-h);left:0;right:0;z-index:990;
  background:rgba(255,255,255,.98);
  -webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px);
  border-bottom:1.5px solid var(--sky-100);
  padding:14px 24px 26px;display:none;
  box-shadow:0 24px 40px rgba(3,105,161,.12);
  border-radius:0 0 28px 28px;
}
.t19 .mobile-menu.open{display:block;animation:t19MenuDrop .32s var(--ease-out)}
@keyframes t19MenuDrop{from{opacity:0;transform:translateY(-14px)}to{opacity:1;transform:translateY(0)}}
.t19 .mobile-menu a{
  display:flex;align-items:center;justify-content:space-between;
  padding:15px 10px;font-weight:700;font-size:1.05rem;color:var(--ink);
  border-bottom:1px dashed var(--sky-100);
}
.t19 .mobile-menu a::after{content:"→";color:var(--sky-400);font-weight:400}
.t19 .mobile-menu a:last-of-type{border-bottom:none}
.t19 .mobile-menu .m-cta{
  margin-top:14px;background:linear-gradient(135deg,var(--sky-600),var(--sky-700));
  color:#fff;border-radius:999px;justify-content:center;gap:8px;padding:15px;
  box-shadow:0 8px 20px rgba(3,105,161,.28);border-bottom:none;
}
.t19 .mobile-menu .m-cta::after{content:""}

@media (max-width:920px){
  .t19 .nav-links{display:none}
  .t19 .hamburger{display:inline-flex}
}

/* ============================================================
   4. 히어로
   ============================================================ */
.t19 .hero{
  position:relative;
  padding:calc(var(--nav-h) + clamp(48px,9vw,96px)) 0 clamp(90px,12vw,150px);
  background:linear-gradient(180deg,var(--sky-50) 0%,var(--sky-100) 62%,#D3EEFC 100%);
  overflow:hidden;
}
.t19 .hero-blob{position:absolute;border-radius:50%;filter:blur(2px);pointer-events:none}
.t19 .hero-blob.b1{
  width:520px;height:520px;top:-180px;right:-140px;
  background:radial-gradient(circle at 30% 30%,rgba(125,211,252,.55),rgba(56,189,248,.12) 70%);
  animation:t19BlobFloat 9s ease-in-out infinite alternate;
}
.t19 .hero-blob.b2{
  width:340px;height:340px;bottom:-120px;left:-110px;
  background:radial-gradient(circle at 60% 40%,rgba(153,246,228,.5),rgba(153,246,228,.06) 72%);
  animation:t19BlobFloat 11s ease-in-out infinite alternate-reverse;
}
@keyframes t19BlobFloat{from{transform:translate(0,0) scale(1)}to{transform:translate(-24px,20px) scale(1.06)}}
.t19 .hero-inner{
  position:relative;z-index:2;
  display:grid;grid-template-columns:1.08fr .92fr;gap:clamp(32px,5vw,64px);align-items:center;
}
.t19 .hero-badge{
  display:inline-flex;align-items:center;gap:9px;
  background:#fff;border:1.5px solid var(--sky-200);border-radius:999px;
  padding:9px 18px;font-size:.88rem;font-weight:700;color:var(--sky-700);
  box-shadow:var(--shadow-soft);margin-bottom:22px;
}
.t19 .hero-badge svg{width:17px;height:17px;flex:none}
.t19 .hero-title{
  font-size:clamp(2.05rem,5vw,3.35rem);font-weight:800;line-height:1.24;
  letter-spacing:-.02em;margin-bottom:20px;
}
.t19 .hero-title .soft{
  font-family:var(--font-round);font-weight:400;color:var(--sky-600);
  letter-spacing:0;
}
.t19 .hero-title .wavy{
  text-decoration:underline wavy var(--sky-300) 3px;text-underline-offset:8px;
}
.t19 .hero-copy{font-size:clamp(1rem,1.8vw,1.16rem);color:var(--ink-soft);max-width:520px;margin-bottom:32px}
.t19 .hero-actions{display:flex;flex-wrap:wrap;gap:14px;margin-bottom:36px}
.t19 .btn{
  display:inline-flex;align-items:center;justify-content:center;gap:9px;
  border-radius:999px;font-weight:700;font-size:1.02rem;
  padding:16px 30px;transition:transform .25s var(--ease-bounce),box-shadow .25s ease,background .25s ease;
}
.t19 .btn svg{width:19px;height:19px}
.t19 .btn-primary{
  background:linear-gradient(135deg,var(--sky-600),var(--sky-700));color:#fff;
  box-shadow:0 10px 26px rgba(3,105,161,.30);
}
.t19 .btn-primary:hover{transform:translateY(-3px) scale(1.02);box-shadow:0 16px 34px rgba(3,105,161,.36)}
.t19 .btn-ghost{
  background:#fff;color:var(--sky-700);border:1.8px solid var(--sky-300);
  box-shadow:var(--shadow-soft);
}
.t19 .btn-ghost:hover{transform:translateY(-3px);background:var(--sky-50);border-color:var(--sky-400)}
.t19 .hero-trust{display:flex;flex-wrap:wrap;gap:10px 22px}
.t19 .hero-trust li{display:flex;align-items:center;gap:8px;font-size:.92rem;font-weight:600;color:var(--ink-soft)}
.t19 .hero-trust svg{width:18px;height:18px;flex:none}

/* 히어로 비주얼 — 치아 캐릭터 카드 */
.t19 .hero-visual{position:relative;display:flex;justify-content:center}
.t19 .tooth-stage{
  position:relative;width:min(420px,100%);aspect-ratio:1/1.04;
  background:radial-gradient(circle at 50% 38%,#fff 0%,var(--sky-50) 68%,var(--sky-100) 100%);
  border-radius:46% 54% 52% 48% / 50% 48% 52% 50%;
  box-shadow:var(--shadow-pop),inset 0 0 0 8px rgba(255,255,255,.6);
  display:flex;align-items:center;justify-content:center;
}
.t19 .tooth-hero-svg{width:66%;height:auto;animation:t19ToothBob 4.5s ease-in-out infinite}
@keyframes t19ToothBob{0%,100%{transform:translateY(0) rotate(-1.2deg)}50%{transform:translateY(-14px) rotate(1.2deg)}}
.t19 .float-chip{
  position:absolute;background:#fff;border-radius:20px;box-shadow:var(--shadow-float);
  padding:12px 18px;display:flex;align-items:center;gap:10px;
  font-size:.86rem;font-weight:700;color:var(--ink);
  border:1.5px solid var(--sky-100);
  animation:t19ChipFloat 5.5s ease-in-out infinite;
}
.t19 .float-chip svg{width:26px;height:26px;flex:none}
.t19 .float-chip small{display:block;font-weight:600;color:var(--ink-soft);font-size:.74rem}
.t19 .float-chip.c1{top:6%;left:-4%;animation-delay:.4s}
.t19 .float-chip.c2{bottom:16%;right:-6%;animation-delay:1.3s}
.t19 .float-chip.c3{bottom:-4%;left:8%;animation-delay:2.2s}
@keyframes t19ChipFloat{0%,100%{transform:translateY(0)}50%{transform:translateY(-10px)}}
.t19 .sparkle{position:absolute;animation:t19Twinkle 2.8s ease-in-out infinite}
.t19 .sparkle.s1{width:26px;top:12%;right:14%}
.t19 .sparkle.s2{width:18px;top:36%;left:6%;animation-delay:1s}
.t19 .sparkle.s3{width:14px;bottom:26%;right:8%;animation-delay:1.8s}
@keyframes t19Twinkle{0%,100%{opacity:.35;transform:scale(.85) rotate(0)}50%{opacity:1;transform:scale(1.1) rotate(18deg)}}

@media (max-width:920px){
  .t19 .hero-inner{grid-template-columns:1fr;text-align:center}
  .t19 .hero-copy{margin-inline:auto}
  .t19 .hero-actions,.t19 .hero-trust{justify-content:center}
  .t19 .hero-visual{margin-top:8px}
  .t19 .float-chip.c1{left:0}
  .t19 .float-chip.c2{right:0}
}
@media (max-width:430px){
  .t19 .float-chip{padding:10px 13px;font-size:.78rem}
  .t19 .float-chip.c3{display:none}
}

/* 물결 섹션 구분선 */
.t19 .wave-divider{display:block;width:100%;height:auto;margin-top:-1px}

/* ============================================================
   5. 공통 섹션 리듬
   ============================================================ */
.t19 .section{padding:clamp(72px,10vw,120px) 0}
.t19 .section.tint{background:var(--sky-50)}
.t19 .section.deep{
  background:linear-gradient(160deg,var(--sky-700) 0%,var(--sky-800) 100%);
  color:var(--sky-100);
}
.t19 .section.deep .sec-title{color:#fff}
.t19 .section.deep .sec-desc{color:var(--sky-200)}
.t19 .section.deep .sec-eyebrow{background:rgba(255,255,255,.1);border-color:rgba(255,255,255,.28);color:var(--sky-100)}
.t19 .section.deep .sec-eyebrow::before{background:var(--sky-300)}

/* ============================================================
   6. 진료 과목 카드
   ============================================================ */
.t19 .svc-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:22px}
.t19 .svc-card{
  background:#fff;border-radius:var(--radius-lg);padding:34px 26px 30px;
  border:1.5px solid var(--sky-100);box-shadow:var(--shadow-soft);
  transition:transform .35s var(--ease-bounce),box-shadow .35s ease,border-color .35s ease;
  position:relative;overflow:hidden;
}
.t19 .svc-card::after{
  content:"";position:absolute;right:-46px;top:-46px;width:120px;height:120px;border-radius:50%;
  background:radial-gradient(circle,var(--sky-100),transparent 70%);
  transition:transform .4s var(--ease-out);
}
.t19 .svc-card:hover{transform:translateY(-8px);box-shadow:var(--shadow-pop);border-color:var(--sky-300)}
.t19 .svc-card:hover::after{transform:scale(1.6)}
.t19 .svc-icon{
  width:72px;height:72px;border-radius:26px;margin-bottom:20px;
  background:linear-gradient(145deg,var(--sky-50),var(--sky-100));
  display:flex;align-items:center;justify-content:center;
  border:1.5px solid var(--sky-200);
  transition:transform .35s var(--ease-bounce);
}
.t19 .svc-card:hover .svc-icon{transform:rotate(-6deg) scale(1.06)}
.t19 .svc-icon svg{width:40px;height:40px}
.t19 .svc-card h3{font-size:1.22rem;font-weight:800;margin-bottom:10px}
.t19 .svc-card p{font-size:.94rem;color:var(--ink-soft);margin-bottom:16px;min-height:66px}
.t19 .svc-tags{display:flex;flex-wrap:wrap;gap:7px}
.t19 .svc-tags span{
  font-size:.76rem;font-weight:700;color:var(--sky-700);
  background:var(--sky-50);border:1px solid var(--sky-200);
  border-radius:999px;padding:4px 11px;
}
@media (max-width:1000px){.t19 .svc-grid{grid-template-columns:repeat(2,1fr)}}
@media (max-width:540px){.t19 .svc-grid{grid-template-columns:1fr}.t19 .svc-card p{min-height:0}}

/* ============================================================
   7. 치료 과정 스텝 다이어그램
   ============================================================ */
.t19 .steps-wrap{position:relative}
.t19 .steps{
  display:grid;grid-template-columns:repeat(5,1fr);gap:0;align-items:start;
}
.t19 .step{
  position:relative;text-align:center;padding:0 14px;
}
.t19 .step-bubble{
  position:relative;width:104px;height:104px;margin:0 auto 18px;
  background:#fff;border-radius:38px;
  border:2px solid var(--sky-200);
  display:flex;align-items:center;justify-content:center;
  box-shadow:var(--shadow-soft);
  transition:transform .35s var(--ease-bounce),border-color .3s ease,box-shadow .3s ease;
}
.t19 .step:hover .step-bubble{transform:translateY(-7px) rotate(-3deg);border-color:var(--sky-400);box-shadow:var(--shadow-float)}
.t19 .step-bubble svg{width:52px;height:52px}
.t19 .step-num{
  position:absolute;top:-12px;left:-12px;width:36px;height:36px;border-radius:50%;
  background:linear-gradient(135deg,var(--sky-500),var(--sky-700));color:#fff;
  font-family:var(--font-round);font-size:1.02rem;
  display:flex;align-items:center;justify-content:center;
  box-shadow:0 6px 14px rgba(3,105,161,.3);
  border:3px solid #fff;
}
.t19 .step h3{font-size:1.08rem;font-weight:800;margin-bottom:8px}
.t19 .step p{font-size:.87rem;color:var(--ink-soft);line-height:1.6}
.t19 .step-link{
  position:absolute;top:52px;right:calc(-50% + 52px + 14px);
  width:calc(100% - 104px - 28px + 28px);height:14px;pointer-events:none;
}
.t19 .step:last-child .step-link{display:none}
.t19 .step-link svg{width:100%;height:100%;overflow:visible}
.t19 .step-link .dash{
  stroke:var(--sky-300);stroke-width:2.6;stroke-dasharray:1 9;stroke-linecap:round;fill:none;
}
.t19 .step-link .arrow-head{fill:var(--sky-400)}
.t19 .steps-note{
  margin-top:44px;background:#fff;border:1.5px dashed var(--sky-300);
  border-radius:var(--radius-md);padding:20px 26px;
  display:flex;align-items:flex-start;gap:14px;
  font-size:.95rem;color:var(--ink-soft);
}
.t19 .steps-note svg{width:26px;height:26px;flex:none;margin-top:2px}
.t19 .steps-note strong{color:var(--sky-700)}
@media (max-width:920px){
  .t19 .steps{grid-template-columns:1fr;gap:8px;max-width:420px;margin-inline:auto}
  .t19 .step{
    display:grid;grid-template-columns:104px 1fr;gap:20px;text-align:left;
    align-items:center;padding:14px 0;
  }
  .t19 .step-bubble{margin:0}
  .t19 .step-link{
    top:auto;right:auto;left:45px;bottom:-26px;
    width:14px;height:44px;transform:none;
  }
  .t19 .step-link svg{transform:rotate(90deg);transform-origin:7px 7px}
  .t19 .step h3{margin-bottom:5px}
}

/* ============================================================
   8. 의료진 소개
   ============================================================ */
.t19 .greeting-card{
  background:#fff;border-radius:var(--radius-xl);
  box-shadow:var(--shadow-float);border:1.5px solid var(--sky-100);
  padding:clamp(30px,5vw,54px);
  display:grid;grid-template-columns:280px 1fr;gap:clamp(28px,4vw,52px);
  align-items:center;margin-bottom:clamp(40px,6vw,64px);
}
.t19 .greeting-portrait{
  background:linear-gradient(165deg,var(--sky-100),var(--sky-200));
  border-radius:40px;padding:18px;position:relative;overflow:hidden;
}
.t19 .greeting-portrait svg{width:100%;height:auto}
.t19 .greeting-text .quote-mark{
  font-family:var(--font-round);font-size:2.6rem;color:var(--sky-300);line-height:1;display:block;margin-bottom:6px;
}
.t19 .greeting-text h3{font-size:clamp(1.25rem,2.4vw,1.55rem);font-weight:800;margin-bottom:16px;line-height:1.45}
.t19 .greeting-text p{color:var(--ink-soft);font-size:.99rem;margin-bottom:14px}
.t19 .greeting-sign{
  display:flex;align-items:center;gap:12px;margin-top:22px;
  font-weight:700;color:var(--ink-deep);
}
.t19 .greeting-sign .sign-name{font-family:var(--font-round);font-size:1.3rem;color:var(--sky-700)}
.t19 .greeting-sign small{font-weight:600;color:var(--ink-soft)}
@media (max-width:820px){
  .t19 .greeting-card{grid-template-columns:1fr}
  .t19 .greeting-portrait{max-width:260px;margin-inline:auto}
  .t19 .greeting-text{text-align:center}
  .t19 .greeting-sign{justify-content:center}
}

.t19 .doc-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:24px}
.t19 .doc-card{
  background:#fff;border-radius:var(--radius-lg);overflow:hidden;
  border:1.5px solid var(--sky-100);box-shadow:var(--shadow-soft);
  transition:transform .35s var(--ease-bounce),box-shadow .35s ease;
}
.t19 .doc-card:hover{transform:translateY(-8px);box-shadow:var(--shadow-pop)}
.t19 .doc-photo{
  background:linear-gradient(170deg,var(--sky-100) 0%,var(--sky-200) 100%);
  padding:28px 28px 0;display:flex;justify-content:center;
}
.t19 .doc-photo svg{width:150px;height:auto}
.t19 .doc-body{padding:24px 26px 28px}
.t19 .doc-role{
  display:inline-block;font-size:.76rem;font-weight:800;letter-spacing:.06em;
  color:var(--sky-700);background:var(--sky-50);border:1px solid var(--sky-200);
  padding:4px 12px;border-radius:999px;margin-bottom:10px;
}
.t19 .doc-body h3{font-size:1.24rem;font-weight:800;margin-bottom:4px}
.t19 .doc-body h3 small{font-size:.85rem;font-weight:600;color:var(--ink-soft);margin-left:6px}
.t19 .doc-body .doc-major{font-size:.9rem;font-weight:700;color:var(--sky-600);margin-bottom:14px}
.t19 .doc-body ul{display:grid;gap:7px}
.t19 .doc-body li{
  font-size:.86rem;color:var(--ink-soft);display:flex;gap:8px;align-items:flex-start;
}
.t19 .doc-body li::before{
  content:"";width:6px;height:6px;border-radius:50%;background:var(--sky-300);
  flex:none;margin-top:8px;
}
@media (max-width:920px){.t19 .doc-grid{grid-template-columns:1fr;max-width:440px;margin-inline:auto}}

/* ============================================================
   9. 수치 카운트업 (사회적 증거)
   ============================================================ */
.t19 .stats-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:20px}
.t19 .stat-cell{
  background:rgba(255,255,255,.08);
  border:1.5px solid rgba(186,230,253,.25);
  border-radius:var(--radius-lg);padding:32px 22px;text-align:center;
  transition:background .3s ease,transform .3s var(--ease-bounce);
}
.t19 .stat-cell:hover{background:rgba(255,255,255,.14);transform:translateY(-5px)}
.t19 .stat-cell .num{
  font-family:var(--font-round);font-size:clamp(2rem,4vw,2.8rem);color:#fff;line-height:1.1;
  display:flex;align-items:baseline;justify-content:center;gap:2px;
}
.t19 .stat-cell .num .suffix{font-size:.55em;color:var(--sky-300)}
.t19 .stat-cell .label{margin-top:10px;font-size:.93rem;font-weight:600;color:var(--sky-200)}
.t19 .stat-cell svg{width:34px;height:34px;margin:0 auto 14px}
@media (max-width:820px){.t19 .stats-grid{grid-template-columns:repeat(2,1fr)}}

/* 후기 */
.t19 .review-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:22px;margin-top:clamp(44px,7vw,64px)}
.t19 .review-card{
  background:#fff;border-radius:var(--radius-lg);padding:28px 26px;
  color:var(--ink);box-shadow:var(--shadow-float);
  display:flex;flex-direction:column;gap:14px;
  transition:transform .35s var(--ease-bounce);
}
.t19 .review-card:hover{transform:translateY(-6px) rotate(-.5deg)}
.t19 .review-stars{display:flex;gap:3px}
.t19 .review-stars svg{width:18px;height:18px}
.t19 .review-card p{font-size:.94rem;color:var(--ink-soft);flex:1}
.t19 .review-meta{display:flex;align-items:center;gap:11px;border-top:1px dashed var(--sky-200);padding-top:14px}
.t19 .review-avatar{
  width:42px;height:42px;border-radius:50%;flex:none;
  display:flex;align-items:center;justify-content:center;
  font-family:var(--font-round);font-size:1.05rem;color:#fff;
}
.t19 .review-meta strong{font-size:.92rem;display:block;line-height:1.3}
.t19 .review-meta small{font-size:.78rem;color:var(--ink-soft)}
@media (max-width:920px){.t19 .review-grid{grid-template-columns:1fr;max-width:480px;margin-inline:auto}}

/* ============================================================
   10. 안심 가격 안내
   ============================================================ */
.t19 .price-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:24px;align-items:stretch}
.t19 .price-card{
  background:#fff;border-radius:var(--radius-lg);padding:34px 30px;
  border:1.5px solid var(--sky-100);box-shadow:var(--shadow-soft);
  display:flex;flex-direction:column;
  transition:transform .35s var(--ease-bounce),box-shadow .35s ease,border-color .3s ease;
  position:relative;
}
.t19 .price-card:hover{transform:translateY(-8px);box-shadow:var(--shadow-pop);border-color:var(--sky-300)}
.t19 .price-card.featured{
  border:2px solid var(--sky-400);
  box-shadow:var(--shadow-pop);
}
.t19 .price-flag{
  position:absolute;top:-15px;left:50%;transform:translateX(-50%);
  background:linear-gradient(135deg,var(--sky-500),var(--sky-700));color:#fff;
  font-size:.76rem;font-weight:800;letter-spacing:.05em;
  padding:6px 16px;border-radius:999px;box-shadow:0 6px 14px rgba(3,105,161,.3);
  white-space:nowrap;
}
.t19 .price-card .p-icon{
  width:58px;height:58px;border-radius:20px;margin-bottom:18px;
  background:linear-gradient(145deg,var(--sky-50),var(--sky-100));
  border:1.5px solid var(--sky-200);
  display:flex;align-items:center;justify-content:center;
}
.t19 .price-card .p-icon svg{width:32px;height:32px}
.t19 .price-card h3{font-size:1.28rem;font-weight:800;margin-bottom:4px}
.t19 .price-card .p-sub{font-size:.86rem;color:var(--ink-soft);margin-bottom:18px}
.t19 .price-value{
  font-size:1.9rem;font-weight:800;color:var(--sky-700);line-height:1.2;
  display:flex;align-items:baseline;gap:5px;flex-wrap:wrap;margin-bottom:4px;
}
.t19 .price-value small{font-size:.8rem;font-weight:600;color:var(--ink-soft)}
.t19 .price-per{font-size:.8rem;color:var(--ink-soft);margin-bottom:20px}
.t19 .price-card ul{display:grid;gap:10px;margin-bottom:24px;flex:1}
.t19 .price-card li{display:flex;gap:9px;font-size:.9rem;color:var(--ink-soft);align-items:flex-start}
.t19 .price-card li svg{width:18px;height:18px;flex:none;margin-top:2px}
.t19 .price-btn{
  display:flex;align-items:center;justify-content:center;gap:8px;
  border-radius:999px;padding:13px;font-weight:700;font-size:.96rem;
  background:var(--sky-50);color:var(--sky-700);border:1.6px solid var(--sky-300);
  transition:background .25s ease,transform .25s var(--ease-bounce);
}
.t19 .price-btn:hover{background:var(--sky-100);transform:translateY(-2px)}
.t19 .price-card.featured .price-btn{
  background:linear-gradient(135deg,var(--sky-600),var(--sky-700));color:#fff;border:none;
  box-shadow:0 8px 20px rgba(3,105,161,.28);
}
.t19 .price-promise{
  margin-top:34px;background:linear-gradient(135deg,var(--sky-50),#fff);
  border:1.5px solid var(--sky-200);border-radius:var(--radius-md);
  padding:24px 28px;display:grid;grid-template-columns:repeat(3,1fr);gap:18px;
}
.t19 .price-promise .pp{display:flex;gap:12px;align-items:flex-start}
.t19 .price-promise svg{width:30px;height:30px;flex:none}
.t19 .price-promise strong{display:block;font-size:.95rem;color:var(--ink-deep);margin-bottom:3px}
.t19 .price-promise span{font-size:.83rem;color:var(--ink-soft)}
.t19 .price-legal{margin-top:16px;font-size:.76rem;color:var(--ink-soft);text-align:center}
@media (max-width:920px){
  .t19 .price-grid{grid-template-columns:1fr;max-width:440px;margin-inline:auto}
  .t19 .price-promise{grid-template-columns:1fr;max-width:440px;margin-inline:auto}
}

/* ============================================================
   11. 예약 CTA 밴드
   ============================================================ */
.t19 .cta-band{
  position:relative;border-radius:var(--radius-xl);overflow:hidden;
  background:linear-gradient(135deg,var(--sky-600) 0%,var(--sky-800) 100%);
  padding:clamp(40px,7vw,68px) clamp(26px,6vw,72px);
  display:grid;grid-template-columns:1fr auto;gap:32px;align-items:center;
  box-shadow:var(--shadow-pop);
}
.t19 .cta-band::before,.t19 .cta-band::after{
  content:"";position:absolute;border-radius:50%;pointer-events:none;
}
.t19 .cta-band::before{width:300px;height:300px;top:-140px;right:-80px;background:rgba(255,255,255,.09)}
.t19 .cta-band::after{width:200px;height:200px;bottom:-100px;left:16%;background:rgba(255,255,255,.06)}
.t19 .cta-band h2{color:#fff;font-size:clamp(1.5rem,3.4vw,2.2rem);font-weight:800;margin-bottom:12px}
.t19 .cta-band p{color:var(--sky-200);font-size:1.02rem;max-width:520px}
.t19 .cta-band .cta-actions{display:flex;flex-direction:column;gap:12px;position:relative;z-index:1}
.t19 .btn-white{
  background:#fff;color:var(--sky-700);
  box-shadow:0 12px 28px rgba(8,47,73,.3);
}
.t19 .btn-white:hover{transform:translateY(-3px);box-shadow:0 18px 36px rgba(8,47,73,.36)}
.t19 .btn-line{
  background:transparent;color:#fff;border:1.8px solid rgba(255,255,255,.55);
}
.t19 .btn-line:hover{background:rgba(255,255,255,.12);transform:translateY(-3px)}
.t19 .cta-phone{
  display:flex;align-items:center;gap:8px;justify-content:center;
  color:var(--sky-100);font-size:.9rem;font-weight:600;
}
@media (max-width:820px){
  .t19 .cta-band{grid-template-columns:1fr;text-align:center}
  .t19 .cta-band p{margin-inline:auto}
  .t19 .cta-band .cta-actions{align-items:center}
}

/* ============================================================
   12. 위치 & 진료시간
   ============================================================ */
.t19 .info-grid{display:grid;grid-template-columns:1.05fr .95fr;gap:26px;align-items:stretch}
.t19 .info-card{
  background:#fff;border-radius:var(--radius-lg);border:1.5px solid var(--sky-100);
  box-shadow:var(--shadow-soft);padding:clamp(26px,4vw,38px);
}
.t19 .info-card h3{
  display:flex;align-items:center;gap:11px;font-size:1.28rem;font-weight:800;margin-bottom:22px;
}
.t19 .info-card h3 svg{width:30px;height:30px;flex:none}
.t19 .hours-table{width:100%;border-collapse:collapse}
.t19 .hours-table th,.t19 .hours-table td{
  padding:13px 6px;text-align:left;font-size:.95rem;border-bottom:1px dashed var(--sky-100);
}
.t19 .hours-table th{font-weight:700;color:var(--ink-deep);width:38%}
.t19 .hours-table td{color:var(--ink-soft);font-weight:500}
.t19 .hours-table tr:last-child th,.t19 .hours-table tr:last-child td{border-bottom:none}
.t19 .tag-night{
  display:inline-block;font-size:.7rem;font-weight:800;color:#7C2D12;
  background:var(--peach);border-radius:999px;padding:2px 9px;margin-left:8px;vertical-align:middle;
}
.t19 .tag-off{
  display:inline-block;font-size:.7rem;font-weight:800;color:#9F1239;
  background:#FFE4E6;border-radius:999px;padding:2px 9px;margin-left:8px;vertical-align:middle;
}
.t19 .hours-note{
  margin-top:18px;background:var(--sky-50);border-radius:var(--radius-sm);
  padding:14px 18px;font-size:.86rem;color:var(--ink-soft);
  display:flex;gap:10px;align-items:flex-start;
}
.t19 .hours-note svg{width:20px;height:20px;flex:none;margin-top:2px}
.t19 .map-visual{
  border-radius:var(--radius-md);overflow:hidden;margin-bottom:22px;
  border:1.5px solid var(--sky-100);
}
.t19 .map-visual svg{width:100%;height:auto}
.t19 .addr-list{display:grid;gap:14px}
.t19 .addr-list li{display:flex;gap:12px;align-items:flex-start;font-size:.94rem;color:var(--ink-soft)}
.t19 .addr-list li svg{width:22px;height:22px;flex:none;margin-top:1px}
.t19 .addr-list strong{color:var(--ink-deep);font-weight:700}
@media (max-width:920px){.t19 .info-grid{grid-template-columns:1fr}}

/* ============================================================
   13. FAQ 아코디언
   ============================================================ */
.t19 .faq-list{max-width:760px;margin-inline:auto;display:grid;gap:14px}
.t19 .faq-item{
  background:#fff;border-radius:var(--radius-md);border:1.5px solid var(--sky-100);
  box-shadow:var(--shadow-soft);overflow:hidden;
  transition:border-color .3s ease,box-shadow .3s ease;
}
.t19 .faq-item.open{border-color:var(--sky-300);box-shadow:var(--shadow-float)}
.t19 .faq-q{
  width:100%;display:flex;align-items:center;gap:14px;text-align:left;
  padding:21px 24px;font-weight:700;font-size:1.02rem;color:var(--ink-deep);
}
.t19 .faq-q .q-mark{
  width:34px;height:34px;flex:none;border-radius:12px;
  background:var(--sky-50);border:1.5px solid var(--sky-200);
  display:flex;align-items:center;justify-content:center;
  font-family:var(--font-round);color:var(--sky-600);font-size:1rem;
}
.t19 .faq-q .chev{
  margin-left:auto;flex:none;width:22px;height:22px;
  transition:transform .35s var(--ease-out);
}
.t19 .faq-item.open .faq-q .chev{transform:rotate(180deg)}
.t19 .faq-a{
  display:grid;grid-template-rows:0fr;transition:grid-template-rows .4s var(--ease-out);
}
.t19 .faq-item.open .faq-a{grid-template-rows:1fr}
.t19 .faq-a-inner{overflow:hidden}
.t19 .faq-a-inner p{
  padding:0 24px 24px 72px;font-size:.94rem;color:var(--ink-soft);
}
@media (max-width:540px){.t19 .faq-a-inner p{padding-left:24px}}

/* ============================================================
   14. 푸터
   ============================================================ */
.t19 .site-footer{
  background:var(--ink-deep);color:var(--sky-200);
  padding:clamp(48px,7vw,72px) 0 34px;
}
.t19 .footer-grid{
  display:grid;grid-template-columns:1.3fr 1fr 1fr;gap:36px;margin-bottom:40px;
}
.t19 .footer-brand .brand-name{color:var(--sky-300)}
.t19 .footer-brand p{font-size:.88rem;color:#7FA8C4;margin-top:14px;max-width:320px}
.t19 .footer-col h4{color:#fff;font-size:.98rem;font-weight:800;margin-bottom:16px}
.t19 .footer-col ul{display:grid;gap:10px}
.t19 .footer-col a,.t19 .footer-col li{font-size:.88rem;color:#7FA8C4;transition:color .25s ease}
.t19 .footer-col a:hover{color:var(--sky-300)}
.t19 .footer-bottom{
  border-top:1px solid rgba(186,230,253,.14);padding-top:24px;
  display:flex;flex-wrap:wrap;justify-content:space-between;gap:12px;
  font-size:.8rem;color:#5E8AA8;
}
@media (max-width:820px){.t19 .footer-grid{grid-template-columns:1fr;gap:28px}}

/* ============================================================
   15. 스크롤 등장 애니메이션 / 모션 배려
   ============================================================ */
.t19 .reveal{
  opacity:0;transform:translateY(28px);
  transition:opacity .7s var(--ease-out),transform .7s var(--ease-out);
  transition-delay:var(--d,0s);
}
.t19 .reveal.in{opacity:1;transform:translateY(0)}
.t19 .reveal-scale{
  opacity:0;transform:translateY(20px) scale(.96);
  transition:opacity .7s var(--ease-out),transform .7s var(--ease-bounce);
  transition-delay:var(--d,0s);
}
.t19 .reveal-scale.in{opacity:1;transform:translateY(0) scale(1)}

@media (prefers-reduced-motion:reduce){
  .t19 *,.t19 *::before,.t19 *::after{
    animation-duration:.01ms !important;animation-iteration-count:1 !important;
    transition-duration:.01ms !important;
  }
  .t19 .reveal,.t19 .reveal-scale{opacity:1;transform:none}
}

.t19 :focus-visible{outline:3px solid var(--sky-500);outline-offset:3px;border-radius:6px}
      `}</style>

      <a className="skip-link" href="#t19-main" onClick={(e) => goTo(e, '#t19-main')}>본문 바로가기</a>

      {/* SVG 심볼 정의 */}
      <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true">
        <defs>
          {/* 치아 마스코트 (얼굴 있는 버전) */}
          <symbol id="t19-sym-tooth-face" viewBox="0 0 120 120">
            <path d="M60 8C40 8 22 20 22 44c0 16 6 26 9 40 2.6 12 5 24 12 24 6 0 7-10 8.5-19 1.4-8 3.5-13 8.5-13s7.1 5 8.5 13c1.5 9 2.5 19 8.5 19 7 0 9.4-12 12-24 3-14 9-24 9-40C98 20 80 8 60 8Z" fill="#fff" stroke="#0369A1" strokeWidth="4.5" strokeLinejoin="round" />
            <path d="M38 22c-6 3-10 9-11 16" stroke="#BAE6FD" strokeWidth="5" strokeLinecap="round" fill="none" />
            <circle cx="45" cy="50" r="4.5" fill="#0C3A5B" />
            <circle cx="75" cy="50" r="4.5" fill="#0C3A5B" />
            <circle cx="46.6" cy="48.4" r="1.5" fill="#fff" />
            <circle cx="76.6" cy="48.4" r="1.5" fill="#fff" />
            <path d="M50 62c3 4.5 7 6.5 10 6.5s7-2 10-6.5" stroke="#0C3A5B" strokeWidth="3.6" strokeLinecap="round" fill="none" />
            <ellipse cx="35" cy="60" rx="5.5" ry="3.6" fill="#BAE6FD" />
            <ellipse cx="85" cy="60" rx="5.5" ry="3.6" fill="#BAE6FD" />
          </symbol>
          {/* 심플 치아 */}
          <symbol id="t19-sym-tooth" viewBox="0 0 48 48">
            <path d="M24 5C16 5 9 10 9 19c0 6.4 2.4 10.4 3.6 16 1 5 2 8 4.8 8 2.4 0 2.8-4 3.4-7.6.6-3.2 1.4-5.2 3.2-5.2s2.6 2 3.2 5.2c.6 3.6 1 7.6 3.4 7.6 2.8 0 3.8-3 4.8-8 1.2-5.6 3.6-9.6 3.6-16C39 10 32 5 24 5Z" fill="none" stroke="currentColor" strokeWidth="3" strokeLinejoin="round" />
          </symbol>
          {/* 임플란트 */}
          <symbol id="t19-sym-implant" viewBox="0 0 48 48">
            <path d="M15 6h18l-2 8H17l-2-8Z" fill="none" stroke="currentColor" strokeWidth="3" strokeLinejoin="round" />
            <path d="M18 14h12v6H18z" fill="none" stroke="currentColor" strokeWidth="3" strokeLinejoin="round" />
            <path d="M19 20h10l-1.4 18c-.2 2.6-1.6 4-3.6 4s-3.4-1.4-3.6-4L19 20Z" fill="none" stroke="currentColor" strokeWidth="3" strokeLinejoin="round" />
            <path d="M19.6 26h8.8M20.2 32h7.6" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" />
          </symbol>
          {/* 교정 (브라켓 치아) */}
          <symbol id="t19-sym-braces" viewBox="0 0 48 48">
            <use href="#t19-sym-tooth" />
            <rect x="18.4" y="20.5" width="11.2" height="8" rx="2.4" fill="none" stroke="currentColor" strokeWidth="2.6" />
            <path d="M10 24.5h8.4M29.6 24.5H38" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" />
          </symbol>
          {/* 심미 (반짝 치아) */}
          <symbol id="t19-sym-cosmetic" viewBox="0 0 48 48">
            <path d="M22 8C15 8 9.6 12.4 9.6 19.8c0 5.6 2 9 3.1 13.9.9 4.4 1.7 7 4.2 7 2 0 2.4-3.4 3-6.6.5-2.8 1.2-4.5 2.7-4.5s2.2 1.7 2.7 4.5c.6 3.2 1 6.6 3 6.6 2.5 0 3.3-2.6 4.2-7 1.1-4.9 3.1-8.3 3.1-13.9C35.6 12.4 29 8 22 8Z" fill="none" stroke="currentColor" strokeWidth="3" strokeLinejoin="round" />
            <path d="M38 6v8M34 10h8" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
            <path d="M41 20v4.6M38.7 22.3h4.6" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
          </symbol>
          {/* 칫솔 */}
          <symbol id="t19-sym-brush" viewBox="0 0 48 48">
            <rect x="6" y="8" width="14" height="9" rx="4.5" transform="rotate(45 13 12.5)" fill="none" stroke="currentColor" strokeWidth="3" />
            <path d="M17 22 38 43" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
            <path d="M11.5 13.5l3.4 3.4M14.8 10.2l3.4 3.4" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
          </symbol>
          {/* 방패 치아 (보증) */}
          <symbol id="t19-sym-shield" viewBox="0 0 48 48">
            <path d="M24 4 40 10v12c0 11-6.4 18.6-16 22C14.4 40.6 8 33 8 22V10L24 4Z" fill="none" stroke="currentColor" strokeWidth="3" strokeLinejoin="round" />
            <path d="M16.5 23.5 22 29l10-10" stroke="currentColor" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          </symbol>
          {/* 체크 원 */}
          <symbol id="t19-sym-check" viewBox="0 0 24 24">
            <circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" strokeWidth="2.2" />
            <path d="m7.6 12.2 3 3 5.8-6.2" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          </symbol>
          {/* 별 */}
          <symbol id="t19-sym-star" viewBox="0 0 24 24">
            <path d="M12 2.6 15 9l7 .8-5.2 4.7 1.4 6.9L12 17.9l-6.2 3.5 1.4-6.9L2 9.8 9 9l3-6.4Z" fill="#FBBF24" />
          </symbol>
          {/* 반짝이 */}
          <symbol id="t19-sym-sparkle" viewBox="0 0 24 24">
            <path d="M12 2c.8 5 2.4 7 8 8-5.6 1-7.2 3-8 8-.8-5-2.4-7-8-8 5.6-1 7.2-3 8-8Z" fill="#7DD3FC" />
          </symbol>
          {/* 전화 */}
          <symbol id="t19-sym-phone" viewBox="0 0 24 24">
            <path d="M5.5 3.5h3.4L10.6 8l-2.2 2.1a13.5 13.5 0 0 0 5.5 5.5L16 13.4l4.5 1.7v3.4c0 1.1-.9 2-2 2C10 20.5 3.5 14 3.5 5.5c0-1.1.9-2 2-2Z" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
          </symbol>
          {/* 달력 */}
          <symbol id="t19-sym-calendar" viewBox="0 0 24 24">
            <rect x="3.5" y="5" width="17" height="15.5" rx="3.5" fill="none" stroke="currentColor" strokeWidth="2" />
            <path d="M3.5 9.6h17M8 3v4M16 3v4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            <circle cx="8.2" cy="14" r="1.3" fill="currentColor" /><circle cx="12" cy="14" r="1.3" fill="currentColor" /><circle cx="15.8" cy="14" r="1.3" fill="currentColor" />
          </symbol>
          {/* 위치 핀 */}
          <symbol id="t19-sym-pin" viewBox="0 0 24 24">
            <path d="M12 21.5S5 14.9 5 9.8A7 7 0 0 1 19 9.8c0 5.1-7 11.7-7 11.7Z" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
            <circle cx="12" cy="9.8" r="2.6" fill="none" stroke="currentColor" strokeWidth="2" />
          </symbol>
          {/* 시계 */}
          <symbol id="t19-sym-clock" viewBox="0 0 24 24">
            <circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="2" />
            <path d="M12 7v5.2l3.4 2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" fill="none" />
          </symbol>
          {/* 주차 */}
          <symbol id="t19-sym-parking" viewBox="0 0 24 24">
            <rect x="3.5" y="3.5" width="17" height="17" rx="5" fill="none" stroke="currentColor" strokeWidth="2" />
            <path d="M9.5 17V7h3.6a3.2 3.2 0 1 1 0 6.4H9.5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          </symbol>
          {/* 정보 */}
          <symbol id="t19-sym-info" viewBox="0 0 24 24">
            <circle cx="12" cy="12" r="9.5" fill="none" stroke="currentColor" strokeWidth="2" />
            <path d="M12 11v5.4" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
            <circle cx="12" cy="7.6" r="1.4" fill="currentColor" />
          </symbol>
          {/* 하트 치아 */}
          <symbol id="t19-sym-heart" viewBox="0 0 24 24">
            <path d="M12 20.5C6.4 16.6 3 13.2 3 9.3 3 6.4 5.2 4.5 7.7 4.5c1.8 0 3.3.9 4.3 2.4 1-1.5 2.5-2.4 4.3-2.4 2.5 0 4.7 1.9 4.7 4.8 0 3.9-3.4 7.3-9 11.2Z" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
          </symbol>
          {/* 의사 아바타 */}
          <symbol id="t19-sym-doctor" viewBox="0 0 140 150">
            <circle cx="70" cy="52" r="30" fill="#FDE8D7" />
            <path d="M40 50c0-18 13-30 30-30s30 12 30 30c0 3-.4 5-.4 5C93 53 88 42 70 42S47 53 40.4 55c0 0-.4-2-.4-5Z" fill="#4A3728" />
            <circle cx="59" cy="54" r="3.2" fill="#33261A" />
            <circle cx="81" cy="54" r="3.2" fill="#33261A" />
            <path d="M63 66c2.4 2.6 4.6 3.8 7 3.8s4.6-1.2 7-3.8" stroke="#B0653F" strokeWidth="2.6" strokeLinecap="round" fill="none" />
            <ellipse cx="52" cy="61" rx="4.4" ry="2.8" fill="#F8C8B0" />
            <ellipse cx="88" cy="61" rx="4.4" ry="2.8" fill="#F8C8B0" />
            <path d="M28 150c0-26 18-40 42-40s42 14 42 40" fill="#fff" />
            <path d="M28 150c0-26 18-40 42-40s42 14 42 40" fill="none" stroke="#BAE6FD" strokeWidth="3" />
            <path d="M58 112l12 12 12-12" fill="none" stroke="#7DD3FC" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M52 118c-3 8-4 18-4 32M88 118c3 8 4 18 4 32" stroke="#E0F2FE" strokeWidth="3" strokeLinecap="round" fill="none" />
            <circle cx="70" cy="132" r="5" fill="#0EA5E9" />
            <path d="M70 129v6M67 132h6" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" />
          </symbol>
          {/* 여의사 아바타 */}
          <symbol id="t19-sym-doctor-w" viewBox="0 0 140 150">
            <path d="M38 96c-4-14-6-26-2-40C41 38 54 20 70 20s29 18 34 36c4 14 2 26-2 40l-10-4c3-12 3-22-1-32-8 6-26 8-42 4-3 9-2 18 1 28l-12 4Z" fill="#4A3728" />
            <circle cx="70" cy="56" r="28" fill="#FDE8D7" />
            <path d="M44 52c1-12 11-24 26-24s25 12 26 24c-6-8-14-11-26-11s-20 3-26 11Z" fill="#4A3728" />
            <circle cx="60" cy="58" r="3.2" fill="#33261A" />
            <circle cx="80" cy="58" r="3.2" fill="#33261A" />
            <path d="M64 70c2.2 2.4 4 3.4 6 3.4s3.8-1 6-3.4" stroke="#B0653F" strokeWidth="2.6" strokeLinecap="round" fill="none" />
            <ellipse cx="53" cy="65" rx="4.2" ry="2.6" fill="#F8C8B0" />
            <ellipse cx="87" cy="65" rx="4.2" ry="2.6" fill="#F8C8B0" />
            <path d="M28 150c0-25 18-39 42-39s42 14 42 39" fill="#fff" />
            <path d="M28 150c0-25 18-39 42-39s42 14 42 39" fill="none" stroke="#BAE6FD" strokeWidth="3" />
            <path d="M59 114l11 11 11-11" fill="none" stroke="#7DD3FC" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="70" cy="134" r="5" fill="#0EA5E9" />
            <path d="M70 131v6M67 134h6" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" />
          </symbol>
        </defs>
      </svg>

      {/* ============================================================
           헤더 / 내비게이션
           ============================================================ */}
      <header className={`site-header${scrolled ? ' scrolled' : ''}`}>
        <div className="container nav-wrap">
          <a className="brand" href="#t19-hero" onClick={(e) => goTo(e, '#t19-hero')} aria-label="이로운치과 홈으로">
            <svg className="brand-mark" viewBox="0 0 120 120" aria-hidden="true"><use href="#t19-sym-tooth-face" /></svg>
            <span className="brand-name">이로운치과<small>EEROUN DENTAL</small></span>
          </a>
          <nav className="nav-links" aria-label="주요 메뉴">
            {NAV_LINKS.map(([href, label]) => (
              <a key={href} href={href} onClick={(e) => goTo(e, href)}>{label}</a>
            ))}
            <a className="nav-cta" href="#t19-reserve" onClick={(e) => goTo(e, '#t19-reserve')}>
              <svg viewBox="0 0 24 24" width="17" height="17" aria-hidden="true"><use href="#t19-sym-calendar" /></svg>
              진료 예약
            </a>
          </nav>
          <button
            className="hamburger"
            ref={burgerRef}
            aria-expanded={menuOpen}
            aria-controls="t19-mobile-menu"
            aria-label={menuOpen ? '메뉴 닫기' : '메뉴 열기'}
            onClick={() => setMenuOpen((v) => !v)}
          >
            <span className="bar" /><span className="bar" /><span className="bar" />
          </button>
        </div>
      </header>

      <nav className={`mobile-menu${menuOpen ? ' open' : ''}`} id="t19-mobile-menu" ref={menuRef} aria-label="모바일 메뉴">
        {NAV_LINKS.map(([href, label]) => (
          <a key={href} href={href} onClick={(e) => goTo(e, href)}>{label}</a>
        ))}
        <a className="m-cta" href="#t19-reserve" onClick={(e) => goTo(e, '#t19-reserve')}>
          <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><use href="#t19-sym-calendar" /></svg>
          진료 예약하기
        </a>
      </nav>

      <main id="t19-main">

        {/* ============================================================
             히어로
             ============================================================ */}
        <section className="hero" id="t19-hero">
          <div className="hero-blob b1" aria-hidden="true" />
          <div className="hero-blob b2" aria-hidden="true" />
          <div className="container hero-inner">
            <div className="hero-text">
              <span className="hero-badge">
                <svg viewBox="0 0 24 24" aria-hidden="true" style={{ color: '#0284C7' }}><use href="#t19-sym-heart" /></svg>
                마포 연남동 15년, 온 가족의 치아 주치의
              </span>
              <h1 className="hero-title">
                치과가 <span className="wavy">무서웠던</span> 분들께,<br />
                <span className="soft">이로운</span> 진료로<br />
                다시 웃음을 드립니다
              </h1>
              <p className="hero-copy">
                과잉진료 없이 꼭 필요한 치료만, 아프지 않게.
                수면·무통 마취 시스템과 3D 디지털 정밀 진단으로
                첫 상담부터 사후 관리까지 원장이 직접 책임집니다.
              </p>
              <div className="hero-actions">
                <a className="btn btn-primary" href="#t19-reserve" onClick={(e) => goTo(e, '#t19-reserve')}>
                  <svg viewBox="0 0 24 24" aria-hidden="true"><use href="#t19-sym-calendar" /></svg>
                  상담 예약하기
                </a>
                <a className="btn btn-ghost" href="#t19-pricing" onClick={(e) => goTo(e, '#t19-pricing')}>
                  <svg viewBox="0 0 24 24" aria-hidden="true"><use href="#t19-sym-check" /></svg>
                  진료비 먼저 보기
                </a>
              </div>
              <ul className="hero-trust">
                <li><svg viewBox="0 0 24 24" style={{ color: '#0284C7' }} aria-hidden="true"><use href="#t19-sym-check" /></svg>보건복지부 인증 1인 1기구 멸균</li>
                <li><svg viewBox="0 0 24 24" style={{ color: '#0284C7' }} aria-hidden="true"><use href="#t19-sym-check" /></svg>화·목 야간진료 20:30까지</li>
                <li><svg viewBox="0 0 24 24" style={{ color: '#0284C7' }} aria-hidden="true"><use href="#t19-sym-check" /></svg>건물 내 2시간 무료주차</li>
              </ul>
            </div>
            <div className="hero-visual" aria-hidden="true">
              <div className="tooth-stage">
                <svg className="tooth-hero-svg" viewBox="0 0 120 120"><use href="#t19-sym-tooth-face" /></svg>
                <svg className="sparkle s1" viewBox="0 0 24 24"><use href="#t19-sym-sparkle" /></svg>
                <svg className="sparkle s2" viewBox="0 0 24 24"><use href="#t19-sym-sparkle" /></svg>
                <svg className="sparkle s3" viewBox="0 0 24 24"><use href="#t19-sym-sparkle" /></svg>
              </div>
              <div className="float-chip c1">
                <svg viewBox="0 0 48 48" style={{ color: '#0284C7' }}><use href="#t19-sym-shield" /></svg>
                <span>임플란트 10년 보증<small>정기검진 시</small></span>
              </div>
              <div className="float-chip c2">
                <svg viewBox="0 0 24 24" style={{ color: '#0284C7' }}><use href="#t19-sym-star" /></svg>
                <span>환자 만족도 98.7%<small>2025년 자체 설문</small></span>
              </div>
              <div className="float-chip c3">
                <svg viewBox="0 0 48 48" style={{ color: '#0284C7' }}><use href="#t19-sym-brush" /></svg>
                <span>구강관리 습관 코칭<small>모든 환자 무료</small></span>
              </div>
            </div>
          </div>
        </section>
        <svg className="wave-divider" viewBox="0 0 1440 90" preserveAspectRatio="none" aria-hidden="true" style={{ background: '#D3EEFC' }}>
          <path d="M0 45C180 90 340 5 560 25s330 60 520 40 280-45 360-20V90H0V45Z" fill="#fff" />
        </svg>

        {/* ============================================================
             진료 과목
             ============================================================ */}
        <section className="section" id="t19-services">
          <div className="container">
            <div className="sec-head center reveal">
              <span className="sec-eyebrow">Medical Services</span>
              <h2 className="sec-title">한 곳에서 해결하는 <span className="accent">네 가지 진료</span></h2>
              <p className="sec-desc">각 분야 전문의가 협진합니다. 다른 병원을 오갈 필요 없이, 진단부터 치료·관리까지 이로운치과 안에서 끝내세요.</p>
            </div>
            <div className="svc-grid">
              {SERVICES.map((svc, i) => (
                <article className="svc-card reveal" style={{ '--d': `${i * 0.08}s` }} key={svc.title}>
                  <div className="svc-icon">
                    <svg viewBox="0 0 48 48" style={{ color: '#0284C7' }}><use href={`#${svc.icon}`} /></svg>
                  </div>
                  <h3>{svc.title}</h3>
                  <p>{svc.desc}</p>
                  <div className="svc-tags">
                    {svc.tags.map((tag) => <span key={tag}>{tag}</span>)}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ============================================================
             치료 과정 스텝 다이어그램
             ============================================================ */}
        <section className="section tint" id="t19-process">
          <div className="container">
            <div className="sec-head center reveal">
              <span className="sec-eyebrow">Treatment Journey</span>
              <h2 className="sec-title">처음 오신 날부터, <span className="accent">이렇게 진행돼요</span></h2>
              <p className="sec-desc">무엇을 하는지 모른 채 진료 의자에 눕는 일은 없습니다. 모든 단계를 미리 설명드리고, 동의 후에만 진행합니다.</p>
            </div>
            <div className="steps-wrap">
              <ol className="steps">
                {STEPS.map((step, i) => (
                  <li className="step reveal-scale" style={{ '--d': `${i * 0.1}s` }} key={step.title}>
                    <div className="step-bubble">
                      <span className="step-num">{i + 1}</span>
                      {step.icon}
                    </div>
                    <div className="step-body">
                      <h3>{step.title}</h3>
                      <p>{step.desc}</p>
                    </div>
                    {i < STEPS.length - 1 && <StepLink />}
                  </li>
                ))}
              </ol>
              <div className="steps-note reveal">
                <svg viewBox="0 0 24 24" style={{ color: '#0284C7' }} aria-hidden="true"><use href="#t19-sym-info" /></svg>
                <span>
                  <strong>치료 계획서에 없는 진료는 절대 임의로 추가하지 않습니다.</strong>{' '}
                  진행 중 계획 변경이 필요하면 반드시 먼저 설명드리고, 동의하신 경우에만 진행합니다. 모든 상담 내용은 기록으로 남겨 드립니다.
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* ============================================================
             의료진 소개
             ============================================================ */}
        <section className="section" id="t19-doctors">
          <div className="container">
            <div className="sec-head center reveal">
              <span className="sec-eyebrow">Our Doctors</span>
              <h2 className="sec-title">이름을 걸고 진료하는 <span className="accent">세 명의 의료진</span></h2>
              <p className="sec-desc">상담실장이 아닌 원장이 직접 진단하고 설명합니다. 담당의가 처음부터 끝까지 책임지는 담당의 지정제로 운영합니다.</p>
            </div>

            <div className="greeting-card reveal-scale">
              <div className="greeting-portrait" aria-hidden="true">
                <svg viewBox="0 0 140 150"><use href="#t19-sym-doctor" /></svg>
              </div>
              <div className="greeting-text">
                <span className="quote-mark" aria-hidden="true">“</span>
                <h3>제 가족의 치아라고 생각하면,<br />답은 늘 하나였습니다.</h3>
                <p>
                  안녕하세요, 이로운치과 대표원장 김이로입니다. 15년 전 연남동에 개원하며 한 가지 약속을 했습니다.
                  "내 부모, 내 아이의 입안이라면 하지 않을 치료는 권하지 않겠다." 그 약속 하나로 지금까지 왔습니다.
                </p>
                <p>
                  치과는 무서운 곳이 아니라, 다녀오면 마음이 놓이는 곳이어야 합니다.
                  살릴 수 있는 치아는 끝까지 살리고, 꼭 필요한 치료는 정직한 비용으로 정확하게 해 드리겠습니다.
                  오래 다닐 수 있는 동네 치과가 되겠습니다.
                </p>
                <div className="greeting-sign">
                  <span className="sign-name">김이로</span>
                  <small>이로운치과 대표원장 · 보철과 전문의</small>
                </div>
              </div>
            </div>

            <div className="doc-grid">
              {DOCTORS.map((doc, i) => (
                <article className="doc-card reveal" style={{ '--d': `${i * 0.1}s` }} key={doc.name}>
                  <div className="doc-photo" aria-hidden="true">
                    <svg viewBox="0 0 140 150"><use href={`#${doc.avatar}`} /></svg>
                  </div>
                  <div className="doc-body">
                    <span className="doc-role">{doc.role}</span>
                    <h3>{doc.name} <small>{doc.title}</small></h3>
                    <p className="doc-major">{doc.major}</p>
                    <ul>
                      {doc.career.map((line) => <li key={line}>{line}</li>)}
                    </ul>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ============================================================
             수치 + 후기 (사회적 증거)
             ============================================================ */}
        <svg className="wave-divider" viewBox="0 0 1440 90" preserveAspectRatio="none" aria-hidden="true" style={{ background: 'linear-gradient(160deg,#0369A1,#075985)' }}>
          <path d="M0 50C200 0 420 85 700 60s420-50 740-10V0H0v50Z" fill="#fff" />
        </svg>
        <section className="section deep stats-band" id="t19-reviews" style={{ paddingTop: 'clamp(40px,6vw,70px)' }}>
          <div className="container">
            <div className="sec-head center reveal">
              <span className="sec-eyebrow">Trust &amp; Numbers</span>
              <h2 className="sec-title">숫자와 후기가 말해주는 15년</h2>
              <p className="sec-desc">광고보다 정직한 진료가 최고의 홍보라고 믿습니다. 오늘도 소개로 와 주시는 환자분들이 그 증거입니다.</p>
            </div>
            <div className="stats-grid">
              {STATS.map((stat, i) => (
                <div className="stat-cell reveal" style={{ '--d': `${i * 0.08}s` }} key={stat.label}>
                  <svg viewBox={stat.vb} style={{ color: '#7DD3FC' }} aria-hidden="true"><use href={`#${stat.icon}`} /></svg>
                  <div className="num">
                    <span
                      className="count"
                      data-target={stat.target}
                      {...(stat.decimals ? { 'data-decimals': stat.decimals } : {})}
                      {...(stat.format ? { 'data-format': stat.format } : {})}
                    >
                      0
                    </span>
                    <span className="suffix">{stat.suffix}</span>
                  </div>
                  <div className="label">{stat.label}</div>
                </div>
              ))}
            </div>

            <div className="review-grid">
              {REVIEWS.map((review, i) => (
                <article className="review-card reveal" style={{ '--d': `${i * 0.1}s` }} key={review.name}>
                  <Stars />
                  <p>{review.text}</p>
                  <div className="review-meta">
                    <span className="review-avatar" style={{ background: review.grad }}>{review.initial}</span>
                    <div><strong>{review.name}</strong><small>{review.detail}</small></div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
        <svg className="wave-divider" viewBox="0 0 1440 90" preserveAspectRatio="none" aria-hidden="true" style={{ background: '#075985' }}>
          <path d="M0 40C240 90 480 10 760 35s440 45 680-5V90H0V40Z" fill="#F0F9FF" />
        </svg>

        {/* ============================================================
             안심 가격 안내
             ============================================================ */}
        <section className="section tint" id="t19-pricing" style={{ paddingTop: 'clamp(40px,6vw,70px)' }}>
          <div className="container">
            <div className="sec-head center reveal">
              <span className="sec-eyebrow">Honest Pricing</span>
              <h2 className="sec-title">진료비, <span className="accent">숨기지 않고 먼저</span> 보여드립니다</h2>
              <p className="sec-desc">"가서 상담받아 봐야 안다"는 말 대신, 대표 진료의 비용 범위를 미리 공개합니다. 안내드린 치료 계획서 금액 외 추가 비용은 없습니다.</p>
            </div>
            <div className="price-grid">
              {PRICES.map((price, i) => (
                <article
                  className={`price-card${price.featured ? ' featured' : ''} reveal-scale`}
                  style={{ '--d': `${i * 0.1}s` }}
                  key={price.title}
                >
                  {price.flag && <span className="price-flag">{price.flag}</span>}
                  <div className="p-icon">
                    <svg viewBox="0 0 48 48" style={{ color: '#0284C7' }}><use href={`#${price.icon}`} /></svg>
                  </div>
                  <h3>{price.title}</h3>
                  <p className="p-sub">{price.sub}</p>
                  <div className="price-value">
                    {price.range[0][0]}<small>{price.range[0][1]}</small> ~ {price.range[1][0]}<small>{price.range[1][1]}</small>
                  </div>
                  <p className="price-per">{price.per}</p>
                  <ul>
                    {price.items.map((item) => <CheckLi key={item}>{item}</CheckLi>)}
                  </ul>
                  <a className="price-btn" href="#t19-reserve" onClick={(e) => goTo(e, '#t19-reserve')}>{price.cta}</a>
                </article>
              ))}
            </div>
            <div className="price-promise reveal">
              <div className="pp">
                <svg viewBox="0 0 48 48" style={{ color: '#0284C7' }} aria-hidden="true"><use href="#t19-sym-shield" /></svg>
                <div><strong>추가 비용 없음 약속</strong><span>서면 치료 계획서에 적힌 금액이 최종 금액입니다.</span></div>
              </div>
              <div className="pp">
                <svg viewBox="0 0 24 24" style={{ color: '#0284C7' }} aria-hidden="true"><use href="#t19-sym-check" /></svg>
                <div><strong>과잉진료 제로 원칙</strong><span>필요하지 않은 치료는 환자가 원해도 말립니다.</span></div>
              </div>
              <div className="pp">
                <svg viewBox="0 0 24 24" style={{ color: '#0284C7' }} aria-hidden="true"><use href="#t19-sym-info" /></svg>
                <div><strong>비급여 진료비 공개</strong><span>전 항목 원내 게시 및 상담 시 서면 안내.</span></div>
              </div>
            </div>
            <p className="price-legal">
              ※ 위 금액은 비급여 진료비 범위 안내이며, 구강 상태에 따라 개인차가 있을 수 있습니다. 정확한 비용은 정밀 진단 후 서면 치료 계획서로 안내드립니다. (의료법 제45조에 따른 비급여 진료비용 고지)
            </p>
          </div>
        </section>

        {/* ============================================================
             예약 CTA
             ============================================================ */}
        <section className="section" id="t19-reserve" style={{ paddingTop: 'clamp(48px,7vw,80px)' }}>
          <div className="container">
            <div className="cta-band reveal-scale">
              <div>
                <h2>오늘, 미뤄왔던 첫걸음을 예약하세요</h2>
                <p>
                  상담만 받아보셔도 괜찮습니다. 검사 강요, 당일 결제 유도 없이
                  현재 상태와 선택지를 편하게 설명드립니다. 전화 한 통이면 충분해요.
                </p>
              </div>
              <div className="cta-actions">
                <a className="btn btn-white" href="tel:02-1234-5678">
                  <svg viewBox="0 0 24 24" aria-hidden="true"><use href="#t19-sym-phone" /></svg>
                  02-1234-5678
                </a>
                <a className="btn btn-line" href="#t19-location" onClick={(e) => goTo(e, '#t19-location')}>
                  <svg viewBox="0 0 24 24" aria-hidden="true"><use href="#t19-sym-pin" /></svg>
                  오시는 길 보기
                </a>
                <span className="cta-phone">
                  <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><use href="#t19-sym-clock" /></svg>
                  전화 예약: 평일 09:30 ~ 18:00 · 토 09:30 ~ 13:30
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* ============================================================
             위치 & 진료시간
             ============================================================ */}
        <section className="section tint" id="t19-location">
          <div className="container">
            <div className="sec-head center reveal">
              <span className="sec-eyebrow">Location &amp; Hours</span>
              <h2 className="sec-title">홍대입구역 3번 출구, <span className="accent">도보 3분</span></h2>
              <p className="sec-desc">퇴근길에도, 아이 하원길에도 부담 없이 들르실 수 있도록 역세권에 자리했습니다.</p>
            </div>
            <div className="info-grid">
              <div className="info-card reveal">
                <h3>
                  <svg viewBox="0 0 24 24" style={{ color: '#0284C7' }} aria-hidden="true"><use href="#t19-sym-pin" /></svg>
                  오시는 길 · 주차 안내
                </h3>
                <div className="map-visual" aria-label="이로운치과 약도: 홍대입구역 3번 출구에서 연남로를 따라 도보 3분, 이로운타워 3층" role="img">
                  <svg viewBox="0 0 520 300">
                    <rect width="520" height="300" fill="#E0F2FE" />
                    <path d="M0 210h520" stroke="#fff" strokeWidth="34" />
                    <path d="M150 300V80c0-30 20-46 50-46h320" stroke="#fff" strokeWidth="26" fill="none" />
                    <path d="M0 210h520" stroke="#BAE6FD" strokeWidth="2" strokeDasharray="10 8" />
                    <path d="M150 300V80c0-30 20-46 50-46h320" stroke="#BAE6FD" strokeWidth="2" strokeDasharray="10 8" fill="none" />
                    <g>
                      <rect x="36" y="228" width="86" height="34" rx="12" fill="#0284C7" />
                      <text x="79" y="250" textAnchor="middle" fontFamily="Pretendard Variable,sans-serif" fontSize="14" fontWeight="700" fill="#fff">홍대입구역</text>
                      <circle cx="79" cy="210" r="9" fill="#fff" stroke="#0284C7" strokeWidth="3.5" />
                      <text x="112" y="205" fontFamily="Pretendard Variable,sans-serif" fontSize="11" fontWeight="600" fill="#0369A1">3번 출구</text>
                    </g>
                    <g>
                      <rect x="196" y="150" width="60" height="60" rx="14" fill="#7DD3FC" opacity=".55" />
                      <rect x="300" y="120" width="76" height="46" rx="12" fill="#7DD3FC" opacity=".4" />
                      <rect x="60" y="90" width="66" height="52" rx="12" fill="#7DD3FC" opacity=".4" />
                      <rect x="404" y="200" width="72" height="52" rx="12" fill="#7DD3FC" opacity=".4" />
                    </g>
                    <g>
                      <rect x="236" y="34" width="150" height="58" rx="18" fill="#fff" stroke="#0EA5E9" strokeWidth="2.5" />
                      <g transform="translate(252,46) scale(.28)">
                        <path d="M60 8C40 8 22 20 22 44c0 16 6 26 9 40 2.6 12 5 24 12 24 6 0 7-10 8.5-19 1.4-8 3.5-13 8.5-13s7.1 5 8.5 13c1.5 9 2.5 19 8.5 19 7 0 9.4-12 12-24 3-14 9-24 9-40C98 20 80 8 60 8Z" fill="#fff" stroke="#0369A1" strokeWidth="6" />
                      </g>
                      <text x="296" y="60" fontFamily="Pretendard Variable,sans-serif" fontSize="15" fontWeight="800" fill="#0C3A5B">이로운치과</text>
                      <text x="296" y="78" fontFamily="Pretendard Variable,sans-serif" fontSize="11" fontWeight="600" fill="#3D6B8C">이로운타워 3층</text>
                    </g>
                    <path d="M311 100c0 8-11 20-11 20s-11-12-11-20a11 11 0 0 1 22 0Z" fill="#0284C7" />
                    <circle cx="300" cy="99" r="4.2" fill="#fff" />
                    <g>
                      <rect x="420" y="52" width="70" height="26" rx="10" fill="#fff" stroke="#BAE6FD" strokeWidth="2" />
                      <text x="455" y="70" textAnchor="middle" fontFamily="Pretendard Variable,sans-serif" fontSize="12" fontWeight="700" fill="#0369A1">P 무료주차</text>
                    </g>
                  </svg>
                </div>
                <ul className="addr-list">
                  <li>
                    <svg viewBox="0 0 24 24" style={{ color: '#0284C7' }} aria-hidden="true"><use href="#t19-sym-pin" /></svg>
                    <span><strong>서울특별시 마포구 연남로 123, 이로운타워 3층</strong><br />1층에 파란 치아 간판이 보이는 건물입니다.</span>
                  </li>
                  <li>
                    <svg viewBox="0 0 24 24" style={{ color: '#0284C7' }} aria-hidden="true"><use href="#t19-sym-parking" /></svg>
                    <span><strong>건물 지하 1~2층 주차 · 진료 시 2시간 무료</strong><br />만차 시 인근 공영주차장 주차권을 지원해 드립니다.</span>
                  </li>
                  <li>
                    <svg viewBox="0 0 24 24" style={{ color: '#0284C7' }} aria-hidden="true"><use href="#t19-sym-info" /></svg>
                    <span><strong>지하철 2호선·경의중앙선·공항철도 홍대입구역</strong> 3번 출구 도보 3분 · 버스 정류장 '연남동주민센터' 하차 1분</span>
                  </li>
                </ul>
              </div>
              <div className="info-card reveal" style={{ '--d': '.12s' }}>
                <h3>
                  <svg viewBox="0 0 24 24" style={{ color: '#0284C7' }} aria-hidden="true"><use href="#t19-sym-clock" /></svg>
                  진료시간 안내
                </h3>
                <table className="hours-table">
                  <tbody>
                    <tr>
                      <th scope="row">월 · 수 · 금</th>
                      <td>09:30 – 18:30</td>
                    </tr>
                    <tr>
                      <th scope="row">화 · 목 <span className="tag-night">야간진료</span></th>
                      <td>09:30 – 20:30</td>
                    </tr>
                    <tr>
                      <th scope="row">토요일</th>
                      <td>09:30 – 14:00 <small>(점심시간 없이 진료)</small></td>
                    </tr>
                    <tr>
                      <th scope="row">점심시간</th>
                      <td>12:30 – 14:00 <small>(평일)</small></td>
                    </tr>
                    <tr>
                      <th scope="row">일요일 · 공휴일 <span className="tag-off">휴진</span></th>
                      <td>전화 예약 대기 접수 가능</td>
                    </tr>
                  </tbody>
                </table>
                <div className="hours-note">
                  <svg viewBox="0 0 24 24" style={{ color: '#0284C7' }} aria-hidden="true"><use href="#t19-sym-info" /></svg>
                  <span>
                    화·목 야간진료는 직장인 분들을 위해 <strong>20:30까지</strong> 운영합니다.
                    토요일은 예약이 빨리 마감되니 미리 전화 주세요. 통증이 심한 급성 환자는 예약 없이 오셔도 우선 진료해 드립니다.
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ============================================================
             FAQ 아코디언
             ============================================================ */}
        <section className="section" id="t19-faq">
          <div className="container">
            <div className="sec-head center reveal">
              <span className="sec-eyebrow">FAQ</span>
              <h2 className="sec-title">자주 묻는 질문</h2>
              <p className="sec-desc">궁금한 점이 남아 있다면 전화 주세요. 진료 중이 아니면 원장이 직접 답변드립니다.</p>
            </div>
            <div className="faq-list">
              {FAQS.map((faq, i) => (
                <div className={`faq-item${openFaq === i ? ' open' : ''} reveal`} style={{ '--d': `${i * 0.06}s` }} key={faq.q}>
                  <button className="faq-q" aria-expanded={openFaq === i} onClick={() => toggleFaq(i)}>
                    <span className="q-mark" aria-hidden="true">Q</span>
                    {faq.q}
                    <svg className="chev" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="m6 9 6 6 6-6" fill="none" stroke="#0284C7" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </button>
                  <div className="faq-a">
                    <div className="faq-a-inner"><p>{faq.a}</p></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

      </main>

      {/* ============================================================
           푸터
           ============================================================ */}
      <footer className="site-footer">
        <div className="container">
          <div className="footer-grid">
            <div className="footer-brand">
              <a className="brand" href="#t19-hero" onClick={(e) => goTo(e, '#t19-hero')} aria-label="이로운치과 홈으로">
                <svg className="brand-mark" viewBox="0 0 120 120" aria-hidden="true"><use href="#t19-sym-tooth-face" /></svg>
                <span className="brand-name">이로운치과<small style={{ color: '#5E8AA8' }}>EEROUN DENTAL</small></span>
              </a>
              <p>
                이가 편안해야, 하루가 이롭습니다.
                과잉진료 없이 꼭 필요한 치료만 정직하게 —
                연남동에서 15년째 지켜온 약속입니다.
              </p>
            </div>
            <div className="footer-col">
              <h4>진료 안내</h4>
              <ul>
                <li><a href="#t19-services" onClick={(e) => goTo(e, '#t19-services')}>임플란트</a></li>
                <li><a href="#t19-services" onClick={(e) => goTo(e, '#t19-services')}>치아교정</a></li>
                <li><a href="#t19-services" onClick={(e) => goTo(e, '#t19-services')}>심미치료 · 미백</a></li>
                <li><a href="#t19-services" onClick={(e) => goTo(e, '#t19-services')}>일반 · 예방진료</a></li>
                <li><a href="#t19-pricing" onClick={(e) => goTo(e, '#t19-pricing')}>비급여 진료비 안내</a></li>
              </ul>
            </div>
            <div className="footer-col">
              <h4>병원 정보</h4>
              <ul>
                <li>대표전화 02-1234-5678</li>
                <li>서울 마포구 연남로 123, 이로운타워 3층</li>
                <li>평일 09:30–18:30 · 화/목 야간 20:30</li>
                <li>토 09:30–14:00 · 일/공휴일 휴진</li>
                <li>사업자등록번호 123-45-67890</li>
              </ul>
            </div>
          </div>
          <div className="footer-bottom">
            <span>© 2026 이로운치과. All rights reserved. | 대표자: 김이로 | 의료기관명: 이로운치과의원</span>
            <span>본 페이지의 치료 전후 효과는 개인에 따라 다를 수 있습니다.</span>
          </div>
        </div>
      </footer>
    </div>
  )
}
