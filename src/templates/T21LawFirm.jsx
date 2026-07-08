// 템플릿: 법무법인 정헌(法務法人 正憲) — 로펌/법률사무소 랜딩페이지 · 메인 컬러: 차콜 #1a1a1e + 버건디 #7a1f2b
import { useEffect, useRef, useState } from 'react';

export const meta = {
  id: '21',
  name: '프리미엄 로펌',
  brand: '법무법인 정헌',
  category: '전문 서비스',
  color: 'linear-gradient(135deg, #1a1a1e 0%, #33333b 45%, #7a1f2b 100%)',
  concept: '차콜과 버건디, 세리프 격자 위에 세운 권위와 신뢰의 로펌 랜딩',
};

/* ------------------------------------------------------------------
   정적 데이터
------------------------------------------------------------------- */
const NAV_LINKS = [
  { href: '#t21-practice', label: '업무분야', en: 'Practice' },
  { href: '#t21-record', label: '승소실적', en: 'Records' },
  { href: '#t21-people', label: '구성원', en: 'People' },
  { href: '#t21-process', label: '진행절차', en: 'Process' },
  { href: '#t21-faq', label: '자주 묻는 질문', en: 'FAQ' },
];

const PRACTICES = [
  {
    num: '01 / CORPORATE',
    title: '기업법무',
    en: 'Corporate & M&A',
    icon: (
      <svg className="practice-icon" viewBox="0 0 44 44" fill="none" stroke="currentColor" strokeWidth="1.3" aria-hidden="true">
        <rect x="8" y="14" width="28" height="24" />
        <path d="M14 14V8h16v6M14 22h4M14 28h4M26 22h4M26 28h4M19 38v-6h6v6" />
      </svg>
    ),
    desc: '설립부터 상장, 인수합병, 지배구조 개편까지 기업의 전 생애주기를 자문합니다. 연간 320여 개 기업의 사외 법무팀 역할을 수행하며, 코스닥 상장사 M&A 자문 누적 거래액 4조 원을 기록했습니다.',
    tags: ['M&A · 투자계약', '주주간 분쟁', '공정거래', '사내규정·컴플라이언스'],
    delay: '',
  },
  {
    num: '02 / LITIGATION',
    title: '민사·상사 송무',
    en: 'Civil Litigation',
    icon: (
      <svg className="practice-icon" viewBox="0 0 44 44" fill="none" stroke="currentColor" strokeWidth="1.3" aria-hidden="true">
        <path d="M22 6v32M12 12h20M12 12l-6 12h12l-6-12ZM32 12l-6 12h12l-6-12ZM14 38h16" />
      </svg>
    ),
    desc: "건설·부동산, 손해배상, 계약 분쟁 등 민사 전 영역을 다룹니다. 1심에서 대법원까지 같은 팀이 사건을 끝까지 책임지는 '전담 변호사 원칙'으로, 상급심 파기환송률 업계 최상위권을 유지하고 있습니다.",
    tags: ['건설·부동산 분쟁', '손해배상', '가처분·보전처분', '강제집행·회수'],
    delay: 'reveal-d1',
  },
  {
    num: '03 / CRIMINAL',
    title: '형사 대응',
    en: 'Criminal Defense',
    icon: (
      <svg className="practice-icon" viewBox="0 0 44 44" fill="none" stroke="currentColor" strokeWidth="1.3" aria-hidden="true">
        <path d="M22 5 8 11v10c0 9 6 15.5 14 18 8-2.5 14-9 14-18V11L22 5Z" />
        <path d="M16 22l4.5 4.5L29 18" />
      </svg>
    ),
    desc: '검사장·부장검사 출신 변호사가 이끄는 형사팀이 수사 개시 단계부터 개입합니다. 압수수색·소환조사 대응, 구속 심사, 공판까지 24시간 긴급 핫라인을 운영하며 최근 3년 구속영장 기각률 78%를 기록했습니다.',
    tags: ['기업·경제 형사', '압수수색 대응', '구속영장 심사', '고소·고발 대리'],
    delay: 'reveal-d1',
  },
  {
    num: '04 / TAX',
    title: '조세·행정',
    en: 'Tax & Administrative',
    icon: (
      <svg className="practice-icon" viewBox="0 0 44 44" fill="none" stroke="currentColor" strokeWidth="1.3" aria-hidden="true">
        <rect x="9" y="7" width="26" height="30" />
        <path d="M15 15h14M15 21h14M15 27h7M26 25l3 3 5-6" />
      </svg>
    ),
    desc: '국세청 국제조세 과장 출신 전문위원과 조세 전문 변호사가 세무조사 대응, 불복 심판, 조세소송을 원스톱으로 수행합니다. 최근 5년 조세불복 인용액 누적 2,140억 원을 환급·감액시켰습니다.',
    tags: ['세무조사 입회', '조세심판·소송', '상속·증여 설계', '행정처분 취소'],
    delay: 'reveal-d2',
  },
];

const STATS = [
  { target: 12400, comma: true, decimal: 0, unit: '건+', label: '누적 수임 사건', sub: '1994년 설립 이후 민사·형사·조세·기업자문 전 분야 합산' },
  { target: 91.4, comma: false, decimal: 1, unit: '%', label: '본안사건 승소율', sub: '최근 5년(2021–2025) 종결 본안사건 기준, 일부승소 포함' },
  { target: 2140, comma: true, decimal: 0, unit: '억 원', label: '조세불복 인용 금액', sub: '최근 5년 심판·소송을 통한 환급 및 감액 결정 합산' },
  { target: 320, comma: true, decimal: 0, unit: '개사', label: '연간 자문 기업', sub: '상장사 41개사 포함, 연간 고문계약 유지 기업 수' },
];

const PEOPLE = [
  {
    mono: '鄭', monoClass: 'mono-a', roleEn: 'Managing Partner',
    name: '정민헌', title: '대표변호사', role: '기업법무 · M&A 총괄',
    career: ['사법연수원 24기 · 서울대 법학과', '前 서울중앙지방법원 부장판사', '코스닥 상장사 M&A 자문 87건 수행', '대한변호사협회 인증 기업법무 전문'],
    delay: '',
  },
  {
    mono: '徐', monoClass: 'mono-b', roleEn: 'Senior Partner',
    name: '서지원', title: '파트너변호사', role: '형사 대응팀 팀장',
    career: ['사법연수원 29기 · 고려대 법학과', '前 서울중앙지검 특수부 부장검사', '구속영장 기각률 78% (최근 3년)', '기업 경제범죄·압수수색 대응 전문'],
    delay: 'reveal-d1',
  },
  {
    mono: '韓', monoClass: 'mono-c', roleEn: 'Partner',
    name: '한도윤', title: '파트너변호사', role: '민사·건설 송무팀 팀장',
    career: ['사법연수원 33기 · 연세대 법학과', '건설·부동산 분쟁 승소 판결 410건', '대한상사중재원 중재인', '서울지방변호사회 건설분쟁 강의'],
    delay: 'reveal-d2',
  },
  {
    mono: '李', monoClass: 'mono-d', roleEn: 'Partner',
    name: '이세라', title: '파트너변호사', role: '조세·행정팀 팀장',
    career: ['변호사시험 2회 · 서울대 경제학과', '공인회계사(KICPA) 동시 보유', '조세심판 인용액 누적 2,140억 원', '기획재정부 세제발전심의위원 역임'],
    delay: 'reveal-d3',
  },
];

const STEPS = [
  {
    no: '01', title: '초기 상담 및 쟁점 진단', en: 'Consultation',
    body: <>전화·방문·화상으로 30분 무료 초기 상담을 진행합니다. 이 단계에서 <b>수임 가능성과 예상 쟁점, 대략적인 비용 범위</b>를 솔직하게 말씀드립니다. 승산이 낮은 사건은 낮다고 말씀드리는 것이 정헌의 원칙입니다.</>,
  },
  {
    no: '02', title: '기록 검토 및 전략 설계', en: 'Case Review',
    body: <>수임 확정 후 담당팀이 계약서·등기·수사기록 등 <b>전체 기록을 정밀 검토</b>하고, 유사 판례 분석을 거쳐 승소 시나리오와 리스크를 담은 <b>사건 전략보고서</b>를 14일 이내 서면으로 제공합니다.</>,
  },
  {
    no: '03', title: '절차 수행 및 변론', en: 'Litigation',
    body: <>소장·답변서·준비서면은 모두 <b>파트너 변호사 포함 3인 교차 검토</b> 후 제출합니다. 모든 기일에는 사건을 아는 담당 변호사가 직접 출석하며, 복대리 출석은 사전 동의 없이는 하지 않습니다.</>,
  },
  {
    no: '04', title: '진행 상황 정기 보고', en: 'Reporting',
    body: <>기일 결과는 <b>당일 유선, 3영업일 내 서면</b>으로 보고합니다. 전용 의뢰인 포털에서 제출 서면과 재판 일정, 비용 내역을 언제든 확인할 수 있습니다.</>,
  },
  {
    no: '05', title: '종결 및 사후 집행', en: 'Enforcement',
    body: <>판결은 받는 것보다 <b>집행하는 것</b>이 중요합니다. 승소 후 강제집행·채권회수까지 지원하고, 종결 후 6개월간 관련 후속 분쟁에 대해 무상 자문을 제공합니다.</>,
  },
];

