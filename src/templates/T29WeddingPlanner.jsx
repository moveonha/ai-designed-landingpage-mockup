// 메종 드 플뢰르 웨딩 플래닝 스튜디오 / 웨딩 플래너 랜딩페이지 템플릿 / 아이보리 #faf7f2 + 더스티 로즈 #c98a8a
import { useEffect, useRef, useState } from 'react';

export const meta = {
  id: '29',
  name: '웨딩 플래너 스튜디오',
  brand: '메종 드 플뢰르',
  category: '교육·이벤트',
  color: 'linear-gradient(135deg,#faf7f2 0%,#e6c8c8 55%,#c98a8a 100%)',
  concept: '아이보리+더스티 로즈, 세리프 디스플레이와 플로럴 라인 드로잉의 하이엔드 웨딩 매거진 무드',
};

/* ── 공용 아이콘 ─────────────────────────────────────────── */
function CheckIcon() {
  return (
    <svg viewBox="0 0 17 17" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <path d="M3 9l4 4 7-8" />
    </svg>
  );
}
function CrossIcon() {
  return (
    <svg viewBox="0 0 17 17" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <path d="M4 4l9 9M13 4l-9 9" />
    </svg>
  );
}
function LogoMark() {
  return (
    <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
      <circle cx="12.5" cy="18" r="7.5" />
      <circle cx="19.5" cy="18" r="7.5" />
      <path d="M16 6.5c1.8 1.4 1.8 3.6 0 5-1.8-1.4-1.8-3.6 0-5z" />
    </svg>
  );
}
function Stars() {
  return (
    <div className="review__stars" aria-label="별점 5점 만점에 5점">
      {[0, 1, 2, 3, 4].map((i) => (
        <svg key={i} viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
          <path d="M8 1l2.1 4.4 4.9.7-3.5 3.4.8 4.8L8 12l-4.3 2.3.8-4.8L1 6.1l4.9-.7z" />
        </svg>
      ))}
    </div>
  );
}

/* ── FAQ 아이템 ──────────────────────────────────────────── */
function FaqItem({ no, q, a, open, onToggle }) {
  const bodyRef = useRef(null);
  return (
    <div className={`faq-item${open ? ' is-open' : ''}`}>
      <button className="faq-item__q" aria-expanded={open} onClick={onToggle}>
        <span>
          <span className="no">{no}.</span>
          {q}
        </span>
        <span className="faq-item__icon">
          <svg viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
            <path d="M7 1v12M1 7h12" />
          </svg>
        </span>
      </button>
      <div
        className="faq-item__a"
        ref={bodyRef}
        style={{ maxHeight: open && bodyRef.current ? `${bodyRef.current.scrollHeight}px` : '0px' }}
      >
        <p>{a}</p>
      </div>
    </div>
  );
}

/* ── 데이터 ──────────────────────────────────────────────── */
const FAQS = [
  {
    q: '예식까지 6개월밖에 안 남았는데 진행이 가능한가요?',
    a: '가능합니다. 표준 여정은 10~12개월이지만, 단기 준비 커플을 위한 압축 로드맵을 별도로 운영하고 있습니다. 6개월 기준으로 베뉴·스드메를 3주 안에 확정하는 패스트트랙을 적용하며, 실제로 최근 1년간 진행 웨딩의 22%가 6개월 이하 준비였습니다. 단, 성수기(3~5월, 9~11월) 인기 베뉴는 선택지가 줄어들 수 있어 첫 상담을 서두르시길 권합니다.',
  },
  {
    q: '플래닝 비용 외에 숨은 비용이 있지 않을까 걱정돼요.',
    a: '메종 드 플뢰르는 파트너사로부터 어떤 리베이트도 받지 않는 것을 창립 때부터 원칙으로 하고 있습니다. 베뉴·스드메 비용은 파트너사의 실제 견적서를 그대로 공유하며, 저희 수익은 계약서에 명시된 플래닝 비용이 전부입니다. 모든 지출은 공유 시트에서 실시간으로 확인하실 수 있고, 예식 후 최종 정산 리포트를 드립니다.',
  },
  {
    q: '지방이나 해외 예식도 진행하시나요?',
    a: '국내는 전 지역 진행합니다. 부산·제주는 현지 파트너 팀이 있어 서울과 동일한 퀄리티로 운영되며, 그 외 지역은 출장비가 별도 책정됩니다. 해외 예식은 프리미엄 패키지에 한해 발리·하와이·오키나와 세 지역을 진행하고 있으며, 현지 답사 1회가 포함됩니다. 자세한 조건은 상담에서 안내드립니다.',
  },
  {
    q: '이미 식장을 계약했는데, 나머지만 맡길 수 있나요?',
    a: '물론입니다. 베뉴를 이미 확정하신 경우 해당 항목을 제외하고 견적을 조정해 드립니다. 기존 계약서를 가져오시면 위약 조항이나 불리한 조건이 없는지 무료로 검토해 드리고, 확정된 베뉴의 공간 특성에 맞춰 플라워·동선·식순을 설계합니다. 부분 의뢰 커플이 전체의 약 30%를 차지합니다.',
  },
  {
    q: '상담만 받고 계약하지 않아도 되나요?',
    a: '네, 첫 상담은 조건 없이 무료입니다. 90분 상담에서 예산 진단과 준비 로드맵을 정리해 드리며, 상담 후 계약을 권유하는 연락은 일절 드리지 않습니다. 상담 자료는 계약 여부와 관계없이 두 분께 드리니, 셀프 웨딩을 준비하시는 분들께도 도움이 될 것입니다.',
  },
  {
    q: '준비 중 플래너와 잘 맞지 않으면 어떻게 하나요?',
    a: '결혼 준비는 짧게는 반년, 길게는 1년 이상 이어지는 여정이라 합이 무엇보다 중요합니다. 계약 후 1개월 이내에는 사유와 관계없이 담당 플래너 교체를 요청하실 수 있으며, 이후에도 디렉터 면담을 통해 조정이 가능합니다. 지난 3년간 교체 요청률은 1.2%였습니다.',
  },
];

const TIMELINE = [
  {
    d: 'D-12개월',
    title: '첫 만남 & 서사 인터뷰',
    body: '두 분의 이야기, 꿈꾸는 예식의 그림, 전체 예산의 윤곽을 듣습니다. 이 인터뷰가 모든 설계의 기준이 됩니다. 상담 후 1주 내 맞춤 기획안과 견적서를 드립니다.',
  },
  {
    d: 'D-11개월',
    title: '베뉴 투어 & 예식일 확정',
    body: '취향·하객 규모·예산에 맞춘 베뉴 후보를 추리고, 플래너가 동행해 투어합니다. 인기 베뉴는 1년 전 마감되는 경우가 많아 이 시기 확정이 가장 중요합니다.',
  },
  {
    d: 'D-9개월',
    title: '스드메 계약 & 웨딩 무드 확정',
    body: '스튜디오·드레스·메이크업 파트너를 확정하고, 예식 전체의 컬러 팔레트와 플라워 무드보드를 완성합니다. 계약서는 전 항목 플래너가 검토합니다.',
  },
  {
    d: 'D-6개월',
    title: '리허설 촬영 & 청첩장 준비',
    body: '리허설 스냅 촬영을 진행하고, 사진 셀렉과 보정 일정을 관리합니다. 청첩장 문구·디자인과 모바일 청첩장, 하객 리스트 정리를 시작합니다.',
  },
  {
    d: 'D-3개월',
    title: '식순 설계 & 디테일 확정',
    body: '입장 동선과 음악, 주례·사회, 축가, 폐백 여부까지 식순을 완성합니다. 답례품·웰컴보드·포토테이블 등 디테일 아이템도 이 시기에 확정합니다.',
  },
  {
    d: 'D-1개월',
    title: '최종 점검 & 전날 리허설',
    body: '전 파트너사 최종 컨펌 콜, 좌석 배치와 하객 동선 점검을 마치고 예식 전날 베뉴에서 풀 리허설을 진행합니다. 두 분은 걷는 연습만 하시면 됩니다.',
  },
  {
    d: 'D-Day',
    title: '예식 당일 — 두 분은 주인공만',
    body: '새벽 메이크업 동행부터 폐식 후 정산까지 현장 디렉터 팀이 모든 상황을 통제합니다. 돌발 상황 대응 매뉴얼 32항목이 준비되어 있습니다. 오늘만큼은, 아무 걱정 없이 웃으세요.',
    final: true,
  },
];

