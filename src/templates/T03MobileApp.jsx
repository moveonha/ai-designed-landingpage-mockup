// ============================================================
// 템플릿 03: 습관 관리 앱 "차곡" — 라이프스타일 모바일 앱 랜딩
// 메인 컬러: 파스텔 민트 #BFE9DB · 라벤더 #DCD4F5 · 피치 #FFDCC7 · 크림 #FFF9F1
// ============================================================
import { useEffect, useRef, useState } from 'react';

export const meta = {
  id: '03',
  name: '습관 관리 앱 랜딩',
  brand: '차곡',
  category: '라이프스타일·앱',
  color: 'linear-gradient(135deg, #BFE9DB 0%, #DCD4F5 55%, #FFDCC7 100%)',
  concept: '파스텔 벤토 그리드와 CSS 폰 목업으로 그린, 따뜻하고 동기부여되는 습관 트래커 랜딩',
};

/* ---------- 재사용 아이콘 ---------- */
const CheckSvg = ({ size = 12, stroke = '#fff', width = 3.4 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M4.5 12.5l5 5 10-11" stroke={stroke} strokeWidth={width} strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const LogoMark = () => (
  <span className="logo-mark" aria-hidden="true">
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
      <rect x="4" y="14" width="16" height="5" rx="2.5" fill="#2E5D4F" />
      <rect x="6" y="8.5" width="12" height="5" rx="2.5" fill="#4A3D78" opacity=".85" />
      <rect x="8" y="3" width="8" height="5" rx="2.5" fill="#8A4B2A" opacity=".8" />
    </svg>
  </span>
);

const PlanItem = ({ dim, children }) => (
  <li className={dim ? 'dim' : undefined}>
    <span className="tick">
      {dim ? (
        <svg width="11" height="11" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M6 12h12" stroke="#877F93" strokeWidth="3" strokeLinecap="round" />
        </svg>
      ) : (
        <CheckSvg size={11} stroke="#2E5D4F" width={3.2} />
      )}
    </span>
    {children}
  </li>
);

const ArrowRight = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const PlusIcon = () => (
  <span className="faq-icon" aria-hidden="true">
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
      <path d="M12 5v14M5 12h14" stroke="#4A3D78" strokeWidth="2.6" strokeLinecap="round" />
    </svg>
  </span>
);

/* ---------- 데이터 ---------- */
const NAV_LINKS = [
  { href: '#t03-features', label: '기능' },
  { href: '#t03-how', label: '사용 방법' },
  { href: '#t03-reviews', label: '후기' },
  { href: '#t03-pricing', label: '가격' },
  { href: '#t03-faq', label: 'FAQ' },
];

const FAQS = [
  {
    q: '정말 무료로 계속 쓸 수 있나요?',
    a: (
      <>
        네, 그럼요. <b>습관 5개 등록, 스트릭, 잔디, 위젯, 리마인더</b>까지 습관을 만드는 데 필요한
        핵심 기능은 전부 평생 무료예요. 차곡 플러스는 심층 리포트나 친구 챌린지처럼
        &lsquo;더 깊이 파고들고 싶은 분&rsquo;을 위한 선택 사항이에요.
      </>
    ),
  },
  {
    q: '하루를 놓치면 스트릭이 다 사라지나요?',
    a: (
      <>
        아니요. 차곡에는 <b>&lsquo;쉬어가기&rsquo;</b>가 있어요. 한 달에 두 번(플러스는 무제한),
        놓친 날에 쉬어가기를 쓰면 스트릭이 그대로 이어져요. 습관 연구에서도 &lsquo;하루 거른 것&rsquo;보다
        &lsquo;거른 뒤 포기하는 것&rsquo;이 진짜 문제라고 하거든요. 차곡은 완벽함이 아니라 꾸준함을 응원해요.
      </>
    ),
  },
  {
    q: '기기를 바꾸면 기록은 어떻게 되나요?',
    a: (
      <>
        계정에 로그인만 하면 <b>모든 기록이 자동으로 동기화</b>돼요. iOS에서 Android로,
        폰에서 태블릿으로 옮겨도 잔디 한 칸, 스트릭 하루까지 그대로 따라와요.
        소중한 기록은 암호화되어 안전하게 보관됩니다.
      </>
    ),
  },
  {
    q: '친구와 함께 챌린지는 어떻게 작동하나요?',
    a: (
      <>
        같은 습관을 최대 10명까지 함께 도전할 수 있어요. 서로의 <b>체크 여부만 보이고,
        일기나 상세 기록은 보이지 않아서</b> 부담 없이 참여할 수 있어요. 초대 링크 하나면
        친구가 앱을 설치하고 바로 합류할 수 있고, 전원이 목표를 달성한 주에는 모두에게 특별 배지가 지급돼요.
      </>
    ),
  },
  {
    q: '구독 해지는 어렵지 않나요?',
    a: (
      <>
        앱 설정에서 <b>탭 두 번</b>이면 끝나요. 해지 버튼을 숨기거나 긴 설문을 강요하지 않아요.
        해지해도 남은 구독 기간까지는 플러스 기능을 그대로 쓸 수 있고, 기록은 전부 보존되니
        언제든 다시 돌아오세요.
      </>
    ),
  },
  {
    q: '데이터가 외부에 공유되지는 않나요?',
    a: (
      <>
        절대 그렇지 않아요. 습관 기록과 일기는 <b>광고나 제3자 분석 목적으로 사용하지 않으며</b>,
        언제든 CSV로 내려받거나 완전히 삭제할 수 있어요. 당신의 기록은 오직 당신의 것이어야 하니까요.
      </>
    ),
  },
];

const REVIEWS = [
  {
    body: (
      <>
        습관 앱만 다섯 번째인데 차곡은 <b>석 달째 안 지우고</b> 있어요. 체크가 3초밖에 안 걸리니까
        귀찮을 새가 없고, 잔디 채우는 재미에 오히려 제가 앱을 찾게 되더라고요.
        지금 독서 스트릭 94일째입니다.
      </>
    ),
    initial: '수', av: 'av-1', name: '김수민', desc: '29세 · 마케터 · 독서 스트릭 94일',
  },
  {
    body: (
      <>
        새벽 운동을 3년 동안 실패했는데, 차곡의 <b>&lsquo;쉬어가기&rsquo; 기능</b>이 저를 살렸어요.
        하루 빠졌다고 전부 리셋되는 게 아니니까 죄책감 없이 다음 날 다시 시작하게 돼요.
        완벽주의자에게 정말 추천합니다.
      </>
    ),
    initial: '준', av: 'av-2', name: '박준영', desc: '34세 · 개발자 · 새벽 운동 8주차',
  },
  {
    body: (
      <>
        친구 셋이랑 <b>&lsquo;함께 챌린지&rsquo;</b>로 영양제 챙겨 먹기를 하는데, 서로 체크 도장을
        볼 수 있으니 은근한 긴장감이 생겨요. 디자인도 파스텔톤이라 볼 때마다 기분이 좋아요.
        엄마한테도 깔아드렸어요.
      </>
    ),
    initial: '하', av: 'av-3', name: '이하린', desc: '26세 · 대학원생 · 친구 3명과 챌린지 중',
  },
];

const GRASS = [
  'g2','g3','g1','g4','g3','g2','','g3','g4','g2','g3','g4','g1','g3',
  'g3','g4','g2','g3','g1','g4','g3','g2','g3','','g4','g3','g2','g4',
  'g1','g2','g4','g3','g3','g2','g4','g3','g1','g3','g2','g4','g3','g4',
];

const BARS = [
  { h: '55%' }, { h: '70%' }, { h: '45%' }, { h: '90%', hot: true },
  { h: '65%' }, { h: '100%', hot: true }, { h: '35%' },
];

/* ============================================================
   컴포넌트
============================================================ */
export default function T03MobileApp() {
  const rootRef = useRef(null);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState(-1);
  const [email, setEmail] = useState('');
  const [newsMsg, setNewsMsg] = useState({ text: '', error: false });

  /* 내비게이션 스크롤 상태 */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  /* ESC · 데스크톱 리사이즈 시 모바일 메뉴 닫기 */
  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') setMenuOpen(false); };
    const onResize = () => { if (window.innerWidth > 880) setMenuOpen(false); };
    document.addEventListener('keydown', onKey);
    window.addEventListener('resize', onResize);
    return () => {
      document.removeEventListener('keydown', onKey);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  /* IntersectionObserver 스크롤 등장 + 숫자 카운트업 */
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const rafIds = new Set();

    const reveals = root.querySelectorAll('.reveal');
    let revealObserver;
    if (reduced || !('IntersectionObserver' in window)) {
      reveals.forEach((el) => el.classList.add('is-visible'));
    } else {
      revealObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            revealObserver.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
      reveals.forEach((el) => revealObserver.observe(el));
    }

    const format = (v, decimals, suffix) =>
      v.toLocaleString('ko-KR', { minimumFractionDigits: decimals, maximumFractionDigits: decimals }) + suffix;

    const animateCount = (el) => {
      const target = parseFloat(el.dataset.count);
      const decimals = parseInt(el.dataset.decimal || '0', 10);
      const suffix = el.dataset.suffix || '';
      if (reduced) { el.textContent = format(target, decimals, suffix); return; }
      const duration = 1600;
      let start = null;
      const step = (ts) => {
        if (!start) start = ts;
        const progress = Math.min((ts - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3); // easeOutCubic
        el.textContent = format(target * eased, decimals, suffix);
        if (progress < 1) rafIds.add(requestAnimationFrame(step));
      };
      rafIds.add(requestAnimationFrame(step));
    };

    const counters = root.querySelectorAll('[data-count]');
    let countObserver;
    if ('IntersectionObserver' in window) {
      countObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCount(entry.target);
            countObserver.unobserve(entry.target);
          }
        });
      }, { threshold: 0.5 });
      counters.forEach((el) => countObserver.observe(el));
    } else {
      counters.forEach(animateCount);
    }

    return () => {
      if (revealObserver) revealObserver.disconnect();
      if (countObserver) countObserver.disconnect();
      rafIds.forEach((id) => cancelAnimationFrame(id));
    };
  }, []);

  /* 부드러운 앵커 스크롤 (고정 헤더 보정) */
  const goTo = (e, href) => {
    e.preventDefault();
    setMenuOpen(false);
    const target = document.querySelector(href);
    if (!target) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const top = target.getBoundingClientRect().top + window.scrollY - 88;
    window.scrollTo({ top, behavior: reduced ? 'auto' : 'smooth' });
  };

  const noop = (e) => e.preventDefault();

  const submitNewsletter = (e) => {
    e.preventDefault();
    const value = email.trim();
    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value);
    if (!valid) {
      setNewsMsg({ text: '이메일 주소를 다시 확인해 주세요.', error: true });
      return;
    }
    setNewsMsg({ text: '구독 완료! 다음 주 월요일에 첫 편지를 보내드릴게요.', error: false });
    setEmail('');
  };

  return (
    <div className="t03" ref={rootRef} id="t03-top">
      <style>{STYLES}</style>

      {/* ================= 내비게이션 ================= */}
      <header className={`nav${scrolled ? ' is-scrolled' : ''}`}>
        <div className="container nav-inner">
          <a href="#t03-top" className="logo" aria-label="차곡 홈으로" onClick={(e) => goTo(e, '#t03-top')}>
            <LogoMark />
            차곡
          </a>
          <nav className="nav-links" aria-label="주요 메뉴">
            {NAV_LINKS.map((l) => (
              <a key={l.href} href={l.href} onClick={(e) => goTo(e, l.href)}>{l.label}</a>
            ))}
            <a href="#t03-download" className="nav-cta" onClick={(e) => goTo(e, '#t03-download')}>
              무료로 시작하기
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
          </nav>
          <button
            type="button"
            className={`hamburger${menuOpen ? ' is-open' : ''}`}
            aria-label={menuOpen ? '메뉴 닫기' : '메뉴 열기'}
            aria-expanded={menuOpen}
            aria-controls="t03-mobile-menu"
            onClick={() => setMenuOpen((v) => !v)}
          >
            <span /><span /><span />
          </button>
        </div>
        <div className={`mobile-menu${menuOpen ? ' is-open' : ''}`} id="t03-mobile-menu">
          {NAV_LINKS.map((l) => (
            <a key={l.href} href={l.href} onClick={(e) => goTo(e, l.href)}>{l.label}</a>
          ))}
          <a href="#t03-download" className="mobile-cta" onClick={(e) => goTo(e, '#t03-download')}>무료로 시작하기</a>
        </div>
      </header>

      <main>
        {/* ================= 히어로 ================= */}
        <section className="hero" aria-labelledby="t03-hero-title">
          <div className="hero-bg-blob blob-1" aria-hidden="true" />
          <div className="hero-bg-blob blob-2" aria-hidden="true" />
          <div className="hero-bg-blob blob-3" aria-hidden="true" />

          <div className="container hero-inner">
            <div className="hero-copy">
              <div className="hero-badge reveal">
                <span className="badge-chip">NEW</span>
                2026 상반기 앱스토어 라이프스타일 1위
              </div>
              <h1 id="t03-hero-title" className="reveal reveal-delay-1">
                작은 습관이<br />
                <span className="accent">차곡차곡</span> 쌓여,<br />
                <span className="accent accent-2">어제보다 나은 오늘</span>
              </h1>
              <p className="hero-sub reveal reveal-delay-2">
                거창한 계획은 이제 그만. 하루 5분, 체크 한 번이면 충분해요.
                차곡이 당신의 속도에 맞춰 습관을 함께 쌓아드릴게요.
                물 한 잔부터 30분 독서까지, 오늘의 작은 성공을 기록해 보세요.
              </p>
              <div className="hero-actions reveal reveal-delay-3">
                <a href="#t03-download" className="btn btn-primary" onClick={(e) => goTo(e, '#t03-download')}>
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path d="M12 3v13m0 0l-5-5m5 5l5-5M4 21h16" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  앱 무료 다운로드
                </a>
                <a href="#t03-how" className="btn btn-ghost" onClick={(e) => goTo(e, '#t03-how')}>사용 방법 보기</a>
              </div>
              <div className="hero-proof reveal reveal-delay-3">
                <div className="avatar-stack" aria-hidden="true">
                  <span className="avatar av-1">서</span>
                  <span className="avatar av-2">민</span>
                  <span className="avatar av-3">지</span>
                  <span className="avatar av-4">하</span>
                </div>
                <p>
                  <span className="star-row" aria-hidden="true">★★★★★</span><br />
                  <strong>128만 명</strong>이 오늘도 차곡차곡 쌓는 중
                </p>
              </div>
            </div>

            {/* 폰 목업 */}
            <div className="hero-visual reveal reveal-delay-2">
              <div className="phone-wrap">
                <div className="phone" role="img" aria-label="차곡 앱 화면 목업 — 오늘의 습관 체크리스트와 21일 스트릭, 주간 통계">
                  <div className="phone-screen">
                    <div className="dynamic-island" aria-hidden="true" />
                    <div className="statusbar" aria-hidden="true">
                      <span>9:41</span>
                      <span className="icons">
                        <svg width="16" height="11" viewBox="0 0 16 11" fill="none"><rect x="0" y="6.5" width="3" height="4.5" rx="1" fill="#2C2734" /><rect x="4.3" y="4.5" width="3" height="6.5" rx="1" fill="#2C2734" /><rect x="8.6" y="2.5" width="3" height="8.5" rx="1" fill="#2C2734" /><rect x="12.9" y="0.5" width="3" height="10.5" rx="1" fill="#2C2734" opacity=".35" /></svg>
                        <svg width="15" height="11" viewBox="0 0 15 11" fill="none"><path d="M7.5 9.8l2.7-3.3a4.2 4.2 0 00-5.4 0l2.7 3.3z" fill="#2C2734" /><path d="M2.5 4.2a7.4 7.4 0 0110 0" stroke="#2C2734" strokeWidth="1.6" strokeLinecap="round" /></svg>
                        <svg width="22" height="11" viewBox="0 0 22 11" fill="none"><rect x=".5" y=".5" width="18" height="10" rx="3" stroke="#2C2734" opacity=".4" /><rect x="2" y="2" width="13" height="7" rx="1.8" fill="#35705E" /><path d="M20.5 3.5v4a2 2 0 000-4z" fill="#2C2734" opacity=".4" /></svg>
                      </span>
                    </div>

                    <div className="app-body">
                      <div className="app-greet">
                        <p className="date">7월 8일 수요일</p>
                        <h3>지수님, 오늘도 <span>차곡차곡</span></h3>
                      </div>

                      <div className="streak-card">
                        <span className="streak-flame" aria-hidden="true">
                          <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                            <path d="M12 2.5c.6 3.4-1.2 5-2.8 6.7C7.4 11 6 12.8 6 15.3A6 6 0 0018 15c0-1.7-.7-2.9-1.5-4-.3 1-1 1.8-1.9 2.2.6-3.4-.5-7.6-2.6-10.7z" fill="#E4763B" />
                            <path d="M12.4 12.3c.9 1.5 1.2 2.7 1 4a3.2 3.2 0 01-6.3-.8c0-1.3.8-2.2 1.7-3 .7-.7 1.3-1.4 1.6-2.4.8.6 1.5 1.3 2 2.2z" fill="#F5B33F" />
                          </svg>
                        </span>
                        <span className="txt">
                          <b>21일 연속 달성</b>
                          <small>이번 주 완료율 92%</small>
                        </span>
                        <span className="streak-days" aria-hidden="true">
                          <i className="on" /><i className="on" /><i className="on" /><i className="on" /><i className="on" /><i className="on" /><i />
                        </span>
                      </div>

                      <div className="habit-list-title">
                        <b>오늘의 습관</b>
                        <small>3 / 4 완료</small>
                      </div>

                      <div className="habit-item done">
                        <span className="habit-check" aria-hidden="true"><CheckSvg /></span>
                        <span className="habit-ico hi-mint" aria-hidden="true">
                          <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M7 3h10l-1.2 15.2a3 3 0 01-3 2.8h-1.6a3 3 0 01-3-2.8L7 3z" stroke="#2E5D4F" strokeWidth="1.8" strokeLinejoin="round" /><path d="M7.8 10.5c2 1.4 6.4 1.4 8.4 0" stroke="#2E5D4F" strokeWidth="1.8" strokeLinecap="round" /></svg>
                        </span>
                        <span className="meta">
                          <span className="habit-name">물 2L 마시기</span><br />
                          <span className="habit-time">기상 직후 · 매일</span>
                        </span>
                        <span className="habit-pill hp-mint">완료</span>
                      </div>

                      <div className="habit-item done">
                        <span className="habit-check" aria-hidden="true"><CheckSvg /></span>
                        <span className="habit-ico hi-lav" aria-hidden="true">
                          <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M12 5.5c-2-2-6.5-2.3-8 .2v12c1.5-2.5 6-2.2 8-.2 2-2 6.5-2.3 8-.2v-12c-1.5-2.5-6-1.8-8 .2z" stroke="#4A3D78" strokeWidth="1.8" strokeLinejoin="round" /><path d="M12 5.5v12" stroke="#4A3D78" strokeWidth="1.8" /></svg>
                        </span>
                        <span className="meta">
                          <span className="habit-name">독서 30분</span><br />
                          <span className="habit-time">출근길 · 주 5회</span>
                        </span>
                        <span className="habit-pill hp-lav">완료</span>
                      </div>

                      <div className="habit-item done">
                        <span className="habit-check" aria-hidden="true"><CheckSvg /></span>
                        <span className="habit-ico hi-peach" aria-hidden="true">
                          <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="8.5" stroke="#8A4B2A" strokeWidth="1.8" /><path d="M12 7.5V12l3 2.4" stroke="#8A4B2A" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
                        </span>
                        <span className="meta">
                          <span className="habit-name">아침 스트레칭 10분</span><br />
                          <span className="habit-time">오전 7:30 · 매일</span>
                        </span>
                        <span className="habit-pill hp-peach">완료</span>
                      </div>

                      <div className="habit-item">
                        <span className="habit-check" aria-hidden="true" />
                        <span className="habit-ico hi-lav" aria-hidden="true">
                          <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M12 3.5c1.2 2.8 3.7 5.3 6.5 6.5-2.8 1.2-5.3 3.7-6.5 6.5-1.2-2.8-3.7-5.3-6.5-6.5 2.8-1.2 5.3-3.7 6.5-6.5z" stroke="#4A3D78" strokeWidth="1.8" strokeLinejoin="round" /><circle cx="18.5" cy="18.5" r="2" stroke="#4A3D78" strokeWidth="1.6" /></svg>
                        </span>
                        <span className="meta">
                          <span className="habit-name">감사일기 한 줄</span><br />
                          <span className="habit-time">자기 전 · 매일</span>
                        </span>
                        <span className="habit-pill hp-lav">오후 10시</span>
                      </div>

                      <div className="mini-chart">
                        <div className="row">
                          <b>주간 리듬</b>
                          <small>지난주보다 +12%</small>
                        </div>
                        <div className="bars" aria-hidden="true">
                          {BARS.map((b, i) => (
                            <span key={i} className={`bar${b.hot ? ' hot' : ''}`}><i style={{ height: b.h }} /></span>
                          ))}
                        </div>
                        <div className="bar-labels" aria-hidden="true">
                          <span>월</span><span>화</span><span>수</span><span>목</span><span>금</span><span>토</span><span>일</span>
                        </div>
                      </div>
                    </div>

                    <div className="app-tabbar" aria-hidden="true">
                      <span className="tab active">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M4 11l8-7 8 7v8a2 2 0 01-2 2h-4v-6h-4v6H6a2 2 0 01-2-2v-8z" stroke="currentColor" strokeWidth="1.9" strokeLinejoin="round" /></svg>
                        홈
                      </span>
                      <span className="tab">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M4 19V9m5.4 10V5m5.3 14v-7m5.3 7V11" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" /></svg>
                        통계
                      </span>
                      <span className="tab">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none"><circle cx="9" cy="8.5" r="3.5" stroke="currentColor" strokeWidth="1.9" /><path d="M3.5 19.5c.8-3 3-4.5 5.5-4.5s4.7 1.5 5.5 4.5" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" /><path d="M16 5.5a3.5 3.5 0 010 6.5M18.5 19.5c-.4-1.8-1.3-3-2.6-3.8" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" /></svg>
                        함께
                      </span>
                      <span className="tab">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="3.2" stroke="currentColor" strokeWidth="1.9" /><path d="M19 12a7 7 0 00-.15-1.4l2-1.55-2-3.4-2.3.95a7 7 0 00-2.4-1.4L13.7 2.7h-3.4l-.45 2.5a7 7 0 00-2.4 1.4l-2.3-.95-2 3.4 2 1.55A7 7 0 005 12c0 .5.05.95.15 1.4l-2 1.55 2 3.4 2.3-.95a7 7 0 002.4 1.4l.45 2.5h3.4l.45-2.5a7 7 0 002.4-1.4l2.3.95 2-3.4-2-1.55c.1-.45.15-.9.15-1.4z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" /></svg>
                        설정
                      </span>
                    </div>
                  </div>
                </div>

                {/* 플로팅 카드 */}
                <div className="float-card float-1" aria-hidden="true">
                  <span className="fc-ico" style={{ background: 'var(--t03-mint-soft)' }}>
                    <CheckSvg size={20} stroke="#35705E" width={3} />
                  </span>
                  <span><b>오늘 3개 완료!</b><small>이 페이스 그대로예요</small></span>
                </div>
                <div className="float-card float-2" aria-hidden="true">
                  <span className="fc-ico" style={{ background: 'var(--t03-peach-soft)' }}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M12 2.5c.6 3.4-1.2 5-2.8 6.7C7.4 11 6 12.8 6 15.3A6 6 0 0018 15c0-1.7-.7-2.9-1.5-4-.3 1-1 1.8-1.9 2.2.6-3.4-.5-7.6-2.6-10.7z" fill="#E4763B" /></svg>
                  </span>
                  <span><b>21일 스트릭</b><small>습관이 되기까지 딱 하루!</small></span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ================= 지표 스트립 ================= */}
        <section className="stats-strip" aria-label="차곡 주요 지표">
          <div className="container">
            <div className="stats-card reveal">
              <div className="stat">
                <p className="num"><span data-count="128" data-suffix="만">0</span><span className="unit">다운로드</span></p>
                <p className="label">누적 다운로드 수</p>
              </div>
              <div className="stat">
                <p className="num"><span data-count="4.9" data-decimal="1">0</span><span className="unit">점</span></p>
                <p className="label">앱스토어 평균 평점</p>
              </div>
              <div className="stat">
                <p className="num"><span data-count="87" data-suffix="%">0</span></p>
                <p className="label">4주 후에도 계속 쓰는 비율</p>
              </div>
              <div className="stat">
                <p className="num"><span data-count="3200" data-suffix="만">0</span><span className="unit">체크</span></p>
                <p className="label">지금까지 쌓인 습관 체크</p>
              </div>
            </div>
          </div>
        </section>

        {/* ================= 핵심 기능 (벤토 그리드) ================= */}
        <section className="section" id="t03-features" aria-labelledby="t03-features-title">
          <div className="container">
            <div className="section-head reveal">
              <span className="eyebrow eyebrow--mint">핵심 기능</span>
              <h2 className="section-title" id="t03-features-title">의지력 대신, 시스템으로 쌓아요</h2>
              <p className="section-sub">
                작심삼일은 당신 탓이 아니에요. 습관이 저절로 이어지게 만드는
                차곡의 다섯 가지 장치를 만나보세요.
              </p>
            </div>

            <div className="bento">
              {/* 1. 원탭 체크 */}
              <article className="bento-card bg-mint b-span-4 reveal">
                <span className="bento-ico" aria-hidden="true">
                  <svg width="26" height="26" viewBox="0 0 24 24" fill="none"><rect x="3" y="3" width="18" height="18" rx="6" stroke="#2E5D4F" strokeWidth="2" /><path d="M8 12.2l2.8 2.8 5.4-5.8" stroke="#2E5D4F" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg>
                </span>
                <h3>기록은 딱 한 번의 탭으로</h3>
                <p>
                  앱을 켜고, 누르고, 끝. 3초면 오늘의 습관이 기록돼요.
                  복잡한 입력이 없으니 바쁜 날에도 기록이 끊기지 않아요.
                  잠금화면 위젯에서는 앱을 열지 않고도 체크할 수 있어요.
                </p>
                <div className="demo-checks" aria-hidden="true">
                  <div className="demo-check">
                    <span className="c"><CheckSvg size={11} /></span>
                    아침 공복에 물 한 잔
                  </div>
                  <div className="demo-check pending">
                    <span className="c" />
                    영어 단어 10개 외우기
                  </div>
                </div>
              </article>

              {/* 2. 스트릭 링 */}
              <article className="bento-card bg-lav b-span-2 b-row-2 reveal reveal-delay-1">
                <span className="bento-ico" aria-hidden="true">
                  <svg width="26" height="26" viewBox="0 0 24 24" fill="none"><path d="M12 2.5c.6 3.4-1.2 5-2.8 6.7C7.4 11 6 12.8 6 15.3A6 6 0 0018 15c0-1.7-.7-2.9-1.5-4-.3 1-1 1.8-1.9 2.2.6-3.4-.5-7.6-2.6-10.7z" stroke="#4A3D78" strokeWidth="1.8" strokeLinejoin="round" /></svg>
                </span>
                <h3>끊기 아까운<br />스트릭의 힘</h3>
                <p>
                  연속 달성일이 쌓일수록 그만두기가 더 어려워져요.
                  하루를 놓쳐도 괜찮아요. 한 달에 두 번, &lsquo;쉬어가기&rsquo;로
                  스트릭을 지킬 수 있으니까요.
                </p>
                <div className="demo-ring" aria-hidden="true">
                  <svg width="150" height="150" viewBox="0 0 150 150">
                    <circle cx="75" cy="75" r="62" fill="none" stroke="rgba(255,255,255,.7)" strokeWidth="13" />
                    <circle cx="75" cy="75" r="62" fill="none" stroke="#7A66C2" strokeWidth="13" strokeLinecap="round" strokeDasharray="389.5" strokeDashoffset="97" />
                  </svg>
                  <span className="ring-txt"><b>21일</b><small>연속 달성 중</small></span>
                </div>
              </article>

              {/* 3. 스마트 리마인더 */}
              <article className="bento-card bg-peach b-span-2 reveal reveal-delay-2">
                <span className="bento-ico" aria-hidden="true">
                  <svg width="26" height="26" viewBox="0 0 24 24" fill="none"><path d="M18 9.5a6 6 0 10-12 0c0 4.5-1.8 6-1.8 6h15.6S18 14 18 9.5z" stroke="#8A4B2A" strokeWidth="2" strokeLinejoin="round" /><path d="M10.2 19.5a2 2 0 003.6 0" stroke="#8A4B2A" strokeWidth="2" strokeLinecap="round" /></svg>
                </span>
                <h3>잔소리 아닌, 다정한 리마인더</h3>
                <p>내가 실제로 실천하는 시간대를 학습해서 딱 그때 알려줘요.</p>
                <div className="demo-notif" aria-hidden="true">
                  <span className="n-ico">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><rect x="4" y="14" width="16" height="5" rx="2.5" fill="#fff" /><rect x="6" y="8.5" width="12" height="5" rx="2.5" fill="#fff" opacity=".8" /><rect x="8" y="3" width="8" height="5" rx="2.5" fill="#fff" opacity=".6" /></svg>
                  </span>
                  <span>
                    <b>차곡</b>
                    <small>스트레칭 하기 좋은 시간이에요. 어제의 나와 약속했잖아요!</small>
                  </span>
                  <span className="n-time">지금</span>
                </div>
              </article>

              {/* 4. 습관 잔디 */}
              <article className="bento-card bg-cream b-span-3 reveal reveal-delay-1">
                <span className="bento-ico" aria-hidden="true">
                  <svg width="26" height="26" viewBox="0 0 24 24" fill="none"><rect x="3" y="3" width="8" height="8" rx="2.5" fill="#A5DCC5" /><rect x="13" y="3" width="8" height="8" rx="2.5" fill="#35705E" /><rect x="3" y="13" width="8" height="8" rx="2.5" fill="#5FAE92" /><rect x="13" y="13" width="8" height="8" rx="2.5" fill="#DCEFE7" /></svg>
                </span>
                <h3>한 칸씩 채워지는 나의 잔디</h3>
                <p>
                  매일의 체크가 초록 잔디로 쌓여요. 한눈에 보이는 나의 성실함은
                  그 어떤 동기부여 영상보다 강력하답니다.
                </p>
                <div className="demo-grass" aria-hidden="true">
                  {GRASS.map((g, i) => <i key={i} className={g || undefined} />)}
                </div>
              </article>

              {/* 5. 홈 화면 위젯 */}
              <article
                className="bento-card b-span-3 reveal reveal-delay-2"
                style={{ background: 'linear-gradient(150deg, var(--t03-lavender-soft), #CBE9F2)' }}
              >
                <span className="bento-ico" aria-hidden="true">
                  <svg width="26" height="26" viewBox="0 0 24 24" fill="none"><rect x="3.5" y="3.5" width="17" height="17" rx="4.5" stroke="#2C5A70" strokeWidth="2" /><path d="M3.5 9.5h17M9.5 9.5v11" stroke="#2C5A70" strokeWidth="2" /></svg>
                </span>
                <h3>홈 화면에서 끝나는 하루 정리</h3>
                <p>
                  위젯 하나면 앱을 열 필요도 없어요. 홈 화면에서 오늘의 진행률을
                  확인하고 바로 체크하세요.
                </p>
                <div className="demo-widget" aria-hidden="true">
                  <div className="w-head"><b>오늘의 차곡</b><small>3/4</small></div>
                  <div className="dots">
                    <i className="on"><CheckSvg size={11} stroke="#2E5D4F" width={3.2} /></i>
                    <i className="on"><CheckSvg size={11} stroke="#2E5D4F" width={3.2} /></i>
                    <i className="on"><CheckSvg size={11} stroke="#2E5D4F" width={3.2} /></i>
                    <i />
                  </div>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* ================= 사용 방법 ================= */}
        <section className="section how" id="t03-how" aria-labelledby="t03-how-title">
          <div className="container">
            <div className="section-head reveal">
              <span className="eyebrow eyebrow--lavender">사용 방법</span>
              <h2 className="section-title" id="t03-how-title">시작은 3분이면 충분해요</h2>
              <p className="section-sub">
                회원가입부터 첫 습관 체크까지, 커피 한 모금 마시는 사이에 끝나요.
              </p>
            </div>

            <div className="how-grid">
              <article className="how-card reveal">
                <span className="how-step" aria-hidden="true">1</span>
                <h3>딱 하나의 습관부터 고르기</h3>
                <p>
                  욕심내지 마세요. &lsquo;물 한 잔&rsquo;, &lsquo;팔굽혀펴기 1개&rsquo;처럼
                  우스울 만큼 작은 습관 하나로 시작해요.
                  차곡이 준비한 60가지 추천 습관에서 골라도 좋아요.
                </p>
                <span className="how-arrow" aria-hidden="true"><ArrowRight /></span>
              </article>
              <article className="how-card reveal reveal-delay-1">
                <span className="how-step" aria-hidden="true">2</span>
                <h3>나만의 시간에 연결하기</h3>
                <p>
                  &lsquo;양치 후에&rsquo;, &lsquo;퇴근길 지하철에서&rsquo;처럼 이미 있는 일상에
                  새 습관을 붙여요. 기존 루틴에 얹으면 잊어버릴 틈이 없거든요.
                </p>
                <span className="how-arrow" aria-hidden="true"><ArrowRight /></span>
              </article>
              <article className="how-card reveal reveal-delay-2">
                <span className="how-step" aria-hidden="true">3</span>
                <h3>체크하고, 쌓이는 걸 지켜보기</h3>
                <p>
                  매일 탭 한 번. 잔디가 초록으로 물들고 스트릭이 늘어나는 걸
                  보다 보면, 어느새 습관이 당신의 일부가 되어 있을 거예요.
                </p>
              </article>
            </div>
          </div>
        </section>

        {/* ================= 후기 ================= */}
        <section className="section" id="t03-reviews" aria-labelledby="t03-reviews-title">
          <div className="container">
            <div className="section-head reveal">
              <span className="eyebrow eyebrow--peach">사용자 이야기</span>
              <h2 className="section-title" id="t03-reviews-title">차곡과 함께 달라진 하루들</h2>
              <p className="section-sub">
                앱스토어와 플레이스토어에 쌓인 4만 8천여 개의 리뷰 중 몇 개를 옮겨왔어요.
              </p>
            </div>

            <div className="reviews-grid">
              {REVIEWS.map((r, i) => (
                <article key={r.name} className={`review-card reveal${i > 0 ? ` reveal-delay-${i}` : ''}`}>
                  <p className="review-stars" aria-label="별점 5점 만점에 5점">★★★★★</p>
                  <p className="review-body">{r.body}</p>
                  <div className="reviewer">
                    <span className={`avatar ${r.av}`} aria-hidden="true">{r.initial}</span>
                    <span className="who">
                      <b>{r.name}</b>
                      <small>{r.desc}</small>
                    </span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ================= 가격 ================= */}
        <section className="section pt-0" id="t03-pricing" aria-labelledby="t03-pricing-title">
          <div className="container">
            <div className="section-head reveal">
              <span className="eyebrow eyebrow--mint">요금 안내</span>
              <h2 className="section-title" id="t03-pricing-title">습관 쌓기의 시작은 무료</h2>
              <p className="section-sub">
                핵심 기능은 평생 무료예요. 더 깊은 데이터가 필요해질 때
                차곡 플러스를 만나보세요.
              </p>
            </div>

            <div className="pricing-grid">
              <article className="price-card reveal">
                <p className="plan-name">차곡 베이직</p>
                <p className="plan-price"><b>0원</b><span>/ 평생</span></p>
                <p className="plan-desc">습관을 만드는 데 필요한 모든 기본기</p>
                <ul className="plan-list">
                  <PlanItem>습관 5개까지 등록</PlanItem>
                  <PlanItem>스트릭 · 습관 잔디 · 주간 통계</PlanItem>
                  <PlanItem>홈 화면 · 잠금화면 위젯</PlanItem>
                  <PlanItem>스마트 리마인더</PlanItem>
                  <PlanItem dim>월간 · 연간 심층 리포트</PlanItem>
                  <PlanItem dim>친구와 함께 챌린지</PlanItem>
                </ul>
                <a href="#t03-download" className="btn-plan line" onClick={(e) => goTo(e, '#t03-download')}>무료로 시작하기</a>
              </article>

              <article className="price-card featured reveal reveal-delay-1">
                <span className="price-tag">가장 인기</span>
                <p className="plan-name">차곡 플러스</p>
                <p className="plan-price"><b>월 3,900원</b><span>연 구독 시 (월간 5,500원)</span></p>
                <p className="plan-desc">데이터로 나를 더 깊이 이해하고 싶다면</p>
                <ul className="plan-list">
                  <PlanItem>베이직의 모든 기능 포함</PlanItem>
                  <PlanItem>습관 무제한 등록</PlanItem>
                  <PlanItem>월간 · 연간 심층 리포트와 인사이트</PlanItem>
                  <PlanItem>친구와 함께 챌린지 (최대 10명)</PlanItem>
                  <PlanItem>쉬어가기 무제한 · 테마 12종</PlanItem>
                  <PlanItem>데이터 내보내기 (CSV)</PlanItem>
                </ul>
                <a href="#t03-download" className="btn-plan solid" onClick={(e) => goTo(e, '#t03-download')}>7일 무료 체험 시작</a>
              </article>
            </div>
            <p className="pricing-note reveal">
              모든 구독은 언제든 해지할 수 있어요. 무료 체험 중 해지하면 요금이 청구되지 않아요.
            </p>
          </div>
        </section>

        {/* ================= 다운로드 CTA ================= */}
        <section className="section pt-0" id="t03-download" aria-labelledby="t03-download-title">
          <div className="container">
            <div className="download reveal">
              <h2 id="t03-download-title">
                오늘의 <span className="disp">한 칸</span>이<br />
                1년 뒤의 나를 만들어요
              </h2>
              <p>
                지금 다운로드하면 첫 21일 스트릭 달성 시
                차곡 플러스 1개월 이용권을 선물로 드려요.
              </p>
              <div className="store-buttons">
                <a href="#t03-download" className="store-btn" aria-label="App Store에서 차곡 다운로드" onClick={noop}>
                  <svg width="30" height="34" viewBox="0 0 30 34" fill="none" aria-hidden="true">
                    <path d="M24.8 17.9c0-3.4 2.8-5 2.9-5.1-1.6-2.3-4-2.6-4.9-2.7-2.1-.2-4.1 1.2-5.1 1.2-1.1 0-2.7-1.2-4.4-1.2-2.3 0-4.4 1.3-5.6 3.4-2.4 4.1-.6 10.2 1.7 13.5 1.1 1.6 2.5 3.5 4.2 3.4 1.7-.1 2.3-1.1 4.4-1.1 2 0 2.6 1.1 4.4 1 1.8 0 3-1.6 4.1-3.3 1.3-1.9 1.8-3.7 1.9-3.8-.1 0-3.6-1.4-3.6-5.3zM21.4 7.6c.9-1.2 1.6-2.8 1.4-4.4-1.4.1-3 .9-4 2.1-.9 1-1.7 2.7-1.5 4.2 1.6.1 3.1-.7 4.1-1.9z" fill="#fff" />
                  </svg>
                  <span><small>Download on the</small><b>App Store</b></span>
                </a>
                <a href="#t03-download" className="store-btn" aria-label="Google Play에서 차곡 다운로드" onClick={noop}>
                  <svg width="30" height="33" viewBox="0 0 30 33" fill="none" aria-hidden="true">
                    <path d="M2.6 1.5C2.1 2 1.8 2.8 1.8 3.8v25.4c0 1 .3 1.8.8 2.3l.1.1 14.2-14.2v-.3L2.7 1.4l-.1.1z" fill="#5BC9F4" />
                    <path d="M21.7 22.2L17 17.5v-.3l4.7-4.7.1.1 5.6 3.2c1.6.9 1.6 2.4 0 3.3l-5.6 3.2-.1-.1z" fill="#F2C94C" />
                    <path d="M21.8 22.1L17 17.4 2.6 31.6c.5.6 1.4.6 2.4.1l16.8-9.6z" fill="#EB5757" />
                    <path d="M21.8 12.6L5 3c-1-.6-1.9-.5-2.4.1L17 17.4l4.8-4.8z" fill="#6FCF97" />
                  </svg>
                  <span><small>GET IT ON</small><b>Google Play</b></span>
                </a>
              </div>
              <p className="download-qr-note">iOS 16 이상 · Android 10 이상 지원 · 태블릿 최적화 완료</p>
            </div>
          </div>
        </section>

        {/* ================= FAQ ================= */}
        <section className="section pt-0" id="t03-faq" aria-labelledby="t03-faq-title">
          <div className="container">
            <div className="section-head reveal">
              <span className="eyebrow eyebrow--lavender">자주 묻는 질문</span>
              <h2 className="section-title" id="t03-faq-title">궁금한 게 있으신가요?</h2>
              <p className="section-sub">가장 많이 받는 질문을 모았어요. 더 궁금한 점은 아래 메일로 편하게 물어보세요.</p>
            </div>

            <div className="faq-list reveal">
              {FAQS.map((item, i) => (
                <div key={i} className={`faq-item${openFaq === i ? ' is-open' : ''}`}>
                  <button
                    type="button"
                    className="faq-q"
                    aria-expanded={openFaq === i}
                    onClick={() => setOpenFaq((v) => (v === i ? -1 : i))}
                  >
                    <span><span className="q-mark">Q.</span> {item.q}</span>
                    <PlusIcon />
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

        {/* ================= 뉴스레터 ================= */}
        <section className="section py-0" id="t03-newsletter" aria-labelledby="t03-newsletter-title">
          <div className="container">
            <div className="newsletter-card reveal">
              <div>
                <h2 id="t03-newsletter-title">매주 월요일,<br /><span>작은 습관 편지</span>를 보내드려요</h2>
                <p>
                  행동과학 연구에서 건진 실전 팁, 차곡 사용자들의 습관 성공담,
                  신기능 소식까지. 3분이면 읽는 가벼운 편지예요.
                  스팸은 없어요, 약속해요.
                </p>
              </div>
              <div>
                <form className="newsletter-form" onSubmit={submitNewsletter} noValidate>
                  <label htmlFor="t03-newsletter-email" className="sr-only">이메일 주소</label>
                  <input
                    type="email"
                    id="t03-newsletter-email"
                    name="email"
                    placeholder="이메일 주소를 입력하세요"
                    autoComplete="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                  <button type="submit">구독하기</button>
                </form>
                <p className={`newsletter-msg${newsMsg.error ? ' is-error' : ''}`} role="status" aria-live="polite">
                  {newsMsg.text}
                </p>
                <p className="newsletter-privacy">구독은 버튼 한 번으로 언제든 취소할 수 있어요.</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* ================= 푸터 ================= */}
      <footer className="footer">
        <div className="container">
          <div className="footer-grid">
            <div>
              <a href="#t03-top" className="logo" aria-label="차곡 홈으로" onClick={(e) => goTo(e, '#t03-top')}>
                <LogoMark />
                차곡
              </a>
              <p className="footer-desc">
                작은 습관이 차곡차곡 쌓이는 곳.
                주식회사 차곡컴퍼니는 모든 사람의 꾸준함을 기술로 응원합니다.
              </p>
              <div className="footer-social">
                <a href="#t03-top" aria-label="인스타그램" onClick={noop}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><rect x="3" y="3" width="18" height="18" rx="5.5" stroke="#B9B2C6" strokeWidth="1.8" /><circle cx="12" cy="12" r="4.2" stroke="#B9B2C6" strokeWidth="1.8" /><circle cx="17.4" cy="6.6" r="1.3" fill="#B9B2C6" /></svg>
                </a>
                <a href="#t03-top" aria-label="유튜브" onClick={noop}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><rect x="2.5" y="5.5" width="19" height="13" rx="4" stroke="#B9B2C6" strokeWidth="1.8" /><path d="M10.5 9.5l4.5 2.5-4.5 2.5v-5z" fill="#B9B2C6" /></svg>
                </a>
                <a href="#t03-top" aria-label="블로그" onClick={noop}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M5 4h11l3 3v13H5V4z" stroke="#B9B2C6" strokeWidth="1.8" strokeLinejoin="round" /><path d="M8.5 10h7M8.5 13.5h7M8.5 17h4.5" stroke="#B9B2C6" strokeWidth="1.7" strokeLinecap="round" /></svg>
                </a>
                <a href="#t03-top" aria-label="X(트위터)" onClick={noop}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M4 4l16 16M20 4L4 20" stroke="#B9B2C6" strokeWidth="2" strokeLinecap="round" /></svg>
                </a>
              </div>
            </div>

            <div className="footer-col">
              <h4>제품</h4>
              <ul>
                <li><a href="#t03-features" onClick={(e) => goTo(e, '#t03-features')}>핵심 기능</a></li>
                <li><a href="#t03-how" onClick={(e) => goTo(e, '#t03-how')}>사용 방법</a></li>
                <li><a href="#t03-pricing" onClick={(e) => goTo(e, '#t03-pricing')}>요금 안내</a></li>
                <li><a href="#t03-download" onClick={(e) => goTo(e, '#t03-download')}>다운로드</a></li>
                <li><a href="#t03-top" onClick={noop}>업데이트 소식</a></li>
              </ul>
            </div>

            <div className="footer-col">
              <h4>회사</h4>
              <ul>
                <li><a href="#t03-top" onClick={noop}>차곡컴퍼니 소개</a></li>
                <li><a href="#t03-top" onClick={noop}>팀 블로그</a></li>
                <li><a href="#t03-top" onClick={noop}>채용 (지금 6개 포지션)</a></li>
                <li><a href="#t03-top" onClick={noop}>제휴 문의</a></li>
              </ul>
            </div>

            <div className="footer-col">
              <h4>지원</h4>
              <ul>
                <li><a href="#t03-faq" onClick={(e) => goTo(e, '#t03-faq')}>자주 묻는 질문</a></li>
                <li><a href="mailto:hello@chagok.app">hello@chagok.app</a></li>
                <li><a href="#t03-top" onClick={noop}>고객센터 (평일 10-18시)</a></li>
                <li><a href="#t03-top" onClick={noop}>접근성 안내</a></li>
              </ul>
            </div>
          </div>

          <div className="footer-bottom">
            <p>© 2026 Chagok Company Inc. 주식회사 차곡컴퍼니 · 서울특별시 성수동 어딘가 · 대표 차보람</p>
            <span className="legal">
              <a href="#t03-top" onClick={noop}>이용약관</a>
              <a href="#t03-top" onClick={noop}>개인정보처리방침</a>
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}

/* ============================================================
   스타일 — 모든 선택자는 .t03 하위로 스코프
============================================================ */
const STYLES = `
@import url('https://fonts.googleapis.com/css2?family=Jua&display=swap');

/* ---------- 0. 토큰 & 베이스 ---------- */
.t03{
  --t03-mint:        #BFE9DB;
  --t03-mint-soft:   #E3F6EF;
  --t03-mint-deep:   #2E5D4F;
  --t03-mint-btn:    #35705E;
  --t03-lavender:    #DCD4F5;
  --t03-lavender-soft:#EFEAFB;
  --t03-lavender-deep:#4A3D78;
  --t03-peach:       #FFDCC7;
  --t03-peach-soft:  #FFEFE4;
  --t03-peach-deep:  #8A4B2A;
  --t03-cream:       #FFF9F1;
  --t03-cream-deep:  #F5EDE0;
  --t03-ink:         #2C2734;
  --t03-ink-soft:    #5A5464;
  --t03-ink-faint:   #877F93;
  --t03-white:       #FFFFFF;
  --t03-line:        rgba(44,39,52,.09);
  --t03-r-sm: 16px;
  --t03-r-md: 24px;
  --t03-r-lg: 32px;
  --t03-r-xl: 44px;
  --t03-shadow-sm: 0 4px 16px rgba(44,39,52,.06);
  --t03-shadow-md: 0 12px 36px rgba(44,39,52,.10);
  --t03-shadow-lg: 0 24px 64px rgba(44,39,52,.14);
  --t03-font-body: "Pretendard Variable", Pretendard, -apple-system, sans-serif;
  --t03-font-display: "Jua", "Pretendard Variable", -apple-system, sans-serif;
  --t03-nav-h: 72px;
  --t03-max-w: 1160px;
  --t03-ease: cubic-bezier(.22,.61,.36,1);

  font-family:var(--t03-font-body);
  color:var(--t03-ink);
  background:var(--t03-cream);
  line-height:1.6;
  letter-spacing:-0.01em;
  word-break:keep-all;
  overflow-x:clip;
}
.t03 *, .t03 *::before, .t03 *::after{ box-sizing:border-box; margin:0; padding:0; }
.t03 img, .t03 svg{ max-width:100%; display:block; }
.t03 a{ color:inherit; text-decoration:none; }
.t03 ul, .t03 ol{ list-style:none; }
.t03 button{ font:inherit; color:inherit; background:none; border:0; cursor:pointer; }
.t03 input{ font:inherit; }
.t03 ::selection{ background:var(--t03-lavender); color:var(--t03-lavender-deep); }
.t03 .sr-only{
  position:absolute; width:1px; height:1px; overflow:hidden;
  clip:rect(0 0 0 0); white-space:nowrap;
}
.t03 .container{ width:min(var(--t03-max-w), 100% - 48px); margin-inline:auto; }
@media (max-width:560px){
  .t03 .container{ width:calc(100% - 40px); }
}

/* 스크롤 등장 */
.t03 .reveal{
  opacity:0; transform:translateY(28px);
  transition:opacity .8s var(--t03-ease), transform .8s var(--t03-ease);
}
.t03 .reveal.is-visible{ opacity:1; transform:none; }
.t03 .reveal-delay-1{ transition-delay:.1s; }
.t03 .reveal-delay-2{ transition-delay:.2s; }
.t03 .reveal-delay-3{ transition-delay:.3s; }

/* 섹션 공통 */
.t03 .section{ padding:110px 0; }
.t03 .section.pt-0{ padding-top:0; }
.t03 .section.py-0{ padding-top:0; padding-bottom:0; }
.t03 .section-head{ max-width:640px; margin:0 auto 56px; text-align:center; }
.t03 .eyebrow{
  display:inline-flex; align-items:center; gap:8px;
  font-size:14px; font-weight:700; letter-spacing:.02em;
  padding:8px 18px; border-radius:999px; margin-bottom:20px;
}
.t03 .eyebrow--mint{ background:var(--t03-mint-soft); color:var(--t03-mint-deep); }
.t03 .eyebrow--lavender{ background:var(--t03-lavender-soft); color:var(--t03-lavender-deep); }
.t03 .eyebrow--peach{ background:var(--t03-peach-soft); color:var(--t03-peach-deep); }
.t03 .section-title{
  font-size:clamp(28px, 4vw, 42px);
  font-weight:800; line-height:1.3; letter-spacing:-0.02em;
}
.t03 .section-sub{
  margin-top:16px; font-size:clamp(15px, 1.6vw, 18px);
  color:var(--t03-ink-soft);
}

/* ---------- 1. 내비게이션 ---------- */
.t03 .nav{
  position:sticky; top:0; z-index:100;
  height:var(--t03-nav-h);
  background:rgba(255,249,241,.82);
  backdrop-filter:blur(16px);
  -webkit-backdrop-filter:blur(16px);
  border-bottom:1px solid transparent;
  transition:border-color .3s, box-shadow .3s;
}
.t03 .nav.is-scrolled{
  border-bottom-color:var(--t03-line);
  box-shadow:0 8px 32px rgba(44,39,52,.06);
}
.t03 .nav-inner{
  height:var(--t03-nav-h);
  display:flex; align-items:center; justify-content:space-between; gap:24px;
}
.t03 .logo{
  display:flex; align-items:center; gap:10px;
  font-family:var(--t03-font-display);
  font-size:24px; color:var(--t03-ink); line-height:1;
}
.t03 .logo-mark{
  width:38px; height:38px; border-radius:13px;
  background:linear-gradient(135deg, var(--t03-mint) 0%, var(--t03-lavender) 100%);
  display:grid; place-items:center;
  box-shadow:var(--t03-shadow-sm);
}
.t03 .nav-links{ display:flex; align-items:center; gap:6px; }
.t03 .nav-links a{
  font-size:15px; font-weight:600; color:var(--t03-ink-soft);
  padding:10px 16px; border-radius:999px;
  transition:background .25s, color .25s;
}
.t03 .nav-links a:hover{ background:var(--t03-mint-soft); color:var(--t03-mint-deep); }
.t03 .nav-cta{
  display:inline-flex; align-items:center; gap:8px;
  background:var(--t03-ink); color:var(--t03-white) !important;
  font-size:15px; font-weight:700;
  padding:11px 22px !important; border-radius:999px;
  transition:transform .25s var(--t03-ease), box-shadow .25s, background .25s;
}
.t03 .nav-cta:hover{
  background:var(--t03-mint-btn) !important;
  transform:translateY(-2px); box-shadow:var(--t03-shadow-md);
}
.t03 .hamburger{
  display:none;
  width:44px; height:44px; border-radius:14px;
  background:var(--t03-white); box-shadow:var(--t03-shadow-sm);
  position:relative; z-index:110;
}
.t03 .hamburger span{
  position:absolute; left:12px; right:12px; height:2.5px;
  background:var(--t03-ink); border-radius:2px;
  transition:transform .35s var(--t03-ease), opacity .25s, top .35s var(--t03-ease);
}
.t03 .hamburger span:nth-child(1){ top:15px; }
.t03 .hamburger span:nth-child(2){ top:21px; }
.t03 .hamburger span:nth-child(3){ top:27px; }
.t03 .hamburger.is-open span:nth-child(1){ top:21px; transform:rotate(45deg); }
.t03 .hamburger.is-open span:nth-child(2){ opacity:0; }
.t03 .hamburger.is-open span:nth-child(3){ top:21px; transform:rotate(-45deg); }
.t03 .mobile-menu{
  display:none;
  position:fixed; inset:var(--t03-nav-h) 0 auto 0; z-index:99;
  background:var(--t03-cream);
  border-bottom:1px solid var(--t03-line);
  box-shadow:var(--t03-shadow-lg);
  padding:16px 24px 32px;
  transform:translateY(-12px); opacity:0; pointer-events:none;
  transition:transform .35s var(--t03-ease), opacity .3s;
}
.t03 .mobile-menu.is-open{ transform:none; opacity:1; pointer-events:auto; }
.t03 .mobile-menu a{
  display:block; padding:16px 12px;
  font-size:17px; font-weight:700; color:var(--t03-ink);
  border-bottom:1px solid var(--t03-line);
  transition:color .2s, padding-left .25s var(--t03-ease);
}
.t03 .mobile-menu a:hover{ color:var(--t03-mint-deep); padding-left:20px; }
.t03 .mobile-menu .mobile-cta{
  margin-top:20px; border:0;
  background:var(--t03-ink); color:var(--t03-white);
  text-align:center; border-radius:var(--t03-r-sm);
  padding:16px;
}
@media (max-width:880px){
  .t03 .nav-links{ display:none; }
  .t03 .hamburger{ display:block; }
  .t03 .mobile-menu{ display:block; }
}

/* ---------- 2. 히어로 ---------- */
.t03 .hero{ position:relative; padding:64px 0 120px; overflow:hidden; }
.t03 .hero-bg-blob{
  position:absolute; border-radius:50%;
  filter:blur(70px); opacity:.55; z-index:0; pointer-events:none;
}
.t03 .blob-1{ width:520px; height:520px; background:var(--t03-mint); top:-140px; right:-120px; animation:t03BlobFloat 11s ease-in-out infinite; }
.t03 .blob-2{ width:420px; height:420px; background:var(--t03-lavender); bottom:-120px; left:-140px; animation:t03BlobFloat 13s ease-in-out infinite reverse; }
.t03 .blob-3{ width:300px; height:300px; background:var(--t03-peach); top:40%; left:38%; opacity:.4; animation:t03BlobFloat 15s ease-in-out infinite 2s; }
@keyframes t03BlobFloat{
  0%,100%{ transform:translate(0,0) scale(1); }
  50%{ transform:translate(24px,-28px) scale(1.06); }
}
.t03 .hero-inner{
  position:relative; z-index:1;
  display:grid; grid-template-columns:1.05fr .95fr;
  align-items:center; gap:48px;
}
.t03 .hero-badge{
  display:inline-flex; align-items:center; gap:10px;
  background:var(--t03-white);
  border:1px solid var(--t03-line);
  box-shadow:var(--t03-shadow-sm);
  border-radius:999px;
  padding:9px 18px 9px 10px;
  font-size:14px; font-weight:700; color:var(--t03-ink-soft);
  margin-bottom:28px;
}
.t03 .hero-badge .badge-chip{
  background:var(--t03-peach); color:var(--t03-peach-deep);
  border-radius:999px; padding:4px 12px;
  font-size:12.5px; font-weight:800;
}
.t03 .hero h1{
  font-size:clamp(36px, 5.2vw, 60px);
  line-height:1.22; font-weight:800; letter-spacing:-0.03em;
}
.t03 .hero h1 .accent{
  position:relative; display:inline-block;
  font-family:var(--t03-font-display); font-weight:400;
  color:var(--t03-mint-deep);
}
.t03 .hero h1 .accent::after{
  content:""; position:absolute; left:-2px; right:-2px; bottom:6px;
  height:.42em; background:var(--t03-mint); border-radius:8px;
  z-index:-1;
}
.t03 .hero h1 .accent-2{ color:var(--t03-lavender-deep); }
.t03 .hero h1 .accent-2::after{ background:var(--t03-lavender); }
.t03 .hero-sub{
  margin-top:24px; max-width:480px;
  font-size:clamp(16px, 1.8vw, 19px);
  color:var(--t03-ink-soft); line-height:1.75;
}
.t03 .hero-actions{
  display:flex; flex-wrap:wrap; align-items:center; gap:14px;
  margin-top:36px;
}
.t03 .btn{
  display:inline-flex; align-items:center; justify-content:center; gap:10px;
  font-size:16.5px; font-weight:800;
  padding:17px 32px; border-radius:999px;
  transition:transform .25s var(--t03-ease), box-shadow .25s, background .25s;
}
.t03 .btn-primary{
  background:var(--t03-ink); color:var(--t03-white);
  box-shadow:0 10px 28px rgba(44,39,52,.22);
}
.t03 .btn-primary:hover{ background:var(--t03-mint-btn); transform:translateY(-3px); box-shadow:0 16px 36px rgba(53,112,94,.32); }
.t03 .btn-ghost{
  background:var(--t03-white); color:var(--t03-ink);
  border:1.5px solid var(--t03-line);
  box-shadow:var(--t03-shadow-sm);
}
.t03 .btn-ghost:hover{ transform:translateY(-3px); box-shadow:var(--t03-shadow-md); border-color:var(--t03-lavender); }
.t03 .hero-proof{ display:flex; align-items:center; gap:14px; margin-top:32px; }
.t03 .avatar-stack{ display:flex; }
.t03 .avatar-stack .avatar{
  width:38px; height:38px; border-radius:50%;
  border:3px solid var(--t03-cream);
  display:grid; place-items:center;
  font-size:13px; font-weight:800; color:var(--t03-white);
  margin-left:-10px;
}
.t03 .avatar-stack .avatar:first-child{ margin-left:0; }
.t03 .av-1{ background:linear-gradient(135deg,#7FC8AF,#4F9B82); }
.t03 .av-2{ background:linear-gradient(135deg,#A99BE0,#7A66C2); }
.t03 .av-3{ background:linear-gradient(135deg,#F5B08C,#DE8155); }
.t03 .av-4{ background:linear-gradient(135deg,#8FB8E8,#5B87C4); }
.t03 .hero-proof p{ font-size:14px; color:var(--t03-ink-soft); }
.t03 .hero-proof strong{ color:var(--t03-ink); font-weight:800; }
.t03 .star-row{ color:#F2A93B; letter-spacing:2px; font-size:13px; }

/* 폰 목업 */
.t03 .hero-visual{ position:relative; display:flex; justify-content:center; min-height:640px; }
.t03 .phone-wrap{ position:relative; animation:t03PhoneFloat 6s ease-in-out infinite; }
@keyframes t03PhoneFloat{
  0%,100%{ transform:translateY(0) rotate(1.5deg); }
  50%{ transform:translateY(-18px) rotate(1.5deg); }
}
.t03 .phone{
  position:relative;
  width:308px; height:634px;
  background:#241f2b;
  border-radius:52px;
  padding:10px;
  box-shadow:
    0 0 0 2px rgba(255,255,255,.14) inset,
    0 40px 90px rgba(44,39,52,.32),
    0 12px 32px rgba(44,39,52,.18);
}
.t03 .phone::before{
  content:""; position:absolute; right:-3px; top:150px;
  width:3px; height:72px; border-radius:2px; background:#3a3442;
}
.t03 .phone::after{
  content:""; position:absolute; left:-3px; top:120px;
  width:3px; height:40px; border-radius:2px; background:#3a3442;
}
.t03 .phone-screen{
  position:relative; width:100%; height:100%;
  border-radius:43px; overflow:hidden;
  background:linear-gradient(180deg, #FFFDF8 0%, #F4EFFA 100%);
  display:flex; flex-direction:column;
}
.t03 .dynamic-island{
  position:absolute; top:12px; left:50%; transform:translateX(-50%);
  width:104px; height:30px; border-radius:20px;
  background:#161219; z-index:5;
  display:flex; align-items:center; justify-content:flex-end;
  padding-right:9px;
}
.t03 .dynamic-island::after{
  content:""; width:9px; height:9px; border-radius:50%;
  background:radial-gradient(circle at 35% 35%, #3d4a63, #10131c 70%);
}
.t03 .statusbar{
  display:flex; justify-content:space-between; align-items:center;
  padding:16px 26px 6px;
  font-size:13px; font-weight:700; color:var(--t03-ink);
}
.t03 .statusbar .icons{ display:flex; gap:5px; align-items:center; }
.t03 .app-body{
  flex:1; padding:10px 18px 0;
  display:flex; flex-direction:column; gap:12px;
  overflow:hidden;
}
.t03 .app-greet{ padding:2px 4px; }
.t03 .app-greet .date{ font-size:11px; font-weight:700; color:var(--t03-ink-faint); letter-spacing:.02em; }
.t03 .app-greet h3{ font-size:19px; font-weight:800; letter-spacing:-.02em; margin-top:2px; }
.t03 .app-greet h3 span{ color:var(--t03-mint-deep); }
.t03 .streak-card{
  display:flex; align-items:center; gap:12px;
  background:linear-gradient(120deg, var(--t03-mint) 0%, #A7DECB 100%);
  border-radius:20px; padding:14px 16px;
  box-shadow:0 8px 20px rgba(53,112,94,.18);
}
.t03 .streak-flame{
  width:44px; height:44px; border-radius:15px;
  background:rgba(255,255,255,.75);
  display:grid; place-items:center; flex-shrink:0;
}
.t03 .streak-card .txt b{ display:block; font-size:15.5px; font-weight:800; color:var(--t03-mint-deep); }
.t03 .streak-card .txt small{ font-size:11px; font-weight:600; color:#3E7261; }
.t03 .streak-days{ margin-left:auto; display:flex; gap:4px; }
.t03 .streak-days i{
  width:7px; border-radius:4px; background:rgba(255,255,255,.55);
  height:16px; align-self:flex-end;
}
.t03 .streak-days i.on{ background:var(--t03-white); height:26px; }
.t03 .habit-list-title{
  display:flex; justify-content:space-between; align-items:baseline;
  padding:4px 4px 0;
}
.t03 .habit-list-title b{ font-size:14px; font-weight:800; }
.t03 .habit-list-title small{ font-size:11.5px; font-weight:700; color:var(--t03-mint-deep); }
.t03 .habit-item{
  display:flex; align-items:center; gap:12px;
  background:var(--t03-white);
  border-radius:18px; padding:12px 14px;
  box-shadow:0 4px 14px rgba(44,39,52,.05);
}
.t03 .habit-check{
  width:26px; height:26px; border-radius:50%;
  border:2.5px solid #D8D2E2;
  flex-shrink:0; display:grid; place-items:center;
}
.t03 .habit-item.done .habit-check{ border-color:var(--t03-mint-btn); background:var(--t03-mint-btn); }
.t03 .habit-item.done .habit-name{ color:var(--t03-ink-faint); text-decoration:line-through; }
.t03 .habit-ico{
  width:36px; height:36px; border-radius:12px;
  display:grid; place-items:center; flex-shrink:0;
}
.t03 .hi-mint{ background:var(--t03-mint-soft); }
.t03 .hi-lav{ background:var(--t03-lavender-soft); }
.t03 .hi-peach{ background:var(--t03-peach-soft); }
.t03 .habit-item .meta{ min-width:0; }
.t03 .habit-name{ font-size:13.5px; font-weight:800; letter-spacing:-.01em; }
.t03 .habit-time{ font-size:10.5px; font-weight:600; color:var(--t03-ink-faint); }
.t03 .habit-pill{
  margin-left:auto; font-size:10px; font-weight:800;
  padding:4px 9px; border-radius:999px; flex-shrink:0;
}
.t03 .hp-mint{ background:var(--t03-mint-soft); color:var(--t03-mint-deep); }
.t03 .hp-lav{ background:var(--t03-lavender-soft); color:var(--t03-lavender-deep); }
.t03 .hp-peach{ background:var(--t03-peach-soft); color:var(--t03-peach-deep); }
.t03 .mini-chart{
  background:var(--t03-white); border-radius:20px;
  padding:14px 16px 10px;
  box-shadow:0 4px 14px rgba(44,39,52,.05);
}
.t03 .mini-chart .row{ display:flex; justify-content:space-between; align-items:baseline; }
.t03 .mini-chart b{ font-size:13px; font-weight:800; }
.t03 .mini-chart small{ font-size:10.5px; color:var(--t03-ink-faint); font-weight:600; }
.t03 .bars{
  display:flex; align-items:flex-end; justify-content:space-between;
  height:58px; margin-top:10px; padding:0 2px;
}
.t03 .bars .bar{
  width:9.5%; border-radius:6px 6px 3px 3px;
  background:var(--t03-cream-deep); position:relative;
}
.t03 .bars .bar{ height:100%; background:transparent; }
.t03 .bars .bar::before{
  content:""; position:absolute; inset:0;
  border-radius:6px 6px 3px 3px; background:var(--t03-cream-deep);
}
.t03 .bars .bar > i{
  position:absolute; inset:auto 0 0 0; border-radius:6px 6px 3px 3px;
  background:linear-gradient(180deg, #B3A5E8, #8E7BD4);
}
.t03 .bars .bar.hot > i{ background:linear-gradient(180deg, #8ED8BC, #4E9B80); }
.t03 .bar-labels{ display:flex; justify-content:space-between; margin-top:6px; padding:0 2px; }
.t03 .bar-labels span{ width:9.5%; text-align:center; font-size:9px; font-weight:700; color:var(--t03-ink-faint); }
.t03 .app-tabbar{
  display:flex; justify-content:space-around; align-items:center;
  background:rgba(255,255,255,.92);
  border-top:1px solid var(--t03-line);
  padding:12px 8px 22px;
}
.t03 .app-tabbar .tab{
  display:flex; flex-direction:column; align-items:center; gap:3px;
  font-size:9px; font-weight:700; color:#B4ACC2;
}
.t03 .app-tabbar .tab.active{ color:var(--t03-mint-deep); }

/* 플로팅 카드 */
.t03 .float-card{
  position:absolute; z-index:3;
  background:rgba(255,255,255,.92);
  backdrop-filter:blur(8px);
  border:1px solid rgba(255,255,255,.9);
  border-radius:20px; padding:14px 18px;
  box-shadow:var(--t03-shadow-md);
  display:flex; align-items:center; gap:12px;
}
.t03 .float-card .fc-ico{
  width:40px; height:40px; border-radius:14px;
  display:grid; place-items:center; flex-shrink:0;
}
.t03 .float-card b{ display:block; font-size:14px; font-weight:800; }
.t03 .float-card small{ font-size:11.5px; color:var(--t03-ink-soft); font-weight:600; }
.t03 .float-1{ top:82px; left:-28px; animation:t03FloatY 5s ease-in-out infinite .6s; }
.t03 .float-2{ bottom:120px; right:-34px; animation:t03FloatY 6s ease-in-out infinite 1.4s; }
@keyframes t03FloatY{
  0%,100%{ transform:translateY(0); }
  50%{ transform:translateY(-14px); }
}
@media (max-width:980px){
  .t03 .hero{ padding:40px 0 90px; }
  .t03 .hero-inner{ grid-template-columns:1fr; gap:64px; text-align:center; }
  .t03 .hero-sub{ margin-inline:auto; }
  .t03 .hero-actions, .t03 .hero-proof{ justify-content:center; }
  .t03 .hero-visual{ min-height:auto; }
  .t03 .float-1{ left:max(-10px, calc(50% - 280px)); }
  .t03 .float-2{ right:max(-10px, calc(50% - 280px)); }
}
@media (max-width:420px){
  .t03 .phone{ width:272px; height:560px; }
  .t03 .float-1{ left:-6px; top:60px; }
  .t03 .float-2{ right:-6px; bottom:90px; }
  .t03 .float-card{ padding:11px 14px; }
}

/* ---------- 3. 지표 스트립 ---------- */
.t03 .stats-strip{ position:relative; z-index:2; margin-top:-40px; }
.t03 .stats-card{
  background:var(--t03-white);
  border-radius:var(--t03-r-lg);
  box-shadow:var(--t03-shadow-md);
  border:1px solid var(--t03-line);
  display:grid; grid-template-columns:repeat(4,1fr);
  padding:36px 24px; gap:16px;
}
.t03 .stat{ text-align:center; padding:0 12px; }
.t03 .stat + .stat{ border-left:1px solid var(--t03-line); }
.t03 .stat .num{
  font-size:clamp(26px, 3vw, 36px); font-weight:800;
  letter-spacing:-0.02em;
  display:flex; align-items:baseline; justify-content:center; gap:2px;
}
.t03 .stat .num .unit{ font-size:.55em; font-weight:800; color:var(--t03-ink-soft); }
.t03 .stat .label{ margin-top:6px; font-size:13.5px; font-weight:600; color:var(--t03-ink-faint); }
.t03 .stat:nth-child(1) .num{ color:var(--t03-mint-deep); }
.t03 .stat:nth-child(2) .num{ color:var(--t03-lavender-deep); }
.t03 .stat:nth-child(3) .num{ color:var(--t03-peach-deep); }
.t03 .stat:nth-child(4) .num{ color:var(--t03-ink); }
@media (max-width:860px){
  .t03 .stats-card{ grid-template-columns:repeat(2,1fr); gap:28px 0; }
  .t03 .stat:nth-child(3){ border-left:0; }
}
@media (max-width:420px){
  .t03 .stats-card{ grid-template-columns:1fr 1fr; padding:28px 12px; }
}

/* ---------- 4. 벤토 그리드 ---------- */
.t03 .bento{
  display:grid;
  grid-template-columns:repeat(6, 1fr);
  grid-auto-rows:minmax(200px, auto);
  gap:20px;
}
.t03 .bento-card{
  border-radius:var(--t03-r-md);
  padding:32px;
  position:relative; overflow:hidden;
  border:1px solid rgba(44,39,52,.05);
  transition:transform .35s var(--t03-ease), box-shadow .35s;
  display:flex; flex-direction:column;
}
.t03 .bento-card:hover{ transform:translateY(-6px); box-shadow:var(--t03-shadow-md); }
.t03 .bento-card h3{
  font-size:clamp(19px, 2vw, 23px); font-weight:800;
  letter-spacing:-0.02em; line-height:1.35;
}
.t03 .bento-card p{
  margin-top:10px; font-size:15px; color:var(--t03-ink-soft); line-height:1.7;
  max-width:420px;
}
.t03 .bento-ico{
  width:52px; height:52px; border-radius:18px;
  background:var(--t03-white);
  box-shadow:var(--t03-shadow-sm);
  display:grid; place-items:center;
  margin-bottom:20px;
}
.t03 .b-span-4{ grid-column:span 4; }
.t03 .b-span-3{ grid-column:span 3; }
.t03 .b-span-2{ grid-column:span 2; }
.t03 .b-row-2{ grid-row:span 2; }
.t03 .bg-mint{ background:linear-gradient(150deg, var(--t03-mint-soft), var(--t03-mint)); }
.t03 .bg-lav{ background:linear-gradient(150deg, var(--t03-lavender-soft), var(--t03-lavender)); }
.t03 .bg-peach{ background:linear-gradient(150deg, var(--t03-peach-soft), var(--t03-peach)); }
.t03 .bg-cream{ background:linear-gradient(150deg, var(--t03-white), var(--t03-cream-deep)); }
.t03 .demo-checks{ margin-top:auto; padding-top:24px; display:flex; flex-direction:column; gap:10px; }
.t03 .demo-check{
  display:flex; align-items:center; gap:12px;
  background:rgba(255,255,255,.85);
  border-radius:14px; padding:11px 16px;
  font-size:13.5px; font-weight:700;
  box-shadow:0 3px 10px rgba(44,39,52,.05);
  transition:transform .3s var(--t03-ease);
}
.t03 .bento-card:hover .demo-check:nth-child(1){ transform:translateX(6px); }
.t03 .bento-card:hover .demo-check:nth-child(2){ transform:translateX(12px); }
.t03 .demo-check .c{
  width:22px; height:22px; border-radius:50%; flex-shrink:0;
  display:grid; place-items:center;
  background:var(--t03-mint-btn);
}
.t03 .demo-check.pending .c{ background:transparent; border:2px solid #CFC8DD; }
.t03 .demo-check.pending{ color:var(--t03-ink-faint); }
.t03 .demo-ring{
  margin:auto auto 0; padding-top:16px;
  position:relative; width:150px; height:150px;
}
.t03 .demo-ring svg{ transform:rotate(-90deg); }
.t03 .demo-ring .ring-txt{
  position:absolute; inset:0;
  display:flex; flex-direction:column; align-items:center; justify-content:center;
}
.t03 .demo-ring .ring-txt b{ font-size:30px; font-weight:800; color:var(--t03-lavender-deep); line-height:1.1; }
.t03 .demo-ring .ring-txt small{ font-size:12px; font-weight:700; color:var(--t03-ink-soft); }
.t03 .demo-notif{
  margin-top:auto;
  background:rgba(255,255,255,.9);
  border-radius:18px; padding:14px 16px;
  display:flex; gap:12px; align-items:flex-start;
  box-shadow:0 6px 18px rgba(44,39,52,.08);
  transition:transform .35s var(--t03-ease);
}
.t03 .bento-card:hover .demo-notif{ transform:translateY(-5px) rotate(-1deg); }
.t03 .demo-notif .n-ico{
  width:36px; height:36px; border-radius:11px; flex-shrink:0;
  background:linear-gradient(135deg, var(--t03-mint), var(--t03-lavender));
  display:grid; place-items:center;
}
.t03 .demo-notif b{ font-size:13px; font-weight:800; display:block; }
.t03 .demo-notif small{ font-size:12px; color:var(--t03-ink-soft); line-height:1.5; display:block; }
.t03 .demo-notif .n-time{ margin-left:auto; font-size:10.5px; color:var(--t03-ink-faint); font-weight:600; flex-shrink:0; }
.t03 .demo-grass{
  margin-top:auto; padding-top:22px;
  display:grid; grid-template-columns:repeat(14, 1fr); gap:5px;
}
.t03 .demo-grass i{ aspect-ratio:1; border-radius:5px; background:rgba(255,255,255,.75); }
.t03 .demo-grass i.g1{ background:#DCEFE7; }
.t03 .demo-grass i.g2{ background:#A5DCC5; }
.t03 .demo-grass i.g3{ background:#5FAE92; }
.t03 .demo-grass i.g4{ background:#35705E; }
.t03 .demo-widget{
  margin-top:auto; align-self:center;
  width:min(200px, 100%);
  background:rgba(255,255,255,.92);
  border-radius:22px; padding:16px;
  box-shadow:0 10px 26px rgba(44,39,52,.10);
  transition:transform .35s var(--t03-ease);
}
.t03 .bento-card:hover .demo-widget{ transform:scale(1.04) rotate(1.5deg); }
.t03 .demo-widget .w-head{ display:flex; justify-content:space-between; align-items:center; }
.t03 .demo-widget .w-head b{ font-size:12.5px; font-weight:800; }
.t03 .demo-widget .w-head small{ font-size:10px; color:var(--t03-ink-faint); font-weight:700; }
.t03 .demo-widget .dots{ display:flex; gap:6px; margin-top:12px; flex-wrap:wrap; }
.t03 .demo-widget .dots i{
  width:24px; height:24px; border-radius:50%;
  background:var(--t03-cream-deep);
  display:grid; place-items:center;
}
.t03 .demo-widget .dots i.on{ background:var(--t03-mint); }
@media (max-width:960px){
  .t03 .b-span-4, .t03 .b-span-3, .t03 .b-span-2{ grid-column:span 6; }
  .t03 .b-row-2{ grid-row:auto; }
  .t03 .bento{ grid-auto-rows:auto; }
  .t03 .bento-card{ padding:28px 24px; }
}

/* ---------- 5. 사용 방법 ---------- */
.t03 .how{ background:linear-gradient(180deg, var(--t03-cream) 0%, var(--t03-lavender-soft) 100%); }
.t03 .how-grid{ display:grid; grid-template-columns:repeat(3,1fr); gap:24px; }
.t03 .how-card{
  background:var(--t03-white);
  border-radius:var(--t03-r-md);
  padding:36px 30px;
  border:1px solid var(--t03-line);
  position:relative;
  transition:transform .35s var(--t03-ease), box-shadow .35s;
}
.t03 .how-card:hover{ transform:translateY(-6px); box-shadow:var(--t03-shadow-md); }
.t03 .how-step{
  font-family:var(--t03-font-display);
  font-size:15px; color:var(--t03-white);
  width:44px; height:44px; border-radius:16px;
  display:grid; place-items:center;
  margin-bottom:22px;
}
.t03 .how-card:nth-child(1) .how-step{ background:var(--t03-mint-btn); }
.t03 .how-card:nth-child(2) .how-step{ background:#7A66C2; }
.t03 .how-card:nth-child(3) .how-step{ background:#DE8155; }
.t03 .how-card h3{ font-size:20px; font-weight:800; letter-spacing:-.02em; }
.t03 .how-card p{ margin-top:10px; font-size:14.5px; color:var(--t03-ink-soft); line-height:1.7; }
.t03 .how-arrow{ position:absolute; top:44%; right:-22px; z-index:2; color:#B9AEDB; }
@media (max-width:860px){
  .t03 .how-grid{ grid-template-columns:1fr; }
  .t03 .how-arrow{ display:none; }
}

/* ---------- 6. 후기 ---------- */
.t03 .reviews-grid{ display:grid; grid-template-columns:repeat(3,1fr); gap:22px; }
.t03 .review-card{
  border-radius:var(--t03-r-md);
  padding:32px 28px;
  display:flex; flex-direction:column; gap:16px;
  border:1px solid rgba(44,39,52,.05);
  transition:transform .35s var(--t03-ease), box-shadow .35s;
}
.t03 .review-card:hover{ transform:translateY(-6px) rotate(-.4deg); box-shadow:var(--t03-shadow-md); }
.t03 .review-card:nth-child(1){ background:var(--t03-mint-soft); }
.t03 .review-card:nth-child(2){ background:var(--t03-lavender-soft); }
.t03 .review-card:nth-child(3){ background:var(--t03-peach-soft); }
.t03 .review-stars{ color:#E89B2C; font-size:15px; letter-spacing:3px; }
.t03 .review-body{ font-size:15.5px; line-height:1.75; color:var(--t03-ink); flex:1; }
.t03 .review-body b{ font-weight:800; }
.t03 .reviewer{ display:flex; align-items:center; gap:12px; }
.t03 .reviewer .avatar{
  width:44px; height:44px; border-radius:50%;
  display:grid; place-items:center;
  color:var(--t03-white); font-weight:800; font-size:15px;
}
.t03 .reviewer .who b{ display:block; font-size:14.5px; font-weight:800; }
.t03 .reviewer .who small{ font-size:12.5px; color:var(--t03-ink-soft); font-weight:600; }
@media (max-width:900px){
  .t03 .reviews-grid{ grid-template-columns:1fr; max-width:560px; margin-inline:auto; }
}

/* ---------- 7. 가격 ---------- */
.t03 .pricing-grid{
  display:grid; grid-template-columns:repeat(2, minmax(0,440px)); gap:24px;
  justify-content:center;
}
.t03 .price-card{
  background:var(--t03-white);
  border-radius:var(--t03-r-lg);
  border:1.5px solid var(--t03-line);
  padding:44px 38px;
  display:flex; flex-direction:column;
  transition:transform .35s var(--t03-ease), box-shadow .35s;
  position:relative; overflow:hidden;
}
.t03 .price-card:hover{ transform:translateY(-6px); box-shadow:var(--t03-shadow-md); }
.t03 .price-card.featured{
  background:linear-gradient(var(--t03-white), var(--t03-white)) padding-box,
             linear-gradient(135deg, var(--t03-mint), var(--t03-lavender), var(--t03-peach)) border-box;
  border:2.5px solid transparent;
  box-shadow:var(--t03-shadow-md);
}
.t03 .price-tag{
  position:absolute; top:24px; right:24px;
  background:linear-gradient(120deg, var(--t03-mint-btn), #7A66C2);
  color:var(--t03-white); font-size:12px; font-weight:800;
  padding:7px 15px; border-radius:999px;
}
.t03 .plan-name{ font-size:16px; font-weight:800; color:var(--t03-ink-soft); }
.t03 .plan-price{ margin-top:12px; display:flex; align-items:baseline; gap:6px; flex-wrap:wrap; }
.t03 .plan-price b{ font-size:44px; font-weight:800; letter-spacing:-.03em; }
.t03 .plan-price span{ font-size:15px; font-weight:600; color:var(--t03-ink-faint); }
.t03 .plan-desc{ margin-top:8px; font-size:14.5px; color:var(--t03-ink-soft); }
.t03 .plan-list{ margin:28px 0 32px; display:flex; flex-direction:column; gap:13px; flex:1; }
.t03 .plan-list li{
  display:flex; align-items:flex-start; gap:11px;
  font-size:15px; font-weight:600; color:var(--t03-ink);
}
.t03 .plan-list li.dim{ color:var(--t03-ink-faint); }
.t03 .plan-list .tick{
  width:22px; height:22px; border-radius:50%; flex-shrink:0;
  display:grid; place-items:center; margin-top:1px;
  background:var(--t03-mint-soft);
}
.t03 .plan-list li.dim .tick{ background:var(--t03-cream-deep); }
.t03 .btn-plan{
  width:100%; text-align:center;
  padding:16px; border-radius:18px;
  font-size:16px; font-weight:800;
  transition:transform .25s var(--t03-ease), box-shadow .25s, background .25s;
}
.t03 .btn-plan.solid{ background:var(--t03-ink); color:var(--t03-white); }
.t03 .btn-plan.solid:hover{ background:var(--t03-mint-btn); transform:translateY(-2px); box-shadow:var(--t03-shadow-md); }
.t03 .btn-plan.line{ background:var(--t03-cream); color:var(--t03-ink); border:1.5px solid var(--t03-line); }
.t03 .btn-plan.line:hover{ border-color:var(--t03-lavender); transform:translateY(-2px); box-shadow:var(--t03-shadow-sm); }
.t03 .pricing-note{ text-align:center; margin-top:28px; font-size:13.5px; color:var(--t03-ink-faint); }
@media (max-width:820px){
  .t03 .pricing-grid{ grid-template-columns:minmax(0,480px); }
}

/* ---------- 8. 다운로드 CTA ---------- */
.t03 .download{
  position:relative; overflow:hidden;
  background:linear-gradient(135deg, var(--t03-mint) 0%, var(--t03-lavender) 55%, var(--t03-peach) 110%);
  border-radius:var(--t03-r-xl);
  padding:clamp(48px, 7vw, 88px) clamp(28px, 6vw, 80px);
  text-align:center;
}
.t03 .download::before, .t03 .download::after{
  content:""; position:absolute; border-radius:50%;
  background:rgba(255,255,255,.35); filter:blur(4px);
}
.t03 .download::before{ width:220px; height:220px; top:-80px; left:-60px; }
.t03 .download::after{ width:300px; height:300px; bottom:-140px; right:-90px; }
.t03 .download h2{
  position:relative; z-index:1;
  font-size:clamp(28px, 4.4vw, 46px); font-weight:800;
  letter-spacing:-.02em; line-height:1.3; color:#26313B;
}
.t03 .download h2 .disp{ font-family:var(--t03-font-display); font-weight:400; }
.t03 .download > p, .t03 .download .download-qr-note{
  position:relative; z-index:1;
}
.t03 .download > p{
  margin:18px auto 0; max-width:480px;
  font-size:clamp(15px, 1.7vw, 17.5px); color:#3A4450; font-weight:500;
}
.t03 .store-buttons{
  position:relative; z-index:1;
  display:flex; justify-content:center; gap:16px; flex-wrap:wrap;
  margin-top:40px;
}
.t03 .store-btn{
  display:inline-flex; align-items:center; gap:13px;
  background:#1E1926; color:var(--t03-white);
  border-radius:18px;
  padding:13px 26px 13px 20px;
  transition:transform .25s var(--t03-ease), box-shadow .25s;
  text-align:left;
}
.t03 .store-btn:hover{ transform:translateY(-4px); box-shadow:0 18px 40px rgba(30,25,38,.35); }
.t03 .store-btn small{ display:block; font-size:11px; font-weight:500; opacity:.75; letter-spacing:.02em; }
.t03 .store-btn b{ display:block; font-size:18px; font-weight:700; letter-spacing:-.01em; line-height:1.25; }
.t03 .download-qr-note{ margin-top:24px; font-size:13px; color:#3A4450; font-weight:600; }

/* ---------- 9. FAQ ---------- */
.t03 .faq-list{ max-width:760px; margin-inline:auto; display:flex; flex-direction:column; gap:14px; }
.t03 .faq-item{
  background:var(--t03-white);
  border:1px solid var(--t03-line);
  border-radius:var(--t03-r-sm);
  overflow:hidden;
  transition:box-shadow .3s, border-color .3s;
}
.t03 .faq-item.is-open{ border-color:var(--t03-lavender); box-shadow:var(--t03-shadow-sm); }
.t03 .faq-q{
  width:100%; display:flex; align-items:center; justify-content:space-between; gap:16px;
  padding:22px 26px;
  font-size:16.5px; font-weight:800; text-align:left;
  letter-spacing:-.01em;
}
.t03 .faq-q .q-mark{
  font-family:var(--t03-font-display); color:var(--t03-lavender-deep);
  margin-right:4px;
}
.t03 .faq-icon{
  width:32px; height:32px; border-radius:50%; flex-shrink:0;
  background:var(--t03-lavender-soft);
  display:grid; place-items:center;
  transition:transform .35s var(--t03-ease), background .3s;
}
.t03 .faq-item.is-open .faq-icon{ transform:rotate(45deg); background:var(--t03-lavender); }
.t03 .faq-a{
  display:grid; grid-template-rows:0fr;
  transition:grid-template-rows .45s var(--t03-ease);
}
.t03 .faq-item.is-open .faq-a{ grid-template-rows:1fr; }
.t03 .faq-a-clip{ overflow:hidden; min-height:0; }
.t03 .faq-a-inner{
  padding:0 26px 24px;
  font-size:15px; line-height:1.8; color:var(--t03-ink-soft);
}
.t03 .faq-a-inner b{ color:var(--t03-ink); font-weight:800; }

/* ---------- 10. 뉴스레터 ---------- */
.t03 .newsletter-card{
  background:var(--t03-white);
  border-radius:var(--t03-r-lg);
  border:1px solid var(--t03-line);
  box-shadow:var(--t03-shadow-sm);
  padding:clamp(36px, 5vw, 60px);
  display:grid; grid-template-columns:1.1fr .9fr; gap:40px; align-items:center;
}
.t03 .newsletter-card h2{
  font-size:clamp(24px, 3vw, 32px); font-weight:800; letter-spacing:-.02em; line-height:1.35;
}
.t03 .newsletter-card h2 span{ color:var(--t03-mint-deep); }
.t03 .newsletter-card > div > p{ margin-top:12px; font-size:15px; color:var(--t03-ink-soft); line-height:1.7; }
.t03 .newsletter-form{ display:flex; gap:10px; position:relative; }
.t03 .newsletter-form input{
  flex:1; min-width:0;
  border:1.5px solid var(--t03-line);
  background:var(--t03-cream);
  border-radius:16px;
  padding:15px 20px;
  font-size:15px;
  color:var(--t03-ink);
  transition:border-color .25s, box-shadow .25s;
}
.t03 .newsletter-form input:focus{
  outline:none; border-color:var(--t03-mint-btn);
  box-shadow:0 0 0 4px rgba(53,112,94,.12);
}
.t03 .newsletter-form button{
  background:var(--t03-ink); color:var(--t03-white);
  border-radius:16px; padding:15px 26px;
  font-size:15px; font-weight:800; flex-shrink:0;
  transition:background .25s, transform .25s var(--t03-ease);
}
.t03 .newsletter-form button:hover{ background:var(--t03-mint-btn); transform:translateY(-2px); }
.t03 .newsletter-msg{
  margin-top:12px; font-size:13.5px; font-weight:700;
  color:var(--t03-mint-deep); min-height:20px;
}
.t03 .newsletter-msg.is-error{ color:#B4482F; }
.t03 .newsletter-privacy{ margin-top:6px; font-size:12px; color:var(--t03-ink-faint); }
@media (max-width:820px){
  .t03 .newsletter-card{ grid-template-columns:1fr; gap:28px; }
}
@media (max-width:480px){
  .t03 .newsletter-form{ flex-direction:column; }
}

/* ---------- 11. 푸터 ---------- */
.t03 .footer{
  background:#221D2A; color:#B9B2C6;
  padding:72px 0 40px; margin-top:110px;
}
.t03 .footer-grid{ display:grid; grid-template-columns:1.4fr 1fr 1fr 1fr; gap:40px; }
.t03 .footer .logo{ color:var(--t03-white); }
.t03 .footer-desc{ margin-top:18px; font-size:14px; line-height:1.75; max-width:280px; }
.t03 .footer h4{ font-size:14px; font-weight:800; color:var(--t03-white); margin-bottom:18px; letter-spacing:.02em; }
.t03 .footer-col li{ margin-bottom:12px; }
.t03 .footer-col a{ font-size:14px; transition:color .2s; }
.t03 .footer-col a:hover{ color:var(--t03-mint); }
.t03 .footer-social{ display:flex; gap:10px; margin-top:24px; }
.t03 .footer-social a{
  width:40px; height:40px; border-radius:13px;
  background:rgba(255,255,255,.08);
  display:grid; place-items:center;
  transition:background .25s, transform .25s var(--t03-ease);
}
.t03 .footer-social a:hover{ background:var(--t03-mint-btn); transform:translateY(-3px); }
.t03 .footer-bottom{
  margin-top:56px; padding-top:28px;
  border-top:1px solid rgba(255,255,255,.1);
  display:flex; justify-content:space-between; align-items:center; gap:16px; flex-wrap:wrap;
  font-size:12.5px; color:#8A8399;
}
.t03 .footer-bottom .legal{ display:flex; gap:20px; }
.t03 .footer-bottom .legal a:hover{ color:var(--t03-mint); }
@media (max-width:860px){
  .t03 .footer-grid{ grid-template-columns:1fr 1fr; }
}
@media (max-width:480px){
  .t03 .footer-grid{ grid-template-columns:1fr; gap:32px; }
}

/* ---------- 12. 모션 접근성 ---------- */
@media (prefers-reduced-motion: reduce){
  .t03 *, .t03 *::before, .t03 *::after{
    animation-duration:.01ms !important;
    animation-iteration-count:1 !important;
    transition-duration:.01ms !important;
  }
  .t03 .reveal{ opacity:1; transform:none; }
}
`;