const VOICES = [
  {
    quote: '상장 직전에 터진 주주간 분쟁으로 회사가 흔들렸습니다. 첫 미팅에서 "이 조항 때문에 질 수 있다"고 약점부터 짚어주더군요. 그 솔직함을 믿었고, 결국 조정으로 상장 일정을 지켜냈습니다.',
    who: '김 O 진 대표', what: '코스닥 상장 제조기업 · 주주간 분쟁 조정 성립', tag: '기업법무', delay: '',
  },
  {
    quote: '새벽에 압수수색이 들어왔을 때 핫라인으로 전화했더니 40분 만에 변호사 두 분이 현장에 도착했습니다. 조사 내내 옆을 지켜줬고, 영장 심사에서 기각을 받아냈습니다. 그날의 40분을 잊지 못합니다.',
    who: '박 O 수 이사', what: '중견 건설사 임원 · 구속영장 기각', tag: '형사 대응', delay: 'reveal-d1',
  },
  {
    quote: '세무조사로 87억 추징 예고를 받고 세 곳을 상담했는데, 정헌만 유일하게 계산 근거의 오류를 구체적으로 짚었습니다. 심판원에서 74억이 취소됐습니다. 수임료가 아깝지 않은 유일한 경험이었습니다.',
    who: '최 O 원 대표', what: '물류기업 · 조세심판 일부인용(74억 원 취소)', tag: '조세·행정', delay: 'reveal-d2',
  },
];

const FAQS = [
  {
    q: '상담 비용은 얼마인가요? 상담만 받고 수임하지 않아도 되나요?',
    a: <>초기 상담 30분은 <b>무료</b>이며, 이후 심층 상담은 30분당 11만 원(부가세 포함)입니다. 심층 상담 후 수임 계약을 체결하시면 상담료 전액을 수임료에서 공제합니다. 상담만 받고 수임하지 않으셔도 전혀 무방하며, 수임을 권유하는 연락을 반복하지 않습니다.</>,
  },
  {
    q: '수임료는 어떻게 정해지나요? 성공보수만으로 진행할 수 있나요?',
    a: <>수임료는 사건의 난이도, 소가(소송 목적의 값), 예상 절차를 기준으로 <b>착수금 + 성공보수</b> 구조로 산정하며, 계약 전에 서면 견적으로 총비용 범위를 안내합니다. 민사사건 중 채권 회수 가능성이 명확한 일부 유형은 착수금을 낮춘 성공보수 중심 구조도 협의 가능합니다. 다만 형사사건의 성공보수 약정은 판례상 무효이므로 착수금 체계로만 진행합니다.</>,
  },
  {
    q: '지방 거주자인데 사건을 맡길 수 있나요?',
    a: <>가능합니다. 상담과 진행 보고는 <b>화상회의와 의뢰인 포털</b>로 진행할 수 있어 방문 없이도 사건 수행에 지장이 없습니다. 전국 법원 기일에는 담당 변호사가 직접 출석하며, 출장 비용 기준은 계약 시 서면으로 명시합니다.</>,
  },
  {
    q: '새벽에 압수수색이나 체포가 발생하면 어떻게 연락하나요?',
    a: <>형사 긴급 핫라인 <b>010-4200-2494</b>는 365일 24시간 운영됩니다. 전화 연결 즉시 당직 변호사가 전화로 대응 요령을 안내하고, 서울·수도권은 통상 1시간 이내 현장에 도착합니다. 압수수색 시에는 <b>영장 범위 확인과 참여권 행사</b>가 결과를 좌우하므로, 집행이 시작되면 서명·진술 전에 반드시 먼저 연락해 주세요.</>,
  },
  {
    q: '사건 진행 상황은 어떻게 확인할 수 있나요?',
    a: <>모든 기일 결과는 당일 유선으로, 3영업일 이내 서면으로 보고합니다. 또한 의뢰인 전용 포털에서 <b>제출 서면 전문, 다음 기일, 비용 정산 내역</b>을 실시간으로 확인할 수 있습니다. 담당 변호사의 직통 연락처를 계약 시 제공하며, "사무장하고만 통화된다"는 일은 없습니다.</>,
  },
  {
    q: '상담 내용이 상대방이나 외부에 알려질 위험은 없나요?',
    a: <>변호사는 <b>변호사법 제26조</b>에 따라 직무상 알게 된 비밀을 누설할 수 없으며, 이는 상담만 하고 수임하지 않은 경우에도 동일하게 적용됩니다. 아울러 정헌은 상담 전 단계에서 상대방 당사자의 기존 수임 여부를 확인하는 <b>이해충돌 검토 절차</b>를 거치므로, 같은 사건의 양쪽 당사자를 상담하는 일은 발생하지 않습니다.</>,
  },
];

/* ------------------------------------------------------------------
   유틸
------------------------------------------------------------------- */
function formatNum(v, decimals, comma) {
  let s = decimals > 0 ? v.toFixed(decimals) : Math.round(v).toString();
  if (comma) {
    const parts = s.split('.');
    parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    s = parts.join('.');
  }
  return s;
}

const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ------------------------------------------------------------------
   컴포넌트
