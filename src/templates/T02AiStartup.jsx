// ============================================================
// 템플릿 02: AI 스타트업 — 생성형 AI 업무 자동화 플랫폼 "루온(LUON)"
// 밝은 아이보리 배경 + 그라디언트 메시(보라 #8b5cf6 ~ 핑크 #ec4899 ~ 오렌지 #f97316)
// 초대형 타이포그래피 · 모핑 블롭 애니메이션 · 벤토 그리드
// ============================================================
import { useEffect, useRef, useState } from 'react';

export const meta = {
  id: '02',
  name: 'AI 스타트업',
  brand: '루온(LUON)',
  category: 'AI·스타트업',
  color: 'linear-gradient(120deg, #8b5cf6 0%, #ec4899 52%, #f97316 100%)',
  concept: '밝은 아이보리 배경 위 그라디언트 메시와 모핑 블롭, 초대형 타이포로 그린 AI 업무 자동화 랜딩',
};

/* ------------------------------------------------------------
   정적 데이터
------------------------------------------------------------ */
const NAV_LINKS = [
  { href: '#t02-features', label: '핵심 기능' },
  { href: '#t02-reviews', label: '고객 사례' },
  { href: '#t02-pricing', label: '요금제' },
  { href: '#t02-faq', label: '자주 묻는 질문' },
];

const STATS = [
  { target: 1800, suffix: '+', unit: null, label: '도입 팀' },
  { target: 340, suffix: '', unit: '만 건', label: '월간 자동화 실행' },
  { target: 167, suffix: '분', unit: null, label: '1인당 하루 절감 시간' },
  { target: 98, suffix: '%', unit: null, label: '연간 갱신율' },
];

const REVIEWS = [
  {
    avatar: 'a1',
    initial: '박',
    name: '박서연',
    role: '테크노바 · 프로덕트 리드',
    quote: (
      <>
        “매주 월요일마다 3시간씩 걸리던 주간 보고 취합이 <b>완전히 사라졌어요</b>.
        처음엔 반신반의했는데, 지금은 루온 없이 일하던 시절이 상상이 안 됩니다.
        팀원들이 제일 좋아하는 건 회의록 자동화예요.”
      </>
    ),
  },
  {
    avatar: 'a2',
    initial: '이',
    name: '이준호',
    role: '마켓힐스 · CX팀 매니저',
    quote: (
      <>
        “비개발 직군만 있는 저희 팀도 <b>일주일 만에 워크플로우 14개</b>를 만들었습니다.
        한국어로 말하듯 쓰면 그대로 자동화가 되니까 러닝커브가 사실상 없어요.
        CS 응대 초안 자동화만으로 월 60시간을 아꼈습니다.”
      </>
    ),
  },
  {
    avatar: 'a3',
    initial: '최',
    name: '최다인',
    role: '스텔라법률 · 파트너 변호사',
    quote: (
      <>
        “법률 문서를 다루다 보니 보안이 가장 큰 걱정이었는데,
        <b> 국내 리전 보관과 학습 미사용 정책</b> 덕분에 안심하고 도입했습니다.
        판례 요약과 서면 초안 작성 속도가 체감상 3배는 빨라졌어요.”
      </>
    ),
  },
];

const FAQS = [
  {
    q: '개발자가 없어도 정말 쓸 수 있나요?',
    a: (
      <>
        네. 루온 고객사의 <b>72%가 비개발 직군 중심 팀</b>입니다.
        “매일 아침 경쟁사 뉴스 요약해서 보내줘”처럼 평소 동료에게 부탁하듯 한국어로 쓰면
        루온이 트리거와 실행 단계를 알아서 구성합니다. 코드나 수식은 전혀 필요 없습니다.
      </>
    ),
  },
  {
    q: '우리 회사 데이터가 AI 학습에 사용되지는 않나요?',
    a: (
      <>
        절대 사용되지 않습니다. 고객 데이터는 <b>모델 학습에서 계약상·기술상 완전히 분리</b>되어 있으며,
        모든 데이터는 암호화되어 국내 리전에 보관됩니다. ISO 27001, ISMS 인증을 보유하고 있고
        엔터프라이즈 플랜은 전용 인스턴스로 물리적 분리도 가능합니다.
      </>
    ),
  },
  {
    q: '기존에 쓰던 협업 도구와 연동되나요?',
    a: (
      <>
        슬랙, 노션, 구글 워크스페이스, 마이크로소프트 365, 지라, 피그마 등
        <b> 120개 이상의 도구를 클릭 몇 번으로 연동</b>할 수 있습니다.
        사내 자체 시스템은 웹훅과 REST API로 연결하거나, 엔터프라이즈 플랜에서 맞춤 커넥터 개발을 지원합니다.
      </>
    ),
  },
  {
    q: '무료 체험이 끝나면 자동으로 결제되나요?',
    a: (
      <>
        아니요. 체험 시작 시 <b>신용카드를 아예 받지 않기 때문에</b> 자동 결제가 발생할 수 없습니다.
        14일이 지나면 스타터(무료) 플랜으로 전환되며, 만든 워크플로우는 그대로 보존됩니다.
        계속 쓰고 싶을 때만 결제하시면 됩니다.
      </>
    ),
  },
  {
    q: '도입하면 성과를 어떻게 확인할 수 있나요?',
    a: (
      <>
        프로 플랜부터 제공되는 <b>절감 시간 리포트</b>가 워크플로우별 실행 횟수, 절약된 시간,
        인건비 환산 금액을 자동으로 계산해 대시보드로 보여줍니다.
        경영진 보고용 월간 PDF 리포트도 자동 발송할 수 있어 ROI 증명이 쉽습니다.
      </>
    ),
  },
  {
    q: '해지하면 데이터는 어떻게 되나요?',
    a: (
      <>
        해지 후 30일간 전체 데이터를 CSV·JSON으로 내보낼 수 있으며,
        이후에는 <b>복구 불가능한 방식으로 완전 삭제</b>됩니다.
        삭제 완료 확인서가 필요한 경우 요청하시면 발급해 드립니다.
      </>
    ),
  },
];

const PLANS = [
  {
    name: '스타터',
    desc: '자동화를 처음 시작하는 개인·소규모 팀',
    amount: '0원',
    period: '/ 월',
    sub: '영구 무료 · 카드 등록 불필요',
    featured: false,
    badge: null,
    cta: '무료로 시작',
    features: [
      '워크플로우 3개',
      '월 200회 자동화 실행',
      '기본 연동 20종 (슬랙 · 구글 등)',
      'AI 문서 초안 월 30건',
      '커뮤니티 지원',
    ],
  },
  {
    name: '프로',
    desc: '본격적으로 업무를 자동화하는 성장 팀',
    amount: '29,000원',
    period: '/ 인 · 월',
    sub: '연간 결제 시 · 월간 결제는 36,000원',
    featured: true,
    badge: '가장 인기 ✦ 팀의 87%가 선택',
    cta: '14일 무료 체험',
    features: [
      '워크플로우 무제한',
      '월 10,000회 자동화 실행',
      '전체 연동 120종 + 웹훅 API',
      'AI 문서 · 회의록 무제한',
      '절감 시간 리포트 대시보드',
      '업무일 기준 24시간 내 응답 지원',
    ],
  },
  {
    name: '엔터프라이즈',
    desc: '보안·규정 준수가 중요한 대규모 조직',
    amount: '맞춤 견적',
    period: '',
    sub: '50인 이상 조직 · 도입 컨설팅 포함',
    featured: false,
    badge: null,
    cta: '도입 문의하기',
    features: [
      '프로 플랜의 모든 기능',
      '전용 인스턴스 · 국내 리전 보장',
      'SSO / SAML · 감사 로그',
      '사내 시스템 맞춤 연동 개발',
      '전담 성공 매니저 배정',
      '99.9% SLA 보장',
    ],
  },
];

const CLIENT_LOGOS = [
  {
    name: '테크노바',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <rect x="3" y="3" width="8" height="8" rx="2" />
        <rect x="13" y="13" width="8" height="8" rx="2" />
        <rect x="13" y="3" width="8" height="8" rx="4" />
        <rect x="3" y="13" width="8" height="8" rx="4" />
      </svg>
    ),
  },
  {
    name: '페이런',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <circle cx="12" cy="12" r="9" />
        <circle cx="12" cy="12" r="4" fill="#fff" />
      </svg>
    ),
  },
  {
    name: '마켓힐스',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 2 22 20H2z" />
      </svg>
    ),
  },
  {
    name: '클로버HR',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M4 12c0-5 3-8 8-8s8 3 8 8-3 8-8 8-8-3-8-8z" />
        <path d="M8 12h8" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    name: '온다물류',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <rect x="3" y="6" width="18" height="12" rx="6" />
      </svg>
    ),
  },
  {
    name: '스텔라법률',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 3l3 6 6 1-4.5 4.4 1 6.6-5.5-3-5.5 3 1-6.6L3 10l6-1z" />
      </svg>
    ),
  },
];

