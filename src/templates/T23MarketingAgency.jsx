// 템플릿 23: 마케팅 에이전시 | 용도: 크리에이티브 마케팅 에이전시 랜딩페이지 (네오 브루탈리즘) | 메인 컬러: #ffde00 / #ff4d8d / #000
import { useEffect, useRef, useState } from 'react'

export const meta = {
  id: '23',
  name: '마케팅 에이전시',
  brand: '펀치라인 PUNCHLINE',
  category: '전문 서비스',
  color: 'linear-gradient(135deg, #ffde00 0%, #ff4d8d 60%, #000 140%)',
  concept: '네오 브루탈리즘 — 검은 굵은 테두리와 하드 섀도, 비비드 옐로+핫핑크, 어긋난 배치와 스티커·마퀴로 위트를 살린 크리에이티브 에이전시',
}

/* ── 정적 데이터 ───────────────────────────────────────────── */
const NAV_LINKS = [
  { href: 'services', label: '서비스' },
  { href: 'work', label: '포트폴리오' },
  { href: 'crew', label: '크루' },
  { href: 'process', label: '프로세스' },
  { href: 'faq', label: 'FAQ' },
]

const MARQUEE_1 = ['브랜딩', '퍼포먼스', '콘텐츠', 'SNS 운영', '바이럴', '데이터 그로스', 'PUNCHLINE!']
const MARQUEE_2 = ['NO BORING BRANDS', '심심한 건 죄악', 'MAKE IT POP', '숫자로 증명', 'SEOUL BASED']