const REVIEWS = [
  {
    ini: 'JH',
    body: '둘 다 일이 바빠서 결혼 준비를 반쯤 포기했었어요. 첫 상담에서 저희 연애 얘기를 한 시간 넘게 들어주시더니, 식장 조명 색까지 저희가 처음 만난 카페의 노을빛으로 맞춰주셨어요. 본식 날 아버지가 "네 결혼식 같은 결혼식은 처음 본다"고 하셨습니다. 돌발 상황이 두 번 있었다는 건 예식이 다 끝나고 나서야 들었어요.',
    name: '김지현 · 박태윤 부부',
    detail: '2025년 10월 · 더채플앳청담 본식 · 클래식 패키지',
  },
  {
    ini: 'SM',
    body: '하객 60명의 한옥 스몰웨딩이었는데, 규모가 작다고 대충 하는 느낌이 전혀 없었어요. 김재원 플래너님이 예산표를 항목별로 다 열어서 보여주시고, 아낄 곳과 써야 할 곳을 정확히 짚어주셨습니다. 처음 잡은 예산에서 오히려 200만원을 아꼈는데 결과물은 기대 이상이었어요. 마당에 깔린 생화 길은 평생 못 잊을 거예요.',
    name: '이수민 · 정하람 부부',
    detail: '2025년 5월 · 삼청각 한옥 야외 예식 · 스몰웨딩 패키지',
  },
  {
    ini: 'DK',
    body: '신랑인 제가 후기를 씁니다. 저는 결혼식에 큰 관심이 없던 사람인데, 상견례 장소 예약부터 허니문 항공권까지 정말 모든 걸 대신 해주셔서 준비 기간 내내 싸울 일이 없었어요. 예식 일주일 뒤 도착한 정산 리포트를 보고 아내와 "이 돈이 아깝지 않다"고 처음으로 의견이 일치했습니다. 1주년에 꽃까지 보내주실 줄은 몰랐네요.',
    name: '최동규 · 한예린 부부',
    detail: '2024년 12월 · 포시즌스호텔 서울 그랜드볼룸 · 프리미엄 패키지',
  },
];

const PLANNERS = [
  {
    ini: 'SH',
    avatar: 'planner__avatar--a',
    name: '한소이 디렉터',
    role: 'Founder & Creative Director',
    body: '호텔 웨딩 기획 8년을 거쳐 2014년 스튜디오를 열었습니다. "예식의 완성도는 디테일이 아니라 두 사람다움"이라는 철학으로 지금까지 460회의 웨딩을 직접 총괄했습니다.',
    tags: ['호텔·하우스웨딩', '디렉팅 460회', '영어 진행 가능'],
  },
  {
    ini: 'JW',
    avatar: 'planner__avatar--b',
    name: '김재원 수석 플래너',
    role: 'Senior Wedding Planner',
    body: '야외·스몰웨딩 전문. 한옥, 미술관, 루프탑 등 비정형 공간에서의 예식 설계에 강합니다. 예산 배분 컨설팅이 꼼꼼하기로 소문나 재방문 소개율 1위를 지키고 있습니다.',
    tags: ['스몰·야외웨딩', '디렉팅 310회', '예산 설계 전문'],
  },
  {
    ini: 'YR',
    avatar: 'planner__avatar--c',
    name: '서유라 플로럴 디렉터',
    role: 'Floral & Styling Director',
    body: '파리 플로럴 스쿨 수료 후 인하우스 플라워 팀을 이끌고 있습니다. 계절의 꽃으로 공간의 첫인상을 설계하며, 부케 하나에도 두 사람의 이야기를 담는 것을 좋아합니다.',
    tags: ['플라워·스타일링', '공간 연출 520회', '부케 디자인'],
  },
];

const PACKAGES = [
  {
    tier: 'Petite',
    title: '스몰웨딩',
    desc: '하객 100인 이하, 둘만의 온도를 지키고 싶은 커플을 위한 콤팩트 디렉팅.',
    price: '180',
    note: '준비 기간 4~6개월 권장 · VAT 별도',
    cta: '스몰웨딩 상담하기',
    btn: 'btn--ghost',
    items: [
      { on: true, text: '전담 플래너 1:1 배정 & 카카오톡 상시 소통' },
      { on: true, text: '스몰웨딩 특화 베뉴 3곳 큐레이션 & 동행 투어 1회' },
      { on: true, text: '스드메 파트너 연결 & 계약 조건 검토' },
      { on: true, text: '식순 설계 & 사회자 대본 작성' },
      { on: true, text: '예식 당일 현장 디렉터 1인 상주' },
      { on: false, text: '인하우스 플라워 & 공간 스타일링' },
      { on: false, text: '전날 풀 리허설 & 양가 의전 코디' },
    ],
  },
  {
    tier: 'Classique',
    title: '클래식',
    desc: '예식의 처음부터 끝까지, 표준 웨딩 준비의 정석 풀 패키지.',
    price: '340',
    note: '준비 기간 8~12개월 권장 · VAT 별도',
    cta: '클래식 상담하기',
    btn: 'btn--primary',
    featured: true,
    ribbon: '가장 많이 선택하는 구성',
    items: [
      { on: true, strong: true, text: '스몰웨딩 패키지의 모든 항목 포함' },
      { on: true, text: '제휴 베뉴 210곳 중 맞춤 큐레이션 & 동행 투어 3회' },
      { on: true, text: '인하우스 플라워 팀 공간 스타일링 (버진로드·포토월)' },
      { on: true, text: '본식 스냅·DVD 파트너 계약 대행 & 일정 조율' },
      { on: true, text: '예식 전날 풀 리허설 진행' },
      { on: true, text: '당일 현장 디렉터 2인 + 새벽 메이크업 동행' },
      { on: false, text: '허니문·혼수 컨시어지 & 양가 상견례 기획' },
    ],
  },
  {
    tier: 'Première',
    title: '프리미엄',
    desc: '상견례부터 허니문까지, 결혼이라는 계절 전체를 맡기는 화이트글러브 서비스.',
    price: '620',
    note: '준비 기간 10~14개월 권장 · VAT 별도',
    cta: '프리미엄 상담하기',
    btn: 'btn--ghost',
    items: [
      { on: true, strong: true, text: '클래식 패키지의 모든 항목 포함' },
      { on: true, text: '디렉터(한소이) 직접 총괄 & 무제한 대면 미팅' },
      { on: true, text: '양가 상견례 장소 기획 & 의전 코디네이션' },
      { on: true, text: '맞춤 청첩장·웰컴보드·답례품 디자인 디렉팅' },
      { on: true, text: '허니문·혼수·신혼집 입주 일정 컨시어지' },
      { on: true, text: '당일 현장 팀 4인 상주 & 하객 의전 데스크 운영' },
      { on: true, text: '예식 후 정산 리포트 & 1주년 기념 플라워 배송' },
    ],
  },
];

const SERVICES = [
  {
    num: 'No.01',
    title: '토탈 웨딩 디렉팅',
    body: '베뉴 선정부터 스드메, 식순 연출, 당일 진행까지 결혼 준비 전 과정을 전담 플래너가 총괄합니다. 평균 47개의 체크리스트를 대신 관리해 드립니다.',
    icon: (
      <svg viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
        <path d="M14 24s-9-5.6-9-12a5 5 0 0 1 9-3 5 5 0 0 1 9 3c0 6.4-9 12-9 12z" />
      </svg>
    ),
  },
  {
    num: 'No.02',
    title: '베뉴 & 스드메 큐레이션',
    body: '서울·경기 210곳 제휴 베뉴와 검증된 스튜디오·드레스·메이크업 파트너 중 두 분의 취향과 예산에 맞는 조합만 추려 제안합니다.',
    icon: (
      <svg viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
        <rect x="4" y="6" width="20" height="18" rx="2" />
        <path d="M4 11h20M10 3v5M18 3v5" />
      </svg>
    ),
  },
  {
    num: 'No.03',
    title: '플라워 & 공간 연출',
    body: '인하우스 플로리스트 팀이 계절 꽃과 조명, 테이블 스타일링으로 예식 공간의 톤을 통일합니다. 버진로드부터 포토월까지 하나의 무드로.',
    icon: (
      <svg viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
        <path d="M14 4c2 4 1.4 7-2 9 4-.6 6.6.8 8 4 1.4-3.2 4-4.6 8-4-3.4-2-4-5-2-9-2.6 2.6-5.2 3.4-6 3.4S16.6 6.6 14 4z" transform="translate(-3 2) scale(.85)" />
        <path d="M6 22c5-3 11-3 16 0" />
      </svg>
    ),
  },
  {
    num: 'No.04',
    title: '당일 리허설 & 현장 총괄',
    body: '예식 전날 전체 리허설, 당일 새벽 메이크업 동행부터 폐식 정산까지. 현장 디렉터 2인이 상주하며 두 분은 그날의 주인공 역할만 하시면 됩니다.',
    icon: (
      <svg viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
        <circle cx="14" cy="14" r="10" />
        <path d="M14 8v6l4 3" />
      </svg>
    ),
  },
];

const STATS = [
  { target: 1280, suffix: '+', label: '진행한 웨딩' },
  { target: 98.6, decimals: 1, suffix: '%', label: '신랑·신부 만족도' },
  { target: 210, suffix: '곳', label: '제휴 베뉴 & 파트너' },
  { target: 11, suffix: '년', label: '스튜디오 운영' },
];

const NAV_LINKS = [
  { href: '#t29-philosophy', label: '스튜디오' },
  { href: '#t29-services', label: '서비스' },
  { href: '#t29-packages', label: '패키지' },
  { href: '#t29-timeline', label: '준비 과정' },
  { href: '#t29-reviews', label: '후기' },
];