/* ------------------------------------------------------------
   보조 컴포넌트
------------------------------------------------------------ */
function LogoMark({ withDefs }) {
  return (
    <svg className="logo-mark" viewBox="0 0 40 40" fill="none" aria-hidden="true">
      {withDefs && (
        <defs>
          <linearGradient id="t02-grad" x1="0" y1="0" x2="40" y2="40">
            <stop offset="0" stopColor="#8b5cf6" />
            <stop offset=".55" stopColor="#ec4899" />
            <stop offset="1" stopColor="#f97316" />
          </linearGradient>
        </defs>
      )}
      <path d="M20 3c8 6 14 9 14 17s-6.3 17-14 17S6 28 6 20 12 9 20 3z" fill="url(#t02-grad)" />
      <circle cx="20" cy="21" r="6.5" fill="#fffdf8" />
      <circle cx="20" cy="21" r="2.8" fill="url(#t02-grad)" />
    </svg>
  );
}

function ArrowIcon() {
  return (
    <svg className="arrow" width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M2 8h11M9 3.5 13.5 8 9 12.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Stars() {
  return (
    <div className="stars" aria-label="별점 5점 만점에 5점">
      {[0, 1, 2, 3, 4].map((i) => (
        <svg key={i} viewBox="0 0 24 24">
          <path d="M12 2l2.9 6.3 6.9.8-5.1 4.7 1.4 6.8L12 17.2 5.9 20.6l1.4-6.8L2.2 9.1l6.9-.8z" />
        </svg>
      ))}
    </div>
  );
}

function PlusIcon() {
  return (
    <span className="faq-icon" aria-hidden="true">
      <svg viewBox="0 0 14 14" fill="none" strokeWidth="2.2" strokeLinecap="round">
        <path d="M7 1v12M1 7h12" />
      </svg>
    </span>
  );
}

/* ------------------------------------------------------------
   메인 컴포넌트
------------------------------------------------------------ */
export default function T02AiStartup() {
  const rootRef = useRef(null);
  const faqRefs = useRef([]);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [openFaq, setOpenFaq] = useState(-1);
  const [email, setEmail] = useState('');
  const [formMsg, setFormMsg] = useState('');
  const [, setResizeTick] = useState(0);

  /* 1. 스크롤 시 헤더 그림자 */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  /* 2. ESC · 데스크톱 리사이즈 시 모바일 메뉴 닫기 (+FAQ 높이 재계산) */
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth > 900) setMenuOpen(false);
      setResizeTick((t) => t + 1);
    };
    document.addEventListener('keydown', onKey);
    window.addEventListener('resize', onResize);
    return () => {
      document.removeEventListener('keydown', onKey);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  /* 3. IntersectionObserver 스크롤 등장 애니메이션 */
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const els = root.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window) || prefersReduced) {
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
      { threshold: 0.12, rootMargin: '0px 0px -6% 0px' },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  /* 4. 숫자 카운트업 (통계 밴드) */
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const counters = root.querySelectorAll('.count');
    const rafIds = new Set();

    const animate = (el) => {
      const target = parseInt(el.getAttribute('data-target'), 10) || 0;
      const suffix = el.getAttribute('data-suffix') || '';
      if (prefersReduced) {
        el.textContent = target.toLocaleString('ko-KR') + suffix;
        return;
      }
      const duration = 1600;
      let start = null;
      const step = (ts) => {
        if (start === null) start = ts;
        const p = Math.min((ts - start) / duration, 1);
        const eased = 1 - Math.pow(1 - p, 3); // easeOutCubic
        el.textContent = Math.round(target * eased).toLocaleString('ko-KR') + suffix;
        if (p < 1) rafIds.add(requestAnimationFrame(step));
      };
      rafIds.add(requestAnimationFrame(step));
    };

    let cio = null;
    if ('IntersectionObserver' in window) {
      cio = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              animate(entry.target);
              cio.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.5 },
      );
      counters.forEach((el) => cio.observe(el));
    } else {
      counters.forEach(animate);
    }
    return () => {
      if (cio) cio.disconnect();
      rafIds.forEach((id) => cancelAnimationFrame(id));
    };
  }, []);

  /* 5. 히어로 블롭 패럴랙스 (은은한 모션) */
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const blobs = root.querySelectorAll('.blob');
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const y = window.scrollY;
        blobs.forEach((blob, i) => {
          blob.style.marginTop = `${y * (i + 1) * 0.04}px`;
        });
        ticking = false;
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  /* 부드러운 앵커 스크롤 (루트에서 위임 처리) */
  const handleAnchorClick = (e) => {
    const anchor = e.target.closest('a[href^="#"]');
    if (!anchor || !rootRef.current || !rootRef.current.contains(anchor)) return;
    e.preventDefault();
    const href = anchor.getAttribute('href');
    setMenuOpen(false);
    if (href === '#') return;
    const target = rootRef.current.querySelector(href);
    if (!target) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const top = target.getBoundingClientRect().top + window.scrollY - 86;
    window.scrollTo({ top: Math.max(top, 0), behavior: prefersReduced ? 'auto' : 'smooth' });
  };

  /* FAQ 토글 */
  const toggleFaq = (i) => setOpenFaq((cur) => (cur === i ? -1 : i));

  /* 뉴스레터 / 시작하기 폼 */
  const handleSubmit = (e) => {
    e.preventDefault();
    const value = email.trim();
    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value);
    if (!valid) {
      setFormMsg('올바른 이메일 주소를 입력해 주세요.');
      return;
    }
    setFormMsg(`환영합니다! ${value} 로 시작 안내 메일을 보냈어요. 받은편지함을 확인해 주세요. ✦`);
    setEmail('');
  };

  return (
    <div className="t02" id="t02-top" ref={rootRef} onClick={handleAnchorClick}>
      <style>{styles}</style>

      {/* ================= 헤더 ================= */}
      <header className={`site-header${scrolled ? ' scrolled' : ''}`}>
        <div className="container nav" role="navigation" aria-label="주요 메뉴">
          <a href="#t02-top" className="logo" aria-label="루온 홈으로">
            <LogoMark withDefs />
            루온<span className="logo-en">LUON</span>
          </a>

          <ul className="nav-links">
            {NAV_LINKS.map((l) => (
              <li key={l.href}>
                <a href={l.href}>{l.label}</a>
              </li>
            ))}
          </ul>

          <div className="nav-cta-group">
            <a href="#" className="nav-login">로그인</a>
            <a href="#t02-pricing" className="btn btn-primary">14일 무료 체험</a>
          </div>

          <button
            type="button"
            className={`hamburger${menuOpen ? ' open' : ''}`}
            aria-label={menuOpen ? '메뉴 닫기' : '메뉴 열기'}
            aria-expanded={menuOpen}
            aria-controls="t02-mobile-menu"
            onClick={(e) => {
              e.stopPropagation();
              setMenuOpen((v) => !v);
            }}
          >
            <span /><span /><span />
          </button>
        </div>
      </header>

      {/* 모바일 메뉴 */}
      <nav className={`mobile-menu${menuOpen ? ' open' : ''}`} id="t02-mobile-menu" aria-label="모바일 메뉴">
        {NAV_LINKS.map((l) => (
          <a key={l.href} href={l.href}>{l.label}</a>
        ))}
        <a href="#" className="mobile-login">로그인</a>
        <a href="#t02-pricing" className="btn btn-primary">14일 무료 체험 시작하기</a>
      </nav>

      <main>
        {/* ================= 히어로 ================= */}
        <section className="hero" aria-label="서비스 소개">
          <div className="blob blob-1" aria-hidden="true" />
          <div className="blob blob-2" aria-hidden="true" />
          <div className="blob blob-3" aria-hidden="true" />

          <div className="container hero-inner">
            <div className="hero-badge reveal">
              <span className="tag">NEW</span>
              루온 2.0 출시 — 한국어 특화 업무 AI 엔진 탑재
            </div>

            <h1 className="hero-title">
              <span className="line reveal">일은 <span className="grad-text">AI가</span>,</span>
              <span className="line reveal" style={{ '--d': '.12s' }}>성과는 당신이.</span>
            </h1>

            <p className="hero-sub reveal" style={{ '--d': '.2s' }}>
              보고서 작성, 회의록 정리, 데이터 취합, 반복 메일까지.
              루온은 팀의 반복 업무를 <strong>생성형 AI 워크플로우</strong>로 바꿔
              하루 평균 <strong>2시간 47분</strong>을 돌려드립니다.
            </p>

            <div className="hero-cta reveal" style={{ '--d': '.3s' }}>
              <a href="#t02-pricing" className="btn btn-primary">
                무료로 시작하기
                <ArrowIcon />
              </a>
              <a href="#t02-features" className="btn btn-ghost">3분 만에 둘러보기</a>
            </div>
            <p className="hero-note reveal" style={{ '--d': '.38s' }}>
              신용카드 등록 없이 <b>14일 무료</b> · 언제든 해지 가능
            </p>

            {/* CSS로 그린 제품 목업 */}
            <div
              className="hero-mock reveal"
              style={{ '--d': '.45s' }}
              role="img"
              aria-label="루온 앱 화면 목업: AI에게 주간 보고서 작성을 요청하는 대화 화면"
            >
              <div className="mock-bar">
                <span className="mock-dot" /><span className="mock-dot" /><span className="mock-dot" />
                <span className="mock-url">app.luon.ai/workspace/주간보고-자동화</span>
              </div>
              <div className="mock-body">
                <aside className="mock-side" aria-hidden="true">
                  <div className="mock-side-item active"><span className="ic" />AI 어시스턴트</div>
                  <div className="mock-side-item"><span className="ic" />워크플로우</div>
                  <div className="mock-side-item"><span className="ic" />문서 자동화</div>
                  <div className="mock-side-item"><span className="ic" />데이터 연동</div>
                  <div className="mock-side-item"><span className="ic" />팀 리포트</div>
                </aside>
                <div className="mock-main">
                  <div className="mock-chat">
                    <div className="mock-avatar user" aria-hidden="true">김</div>
                    <div className="mock-bubble">이번 주 영업팀 실적 데이터 취합해서 월요일 아침 9시에 주간 보고서로 만들어줘.</div>
                  </div>
                  <div className="mock-chat">
                    <div className="mock-avatar ai" aria-hidden="true">L</div>
                    <div className="mock-bubble ai">
                      네, 워크플로우를 만들었어요. 매주 월요일 08:40에 자동 실행됩니다.
                      <div>
                        <span className="chip">⚡ 스프레드시트 연동</span>
                        <span className="chip">📊 실적 요약</span>
                        <span className="chip">✉️ 슬랙 전송</span>
                      </div>
                    </div>
                  </div>
                  <div className="mock-chat">
                    <div className="mock-avatar ai" aria-hidden="true">L</div>
                    <div className="mock-bubble ai">
                      보고서 초안 생성 중… 지난주 대비 매출 <b className="hl">+12.4%</b> 하이라이트를 포함할게요.
                      <div className="mock-progress" aria-hidden="true" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ================= 고객사 로고 ================= */}
        <section className="logos" aria-label="루온을 사용하는 기업">
          <div className="container">
            <p className="logos-label reveal">국내 1,800개 이상의 팀이 루온과 함께 일하고 있습니다</p>
            <div className="logos-track reveal" style={{ '--d': '.1s' }}>
              {CLIENT_LOGOS.map((c) => (
                <span key={c.name} className="logo-item">{c.icon}{c.name}</span>
              ))}
            </div>
          </div>
        </section>

        {/* ================= 핵심 기능 ================= */}
        <section className="section" id="t02-features" aria-label="핵심 기능">
          <div className="container">
            <div className="section-head center">
              <span className="eyebrow reveal">Core Features</span>
              <h2 className="section-title reveal" style={{ '--d': '.08s' }}>
                복잡한 설정 없이,<br /><span className="grad-text">말하면 자동화됩니다</span>
              </h2>
              <p className="section-desc reveal" style={{ '--d': '.16s' }}>
                개발자 없이도 팀 누구나 만들 수 있는 AI 워크플로우.
                루온은 한국어 업무 맥락을 이해하도록 학습된 자체 엔진 위에서 동작합니다.
              </p>
            </div>

            <div className="bento">
              <article className="bento-card b-span-7 reveal">
                <div className="feature-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="url(#t02-grad)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2.5" y="4" width="8" height="6" rx="2" />
                    <rect x="13.5" y="14" width="8" height="6" rx="2" />
                    <path d="M10.5 7h5a3 3 0 0 1 3 3v1M13.5 17h-5a3 3 0 0 1-3-3v-1" />
                  </svg>
                </div>
                <h3>대화형 워크플로우 빌더</h3>
                <p>
                  “매주 금요일에 프로젝트 진행률을 요약해서 팀 채널에 올려줘” —
                  자연어 한 문장이면 트리거·조건·액션이 자동으로 설계됩니다.
                  드래그 앤 드롭으로 세부 단계를 다듬을 수도 있어요.
                </p>
                <div className="flow-mini" aria-hidden="true">
                  <span className="flow-node">📅 매주 금 17:00</span>
                  <span className="flow-link" />
                  <span className="flow-node hot">🤖 AI 요약 생성</span>
                  <span className="flow-link" />
                  <span className="flow-node">💬 채널 전송</span>
                </div>
              </article>

              <article className="bento-card b-span-5 reveal" style={{ '--d': '.1s' }}>
                <div className="feature-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="url(#t02-grad)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M6 3h9l4 4v14H6z" />
                    <path d="M15 3v4h4M9.5 12h6M9.5 16h6" />
                  </svg>
                </div>
                <h3>문서 · 회의록 자동화</h3>
                <p>
                  녹음 파일을 올리면 회의록, 액션 아이템, 담당자 배정까지 3분 안에 완성.
                  보고서·제안서 초안은 사내 문서 톤을 학습해 작성합니다.
                </p>
                <ul className="mini-list">
                  <li>화자 분리 정확도 96.2%</li>
                  <li>결정사항 · 할 일 자동 추출</li>
                  <li>사내 템플릿 톤앤매너 학습</li>
                </ul>
              </article>

              <article className="bento-card b-span-4 reveal">
                <div className="feature-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="url(#t02-grad)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="3" />
                    <circle cx="4.5" cy="6" r="2" /><circle cx="19.5" cy="6" r="2" />
                    <circle cx="4.5" cy="18" r="2" /><circle cx="19.5" cy="18" r="2" />
                    <path d="M6.3 7.2 9.8 10M17.7 7.2 14.2 10M6.3 16.8 9.8 14M17.7 16.8 14.2 14" />
                  </svg>
                </div>
                <h3>120+ 도구 연동</h3>
                <p>
                  슬랙, 노션, 구글 워크스페이스, 자체 ERP까지.
                  흩어진 데이터를 루온이 한 곳에서 읽고 씁니다.
                </p>
              </article>

              <article className="bento-card b-span-4 reveal" style={{ '--d': '.08s' }}>
                <div className="feature-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="url(#t02-grad)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 2.5 20 6v6c0 5-3.4 8.2-8 9.5C7.4 20.2 4 17 4 12V6z" />
                    <path d="m8.8 12 2.3 2.3 4.4-4.6" />
                  </svg>
                </div>
                <h3>엔터프라이즈 보안</h3>
                <p>
                  ISO 27001 · ISMS 인증, 데이터 국내 리전 보관.
                  입력 데이터는 AI 모델 학습에 절대 사용되지 않습니다.
                </p>
              </article>

              <article className="bento-card b-span-4 reveal" style={{ '--d': '.16s' }}>
                <div className="feature-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="url(#t02-grad)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M3.5 20.5v-5m5.7 5V9.5m5.6 11v-8m5.7 8V4.5" />
                  </svg>
                </div>
                <h3>절감 시간 리포트</h3>
                <p>
                  자동화가 아낀 시간과 비용을 팀별로 시각화.
                  도입 성과를 숫자로 증명하세요.
                </p>
                <div className="spark" aria-hidden="true">
                  <i /><i /><i /><i /><i /><i /><i /><i />
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* ================= 수치 밴드 ================= */}
        <section className="section tight" aria-label="루온 성과 지표">
          <div className="container">
            <div className="stats-band reveal">
              <div className="stats-grid">
                {STATS.map((s) => (
                  <div className="stat" key={s.label}>
                    <div className="stat-num">
                      <span className="count" data-target={s.target} data-suffix={s.suffix}>0</span>
                      {s.unit && <span className="unit">{s.unit}</span>}
                    </div>
                    <div className="stat-label">{s.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ================= 고객 후기 ================= */}
        <section className="section tight" id="t02-reviews" aria-label="고객 후기">
          <div className="container">
            <div className="section-head center">
              <span className="eyebrow reveal">Customer Stories</span>
              <h2 className="section-title reveal" style={{ '--d': '.08s' }}>먼저 도입한 팀들의 이야기</h2>
              <p className="section-desc reveal" style={{ '--d': '.16s' }}>과장 없이, 실제 사용 후기를 그대로 옮겼습니다.</p>
            </div>

            <div className="reviews-grid">
              {REVIEWS.map((r, i) => (
                <article className="review-card reveal" style={{ '--d': `${i * 0.12}s` }} key={r.name}>
                  <Stars />
                  <p className="review-quote">{r.quote}</p>
                  <div className="reviewer">
                    <div className={`reviewer-avatar ${r.avatar}`} aria-hidden="true">{r.initial}</div>
                    <div>
                      <div className="reviewer-name">{r.name}</div>
                      <div className="reviewer-role">{r.role}</div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ================= 가격표 ================= */}
        <section className="section tight" id="t02-pricing" aria-label="요금제">
          <div className="container">
            <div className="section-head center">
              <span className="eyebrow reveal">Pricing</span>
              <h2 className="section-title reveal" style={{ '--d': '.08s' }}>팀 규모에 맞게, 투명하게</h2>
              <p className="section-desc reveal" style={{ '--d': '.16s' }}>
                모든 플랜은 14일 무료 체험으로 시작합니다. 신용카드가 필요 없어요.
              </p>
            </div>

            <div className="pricing-grid">
              {PLANS.map((p, i) => (
                <article className={`price-card${p.featured ? ' featured' : ''} reveal`} style={{ '--d': `${i * 0.12}s` }} key={p.name}>
                  {p.badge && <span className="plan-badge">{p.badge}</span>}
                  <h3 className="plan-name">{p.name}</h3>
                  <p className="plan-desc">{p.desc}</p>
                  <div className="plan-price">
                    <span className="amount">{p.amount}</span>
                    {p.period && <span className="period">{p.period}</span>}
                  </div>
                  <p className="plan-sub">{p.sub}</p>
                  <ul className="plan-list">
                    {p.features.map((f) => <li key={f}>{f}</li>)}
                  </ul>
                  <a href="#t02-cta" className={`btn ${p.featured ? 'btn-primary' : 'btn-ghost'}`}>{p.cta}</a>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ================= FAQ ================= */}
        <section className="section tight" id="t02-faq" aria-label="자주 묻는 질문">
          <div className="container">
            <div className="section-head center">
              <span className="eyebrow reveal">FAQ</span>
              <h2 className="section-title reveal" style={{ '--d': '.08s' }}>자주 묻는 질문</h2>
              <p className="section-desc reveal" style={{ '--d': '.16s' }}>더 궁금한 점은 hello@luon.ai 로 언제든 물어보세요.</p>
            </div>

            <div className="faq-list reveal">
              {FAQS.map((f, i) => {
                const isOpen = openFaq === i;
                const panelEl = faqRefs.current[i];
                return (
                  <div className={`faq-item${isOpen ? ' open' : ''}`} key={f.q}>
                    <button type="button" className="faq-q" aria-expanded={isOpen} onClick={() => toggleFaq(i)}>
                      {f.q}
                      <PlusIcon />
                    </button>
                    <div
                      className="faq-a"
                      style={{ maxHeight: isOpen ? `${panelEl ? panelEl.scrollHeight : 600}px` : '0px' }}
                      ref={(el) => { faqRefs.current[i] = el; }}
                    >
                      <div className="faq-a-inner">{f.a}</div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ================= 최종 CTA / 뉴스레터 ================= */}
        <section className="section tight" id="t02-cta" aria-label="시작하기">
          <div className="container">
            <div className="final-cta reveal">
              <h2>오늘 퇴근이<br />2시간 빨라집니다</h2>
              <p>이메일만 입력하면 바로 시작할 수 있어요. 설치도, 카드 등록도 필요 없습니다.</p>
              <form className="newsletter-form" onSubmit={handleSubmit} noValidate>
                <label htmlFor="t02-email" className="sr-only">업무용 이메일</label>
                <input
                  type="email"
                  id="t02-email"
                  name="email"
                  placeholder="업무용 이메일 주소"
                  autoComplete="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
                <button type="submit" className="btn">
                  무료로 시작하기
                  <ArrowIcon />
                </button>
              </form>
              <p className="cta-note">매주 화요일, AI 업무 자동화 실전 사례 뉴스레터도 함께 보내드려요. (언제든 수신 거부 가능)</p>
              <p className="form-msg" role="status" aria-live="polite">{formMsg}</p>
            </div>
          </div>
        </section>
      </main>

      {/* ================= 푸터 ================= */}
      <footer className="site-footer">
        <div className="container">
          <div className="footer-grid">
            <div className="footer-brand">
              <a href="#t02-top" className="logo" aria-label="루온 홈으로">
                <LogoMark />
                루온<span className="logo-en">LUON</span>
              </a>
              <p>
                주식회사 루온 · 대표 한지우<br />
                서울특별시 강남구 테헤란로 427, 15층<br />
                사업자등록번호 123-45-67890<br />
                hello@luon.ai · 02-1234-5678
              </p>
            </div>
            <div className="footer-col">
              <h4>제품</h4>
              <ul>
                <li><a href="#t02-features">핵심 기능</a></li>
                <li><a href="#t02-pricing">요금제</a></li>
                <li><a href="#">연동 목록</a></li>
                <li><a href="#">변경 이력</a></li>
              </ul>
            </div>
            <div className="footer-col">
              <h4>리소스</h4>
              <ul>
                <li><a href="#t02-reviews">고객 사례</a></li>
                <li><a href="#">자동화 템플릿</a></li>
                <li><a href="#">블로그</a></li>
                <li><a href="#t02-faq">자주 묻는 질문</a></li>
              </ul>
            </div>
            <div className="footer-col">
              <h4>회사</h4>
              <ul>
                <li><a href="#">팀 소개</a></li>
                <li><a href="#">채용 (적극 채용 중)</a></li>
                <li><a href="#">보안 백서</a></li>
                <li><a href="#">파트너 제휴</a></li>
              </ul>
            </div>
          </div>
          <div className="footer-bottom">
            <span>© 2026 LUON Inc. All rights reserved.</span>
            <div className="footer-legal">
              <a href="#">이용약관</a>
              <a href="#">개인정보처리방침</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

/* ------------------------------------------------------------
   스타일 (모든 선택자는 .t02 하위로 스코프)
------------------------------------------------------------ */
const styles = `
/* ===== 0. 토큰 + 베이스 ===== */
.t02 {
  --violet: #8b5cf6;
  --violet-deep: #6d28d9;
  --pink: #ec4899;
  --orange: #f97316;
  --ink: #17131f;
  --ink-soft: #423c4d;
  --ink-mute: #5f5870;
  --bg: #fffdf8;
  --bg-warm: #fdf8f1;
  --surface: #ffffff;
  --line: #ece5f4;
  --line-strong: #ddd2ec;
  --grad-main: linear-gradient(120deg, #8b5cf6 0%, #ec4899 52%, #f97316 100%);
  --grad-soft: linear-gradient(120deg, rgba(139,92,246,.12), rgba(236,72,153,.12), rgba(249,115,22,.12));
  --radius-lg: 28px;
  --radius-md: 18px;
  --shadow-card: 0 2px 6px rgba(23,19,31,.04), 0 18px 44px -18px rgba(109,40,217,.16);
  --shadow-pop: 0 8px 20px rgba(23,19,31,.06), 0 30px 70px -24px rgba(236,72,153,.28);
  --ease-out: cubic-bezier(.22, 1, .36, 1);
  font-family: "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
  background: var(--bg);
  color: var(--ink-soft);
  line-height: 1.7;
  font-size: 17px;
  -webkit-font-smoothing: antialiased;
  text-rendering: optimizeLegibility;
  word-break: keep-all;
  overflow-x: clip;
  min-height: 100vh;
}
.t02, .t02 *, .t02 *::before, .t02 *::after { box-sizing: border-box; margin: 0; padding: 0; }
.t02 img, .t02 svg { max-width: 100%; display: block; }
.t02 a { color: inherit; text-decoration: none; }
.t02 ul, .t02 ol { list-style: none; }
.t02 button { font-family: inherit; cursor: pointer; border: 0; background: none; }
.t02 ::selection { background: rgba(139,92,246,.25); color: var(--ink); }
.t02 h1, .t02 h2, .t02 h3, .t02 h4 { color: var(--ink); line-height: 1.18; letter-spacing: -0.03em; font-weight: 800; }
.t02 .sr-only { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); }

.t02 .container { width: min(1180px, 100% - 48px); margin-inline: auto; }
@media (max-width: 640px) { .t02 .container { width: min(1180px, 100% - 40px); } }

.t02 .grad-text {
  background: var(--grad-main);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

.t02 .section { padding: clamp(88px, 12vw, 148px) 0; position: relative; }
.t02 .section.tight { padding-top: 0; }
.t02 .section-head { max-width: 720px; margin-bottom: clamp(44px, 6vw, 72px); }
.t02 .section-head.center { margin-inline: auto; text-align: center; }
.t02 .eyebrow {
  display: inline-flex; align-items: center; gap: 8px;
  font-size: 13.5px; font-weight: 800; letter-spacing: .14em;
  text-transform: uppercase; color: var(--violet-deep);
  background: rgba(139,92,246,.1);
  border: 1px solid rgba(139,92,246,.22);
  padding: 7px 16px; border-radius: 999px; margin-bottom: 20px;
}
.t02 .eyebrow::before { content: ""; width: 7px; height: 7px; border-radius: 50%; background: var(--grad-main); }
.t02 .section-title { font-size: clamp(30px, 4.6vw, 52px); margin-bottom: 18px; }
.t02 .section-desc { font-size: clamp(16px, 1.6vw, 19px); color: var(--ink-mute); }

/* ===== 버튼 ===== */
.t02 .btn {
  display: inline-flex; align-items: center; justify-content: center; gap: 10px;
  font-weight: 700; font-size: 16px; letter-spacing: -0.01em;
  padding: 16px 30px; border-radius: 999px;
  transition: transform .35s var(--ease-out), box-shadow .35s var(--ease-out), background-color .25s ease;
  will-change: transform;
}
.t02 .btn-primary {
  color: #fff;
  background: var(--grad-main);
  background-size: 160% 160%;
  box-shadow: 0 12px 30px -10px rgba(236,72,153,.55);
}
.t02 .btn-primary:hover { transform: translateY(-3px); box-shadow: 0 20px 42px -12px rgba(236,72,153,.6); }
.t02 .btn-primary:active { transform: translateY(-1px); }
.t02 .btn-ghost { color: var(--ink); background: var(--surface); border: 1.5px solid var(--line-strong); }
.t02 .btn-ghost:hover { transform: translateY(-3px); border-color: var(--violet); box-shadow: 0 14px 30px -14px rgba(139,92,246,.35); }
.t02 .btn .arrow { transition: transform .3s var(--ease-out); }
.t02 .btn:hover .arrow { transform: translateX(4px); }
.t02 .btn:focus-visible, .t02 a:focus-visible, .t02 button:focus-visible {
  outline: 3px solid rgba(139,92,246,.6); outline-offset: 3px; border-radius: 8px;
}

/* ===== 내비게이션 ===== */
.t02 .site-header {
  position: sticky; top: 0; z-index: 100;
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  background: rgba(255,253,248,.82);
  border-bottom: 1px solid transparent;
  transition: border-color .3s ease, background-color .3s ease, box-shadow .3s ease;
}
.t02 .site-header.scrolled {
  border-bottom-color: var(--line);
  box-shadow: 0 8px 30px -18px rgba(23,19,31,.18);
}
.t02 .nav { display: flex; align-items: center; justify-content: space-between; height: 74px; gap: 24px; }
.t02 .logo { display: inline-flex; align-items: center; gap: 10px; font-weight: 900; font-size: 21px; color: var(--ink); letter-spacing: -0.02em; }
.t02 .logo-en { font-weight: 600; color: var(--ink-mute); font-size: .72em; margin-left: 2px; }
.t02 .logo-mark { width: 34px; height: 34px; flex: none; }
.t02 .nav-links { display: flex; align-items: center; gap: 6px; }
.t02 .nav-links a {
  font-size: 15.5px; font-weight: 600; color: var(--ink-soft);
  padding: 9px 15px; border-radius: 999px;
  transition: color .2s ease, background-color .2s ease;
}
.t02 .nav-links a:hover { color: var(--ink); background: rgba(139,92,246,.09); }
.t02 .nav-cta-group { display: flex; align-items: center; gap: 12px; }
.t02 .nav-cta-group .btn { padding: 11px 22px; font-size: 15px; }
.t02 .nav-login { font-size: 15.5px; font-weight: 700; color: var(--ink-soft); padding: 10px 14px; }
.t02 .nav-login:hover { color: var(--violet-deep); }

.t02 .hamburger {
  display: none; width: 46px; height: 46px;
  flex-direction: column; align-items: center; justify-content: center; gap: 6px;
  border-radius: 12px; border: 1.5px solid var(--line-strong); background: var(--surface);
}
.t02 .hamburger span {
  display: block; width: 20px; height: 2px; border-radius: 2px;
  background: var(--ink); transition: transform .35s var(--ease-out), opacity .25s ease;
}
.t02 .hamburger.open span:nth-child(1) { transform: translateY(8px) rotate(45deg); }
.t02 .hamburger.open span:nth-child(2) { opacity: 0; }
.t02 .hamburger.open span:nth-child(3) { transform: translateY(-8px) rotate(-45deg); }

.t02 .mobile-menu {
  display: none;
  position: fixed; inset: 74px 0 auto 0; z-index: 99;
  background: rgba(255,253,248,.98);
  backdrop-filter: blur(20px);
  border-bottom: 1px solid var(--line);
  padding: 12px 24px 28px;
  transform: translateY(-12px); opacity: 0; pointer-events: none;
  transition: transform .4s var(--ease-out), opacity .3s ease;
}
.t02 .mobile-menu.open { transform: translateY(0); opacity: 1; pointer-events: auto; }
.t02 .mobile-menu a {
  display: block; padding: 15px 6px;
  font-size: 18px; font-weight: 700; color: var(--ink);
  border-bottom: 1px solid var(--line);
}
.t02 .mobile-menu .mobile-login { color: var(--ink-mute); border-bottom: 0; }
.t02 .mobile-menu .btn { width: 100%; margin-top: 14px; display: inline-flex; border-bottom: 0; color: #fff; }
@media (max-width: 900px) {
  .t02 .nav-links, .t02 .nav-cta-group { display: none; }
  .t02 .hamburger { display: flex; }
  .t02 .mobile-menu { display: block; }
}

/* ===== 히어로 + 블롭 ===== */
.t02 .hero { position: relative; padding: clamp(76px, 10vw, 130px) 0 clamp(70px, 9vw, 110px); overflow: clip; }
.t02 .hero::before {
  content: "";
  position: absolute; inset: -20% -10%;
  background:
    radial-gradient(42% 38% at 18% 22%, rgba(139,92,246,.20), transparent 70%),
    radial-gradient(38% 34% at 82% 16%, rgba(236,72,153,.16), transparent 70%),
    radial-gradient(46% 42% at 70% 82%, rgba(249,115,22,.14), transparent 72%),
    radial-gradient(30% 30% at 40% 60%, rgba(139,92,246,.10), transparent 70%);
  pointer-events: none;
  z-index: 0;
}
.t02 .blob {
  position: absolute; z-index: 0; pointer-events: none;
  filter: blur(2px);
  opacity: .55;
  animation: t02-blob-morph 16s ease-in-out infinite alternate, t02-blob-drift 22s ease-in-out infinite alternate;
}
.t02 .blob-1 {
  width: clamp(220px, 30vw, 420px); height: clamp(220px, 30vw, 420px);
  top: -80px; right: -60px;
  background: linear-gradient(135deg, rgba(139,92,246,.5), rgba(236,72,153,.42));
}
.t02 .blob-2 {
  width: clamp(160px, 22vw, 320px); height: clamp(160px, 22vw, 320px);
  bottom: -40px; left: -80px;
  background: linear-gradient(135deg, rgba(249,115,22,.42), rgba(236,72,153,.34));
  animation-delay: -6s, -8s;
  animation-duration: 18s, 26s;
}
.t02 .blob-3 {
  width: clamp(90px, 12vw, 170px); height: clamp(90px, 12vw, 170px);
  top: 34%; left: 6%;
  background: linear-gradient(135deg, rgba(236,72,153,.4), rgba(139,92,246,.36));
  animation-delay: -10s, -4s;
  animation-duration: 14s, 19s;
  opacity: .4;
}
@keyframes t02-blob-morph {
  0%   { border-radius: 58% 42% 63% 37% / 46% 59% 41% 54%; }
  33%  { border-radius: 42% 58% 38% 62% / 61% 40% 60% 39%; }
  66%  { border-radius: 63% 37% 55% 45% / 39% 55% 45% 61%; }
  100% { border-radius: 45% 55% 40% 60% / 55% 42% 58% 45%; }
}
@keyframes t02-blob-drift {
  0%   { transform: translate(0, 0) rotate(0deg) scale(1); }
  50%  { transform: translate(-28px, 26px) rotate(9deg) scale(1.06); }
  100% { transform: translate(22px, -18px) rotate(-7deg) scale(.97); }
}

.t02 .hero-inner { position: relative; z-index: 1; text-align: center; }
.t02 .hero-badge {
  display: inline-flex; align-items: center; gap: 10px;
  background: var(--surface);
  border: 1px solid var(--line-strong);
  border-radius: 999px; padding: 8px 18px 8px 10px;
  font-size: 14px; font-weight: 700; color: var(--ink-soft);
  box-shadow: 0 6px 18px -8px rgba(139,92,246,.28);
  margin-bottom: clamp(26px, 4vw, 38px);
}
.t02 .hero-badge .tag {
  background: var(--grad-main); color: #fff;
  font-size: 12px; font-weight: 800; letter-spacing: .04em;
  padding: 4px 10px; border-radius: 999px;
}
.t02 .hero-title {
  font-size: clamp(46px, 9.2vw, 118px);
  font-weight: 900;
  letter-spacing: -0.045em;
  line-height: 1.04;
  margin-bottom: clamp(22px, 3vw, 32px);
}
.t02 .hero-title .line { display: block; }
.t02 .hero-sub {
  font-size: clamp(17px, 2vw, 21px);
  color: var(--ink-mute);
  max-width: 640px; margin: 0 auto clamp(34px, 4.5vw, 46px);
}
.t02 .hero-sub strong { color: var(--ink); font-weight: 800; }
.t02 .hero-cta { display: flex; justify-content: center; gap: 14px; flex-wrap: wrap; margin-bottom: 18px; }
.t02 .hero-note { font-size: 14px; color: var(--ink-mute); }
.t02 .hero-note b { color: var(--violet-deep); font-weight: 800; }

/* 히어로 목업 */
.t02 .hero-mock {
  position: relative; z-index: 1;
  margin-top: clamp(52px, 7vw, 84px);
  background: var(--surface);
  border: 1px solid var(--line);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-pop);
  overflow: hidden;
  text-align: left;
}
.t02 .mock-bar {
  display: flex; align-items: center; gap: 8px;
  padding: 14px 20px;
  border-bottom: 1px solid var(--line);
  background: var(--bg-warm);
}
.t02 .mock-dot { width: 11px; height: 11px; border-radius: 50%; }
.t02 .mock-dot:nth-of-type(1) { background: #fca5a5; }
.t02 .mock-dot:nth-of-type(2) { background: #fcd34d; }
.t02 .mock-dot:nth-of-type(3) { background: #86efac; }
.t02 .mock-url {
  margin-left: 14px; flex: 1; max-width: 340px;
  background: var(--surface); border: 1px solid var(--line);
  border-radius: 8px; padding: 4px 14px;
  font-size: 12.5px; color: var(--ink-mute); font-weight: 600;
  white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
}
.t02 .mock-body { display: grid; grid-template-columns: 220px 1fr; min-height: 380px; }
.t02 .mock-side {
  border-right: 1px solid var(--line);
  padding: 22px 16px; background: var(--bg-warm);
  display: flex; flex-direction: column; gap: 8px;
}
.t02 .mock-side-item {
  display: flex; align-items: center; gap: 10px;
  font-size: 13.5px; font-weight: 700; color: var(--ink-mute);
  padding: 9px 12px; border-radius: 10px;
}
.t02 .mock-side-item.active { background: rgba(139,92,246,.12); color: var(--violet-deep); }
.t02 .mock-side-item .ic { width: 16px; height: 16px; border-radius: 5px; background: var(--line-strong); flex: none; }
.t02 .mock-side-item.active .ic { background: var(--grad-main); }
.t02 .mock-main { padding: clamp(20px, 3vw, 34px); display: flex; flex-direction: column; gap: 16px; }
.t02 .mock-chat { display: flex; gap: 12px; align-items: flex-start; animation: t02-mock-in .8s var(--ease-out) both; }
.t02 .mock-chat:nth-of-type(2) { animation-delay: .35s; }
.t02 .mock-chat:nth-of-type(3) { animation-delay: .7s; }
@keyframes t02-mock-in { from { opacity: 0; transform: translateY(14px); } to { opacity: 1; transform: none; } }
.t02 .mock-avatar {
  width: 34px; height: 34px; border-radius: 50%; flex: none;
  display: grid; place-items: center;
  font-size: 12px; font-weight: 900; color: #fff;
}
.t02 .mock-avatar.user { background: #cbbfe3; color: #4c3a75; }
.t02 .mock-avatar.ai { background: var(--grad-main); }
.t02 .mock-bubble {
  background: var(--bg-warm); border: 1px solid var(--line);
  border-radius: 4px 16px 16px 16px;
  padding: 13px 17px; font-size: 14.5px; color: var(--ink-soft);
  max-width: 560px; line-height: 1.6;
}
.t02 .mock-bubble.ai { background: linear-gradient(135deg, rgba(139,92,246,.08), rgba(236,72,153,.07)); border-color: rgba(139,92,246,.25); }
.t02 .mock-bubble .hl { color: var(--violet-deep); }
.t02 .mock-bubble .chip {
  display: inline-flex; align-items: center; gap: 6px;
  background: var(--surface); border: 1px solid var(--line-strong);
  border-radius: 999px; padding: 3px 11px;
  font-size: 12px; font-weight: 700; color: var(--violet-deep);
  margin: 6px 6px 0 0;
}
.t02 .mock-progress {
  margin-top: 10px; height: 8px; border-radius: 99px;
  background: var(--line); overflow: hidden; position: relative;
}
.t02 .mock-progress::after {
  content: ""; position: absolute; inset: 0; width: 78%;
  background: var(--grad-main); border-radius: 99px;
  animation: t02-fill-bar 2.4s var(--ease-out) .9s both;
}
@keyframes t02-fill-bar { from { width: 0; } to { width: 78%; } }
@media (max-width: 780px) {
  .t02 .mock-body { grid-template-columns: 1fr; }
  .t02 .mock-side { flex-direction: row; overflow-x: auto; border-right: 0; border-bottom: 1px solid var(--line); padding: 12px 16px; }
  .t02 .mock-side-item { flex: none; }
}

/* ===== 고객사 로고 ===== */
.t02 .logos { padding: clamp(40px, 6vw, 64px) 0; border-block: 1px solid var(--line); background: var(--surface); }
.t02 .logos-label { text-align: center; font-size: 14px; font-weight: 700; color: var(--ink-mute); letter-spacing: .08em; margin-bottom: 28px; }
.t02 .logos-track { display: flex; flex-wrap: wrap; justify-content: center; gap: clamp(28px, 5vw, 64px); align-items: center; }
.t02 .logo-item {
  font-size: clamp(17px, 2vw, 21px); font-weight: 900; letter-spacing: -0.02em;
  color: #a99fbd; display: inline-flex; align-items: center; gap: 8px;
  transition: color .3s ease, transform .3s ease;
}
.t02 .logo-item:hover { color: var(--violet-deep); transform: translateY(-2px); }
.t02 .logo-item svg { width: 22px; height: 22px; }

/* ===== 기능 (벤토 그리드) ===== */
.t02 .bento { display: grid; gap: 22px; grid-template-columns: repeat(12, 1fr); }
.t02 .bento-card {
  background: var(--surface);
  border: 1px solid var(--line);
  border-radius: var(--radius-lg);
  padding: clamp(26px, 3.4vw, 40px);
  box-shadow: var(--shadow-card);
  position: relative; overflow: hidden;
  transition: transform .45s var(--ease-out), box-shadow .45s var(--ease-out), border-color .3s ease;
}
.t02 .bento-card:hover { transform: translateY(-6px); box-shadow: var(--shadow-pop); border-color: rgba(139,92,246,.35); }
.t02 .bento-card::after {
  content: ""; position: absolute; inset: 0 0 auto 0; height: 4px;
  background: var(--grad-main); opacity: 0;
  transition: opacity .35s ease;
}
.t02 .bento-card:hover::after { opacity: 1; }
.t02 .b-span-7 { grid-column: span 7; }
.t02 .b-span-5 { grid-column: span 5; }
.t02 .b-span-4 { grid-column: span 4; }
@media (max-width: 900px) {
  .t02 .b-span-7, .t02 .b-span-5, .t02 .b-span-4 { grid-column: span 12; }
}
.t02 .feature-icon {
  width: 56px; height: 56px; border-radius: 16px;
  display: grid; place-items: center; margin-bottom: 22px;
  background: var(--grad-soft);
  border: 1px solid rgba(139,92,246,.2);
}
.t02 .feature-icon svg { width: 27px; height: 27px; }
.t02 .bento-card h3 { font-size: clamp(20px, 2.2vw, 25px); margin-bottom: 12px; }
.t02 .bento-card p { font-size: 16px; color: var(--ink-mute); }
.t02 .bento-card .mini-list { margin-top: 18px; display: grid; gap: 9px; }
.t02 .bento-card .mini-list li {
  display: flex; align-items: flex-start; gap: 10px;
  font-size: 15px; font-weight: 600; color: var(--ink-soft);
}
.t02 .bento-card .mini-list li::before {
  content: "\\2713"; flex: none;
  width: 20px; height: 20px; border-radius: 50%;
  background: var(--grad-main); color: #fff;
  font-size: 11px; font-weight: 900;
  display: grid; place-items: center; margin-top: 3px;
}
.t02 .flow-mini { margin-top: 24px; display: flex; align-items: center; gap: 0; flex-wrap: wrap; }
.t02 .flow-node {
  background: var(--bg-warm); border: 1.5px solid var(--line-strong);
  border-radius: 12px; padding: 9px 15px;
  font-size: 13px; font-weight: 800; color: var(--ink);
  white-space: nowrap;
}
.t02 .flow-node.hot { background: var(--grad-main); color: #fff; border-color: transparent; }
.t02 .flow-link { width: 26px; height: 2px; background: var(--line-strong); position: relative; flex: none; }
.t02 .flow-link::after {
  content: ""; position: absolute; right: -1px; top: -3px;
  border: 4px solid transparent; border-left-color: var(--line-strong);
}
.t02 .spark { margin-top: 22px; display: flex; align-items: flex-end; gap: 7px; height: 74px; }
.t02 .spark i {
  flex: 1; border-radius: 6px 6px 3px 3px;
  background: linear-gradient(180deg, rgba(139,92,246,.75), rgba(236,72,153,.55));
  min-width: 10px;
  transform-origin: bottom;
  animation: t02-spark-grow 1s var(--ease-out) both;
}
.t02 .spark i:nth-of-type(1) { height: 32%; animation-delay: .05s; }
.t02 .spark i:nth-of-type(2) { height: 46%; animation-delay: .12s; }
.t02 .spark i:nth-of-type(3) { height: 38%; animation-delay: .19s; }
.t02 .spark i:nth-of-type(4) { height: 58%; animation-delay: .26s; }
.t02 .spark i:nth-of-type(5) { height: 70%; animation-delay: .33s; }
.t02 .spark i:nth-of-type(6) { height: 62%; animation-delay: .40s; }
.t02 .spark i:nth-of-type(7) { height: 84%; animation-delay: .47s; }
.t02 .spark i:nth-of-type(8) { height: 100%; animation-delay: .54s; background: linear-gradient(180deg, #ec4899, #f97316); }
@keyframes t02-spark-grow { from { transform: scaleY(0); } to { transform: scaleY(1); } }

/* ===== 수치 밴드 ===== */
.t02 .stats-band {
  background: linear-gradient(120deg, #1b1428, #2b1a3f 55%, #3d1a33);
  border-radius: clamp(24px, 4vw, 40px);
  padding: clamp(44px, 6vw, 76px) clamp(24px, 5vw, 72px);
  position: relative; overflow: hidden;
}
.t02 .stats-band::before {
  content: "";
  position: absolute; inset: 0;
  background:
    radial-gradient(50% 60% at 12% 0%, rgba(139,92,246,.35), transparent 70%),
    radial-gradient(45% 55% at 92% 100%, rgba(249,115,22,.3), transparent 70%);
  pointer-events: none;
}
.t02 .stats-grid { position: relative; display: grid; grid-template-columns: repeat(4, 1fr); gap: 32px; }
@media (max-width: 900px) { .t02 .stats-grid { grid-template-columns: repeat(2, 1fr); } }
@media (max-width: 480px) { .t02 .stats-grid { grid-template-columns: 1fr 1fr; gap: 26px 16px; } }
.t02 .stat-num { font-size: clamp(34px, 4.6vw, 58px); font-weight: 900; letter-spacing: -0.04em; color: #fff; line-height: 1.1; }
.t02 .stat-num .unit { font-size: .55em; margin-left: 2px; background: var(--grad-main); -webkit-background-clip: text; background-clip: text; color: transparent; }
.t02 .stat-label { margin-top: 8px; font-size: 15px; font-weight: 600; color: #cfc4e6; }

/* ===== 후기 ===== */
.t02 .reviews-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 22px; }
@media (max-width: 960px) { .t02 .reviews-grid { grid-template-columns: 1fr; max-width: 620px; margin-inline: auto; } }
.t02 .review-card {
  background: var(--surface);
  border: 1px solid var(--line);
  border-radius: var(--radius-lg);
  padding: clamp(26px, 3vw, 34px);
  box-shadow: var(--shadow-card);
  display: flex; flex-direction: column; gap: 18px;
  transition: transform .45s var(--ease-out), box-shadow .45s var(--ease-out);
}
.t02 .review-card:hover { transform: translateY(-6px) rotate(-.4deg); box-shadow: var(--shadow-pop); }
.t02 .stars { display: flex; gap: 3px; }
.t02 .stars svg { width: 18px; height: 18px; fill: var(--orange); }
.t02 .review-quote { font-size: 16.5px; color: var(--ink-soft); line-height: 1.75; flex: 1; }
.t02 .review-quote b { color: var(--ink); }
.t02 .reviewer { display: flex; align-items: center; gap: 13px; padding-top: 16px; border-top: 1px solid var(--line); }
.t02 .reviewer-avatar {
  width: 46px; height: 46px; border-radius: 50%; flex: none;
  display: grid; place-items: center;
  color: #fff; font-weight: 900; font-size: 16px;
}
.t02 .reviewer-avatar.a1 { background: linear-gradient(135deg, #8b5cf6, #ec4899); }
.t02 .reviewer-avatar.a2 { background: linear-gradient(135deg, #ec4899, #f97316); }
.t02 .reviewer-avatar.a3 { background: linear-gradient(135deg, #f97316, #8b5cf6); }
.t02 .reviewer-name { font-weight: 800; color: var(--ink); font-size: 15.5px; line-height: 1.35; }
.t02 .reviewer-role { font-size: 13.5px; color: var(--ink-mute); }

/* ===== 가격표 ===== */
.t02 .pricing-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 22px; align-items: stretch; }
@media (max-width: 960px) { .t02 .pricing-grid { grid-template-columns: 1fr; max-width: 480px; margin-inline: auto; } }
.t02 .price-card {
  background: var(--surface);
  border: 1.5px solid var(--line);
  border-radius: var(--radius-lg);
  padding: clamp(28px, 3.4vw, 40px);
  display: flex; flex-direction: column;
  transition: transform .45s var(--ease-out), box-shadow .45s var(--ease-out), border-color .3s ease;
  position: relative;
}
.t02 .price-card:hover { transform: translateY(-6px); box-shadow: var(--shadow-pop); border-color: rgba(139,92,246,.4); }
.t02 .price-card.featured {
  border: 2px solid transparent;
  background:
    linear-gradient(var(--surface), var(--surface)) padding-box,
    var(--grad-main) border-box;
  box-shadow: var(--shadow-pop);
}
@media (min-width: 961px) {
  .t02 .price-card.featured { transform: scale(1.04); }
  .t02 .price-card.featured:hover { transform: scale(1.04) translateY(-6px); }
}
.t02 .plan-badge {
  position: absolute; top: -15px; left: 50%; transform: translateX(-50%);
  background: var(--grad-main); color: #fff;
  font-size: 12.5px; font-weight: 800; letter-spacing: .06em;
  padding: 6px 18px; border-radius: 999px; white-space: nowrap;
  box-shadow: 0 8px 20px -8px rgba(236,72,153,.6);
}
.t02 .plan-name { font-size: 19px; font-weight: 900; color: var(--ink); }
.t02 .plan-desc { font-size: 14.5px; color: var(--ink-mute); margin-top: 6px; }
.t02 .plan-price { margin: 24px 0 6px; display: flex; align-items: baseline; gap: 6px; }
.t02 .plan-price .amount { font-size: clamp(38px, 4vw, 48px); font-weight: 900; letter-spacing: -0.04em; color: var(--ink); }
.t02 .plan-price .period { font-size: 15px; color: var(--ink-mute); font-weight: 600; }
.t02 .plan-sub { font-size: 13.5px; color: var(--ink-mute); margin-bottom: 26px; }
.t02 .plan-list { display: grid; gap: 12px; margin-bottom: 30px; flex: 1; }
.t02 .plan-list li { display: flex; gap: 10px; align-items: flex-start; font-size: 15px; font-weight: 600; color: var(--ink-soft); }
.t02 .plan-list li::before {
  content: "\\2713"; flex: none; margin-top: 2px;
  width: 19px; height: 19px; border-radius: 50%;
  background: rgba(139,92,246,.14); color: var(--violet-deep);
  font-size: 11px; font-weight: 900; display: grid; place-items: center;
}
.t02 .price-card .btn { width: 100%; }

/* ===== FAQ ===== */
.t02 .faq-list { max-width: 780px; margin-inline: auto; display: grid; gap: 14px; }
.t02 .faq-item {
  background: var(--surface);
  border: 1.5px solid var(--line);
  border-radius: var(--radius-md);
  overflow: hidden;
  transition: border-color .3s ease, box-shadow .3s ease;
}
.t02 .faq-item.open { border-color: rgba(139,92,246,.45); box-shadow: var(--shadow-card); }
.t02 .faq-q {
  width: 100%; display: flex; align-items: center; justify-content: space-between; gap: 16px;
  padding: 21px 24px; text-align: left;
  font-size: clamp(16px, 1.7vw, 17.5px); font-weight: 800; color: var(--ink);
  transition: background-color .25s ease;
}
.t02 .faq-q:hover { background: rgba(139,92,246,.05); }
.t02 .faq-icon {
  flex: none; width: 30px; height: 30px; border-radius: 50%;
  border: 1.5px solid var(--line-strong);
  display: grid; place-items: center;
  transition: transform .4s var(--ease-out), background .3s ease, border-color .3s ease;
}
.t02 .faq-icon svg { width: 13px; height: 13px; stroke: var(--ink); transition: stroke .3s ease; }
.t02 .faq-item.open .faq-icon { transform: rotate(45deg); background: var(--grad-main); border-color: transparent; }
.t02 .faq-item.open .faq-icon svg { stroke: #fff; }
.t02 .faq-a { overflow: hidden; transition: max-height .5s var(--ease-out); }
.t02 .faq-a-inner { padding: 0 24px 24px; font-size: 15.5px; color: var(--ink-mute); line-height: 1.8; }
.t02 .faq-a-inner b { color: var(--ink); }

/* ===== 최종 CTA / 뉴스레터 ===== */
.t02 .final-cta {
  position: relative; overflow: clip;
  border-radius: clamp(24px, 4vw, 44px);
  background: var(--grad-main);
  padding: clamp(56px, 8vw, 104px) clamp(24px, 6vw, 80px);
  text-align: center;
  isolation: isolate;
}
.t02 .final-cta::before {
  content: "";
  position: absolute; inset: -30%;
  background:
    radial-gradient(35% 40% at 20% 20%, rgba(255,255,255,.28), transparent 70%),
    radial-gradient(30% 34% at 85% 80%, rgba(255,255,255,.2), transparent 70%);
  z-index: -1;
  animation: t02-cta-glow 10s ease-in-out infinite alternate;
}
@keyframes t02-cta-glow {
  from { transform: translate(0,0) scale(1); }
  to { transform: translate(4%, -3%) scale(1.08); }
}
.t02 .final-cta h2 { color: #fff; font-size: clamp(30px, 5.4vw, 58px); letter-spacing: -0.04em; margin-bottom: 16px; }
.t02 .final-cta p { color: rgba(255,255,255,.9); font-size: clamp(16px, 1.8vw, 19px); max-width: 560px; margin: 0 auto 36px; }
.t02 .newsletter-form { display: flex; gap: 10px; justify-content: center; flex-wrap: wrap; max-width: 560px; margin: 0 auto 16px; }
.t02 .newsletter-form input {
  flex: 1 1 280px;
  font-family: inherit; font-size: 16px; font-weight: 600;
  padding: 16px 24px; border-radius: 999px;
  border: 2px solid rgba(255,255,255,.4);
  background: rgba(255,255,255,.95);
  color: var(--ink);
  transition: border-color .25s ease, box-shadow .25s ease;
}
.t02 .newsletter-form input::placeholder { color: #8a819c; font-weight: 500; }
.t02 .newsletter-form input:focus { outline: none; border-color: #fff; box-shadow: 0 0 0 4px rgba(255,255,255,.25); }
.t02 .newsletter-form .btn { background: var(--ink); color: #fff; box-shadow: 0 12px 28px -10px rgba(0,0,0,.4); }
.t02 .newsletter-form .btn:hover { transform: translateY(-3px); background: #2a2138; }
.t02 .cta-note { color: rgba(255,255,255,.82); font-size: 13.5px; }
.t02 .form-msg { margin-top: 14px; font-weight: 800; font-size: 15px; color: #fff; min-height: 24px; }

/* ===== 푸터 ===== */
.t02 .site-footer {
  margin-top: clamp(80px, 10vw, 130px);
  border-top: 1px solid var(--line);
  background: var(--surface);
  padding: clamp(48px, 6vw, 72px) 0 36px;
}
.t02 .footer-grid { display: grid; grid-template-columns: 1.6fr 1fr 1fr 1fr; gap: 40px; margin-bottom: 48px; }
@media (max-width: 900px) { .t02 .footer-grid { grid-template-columns: 1fr 1fr; } }
@media (max-width: 540px) { .t02 .footer-grid { grid-template-columns: 1fr; gap: 32px; } }
.t02 .footer-brand p { font-size: 14.5px; color: var(--ink-mute); margin-top: 16px; max-width: 300px; }
.t02 .footer-col h4 { font-size: 14px; letter-spacing: .1em; color: var(--ink-mute); font-weight: 800; margin-bottom: 18px; text-transform: uppercase; }
.t02 .footer-col ul { display: grid; gap: 11px; }
.t02 .footer-col a { font-size: 15px; color: var(--ink-soft); font-weight: 600; transition: color .2s ease; }
.t02 .footer-col a:hover { color: var(--violet-deep); }
.t02 .footer-bottom {
  border-top: 1px solid var(--line);
  padding-top: 26px;
  display: flex; justify-content: space-between; align-items: center; gap: 16px; flex-wrap: wrap;
  font-size: 13.5px; color: var(--ink-mute);
}
.t02 .footer-legal { display: flex; gap: 20px; }
.t02 .footer-legal a:hover { color: var(--violet-deep); }

/* ===== 스크롤 등장 ===== */
.t02 .reveal {
  opacity: 0;
  transform: translateY(34px);
  transition: opacity .8s var(--ease-out), transform .8s var(--ease-out);
  transition-delay: var(--d, 0s);
}
.t02 .reveal.in { opacity: 1; transform: none; }

/* ===== 모션 최소화 ===== */
@media (prefers-reduced-motion: reduce) {
  .t02 *, .t02 *::before, .t02 *::after {
    animation-duration: .01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: .01ms !important;
  }
  .t02 .reveal { opacity: 1; transform: none; }
}
`;