const SERVICES = [
  {
    no: '01',
    tone: 'yellow',
    title: '브랜딩',
    en: 'Branding',
    desc: '이름, 로고, 컬러, 말투까지. "어디서 본 것 같은데?"가 아니라 "이건 걔네 거네!"가 되도록 브랜드의 결을 처음부터 설계합니다. 리브랜딩도 환영, 갈아엎는 거 좋아합니다.',
    tags: ['#BI/CI', '#네이밍', '#브랜드보이스', '#디자인시스템'],
    icon: (
      <svg width="30" height="30" viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="12" r="9" stroke="#000" strokeWidth="2.4" />
        <circle cx="12" cy="12" r="4.5" stroke="#000" strokeWidth="2.4" />
        <circle cx="12" cy="12" r="1.4" fill="#000" />
      </svg>
    ),
  },
  {
    no: '02',
    tone: 'pink',
    title: '퍼포먼스 마케팅',
    en: 'Performance',
    desc: '감이 아니라 데이터로 광고를 굴립니다. 매체 믹스, 소재 A/B 테스트, 주간 리포트까지. 광고비 태우는 게 아니라 광고비가 일하게 만듭니다. 평균 ROAS 487%가 그 증거입니다.',
    tags: ['#메타/구글', '#네이버GFA', '#A/B테스트', '#GA4분석'],
    icon: (
      <svg width="30" height="30" viewBox="0 0 24 24" fill="none">
        <path d="M4 19 10 12l4 3 6-8" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M15 6h5v5" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    no: '03',
    tone: 'blue',
    title: '콘텐츠 제작',
    en: 'Content',
    desc: '스크롤을 멈추게 하는 3초, 끝까지 보게 하는 30초. 숏폼, 브랜드 필름, 상세페이지, 카피라이팅까지 사내 크루가 직접 만듭니다. 외주 돌리고 마진 붙이는 구조 아닙니다.',
    tags: ['#숏폼', '#브랜드필름', '#상세페이지', '#카피라이팅'],
    icon: (
      <svg width="30" height="30" viewBox="0 0 24 24" fill="none">
        <rect x="3" y="5" width="18" height="14" rx="3" stroke="#fff" strokeWidth="2.4" />
        <path d="M10 9.5v5l4.5-2.5L10 9.5z" fill="#fff" />
      </svg>
    ),
  },
  {
    no: '04',
    tone: 'green',
    title: 'SNS 운영',
    en: 'Social',
    desc: '계정을 "관리"하는 게 아니라 "키웁니다". 톤앤매너 설계, 월간 콘텐츠 캘린더, 댓글 소통, 인플루언서 협업까지. 알고리즘의 간택을 기다리지 않고 직접 노려서 받아냅니다.',
    tags: ['#인스타그램', '#틱톡/릴스', '#유튜브', '#커뮤니티빌딩'],
    icon: (
      <svg width="30" height="30" viewBox="0 0 24 24" fill="none">
        <path d="M12 3c-4 3-6 6.5-6 10a6 6 0 0 0 12 0c0-3.5-2-7-6-10z" stroke="#000" strokeWidth="2.4" strokeLinejoin="round" />
        <circle cx="12" cy="13.5" r="2" fill="#000" />
      </svg>
    ),
  },
]

const STATS = [
  { value: 312, decimals: 0, unit: '건', label: '누적 캠페인 집행' },
  { value: 487, decimals: 0, unit: '%', label: '평균 ROAS' },
  { value: 2.4, decimals: 1, unit: '억 뷰', label: '콘텐츠 누적 조회수' },
  { value: 94, decimals: 0, unit: '%', label: '클라이언트 재계약률' },
]

const WORKS = [
  {
    badge: 'F&B · 리브랜딩',
    title: "동네슈퍼 두유 '콩心' 리론칭",
    desc: '올드한 두유 브랜드를 Z세대 편의점 히트템으로. 패키지·네이밍·숏폼 캠페인 풀 패키지.',
    result: '출시 2주 만에 초도물량 완판',
    thumb: (
      <svg viewBox="0 0 400 190" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <rect width="400" height="190" fill="#ffde00" />
        <circle cx="110" cy="95" r="70" fill="#ff4d8d" stroke="#000" strokeWidth="4" />
        <circle cx="110" cy="95" r="34" fill="#fff" stroke="#000" strokeWidth="4" />
        <rect x="230" y="40" width="130" height="110" rx="14" fill="#4d9fff" stroke="#000" strokeWidth="4" transform="rotate(6 295 95)" />
        <path d="M270 80 300 120 330 70" stroke="#fff" strokeWidth="7" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    badge: '뷰티 · 퍼포먼스',
    title: "비건 선크림 '해달' 그로스 캠페인",
    desc: '소재 42종 A/B 테스트로 승자 소재 발굴, 매체 예산 재배분. 3개월 집중 운영.',
    result: 'ROAS 218% → 612% 개선',
    thumb: (
      <svg viewBox="0 0 400 190" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <rect width="400" height="190" fill="#ff4d8d" />
        <path d="M0 150 Q100 40 200 120 T400 90" stroke="#ffde00" strokeWidth="10" fill="none" />
        <path d="M0 170 Q100 60 200 140 T400 110" stroke="#000" strokeWidth="5" fill="none" />
        <circle cx="320" cy="60" r="36" fill="#fff" stroke="#000" strokeWidth="4" />
        <path d="M320 42l5.5 11 12 1.8-8.7 8.5 2 12-10.8-5.7-10.8 5.7 2-12-8.7-8.5 12-1.8 5.5-11z" fill="#ffde00" stroke="#000" strokeWidth="2.5" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    badge: '테크 · 콘텐츠',
    title: "가계부 앱 '모으미' 숏폼 시리즈",
    desc: '"통장이 텅장 되는 순간" 밈 시리즈 24편 기획·제작. 앱스토어 파이낸스 차트 진입.',
    result: '누적 조회 1,200만 · 설치 8.7만',
    thumb: (
      <svg viewBox="0 0 400 190" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <rect width="400" height="190" fill="#4d9fff" />
        <rect x="40" y="35" width="150" height="120" rx="12" fill="#fff" stroke="#000" strokeWidth="4" transform="rotate(-5 115 95)" />
        <path d="M95 75v40l35-20-35-20z" fill="#ff4d8d" stroke="#000" strokeWidth="3" transform="rotate(-5 115 95)" />
        <path d="M265 40 225 105h30l-10 45 50-70h-30l15-40z" fill="#ffde00" stroke="#000" strokeWidth="4" strokeLinejoin="round" />
        <circle cx="345" cy="140" r="22" fill="#3ddc84" stroke="#000" strokeWidth="4" />
      </svg>
    ),
  },
  {
    badge: '패션 · SNS',
    title: "스트릿 브랜드 '골목' 계정 부스팅",
    desc: '팔로워 3천의 잠자던 계정을 톤앤매너 재설계 + 주 5회 릴스 운영으로 부활.',
    result: '6개월 만에 팔로워 11.4만',
    thumb: (
      <svg viewBox="0 0 400 190" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <rect width="400" height="190" fill="#fffdf2" />
        <circle cx="80" cy="60" r="40" fill="#ffde00" stroke="#000" strokeWidth="4" />
        <circle cx="150" cy="120" r="40" fill="#ff4d8d" stroke="#000" strokeWidth="4" />
        <circle cx="230" cy="60" r="40" fill="#4d9fff" stroke="#000" strokeWidth="4" />
        <circle cx="310" cy="120" r="40" fill="#3ddc84" stroke="#000" strokeWidth="4" />
        <path d="M40 160h330" stroke="#000" strokeWidth="5" strokeDasharray="14 10" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    badge: '로컬 · 바이럴',
    title: "속초 베이커리 '파도빵집' 캠페인",
    desc: '"파도 모양 소금빵" 하나로 승부. 방문 인증 챌린지 + 지역 크리에이터 협업.',
    result: '주말 대기 평균 40팀 달성',
    thumb: (
      <svg viewBox="0 0 400 190" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <rect width="400" height="190" fill="#3ddc84" />
        <path d="M60 140 130 50l70 90H60z" fill="#ffde00" stroke="#000" strokeWidth="4" strokeLinejoin="round" />
        <path d="M180 150 250 40l70 110H180z" fill="#ff4d8d" stroke="#000" strokeWidth="4" strokeLinejoin="round" />
        <circle cx="330" cy="55" r="26" fill="#fff" stroke="#000" strokeWidth="4" />
        <path d="M40 165h330" stroke="#000" strokeWidth="5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    badge: '교육 · 브랜딩',
    title: "코딩 부트캠프 '빌드업' BI 리뉴얼",
    desc: '"취업시켜드립니다" 대신 "만들 줄 아는 사람"으로 포지셔닝 전환. 브랜드 전면 개편.',
    result: '지원자 수 전년 대비 3.2배',
    thumb: (
      <svg viewBox="0 0 400 190" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <rect width="400" height="190" fill="#000" />
        <text x="30" y="115" fontSize="72" fontWeight="900" fill="#ffde00" fontFamily="sans-serif">A+</text>
        <rect x="200" y="45" width="150" height="100" rx="12" fill="#ff4d8d" stroke="#ffde00" strokeWidth="4" transform="rotate(4 275 95)" />
        <path d="M225 95h100M225 75h100M225 115h60" stroke="#fff" strokeWidth="6" strokeLinecap="round" transform="rotate(4 275 95)" />
      </svg>
    ),
  },
]

const CREW = [
  {
    name: '차수민',
    role: '대표 · 브랜드 전략',
    bio: '전 대기업 브랜드팀 출신. "그건 좀 심심한데요?"가 입버릇. 회의실에서 제일 많이 지우고 다시 씁니다.',
    avatar: (
      <svg viewBox="0 0 96 96" aria-hidden="true">
        <rect width="96" height="96" fill="#ffde00" />
        <circle cx="48" cy="40" r="20" fill="#fff" stroke="#000" strokeWidth="3" />
        <path d="M20 96c3-20 14-28 28-28s25 8 28 28" fill="#ff4d8d" stroke="#000" strokeWidth="3" />
        <circle cx="41" cy="38" r="2.6" fill="#000" />
        <circle cx="55" cy="38" r="2.6" fill="#000" />
        <path d="M42 47q6 5 12 0" stroke="#000" strokeWidth="2.6" fill="none" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    name: '박도현',
    role: '퍼포먼스 리드',
    bio: '월 광고비 30억 굴려본 미디어바이어. 대시보드가 취미이자 특기. ROAS 떨어지면 잠을 못 잡니다.',
    avatar: (
      <svg viewBox="0 0 96 96" aria-hidden="true">
        <rect width="96" height="96" fill="#ff4d8d" />
        <circle cx="48" cy="40" r="20" fill="#fff" stroke="#000" strokeWidth="3" />
        <path d="M20 96c3-20 14-28 28-28s25 8 28 28" fill="#4d9fff" stroke="#000" strokeWidth="3" />
        <rect x="34" y="33" width="12" height="9" rx="2" fill="none" stroke="#000" strokeWidth="2.6" />
        <rect x="50" y="33" width="12" height="9" rx="2" fill="none" stroke="#000" strokeWidth="2.6" />
        <path d="M46 37h4" stroke="#000" strokeWidth="2.6" />
        <path d="M43 49q5 3 10 0" stroke="#000" strokeWidth="2.6" fill="none" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    name: '이로아',
    role: '콘텐츠 디렉터',
    bio: '숏폼 조회수 도합 8천만 뷰의 주인공. 훅 3초 안 나오면 통째로 갈아엎는 걸로 유명합니다.',
    avatar: (
      <svg viewBox="0 0 96 96" aria-hidden="true">
        <rect width="96" height="96" fill="#4d9fff" />
        <circle cx="48" cy="40" r="20" fill="#fff" stroke="#000" strokeWidth="3" />
        <path d="M20 96c3-20 14-28 28-28s25 8 28 28" fill="#ffde00" stroke="#000" strokeWidth="3" />
        <path d="M38 36l6 3-6 3zM64 36l-6 3 6 3z" fill="#000" />
        <circle cx="48" cy="49" r="3.4" fill="none" stroke="#000" strokeWidth="2.4" />
      </svg>
    ),
  },
  {
    name: '정하늘',
    role: '소셜 리드',
    bio: '밈의 흥망성쇠를 실시간으로 꿰는 알고리즘 감별사. 담당 계정 평균 팔로워 성장률 640%.',
    avatar: (
      <svg viewBox="0 0 96 96" aria-hidden="true">
        <rect width="96" height="96" fill="#3ddc84" />
        <circle cx="48" cy="40" r="20" fill="#fff" stroke="#000" strokeWidth="3" />
        <path d="M20 96c3-20 14-28 28-28s25 8 28 28" fill="#000" stroke="#000" strokeWidth="3" />
        <path d="M39 37q2-3 4 0M53 37q2-3 4 0" stroke="#000" strokeWidth="2.6" fill="none" strokeLinecap="round" />
        <circle cx="48" cy="48" r="4" fill="#ff4d8d" stroke="#000" strokeWidth="2" />
      </svg>
    ),
  },
]

const PROCESS = [
  { no: '1', title: '킥오프 수다', desc: '커피 한 잔 놓고 브랜드 얘기부터 시작합니다. 목표, 예산, 지금까지 뭐가 안 됐는지 솔직하게 다 털어놓는 시간.', dur: '약 1주' },
  { no: '2', title: '전략 설계', desc: '시장·경쟁사·타깃 데이터를 뜯어보고 캠페인의 뼈대를 세웁니다. 핵심 메시지 한 줄이 나올 때까지 안 멈춥니다.', dur: '1~2주' },
  { no: '3', title: '제작 & 집행', desc: '크리에이티브 제작과 매체 집행을 동시에 굴립니다. 소재는 항상 복수로, 데이터 보고 빠르게 갈아탑니다.', dur: '2주~' },
  { no: '4', title: '리포트 & 개선', desc: '매주 성과 리포트, 매월 전략 리뷰. 잘된 건 더 키우고 안 된 건 원인까지 까서 보여드립니다. 숨기는 거 없이.', dur: '상시' },
]

const REVIEWS = [
  {
    quote: '"3년간 에이전시 네 곳을 갈아탔는데 여기서 정착했어요. 리포트에 안 좋은 숫자도 그대로 적어서 보내주는 곳은 처음 봤습니다. 그래서 오히려 믿게 돼요."',
    who: '김서연 마케팅 팀장',
    org: "비건 코스메틱 '해달'",
    avaBg: '#ffde00',
    avaFg: '#000',
  },
  {
    quote: '"저희가 두유 회사인데 릴스 댓글에 \'이 브랜드 뭔데 힙하냐\'가 달립니다. 매출은 물론이고 채용 지원자까지 늘었어요. 브랜딩이 이렇게 무서운 거였네요."',
    who: '오정후 대표',
    org: "두유 브랜드 '콩心'",
    avaBg: '#ff4d8d',
    avaFg: '#fff',
  },
  {
    quote: '"킥오프 미팅에서 저희 서비스 가입까지 직접 해보고 온 팀은 펀치라인이 유일했습니다. 남의 브랜드를 자기 일처럼 파는 게 느껴져서 계약서에 사인했어요."',
    who: '한지민 CMO',
    org: "핀테크 앱 '모으미'",
    avaBg: '#4d9fff',
    avaFg: '#fff',
  },
]

const FAQS = [
  {
    q: '최소 계약 기간이나 최소 예산이 있나요?',
    a: '퍼포먼스·SNS 운영은 성과 데이터가 쌓이는 3개월을 최소 단위로 권장하지만 강제하지는 않습니다. 브랜딩·콘텐츠는 프로젝트 단위로 진행돼요. 예산은 월 500만 원 미만 프로젝트도 진단 후 함께할 수 있는 범위라면 받고 있습니다.',
  },
  {
    q: '무료 진단 리포트에는 뭐가 들어있나요?',
    a: '현재 브랜드의 채널별 진단, 경쟁사 3곳 벤치마크, 그리고 "지금 당장 고치면 좋을 것 3가지"가 담긴 8~12페이지 문서입니다. 계약 여부와 상관없이 그냥 가지셔도 됩니다. 저희 실력 보여드리는 명함 같은 거라서요.',
  },
  {
    q: '제작을 외주로 돌리지 않는다는 게 정말인가요?',
    a: '네. 기획·디자인·영상·카피 모두 사내 크루가 직접 합니다. 촬영 장비 대여나 성우 녹음처럼 물리적으로 필요한 협력은 있지만, 크리에이티브의 머리와 손은 전부 내부에 있어요. 그래서 수정 요청도 빠르게 돌아갑니다.',
  },
  {
    q: '성과가 안 나오면 어떻게 되나요?',
    a: '첫 달에 함께 정한 KPI를 기준으로, 2개월 연속 목표 대비 70% 미만이면 다음 달 운영비를 50% 감면하는 성과 연동 조항을 계약서에 넣습니다. 말로만 자신 있다고 하면 반칙이니까요.',
  },
  {
    q: '지방이나 해외에서도 협업할 수 있나요?',
    a: '가능합니다. 클라이언트의 40%가 비수도권·해외 브랜드예요. 킥오프는 화상으로, 중요한 촬영이나 워크숍은 출장으로 진행합니다. 속초 빵집부터 싱가포르 SaaS까지 거리 때문에 문제된 적은 아직 없습니다.',
  },
]

/* ── 공용 SVG ─────────────────────────────────────────────── */
function BoltLogo() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
      <path d="M13 2 4 14h6l-1 8 9-12h-6l1-8z" fill="#000" />
    </svg>
  )
}

/* ── 메인 컴포넌트 ────────────────────────────────────────── */
export default function T23MarketingAgency() {
  const rootRef = useRef(null)
  const [menuOpen, setMenuOpen] = useState(false)
  const [openFaq, setOpenFaq] = useState(-1)
  const [showTop, setShowTop] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [invalid, setInvalid] = useState([])

  const prefersReduced = () =>
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches

  /* 부드러운 앵커 스크롤 */
  const goTo = (e, id) => {
    e.preventDefault()
    setMenuOpen(false)
    const target = rootRef.current?.querySelector(`#t23-${id}`)
    if (target) {
      target.scrollIntoView({ behavior: prefersReduced() ? 'auto' : 'smooth', block: 'start' })
    }
  }

  /* 모바일 메뉴 열림 시 배경 스크롤 잠금 + ESC 닫기 */
  useEffect(() => {
    if (!menuOpen) return undefined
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

  /* 스크롤 등장 애니메이션 (IntersectionObserver) */
  useEffect(() => {
    const root = rootRef.current
    if (!root) return undefined
    const els = root.querySelectorAll('.reveal')
    if (!('IntersectionObserver' in window) || prefersReduced()) {
      els.forEach((el) => el.classList.add('in'))
      return undefined
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    )
    els.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  /* 성과 수치 카운트업 (IntersectionObserver 트리거) */
  useEffect(() => {
    const root = rootRef.current
    if (!root) return undefined
    const els = root.querySelectorAll('.count')
    const rafIds = new Set()

    const render = (el, value, decimals) => {
      el.textContent = value.toLocaleString('ko-KR', {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals,
      })
    }

    const animate = (el) => {
      const target = parseFloat(el.getAttribute('data-count'))
      const decimals = parseInt(el.getAttribute('data-decimals') || '0', 10)
      if (prefersReduced()) {
        render(el, target, decimals)
        return
      }
      const duration = 1600
      let start = null
      const ease = (t) => 1 - Math.pow(1 - t, 3)
      const frame = (ts) => {
        if (start === null) start = ts
        const progress = Math.min((ts - start) / duration, 1)
        render(el, target * ease(progress), decimals)
        if (progress < 1) rafIds.add(requestAnimationFrame(frame))
      }
      rafIds.add(requestAnimationFrame(frame))
    }

    if (!('IntersectionObserver' in window)) {
      els.forEach(animate)
      return undefined
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animate(entry.target)
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.5 }
    )
    els.forEach((el) => observer.observe(el))
    return () => {
      observer.disconnect()
      rafIds.forEach((id) => cancelAnimationFrame(id))
    }
  }, [])

  /* 맨 위로 버튼 표시 */
  useEffect(() => {
    let ticking = false
    const onScroll = () => {
      if (ticking) return
      ticking = true
      requestAnimationFrame(() => {
        setShowTop(window.scrollY > 600)
        ticking = false
      })
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  /* 성공 메시지 자동 숨김 */
  useEffect(() => {
    if (!submitted) return undefined
    const timer = setTimeout(() => setSubmitted(false), 6000)
    return () => clearTimeout(timer)
  }, [submitted])

  /* 문의 폼 (데모 제출 처리) */
  const onSubmit = (e) => {
    e.preventDefault()
    const form = e.currentTarget
    const bad = []
    const required = ['name', 'company', 'email', 'message']
    required.forEach((field) => {
      if (!form.elements[field].value.trim()) bad.push(field)
    })
    const emailVal = form.elements.email.value.trim()
    if (emailVal && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal)) bad.push('email')
    setInvalid(bad)
    if (bad.length > 0) return
    setSubmitted(true)
    form.reset()
  }

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: prefersReduced() ? 'auto' : 'smooth' })
  }

  return (
    <div className="t23" ref={rootRef}>
      <style>{`
/* ============================================================
   0. 토큰 & 스코프 리셋 (.t23 하위 한정)
============================================================ */
.t23 {
  --yellow: #ffde00;
  --yellow-soft: #fff3a3;
  --pink: #ff4d8d;
  --pink-soft: #ffd3e2;
  --blue: #4d9fff;
  --green: #3ddc84;
  --ink: #000000;
  --paper: #ffffff;
  --cream: #fffdf2;
  --border: 3px solid var(--ink);
  --border-thick: 4px solid var(--ink);
  --shadow: 6px 6px 0 var(--ink);
  --shadow-sm: 4px 4px 0 var(--ink);
  --shadow-lg: 10px 10px 0 var(--ink);
  --radius: 14px;
  --radius-lg: 22px;
  --font: "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont,
          "Apple SD Gothic Neo", "Segoe UI", Roboto, "Noto Sans KR", sans-serif;
  --ease-pop: cubic-bezier(.22, 1.4, .36, 1);
  --nav-h: 72px;
  font-family: var(--font);
  color: var(--ink);
  background: var(--cream);
  line-height: 1.6;
  overflow-x: hidden;
  -webkit-font-smoothing: antialiased;
}
.t23,
.t23 *,
.t23 *::before,
.t23 *::after {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}
.t23 img,
.t23 svg {
  max-width: 100%;
  display: block;
}
.t23 a {
  color: inherit;
  text-decoration: none;
}
.t23 ul,
.t23 ol {
  list-style: none;
}
.t23 button {
  font-family: inherit;
  cursor: pointer;
}
.t23 input,
.t23 select,
.t23 textarea {
  font-family: inherit;
}
.t23 ::selection {
  background: var(--pink);
  color: var(--paper);
}
.t23 [id^="t23-"] {
  scroll-margin-top: calc(var(--nav-h) + 16px);
}

/* ============================================================
   1. 공통 유틸리티
============================================================ */
.t23 .wrap {
  width: min(1180px, 100% - 40px);
  margin-inline: auto;
}
.t23 .section {
  padding: 104px 0;
  position: relative;
}
.t23 .section-head {
  margin-bottom: 56px;
}
.t23 .kicker {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: var(--ink);
  color: var(--yellow);
  font-weight: 800;
  font-size: 0.82rem;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  padding: 8px 16px;
  border-radius: 999px;
  transform: rotate(-2deg);
  margin-bottom: 20px;
}
.t23 .kicker .dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--pink);
}
.t23 .h2 {
  font-size: clamp(2rem, 4.6vw, 3.4rem);
  font-weight: 900;
  line-height: 1.15;
  letter-spacing: -0.03em;
  word-break: keep-all;
}
.t23 .h2 .hl-yellow {
  background: linear-gradient(transparent 58%, var(--yellow) 58%);
  padding: 0 4px;
}
.t23 .h2 .hl-pink {
  background: linear-gradient(transparent 58%, var(--pink-soft) 58%);
  padding: 0 4px;
}
.t23 .sub {
  margin-top: 18px;
  font-size: clamp(1rem, 1.6vw, 1.15rem);
  font-weight: 500;
  color: #333;
  max-width: 640px;
  word-break: keep-all;
}
.t23 .btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  font-weight: 800;
  font-size: 1rem;
  padding: 16px 30px;
  border: var(--border);
  border-radius: 999px;
  background: var(--yellow);
  color: var(--ink);
  box-shadow: var(--shadow-sm);
  transition: transform .18s var(--ease-pop), box-shadow .18s var(--ease-pop), background .18s;
}
.t23 .btn:hover {
  transform: translate(-3px, -3px) rotate(-1deg);
  box-shadow: 7px 7px 0 var(--ink);
}
.t23 .btn:active {
  transform: translate(2px, 2px);
  box-shadow: 2px 2px 0 var(--ink);
}
.t23 .btn--pink {
  background: var(--pink);
  color: var(--paper);
}
.t23 .btn--white {
  background: var(--paper);
}
.t23 .btn .arr {
  transition: transform .18s var(--ease-pop);
}
.t23 .btn:hover .arr {
  transform: translateX(4px);
}

/* 스크롤 등장 애니메이션 */
.t23 .reveal {
  opacity: 0;
  transform: translateY(28px);
  transition: opacity .7s ease, transform .7s var(--ease-pop);
}
.t23 .reveal.in {
  opacity: 1;
  transform: translateY(0);
}
.t23 .reveal[data-delay="1"] { transition-delay: .1s; }
.t23 .reveal[data-delay="2"] { transition-delay: .2s; }
.t23 .reveal[data-delay="3"] { transition-delay: .3s; }
.t23 .reveal[data-delay="4"] { transition-delay: .4s; }

/* ============================================================
   2. 내비게이션
============================================================ */
.t23 .nav {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 100;
  height: var(--nav-h);
  background: var(--cream);
  border-bottom: var(--border);
}
.t23 .nav-inner {
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
}
.t23 .logo {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  font-weight: 900;
  font-size: 1.25rem;
  letter-spacing: -0.02em;
}
.t23 .logo-mark {
  width: 40px;
  height: 40px;
  display: grid;
  place-items: center;
  background: var(--yellow);
  border: var(--border);
  border-radius: 10px;
  box-shadow: 3px 3px 0 var(--ink);
  transform: rotate(-6deg);
  transition: transform .2s var(--ease-pop);
}
.t23 .logo:hover .logo-mark {
  transform: rotate(6deg) scale(1.08);
}
.t23 .nav-links {
  display: flex;
  align-items: center;
  gap: 6px;
}
.t23 .nav-links a {
  font-weight: 700;
  font-size: 0.95rem;
  padding: 9px 15px;
  border-radius: 999px;
  border: 3px solid transparent;
  transition: background .15s, border-color .15s, transform .15s var(--ease-pop);
}
.t23 .nav-links a:hover {
  background: var(--yellow);
  border-color: var(--ink);
  transform: rotate(-2deg);
}
.t23 .nav-cta {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-weight: 800;
  font-size: 0.92rem;
  padding: 11px 20px;
  background: var(--pink);
  color: var(--paper);
  border: var(--border);
  border-radius: 999px;
  box-shadow: 3px 3px 0 var(--ink);
  transition: transform .18s var(--ease-pop), box-shadow .18s var(--ease-pop);
}
.t23 .nav-cta:hover {
  transform: translate(-2px, -2px);
  box-shadow: 5px 5px 0 var(--ink);
}
.t23 .hamburger {
  display: none;
  width: 46px;
  height: 46px;
  background: var(--yellow);
  border: var(--border);
  border-radius: 10px;
  box-shadow: 3px 3px 0 var(--ink);
  position: relative;
  z-index: 120;
}
.t23 .hamburger span {
  display: block;
  width: 20px;
  height: 3px;
  background: var(--ink);
  border-radius: 2px;
  margin: 4px auto;
  transition: transform .25s var(--ease-pop), opacity .2s;
}
.t23 .hamburger.open span:nth-child(1) {
  transform: translateY(7px) rotate(45deg);
}
.t23 .hamburger.open span:nth-child(2) {
  opacity: 0;
}
.t23 .hamburger.open span:nth-child(3) {
  transform: translateY(-7px) rotate(-45deg);
}
.t23 .mobile-menu {
  position: fixed;
  inset: 0;
  z-index: 110;
  background: var(--yellow);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 8px;
  opacity: 0;
  visibility: hidden;
  transform: translateY(-12px);
  transition: opacity .28s ease, transform .28s var(--ease-pop), visibility .28s;
}
.t23 .mobile-menu.open {
  opacity: 1;
  visibility: visible;
  transform: translateY(0);
}
.t23 .mobile-menu a {
  font-size: 1.7rem;
  font-weight: 900;
  padding: 12px 28px;
  border: 3px solid transparent;
  border-radius: 999px;
  transition: background .15s, border-color .15s, transform .15s var(--ease-pop);
}
.t23 .mobile-menu a:hover {
  background: var(--paper);
  border-color: var(--ink);
  transform: rotate(-2deg);
}
.t23 .mobile-menu .mm-cta {
  margin-top: 18px;
  background: var(--pink);
  color: var(--paper);
  border-color: var(--ink);
  box-shadow: var(--shadow-sm);
}

/* ============================================================
   3. 히어로
============================================================ */
.t23 .hero {
  padding: calc(var(--nav-h) + 72px) 0 88px;
  background:
    radial-gradient(circle at 12% 20%, var(--pink-soft) 0, transparent 26%),
    radial-gradient(circle at 88% 70%, var(--yellow-soft) 0, transparent 30%),
    var(--cream);
  position: relative;
  overflow: hidden;
}
.t23 .hero-grid-bg {
  position: absolute;
  inset: 0;
  background-image:
    linear-gradient(rgba(0,0,0,.05) 1px, transparent 1px),
    linear-gradient(90deg, rgba(0,0,0,.05) 1px, transparent 1px);
  background-size: 44px 44px;
  pointer-events: none;
}
.t23 .hero-inner {
  position: relative;
  display: grid;
  grid-template-columns: 1.15fr .85fr;
  gap: 48px;
  align-items: center;
}
.t23 .hero-eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  background: var(--paper);
  border: var(--border);
  border-radius: 999px;
  box-shadow: var(--shadow-sm);
  padding: 9px 18px;
  font-weight: 800;
  font-size: 0.88rem;
  transform: rotate(-1.5deg);
  margin-bottom: 26px;
}
.t23 .hero-eyebrow .blink {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: var(--green);
  animation: t23-blink 1.4s infinite;
}
@keyframes t23-blink {
  0%, 100% { opacity: 1; }
  50% { opacity: .25; }
}
.t23 .hero h1 {
  font-size: clamp(2.6rem, 6.4vw, 4.9rem);
  font-weight: 900;
  line-height: 1.08;
  letter-spacing: -0.04em;
  word-break: keep-all;
}
.t23 .hero h1 .stroke {
  color: var(--cream);
  -webkit-text-stroke: 2.5px var(--ink);
}
.t23 .hero h1 .punch {
  display: inline-block;
  background: var(--yellow);
  border: var(--border);
  border-radius: 12px;
  box-shadow: var(--shadow-sm);
  padding: 0 14px;
  transform: rotate(-2deg);
  transition: transform .2s var(--ease-pop);
}
.t23 .hero h1 .punch:hover {
  transform: rotate(2deg) scale(1.04);
}
.t23 .hero-desc {
  margin-top: 26px;
  font-size: clamp(1.02rem, 1.7vw, 1.2rem);
  font-weight: 500;
  color: #2a2a2a;
  max-width: 540px;
  word-break: keep-all;
}
.t23 .hero-desc strong {
  background: linear-gradient(transparent 55%, var(--pink-soft) 55%);
  font-weight: 800;
}
.t23 .hero-actions {
  margin-top: 36px;
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
}
.t23 .hero-mini-stats {
  margin-top: 44px;
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}
.t23 .mini-stat {
  background: var(--paper);
  border: var(--border);
  border-radius: 12px;
  box-shadow: var(--shadow-sm);
  padding: 12px 18px;
  font-weight: 700;
  font-size: 0.9rem;
  transition: transform .18s var(--ease-pop);
}
.t23 .mini-stat:hover {
  transform: translateY(-4px) rotate(-1.5deg);
}
.t23 .mini-stat b {
  display: block;
  font-size: 1.25rem;
  font-weight: 900;
}
.t23 .mini-stat:nth-child(1) { transform: rotate(-1deg); }
.t23 .mini-stat:nth-child(2) { transform: rotate(1.2deg); }
.t23 .mini-stat:nth-child(3) { transform: rotate(-0.8deg); }

/* 히어로 비주얼 */
.t23 .hero-visual {
  position: relative;
  min-height: 460px;
}
.t23 .hv-card {
  position: absolute;
  border: var(--border);
  border-radius: var(--radius);
  box-shadow: var(--shadow);
  overflow: hidden;
  transition: transform .25s var(--ease-pop), box-shadow .25s var(--ease-pop);
}
.t23 .hv-card:hover {
  transform: translate(-4px, -6px) rotate(0deg) !important;
  box-shadow: var(--shadow-lg);
  z-index: 5;
}
.t23 .hv-card--a {
  width: 62%;
  top: 4%;
  left: 2%;
  transform: rotate(-4deg);
  background: var(--pink);
  z-index: 2;
}
.t23 .hv-card--b {
  width: 56%;
  top: 34%;
  right: 0;
  transform: rotate(3deg);
  background: var(--yellow);
  z-index: 3;
}
.t23 .hv-card--c {
  width: 50%;
  bottom: 2%;
  left: 8%;
  transform: rotate(-2deg);
  background: var(--blue);
  z-index: 1;
}
.t23 .hv-card .hv-body {
  padding: 20px;
}
.t23 .hv-tag {
  display: inline-block;
  background: var(--ink);
  color: var(--paper);
  font-size: 0.72rem;
  font-weight: 800;
  letter-spacing: .08em;
  padding: 4px 10px;
  border-radius: 999px;
  margin-bottom: 10px;
}
.t23 .hv-title {
  font-weight: 900;
  font-size: 1.15rem;
  line-height: 1.25;
  word-break: keep-all;
}
.t23 .hv-card--a .hv-title { color: var(--paper); }
.t23 .hv-meter {
  margin-top: 14px;
  height: 14px;
  border: var(--border);
  border-radius: 999px;
  background: var(--paper);
  overflow: hidden;
}
.t23 .hv-meter i {
  display: block;
  height: 100%;
  background: repeating-linear-gradient(45deg, var(--yellow) 0 10px, var(--ink) 10px 20px);
}
.t23 .sticker {
  position: absolute;
  z-index: 6;
  filter: drop-shadow(3px 4px 0 rgba(0,0,0,.9));
  transition: transform .25s var(--ease-pop);
}
.t23 .sticker:hover {
  transform: scale(1.12) rotate(10deg) !important;
}
.t23 .sticker--stamp {
  width: 128px;
  top: -6%;
  right: 4%;
  transform: rotate(12deg);
  animation: t23-spin 16s linear infinite;
}
@keyframes t23-spin {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}
.t23 .sticker--bolt {
  width: 74px;
  bottom: 26%;
  right: 18%;
  transform: rotate(-8deg);
}
.t23 .sticker--new {
  top: 46%;
  left: -3%;
  background: var(--green);
  border: var(--border);
  border-radius: 999px;
  box-shadow: 3px 3px 0 var(--ink);
  font-weight: 900;
  font-size: 0.95rem;
  padding: 8px 18px;
  transform: rotate(-10deg);
  filter: none;
}

/* ============================================================
   4. 마퀴 (무한 흐르는 띠)
============================================================ */
.t23 .marquee {
  background: var(--ink);
  border-top: var(--border);
  border-bottom: var(--border);
  overflow: hidden;
  padding: 16px 0;
}
.t23 .marquee--pink {
  background: var(--pink);
}
.t23 .marquee-track {
  display: flex;
  width: max-content;
  animation: t23-marquee 26s linear infinite;
}
.t23 .marquee:hover .marquee-track {
  animation-play-state: paused;
}
.t23 .marquee-group {
  display: flex;
  align-items: center;
  gap: 34px;
  padding-right: 34px;
  white-space: nowrap;
}
.t23 .marquee-group span {
  font-size: clamp(1.05rem, 2.2vw, 1.5rem);
  font-weight: 900;
  letter-spacing: .04em;
  color: var(--yellow);
  text-transform: uppercase;
}
.t23 .marquee--pink .marquee-group span {
  color: var(--paper);
}
.t23 .marquee-group .star {
  color: var(--paper);
  font-size: 1.2rem;
}
.t23 .marquee--pink .marquee-group .star {
  color: var(--ink);
}
@keyframes t23-marquee {
  from { transform: translateX(0); }
  to { transform: translateX(-50%); }
}

/* ============================================================
   5. 서비스
============================================================ */
.t23 .service-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 28px;
}
.t23 .service-card {
  position: relative;
  background: var(--paper);
  border: var(--border-thick);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow);
  padding: 34px 30px 30px;
  transition: transform .22s var(--ease-pop), box-shadow .22s var(--ease-pop);
}
.t23 .service-card:nth-child(1) { transform: rotate(-1deg); }
.t23 .service-card:nth-child(2) { transform: rotate(1deg); }
.t23 .service-card:nth-child(3) { transform: rotate(0.8deg); }
.t23 .service-card:nth-child(4) { transform: rotate(-0.8deg); }
.t23 .service-card:hover {
  transform: translate(-4px, -6px) rotate(0deg);
  box-shadow: var(--shadow-lg);
}
.t23 .service-card .num {
  position: absolute;
  top: -18px;
  right: 22px;
  background: var(--ink);
  color: var(--yellow);
  font-weight: 900;
  font-size: 0.95rem;
  padding: 6px 14px;
  border-radius: 999px;
  transform: rotate(4deg);
}
.t23 .service-icon {
  width: 64px;
  height: 64px;
  display: grid;
  place-items: center;
  border: var(--border);
  border-radius: 16px;
  box-shadow: var(--shadow-sm);
  margin-bottom: 20px;
  transition: transform .2s var(--ease-pop);
}
.t23 .service-card:hover .service-icon {
  transform: rotate(-8deg) scale(1.06);
}
.t23 .service-icon--yellow { background: var(--yellow); }
.t23 .service-icon--pink { background: var(--pink); }
.t23 .service-icon--blue { background: var(--blue); }
.t23 .service-icon--green { background: var(--green); }
.t23 .service-card h3 {
  font-size: 1.42rem;
  font-weight: 900;
  letter-spacing: -0.02em;
  margin-bottom: 6px;
}
.t23 .service-card .en {
  font-size: 0.8rem;
  font-weight: 800;
  letter-spacing: .16em;
  text-transform: uppercase;
  color: var(--pink);
  margin-bottom: 14px;
}
.t23 .service-card .desc {
  font-size: 0.98rem;
  color: #333;
  word-break: keep-all;
  margin-bottom: 18px;
}
.t23 .service-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
.t23 .service-tags li {
  font-size: 0.8rem;
  font-weight: 700;
  border: 2px solid var(--ink);
  border-radius: 999px;
  padding: 4px 12px;
  background: var(--cream);
  transition: background .15s, transform .15s var(--ease-pop);
}
.t23 .service-tags li:hover {
  background: var(--yellow);
  transform: rotate(-2deg);
}

/* ============================================================
   6. 성과 수치 (카운트업)
============================================================ */
.t23 .stats {
  background: var(--yellow);
  border-top: var(--border-thick);
  border-bottom: var(--border-thick);
  overflow: hidden;
}
.t23 .stats .kicker {
  background: var(--paper);
  color: var(--ink);
  border: var(--border);
}
.t23 .stats-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 24px;
}
.t23 .stat-card {
  background: var(--paper);
  border: var(--border-thick);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow);
  padding: 30px 24px;
  text-align: center;
  transition: transform .2s var(--ease-pop), box-shadow .2s var(--ease-pop);
}
.t23 .stat-card:hover {
  transform: translateY(-6px) rotate(-1deg);
  box-shadow: var(--shadow-lg);
}
.t23 .stat-card:nth-child(even) { transform: rotate(1deg); }
.t23 .stat-card:nth-child(odd) { transform: rotate(-1deg); }
.t23 .stat-num {
  font-size: clamp(2.2rem, 4vw, 3rem);
  font-weight: 900;
  letter-spacing: -0.03em;
  line-height: 1.1;
}
.t23 .stat-num .unit {
  font-size: 0.55em;
  font-weight: 900;
  color: var(--pink);
}
.t23 .stat-label {
  margin-top: 8px;
  font-weight: 700;
  font-size: 0.95rem;
  color: #333;
}
.t23 .stats-note {
  margin-top: 28px;
  text-align: center;
  font-weight: 700;
  font-size: 0.88rem;
  color: rgba(0,0,0,.65);
}

/* ============================================================
   7. 포트폴리오
============================================================ */
.t23 .work-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 28px;
}
.t23 .work-card {
  background: var(--paper);
  border: var(--border-thick);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow);
  overflow: hidden;
  transition: transform .22s var(--ease-pop), box-shadow .22s var(--ease-pop);
}
.t23 .work-card:hover {
  transform: translate(-4px, -6px);
  box-shadow: var(--shadow-lg);
}
.t23 .work-thumb {
  height: 190px;
  border-bottom: var(--border);
  position: relative;
  overflow: hidden;
}
.t23 .work-thumb svg {
  width: 100%;
  height: 100%;
}
.t23 .work-badge {
  position: absolute;
  top: 12px;
  left: 12px;
  background: var(--ink);
  color: var(--yellow);
  font-size: 0.72rem;
  font-weight: 800;
  letter-spacing: .08em;
  padding: 5px 12px;
  border-radius: 999px;
  transform: rotate(-2deg);
  z-index: 1;
}
.t23 .work-body {
  padding: 22px;
}
.t23 .work-body h3 {
  font-size: 1.15rem;
  font-weight: 900;
  letter-spacing: -0.02em;
  margin-bottom: 6px;
  word-break: keep-all;
}
.t23 .work-body p {
  font-size: 0.9rem;
  color: #444;
  margin-bottom: 14px;
  word-break: keep-all;
}
.t23 .work-result {
  display: inline-block;
  background: var(--yellow);
  border: 2px solid var(--ink);
  border-radius: 8px;
  box-shadow: 3px 3px 0 var(--ink);
  font-weight: 900;
  font-size: 0.86rem;
  padding: 6px 12px;
  transform: rotate(-1deg);
}

/* ============================================================
   8. 크루
============================================================ */
.t23 .crew {
  background: var(--pink-soft);
  border-top: var(--border-thick);
  border-bottom: var(--border-thick);
}
.t23 .crew-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 24px;
}
.t23 .crew-card {
  background: var(--paper);
  border: var(--border-thick);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow);
  padding: 24px 20px;
  text-align: center;
  transition: transform .22s var(--ease-pop), box-shadow .22s var(--ease-pop);
}
.t23 .crew-card:nth-child(1) { transform: rotate(-1.4deg); }
.t23 .crew-card:nth-child(2) { transform: rotate(1deg); }
.t23 .crew-card:nth-child(3) { transform: rotate(-0.6deg); }
.t23 .crew-card:nth-child(4) { transform: rotate(1.4deg); }
.t23 .crew-card:hover {
  transform: translateY(-8px) rotate(0deg);
  box-shadow: var(--shadow-lg);
}
.t23 .crew-avatar {
  width: 96px;
  height: 96px;
  margin: 0 auto 16px;
  border: var(--border);
  border-radius: 50%;
  box-shadow: var(--shadow-sm);
  overflow: hidden;
  transition: transform .2s var(--ease-pop);
}
.t23 .crew-card:hover .crew-avatar {
  transform: rotate(8deg) scale(1.06);
}
.t23 .crew-avatar svg {
  width: 100%;
  height: 100%;
}
.t23 .crew-card h3 {
  font-size: 1.12rem;
  font-weight: 900;
}
.t23 .crew-role {
  display: inline-block;
  margin-top: 6px;
  background: var(--ink);
  color: var(--yellow);
  font-size: 0.74rem;
  font-weight: 800;
  letter-spacing: .06em;
  padding: 4px 12px;
  border-radius: 999px;
}
.t23 .crew-bio {
  margin-top: 12px;
  font-size: 0.86rem;
  color: #444;
  word-break: keep-all;
}

/* ============================================================
   9. 프로세스
============================================================ */
.t23 .process-list {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 24px;
}
.t23 .process-step {
  position: relative;
  background: var(--paper);
  border: var(--border-thick);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow);
  padding: 58px 24px 26px;
  transition: transform .2s var(--ease-pop), box-shadow .2s var(--ease-pop);
}
.t23 .process-step:hover {
  transform: translateY(-6px) rotate(-1deg);
  box-shadow: var(--shadow-lg);
}
.t23 .process-step .step-no {
  position: absolute;
  top: -20px;
  left: 20px;
  width: 52px;
  height: 52px;
  display: grid;
  place-items: center;
  background: var(--yellow);
  border: var(--border);
  border-radius: 50%;
  box-shadow: 3px 3px 0 var(--ink);
  font-weight: 900;
  font-size: 1.15rem;
  transform: rotate(-6deg);
}
.t23 .process-step:nth-child(2) .step-no { background: var(--pink); color: var(--paper); }
.t23 .process-step:nth-child(3) .step-no { background: var(--blue); color: var(--paper); }
.t23 .process-step:nth-child(4) .step-no { background: var(--green); }
.t23 .process-step h3 {
  font-size: 1.18rem;
  font-weight: 900;
  margin-bottom: 8px;
}
.t23 .process-step p {
  font-size: 0.92rem;
  color: #333;
  word-break: keep-all;
}
.t23 .process-step .dur {
  display: inline-block;
  margin-top: 14px;
  font-size: 0.78rem;
  font-weight: 800;
  border: 2px solid var(--ink);
  border-radius: 999px;
  padding: 3px 12px;
  background: var(--cream);
}

/* ============================================================
   10. 후기
============================================================ */
.t23 .review-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 28px;
}
.t23 .review-card {
  position: relative;
  background: var(--paper);
  border: var(--border-thick);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow);
  padding: 30px 26px 26px;
  transition: transform .2s var(--ease-pop), box-shadow .2s var(--ease-pop);
}
.t23 .review-card:nth-child(1) { transform: rotate(-1deg); }
.t23 .review-card:nth-child(2) { transform: rotate(1.2deg); }
.t23 .review-card:nth-child(3) { transform: rotate(-0.7deg); }
.t23 .review-card:hover {
  transform: translateY(-6px) rotate(0deg);
  box-shadow: var(--shadow-lg);
}
.t23 .review-quote {
  position: absolute;
  top: -18px;
  left: 22px;
  background: var(--pink);
  color: var(--paper);
  width: 44px;
  height: 44px;
  display: grid;
  place-items: center;
  border: var(--border);
  border-radius: 12px;
  box-shadow: 3px 3px 0 var(--ink);
  font-size: 1.5rem;
  font-weight: 900;
  transform: rotate(-6deg);
}
.t23 .review-stars {
  color: var(--pink);
  font-size: 1rem;
  letter-spacing: 2px;
  margin-bottom: 12px;
}
.t23 .review-card blockquote {
  font-size: 0.98rem;
  font-weight: 500;
  color: #222;
  word-break: keep-all;
  margin-bottom: 18px;
}
.t23 .review-who {
  display: flex;
  align-items: center;
  gap: 12px;
  border-top: 2px dashed rgba(0,0,0,.25);
  padding-top: 16px;
}
.t23 .review-who .ava {
  width: 44px;
  height: 44px;
  border: var(--border);
  border-radius: 50%;
  flex-shrink: 0;
}
.t23 .review-who b {
  display: block;
  font-size: 0.94rem;
}
.t23 .review-who small {
  color: #555;
  font-weight: 600;
}

/* ============================================================
   11. CTA + 폼
============================================================ */
.t23 .cta {
  background: var(--ink);
  border-top: var(--border-thick);
  color: var(--paper);
  overflow: hidden;
}
.t23 .cta-inner {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 56px;
  align-items: start;
}
.t23 .cta .kicker {
  background: var(--yellow);
  color: var(--ink);
}
.t23 .cta h2 {
  font-size: clamp(2rem, 4.4vw, 3.2rem);
  font-weight: 900;
  line-height: 1.15;
  letter-spacing: -0.03em;
  word-break: keep-all;
}
.t23 .cta h2 .yellow { color: var(--yellow); }
.t23 .cta h2 .pink { color: var(--pink); }
.t23 .cta-desc {
  margin-top: 20px;
  color: rgba(255,255,255,.85);
  font-size: 1.05rem;
  word-break: keep-all;
  max-width: 460px;
}
.t23 .cta-points {
  margin-top: 30px;
  display: grid;
  gap: 12px;
}
.t23 .cta-points li {
  display: flex;
  align-items: center;
  gap: 12px;
  font-weight: 700;
  font-size: 0.98rem;
}
.t23 .cta-points .chk {
  width: 26px;
  height: 26px;
  display: grid;
  place-items: center;
  background: var(--yellow);
  color: var(--ink);
  border: 2px solid var(--paper);
  border-radius: 8px;
  font-weight: 900;
  font-size: 0.85rem;
  flex-shrink: 0;
  transform: rotate(-4deg);
}
.t23 .contact-form {
  background: var(--paper);
  color: var(--ink);
  border: var(--border-thick);
  border-radius: var(--radius-lg);
  box-shadow: 8px 8px 0 var(--pink);
  padding: 34px 30px;
  transform: rotate(0.6deg);
}
.t23 .contact-form h3 {
  font-size: 1.3rem;
  font-weight: 900;
  margin-bottom: 4px;
}
.t23 .contact-form .form-sub {
  font-size: 0.9rem;
  color: #555;
  margin-bottom: 22px;
}
.t23 .form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 14px;
}
.t23 .form-field {
  margin-bottom: 16px;
}
.t23 .form-field label {
  display: block;
  font-weight: 800;
  font-size: 0.85rem;
  margin-bottom: 6px;
}
.t23 .form-field label .req {
  color: var(--pink);
}
.t23 .form-field input,
.t23 .form-field select,
.t23 .form-field textarea {
  width: 100%;
  border: var(--border);
  border-radius: 10px;
  padding: 12px 14px;
  font-size: 0.95rem;
  font-weight: 600;
  background: var(--cream);
  transition: box-shadow .15s, transform .15s var(--ease-pop), background .15s;
}
.t23 .form-field textarea {
  resize: vertical;
  min-height: 110px;
}
.t23 .form-field input:focus,
.t23 .form-field select:focus,
.t23 .form-field textarea:focus {
  outline: none;
  background: var(--paper);
  box-shadow: 4px 4px 0 var(--yellow), 4px 4px 0 2px var(--ink);
  transform: translate(-2px, -2px);
}
.t23 .form-field .invalid {
  box-shadow: 4px 4px 0 var(--pink), 4px 4px 0 2px var(--ink);
}
.t23 .form-submit {
  width: 100%;
  margin-top: 6px;
  font-size: 1.05rem;
  padding: 16px;
}
.t23 .form-note {
  margin-top: 14px;
  text-align: center;
  font-size: 0.8rem;
  color: #666;
  font-weight: 600;
}
.t23 .form-success {
  margin-top: 16px;
  background: var(--green);
  border: var(--border);
  border-radius: 12px;
  box-shadow: var(--shadow-sm);
  padding: 14px 18px;
  font-weight: 800;
  font-size: 0.95rem;
  transform: rotate(-1deg);
  animation: t23-pop-in .4s var(--ease-pop);
}
@keyframes t23-pop-in {
  from { transform: scale(.85) rotate(-4deg); opacity: 0; }
  to { transform: scale(1) rotate(-1deg); opacity: 1; }
}

/* ============================================================
   12. FAQ
============================================================ */
.t23 .faq {
  background: var(--yellow);
  border-top: var(--border-thick);
}
.t23 .faq .kicker {
  background: var(--ink);
  color: var(--yellow);
}
.t23 .faq-list {
  max-width: 820px;
  margin-inline: auto;
  display: grid;
  gap: 18px;
}
.t23 .faq-item {
  background: var(--paper);
  border: var(--border-thick);
  border-radius: var(--radius);
  box-shadow: var(--shadow-sm);
  overflow: hidden;
  transition: transform .18s var(--ease-pop), box-shadow .18s var(--ease-pop);
}
.t23 .faq-item:hover {
  transform: translate(-2px, -2px);
  box-shadow: var(--shadow);
}
.t23 .faq-q {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  background: none;
  border: none;
  padding: 20px 22px;
  text-align: left;
  font-size: 1.05rem;
  font-weight: 800;
  word-break: keep-all;
}
.t23 .faq-q .q-mark {
  flex-shrink: 0;
  width: 34px;
  height: 34px;
  display: grid;
  place-items: center;
  background: var(--yellow);
  border: var(--border);
  border-radius: 10px;
  font-weight: 900;
  font-size: 1.2rem;
  line-height: 1;
  transition: transform .25s var(--ease-pop), background .2s;
}
.t23 .faq-item.open .faq-q .q-mark {
  transform: rotate(45deg);
  background: var(--pink);
  color: var(--paper);
}
.t23 .faq-a {
  display: grid;
  grid-template-rows: 0fr;
  transition: grid-template-rows .35s ease;
}
.t23 .faq-item.open .faq-a {
  grid-template-rows: 1fr;
}
.t23 .faq-a-clip {
  overflow: hidden;
  min-height: 0;
}
.t23 .faq-a-inner {
  margin: 0 22px 22px;
  padding-top: 16px;
  border-top: 2px dashed rgba(0,0,0,.2);
  font-size: 0.96rem;
  color: #333;
  word-break: keep-all;
}

/* ============================================================
   13. 푸터
============================================================ */
.t23 .footer {
  background: var(--ink);
  color: var(--paper);
  border-top: var(--border-thick);
  padding: 72px 0 36px;
}
.t23 .footer-grid {
  display: grid;
  grid-template-columns: 1.4fr 1fr 1fr 1fr;
  gap: 40px;
  margin-bottom: 48px;
}
.t23 .footer .logo {
  color: var(--paper);
  margin-bottom: 16px;
}
.t23 .footer .logo-mark {
  box-shadow: 3px 3px 0 var(--pink);
}
.t23 .footer-desc {
  font-size: 0.9rem;
  color: rgba(255,255,255,.7);
  word-break: keep-all;
  max-width: 300px;
}
.t23 .footer h4 {
  font-size: 0.85rem;
  font-weight: 900;
  letter-spacing: .12em;
  text-transform: uppercase;
  color: var(--yellow);
  margin-bottom: 16px;
}
.t23 .footer-links {
  display: grid;
  gap: 10px;
}
.t23 .footer-links a {
  font-size: 0.92rem;
  font-weight: 600;
  color: rgba(255,255,255,.8);
  transition: color .15s, transform .15s var(--ease-pop);
  display: inline-block;
}
.t23 .footer-links a:hover {
  color: var(--yellow);
  transform: translateX(4px) rotate(-1deg);
}
.t23 .footer-bottom {
  border-top: 2px dashed rgba(255,255,255,.25);
  padding-top: 26px;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
  font-size: 0.82rem;
  color: rgba(255,255,255,.6);
}
.t23 .footer-sns {
  display: flex;
  gap: 10px;
}
.t23 .footer-sns a {
  width: 40px;
  height: 40px;
  display: grid;
  place-items: center;
  background: var(--paper);
  color: var(--ink);
  border: 2px solid var(--paper);
  border-radius: 10px;
  font-weight: 900;
  font-size: 0.75rem;
  transition: transform .18s var(--ease-pop), background .15s;
}
.t23 .footer-sns a:hover {
  background: var(--yellow);
  transform: rotate(-8deg) scale(1.1);
}

/* 맨 위로 버튼 */
.t23 .to-top {
  position: fixed;
  right: 22px;
  bottom: 22px;
  z-index: 90;
  width: 52px;
  height: 52px;
  display: grid;
  place-items: center;
  background: var(--yellow);
  border: var(--border);
  border-radius: 50%;
  box-shadow: var(--shadow-sm);
  font-size: 1.3rem;
  font-weight: 900;
  opacity: 0;
  visibility: hidden;
  transform: translateY(14px);
  transition: opacity .25s, transform .25s var(--ease-pop), visibility .25s;
}
.t23 .to-top.show {
  opacity: 1;
  visibility: visible;
  transform: translateY(0);
}
.t23 .to-top:hover {
  transform: translateY(-4px) rotate(-8deg);
}

/* ============================================================
   14. 모션 축소 존중
============================================================ */
@media (prefers-reduced-motion: reduce) {
  .t23 *,
  .t23 *::before,
  .t23 *::after {
    animation-duration: 0.001s !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.001s !important;
  }
  .t23 .marquee-track {
    animation: none !important;
    transform: none !important;
  }
  .t23 .sticker--stamp {
    animation: none !important;
  }
  .t23 .reveal {
    opacity: 1;
    transform: none;
  }
}

/* ============================================================
   15. 반응형
============================================================ */
@media (max-width: 1024px) {
  .t23 .hero-inner {
    grid-template-columns: 1fr;
  }
  .t23 .hero-visual {
    min-height: 420px;
    max-width: 560px;
  }
  .t23 .service-grid {
    grid-template-columns: 1fr 1fr;
  }
  .t23 .stats-grid,
  .t23 .crew-grid,
  .t23 .process-list {
    grid-template-columns: repeat(2, 1fr);
  }
  .t23 .work-grid,
  .t23 .review-grid {
    grid-template-columns: repeat(2, 1fr);
  }
  .t23 .cta-inner {
    grid-template-columns: 1fr;
    gap: 44px;
  }
  .t23 .footer-grid {
    grid-template-columns: 1fr 1fr;
  }
}
@media (max-width: 768px) {
  .t23 .nav-links,
  .t23 .nav .nav-cta {
    display: none;
  }
  .t23 .hamburger {
    display: block;
  }
  .t23 .section {
    padding: 76px 0;
  }
  .t23 .service-grid,
  .t23 .work-grid,
  .t23 .review-grid {
    grid-template-columns: 1fr;
  }
  .t23 .service-card,
  .t23 .review-card,
  .t23 .crew-card,
  .t23 .stat-card {
    transform: rotate(0) !important;
  }
  .t23 .service-card:hover,
  .t23 .review-card:hover,
  .t23 .crew-card:hover,
  .t23 .stat-card:hover {
    transform: translateY(-4px) !important;
  }
  .t23 .hero {
    padding-top: calc(var(--nav-h) + 48px);
  }
  .t23 .hero-visual {
    min-height: 380px;
  }
  .t23 .sticker--stamp {
    width: 96px;
    right: 0;
  }
  .t23 .sticker--new {
    left: 0;
  }
  .t23 .contact-form {
    transform: none;
    padding: 26px 20px;
  }
  .t23 .form-row {
    grid-template-columns: 1fr;
    gap: 0;
  }
}
@media (max-width: 520px) {
  .t23 .stats-grid,
  .t23 .crew-grid,
  .t23 .process-list {
    grid-template-columns: 1fr;
  }
  .t23 .footer-grid {
    grid-template-columns: 1fr;
    gap: 30px;
  }
  .t23 .hero-actions .btn {
    width: 100%;
  }
  .t23 .hv-card--a { width: 74%; }
  .t23 .hv-card--b { width: 66%; }
  .t23 .hv-card--c { width: 60%; }
}
      `}</style>

      {/* ==================== 내비게이션 ==================== */}
      <header className="nav">
        <div className="wrap nav-inner">
          <a href="#t23-top" className="logo" onClick={(e) => { e.preventDefault(); setMenuOpen(false); scrollToTop() }} aria-label="펀치라인 홈으로">
            <span className="logo-mark" aria-hidden="true"><BoltLogo /></span>
            PUNCHLINE<span aria-hidden="true">!</span>
          </a>
          <nav className="nav-links" aria-label="주요 메뉴">
            {NAV_LINKS.map((link) => (
              <a key={link.href} href={`#t23-${link.href}`} onClick={(e) => goTo(e, link.href)}>
                {link.label}
              </a>
            ))}
          </nav>
          <a href="#t23-contact" className="nav-cta" onClick={(e) => goTo(e, 'contact')}>
            프로젝트 문의 <span aria-hidden="true">→</span>
          </a>
          <button
            type="button"
            className={`hamburger${menuOpen ? ' open' : ''}`}
            aria-label={menuOpen ? '메뉴 닫기' : '메뉴 열기'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((v) => !v)}
          >
            <span></span><span></span><span></span>
          </button>
        </div>
      </header>

      {/* 모바일 메뉴 */}
      <nav className={`mobile-menu${menuOpen ? ' open' : ''}`} aria-label="모바일 메뉴" aria-hidden={!menuOpen}>
        {NAV_LINKS.map((link) => (
          <a key={link.href} href={`#t23-${link.href}`} onClick={(e) => goTo(e, link.href)}>
            {link.label}
          </a>
        ))}
        <a href="#t23-contact" className="mm-cta" onClick={(e) => goTo(e, 'contact')}>
          프로젝트 문의 →
        </a>
      </nav>

      <main id="t23-top">
        {/* ==================== 히어로 ==================== */}
        <section className="hero">
          <div className="hero-grid-bg" aria-hidden="true"></div>
          <div className="wrap hero-inner">
            <div>
              <p className="hero-eyebrow">
                <span className="blink" aria-hidden="true"></span>
                2026년 3분기 신규 프로젝트 2팀만 받아요
              </p>
              <h1>
                심심한 브랜드에<br />
                <span className="stroke">확실한</span> <span className="punch">한&nbsp;방</span>을<br />
                날립니다.
              </h1>
              <p className="hero-desc">
                펀치라인은 브랜딩부터 퍼포먼스, 콘텐츠, SNS까지 다 하는
                크리에이티브 마케팅 에이전시입니다. 예쁘기만 한 캠페인 말고,{' '}
                <strong>숫자로 증명되는 캠페인</strong>을 만듭니다. 진심으로요.
              </p>
              <div className="hero-actions">
                <a href="#t23-contact" className="btn btn--pink" onClick={(e) => goTo(e, 'contact')}>
                  무료 진단 받기 <span className="arr" aria-hidden="true">→</span>
                </a>
                <a href="#t23-work" className="btn btn--white" onClick={(e) => goTo(e, 'work')}>
                  포트폴리오 구경 <span className="arr" aria-hidden="true">↓</span>
                </a>
              </div>
              <div className="hero-mini-stats" aria-label="핵심 성과 요약">
                <div className="mini-stat"><b>487%</b>평균 ROAS</div>
                <div className="mini-stat"><b>312건</b>누적 캠페인</div>
                <div className="mini-stat"><b>94%</b>재계약률</div>
              </div>
            </div>

            <div className="hero-visual" aria-hidden="true">
              <div className="hv-card hv-card--a">
                <div className="hv-body">
                  <span className="hv-tag">CAMPAIGN LIVE</span>
                  <p className="hv-title">두유 브랜드 리론칭<br />2주 만에 완판</p>
                  <div className="hv-meter"><i style={{ width: '92%' }}></i></div>
                </div>
              </div>
              <div className="hv-card hv-card--b">
                <div className="hv-body">
                  <span className="hv-tag">REELS 1.2M</span>
                  <p className="hv-title">알고리즘이 먼저<br />찾아오는 콘텐츠</p>
                  <div className="hv-meter"><i style={{ width: '78%' }}></i></div>
                </div>
              </div>
              <div className="hv-card hv-card--c">
                <div className="hv-body">
                  <span className="hv-tag">ROAS 612%</span>
                  <p className="hv-title">광고비가<br />아깝지 않게</p>
                </div>
              </div>

              {/* 원형 스탬프 스티커 */}
              <div className="sticker sticker--stamp">
                <svg viewBox="0 0 120 120">
                  <defs>
                    <path id="t23StampCircle" d="M60,60 m-40,0 a40,40 0 1,1 80,0 a40,40 0 1,1 -80,0" />
                  </defs>
                  <circle cx="60" cy="60" r="56" fill="#ffde00" stroke="#000" strokeWidth="3" />
                  <circle cx="60" cy="60" r="30" fill="#ff4d8d" stroke="#000" strokeWidth="3" />
                  <path d="M64 44 50 63h9l-2 13 14-19h-9l2-13z" fill="#fff" stroke="#000" strokeWidth="2" strokeLinejoin="round" />
                  <text fontSize="11.5" fontWeight="900" letterSpacing="2.5" fill="#000">
                    <textPath href="#t23StampCircle">PUNCHLINE ★ SINCE 2019 ★ SEOUL ★</textPath>
                  </text>
                </svg>
              </div>
              {/* 번개 스티커 */}
              <div className="sticker sticker--bolt">
                <svg viewBox="0 0 80 80">
                  <path d="M46 6 18 46h18l-6 28 32-42H42l4-26z" fill="#4d9fff" stroke="#000" strokeWidth="3.5" strokeLinejoin="round" />
                </svg>
              </div>
              <span className="sticker sticker--new">NEW!</span>
            </div>
          </div>
        </section>

        {/* ==================== 마퀴 1 ==================== */}
        <div className="marquee" aria-hidden="true">
          <div className="marquee-track">
            {[0, 1].map((dup) => (
              <div className="marquee-group" key={dup}>
                {MARQUEE_1.map((word) => (
                  <span key={word} style={{ display: 'contents' }}>
                    <span>{word}</span>
                    <span className="star">★</span>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* ==================== 서비스 ==================== */}
        <section className="section" id="t23-services">
          <div className="wrap">
            <div className="section-head reveal">
              <span className="kicker"><span className="dot"></span>WHAT WE DO</span>
              <h2 className="h2">
                기획만 하고 빠지는 에이전시는<br />
                <span className="hl-pink">여기 없습니다.</span>
              </h2>
              <p className="sub">
                전략 세우고, 만들고, 집행하고, 숫자까지 책임집니다.
                네 가지 무기를 따로 써도, 묶어서 써도 됩니다.
              </p>
            </div>

            <div className="service-grid">
              {SERVICES.map((sv, i) => (
                <article className="service-card reveal" data-delay={String(i + 1)} key={sv.no}>
                  <span className="num">{sv.no}</span>
                  <div className={`service-icon service-icon--${sv.tone}`}>{sv.icon}</div>
                  <h3>{sv.title}</h3>
                  <p className="en">{sv.en}</p>
                  <p className="desc">{sv.desc}</p>
                  <ul className="service-tags">
                    {sv.tags.map((tag) => <li key={tag}>{tag}</li>)}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ==================== 성과 수치 ==================== */}
        <section className="section stats" id="t23-stats">
          <div className="wrap">
            <div className="section-head reveal" style={{ textAlign: 'center' }}>
              <span className="kicker"><span className="dot"></span>NUMBERS DON'T LIE</span>
              <h2 className="h2">말로만 잘한다는 곳 많죠?<br />저희는 숫자로 말합니다.</h2>
            </div>
            <div className="stats-grid">
              {STATS.map((st, i) => (
                <div className="stat-card reveal" data-delay={String(i + 1)} key={st.label}>
                  <p className="stat-num">
                    <span className="count" data-count={st.value} data-decimals={st.decimals}>0</span>
                    <span className="unit">{st.unit}</span>
                  </p>
                  <p className="stat-label">{st.label}</p>
                </div>
              ))}
            </div>
            <p className="stats-note">* 2019년 창립 이후 2026년 6월까지의 자체 집계 기준입니다.</p>
          </div>
        </section>

        {/* ==================== 포트폴리오 ==================== */}
        <section className="section" id="t23-work">
          <div className="wrap">
            <div className="section-head reveal">
              <span className="kicker"><span className="dot"></span>SELECTED WORK</span>
              <h2 className="h2">
                최근에 날린 <span className="hl-yellow">펀치</span>들.
              </h2>
              <p className="sub">
                업종은 달라도 공식은 같습니다. 뾰족한 메시지 하나,
                그리고 그걸 끝까지 밀어붙이는 실행력.
              </p>
            </div>

            <div className="work-grid">
              {WORKS.map((work, i) => (
                <article className="work-card reveal" data-delay={String((i % 3) + 1)} key={work.title}>
                  <div className="work-thumb">
                    <span className="work-badge">{work.badge}</span>
                    {work.thumb}
                  </div>
                  <div className="work-body">
                    <h3>{work.title}</h3>
                    <p>{work.desc}</p>
                    <span className="work-result">{work.result}</span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ==================== 마퀴 2 ==================== */}
        <div className="marquee marquee--pink" aria-hidden="true">
          <div className="marquee-track">
            {[0, 1].map((dup) => (
              <div className="marquee-group" key={dup}>
                {MARQUEE_2.map((word) => (
                  <span key={word} style={{ display: 'contents' }}>
                    <span>{word}</span>
                    <span className="star">✦</span>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* ==================== 크루 ==================== */}
        <section className="section crew" id="t23-crew">
          <div className="wrap">
            <div className="section-head reveal">
              <span className="kicker"><span className="dot"></span>THE CREW</span>
              <h2 className="h2">
                펀치를 날리는 <span className="hl-yellow">사람들.</span>
              </h2>
              <p className="sub">
                대행사 짬밥 도합 38년. 각자 자기 분야에서 한 성깔 하는
                크루 12명이 프로젝트마다 드림팀으로 붙습니다.
              </p>
            </div>

            <div className="crew-grid">
              {CREW.map((member, i) => (
                <article className="crew-card reveal" data-delay={String(i + 1)} key={member.name}>
                  <div className="crew-avatar" aria-hidden="true">{member.avatar}</div>
                  <h3>{member.name}</h3>
                  <span className="crew-role">{member.role}</span>
                  <p className="crew-bio">{member.bio}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ==================== 프로세스 ==================== */}
        <section className="section" id="t23-process">
          <div className="wrap">
            <div className="section-head reveal">
              <span className="kicker"><span className="dot"></span>HOW WE WORK</span>
              <h2 className="h2">
                복잡한 건 저희가,<br />
                <span className="hl-pink">확인은 편하게.</span>
              </h2>
              <p className="sub">
                문의부터 첫 리포트까지 평균 4주. 매 단계 끝날 때마다
                투명하게 공유하고, 다음 단계로 넘어갈지 함께 결정합니다.
              </p>
            </div>

            <ol className="process-list">
              {PROCESS.map((step, i) => (
                <li className="process-step reveal" data-delay={String(i + 1)} key={step.no}>
                  <span className="step-no">{step.no}</span>
                  <h3>{step.title}</h3>
                  <p>{step.desc}</p>
                  <span className="dur">{step.dur}</span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ==================== 후기 ==================== */}
        <section className="section" id="t23-reviews">
          <div className="wrap">
            <div className="section-head reveal">
              <span className="kicker"><span className="dot"></span>CLIENT LOVE</span>
              <h2 className="h2">
                같이 일해본 분들의 <span className="hl-yellow">증언.</span>
              </h2>
            </div>

            <div className="review-grid">
              {REVIEWS.map((review, i) => (
                <article className="review-card reveal" data-delay={String(i + 1)} key={review.who}>
                  <span className="review-quote" aria-hidden="true">“</span>
                  <p className="review-stars" aria-label="별점 5점 만점에 5점">★★★★★</p>
                  <blockquote>{review.quote}</blockquote>
                  <div className="review-who">
                    <svg className="ava" viewBox="0 0 44 44" aria-hidden="true">
                      <rect width="44" height="44" fill={review.avaBg} />
                      <circle cx="22" cy="17" r="8" fill={review.avaFg} />
                      <path d="M8 44c2-10 7-13 14-13s12 3 14 13" fill={review.avaFg} />
                    </svg>
                    <div>
                      <b>{review.who}</b>
                      <small>{review.org}</small>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ==================== CTA + 문의 폼 ==================== */}
        <section className="section cta" id="t23-contact">
          <div className="wrap cta-inner">
            <div className="reveal">
              <span className="kicker"><span className="dot"></span>LET'S TALK</span>
              <h2>
                다음 <span className="yellow">완판 신화</span>,<br />
                당신 브랜드 차례일 수도<br />
                <span className="pink">있잖아요.</span>
              </h2>
              <p className="cta-desc">
                아직 계약 얘기 아닙니다. 브랜드 현황 보내주시면
                2영업일 안에 무료 진단 리포트부터 보내드려요.
                보고 나서 결정하셔도 늦지 않습니다.
              </p>
              <ul className="cta-points">
                <li><span className="chk">✓</span>무료 브랜드 진단 리포트 (영업 전화 없음)</li>
                <li><span className="chk">✓</span>예산 규모별 맞춤 플랜 제안</li>
                <li><span className="chk">✓</span>비밀유지서약(NDA) 기본 제공</li>
              </ul>
            </div>

            <form className="contact-form reveal" data-delay="2" onSubmit={onSubmit} noValidate>
              <h3>프로젝트 문의하기</h3>
              <p className="form-sub">3분이면 끝나요. 부담 없이 남겨주세요.</p>
              <div className="form-row">
                <div className="form-field">
                  <label htmlFor="t23-f-name">성함 <span className="req">*</span></label>
                  <input type="text" id="t23-f-name" name="name" placeholder="홍길동" required autoComplete="name" className={invalid.includes('name') ? 'invalid' : ''} />
                </div>
                <div className="form-field">
                  <label htmlFor="t23-f-company">회사/브랜드명 <span className="req">*</span></label>
                  <input type="text" id="t23-f-company" name="company" placeholder="펀치라인" required autoComplete="organization" className={invalid.includes('company') ? 'invalid' : ''} />
                </div>
              </div>
              <div className="form-field">
                <label htmlFor="t23-f-email">이메일 <span className="req">*</span></label>
                <input type="email" id="t23-f-email" name="email" placeholder="hello@punchline.kr" required autoComplete="email" className={invalid.includes('email') ? 'invalid' : ''} />
              </div>
              <div className="form-row">
                <div className="form-field">
                  <label htmlFor="t23-f-service">관심 서비스</label>
                  <select id="t23-f-service" name="service" defaultValue="">
                    <option value="">선택해주세요</option>
                    <option>브랜딩</option>
                    <option>퍼포먼스 마케팅</option>
                    <option>콘텐츠 제작</option>
                    <option>SNS 운영</option>
                    <option>전부 다요!</option>
                  </select>
                </div>
                <div className="form-field">
                  <label htmlFor="t23-f-budget">월 예산 규모</label>
                  <select id="t23-f-budget" name="budget" defaultValue="">
                    <option value="">선택해주세요</option>
                    <option>500만 원 미만</option>
                    <option>500만~1,000만 원</option>
                    <option>1,000만~3,000만 원</option>
                    <option>3,000만 원 이상</option>
                    <option>아직 모르겠어요</option>
                  </select>
                </div>
              </div>
              <div className="form-field">
                <label htmlFor="t23-f-msg">프로젝트 소개 <span className="req">*</span></label>
                <textarea id="t23-f-msg" name="message" placeholder="어떤 브랜드인지, 뭐가 고민인지 편하게 적어주세요. 맞춤법 안 봐요." required className={invalid.includes('message') ? 'invalid' : ''}></textarea>
              </div>
              <button type="submit" className="btn btn--pink form-submit">
                진단 리포트 요청하기 <span className="arr" aria-hidden="true">→</span>
              </button>
              <p className="form-note">보내주신 정보는 상담 목적 외에 사용하지 않습니다.</p>
              {submitted && (
                <p className="form-success" role="status">
                  🎉 접수 완료! 2영업일 안에 진단 리포트와 함께 연락드릴게요.
                </p>
              )}
            </form>
          </div>
        </section>

        {/* ==================== FAQ ==================== */}
        <section className="section faq" id="t23-faq">
          <div className="wrap">
            <div className="section-head reveal" style={{ textAlign: 'center' }}>
              <span className="kicker"><span className="dot"></span>FAQ</span>
              <h2 className="h2">자주 받는 질문들.</h2>
              <p className="sub" style={{ marginInline: 'auto' }}>여기 없는 질문은 문의 폼으로 편하게 물어봐 주세요.</p>
            </div>

            <div className="faq-list">
              {FAQS.map((item, i) => (
                <div className={`faq-item reveal${openFaq === i ? ' open' : ''}`} data-delay={String(Math.min(i + 1, 4))} key={item.q}>
                  <button
                    type="button"
                    className="faq-q"
                    aria-expanded={openFaq === i}
                    onClick={() => setOpenFaq((cur) => (cur === i ? -1 : i))}
                  >
                    <span>{item.q}</span>
                    <span className="q-mark" aria-hidden="true">+</span>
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

      {/* ==================== 푸터 ==================== */}
      <footer className="footer">
        <div className="wrap">
          <div className="footer-grid">
            <div>
              <a href="#t23-top" className="logo" onClick={(e) => { e.preventDefault(); scrollToTop() }}>
                <span className="logo-mark" aria-hidden="true"><BoltLogo /></span>
                PUNCHLINE!
              </a>
              <p className="footer-desc">
                주식회사 펀치라인 크리에이티브 · 대표 차수민<br />
                서울시 성동구 연무장길 24, 3층<br />
                사업자등록번호 219-88-01742
              </p>
            </div>
            <div>
              <h4>Services</h4>
              <div className="footer-links">
                <a href="#t23-services" onClick={(e) => goTo(e, 'services')}>브랜딩</a>
                <a href="#t23-services" onClick={(e) => goTo(e, 'services')}>퍼포먼스 마케팅</a>
                <a href="#t23-services" onClick={(e) => goTo(e, 'services')}>콘텐츠 제작</a>
                <a href="#t23-services" onClick={(e) => goTo(e, 'services')}>SNS 운영</a>
              </div>
            </div>
            <div>
              <h4>Agency</h4>
              <div className="footer-links">
                <a href="#t23-work" onClick={(e) => goTo(e, 'work')}>포트폴리오</a>
                <a href="#t23-crew" onClick={(e) => goTo(e, 'crew')}>크루 소개</a>
                <a href="#t23-process" onClick={(e) => goTo(e, 'process')}>협업 프로세스</a>
                <a href="#t23-faq" onClick={(e) => goTo(e, 'faq')}>FAQ</a>
              </div>
            </div>
            <div>
              <h4>Contact</h4>
              <div className="footer-links">
                <a href="mailto:hello@punchline.kr">hello@punchline.kr</a>
                <a href="tel:0221234567">02-2123-4567</a>
                <a href="#t23-contact" onClick={(e) => goTo(e, 'contact')}>프로젝트 문의</a>
              </div>
            </div>
          </div>
          <div className="footer-bottom">
            <p>© 2026 PUNCHLINE Creative Inc. 심심한 브랜드에 한 방을.</p>
            <div className="footer-sns">
              <a href="#t23-top" onClick={(e) => { e.preventDefault(); scrollToTop() }} aria-label="인스타그램">IG</a>
              <a href="#t23-top" onClick={(e) => { e.preventDefault(); scrollToTop() }} aria-label="유튜브">YT</a>
              <a href="#t23-top" onClick={(e) => { e.preventDefault(); scrollToTop() }} aria-label="틱톡">TT</a>
              <a href="#t23-top" onClick={(e) => { e.preventDefault(); scrollToTop() }} aria-label="비핸스">BE</a>
            </div>
          </div>
        </div>
      </footer>

      {/* 맨 위로 */}
      <button type="button" className={`to-top${showTop ? ' show' : ''}`} onClick={scrollToTop} aria-label="맨 위로 이동">
        ↑
      </button>
    </div>
  )
}