/* ══════════════════════════════════════════════════════════ */
export default function T29WeddingPlanner() {
  const rootRef = useRef(null);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState(-1);
  const [counts, setCounts] = useState(STATS.map(() => 0));

  /* 내비 스크롤 배경 */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  /* 모바일 메뉴 열림 시 body 스크롤 잠금 */
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  /* ESC로 메뉴 닫기 */
  useEffect(() => {
    if (!menuOpen) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  /* 부드러운 앵커 스크롤 (고정 내비 오프셋 보정, 위임 방식) */
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const onClick = (e) => {
      const anchor = e.target.closest('a[href^="#"]');
      if (!anchor || !root.contains(anchor)) return;
      const id = anchor.getAttribute('href');
      if (!id || id.length < 2) return;
      const target = root.querySelector(id);
      if (!target) return;
      e.preventDefault();
      const top = target.getBoundingClientRect().top + window.scrollY - 70;
      window.scrollTo(reduced ? { top } : { top, behavior: 'smooth' });
    };
    root.addEventListener('click', onClick);
    return () => root.removeEventListener('click', onClick);
  }, []);

  /* 스크롤 등장 애니메이션 */
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;
    const els = root.querySelectorAll('.reveal');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || !('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('is-in'));
      return undefined;
    }
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14, rootMargin: '0px 0px -40px 0px' },
    );
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  /* 숫자 카운트업 */
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;
    const statsEl = root.querySelector('.stats');
    if (!statsEl) return undefined;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let rafId = 0;
    let started = false;

    const run = () => {
      if (started) return;
      started = true;
      if (reduced) {
        setCounts(STATS.map((s) => s.target));
        return;
      }
      const duration = 1800;
      let startTime = null;
      const step = (timestamp) => {
        if (startTime === null) startTime = timestamp;
        const progress = Math.min((timestamp - startTime) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        setCounts(STATS.map((s) => s.target * eased));
        if (progress < 1) rafId = requestAnimationFrame(step);
        else setCounts(STATS.map((s) => s.target));
      };
      rafId = requestAnimationFrame(step);
    };

    if (!('IntersectionObserver' in window)) {
      run();
      return () => cancelAnimationFrame(rafId);
    }
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            run();
            obs.disconnect();
          }
        });
      },
      { threshold: 0.35 },
    );
    observer.observe(statsEl);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(rafId);
    };
  }, []);

  const fmt = (value, decimals = 0) =>
    value.toLocaleString('ko-KR', { minimumFractionDigits: decimals, maximumFractionDigits: decimals });

  return (
    <div className="t29" ref={rootRef}>
      <style>{`
@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500&display=swap');

/* ── 토큰 & 베이스 ─────────────────────────────────────── */
.t29{
  --ivory:#faf7f2;
  --ivory-deep:#f3ede3;
  --paper:#fffdf9;
  --rose:#c98a8a;
  --rose-soft:#e6c8c8;
  --rose-mist:#f2e2e0;
  --rose-deep:#9c5f5f;
  --rose-ink:#7d4646;
  --ink:#38302c;
  --ink-soft:#5d534d;
  --line:#e4dbcf;
  --gold:#b39362;
  --shadow-soft:0 20px 50px -22px rgba(120,88,80,.28);
  --serif:'Cormorant Garamond','Times New Roman',serif;
  --sans:'Pretendard Variable',Pretendard,-apple-system,BlinkMacSystemFont,'Apple SD Gothic Neo','Noto Sans KR','Segoe UI',Roboto,sans-serif;
  --ease-out:cubic-bezier(.22,.9,.3,1);
  --nav-h:76px;
  font-family:var(--sans);
  background:var(--ivory);
  color:var(--ink);
  line-height:1.7;
  font-size:16px;
  overflow-x:hidden;
  letter-spacing:-.01em;
}
.t29 *,.t29 *::before,.t29 *::after{margin:0;padding:0;box-sizing:border-box}
.t29 img,.t29 svg{max-width:100%;display:block}
.t29 a{color:inherit;text-decoration:none}
.t29 ul,.t29 ol{list-style:none}
.t29 button{font-family:inherit;cursor:pointer;background:none;border:none;color:inherit}
.t29 ::selection{background:var(--rose-soft);color:var(--rose-ink)}

/* ── 타이포 & 공용 ────────────────────────────────────── */
.t29 .container{width:min(1140px,calc(100% - 48px));margin-inline:auto}
.t29 .section{padding:clamp(84px,11vw,140px) 0;position:relative}
.t29 .section--tinted{background:linear-gradient(180deg,var(--ivory) 0%,var(--ivory-deep) 50%,var(--ivory) 100%)}
.t29 .eyebrow{
  display:inline-flex;align-items:center;gap:12px;
  font-family:var(--serif);font-size:clamp(.85rem,1.1vw,.95rem);
  letter-spacing:.34em;text-transform:uppercase;color:var(--rose-deep);
  margin-bottom:18px;font-weight:500;
}
.t29 .eyebrow::before,.t29 .eyebrow--center::after{content:"";width:34px;height:1px;background:var(--rose)}
.t29 .sec-title{
  font-family:var(--serif);
  font-size:clamp(1.9rem,4.2vw,3.1rem);
  font-weight:500;line-height:1.25;letter-spacing:.01em;
  color:var(--ink);
}
.t29 .sec-title .kr{font-family:var(--sans);font-weight:600;letter-spacing:-.02em}
.t29 .sec-title em{font-style:italic;color:var(--rose-deep)}
.t29 .sec-lede{
  margin-top:20px;max-width:560px;
  color:var(--ink-soft);font-size:clamp(.98rem,1.4vw,1.08rem);line-height:1.85;
}
.t29 .sec-head{margin-bottom:clamp(44px,6vw,72px)}
.t29 .sec-head--center{text-align:center}
.t29 .sec-head--center .sec-lede{margin-inline:auto}

.t29 .divider{line-height:0;color:var(--rose-soft)}
.t29 .divider svg{width:100%;height:clamp(36px,6vw,70px)}

.t29 .btn{
  display:inline-flex;align-items:center;justify-content:center;gap:10px;
  padding:16px 34px;border-radius:999px;
  font-size:.95rem;font-weight:600;letter-spacing:.02em;
  transition:transform .35s var(--ease-out),box-shadow .35s var(--ease-out),background .35s,color .35s,border-color .35s;
  position:relative;overflow:hidden;
}
.t29 .btn--primary{
  background:linear-gradient(135deg,var(--rose) 0%,var(--rose-deep) 100%);
  color:#fff;box-shadow:0 14px 30px -14px rgba(156,95,95,.55);
}
.t29 .btn--primary:hover{transform:translateY(-3px);box-shadow:0 20px 38px -14px rgba(156,95,95,.6)}
.t29 .btn--ghost{border:1px solid var(--rose);color:var(--rose-ink);background:transparent}
.t29 .btn--ghost:hover{background:var(--rose-mist);transform:translateY(-3px)}
.t29 .btn--light{background:#fff;color:var(--rose-ink);box-shadow:var(--shadow-soft)}
.t29 .btn--light:hover{transform:translateY(-3px)}
.t29 .btn svg{width:16px;height:16px;flex:none}

.t29 .reveal{opacity:0;transform:translateY(28px);transition:opacity .9s var(--ease-out),transform .9s var(--ease-out)}
.t29 .reveal.is-in{opacity:1;transform:none}
.t29 .reveal[data-delay="1"]{transition-delay:.12s}
.t29 .reveal[data-delay="2"]{transition-delay:.24s}
.t29 .reveal[data-delay="3"]{transition-delay:.36s}
.t29 .reveal[data-delay="4"]{transition-delay:.48s}

/* ── 내비게이션 ───────────────────────────────────────── */
.t29 .nav{
  position:fixed;inset:0 0 auto 0;z-index:100;height:var(--nav-h);
  display:flex;align-items:center;
  transition:background .4s,box-shadow .4s,backdrop-filter .4s;
}
.t29 .nav.is-scrolled{
  background:rgba(250,247,242,.92);
  backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);
  box-shadow:0 1px 0 var(--line),0 12px 30px -24px rgba(120,88,80,.4);
}
.t29 .nav__inner{display:flex;align-items:center;justify-content:space-between;width:min(1240px,calc(100% - 48px));margin-inline:auto}
.t29 .nav__logo{display:flex;align-items:center;gap:10px}
.t29 .nav__logo svg{width:30px;height:30px;color:var(--rose-deep)}
.t29 .nav__wordmark{font-family:var(--serif);font-size:1.22rem;letter-spacing:.16em;font-weight:600;color:var(--ink)}
.t29 .nav__wordmark small{display:block;font-family:var(--sans);font-size:.6rem;letter-spacing:.4em;color:var(--rose-deep);font-weight:500;margin-top:-2px}
.t29 .nav__links{display:flex;align-items:center;gap:clamp(18px,2.6vw,38px)}
.t29 .nav__links a{
  font-size:.92rem;font-weight:500;color:var(--ink-soft);
  position:relative;padding:6px 0;transition:color .3s;
}
.t29 .nav__links a::after{
  content:"";position:absolute;left:0;bottom:0;width:100%;height:1px;
  background:var(--rose-deep);transform:scaleX(0);transform-origin:right;
  transition:transform .4s var(--ease-out);
}
.t29 .nav__links a:hover{color:var(--rose-ink)}
.t29 .nav__links a:hover::after{transform:scaleX(1);transform-origin:left}
.t29 .nav__cta{padding:11px 24px;font-size:.88rem}
.t29 .nav__cta::after{display:none}
.t29 .nav__burger{
  display:none;width:44px;height:44px;position:relative;z-index:110;
  flex-direction:column;align-items:center;justify-content:center;gap:6px;
}
.t29 .nav__burger span{
  display:block;width:24px;height:2px;background:var(--ink);border-radius:2px;
  transition:transform .35s var(--ease-out),opacity .3s;
}
.t29 .nav__burger.is-open span:nth-child(1){transform:translateY(8px) rotate(45deg)}
.t29 .nav__burger.is-open span:nth-child(2){opacity:0}
.t29 .nav__burger.is-open span:nth-child(3){transform:translateY(-8px) rotate(-45deg)}
.t29 .nav__mobile{
  position:fixed;inset:0;z-index:105;background:var(--ivory);
  display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;
  opacity:0;visibility:hidden;transition:opacity .45s var(--ease-out),visibility .45s;
}
.t29 .nav__mobile.is-open{opacity:1;visibility:visible}
.t29 .nav__mobile a{
  font-family:var(--serif);font-size:1.6rem;letter-spacing:.06em;color:var(--ink);
  padding:10px 20px;opacity:0;transform:translateY(14px);
  transition:opacity .5s var(--ease-out),transform .5s var(--ease-out),color .3s;
}
.t29 .nav__mobile.is-open a{opacity:1;transform:none}
.t29 .nav__mobile.is-open a:nth-child(2){transition-delay:.06s}
.t29 .nav__mobile.is-open a:nth-child(3){transition-delay:.12s}
.t29 .nav__mobile.is-open a:nth-child(4){transition-delay:.18s}
.t29 .nav__mobile.is-open a:nth-child(5){transition-delay:.24s}
.t29 .nav__mobile.is-open a:nth-child(6){transition-delay:.3s}
.t29 .nav__mobile.is-open a:nth-child(7){transition-delay:.36s}
.t29 .nav__mobile a:hover{color:var(--rose-deep)}
.t29 .nav__mobile-deco{margin-top:26px;color:var(--rose-soft)}

/* ── 히어로 ──────────────────────────────────────────── */
.t29 .hero{
  min-height:100svh;display:flex;align-items:center;
  padding:calc(var(--nav-h) + 40px) 0 80px;position:relative;overflow:hidden;
  background:
    radial-gradient(58% 46% at 82% 18%,rgba(230,200,200,.5) 0%,transparent 70%),
    radial-gradient(46% 40% at 8% 88%,rgba(242,226,224,.7) 0%,transparent 70%),
    var(--ivory);
}
.t29 .hero__inner{display:grid;grid-template-columns:1.08fr .92fr;gap:clamp(40px,6vw,90px);align-items:center}
.t29 .hero__eyebrow{
  display:inline-flex;align-items:center;gap:12px;
  font-family:var(--serif);letter-spacing:.36em;text-transform:uppercase;
  font-size:.82rem;color:var(--rose-deep);margin-bottom:26px;font-weight:500;
}
.t29 .hero__eyebrow::before{content:"";width:44px;height:1px;background:var(--rose)}
.t29 .hero__title{
  font-family:var(--serif);font-weight:500;line-height:1.16;letter-spacing:.005em;
  font-size:clamp(2.5rem,6.4vw,4.6rem);color:var(--ink);
}
.t29 .hero__title .kr{
  display:block;font-family:var(--sans);font-weight:600;letter-spacing:-.03em;
  font-size:clamp(1.7rem,4.4vw,3.1rem);margin-top:10px;
}
.t29 .hero__title em{font-style:italic;color:var(--rose-deep)}
.t29 .hero__title .kr em{font-family:var(--serif)}
.t29 .hero__lede{
  margin-top:26px;max-width:480px;color:var(--ink-soft);
  font-size:clamp(1rem,1.5vw,1.12rem);line-height:1.9;
}
.t29 .hero__actions{display:flex;flex-wrap:wrap;gap:14px;margin-top:38px}
.t29 .hero__meta{
  display:flex;flex-wrap:wrap;gap:clamp(20px,3vw,44px);margin-top:52px;
  padding-top:28px;border-top:1px solid var(--line);
}
.t29 .hero__meta div strong{
  display:block;font-family:var(--serif);font-size:1.6rem;color:var(--rose-ink);
  font-weight:600;letter-spacing:.02em;
}
.t29 .hero__meta div span{font-size:.82rem;color:var(--ink-soft);letter-spacing:.04em}
.t29 .hero__art{position:relative;display:flex;justify-content:center}
.t29 .hero__art-frame{
  width:min(440px,100%);aspect-ratio:4/5;position:relative;
  background:linear-gradient(160deg,var(--paper) 0%,var(--rose-mist) 55%,var(--rose-soft) 130%);
  border:1px solid rgba(201,138,138,.35);
  border-radius:240px 240px 18px 18px;
  box-shadow:var(--shadow-soft);
  display:flex;align-items:center;justify-content:center;overflow:hidden;
}
.t29 .hero__art-frame::before{
  content:"";position:absolute;inset:14px;border:1px solid rgba(201,138,138,.4);
  border-radius:226px 226px 10px 10px;pointer-events:none;
}
.t29 .hero__art-svg{width:78%;height:auto;color:var(--rose-deep)}
.t29 .hero__badge{
  position:absolute;bottom:26px;left:0;
  background:rgba(255,253,249,.94);border:1px solid var(--line);
  border-radius:16px;padding:16px 22px;box-shadow:var(--shadow-soft);
  display:flex;align-items:center;gap:14px;backdrop-filter:blur(6px);
}
.t29 .hero__badge svg{width:34px;height:34px;color:var(--rose-deep);flex:none}
.t29 .hero__badge strong{display:block;font-size:.95rem;letter-spacing:-.01em}
.t29 .hero__badge span{font-size:.78rem;color:var(--ink-soft)}
.t29 .hero__petal{position:absolute;color:var(--rose-soft);opacity:.8;pointer-events:none}
.t29 .hero__petal--1{top:12%;left:4%;width:52px;animation:t29-floaty 7s ease-in-out infinite}
.t29 .hero__petal--2{bottom:16%;right:6%;width:64px;animation:t29-floaty 8.5s ease-in-out 1.2s infinite}
@keyframes t29-floaty{0%,100%{transform:translateY(0) rotate(0deg)}50%{transform:translateY(-16px) rotate(8deg)}}

/* ── 철학 ────────────────────────────────────────────── */
.t29 .philosophy__grid{display:grid;grid-template-columns:.9fr 1.1fr;gap:clamp(40px,6vw,90px);align-items:center}
.t29 .philosophy__quote{
  font-family:var(--serif);font-size:clamp(1.4rem,2.6vw,2rem);line-height:1.55;
  font-weight:500;color:var(--ink);font-style:italic;
}
.t29 .philosophy__quote strong{color:var(--rose-ink);font-style:normal;font-family:var(--sans);font-weight:600;font-size:.92em;letter-spacing:-.02em}
.t29 .philosophy__body p{color:var(--ink-soft);line-height:1.95;font-size:1.02rem}
.t29 .philosophy__body p + p{margin-top:18px}
.t29 .philosophy__sign{margin-top:30px;font-family:var(--serif);font-style:italic;font-size:1.25rem;color:var(--rose-deep)}
.t29 .philosophy__flourish{margin-bottom:26px;color:var(--rose);width:88px}

/* ── 서비스 ──────────────────────────────────────────── */
.t29 .services__grid{display:grid;grid-template-columns:repeat(4,1fr);gap:22px}
.t29 .svc-card{
  background:var(--paper);border:1px solid var(--line);border-radius:20px;
  padding:38px 28px 34px;position:relative;overflow:hidden;
  transition:transform .45s var(--ease-out),box-shadow .45s var(--ease-out),border-color .45s;
}
.t29 .svc-card::after{
  content:"";position:absolute;left:28px;right:28px;bottom:0;height:2px;
  background:linear-gradient(90deg,var(--rose),var(--gold));
  transform:scaleX(0);transform-origin:left;transition:transform .5s var(--ease-out);
}
.t29 .svc-card:hover{transform:translateY(-8px);box-shadow:var(--shadow-soft);border-color:var(--rose-soft)}
.t29 .svc-card:hover::after{transform:scaleX(1)}
.t29 .svc-card__icon{
  width:58px;height:58px;border-radius:50%;margin-bottom:22px;
  background:var(--rose-mist);display:flex;align-items:center;justify-content:center;
  color:var(--rose-deep);
}
.t29 .svc-card__icon svg{width:28px;height:28px}
.t29 .svc-card__num{
  position:absolute;top:24px;right:26px;font-family:var(--serif);font-style:italic;
  font-size:1.05rem;color:var(--rose);letter-spacing:.06em;
}
.t29 .svc-card h3{font-size:1.14rem;font-weight:700;letter-spacing:-.02em;margin-bottom:12px}
.t29 .svc-card p{font-size:.92rem;color:var(--ink-soft);line-height:1.8}

/* ── 플래너 ──────────────────────────────────────────── */
.t29 .planners__grid{display:grid;grid-template-columns:repeat(3,1fr);gap:26px}
.t29 .planner{
  background:var(--paper);border:1px solid var(--line);border-radius:22px;
  padding:40px 30px 34px;text-align:center;position:relative;
  transition:transform .45s var(--ease-out),box-shadow .45s var(--ease-out);
}
.t29 .planner:hover{transform:translateY(-8px);box-shadow:var(--shadow-soft)}
.t29 .planner__avatar{
  width:108px;height:108px;margin:0 auto 20px;border-radius:50%;
  display:flex;align-items:center;justify-content:center;position:relative;
  color:#fff;font-family:var(--serif);font-size:2rem;font-weight:500;letter-spacing:.05em;
}
.t29 .planner__avatar::after{
  content:"";position:absolute;inset:-7px;border-radius:50%;
  border:1px dashed var(--rose);opacity:.6;
  transition:transform .6s var(--ease-out);
}
.t29 .planner:hover .planner__avatar::after{transform:rotate(40deg)}
.t29 .planner__avatar--a{background:linear-gradient(140deg,#c98a8a,#9c5f5f)}
.t29 .planner__avatar--b{background:linear-gradient(140deg,#b39362,#8a6d3f)}
.t29 .planner__avatar--c{background:linear-gradient(140deg,#a58ba0,#6f5670)}
.t29 .planner h3{font-size:1.16rem;font-weight:700;letter-spacing:-.02em}
.t29 .planner__role{
  font-family:var(--serif);font-style:italic;color:var(--rose-deep);
  font-size:.95rem;letter-spacing:.05em;margin:4px 0 16px;display:block;
}
.t29 .planner p{font-size:.92rem;color:var(--ink-soft);line-height:1.85}
.t29 .planner__tags{display:flex;flex-wrap:wrap;justify-content:center;gap:8px;margin-top:18px}
.t29 .planner__tags span{
  font-size:.75rem;padding:5px 12px;border-radius:999px;
  background:var(--rose-mist);color:var(--rose-ink);font-weight:600;letter-spacing:.01em;
}

/* ── 수치 ────────────────────────────────────────────── */
.t29 .stats{
  background:linear-gradient(150deg,#4a3a37 0%,#5d4441 55%,#7d4646 130%);
  color:var(--ivory);overflow:hidden;position:relative;
}
.t29 .stats::before{
  content:"";position:absolute;inset:0;opacity:.14;pointer-events:none;
  background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120' viewBox='0 0 120 120'%3E%3Cpath d='M60 18c6 12 4 20-6 26 12-2 20 2 24 12 4-10 12-14 24-12-10-6-12-14-6-26-8 8-16 10-18 10s-10-2-18-10z' fill='none' stroke='%23e6c8c8' stroke-width='1'/%3E%3C/svg%3E");
}
.t29 .stats__grid{display:grid;grid-template-columns:repeat(4,1fr);gap:30px;text-align:center;position:relative}
.t29 .stat strong{
  display:block;font-family:var(--serif);font-weight:500;
  font-size:clamp(2.4rem,4.6vw,3.6rem);letter-spacing:.02em;line-height:1.1;
}
.t29 .stat strong .suffix{font-size:.55em;font-style:italic;color:var(--rose-soft);margin-left:2px}
.t29 .stat > span{display:block;margin-top:10px;font-size:.9rem;color:rgba(250,247,242,.78);letter-spacing:.06em}
.t29 .stat::after{
  content:"";display:block;width:30px;height:1px;background:var(--rose-soft);
  margin:18px auto 0;opacity:.6;
}

/* ── 패키지 ──────────────────────────────────────────── */
.t29 .packages__grid{display:grid;grid-template-columns:repeat(3,1fr);gap:26px;align-items:stretch}
.t29 .pkg{
  background:var(--paper);border:1px solid var(--line);border-radius:26px;
  padding:44px 34px 38px;display:flex;flex-direction:column;position:relative;
  transition:transform .45s var(--ease-out),box-shadow .45s var(--ease-out),border-color .45s;
}
.t29 .pkg:hover{transform:translateY(-8px);box-shadow:var(--shadow-soft);border-color:var(--rose-soft)}
.t29 .pkg--featured{
  background:linear-gradient(175deg,#fffdf9 0%,var(--rose-mist) 130%);
  border:1.5px solid var(--rose);box-shadow:var(--shadow-soft);
}
.t29 .pkg__ribbon{
  position:absolute;top:-15px;left:50%;transform:translateX(-50%);
  background:linear-gradient(135deg,var(--rose),var(--rose-deep));color:#fff;
  font-size:.75rem;font-weight:700;letter-spacing:.14em;
  padding:7px 20px;border-radius:999px;white-space:nowrap;
  box-shadow:0 8px 18px -8px rgba(156,95,95,.6);
}
.t29 .pkg__name{
  font-family:var(--serif);font-style:italic;font-size:1.05rem;
  letter-spacing:.2em;color:var(--rose-deep);text-transform:uppercase;
}
.t29 .pkg__title{font-size:1.5rem;font-weight:700;letter-spacing:-.02em;margin:8px 0 6px}
.t29 .pkg__desc{font-size:.9rem;color:var(--ink-soft);min-height:48px}
.t29 .pkg__price{
  margin:22px 0 6px;font-family:var(--serif);font-weight:600;
  font-size:clamp(2rem,3vw,2.5rem);color:var(--ink);letter-spacing:.01em;
}
.t29 .pkg__price small{font-family:var(--sans);font-size:.85rem;font-weight:500;color:var(--ink-soft);letter-spacing:0}
.t29 .pkg__note{font-size:.78rem;color:var(--ink-soft)}
.t29 .pkg__list{margin:26px 0 30px;padding-top:24px;border-top:1px dashed var(--rose-soft);flex:1}
.t29 .pkg__list li{
  display:flex;gap:11px;align-items:flex-start;
  font-size:.9rem;color:var(--ink-soft);padding:7px 0;line-height:1.6;
}
.t29 .pkg__list li.is-off{opacity:.42;text-decoration:line-through;text-decoration-color:rgba(93,83,77,.5)}
.t29 .pkg__list svg{width:17px;height:17px;flex:none;margin-top:4px;color:var(--rose-deep)}
.t29 .pkg__list li.is-off svg{color:var(--ink-soft)}
.t29 .pkg .btn{width:100%}
.t29 .packages__foot{text-align:center;margin-top:34px;font-size:.88rem;color:var(--ink-soft)}
.t29 .packages__foot strong{color:var(--rose-ink)}

/* ── 타임라인 ────────────────────────────────────────── */
.t29 .timeline{position:relative;max-width:820px;margin-inline:auto;padding-left:0}
.t29 .timeline::before{
  content:"";position:absolute;top:8px;bottom:8px;left:50%;width:1px;
  background:linear-gradient(180deg,transparent,var(--rose) 8%,var(--rose) 92%,transparent);
  transform:translateX(-50%);
}
.t29 .tl-item{position:relative;width:50%;padding:0 52px 56px 0}
.t29 .tl-item:nth-child(even){margin-left:50%;padding:0 0 56px 52px}
.t29 .tl-item:last-child{padding-bottom:0}
.t29 .tl-item::before{
  content:"";position:absolute;top:10px;width:13px;height:13px;border-radius:50%;
  background:var(--ivory);border:2px solid var(--rose-deep);z-index:1;
  right:-7.5px;box-shadow:0 0 0 6px rgba(201,138,138,.16);
}
.t29 .tl-item:nth-child(even)::before{right:auto;left:-7.5px}
.t29 .tl-item__d{
  font-family:var(--serif);font-style:italic;font-weight:600;
  font-size:1.15rem;color:var(--rose-deep);letter-spacing:.08em;
}
.t29 .tl-item__card{
  margin-top:10px;background:var(--paper);border:1px solid var(--line);
  border-radius:18px;padding:24px 26px;
  transition:transform .4s var(--ease-out),box-shadow .4s var(--ease-out),border-color .4s;
}
.t29 .tl-item__card:hover{transform:translateY(-4px);box-shadow:var(--shadow-soft);border-color:var(--rose-soft)}
.t29 .tl-item h3{font-size:1.05rem;font-weight:700;letter-spacing:-.02em;margin-bottom:8px}
.t29 .tl-item p{font-size:.89rem;color:var(--ink-soft);line-height:1.8}
.t29 .tl-item:nth-child(odd){text-align:right}
.t29 .tl-item:nth-child(odd) .tl-item__card{text-align:left}
.t29 .tl-item--final .tl-item__card{
  background:linear-gradient(150deg,var(--rose-mist),#fffdf9);
  border-color:var(--rose);
}
.t29 .tl-item--final::before{background:var(--rose-deep)}

/* ── 후기 ────────────────────────────────────────────── */
.t29 .reviews__grid{display:grid;grid-template-columns:repeat(3,1fr);gap:26px}
.t29 .review{
  background:var(--paper);border:1px solid var(--line);border-radius:22px;
  padding:36px 30px 30px;display:flex;flex-direction:column;position:relative;
  transition:transform .45s var(--ease-out),box-shadow .45s var(--ease-out);
}
.t29 .review:hover{transform:translateY(-6px);box-shadow:var(--shadow-soft)}
.t29 .review__quote-mark{
  font-family:var(--serif);font-size:3.6rem;line-height:.6;color:var(--rose-soft);
  margin-bottom:18px;font-style:italic;
}
.t29 .review__stars{display:flex;gap:3px;color:var(--gold);margin-bottom:16px}
.t29 .review__stars svg{width:15px;height:15px}
.t29 .review > p{font-size:.94rem;color:var(--ink-soft);line-height:1.9;flex:1}
.t29 .review footer{
  margin-top:24px;padding-top:18px;border-top:1px dashed var(--rose-soft);
  display:flex;align-items:center;gap:13px;
}
.t29 .review__ini{
  width:44px;height:44px;border-radius:50%;flex:none;
  background:var(--rose-mist);color:var(--rose-ink);
  display:flex;align-items:center;justify-content:center;
  font-family:var(--serif);font-weight:600;font-size:.95rem;letter-spacing:.04em;
}
.t29 .review footer strong{display:block;font-size:.92rem;letter-spacing:-.01em}
.t29 .review footer span{font-size:.78rem;color:var(--ink-soft)}

/* ── FAQ ─────────────────────────────────────────────── */
.t29 .faq{max-width:780px;margin-inline:auto}
.t29 .faq-item{border-bottom:1px solid var(--line)}
.t29 .faq-item:first-child{border-top:1px solid var(--line)}
.t29 .faq-item__q{
  width:100%;display:flex;align-items:center;justify-content:space-between;gap:20px;
  padding:26px 6px;text-align:left;font-size:1.04rem;font-weight:600;
  letter-spacing:-.02em;color:var(--ink);transition:color .3s;
}
.t29 .faq-item__q:hover{color:var(--rose-ink)}
.t29 .faq-item__q .no{font-family:var(--serif);font-style:italic;color:var(--rose);margin-right:14px;font-weight:500}
.t29 .faq-item__icon{
  width:34px;height:34px;flex:none;border-radius:50%;
  border:1px solid var(--rose-soft);display:flex;align-items:center;justify-content:center;
  transition:transform .45s var(--ease-out),background .35s,border-color .35s;
}
.t29 .faq-item__icon svg{width:14px;height:14px;color:var(--rose-deep);transition:color .35s}
.t29 .faq-item.is-open .faq-item__icon{transform:rotate(45deg);background:var(--rose-deep);border-color:var(--rose-deep)}
.t29 .faq-item.is-open .faq-item__icon svg{color:#fff}
.t29 .faq-item__a{max-height:0;overflow:hidden;transition:max-height .55s var(--ease-out)}
.t29 .faq-item__a p{padding:0 46px 28px 6px;font-size:.94rem;color:var(--ink-soft);line-height:1.9}

/* ── CTA ─────────────────────────────────────────────── */
.t29 .cta{
  background:
    radial-gradient(60% 80% at 20% 20%,rgba(230,200,200,.55) 0%,transparent 70%),
    radial-gradient(50% 70% at 85% 80%,rgba(179,147,98,.22) 0%,transparent 70%),
    var(--ivory-deep);
  text-align:center;overflow:hidden;position:relative;
}
.t29 .cta__flourish{color:var(--rose);width:120px;margin:0 auto 28px}
.t29 .cta h2{
  font-family:var(--serif);font-size:clamp(2rem,4.6vw,3.3rem);
  font-weight:500;line-height:1.3;letter-spacing:.01em;
}
.t29 .cta h2 em{font-style:italic;color:var(--rose-deep)}
.t29 .cta h2 .kr{font-family:var(--sans);font-weight:600;letter-spacing:-.02em;display:block;font-size:.82em;margin-top:8px}
.t29 .cta > .container > p{margin:22px auto 0;max-width:540px;color:var(--ink-soft);font-size:1.02rem;line-height:1.9}
.t29 .cta__actions{display:flex;flex-wrap:wrap;justify-content:center;gap:14px;margin-top:38px}
.t29 .cta__hours{margin-top:26px;font-size:.85rem;color:var(--ink-soft);letter-spacing:.02em}
.t29 .cta__hours strong{color:var(--rose-ink)}

/* ── 푸터 ────────────────────────────────────────────── */
.t29 .footer{background:#332b28;color:rgba(250,247,242,.72);padding:70px 0 34px;font-size:.9rem}
.t29 .footer__grid{display:grid;grid-template-columns:1.4fr 1fr 1fr 1.2fr;gap:40px;margin-bottom:52px}
.t29 .footer__brand svg{width:34px;height:34px;color:var(--rose-soft);margin-bottom:14px}
.t29 .footer__brand .wm{font-family:var(--serif);font-size:1.3rem;letter-spacing:.14em;color:var(--ivory);font-weight:600}
.t29 .footer__brand p + p{margin-top:14px;line-height:1.85;font-size:.86rem}
.t29 .footer h4{
  font-family:var(--serif);font-style:italic;letter-spacing:.16em;font-size:.92rem;
  color:var(--rose-soft);margin-bottom:18px;text-transform:uppercase;font-weight:500;
}
.t29 .footer li{margin-bottom:10px}
.t29 .footer a{transition:color .3s}
.t29 .footer a:hover{color:var(--rose-soft)}
.t29 .footer address{font-style:normal;line-height:2}
.t29 .footer__bottom{
  border-top:1px solid rgba(250,247,242,.14);padding-top:26px;
  display:flex;flex-wrap:wrap;justify-content:space-between;gap:12px;
  font-size:.78rem;color:rgba(250,247,242,.5);
}

/* ── 반응형 ──────────────────────────────────────────── */
@media (max-width:1024px){
  .t29 .services__grid{grid-template-columns:repeat(2,1fr)}
  .t29 .stats__grid{grid-template-columns:repeat(2,1fr);gap:44px 20px}
  .t29 .planners__grid,.t29 .reviews__grid{grid-template-columns:repeat(2,1fr)}
  .t29 .reviews__grid .review:last-child{grid-column:1/-1;max-width:560px;margin-inline:auto;width:100%}
  .t29 .planners__grid .planner:last-child{grid-column:1/-1;max-width:420px;margin-inline:auto;width:100%}
  .t29 .footer__grid{grid-template-columns:1fr 1fr}
}
@media (max-width:860px){
  .t29 .nav__links{display:none}
  .t29 .nav__burger{display:flex}
  .t29 .hero__inner{grid-template-columns:1fr}
  .t29 .hero__art{order:-1}
  .t29 .hero__art-frame{width:min(340px,86%)}
  .t29 .hero__badge{left:50%;transform:translateX(-50%);bottom:-14px;width:max-content;max-width:92%}
  .t29 .philosophy__grid{grid-template-columns:1fr}
  .t29 .packages__grid{grid-template-columns:1fr;max-width:480px;margin-inline:auto}
  .t29 .pkg--featured{order:-1}
  .t29 .timeline::before{left:9px;transform:none}
  .t29 .tl-item,.t29 .tl-item:nth-child(even){width:100%;margin-left:0;padding:0 0 44px 42px;text-align:left}
  .t29 .tl-item::before,.t29 .tl-item:nth-child(even)::before{left:2.5px;right:auto}
}
@media (max-width:560px){
  .t29 .services__grid,.t29 .planners__grid,.t29 .reviews__grid{grid-template-columns:1fr}
  .t29 .planners__grid .planner:last-child,.t29 .reviews__grid .review:last-child{grid-column:auto;max-width:none}
  .t29 .stats__grid{grid-template-columns:1fr 1fr;gap:38px 14px}
  .t29 .footer__grid{grid-template-columns:1fr;gap:32px}
  .t29 .hero__actions .btn{width:100%}
  .t29 .cta__actions .btn{width:100%;max-width:340px}
  .t29 .faq-item__a p{padding-right:10px}
}

/* ── 모션 최소화 ─────────────────────────────────────── */
@media (prefers-reduced-motion:reduce){
  .t29 *,.t29 *::before,.t29 *::after{
    animation-duration:.01ms!important;animation-iteration-count:1!important;
    transition-duration:.01ms!important;
  }
  .t29 .reveal{opacity:1;transform:none}
}
      `}</style>

      {/* ══════════════ 내비게이션 ══════════════ */}
      <header>
        <nav className={`nav${scrolled ? ' is-scrolled' : ''}`} aria-label="주 메뉴">
          <div className="nav__inner">
            <a className="nav__logo" href="#t29-top" aria-label="메종 드 플뢰르 홈">
              <LogoMark />
              <span className="nav__wordmark">
                MAISON DE FLEUR
                <small>WEDDING STUDIO</small>
              </span>
            </a>
            <div className="nav__links">
              {NAV_LINKS.map((l) => (
                <a key={l.href} href={l.href}>
                  {l.label}
                </a>
              ))}
              <a className="btn btn--primary nav__cta" href="#t29-contact">
                상담 예약
              </a>
            </div>
            <button
              className={`nav__burger${menuOpen ? ' is-open' : ''}`}
              aria-label={menuOpen ? '메뉴 닫기' : '메뉴 열기'}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((v) => !v)}
            >
              <span></span>
              <span></span>
              <span></span>
            </button>
          </div>
        </nav>
        <div className={`nav__mobile${menuOpen ? ' is-open' : ''}`}>
          {[...NAV_LINKS, { href: '#t29-faq', label: '자주 묻는 질문' }, { href: '#t29-contact', label: '상담 예약' }].map((l) => (
            <a key={l.href + l.label} href={l.href} onClick={() => setMenuOpen(false)}>
              {l.label}
            </a>
          ))}
          <svg className="nav__mobile-deco" width="90" height="24" viewBox="0 0 90 24" fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden="true">
            <path d="M2 12h30M58 12h30M45 4c3 2.5 3 5.5 0 8-3-2.5-3-5.5 0-8zM45 12c3 2.5 3 5.5 0 8-3-2.5-3-5.5 0-8z" />
          </svg>
        </div>
      </header>

      <main id="t29-top">
        {/* ══════════════ 히어로 ══════════════ */}
        <section className="hero" aria-label="메인 소개">
          <svg className="hero__petal hero__petal--1" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
            <path d="M24 6c8 8 8 20 0 30-8-10-8-22 0-30z" />
            <path d="M24 36v8" />
          </svg>
          <svg className="hero__petal hero__petal--2" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden="true">
            <path d="M10 38c8-2 12-8 14-18 2 10 6 16 14 18M24 20V6M20 10l4-4 4 4" />
          </svg>
          <div className="container hero__inner">
            <div>
              <p className="hero__eyebrow">Wedding Planning Atelier · Seoul</p>
              <h1 className="hero__title">
                <em>Every love</em> deserves
                <br />
                its own scene.
                <span className="kr">
                  두 사람의 서사가
                  <br />
                  <em>한 장면</em>으로 완성되는 곳
                </span>
              </h1>
              <p className="hero__lede">
                메종 드 플뢰르는 예식 하나를 만드는 곳이 아닙니다. 두 사람이 걸어온 시간을 읽고, 그 이야기가 가장
                아름답게 피어나는 하루를 설계하는 웨딩 디렉팅 스튜디오입니다.
              </p>
              <div className="hero__actions">
                <a className="btn btn--primary" href="#t29-contact">
                  무료 상담 예약하기
                  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                    <path d="M2 8h11M9 4l4 4-4 4" />
                  </svg>
                </a>
                <a className="btn btn--ghost" href="#t29-packages">
                  패키지 살펴보기
                </a>
              </div>
              <div className="hero__meta">
                <div>
                  <strong>2014</strong>
                  <span>스튜디오 설립</span>
                </div>
                <div>
                  <strong>1,280+</strong>
                  <span>진행한 웨딩</span>
                </div>
                <div>
                  <strong>98.6%</strong>
                  <span>신랑·신부 만족도</span>
                </div>
              </div>
            </div>
            <div className="hero__art">
              <div className="hero__art-frame">
                {/* 플로럴 라인 드로잉 */}
                <svg className="hero__art-svg" viewBox="0 0 300 380" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true">
                  <path d="M150 350c0-70-4-140 0-210" strokeWidth="1.8" />
                  <path d="M150 140c-2-34 10-62 34-78 4 28-8 56-34 78z" />
                  <path d="M150 140c2-34-10-62-34-78-4 28 8 56 34 78z" />
                  <path d="M150 200c-26-6-44-24-50-52 28 4 46 22 50 52z" />
                  <path d="M150 200c26-6 44-24 50-52-28 4-46 22-50 52z" />
                  <path d="M150 262c-22-4-38-18-44-42 24 2 40 18 44 42z" />
                  <path d="M150 262c22-4 38-18 44-42-24 2-40 18-44 42z" />
                  <circle cx="150" cy="118" r="7" />
                  <path d="M150 111c0-10 6-16 14-18M150 111c0-10-6-16-14-18" />
                  <path d="M118 330c10-8 22-10 32-6 10-4 22-2 32 6" strokeWidth="1.3" />
                  <path d="M124 350h52" strokeWidth="1.3" />
                  <circle cx="132" cy="341" r="3.2" />
                  <circle cx="150" cy="337" r="3.2" />
                  <circle cx="168" cy="341" r="3.2" />
                </svg>
              </div>
              <div className="hero__badge">
                <svg viewBox="0 0 34 34" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
                  <circle cx="13" cy="20" r="8" />
                  <circle cx="21" cy="20" r="8" />
                  <path d="M17 7.5c2 1.5 2 3.8 0 5.4-2-1.6-2-3.9 0-5.4z" />
                </svg>
                <div>
                  <strong>2025 웨딩어워즈 플래닝 부문 대상</strong>
                  <span>한국웨딩산업협회 · 3년 연속 수상</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 곡선 디바이더 */}
        <div className="divider" aria-hidden="true">
          <svg viewBox="0 0 1440 70" preserveAspectRatio="none" fill="none">
            <path d="M0 35c240 40 480-40 720 0s480 40 720 0" stroke="currentColor" strokeWidth="1.2" />
            <circle cx="720" cy="35" r="4" fill="currentColor" />
          </svg>
        </div>

        {/* ══════════════ 철학 ══════════════ */}
        <section className="section" id="t29-philosophy" aria-labelledby="t29-philosophy-title">
          <div className="container philosophy__grid">
            <div className="reveal">
              <svg className="philosophy__flourish" viewBox="0 0 88 30" fill="none" stroke="currentColor" strokeWidth="1.3" aria-hidden="true">
                <path d="M2 22c14-14 26-14 34-4M86 22c-14-14-26-14-34-4M44 6c2.5 3.5 2.5 7 0 10.5C41.5 13 41.5 9.5 44 6z" />
              </svg>
              <p className="eyebrow" id="t29-philosophy-title">
                Our Philosophy
              </p>
              <blockquote className="philosophy__quote">
                "결혼식은 하루지만,
                <br />
                그날의 온도는 <strong>평생 기억</strong>됩니다.
                <br />
                우리는 그 온도를 설계합니다."
              </blockquote>
            </div>
            <div className="philosophy__body reveal" data-delay="1">
              <p>
                메종 드 플뢰르의 플래닝은 견적서가 아니라 인터뷰에서 시작됩니다. 두 사람이 처음 만난 계절, 서로에게
                반한 순간, 함께 웃었던 사소한 습관까지 — 첫 상담에서 저희가 가장 오래 듣는 것은 예산이 아니라
                이야기입니다.
              </p>
              <p>
                그렇게 모인 서사는 베뉴의 동선, 플라워의 톤, 조도와 음악, 식순의 호흡으로 번역됩니다. 하객이 "두
                사람다운 결혼식이었다"고 말하는 순간, 저희의 일은 비로소 완성됩니다.
              </p>
              <p>
                10년간 1,280쌍의 하루를 함께하며 지켜온 원칙은 하나입니다. 유행을 따르는 웨딩이 아니라, 시간이 지나도
                촌스러워지지 않는 두 사람만의 클래식을 만드는 것.
              </p>
              <p className="philosophy__sign">— Directrice, 한소이</p>
            </div>
          </div>
        </section>

        {/* ══════════════ 서비스 ══════════════ */}
        <section className="section section--tinted" id="t29-services" aria-labelledby="t29-services-title">
          <div className="container">
            <div className="sec-head sec-head--center reveal">
              <p className="eyebrow eyebrow--center">Services</p>
              <h2 className="sec-title" id="t29-services-title">
                <em>Atelier</em> <span className="kr">가 함께하는 네 가지 방식</span>
              </h2>
              <p className="sec-lede">첫 상담부터 허니문 출발까지, 결혼 준비의 모든 장면에 전담 플래너가 동행합니다.</p>
            </div>
            <div className="services__grid">
              {SERVICES.map((s, i) => (
                <article className="svc-card reveal" data-delay={i > 0 ? String(i) : undefined} key={s.num}>
                  <span className="svc-card__num">{s.num}</span>
                  <div className="svc-card__icon">{s.icon}</div>
                  <h3>{s.title}</h3>
                  <p>{s.body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ══════════════ 플래너 소개 ══════════════ */}
        <section className="section" id="t29-planners" aria-labelledby="t29-planners-title">
          <div className="container">
            <div className="sec-head sec-head--center reveal">
              <p className="eyebrow eyebrow--center">Planners</p>
              <h2 className="sec-title" id="t29-planners-title">
                <span className="kr">두 분의 하루를 맡을</span> <em>사람들</em>
              </h2>
              <p className="sec-lede">메종 드 플뢰르의 플래너는 모두 100회 이상의 웨딩을 디렉팅한 시니어로만 구성됩니다.</p>
            </div>
            <div className="planners__grid">
              {PLANNERS.map((p, i) => (
                <article className="planner reveal" data-delay={i > 0 ? String(i) : undefined} key={p.ini}>
                  <div className={`planner__avatar ${p.avatar}`}>{p.ini}</div>
                  <h3>{p.name}</h3>
                  <span className="planner__role">{p.role}</span>
                  <p>{p.body}</p>
                  <div className="planner__tags">
                    {p.tags.map((t) => (
                      <span key={t}>{t}</span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ══════════════ 수치 ══════════════ */}
        <section className="section stats" aria-label="스튜디오 성과 수치">
          <div className="container stats__grid">
            {STATS.map((s, i) => (
              <div className="stat reveal" data-delay={i > 0 ? String(i) : undefined} key={s.label}>
                <strong>
                  <span className="count">{fmt(counts[i], s.decimals || 0)}</span>
                  <span className="suffix">{s.suffix}</span>
                </strong>
                <span>{s.label}</span>
              </div>
            ))}
          </div>
        </section>

        {/* ══════════════ 패키지 ══════════════ */}
        <section className="section" id="t29-packages" aria-labelledby="t29-packages-title">
          <div className="container">
            <div className="sec-head sec-head--center reveal">
              <p className="eyebrow eyebrow--center">Packages</p>
              <h2 className="sec-title" id="t29-packages-title">
                <span className="kr">세 가지 동행의</span> <em>깊이</em>
              </h2>
              <p className="sec-lede">규모와 예산이 달라도 정성은 같습니다. 모든 패키지에 전담 플래너 1:1 배정이 기본입니다.</p>
            </div>
            <div className="packages__grid">
              {PACKAGES.map((pkg, i) => (
                <article
                  className={`pkg${pkg.featured ? ' pkg--featured' : ''} reveal`}
                  data-delay={i > 0 ? String(i) : undefined}
                  key={pkg.tier}
                >
                  {pkg.ribbon && <span className="pkg__ribbon">{pkg.ribbon}</span>}
                  <p className="pkg__name">{pkg.tier}</p>
                  <h3 className="pkg__title">{pkg.title}</h3>
                  <p className="pkg__desc">{pkg.desc}</p>
                  <p className="pkg__price">
                    {pkg.price}
                    <small>만원부터</small>
                  </p>
                  <p className="pkg__note">{pkg.note}</p>
                  <ul className="pkg__list">
                    {pkg.items.map((item) => (
                      <li className={item.on ? undefined : 'is-off'} key={item.text}>
                        {item.on ? <CheckIcon /> : <CrossIcon />}
                        {item.strong ? <strong>{item.text}</strong> : item.text}
                      </li>
                    ))}
                  </ul>
                  <a className={`btn ${pkg.btn}`} href="#t29-contact">
                    {pkg.cta}
                  </a>
                </article>
              ))}
            </div>
            <p className="packages__foot reveal">
              모든 패키지는 첫 상담 후 <strong>맞춤 견적서</strong>로 확정되며, 스드메·베뉴 비용은 실비 기준으로
              투명하게 공개됩니다. 계약 전 상담은 <strong>무료</strong>입니다.
            </p>
          </div>
        </section>

        {/* ══════════════ 타임라인 ══════════════ */}
        <section className="section section--tinted" id="t29-timeline" aria-labelledby="t29-timeline-title">
          <div className="container">
            <div className="sec-head sec-head--center reveal">
              <p className="eyebrow eyebrow--center">Journey</p>
              <h2 className="sec-title" id="t29-timeline-title">
                D-365 <span className="kr">부터</span> <em>D-Day</em> <span className="kr">까지</span>
              </h2>
              <p className="sec-lede">막막한 결혼 준비, 저희와 함께라면 이렇게 흘러갑니다. 클래식 패키지 기준의 표준 여정입니다.</p>
            </div>
            <ol className="timeline">
              {TIMELINE.map((t) => (
                <li className={`tl-item${t.final ? ' tl-item--final' : ''} reveal`} key={t.d}>
                  <p className="tl-item__d">{t.d}</p>
                  <div className="tl-item__card">
                    <h3>{t.title}</h3>
                    <p>{t.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ══════════════ 후기 ══════════════ */}
        <section className="section" id="t29-reviews" aria-labelledby="t29-reviews-title">
          <div className="container">
            <div className="sec-head sec-head--center reveal">
              <p className="eyebrow eyebrow--center">Love Letters</p>
              <h2 className="sec-title" id="t29-reviews-title">
                <span className="kr">먼저 결혼한</span> <em>커플들의 편지</em>
              </h2>
              <p className="sec-lede">광고 문구보다 정확한 것은 그날을 보낸 사람들의 기억입니다.</p>
            </div>
            <div className="reviews__grid">
              {REVIEWS.map((r, i) => (
                <article className="review reveal" data-delay={i > 0 ? String(i) : undefined} key={r.ini}>
                  <span className="review__quote-mark" aria-hidden="true">
                    "
                  </span>
                  <Stars />
                  <p>{r.body}</p>
                  <footer>
                    <div className="review__ini">{r.ini}</div>
                    <div>
                      <strong>{r.name}</strong>
                      <span>{r.detail}</span>
                    </div>
                  </footer>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ══════════════ FAQ ══════════════ */}
        <section className="section section--tinted" id="t29-faq" aria-labelledby="t29-faq-title">
          <div className="container">
            <div className="sec-head sec-head--center reveal">
              <p className="eyebrow eyebrow--center">FAQ</p>
              <h2 className="sec-title" id="t29-faq-title">
                <span className="kr">자주 묻는</span> <em>질문들</em>
              </h2>
              <p className="sec-lede">첫 상담 전에 가장 많이 받는 질문을 모았습니다. 여기 없는 궁금증은 상담에서 편하게 물어보세요.</p>
            </div>
            <div className="faq reveal">
              {FAQS.map((f, i) => (
                <FaqItem
                  key={f.q}
                  no={String(i + 1).padStart(2, '0')}
                  q={f.q}
                  a={f.a}
                  open={openFaq === i}
                  onToggle={() => setOpenFaq(openFaq === i ? -1 : i)}
                />
              ))}
            </div>
          </div>
        </section>

        {/* ══════════════ CTA ══════════════ */}
        <section className="section cta" id="t29-contact" aria-labelledby="t29-cta-title">
          <div className="container">
            <svg className="cta__flourish reveal" viewBox="0 0 120 34" fill="none" stroke="currentColor" strokeWidth="1.3" aria-hidden="true">
              <path d="M4 26C22 8 40 8 52 20M116 26C98 8 80 8 68 20" />
              <path d="M60 6c3 4 3 8 0 12-3-4-3-8 0-12z" />
              <circle cx="60" cy="24" r="2.4" />
            </svg>
            <h2 id="t29-cta-title" className="reveal" data-delay="1">
              <em>Begin your scene.</em>
              <span className="kr">두 분의 하루, 이제 저희가 그리겠습니다</span>
            </h2>
            <p className="reveal" data-delay="2">
              첫 상담은 90분, 비용은 없습니다. 두 분의 이야기와 대략의 예식 시기만 들고 오세요. 상담 후 1주 이내에
              맞춤 기획안과 투명한 견적서를 보내드립니다.
            </p>
            <div className="cta__actions reveal" data-delay="3">
              <a className="btn btn--primary" href="tel:0234567890">
                <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                  <path d="M3 2h3l1.5 3.5L5.7 7a10 10 0 0 0 3.3 3.3l1.5-1.8L14 10v3a1 1 0 0 1-1 1A11 11 0 0 1 2 3a1 1 0 0 1 1-1z" />
                </svg>
                전화 상담 02-3456-7890
              </a>
              <a className="btn btn--light" href="mailto:hello@maisondefleur.kr">
                <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                  <rect x="1.5" y="3" width="13" height="10" rx="1.5" />
                  <path d="M2 4.5 8 9l6-4.5" />
                </svg>
                이메일로 예약하기
              </a>
            </div>
            <p className="cta__hours reveal" data-delay="4">
              상담 가능 시간 <strong>화–일 10:30–19:30</strong> · 월요일 휴무 · 주말 상담은 2주 전 예약을 권장합니다
            </p>
          </div>
        </section>
      </main>

      {/* ══════════════ 푸터 ══════════════ */}
      <footer className="footer">
        <div className="container">
          <div className="footer__grid">
            <div className="footer__brand">
              <LogoMark />
              <p className="wm">MAISON DE FLEUR</p>
              <p>두 사람의 서사를 한 장면으로 완성하는 웨딩 플래닝 아뜰리에. 2014년부터 1,280쌍의 하루를 함께했습니다.</p>
            </div>
            <div>
              <h4>Menu</h4>
              <ul>
                <li><a href="#t29-philosophy">스튜디오 철학</a></li>
                <li><a href="#t29-services">서비스</a></li>
                <li><a href="#t29-packages">패키지 안내</a></li>
                <li><a href="#t29-timeline">준비 과정</a></li>
                <li><a href="#t29-reviews">커플 후기</a></li>
              </ul>
            </div>
            <div>
              <h4>Support</h4>
              <ul>
                <li><a href="#t29-faq">자주 묻는 질문</a></li>
                <li><a href="#t29-contact">상담 예약</a></li>
                <li><a href="#t29-contact">파트너 베뉴 제휴 문의</a></li>
                <li><a href="#t29-contact">플래너 채용</a></li>
              </ul>
            </div>
            <div>
              <h4>Atelier</h4>
              <address>
                서울특별시 강남구 압구정로 42길 18, 3층
                <br />
                화–일 10:30–19:30 (월요일 휴무)
                <br />
                02-3456-7890
                <br />
                hello@maisondefleur.kr
              </address>
            </div>
          </div>
          <div className="footer__bottom">
            <p>© 2026 Maison de Fleur Wedding Studio. All rights reserved.</p>
            <p>대표 한소이 · 사업자등록번호 214-88-01732 · 통신판매업신고 제2026-서울강남-0418호</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