------------------------------------------------------------------- */
export default function T21LawFirm() {
  const rootRef = useRef(null);
  const [scrolled, setScrolled] = useState(false);
  const [showTop, setShowTop] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState(-1);
  const [submitted, setSubmitted] = useState(false);
  const successRef = useRef(null);
  const formRef = useRef(null);

  /* 헤더 스크롤 상태 & 맨 위로 버튼 */
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY || document.documentElement.scrollTop;
      setScrolled(y > 24);
      setShowTop(y > 700);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  /* 스크롤 등장 애니메이션 (IntersectionObserver) */
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;
    const els = root.querySelectorAll('.reveal');
    if (prefersReducedMotion() || !('IntersectionObserver' in window)) {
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

  /* 실적 수치 카운트업 */
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;
    const counters = root.querySelectorAll('.count');
    const rafIds = new Set();

    const animate = (el) => {
      const target = parseFloat(el.getAttribute('data-target'));
      const decimals = parseInt(el.getAttribute('data-decimal') || '0', 10);
      const comma = el.getAttribute('data-comma') === '1';
      if (prefersReducedMotion()) {
        el.textContent = formatNum(target, decimals, comma);
        return;
      }
      const duration = 1800;
      let start = null;
      const tick = (ts) => {
        if (!start) start = ts;
        const p = Math.min((ts - start) / duration, 1);
        const eased = 1 - Math.pow(1 - p, 3); /* easeOutCubic */
        el.textContent = formatNum(target * eased, decimals, comma);
        if (p < 1) rafIds.add(requestAnimationFrame(tick));
        else el.textContent = formatNum(target, decimals, comma);
      };
      rafIds.add(requestAnimationFrame(tick));
    };

    if (!('IntersectionObserver' in window)) {
      counters.forEach(animate);
      return undefined;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animate(entry.target);
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.4 },
    );
    counters.forEach((el) => io.observe(el));
    return () => {
      io.disconnect();
      rafIds.forEach((id) => cancelAnimationFrame(id));
    };
  }, []);

  /* ESC로 모바일 메뉴 닫기 */
  useEffect(() => {
    if (!menuOpen) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  /* 부드러운 앵커 스크롤 (헤더 높이 보정) */
  const goTo = (e, href) => {
    e.preventDefault();
    setMenuOpen(false);
    const target = document.querySelector(href);
    if (!target) return;
    const top = target.getBoundingClientRect().top + window.scrollY - 75;
    window.scrollTo({ top, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
  };

  const scrollTop = () => {
    window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
  };

  /* 상담 폼 (데모 제출) */
  const onSubmit = (e) => {
    e.preventDefault();
    const form = e.target;
    const fields = ['name', 'phone', 'area', 'message'].map((n) => form.elements[n]);
    let firstInvalid = null;
    fields.forEach((f) => {
      f.style.borderColor = '';
      if (!f.value || !f.value.trim()) {
        f.style.borderColor = 'var(--burgundy-light)';
        if (!firstInvalid) firstInvalid = f;
      }
    });
    const agree = form.elements.agree;
    if (!agree.checked && !firstInvalid) firstInvalid = agree;
    if (firstInvalid) {
      firstInvalid.focus();
      if (firstInvalid === agree) {
        window.alert('개인정보 수집·이용에 동의해 주셔야 상담 신청이 가능합니다.');
      }
      return;
    }
    setSubmitted(true);
    form.reset();
    requestAnimationFrame(() => {
      if (successRef.current) {
        successRef.current.scrollIntoView({
          behavior: prefersReducedMotion() ? 'auto' : 'smooth',
          block: 'center',
        });
      }
    });
  };

  return (
    <div className="t21" ref={rootRef} id="t21-top">
      <style>{`
        /* ============================================================
           0. 폰트 & 토큰 (스코프: .t21)
           ============================================================ */
        @import url('https://fonts.googleapis.com/css2?family=Noto+Serif+KR:wght@400;500;600;700;900&display=swap');

        .t21{
          --charcoal-950:#121215;
          --charcoal-900:#1a1a1e;
          --charcoal-850:#202025;
          --charcoal-800:#26262c;
          --charcoal-700:#33333b;
          --charcoal-600:#4a4a54;
          --burgundy-700:#5e1620;
          --burgundy:#7a1f2b;
          --burgundy-light:#a8404e;
          --burgundy-pale:#c9808a;
          --gold:#b99a5f;
          --gold-light:#d4bc8a;
          --ivory:#f5f2ec;
          --ivory-dim:#e8e3d8;
          --text-on-dark:#e9e5dc;
          --text-dim:#a7a29a;
          --line:rgba(185,154,95,.22);
          --line-soft:rgba(185,154,95,.13);
          --serif:'Noto Serif KR','Nanum Myeongjo',ui-serif,Georgia,'Times New Roman',serif;
          --sans:'Pretendard Variable',Pretendard,-apple-system,BlinkMacSystemFont,'Apple SD Gothic Neo','Malgun Gothic',system-ui,sans-serif;
          --ease:cubic-bezier(.22,.61,.36,1);
          --nav-h:76px;

          font-family:var(--sans);
          background:var(--charcoal-900);
          color:var(--text-on-dark);
          line-height:1.7;
          overflow-x:hidden;
          font-size:16px;
          letter-spacing:-.01em;
          position:relative;
        }
        .t21 *,.t21 *::before,.t21 *::after{margin:0;padding:0;box-sizing:border-box}
        .t21 img,.t21 svg{max-width:100%;display:block}
        .t21 a{color:inherit;text-decoration:none}
        .t21 ul,.t21 ol{list-style:none}
        .t21 button{font:inherit;color:inherit;background:none;border:0;cursor:pointer}
        .t21 input,.t21 select,.t21 textarea{font:inherit;color:inherit}
        .t21 ::selection{background:var(--burgundy);color:var(--ivory)}

        /* ============================================================
           1. 공통 타이포 & 레이아웃 유틸
           ============================================================ */
        .t21 .wrap{width:min(1240px,calc(100% - 48px));margin-inline:auto}
        .t21 .eyebrow{
          display:inline-flex;align-items:center;gap:14px;
          font-family:var(--sans);font-size:12px;font-weight:600;
          letter-spacing:.32em;text-transform:uppercase;color:var(--gold);
        }
        .t21 .eyebrow::before{content:"";width:36px;height:1px;background:var(--gold);opacity:.7}
        .t21 .sec-title{
          font-family:var(--serif);font-weight:700;
          font-size:clamp(30px,4.2vw,48px);
          line-height:1.32;letter-spacing:-.015em;color:var(--ivory);
          margin-top:20px;
        }
        .t21 .sec-desc{max-width:640px;margin-top:18px;color:var(--text-dim);font-size:clamp(15px,1.4vw,17px);line-height:1.85}
        .t21 .sec-head{margin-bottom:clamp(48px,7vw,84px)}
        .t21 section{position:relative}

        /* 스크롤 등장 */
        .t21 .reveal{opacity:0;transform:translateY(28px);transition:opacity .9s var(--ease),transform .9s var(--ease)}
        .t21 .reveal.in{opacity:1;transform:none}
        .t21 .reveal-d1{transition-delay:.08s}
        .t21 .reveal-d2{transition-delay:.16s}
        .t21 .reveal-d3{transition-delay:.24s}
        .t21 .reveal-d4{transition-delay:.32s}

        /* ============================================================
           2. 배경 격자 (얇은 보더 그리드)
           ============================================================ */
        .t21 .grid-lines{
          position:fixed;inset:0;z-index:0;pointer-events:none;
          display:flex;justify-content:space-between;
          width:min(1240px,calc(100% - 48px));margin-inline:auto;
          left:0;right:0;
        }
        .t21 .grid-lines span{width:1px;height:100%;background:var(--line-soft);opacity:.55}
        .t21 .grid-lines span:nth-child(2),.t21 .grid-lines span:nth-child(4){opacity:.3}
        .t21 main,.t21 .site-header,.t21 footer{position:relative;z-index:1}

        /* ============================================================
           3. 내비게이션
           ============================================================ */
        .t21 .site-header{
          position:fixed;inset:0 0 auto 0;z-index:100;
          height:var(--nav-h);
          display:flex;align-items:center;
          background:rgba(18,18,21,.6);
          backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);
          border-bottom:1px solid var(--line-soft);
          transition:background .4s var(--ease),border-color .4s var(--ease);
        }
        .t21 .site-header.scrolled{background:rgba(18,18,21,.92);border-bottom-color:var(--line)}
        .t21 .nav-inner{display:flex;align-items:center;justify-content:space-between;width:min(1240px,calc(100% - 48px));margin-inline:auto}
        .t21 .brand{display:flex;align-items:center;gap:12px}
        .t21 .brand-mark{
          width:40px;height:40px;flex:none;
          border:1px solid var(--gold);
          display:grid;place-items:center;
          font-family:var(--serif);font-weight:900;font-size:19px;color:var(--gold);
          background:linear-gradient(145deg,rgba(122,31,43,.35),rgba(122,31,43,0));
        }
        .t21 .brand-text{display:flex;flex-direction:column;line-height:1.25}
        .t21 .brand-text strong{font-family:var(--serif);font-size:17px;font-weight:700;letter-spacing:.06em;color:var(--ivory)}
        .t21 .brand-text small{font-size:10px;letter-spacing:.3em;color:var(--gold);text-transform:uppercase}
        .t21 .gnb{display:flex;align-items:center;gap:6px}
        .t21 .gnb a{
          font-size:14px;font-weight:500;color:var(--text-dim);
          padding:10px 16px;position:relative;transition:color .3s var(--ease);
        }
        .t21 .gnb a::after{
          content:"";position:absolute;left:16px;right:16px;bottom:4px;height:1px;
          background:var(--gold);transform:scaleX(0);transform-origin:left;
          transition:transform .35s var(--ease);
        }
        .t21 .gnb a:hover{color:var(--ivory)}
        .t21 .gnb a:hover::after{transform:scaleX(1)}
        .t21 .nav-cta{
          margin-left:18px;padding:11px 24px;
          font-size:13.5px;font-weight:600;letter-spacing:.04em;
          color:var(--ivory);background:var(--burgundy);
          border:1px solid var(--burgundy-light);
          transition:background .3s var(--ease),transform .3s var(--ease),box-shadow .3s var(--ease);
        }
        .t21 .nav-cta::after{display:none}
        .t21 .nav-cta:hover{background:var(--burgundy-700);transform:translateY(-1px);box-shadow:0 8px 24px rgba(122,31,43,.35)}
        .t21 .hamburger{display:none;width:44px;height:44px;flex-direction:column;align-items:center;justify-content:center;gap:6px}
        .t21 .hamburger span{display:block;width:22px;height:1.5px;background:var(--ivory);transition:transform .35s var(--ease),opacity .3s}
        .t21 .hamburger[aria-expanded="true"] span:nth-child(1){transform:translateY(7.5px) rotate(45deg)}
        .t21 .hamburger[aria-expanded="true"] span:nth-child(2){opacity:0}
        .t21 .hamburger[aria-expanded="true"] span:nth-child(3){transform:translateY(-7.5px) rotate(-45deg)}
        .t21 .mobile-menu{
          position:fixed;inset:var(--nav-h) 0 auto 0;z-index:99;
          background:rgba(18,18,21,.98);
          border-bottom:1px solid var(--line);
          padding:12px 24px 32px;
          display:flex;flex-direction:column;
          transform:translateY(-12px);opacity:0;
          visibility:hidden;pointer-events:none;
          transition:transform .4s var(--ease),opacity .4s var(--ease),visibility .4s;
        }
        .t21 .mobile-menu.open{transform:none;opacity:1;visibility:visible;pointer-events:auto}
        .t21 .mobile-menu a{
          font-family:var(--serif);font-size:19px;font-weight:600;color:var(--ivory);
          padding:16px 4px;border-bottom:1px solid var(--line-soft);
          display:flex;justify-content:space-between;align-items:center;
        }
        .t21 .mobile-menu a small{font-family:var(--sans);font-size:10px;letter-spacing:.26em;color:var(--gold);text-transform:uppercase}
        .t21 .mobile-menu .m-cta{
          margin-top:24px;border:1px solid var(--burgundy-light);background:var(--burgundy);
          justify-content:center;font-family:var(--sans);font-size:15px;padding:15px;
        }

        /* ============================================================
           4. 히어로
           ============================================================ */
        .t21 .hero{
          min-height:100svh;
          display:flex;flex-direction:column;justify-content:center;
          padding:calc(var(--nav-h) + clamp(48px,9vh,96px)) 0 0;
          background:
            radial-gradient(1100px 620px at 82% -8%,rgba(122,31,43,.34),transparent 62%),
            radial-gradient(760px 500px at -10% 108%,rgba(185,154,95,.10),transparent 60%),
            var(--charcoal-900);
          overflow:hidden;
        }
        .t21 .hero-grid{
          display:grid;grid-template-columns:minmax(0,7fr) minmax(0,5fr);
          gap:clamp(32px,5vw,72px);align-items:center;
        }
        .t21 .hero-kicker{
          display:inline-flex;align-items:center;gap:12px;
          border:1px solid var(--line);padding:9px 18px;
          font-size:12.5px;letter-spacing:.14em;color:var(--gold-light);
          background:rgba(185,154,95,.06);
        }
        .t21 .hero-kicker i{width:6px;height:6px;background:var(--burgundy-light);transform:rotate(45deg);flex:none}
        .t21 .hero h1{
          margin-top:30px;
          font-family:var(--serif);font-weight:900;
          font-size:clamp(38px,6.4vw,76px);
          line-height:1.24;letter-spacing:-.02em;color:var(--ivory);
        }
        .t21 .hero h1 em{
          font-style:normal;color:transparent;
          background:linear-gradient(100deg,var(--burgundy-pale),var(--burgundy-light) 55%,var(--gold-light));
          -webkit-background-clip:text;background-clip:text;
        }
        .t21 .hero-sub{
          margin-top:26px;max-width:560px;
          color:var(--text-dim);font-size:clamp(15.5px,1.6vw,18px);line-height:1.9;
        }
        .t21 .hero-actions{margin-top:44px;display:flex;flex-wrap:wrap;gap:14px}
        .t21 .btn{
          display:inline-flex;align-items:center;justify-content:center;gap:10px;
          padding:17px 34px;font-size:15px;font-weight:600;letter-spacing:.03em;
          transition:transform .3s var(--ease),box-shadow .3s var(--ease),background .3s var(--ease),border-color .3s var(--ease);
        }
        .t21 .btn svg{transition:transform .3s var(--ease)}
        .t21 .btn:hover svg{transform:translateX(4px)}
        .t21 .btn-primary{background:var(--burgundy);color:var(--ivory);border:1px solid var(--burgundy-light)}
        .t21 .btn-primary:hover{background:var(--burgundy-700);transform:translateY(-2px);box-shadow:0 14px 34px rgba(122,31,43,.4)}
        .t21 .btn-ghost{border:1px solid var(--line);color:var(--ivory-dim);background:transparent}
        .t21 .btn-ghost:hover{border-color:var(--gold);color:var(--gold-light);transform:translateY(-2px)}
        .t21 .hero-visual{position:relative;display:flex;justify-content:center}
        .t21 .hero-visual svg{width:min(440px,100%);height:auto;filter:drop-shadow(0 30px 60px rgba(0,0,0,.45))}
        .t21 .hero-quote{
          margin-top:28px;padding:20px 24px;border-left:2px solid var(--gold);
          background:rgba(185,154,95,.05);
          font-family:var(--serif);font-size:14.5px;line-height:1.9;color:var(--ivory-dim);
        }
        .t21 .hero-quote b{color:var(--gold-light);font-weight:600}
        /* 히어로 하단 지표 스트립 */
        .t21 .hero-strip{
          margin-top:clamp(56px,9vh,104px);
          border-top:1px solid var(--line);border-bottom:1px solid var(--line);
          background:rgba(18,18,21,.5);
        }
        .t21 .hero-strip-grid{display:grid;grid-template-columns:repeat(4,1fr)}
        .t21 .hero-strip-grid>div{
          padding:clamp(22px,3vw,34px) clamp(16px,2.4vw,32px);
          border-left:1px solid var(--line-soft);
        }
        .t21 .hero-strip-grid>div:first-child{border-left:0}
        .t21 .hero-strip b{
          display:block;font-family:var(--serif);font-weight:700;
          font-size:clamp(22px,2.6vw,32px);color:var(--ivory);letter-spacing:.01em;
        }
        .t21 .hero-strip b i{font-style:normal;color:var(--gold);font-size:.72em;margin-left:2px}
        .t21 .hero-strip small{display:block;margin-top:6px;font-size:12.5px;letter-spacing:.08em;color:var(--text-dim)}

        /* ============================================================
           5. 업무분야
           ============================================================ */
        .t21 .practice{padding:clamp(96px,13vw,168px) 0;background:var(--charcoal-950)}
        .t21 .practice-grid{
          display:grid;grid-template-columns:repeat(2,1fr);
          border-top:1px solid var(--line);border-left:1px solid var(--line);
        }
        .t21 .practice-card{
          position:relative;padding:clamp(32px,4vw,52px);
          border-right:1px solid var(--line);border-bottom:1px solid var(--line);
          background:linear-gradient(180deg,rgba(32,32,37,.4),rgba(18,18,21,0));
          transition:background .45s var(--ease);
          overflow:hidden;
        }
        .t21 .practice-card::before{
          content:"";position:absolute;inset:0 auto 0 0;width:2px;
          background:linear-gradient(180deg,var(--burgundy-light),var(--gold));
          transform:scaleY(0);transform-origin:top;
          transition:transform .5s var(--ease);
        }
        .t21 .practice-card:hover{background:linear-gradient(180deg,rgba(122,31,43,.12),rgba(18,18,21,0))}
        .t21 .practice-card:hover::before{transform:scaleY(1)}
        .t21 .practice-num{
          font-family:var(--serif);font-size:13px;letter-spacing:.24em;color:var(--gold);
          display:flex;align-items:center;gap:12px;
        }
        .t21 .practice-num::after{content:"";flex:1;height:1px;background:var(--line-soft)}
        .t21 .practice-icon{margin-top:26px;width:44px;height:44px;color:var(--gold-light)}
        .t21 .practice-card h3{
          margin-top:22px;font-family:var(--serif);font-weight:700;
          font-size:clamp(21px,2.2vw,26px);color:var(--ivory);letter-spacing:-.01em;
        }
        .t21 .practice-card h3 small{display:block;margin-top:4px;font-family:var(--sans);font-weight:500;font-size:11.5px;letter-spacing:.24em;color:var(--gold);text-transform:uppercase}
        .t21 .practice-card p{margin-top:16px;font-size:14.5px;line-height:1.85;color:var(--text-dim)}
        .t21 .practice-tags{margin-top:22px;display:flex;flex-wrap:wrap;gap:8px}
        .t21 .practice-tags li{
          font-size:12px;letter-spacing:.04em;color:var(--ivory-dim);
          border:1px solid var(--line-soft);padding:6px 12px;
          transition:border-color .3s var(--ease),color .3s var(--ease);
        }
        .t21 .practice-card:hover .practice-tags li{border-color:var(--line)}
        .t21 .practice-more{
          margin-top:26px;display:inline-flex;align-items:center;gap:8px;
          font-size:13px;font-weight:600;letter-spacing:.06em;color:var(--gold-light);
        }
        .t21 .practice-more svg{transition:transform .3s var(--ease)}
        .t21 .practice-card:hover .practice-more svg{transform:translateX(5px)}

        /* ============================================================
           6. 실적 수치 (카운트업)
           ============================================================ */
        .t21 .record{
          padding:clamp(96px,13vw,160px) 0;
          background:
            linear-gradient(180deg,rgba(122,31,43,.16),rgba(122,31,43,0) 55%),
            var(--charcoal-900);
          border-top:1px solid var(--line-soft);
          border-bottom:1px solid var(--line-soft);
        }
        .t21 .record-head{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:32px;align-items:end;margin-bottom:clamp(48px,6vw,72px)}
        .t21 .record-note{max-width:300px;font-size:13px;color:var(--text-dim);line-height:1.8;border-left:1px solid var(--gold);padding-left:18px}
        .t21 .stats-grid{
          display:grid;grid-template-columns:repeat(4,1fr);
          border:1px solid var(--line);
          background:rgba(18,18,21,.55);
        }
        .t21 .stat{
          padding:clamp(30px,4vw,52px) clamp(20px,3vw,44px);
          border-left:1px solid var(--line-soft);
          position:relative;
        }
        .t21 .stat:first-child{border-left:0}
        .t21 .stat::after{
          content:"";position:absolute;left:clamp(20px,3vw,44px);bottom:clamp(22px,3vw,38px);
          width:28px;height:1px;background:var(--burgundy-light);
        }
        .t21 .stat-num{
          font-family:var(--serif);font-weight:900;
          font-size:clamp(38px,5vw,64px);line-height:1.1;color:var(--ivory);
          letter-spacing:-.01em;font-variant-numeric:tabular-nums;
        }
        .t21 .stat-num .unit{font-size:.42em;font-weight:600;color:var(--gold);margin-left:4px;letter-spacing:.04em}
        .t21 .stat-label{margin-top:14px;font-size:13.5px;font-weight:600;letter-spacing:.06em;color:var(--ivory-dim)}
        .t21 .stat-sub{margin-top:6px;margin-bottom:26px;font-size:12px;color:var(--text-dim);line-height:1.7}

        /* ============================================================
           7. 구성원 (변호사 프로필)
           ============================================================ */
        .t21 .people{padding:clamp(96px,13vw,168px) 0;background:var(--charcoal-950)}
        .t21 .people-grid{
          display:grid;grid-template-columns:repeat(4,1fr);gap:1px;
          background:var(--line-soft);border:1px solid var(--line-soft);
        }
        .t21 .person{
          background:var(--charcoal-950);
          padding:clamp(26px,2.6vw,36px);
          transition:background .45s var(--ease);
        }
        .t21 .person:hover{background:var(--charcoal-850)}
        .t21 .monogram{
          width:100%;aspect-ratio:4/4.4;
          display:grid;place-items:center;position:relative;overflow:hidden;
          border:1px solid var(--line);
        }
        .t21 .monogram::before{
          content:"";position:absolute;inset:10px;border:1px solid var(--line-soft);pointer-events:none;
        }
        .t21 .monogram span{
          font-family:var(--serif);font-weight:900;
          font-size:clamp(52px,5vw,72px);letter-spacing:.02em;
          color:rgba(245,242,236,.92);
          text-shadow:0 6px 30px rgba(0,0,0,.5);
          transition:transform .5s var(--ease);
        }
        .t21 .person:hover .monogram span{transform:scale(1.06)}
        .t21 .mono-a{background:linear-gradient(150deg,#3a1219 0%,#7a1f2b 52%,#2a2a31 100%)}
        .t21 .mono-b{background:linear-gradient(150deg,#26262c 0%,#4a4a54 48%,#5e1620 100%)}
        .t21 .mono-c{background:linear-gradient(150deg,#5e1620 0%,#33333b 55%,#8a6d3f 130%)}
        .t21 .mono-d{background:linear-gradient(150deg,#2f2724 0%,#6d5636 60%,#5e1620 120%)}
        .t21 .monogram small{
          position:absolute;bottom:16px;left:0;right:0;text-align:center;
          font-size:10px;letter-spacing:.34em;color:rgba(245,242,236,.55);text-transform:uppercase;
        }
        .t21 .person h3{
          margin-top:22px;font-family:var(--serif);font-weight:700;font-size:20px;color:var(--ivory);
          display:flex;align-items:baseline;gap:8px;
        }
        .t21 .person h3 small{font-family:var(--sans);font-weight:500;font-size:12px;color:var(--gold)}
        .t21 .person-role{margin-top:4px;font-size:12.5px;letter-spacing:.1em;color:var(--burgundy-pale);font-weight:600}
        .t21 .person ul{margin-top:16px;border-top:1px solid var(--line-soft);padding-top:14px;display:grid;gap:7px}
        .t21 .person ul li{
          font-size:12.5px;color:var(--text-dim);line-height:1.6;
          padding-left:14px;position:relative;
        }
        .t21 .person ul li::before{content:"";position:absolute;left:0;top:9px;width:5px;height:1px;background:var(--gold)}

        /* ============================================================
           8. 진행 프로세스
           ============================================================ */
        .t21 .process{
          padding:clamp(96px,13vw,168px) 0;
          background:
            radial-gradient(900px 500px at 100% 0%,rgba(122,31,43,.14),transparent 60%),
            var(--charcoal-900);
          border-top:1px solid var(--line-soft);
        }
        .t21 .process-list{border-top:1px solid var(--line)}
        .t21 .step{
          display:grid;grid-template-columns:120px minmax(0,320px) minmax(0,1fr);
          gap:clamp(20px,4vw,56px);align-items:start;
          padding:clamp(28px,4vw,44px) 0;
          border-bottom:1px solid var(--line-soft);
          transition:background .4s var(--ease);
        }
        .t21 .step:hover{background:rgba(185,154,95,.03)}
        .t21 .step-no{
          font-family:var(--serif);font-weight:900;font-size:clamp(30px,3.4vw,44px);
          color:transparent;-webkit-text-stroke:1px var(--gold);
          line-height:1.15;letter-spacing:.02em;
        }
        .t21 .step h3{font-family:var(--serif);font-weight:700;font-size:clamp(19px,2vw,23px);color:var(--ivory);line-height:1.45}
        .t21 .step h3 small{display:block;margin-top:6px;font-family:var(--sans);font-weight:500;font-size:11px;letter-spacing:.22em;color:var(--gold);text-transform:uppercase}
        .t21 .step p{font-size:14.5px;color:var(--text-dim);line-height:1.9;max-width:620px}
        .t21 .step p b{color:var(--ivory-dim);font-weight:600}

        /* ============================================================
           9. 의뢰인 후기
           ============================================================ */
        .t21 .voices{padding:clamp(96px,13vw,160px) 0;background:var(--charcoal-950);border-top:1px solid var(--line-soft)}
        .t21 .voices-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:1px;background:var(--line-soft);border:1px solid var(--line-soft)}
        .t21 .voice{
          background:var(--charcoal-950);padding:clamp(28px,3vw,40px);
          display:flex;flex-direction:column;gap:20px;
          transition:background .4s var(--ease);
        }
        .t21 .voice:hover{background:var(--charcoal-850)}
        .t21 .voice-mark{font-family:var(--serif);font-size:44px;line-height:.6;color:var(--burgundy-light)}
        .t21 .voice p{font-family:var(--serif);font-size:15.5px;line-height:1.95;color:var(--ivory-dim);flex:1}
        .t21 .voice footer{border-top:1px solid var(--line-soft);padding-top:16px}
        .t21 .voice footer b{display:block;font-size:13.5px;font-weight:600;color:var(--ivory)}
        .t21 .voice footer small{font-size:12px;color:var(--text-dim)}
        .t21 .voice-tag{
          align-self:flex-start;font-size:11px;letter-spacing:.14em;font-weight:600;
          color:var(--gold-light);border:1px solid var(--line);padding:5px 12px;
        }

        /* ============================================================
           10. 상담 문의 (CTA + 폼)
           ============================================================ */
        .t21 .contact{
          padding:clamp(96px,13vw,168px) 0;
          background:
            radial-gradient(1000px 560px at 0% 100%,rgba(122,31,43,.22),transparent 62%),
            var(--charcoal-900);
          border-top:1px solid var(--line-soft);
        }
        .t21 .contact-grid{display:grid;grid-template-columns:minmax(0,5fr) minmax(0,6fr);gap:clamp(40px,6vw,88px);align-items:start}
        .t21 .contact-info{position:sticky;top:calc(var(--nav-h) + 32px)}
        .t21 .contact-lines{margin-top:36px;border-top:1px solid var(--line);display:grid}
        .t21 .contact-line{
          display:grid;grid-template-columns:96px 1fr;gap:20px;
          padding:20px 0;border-bottom:1px solid var(--line-soft);
          font-size:14.5px;
        }
        .t21 .contact-line dt{font-size:12px;letter-spacing:.16em;color:var(--gold);font-weight:600;padding-top:3px}
        .t21 .contact-line dd{color:var(--ivory-dim);line-height:1.75}
        .t21 .contact-line dd b{font-family:var(--serif);font-size:22px;font-weight:700;color:var(--ivory);letter-spacing:.02em}
        .t21 .contact-line dd small{display:block;color:var(--text-dim);font-size:12.5px;margin-top:2px}
        .t21 .consult-form{
          border:1px solid var(--line);
          background:rgba(18,18,21,.7);
          padding:clamp(28px,4vw,48px);
        }
        .t21 .form-head{border-bottom:1px solid var(--line-soft);padding-bottom:22px;margin-bottom:28px}
        .t21 .form-head h3{font-family:var(--serif);font-size:22px;font-weight:700;color:var(--ivory)}
        .t21 .form-head p{margin-top:8px;font-size:13px;color:var(--text-dim)}
        .t21 .form-row{display:grid;grid-template-columns:1fr 1fr;gap:18px}
        .t21 .field{display:flex;flex-direction:column;gap:9px;margin-bottom:20px}
        .t21 .field label{font-size:12.5px;font-weight:600;letter-spacing:.08em;color:var(--gold-light)}
        .t21 .field label i{font-style:normal;color:var(--burgundy-pale);margin-left:2px}
        .t21 .field input,.t21 .field select,.t21 .field textarea{
          background:var(--charcoal-950);
          border:1px solid var(--line-soft);
          padding:14px 16px;font-size:14.5px;color:var(--ivory);
          transition:border-color .3s var(--ease),box-shadow .3s var(--ease);
          border-radius:0;appearance:none;-webkit-appearance:none;width:100%;
        }
        .t21 .field textarea{min-height:130px;resize:vertical;line-height:1.7}
        .t21 .field input::placeholder,.t21 .field textarea::placeholder{color:var(--charcoal-600)}
        .t21 .field input:focus,.t21 .field select:focus,.t21 .field textarea:focus{
          outline:none;border-color:var(--gold);
          box-shadow:0 0 0 3px rgba(185,154,95,.14);
        }
        .t21 .field select{
          background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8' fill='none'%3E%3Cpath d='M1 1l5 5 5-5' stroke='%23b99a5f' stroke-width='1.5'/%3E%3C/svg%3E");
          background-repeat:no-repeat;background-position:right 16px center;
          padding-right:40px;
        }
        .t21 .form-agree{display:flex;align-items:flex-start;gap:10px;font-size:12.5px;color:var(--text-dim);margin:4px 0 24px;line-height:1.7}
        .t21 .form-agree input{width:16px;height:16px;margin-top:3px;accent-color:var(--burgundy);flex:none;appearance:auto;-webkit-appearance:auto}
        .t21 .form-agree a{color:var(--gold-light);text-decoration:underline;text-underline-offset:3px}
        .t21 .form-submit{width:100%;padding:18px;font-size:15.5px}
        .t21 .form-note{margin-top:16px;text-align:center;font-size:12px;color:var(--text-dim);letter-spacing:.02em}
        .t21 .form-success{
          padding:16px 18px;margin-bottom:20px;
          border:1px solid rgba(185,154,95,.45);background:rgba(185,154,95,.08);
          font-size:13.5px;color:var(--gold-light);line-height:1.7;
        }

        /* ============================================================
           11. FAQ
           ============================================================ */
        .t21 .faq{padding:clamp(96px,13vw,160px) 0;background:var(--charcoal-950);border-top:1px solid var(--line-soft)}
        .t21 .faq-list{max-width:860px;border-top:1px solid var(--line)}
        .t21 .faq-item{border-bottom:1px solid var(--line-soft)}
        .t21 .faq-q{
          width:100%;display:flex;align-items:baseline;gap:20px;text-align:left;
          padding:26px 8px;transition:color .3s var(--ease);
        }
        .t21 .faq-q .q-mark{font-family:var(--serif);font-weight:900;font-size:18px;color:var(--burgundy-pale);flex:none;width:24px}
        .t21 .faq-q .q-text{flex:1;font-size:clamp(15.5px,1.6vw,17.5px);font-weight:600;color:var(--ivory);line-height:1.6}
        .t21 .faq-q:hover .q-text{color:var(--gold-light)}
        .t21 .faq-q .q-icon{
          flex:none;width:30px;height:30px;border:1px solid var(--line);
          display:grid;place-items:center;align-self:center;
          transition:transform .4s var(--ease),background .3s var(--ease),border-color .3s var(--ease);
        }
        .t21 .faq-q .q-icon svg{width:12px;height:12px;color:var(--gold)}
        .t21 .faq-item.open .q-icon{transform:rotate(45deg);background:var(--burgundy);border-color:var(--burgundy-light)}
        .t21 .faq-item.open .q-icon svg{color:var(--ivory)}
        .t21 .faq-a{
          display:grid;grid-template-rows:0fr;
          transition:grid-template-rows .5s var(--ease);
        }
        .t21 .faq-item.open .faq-a{grid-template-rows:1fr}
        .t21 .faq-a-outer{overflow:hidden;min-height:0}
        .t21 .faq-a-inner{
          padding:0 8px 30px 52px;font-size:14.5px;line-height:1.95;color:var(--text-dim);max-width:720px;
        }
        .t21 .faq-a-inner b{color:var(--ivory-dim);font-weight:600}

        /* ============================================================
           12. 푸터
           ============================================================ */
        .t21 .site-footer{
          background:var(--charcoal-950);
          border-top:1px solid var(--line);
          padding:clamp(56px,7vw,88px) 0 40px;
        }
        .t21 .footer-grid{
          display:grid;grid-template-columns:minmax(0,5fr) repeat(3,minmax(0,2.2fr));
          gap:clamp(32px,4vw,56px);
          padding-bottom:clamp(40px,5vw,64px);
          border-bottom:1px solid var(--line-soft);
        }
        .t21 .footer-brand p{margin-top:20px;font-size:13px;line-height:1.9;color:var(--text-dim);max-width:340px}
        .t21 .footer-col h4{font-size:12px;letter-spacing:.24em;color:var(--gold);font-weight:600;margin-bottom:20px;text-transform:uppercase}
        .t21 .footer-col ul{display:grid;gap:11px}
        .t21 .footer-col a,.t21 .footer-col li{font-size:13.5px;color:var(--text-dim);transition:color .3s var(--ease);line-height:1.6}
        .t21 .footer-col a:hover{color:var(--ivory)}
        .t21 .footer-legal{padding-top:32px;font-size:12px;line-height:2;color:var(--charcoal-600)}
        .t21 .footer-legal b{color:var(--text-dim);font-weight:600}
        .t21 .footer-legal .sep{margin:0 10px;opacity:.4}
        .t21 .footer-bottom{
          margin-top:22px;padding-top:22px;border-top:1px solid var(--line-soft);
          display:flex;flex-wrap:wrap;gap:12px 28px;justify-content:space-between;align-items:center;
          font-size:12px;color:var(--charcoal-600);
        }
        .t21 .footer-bottom nav{display:flex;gap:22px}
        .t21 .footer-bottom nav a{color:var(--text-dim)}
        .t21 .footer-bottom nav a:hover{color:var(--ivory)}

        /* 맨 위로 */
        .t21 .to-top{
          position:fixed;right:26px;bottom:26px;z-index:90;
          width:48px;height:48px;border:1px solid var(--line);
          background:rgba(18,18,21,.85);backdrop-filter:blur(8px);
          display:grid;place-items:center;color:var(--gold);
          opacity:0;pointer-events:none;transform:translateY(10px);
          transition:opacity .35s var(--ease),transform .35s var(--ease),background .3s;
        }
        .t21 .to-top.show{opacity:1;pointer-events:auto;transform:none}
        .t21 .to-top:hover{background:var(--burgundy)}

        /* ============================================================
           13. 반응형
           ============================================================ */
        @media (max-width:1080px){
          .t21 .people-grid{grid-template-columns:repeat(2,1fr)}
          .t21 .hero-grid{grid-template-columns:1fr;gap:48px}
          .t21 .hero-visual{justify-content:flex-start}
          .t21 .hero-visual svg{width:min(360px,80%)}
          .t21 .record-head{grid-template-columns:1fr}
          .t21 .record-note{border-left:0;border-top:1px solid var(--gold);padding:16px 0 0;max-width:420px}
          .t21 .contact-grid{grid-template-columns:1fr}
          .t21 .contact-info{position:static}
        }
        @media (max-width:900px){
          .t21 .gnb{display:none}
          .t21 .hamburger{display:flex}
          .t21 .voices-grid{grid-template-columns:1fr}
          .t21 .stats-grid{grid-template-columns:repeat(2,1fr)}
          .t21 .stat:nth-child(3){border-left:0}
          .t21 .stat:nth-child(n+3){border-top:1px solid var(--line-soft)}
          .t21 .step{grid-template-columns:72px 1fr;grid-template-rows:auto auto}
          .t21 .step p{grid-column:2}
          .t21 .hero-strip-grid{grid-template-columns:repeat(2,1fr)}
          .t21 .hero-strip-grid>div:nth-child(3){border-left:0}
          .t21 .hero-strip-grid>div:nth-child(n+3){border-top:1px solid var(--line-soft)}
        }
        @media (max-width:640px){
          .t21 .practice-grid{grid-template-columns:1fr}
          .t21 .people-grid{grid-template-columns:1fr}
          .t21 .form-row{grid-template-columns:1fr}
          .t21 .stats-grid{grid-template-columns:1fr}
          .t21 .stat{border-left:0!important;border-top:1px solid var(--line-soft)}
          .t21 .stat:first-child{border-top:0}
          .t21 .footer-grid{grid-template-columns:1fr 1fr}
          .t21 .footer-brand{grid-column:1/-1}
          .t21 .step{grid-template-columns:1fr;gap:12px}
          .t21 .step p{grid-column:1}
          .t21 .wrap{width:calc(100% - 40px)}
          .t21 .grid-lines span:nth-child(2),.t21 .grid-lines span:nth-child(4){display:none}
        }
        @media (max-width:420px){
          .t21 .footer-grid{grid-template-columns:1fr}
          .t21 .hero-actions .btn{width:100%}
        }

        /* ============================================================
           14. 모션 최소화 존중
           ============================================================ */
        @media (prefers-reduced-motion:reduce){
          .t21 *,.t21 *::before,.t21 *::after{
            animation-duration:.01ms!important;animation-iteration-count:1!important;
            transition-duration:.01ms!important;
          }
          .t21 .reveal{opacity:1;transform:none}
        }
      `}</style>

      {/* 배경 격자 */}
      <div className="grid-lines" aria-hidden="true">
        <span /><span /><span /><span /><span />
      </div>

      {/* ============================ 내비게이션 ============================ */}
      <header className={`site-header${scrolled ? ' scrolled' : ''}`}>
        <div className="nav-inner">
          <a href="#t21-top" className="brand" aria-label="법무법인 정헌 홈으로" onClick={(e) => { e.preventDefault(); scrollTop(); }}>
            <span className="brand-mark" aria-hidden="true">正</span>
            <span className="brand-text">
              <strong>법무법인 정헌</strong>
              <small>Jeongheon LLC</small>
            </span>
          </a>
          <nav className="gnb" aria-label="주요 메뉴">
            {NAV_LINKS.map((l) => (
              <a key={l.href} href={l.href} onClick={(e) => goTo(e, l.href)}>{l.label}</a>
            ))}
            <a href="#t21-contact" className="nav-cta" onClick={(e) => goTo(e, '#t21-contact')}>상담 예약</a>
          </nav>
          <button
            type="button"
            className="hamburger"
            aria-expanded={menuOpen}
            aria-controls="t21-mobile-menu"
            aria-label={menuOpen ? '메뉴 닫기' : '메뉴 열기'}
            onClick={() => setMenuOpen((v) => !v)}
          >
            <span /><span /><span />
          </button>
        </div>
      </header>

      <nav className={`mobile-menu${menuOpen ? ' open' : ''}`} id="t21-mobile-menu" aria-label="모바일 메뉴" aria-hidden={!menuOpen}>
        {NAV_LINKS.map((l) => (
          <a key={l.href} href={l.href} onClick={(e) => goTo(e, l.href)}>
            {l.label} <small>{l.en}</small>
          </a>
        ))}
        <a href="#t21-contact" className="m-cta" onClick={(e) => goTo(e, '#t21-contact')}>무료 상담 예약하기</a>
      </nav>

      <main>
        {/* ============================ 히어로 ============================ */}
        <section className="hero" aria-label="법무법인 정헌 소개">
          <div className="wrap">
            <div className="hero-grid">
              <div>
                <span className="hero-kicker reveal"><i />1994년 설립 · 32년의 법률 파트너</span>
                <h1 className="reveal reveal-d1">원칙이 이기는 법을,<br /><em>판결로 증명합니다</em></h1>
                <p className="hero-sub reveal reveal-d2">
                  법무법인 정헌은 기업법무·송무·형사·조세 분야에서 누적 12,400건을 수임하며
                  승소율 91.4%를 지켜왔습니다. 화려한 수사보다 치밀한 기록 검토와 판례 분석으로,
                  의뢰인의 권리를 마지막 심급까지 지킵니다.
                </p>
                <div className="hero-actions reveal reveal-d3">
                  <a href="#t21-contact" className="btn btn-primary" onClick={(e) => goTo(e, '#t21-contact')}>
                    무료 초기 상담 예약
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                      <path d="M2 8h11M9 3.5 13.5 8 9 12.5" stroke="currentColor" strokeWidth="1.6" />
                    </svg>
                  </a>
                  <a href="#t21-record" className="btn btn-ghost" onClick={(e) => goTo(e, '#t21-record')}>승소 실적 보기</a>
                </div>
                <blockquote className="hero-quote reveal reveal-d4">
                  "사건은 감(感)이 아니라 <b>기록과 법리</b>로 이깁니다. 정헌의 모든 변론은
                  대법원 판례 데이터베이스와 3인 이상 교차 검토를 거쳐 법정에 섭니다."
                  <br />— 대표변호사 정민헌
                </blockquote>
              </div>
              <div className="hero-visual reveal reveal-d2" aria-hidden="true">
                {/* 정의의 저울 + 기둥 SVG */}
                <svg viewBox="0 0 440 520" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="정의의 저울과 법원 기둥을 형상화한 문양">
                  <defs>
                    <linearGradient id="t21gGold" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0" stopColor="#d4bc8a" /><stop offset="1" stopColor="#8a6d3f" />
                    </linearGradient>
                    <linearGradient id="t21gBurg" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0" stopColor="#a8404e" /><stop offset="1" stopColor="#5e1620" />
                    </linearGradient>
                    <linearGradient id="t21gCol" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0" stopColor="rgba(185,154,95,.5)" /><stop offset="1" stopColor="rgba(185,154,95,.05)" />
                    </linearGradient>
                  </defs>
                  {/* 외곽 프레임 */}
                  <rect x="20" y="20" width="400" height="480" stroke="rgba(185,154,95,.28)" strokeWidth="1" />
                  <rect x="34" y="34" width="372" height="452" stroke="rgba(185,154,95,.14)" strokeWidth="1" />
                  {/* 페디먼트(삼각 지붕) */}
                  <path d="M70 150 220 78 370 150Z" stroke="url(#t21gGold)" strokeWidth="1.4" fill="rgba(122,31,43,.12)" />
                  <path d="M92 150 220 90 348 150" stroke="rgba(185,154,95,.3)" strokeWidth="1" />
                  {/* 기둥 */}
                  <g stroke="url(#t21gCol)" strokeWidth="1.2">
                    <rect x="86" y="168" width="26" height="220" fill="rgba(185,154,95,.05)" />
                    <rect x="152" y="168" width="26" height="220" fill="rgba(185,154,95,.05)" />
                    <rect x="262" y="168" width="26" height="220" fill="rgba(185,154,95,.05)" />
                    <rect x="328" y="168" width="26" height="220" fill="rgba(185,154,95,.05)" />
                    <line x1="80" y1="160" x2="360" y2="160" /><line x1="80" y1="396" x2="360" y2="396" />
                    <line x1="72" y1="408" x2="368" y2="408" /><line x1="64" y1="420" x2="376" y2="420" />
                  </g>
                  {/* 저울 */}
                  <g>
                    <line x1="220" y1="150" x2="220" y2="330" stroke="url(#t21gGold)" strokeWidth="2.4" />
                    <circle cx="220" cy="146" r="7" fill="url(#t21gBurg)" stroke="#d4bc8a" strokeWidth="1.2" />
                    <line x1="140" y1="182" x2="300" y2="182" stroke="url(#t21gGold)" strokeWidth="2" />
                    <line x1="140" y1="182" x2="120" y2="250" stroke="rgba(212,188,138,.75)" strokeWidth="1.2" />
                    <line x1="140" y1="182" x2="160" y2="250" stroke="rgba(212,188,138,.75)" strokeWidth="1.2" />
                    <path d="M104 250h72c0 22-16 36-36 36s-36-14-36-36Z" fill="url(#t21gBurg)" stroke="#d4bc8a" strokeWidth="1.2" />
                    <line x1="300" y1="182" x2="280" y2="250" stroke="rgba(212,188,138,.75)" strokeWidth="1.2" />
                    <line x1="300" y1="182" x2="320" y2="250" stroke="rgba(212,188,138,.75)" strokeWidth="1.2" />
                    <path d="M264 250h72c0 22-16 36-36 36s-36-14-36-36Z" fill="url(#t21gBurg)" stroke="#d4bc8a" strokeWidth="1.2" />
                    <path d="M196 330h48l10 20h-68l10-20Z" fill="rgba(122,31,43,.5)" stroke="#d4bc8a" strokeWidth="1.2" />
                    <line x1="176" y1="352" x2="264" y2="352" stroke="url(#t21gGold)" strokeWidth="2" />
                  </g>
                  {/* 하단 명판 */}
                  <rect x="130" y="436" width="180" height="34" stroke="rgba(185,154,95,.4)" strokeWidth="1" />
                  <text x="220" y="459" textAnchor="middle" fontFamily="Noto Serif KR, serif" fontSize="15" letterSpacing="8" fill="#d4bc8a">正 憲</text>
                  {/* 모서리 장식 */}
                  <path d="M20 60V20h40M380 20h40v40M420 460v40h-40M60 500H20v-40" stroke="#b99a5f" strokeWidth="1.6" />
                </svg>
              </div>
            </div>
          </div>

          {/* 히어로 하단 지표 스트립 */}
          <div className="hero-strip reveal">
            <div className="wrap">
              <div className="hero-strip-grid">
                <div><b>1994<i>년</i></b><small>설립 이후 32년의 업력</small></div>
                <div><b>48<i>인</i></b><small>변호사·전문위원 구성</small></div>
                <div><b>91.4<i>%</i></b><small>최근 5년 본안사건 승소율</small></div>
                <div><b>24<i>시간</i></b><small>형사 긴급대응 핫라인</small></div>
              </div>
            </div>
          </div>
        </section>

        {/* ============================ 업무분야 ============================ */}
        <section className="practice" id="t21-practice" aria-label="업무분야">
          <div className="wrap">
            <div className="sec-head reveal">
              <span className="eyebrow">Practice Areas</span>
              <h2 className="sec-title">사건의 무게가 다르면,<br />팀의 깊이도 달라야 합니다</h2>
              <p className="sec-desc">
                정헌은 분야별 전담팀 체제로 운영됩니다. 모든 사건은 해당 분야 10년 이상 경력의
                파트너 변호사가 직접 지휘하며, 판사·검사·국세청 출신 전문위원이 함께 전략을 설계합니다.
              </p>
            </div>

            <div className="practice-grid">
              {PRACTICES.map((p) => (
                <article key={p.num} className={`practice-card reveal ${p.delay}`.trim()}>
                  <span className="practice-num">{p.num}</span>
                  {p.icon}
                  <h3>{p.title}<small>{p.en}</small></h3>
                  <p>{p.desc}</p>
                  <ul className="practice-tags">
                    {p.tags.map((t) => <li key={t}>{t}</li>)}
                  </ul>
                  <span className="practice-more">
                    자세히 보기
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                      <path d="M2 7h9M7.5 3 11.5 7 7.5 11" stroke="currentColor" strokeWidth="1.4" />
                    </svg>
                  </span>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ============================ 실적 수치 ============================ */}
        <section className="record" id="t21-record" aria-label="승소 실적">
          <div className="wrap">
            <div className="record-head">
              <div className="reveal">
                <span className="eyebrow">Records</span>
                <h2 className="sec-title">숫자는 과장하지 않습니다</h2>
              </div>
              <p className="record-note reveal reveal-d1">
                아래 수치는 2025년 12월 말 기준 내부 사건관리시스템 집계이며,
                승소율은 일부승소를 포함한 본안사건 기준입니다.
              </p>
            </div>

            <div className="stats-grid reveal">
              {STATS.map((s) => (
                <div className="stat" key={s.label}>
                  <div className="stat-num">
                    <span
                      className="count"
                      data-target={s.target}
                      data-decimal={s.decimal}
                      data-comma={s.comma ? '1' : '0'}
                    >
                      0
                    </span>
                    <span className="unit">{s.unit}</span>
                  </div>
                  <div className="stat-label">{s.label}</div>
                  <p className="stat-sub">{s.sub}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ============================ 구성원 ============================ */}
        <section className="people" id="t21-people" aria-label="구성원 소개">
          <div className="wrap">
            <div className="sec-head reveal">
              <span className="eyebrow">People</span>
              <h2 className="sec-title">기록 앞에서 겸손하고,<br />법정에서 단단한 사람들</h2>
              <p className="sec-desc">
                정헌의 변호사는 전원이 실명과 이력을 공개합니다. 사건을 배당받는 것이 아니라,
                분야에 맞는 변호사가 사건을 선택해 처음부터 끝까지 직접 수행합니다.
              </p>
            </div>

            <div className="people-grid">
              {PEOPLE.map((m) => (
                <article key={m.name} className={`person reveal ${m.delay}`.trim()}>
                  <div className={`monogram ${m.monoClass}`}>
                    <span>{m.mono}</span>
                    <small>{m.roleEn}</small>
                  </div>
                  <h3>{m.name} <small>{m.title}</small></h3>
                  <p className="person-role">{m.role}</p>
                  <ul>
                    {m.career.map((c) => <li key={c}>{c}</li>)}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ============================ 진행 프로세스 ============================ */}
        <section className="process" id="t21-process" aria-label="사건 진행 절차">
          <div className="wrap">
            <div className="sec-head reveal">
              <span className="eyebrow">Process</span>
              <h2 className="sec-title">의뢰부터 종결까지,<br />모든 단계를 투명하게</h2>
              <p className="sec-desc">
                "지금 내 사건이 어디쯤 와 있는지 모르겠다"는 말이 나오지 않도록,
                정헌은 5단계 표준 절차와 단계별 서면 보고를 원칙으로 합니다.
              </p>
            </div>

            <ol className="process-list">
              {STEPS.map((s) => (
                <li key={s.no} className="step reveal">
                  <span className="step-no" aria-hidden="true">{s.no}</span>
                  <h3>{s.title}<small>{s.en}</small></h3>
                  <p>{s.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ============================ 의뢰인 후기 ============================ */}
        <section className="voices" aria-label="의뢰인 후기">
          <div className="wrap">
            <div className="sec-head reveal">
              <span className="eyebrow">Client Voices</span>
              <h2 className="sec-title">의뢰인이 기억하는 정헌</h2>
              <p className="sec-desc">개인정보 보호를 위해 의뢰인 성명은 이니셜로, 사건 내용은 동의 범위 내에서만 표기합니다.</p>
            </div>

            <div className="voices-grid">
              {VOICES.map((v) => (
                <article key={v.who} className={`voice reveal ${v.delay}`.trim()}>
                  <span className="voice-mark" aria-hidden="true">“</span>
                  <p>{v.quote}</p>
                  <footer>
                    <b>{v.who}</b>
                    <small>{v.what}</small>
                  </footer>
                  <span className="voice-tag">{v.tag}</span>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ============================ 상담 문의 ============================ */}
        <section className="contact" id="t21-contact" aria-label="상담 문의">
          <div className="wrap">
            <div className="contact-grid">
              <div className="contact-info reveal">
                <span className="eyebrow">Consultation</span>
                <h2 className="sec-title">가장 빠른 해결은,<br />가장 빠른 상담입니다</h2>
                <p className="sec-desc">
                  소멸시효, 항소기간, 영장 심사 — 법률 문제는 대부분 시간과의 싸움입니다.
                  망설이는 사이 선택지가 줄어듭니다. 지금 상황 그대로 말씀해 주세요.
                </p>
                <dl className="contact-lines">
                  <div className="contact-line">
                    <dt>대표번호</dt>
                    <dd><b>02-6952-0294</b><small>평일 09:00–19:00 · 토요일 예약 상담</small></dd>
                  </div>
                  <div className="contact-line">
                    <dt>긴급 핫라인</dt>
                    <dd><b>010-4200-2494</b><small>형사 사건 24시간 · 압수수색/체포 시 즉시 연결</small></dd>
                  </div>
                  <div className="contact-line">
                    <dt>이메일</dt>
                    <dd>consult@jeongheon.law<small>영업일 기준 4시간 내 회신 원칙</small></dd>
                  </div>
                  <div className="contact-line">
                    <dt>오시는 길</dt>
                    <dd>서울특별시 서초구 법원로 218, 정헌빌딩 7–9층<small>서초역 6번 출구 도보 4분 · 지하 주차 지원</small></dd>
                  </div>
                </dl>
              </div>

              <form className="consult-form reveal reveal-d1" ref={formRef} onSubmit={onSubmit} noValidate>
                <div className="form-head">
                  <h3>온라인 상담 예약</h3>
                  <p>남겨주신 내용은 담당 분야 변호사가 직접 검토한 뒤 연락드립니다. 모든 상담 내용은 변호사법 제26조에 따라 비밀이 유지됩니다.</p>
                </div>
                {submitted && (
                  <p className="form-success" ref={successRef} role="status">
                    상담 신청이 정상적으로 접수되었습니다. 영업일 기준 4시간 이내에 담당 변호사가 기재해 주신 연락처로 연락드리겠습니다.
                  </p>
                )}
                <div className="form-row">
                  <div className="field">
                    <label htmlFor="t21-f-name">성함 <i>*</i></label>
                    <input type="text" id="t21-f-name" name="name" placeholder="홍길동" autoComplete="name" required />
                  </div>
                  <div className="field">
                    <label htmlFor="t21-f-phone">연락처 <i>*</i></label>
                    <input type="tel" id="t21-f-phone" name="phone" placeholder="010-0000-0000" autoComplete="tel" required />
                  </div>
                </div>
                <div className="field">
                  <label htmlFor="t21-f-area">상담 분야 <i>*</i></label>
                  <select id="t21-f-area" name="area" defaultValue="" required>
                    <option value="" disabled>분야를 선택해 주세요</option>
                    <option value="corporate">기업법무 · M&A · 계약</option>
                    <option value="civil">민사 · 건설 · 부동산 분쟁</option>
                    <option value="criminal">형사 사건 (긴급 시 핫라인 이용)</option>
                    <option value="tax">조세 · 세무조사 · 행정</option>
                    <option value="etc">기타 / 분야를 모르겠습니다</option>
                  </select>
                </div>
                <div className="field">
                  <label htmlFor="t21-f-msg">상담 내용 <i>*</i></label>
                  <textarea
                    id="t21-f-msg"
                    name="message"
                    placeholder="사건 경위를 시간 순서대로 간단히 적어주세요. 소장·통지서 등을 받으셨다면 받은 날짜를 꼭 함께 적어주세요."
                    required
                  />
                </div>
                <label className="form-agree">
                  <input type="checkbox" name="agree" required />
                  <span>
                    개인정보 수집·이용에 동의합니다. 수집 항목(성함·연락처·상담 내용)은 상담 목적 외에 사용되지 않으며,
                    상담 종료 후 지체 없이 파기됩니다. <a href="#t21-contact" onClick={(e) => e.preventDefault()}>자세히 보기</a>
                  </span>
                </label>
                <button type="submit" className="btn btn-primary form-submit">상담 신청하기</button>
                <p className="form-note">초기 상담 30분 무료 · 수임 강요 없음 · 비밀 보장</p>
              </form>
            </div>
          </div>
        </section>

        {/* ============================ FAQ ============================ */}
        <section className="faq" id="t21-faq" aria-label="자주 묻는 질문">
          <div className="wrap">
            <div className="sec-head reveal">
              <span className="eyebrow">FAQ</span>
              <h2 className="sec-title">자주 묻는 질문</h2>
              <p className="sec-desc">상담 전 가장 많이 받는 질문을 모았습니다. 여기에 없는 내용은 대표번호나 상담 폼으로 문의해 주세요.</p>
            </div>

            <div className="faq-list reveal">
              {FAQS.map((f, i) => (
                <div key={f.q} className={`faq-item${openFaq === i ? ' open' : ''}`}>
                  <button
                    type="button"
                    className="faq-q"
                    aria-expanded={openFaq === i}
                    onClick={() => setOpenFaq(openFaq === i ? -1 : i)}
                  >
                    <span className="q-mark" aria-hidden="true">Q.</span>
                    <span className="q-text">{f.q}</span>
                    <span className="q-icon" aria-hidden="true">
                      <svg viewBox="0 0 12 12" fill="none">
                        <path d="M6 1v10M1 6h10" stroke="currentColor" strokeWidth="1.4" />
                      </svg>
                    </span>
                  </button>
                  <div className="faq-a">
                    <div className="faq-a-outer">
                      <div className="faq-a-inner">{f.a}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* ============================ 푸터 ============================ */}
      <footer className="site-footer" aria-label="사이트 정보">
        <div className="wrap">
          <div className="footer-grid">
            <div className="footer-brand">
              <a href="#t21-top" className="brand" aria-label="법무법인 정헌" onClick={(e) => { e.preventDefault(); scrollTop(); }}>
                <span className="brand-mark" aria-hidden="true">正</span>
                <span className="brand-text">
                  <strong>법무법인 정헌</strong>
                  <small>Jeongheon LLC</small>
                </span>
              </a>
              <p>
                1994년 설립된 법무법인 정헌은 기업법무·송무·형사·조세 분야의
                전담팀 체제로 운영되는 종합 로펌입니다. 원칙이 이기는 법을,
                판결로 증명합니다.
              </p>
            </div>
            <div className="footer-col">
              <h4>업무분야</h4>
              <ul>
                <li><a href="#t21-practice" onClick={(e) => goTo(e, '#t21-practice')}>기업법무 · M&A</a></li>
                <li><a href="#t21-practice" onClick={(e) => goTo(e, '#t21-practice')}>민사 · 상사 송무</a></li>
                <li><a href="#t21-practice" onClick={(e) => goTo(e, '#t21-practice')}>형사 대응</a></li>
                <li><a href="#t21-practice" onClick={(e) => goTo(e, '#t21-practice')}>조세 · 행정</a></li>
              </ul>
            </div>
            <div className="footer-col">
              <h4>법인 안내</h4>
              <ul>
                <li><a href="#t21-record" onClick={(e) => goTo(e, '#t21-record')}>승소 실적</a></li>
                <li><a href="#t21-people" onClick={(e) => goTo(e, '#t21-people')}>구성원 소개</a></li>
                <li><a href="#t21-process" onClick={(e) => goTo(e, '#t21-process')}>사건 진행 절차</a></li>
                <li><a href="#t21-faq" onClick={(e) => goTo(e, '#t21-faq')}>자주 묻는 질문</a></li>
              </ul>
            </div>
            <div className="footer-col">
              <h4>상담 채널</h4>
              <ul>
                <li>대표 02-6952-0294</li>
                <li>긴급 010-4200-2494</li>
                <li>consult@jeongheon.law</li>
                <li><a href="#t21-contact" onClick={(e) => goTo(e, '#t21-contact')}>온라인 상담 예약</a></li>
              </ul>
            </div>
          </div>

          <div className="footer-legal">
            <b>법무법인 정헌</b><span className="sep">|</span>대표변호사 정민헌<span className="sep">|</span>사업자등록번호 214-88-03927<span className="sep">|</span>광고책임변호사 정민헌<br />
            서울특별시 서초구 법원로 218, 정헌빌딩 7–9층 (서초동)<span className="sep">|</span>대표전화 02-6952-0294<span className="sep">|</span>팩스 02-6952-0295<br />
            본 웹사이트의 내용은 일반적인 정보 제공을 위한 것으로, 구체적 사안에 대한 법률 자문이 아닙니다. 개별 사안은 반드시 변호사와 상담하시기 바랍니다.
          </div>

          <div className="footer-bottom">
            <span>© 2026 Jeongheon LLC. All rights reserved. 본 페이지는 템플릿 시연용 가상 법무법인입니다.</span>
            <nav aria-label="약관 메뉴">
              <a href="#t21-top" onClick={(e) => e.preventDefault()}>개인정보처리방침</a>
              <a href="#t21-top" onClick={(e) => e.preventDefault()}>이용약관</a>
              <a href="#t21-top" onClick={(e) => e.preventDefault()}>이메일무단수집거부</a>
            </nav>
          </div>
        </div>
      </footer>

      <button type="button" className={`to-top${showTop ? ' show' : ''}`} aria-label="맨 위로 이동" onClick={scrollTop}>
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <path d="M8 13V3M3.5 7 8 2.5 12.5 7" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      </button>
    </div>
  );
}
