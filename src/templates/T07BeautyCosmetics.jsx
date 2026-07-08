// 템플릿 07: 비건 코스메틱 신제품 랜딩 "온결(ONGYEOL)"
// 용도: 뷰티 브랜드 신제품 출시 페이지 / 메인 컬러: 블러시 핑크 #e8b4b8 + 아이보리 #faf6f0 + 딥 로즈 #9d5c63
import { useEffect, useRef, useState } from 'react';

export const meta = {
  id: '07',
  name: '비건 코스메틱 세럼 런칭',
  brand: '온결 ONGYEOL',
  category: '커머스·제품',
  color: 'linear-gradient(135deg, #faf6f0 0%, #f3d3d6 45%, #e8b4b8 75%, #9d5c63 100%)',
  concept: '블러시 핑크와 아이보리 톤온톤 위에 유리 세럼 병 SVG를 세운 비건 뷰티 럭셔리 랜딩',
};

/* ---------- 데이터 ---------- */
const NAV_LINKS = [
  { href: '#t07-philosophy', label: '브랜드' },
  { href: '#t07-ingredients', label: '성분' },
  { href: '#t07-clinical', label: '임상 결과' },
  { href: '#t07-reviews', label: '후기' },
  { href: '#t07-faq', label: '배송 안내' },
];

const PLEDGES = [
  {
    title: '전성분 19가지, 전부 공개',
    desc: '기능 없는 보조 성분은 처방에서 제외했습니다',
  },
  {
    title: '영국 비건소사이어티 정식 인증',
    desc: '원료부터 생산 라인까지 크루얼티 프리',
  },
  {
    title: '재활용 유리 용기 · 콩기름 인쇄 패키지',
    desc: '다 쓴 공병은 수거해 새 용기로 되살립니다',
  },
];

const INGREDIENTS = [
  {
    pct: '71% 함량',
    name: '병풀 추출물',
    latin: 'Centella Asiatica Extract',
    desc: '정제수 대신 제주 무농약 병풀 추출물을 베이스로 사용했습니다. 마데카소사이드가 자극받은 피부를 빠르게 진정시키고, 손상된 장벽이 스스로 회복할 시간을 만들어 줍니다.',
    icon: (
      <svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
        <path d="M16 4C10 10.5 6 14 6 20a10 10 0 0 0 20 0c0-6-4-9.5-10-16z" fill="#7c9a6d" opacity=".2" />
        <path d="M16 6c-5 5.5-8 8.5-8 13.5A8 8 0 0 0 16 27c4.4 0 8-3.4 8-7.5C24 14.5 21 11.5 16 6z" stroke="#5c7a4f" strokeWidth="1.6" />
        <path d="M16 12v11m0-7-3.4-3.4M16 20l3.5-3.5" stroke="#5c7a4f" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    pct: '7% 함량',
    name: '식물성 스쿠알란',
    latin: 'Squalane (Olive-derived)',
    desc: '상어 간유가 아닌 올리브에서 얻은 100% 식물성 스쿠알란. 피부 피지막과 가장 닮은 구조로 수분 증발을 막고, 유분감 없이 부드러운 보호막을 완성합니다.',
    icon: (
      <svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
        <path d="M16 4c-4.8 5.8-8 9.2-8 14a8 8 0 0 0 16 0c0-4.8-3.2-8.2-8-14z" fill="#8fb6c9" opacity=".25" />
        <path d="M16 5.5C11.5 11 9 14.2 9 18.4a7 7 0 0 0 14 0c0-4.2-2.5-7.4-7-12.9z" stroke="#4f7a8f" strokeWidth="1.6" />
        <path d="M12.6 19a4 4 0 0 0 3.2 3.8" stroke="#4f7a8f" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    pct: '5중 분자량',
    name: '히알루론산 콤플렉스',
    latin: 'Sodium Hyaluronate Complex',
    desc: '크기가 다른 다섯 가지 히알루론산이 각질층부터 피부 깊은 층까지 층층이 수분을 채웁니다. 세안 직후의 촉촉함이 다음 세안까지 이어지도록 설계했습니다.',
    icon: (
      <svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
        <circle cx="16" cy="16" r="10" stroke="#9d5c63" strokeWidth="1.6" fill="#e8b4b8" opacity=".25" />
        <circle cx="16" cy="16" r="10" stroke="#9d5c63" strokeWidth="1.6" fill="none" />
        <circle cx="16" cy="16" r="5.2" stroke="#9d5c63" strokeWidth="1.4" fill="none" />
        <circle cx="16" cy="16" r="1.6" fill="#9d5c63" />
        <path d="M16 3v3M16 26v3M3 16h3M26 16h3" stroke="#9d5c63" strokeWidth="1.4" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    pct: '2% 함량',
    name: '나이아신아마이드',
    latin: 'Niacinamide',
    desc: '자극 없는 2% 농도로 칙칙해진 피부 톤을 서서히 정돈합니다. 진정 성분과 함께 쓰일 때 시너지가 가장 크다는 자체 처방 데이터에 따라 배합비를 결정했습니다.',
    icon: (
      <svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
        <path d="M16 5l2.6 5.4 6 .9-4.3 4.2 1 5.9L16 18.6l-5.3 2.8 1-5.9-4.3-4.2 6-.9L16 5z" fill="#b98a4e" opacity=".22" />
        <path d="M16 5l2.6 5.4 6 .9-4.3 4.2 1 5.9L16 18.6l-5.3 2.8 1-5.9-4.3-4.2 6-.9L16 5z" stroke="#96702f" strokeWidth="1.5" strokeLinejoin="round" fill="none" />
        <path d="M12 26.5h8" stroke="#96702f" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
  },
];

const ROUTINE_STEPS = [
  {
    title: '세안 후 첫 단계에',
    desc: '토너 전, 물기가 살짝 남은 피부에 스포이트 한 방울 반을 덜어냅니다.',
  },
  {
    title: '문지르지 말고, 눌러서',
    desc: '손바닥으로 얼굴 중앙에서 바깥으로 지그시 눌러 흡수시킵니다. 예민한 날일수록 마찰은 줄입니다.',
  },
  {
    title: '열감이 있는 부위엔 한 번 더',
    desc: '볼, 턱처럼 붉어지기 쉬운 부위에만 얇게 레이어링하면 국소 진정 팩처럼 쓸 수 있습니다.',
  },
];

const STATS = [
  { num: '96.7', unit: '%', label: '8주 사용 전반 만족도', desc: '“피부 상태가 사용 전보다 안정되었다”에 동의한 비율' },
  { num: '-31.2', unit: '%', label: '피부 붉은기 감소', desc: '기기 측정 기준, 사용 4주 후 홍조 지수 평균 변화량' },
  { num: '+42.8', unit: '%', label: '피부 수분량 증가', desc: '사용 직후 코니오미터 측정, 사용 전 대비 평균 상승률' },
  { num: '0', unit: '건', label: '피부 이상 반응', desc: '시험 기간 8주 동안 보고된 자극·알레르기 반응 없음' },
];

const REVIEWS = [
  {
    stars: 5,
    quote: (
      <>
        환절기마다 볼이 빨갛게 뒤집어져서 파운데이션으로 가리기 바빴어요. 이건 바르고 자면 아침에{' '}
        <strong>열감이 확실히 가라앉아</strong> 있어서, 3주 차부터는 커버 단계를 하나 뺐습니다. 향이 없는 것도
        저한텐 큰 장점이에요.
      </>
    ),
    initial: '서',
    avatarClass: 'a1',
    name: '서○연 님',
    metaText: '34세 · 민감성 홍조 피부 · 8주 사용',
  },
  {
    stars: 5,
    quote: (
      <>
        비건 화장품은 기능이 아쉽다는 편견이 있었는데 완전히 깨졌어요. 레티널이랑 같이 쓰는데도{' '}
        <strong>따가움 없이 받쳐 주는 느낌</strong>이라 공병 내고 바로 재구매했습니다. 스포이트 눈금 덕분에
        양 조절도 편해요.
      </>
    ),
    initial: '김',
    avatarClass: 'a2',
    name: '김○원 님',
    metaText: '29세 · 수분 부족형 지성 · 재구매 2회',
  },
  {
    stars: 4.5,
    quote: (
      <>
        임신 준비하면서 성분표부터 보는 습관이 생겼는데, 19가지 전성분이 전부 이해되는 제품은 처음이었어요.
        자극 걱정 없이 쓰는 것만으로 <strong>스킨케어 스트레스가 절반</strong>으로 줄었습니다. 용량이 조금 더
        컸으면 하는 마음에 별 반 개만 아껴둘게요.
      </>
    ),
    initial: '박',
    avatarClass: 'a3',
    name: '박○진 님',
    metaText: '37세 · 민감 건성 · 8주 사용',
  },
];

const FAQS = [
  {
    q: '민감성 피부인데 처음부터 매일 사용해도 되나요?',
    a: (
      <>
        네, 가능합니다. 인체적용시험에서 민감성 피부 참가자 포함 <b>8주간 이상 반응 0건</b>을 확인했습니다.
        다만 피부가 특히 예민한 시기라면 첫 3일은 저녁에만 사용하며 반응을 확인한 뒤, 아침·저녁 루틴으로
        늘리시길 권장합니다. 귀 뒤 패치 테스트도 좋은 방법입니다.
      </>
    ),
  },
  {
    q: '배송은 얼마나 걸리나요?',
    a: (
      <>
        평일 <b>오후 2시 이전 결제 완료 건은 당일 출고</b>되며, 출고 후 평균 1~2일 내 도착합니다. 전 상품
        무료배송이고, 도서산간 지역도 추가 배송비가 없습니다. 출고 즉시 문자로 송장번호를 보내 드립니다.
      </>
    ),
  },
  {
    q: '사용하다가 피부에 맞지 않으면 환불이 되나요?',
    a: (
      <>
        네. 온결의 모든 제품은 <b>수령 후 30일 이내라면 사용 중이어도 전액 환불</b>해 드립니다. 고객센터 또는
        카카오톡 채널로 주문번호만 알려 주세요. 반품 택배비도 저희가 부담합니다. 피부 이상 반응이 있었다면
        증상을 함께 남겨 주시면 처방 개선에 소중히 반영하겠습니다.
      </>
    ),
  },
  {
    q: '다른 액티브 성분(레티놀, 비타민C)과 함께 써도 되나요?',
    a: (
      <>
        함께 사용하실 수 있습니다. 리페어 블룸 세럼은 <b>pH 5.5 약산성 진정 베이스</b>라 레티놀·비타민C 루틴의
        자극을 완충하는 역할을 합니다. 액티브 성분을 먼저 흡수시킨 뒤 본 세럼으로 마무리하는 순서를
        추천드리며, 자극이 느껴지는 날은 본 세럼만 단독으로 사용해 주세요.
      </>
    ),
  },
  {
    q: '공병 수거 프로그램은 어떻게 참여하나요?',
    a: (
      <>
        다 쓴 유리 용기를 세척해 다음 주문 시 <b>“공병 반납” 옵션</b>을 선택하시면, 배송 기사님이 새 제품을
        전달하며 공병을 수거합니다. 공병 1개당 2,000 결 포인트를 적립해 드리며, 수거된 유리는 전량 새 용기로
        재탄생합니다.
      </>
    ),
  },
];

/* ---------- 작은 프레젠테이션 컴포넌트 ---------- */
function CheckIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="10" fill="#f3d3d6" />
      <path d="m8 12.5 2.6 2.6L16.5 9" stroke="#9d5c63" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Stars({ value }) {
  return (
    <div className="stars" role="img" aria-label={`별점 5점 만점에 ${value}점`}>
      {[1, 2, 3, 4, 5].map((i) =>
        i <= value ? (
          <svg key={i} viewBox="0 0 24 24" fill="#b98a4e" aria-hidden="true">
            <path d="M12 2l3 6.6 7 .8-5.2 4.8L18.3 21 12 17.4 5.7 21l1.5-6.8L2 9.4l7-.8z" />
          </svg>
        ) : (
          <svg key={i} viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M12 2l3 6.6 7 .8-5.2 4.8L18.3 21 12 17.4 5.7 21l1.5-6.8L2 9.4l7-.8z" fill="#e8d9c4" />
            {i - value === 0.5 && <path d="M12 2v15.4L5.7 21l1.5-6.8L2 9.4l7-.8L12 2z" fill="#b98a4e" />}
          </svg>
        )
      )}
    </div>
  );
}

function SerumBottle({ idPrefix }) {
  const p = idPrefix;
  return (
    <svg viewBox="0 0 240 380" role="img" aria-label="온결 리페어 블룸 세럼 유리병">
      <defs>
        <linearGradient id={`${p}-glass`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#f6d9db" />
          <stop offset=".22" stopColor="#fdf3f2" />
          <stop offset=".5" stopColor="#eec2c6" />
          <stop offset=".78" stopColor="#e0a6ac" />
          <stop offset="1" stopColor="#c9868e" />
        </linearGradient>
        <linearGradient id={`${p}-serum`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f2c7ca" />
          <stop offset="1" stopColor="#d98f97" />
        </linearGradient>
        <linearGradient id={`${p}-cap`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#8a4d55" />
          <stop offset=".45" stopColor="#b87880" />
          <stop offset=".6" stopColor="#f0d3d5" />
          <stop offset=".75" stopColor="#9d5c63" />
          <stop offset="1" stopColor="#6e3b42" />
        </linearGradient>
        <linearGradient id={`${p}-pipette`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#e9c8cb" stopOpacity=".55" />
          <stop offset=".5" stopColor="#fff" stopOpacity=".85" />
          <stop offset="1" stopColor="#d5a3a9" stopOpacity=".55" />
        </linearGradient>
        <linearGradient id={`${p}-label`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fffdfb" />
          <stop offset="1" stopColor="#f8ecec" />
        </linearGradient>
      </defs>

      {/* 스포이트 유리관 */}
      <rect x="114" y="66" width="12" height="150" rx="6" fill={`url(#${p}-pipette)`} />
      <path d="M114 200 L126 200 L123 224 Q120 232 117 224 Z" fill={`url(#${p}-pipette)`} />
      <circle cx="120" cy="212" r="3.4" fill="#d98f97" opacity=".9" />

      {/* 스포이트 고무 캡 */}
      <path d="M104 18 Q120 8 136 18 L136 40 Q120 48 104 40 Z" fill={`url(#${p}-cap)`} />
      <ellipse cx="120" cy="17" rx="16" ry="6" fill="#b87880" />
      <ellipse cx="115" cy="15.5" rx="6" ry="2.4" fill="#f0d3d5" opacity=".8" />
      <rect x="106" y="40" width="28" height="30" rx="4" fill={`url(#${p}-cap)`} />
      <g stroke="#6e3b42" strokeWidth="1" opacity=".45">
        <line x1="106" y1="47" x2="134" y2="47" />
        <line x1="106" y1="54" x2="134" y2="54" />
        <line x1="106" y1="61" x2="134" y2="61" />
      </g>

      {/* 병 어깨 & 본체 (유리) */}
      <path
        d="M92 96 Q92 82 106 78 L134 78 Q148 82 148 96 L154 122 Q160 132 160 150 L160 342 Q160 366 136 368 L104 368 Q80 366 80 342 L80 150 Q80 132 86 122 Z"
        fill={`url(#${p}-glass)`}
      />
      {/* 병 속 세럼 */}
      <path
        d="M88 170 L152 170 L152 340 Q152 358 134 360 L106 360 Q88 358 88 340 Z"
        fill={`url(#${p}-serum)`}
        opacity=".9"
      />
      <ellipse cx="120" cy="170" rx="32" ry="5" fill="#f2c7ca" />

      {/* 유리 반사광 */}
      <path
        d="M94 128 Q90 200 92 330 Q92 348 100 352 L104 352 Q96 346 96 330 Q94 210 99 130 Z"
        fill="#ffffff"
        opacity=".75"
      />
      <path
        d="M144 140 Q148 230 146 330 Q146 344 140 350 L144 350 Q150 344 150 328 Q152 230 148 140 Z"
        fill="#ffffff"
        opacity=".35"
      />
      <ellipse cx="112" cy="100" rx="10" ry="4.5" fill="#fff" opacity=".65" transform="rotate(-18 112 100)" />

      {/* 라벨 */}
      <rect x="90" y="212" width="60" height="108" rx="8" fill={`url(#${p}-label)`} stroke="#e3bfc2" strokeWidth="1" />
      <text x="120" y="242" textAnchor="middle" fontFamily="Gowun Batang, serif" fontSize="17" fontWeight="700" fill="#4a3237">온결</text>
      <text x="120" y="258" textAnchor="middle" fontFamily="Pretendard Variable, sans-serif" fontSize="6.4" letterSpacing="2.4" fill="#9d5c63">ONGYEOL</text>
      <line x1="102" y1="268" x2="138" y2="268" stroke="#e8b4b8" strokeWidth="1" />
      <text x="120" y="282" textAnchor="middle" fontFamily="Pretendard Variable, sans-serif" fontSize="7.4" fill="#6b4f54">리페어 블룸 세럼</text>
      <text x="120" y="294" textAnchor="middle" fontFamily="Pretendard Variable, sans-serif" fontSize="6" fill="#8a6b70">CICA 71% · VEGAN</text>
      <text x="120" y="310" textAnchor="middle" fontFamily="Pretendard Variable, sans-serif" fontSize="6.4" letterSpacing="1.2" fill="#9d5c63">30 ml</text>

      {/* 병 바닥 두께감 */}
      <path
        d="M80 344 Q82 364 104 367 L136 367 Q158 364 160 344 L160 352 Q158 370 134 371 L106 371 Q82 370 80 352 Z"
        fill="#b06d75"
        opacity=".5"
      />
    </svg>
  );
}

function WaveDivider({ background, fill, d }) {
  return (
    <div className="divider" style={{ background }} aria-hidden="true">
      <svg viewBox="0 0 1440 110" preserveAspectRatio="none">
        <path d={d} fill={fill} />
      </svg>
    </div>
  );
}

/* ---------- 메인 컴포넌트 ---------- */
export default function T07BeautyCosmetics() {
  const rootRef = useRef(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState(-1);
  const [activeSection, setActiveSection] = useState('');

  /* 내비게이션 스크롤 상태 */
  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  /* 모바일 메뉴: 스크롤 잠금 + ESC 닫기 + 데스크톱 전환 시 초기화 */
  useEffect(() => {
    if (!menuOpen) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    const mq = window.matchMedia('(min-width: 861px)');
    const onMq = (ev) => {
      if (ev.matches) setMenuOpen(false);
    };
    document.addEventListener('keydown', onKey);
    mq.addEventListener('change', onMq);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener('keydown', onKey);
      mq.removeEventListener('change', onMq);
    };
  }, [menuOpen]);

  /* IntersectionObserver 스크롤 등장 애니메이션 */
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;
    const els = root.querySelectorAll('.reveal');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || !('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('is-visible'));
      return undefined;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14, rootMargin: '0px 0px -6% 0px' }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  /* 현재 섹션 내비 하이라이트 */
  useEffect(() => {
    const root = rootRef.current;
    if (!root || !('IntersectionObserver' in window)) return undefined;
    const sections = root.querySelectorAll('section[id]');
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(`#${entry.target.id}`);
        });
      },
      { rootMargin: '-45% 0px -50% 0px' }
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  /* 부드러운 앵커 스크롤 (고정 헤더 보정) */
  const handleAnchor = (e, href) => {
    const target = document.querySelector(href);
    if (!target) return;
    e.preventDefault();
    setMenuOpen(false);
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const top = target.getBoundingClientRect().top + window.scrollY - 84;
    window.scrollTo({ top: Math.max(top, 0), behavior: reduced ? 'auto' : 'smooth' });
  };

  return (
    <div className="t07" ref={rootRef}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Gowun+Batang:wght@400;700&display=swap');

        /* ============ 0. 디자인 토큰 & 스코프 리셋 ============ */
        .t07{
          --blush:        #e8b4b8;
          --blush-soft:   #f3d3d6;
          --blush-mist:   #f9e9ea;
          --ivory:        #faf6f0;
          --cream:        #f4ece1;
          --rose-deep:    #9d5c63;
          --rose-shadow:  #7d444c;
          --ink:          #4a3237;
          --ink-soft:     #6b4f54;
          --gold:         #b98a4e;
          --white:        #fffdfb;
          --shadow-soft:  0 24px 60px -28px rgba(125, 68, 76, .28);
          --shadow-card:  0 16px 40px -20px rgba(125, 68, 76, .22);
          --radius-lg:    28px;
          --radius-md:    18px;
          --font-sans:    "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont,
                          system-ui, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif;
          --font-serif:   "Gowun Batang", "Nanum Myeongjo", "Apple SD Gothic Neo", serif;
          --ease-out:     cubic-bezier(.22, .61, .36, 1);
          --tr-appear:    .9s var(--ease-out);

          font-family: var(--font-sans);
          color: var(--ink);
          background: var(--ivory);
          line-height: 1.7;
          font-size: 17px;
          overflow-x: hidden;
          letter-spacing: -0.01em;
        }
        .t07, .t07 *, .t07 *::before, .t07 *::after{ box-sizing: border-box; }
        .t07 h1, .t07 h2, .t07 h3, .t07 h4, .t07 p, .t07 ul, .t07 ol, .t07 blockquote, .t07 figure{ margin: 0; padding: 0; }
        .t07 svg{ max-width: 100%; display: block; }
        .t07 a{ color: inherit; text-decoration: none; }
        .t07 ul, .t07 ol{ list-style: none; }
        .t07 button{ font-family: inherit; cursor: pointer; border: none; background: none; color: inherit; }
        .t07 ::selection{ background: var(--blush); color: var(--rose-shadow); }

        .t07 .skip-link{
          position: absolute; left: -9999px; top: 0;
          background: var(--rose-deep); color: #fff;
          padding: 10px 18px; border-radius: 0 0 10px 0; z-index: 999;
        }
        .t07 .skip-link:focus{ left: 0; }

        /* ============ 1. 타이포 스케일 & 공통 레이아웃 ============ */
        .t07 .container{ width: min(1160px, 92%); margin-inline: auto; }
        .t07 .section{ padding: clamp(72px, 10vw, 130px) 0; position: relative; }
        .t07 .eyebrow{
          display: inline-flex; align-items: center; gap: 10px;
          font-size: 13px; font-weight: 700; letter-spacing: .22em;
          text-transform: uppercase; color: var(--rose-deep);
          margin-bottom: 18px;
        }
        .t07 .eyebrow::before{ content: ""; width: 28px; height: 1px; background: var(--rose-deep); opacity: .6; }
        .t07 .heading-xl{
          font-family: var(--font-serif);
          font-size: clamp(34px, 5.4vw, 62px);
          line-height: 1.28; font-weight: 700;
          letter-spacing: -0.015em; color: var(--ink);
        }
        .t07 .heading-lg{
          font-family: var(--font-serif);
          font-size: clamp(27px, 3.6vw, 42px);
          line-height: 1.35; font-weight: 700; color: var(--ink);
        }
        .t07 .lead{
          font-size: clamp(16px, 1.6vw, 19px);
          color: var(--ink-soft);
          max-width: 56ch;
        }
        .t07 .section-head{ max-width: 680px; margin-bottom: clamp(40px, 6vw, 72px); }
        .t07 .section-head .lead{ margin-top: 18px; }
        .t07 .center{ text-align: center; }
        .t07 .center .section-head{ margin-inline: auto; }
        .t07 .center .eyebrow{ justify-content: center; }
        .t07 .center .eyebrow::before{ display: none; }
        .t07 .center .lead{ margin-inline: auto; }

        .t07 .reveal{
          opacity: 0;
          transform: translateY(34px);
          transition: opacity var(--tr-appear), transform var(--tr-appear);
          transition-delay: var(--delay, 0s);
          will-change: opacity, transform;
        }
        .t07 .reveal.is-visible{ opacity: 1; transform: none; }

        /* ============ 2. 내비게이션 ============ */
        .t07 .nav{
          position: fixed; inset: 0 0 auto 0; z-index: 100;
          transition: background .35s ease, box-shadow .35s ease, backdrop-filter .35s ease;
        }
        .t07 .nav.is-scrolled{
          background: rgba(250, 246, 240, .88);
          backdrop-filter: blur(14px);
          -webkit-backdrop-filter: blur(14px);
          box-shadow: 0 6px 30px -18px rgba(125, 68, 76, .35);
        }
        .t07 .nav-inner{
          display: flex; align-items: center; justify-content: space-between;
          height: 76px;
        }
        .t07 .brand{
          display: flex; align-items: baseline; gap: 10px;
          font-family: var(--font-serif); font-weight: 700;
          font-size: 24px; letter-spacing: .04em; color: var(--ink);
        }
        .t07 .brand em{
          font-style: normal; font-family: var(--font-sans);
          font-size: 11px; font-weight: 600; letter-spacing: .3em;
          color: var(--rose-deep); text-transform: uppercase;
        }
        .t07 .nav-links{ display: flex; align-items: center; gap: 34px; }
        .t07 .nav-links a{
          font-size: 15px; font-weight: 600; color: var(--ink-soft);
          position: relative; padding: 6px 0;
          transition: color .25s ease;
        }
        .t07 .nav-links a::after{
          content: ""; position: absolute; left: 0; bottom: 0;
          width: 100%; height: 2px; background: var(--rose-deep);
          transform: scaleX(0); transform-origin: right;
          transition: transform .35s var(--ease-out);
        }
        .t07 .nav-links a:hover{ color: var(--rose-deep); }
        .t07 .nav-links a.is-active{ color: var(--rose-deep); }
        .t07 .nav-links a:hover::after{ transform: scaleX(1); transform-origin: left; }
        .t07 .nav-cta{
          font-size: 14px; font-weight: 700;
          padding: 11px 24px; border-radius: 999px;
          background: var(--rose-deep); color: #fff !important;
          transition: background .25s ease, transform .25s ease, box-shadow .25s ease;
        }
        .t07 .nav-cta:hover{
          background: var(--rose-shadow);
          transform: translateY(-2px);
          box-shadow: 0 10px 22px -10px rgba(125, 68, 76, .6);
        }
        .t07 .nav-cta::after{ display: none; }

        .t07 .nav-toggle{
          display: none; flex-direction: column; justify-content: center; gap: 6px;
          width: 46px; height: 46px; padding: 10px;
          border-radius: 12px; z-index: 120;
        }
        .t07 .nav-toggle span{
          display: block; height: 2px; width: 100%;
          background: var(--ink); border-radius: 2px;
          transition: transform .35s var(--ease-out), opacity .25s ease;
        }
        .t07 .nav-toggle[aria-expanded="true"] span:nth-child(1){ transform: translateY(8px) rotate(45deg); }
        .t07 .nav-toggle[aria-expanded="true"] span:nth-child(2){ opacity: 0; }
        .t07 .nav-toggle[aria-expanded="true"] span:nth-child(3){ transform: translateY(-8px) rotate(-45deg); }

        @media (max-width: 860px){
          .t07 .nav-toggle{ display: flex; }
          .t07 .nav-links{
            position: fixed; inset: 0; z-index: 110;
            flex-direction: column; justify-content: center; gap: 30px;
            background: linear-gradient(160deg, var(--ivory) 0%, var(--blush-mist) 100%);
            opacity: 0; visibility: hidden; pointer-events: none;
            transition: opacity .4s ease, visibility .4s ease;
          }
          .t07 .nav-links.is-open{ opacity: 1; visibility: visible; pointer-events: auto; }
          .t07 .nav-links a{ font-size: 22px; font-family: var(--font-serif); }
          .t07 .nav-links .nav-cta{ font-size: 16px; padding: 14px 36px; font-family: var(--font-sans); }
        }

        /* ============ 3. 히어로 ============ */
        .t07 .hero{
          position: relative;
          padding: clamp(140px, 18vw, 200px) 0 clamp(90px, 12vw, 150px);
          background:
            radial-gradient(1100px 620px at 82% 8%, rgba(232, 180, 184, .5), transparent 62%),
            radial-gradient(800px 540px at 4% 88%, rgba(244, 236, 225, .9), transparent 60%),
            linear-gradient(175deg, #fdf9f4 0%, var(--blush-mist) 58%, #f6e4e5 100%);
          overflow: hidden;
        }
        .t07 .hero::before{
          content: "";
          position: absolute; width: 560px; height: 560px; border-radius: 50%;
          border: 1px solid rgba(157, 92, 99, .18);
          top: -140px; right: -120px;
        }
        .t07 .hero::after{
          content: "";
          position: absolute; width: 380px; height: 380px; border-radius: 50%;
          border: 1px dashed rgba(157, 92, 99, .22);
          bottom: -110px; left: -90px;
        }
        .t07 .hero-grid{
          display: grid;
          grid-template-columns: minmax(0, 1.05fr) minmax(0, .95fr);
          gap: clamp(40px, 6vw, 80px);
          align-items: center;
          position: relative; z-index: 2;
        }
        .t07 .hero-badge{
          display: inline-flex; align-items: center; gap: 8px;
          padding: 8px 18px; border-radius: 999px;
          background: rgba(255, 253, 251, .8);
          border: 1px solid rgba(157, 92, 99, .25);
          font-size: 13px; font-weight: 700; color: var(--rose-deep);
          letter-spacing: .06em;
          margin-bottom: 26px;
        }
        .t07 .hero-badge svg{ width: 15px; height: 15px; }
        .t07 .hero h1{ margin-bottom: 24px; }
        .t07 .hero h1 .accent{ color: var(--rose-deep); position: relative; white-space: nowrap; }
        .t07 .hero h1 .accent::after{
          content: "";
          position: absolute; left: 0; right: 0; bottom: 6px;
          height: 12px; background: var(--blush-soft);
          z-index: -1; border-radius: 4px;
        }
        .t07 .hero .lead{ margin-bottom: 38px; }
        .t07 .hero-actions{ display: flex; flex-wrap: wrap; gap: 16px; align-items: center; }
        .t07 .btn-primary{
          display: inline-flex; align-items: center; gap: 10px;
          padding: 17px 38px; border-radius: 999px;
          background: var(--rose-deep); color: #fff;
          font-size: 16px; font-weight: 700; letter-spacing: .01em;
          box-shadow: 0 14px 30px -12px rgba(125, 68, 76, .55);
          transition: background .25s ease, transform .25s ease, box-shadow .25s ease;
        }
        .t07 .btn-primary:hover{
          background: var(--rose-shadow);
          transform: translateY(-3px);
          box-shadow: 0 20px 38px -14px rgba(125, 68, 76, .65);
        }
        .t07 .btn-primary svg{ width: 17px; height: 17px; transition: transform .25s ease; }
        .t07 .btn-primary:hover svg{ transform: translateX(4px); }
        .t07 .btn-ghost{
          display: inline-flex; align-items: center; gap: 8px;
          padding: 16px 30px; border-radius: 999px;
          border: 1.5px solid rgba(157, 92, 99, .45);
          font-size: 15px; font-weight: 700; color: var(--rose-deep);
          background: rgba(255, 253, 251, .55);
          transition: border-color .25s ease, background .25s ease, transform .25s ease;
        }
        .t07 .btn-ghost:hover{
          border-color: var(--rose-deep);
          background: var(--white);
          transform: translateY(-3px);
        }
        .t07 .hero-proof{
          display: flex; flex-wrap: wrap; gap: 26px 44px;
          margin-top: 52px; padding-top: 32px;
          border-top: 1px solid rgba(157, 92, 99, .18);
        }
        .t07 .hero-proof .item strong{
          display: block;
          font-family: var(--font-serif);
          font-size: clamp(24px, 2.6vw, 31px);
          color: var(--rose-deep); line-height: 1.2;
        }
        .t07 .hero-proof .item span{ font-size: 13.5px; color: var(--ink-soft); font-weight: 600; }

        .t07 .hero-copy > *{
          opacity: 0; transform: translateY(28px);
          animation: t07HeroIn .95s var(--ease-out) forwards;
        }
        .t07 .hero-copy > *:nth-child(1){ animation-delay: .05s; }
        .t07 .hero-copy > *:nth-child(2){ animation-delay: .16s; }
        .t07 .hero-copy > *:nth-child(3){ animation-delay: .27s; }
        .t07 .hero-copy > *:nth-child(4){ animation-delay: .38s; }
        .t07 .hero-copy > *:nth-child(5){ animation-delay: .5s; }
        @keyframes t07HeroIn{ to{ opacity: 1; transform: none; } }

        .t07 .hero-visual{
          position: relative;
          display: flex; justify-content: center; align-items: center;
          opacity: 0; animation: t07HeroIn 1.1s var(--ease-out) .3s forwards;
        }
        .t07 .bottle-stage{
          position: relative;
          width: min(400px, 84vw);
          aspect-ratio: 5 / 6.4;
          display: flex; justify-content: center; align-items: flex-end;
        }
        .t07 .bottle-stage::before{
          content: "";
          position: absolute; inset: 4% 6% auto 6%;
          aspect-ratio: 1; border-radius: 50%;
          background: radial-gradient(circle at 38% 32%, #fdf3ee 0%, var(--blush-soft) 46%, var(--blush) 100%);
          box-shadow: inset 0 -18px 44px rgba(157, 92, 99, .16), var(--shadow-soft);
        }
        .t07 .bottle-float{
          position: relative; z-index: 3;
          width: 62%;
          animation: t07FloatY 5.5s ease-in-out infinite;
          filter: drop-shadow(0 34px 30px rgba(125, 68, 76, .3));
        }
        @keyframes t07FloatY{
          0%, 100%{ transform: translateY(0); }
          50%{ transform: translateY(-16px); }
        }
        .t07 .bottle-shadow{
          position: absolute; bottom: 2%; left: 50%;
          width: 46%; height: 22px;
          transform: translateX(-50%);
          border-radius: 50%;
          background: radial-gradient(ellipse at center, rgba(125, 68, 76, .3), transparent 70%);
          animation: t07ShadowPulse 5.5s ease-in-out infinite;
        }
        @keyframes t07ShadowPulse{
          0%, 100%{ transform: translateX(-50%) scale(1); opacity: .85; }
          50%{ transform: translateX(-50%) scale(.82); opacity: .55; }
        }
        .t07 .floating-chip{
          position: absolute; z-index: 4;
          display: flex; align-items: center; gap: 10px;
          padding: 12px 18px; border-radius: 16px;
          background: rgba(255, 253, 251, .92);
          border: 1px solid rgba(232, 180, 184, .7);
          box-shadow: var(--shadow-card);
          font-size: 13px; font-weight: 700; color: var(--ink);
          animation: t07FloatY 6.5s ease-in-out infinite;
        }
        .t07 .floating-chip small{ display: block; font-size: 11.5px; font-weight: 600; color: var(--ink-soft); }
        .t07 .floating-chip svg{ width: 26px; height: 26px; flex-shrink: 0; }
        .t07 .chip-1{ top: 13%; left: -4%; animation-delay: .8s; }
        .t07 .chip-2{ bottom: 20%; right: -6%; animation-delay: 1.6s; }
        @media (max-width: 480px){
          .t07 .chip-1{ left: 0; }
          .t07 .chip-2{ right: 0; }
        }

        /* ============ 4. 곡선 디바이더 ============ */
        .t07 .divider{ display: block; width: 100%; height: clamp(46px, 7vw, 110px); }
        .t07 .divider svg{ width: 100%; height: 100%; display: block; }

        /* ============ 5. 브랜드 철학 ============ */
        .t07 .philosophy{ background: var(--ivory); }
        .t07 .philosophy-grid{
          display: grid;
          grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
          gap: clamp(40px, 6vw, 90px);
          align-items: center;
        }
        .t07 .philosophy-quote{
          font-family: var(--font-serif);
          font-size: clamp(21px, 2.6vw, 29px);
          line-height: 1.65; color: var(--ink);
          border-left: 3px solid var(--blush);
          padding-left: clamp(20px, 3vw, 34px);
        }
        .t07 .philosophy-quote strong{ color: var(--rose-deep); }
        .t07 .philosophy-body p{ color: var(--ink-soft); margin-bottom: 20px; }
        .t07 .philosophy-body p:last-of-type{ margin-bottom: 0; }
        .t07 .pledge-list{ margin-top: 34px; display: grid; gap: 14px; }
        .t07 .pledge-list li{
          display: flex; align-items: flex-start; gap: 14px;
          padding: 16px 20px;
          background: var(--white);
          border: 1px solid rgba(232, 180, 184, .55);
          border-radius: var(--radius-md);
          font-size: 15.5px; font-weight: 600;
          transition: transform .3s var(--ease-out), box-shadow .3s ease;
        }
        .t07 .pledge-list li:hover{ transform: translateX(6px); box-shadow: var(--shadow-card); }
        .t07 .pledge-list svg{ width: 22px; height: 22px; flex-shrink: 0; margin-top: 3px; }
        .t07 .pledge-list span small{
          display: block; font-size: 13.5px; font-weight: 500; color: var(--ink-soft); margin-top: 2px;
        }

        /* ============ 6. 성분 스토리 ============ */
        .t07 .ingredients{ background: linear-gradient(180deg, var(--blush-mist) 0%, #f6e7e8 100%); }
        .t07 .ingredient-cards{
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 22px;
        }
        .t07 .ing-card{
          background: var(--white);
          border: 1px solid rgba(232, 180, 184, .6);
          border-radius: var(--radius-lg);
          padding: 34px 26px 30px;
          box-shadow: var(--shadow-card);
          transition: transform .35s var(--ease-out), box-shadow .35s ease;
          position: relative; overflow: hidden;
          text-align: left;
        }
        .t07 .ing-card::before{
          content: "";
          position: absolute; inset: auto -30% -45% auto;
          width: 170px; height: 170px; border-radius: 50%;
          background: radial-gradient(circle, rgba(232, 180, 184, .35), transparent 70%);
          transition: transform .4s var(--ease-out);
        }
        .t07 .ing-card:hover{ transform: translateY(-8px); box-shadow: var(--shadow-soft); }
        .t07 .ing-card:hover::before{ transform: scale(1.5); }
        .t07 .ing-icon{
          width: 58px; height: 58px; border-radius: 18px;
          display: grid; place-items: center;
          background: linear-gradient(150deg, var(--blush-mist), var(--blush-soft));
          border: 1px solid rgba(232, 180, 184, .8);
          margin-bottom: 22px;
        }
        .t07 .ing-icon svg{ width: 30px; height: 30px; }
        .t07 .ing-card .pct{
          font-family: var(--font-serif);
          font-size: 15px; font-weight: 700; color: var(--gold);
          letter-spacing: .05em;
        }
        .t07 .ing-card h3{
          font-family: var(--font-serif);
          font-size: 21px; margin: 4px 0 4px; color: var(--ink);
        }
        .t07 .ing-card .latin{
          font-size: 12px; color: var(--ink-soft);
          letter-spacing: .08em; font-style: italic;
          margin-bottom: 14px;
        }
        .t07 .ing-card .desc{ font-size: 14.5px; color: var(--ink-soft); line-height: 1.75; }
        .t07 .formula-note{
          margin-top: 46px;
          display: flex; flex-wrap: wrap; gap: 14px; justify-content: center;
        }
        .t07 .formula-note span{
          font-size: 13.5px; font-weight: 700; color: var(--rose-deep);
          padding: 9px 20px; border-radius: 999px;
          background: rgba(255, 253, 251, .85);
          border: 1px solid rgba(157, 92, 99, .3);
        }

        /* ============ 7. 텍스처 & 루틴 ============ */
        .t07 .texture{ background: var(--ivory); overflow: hidden; }
        .t07 .texture-grid{
          display: grid;
          grid-template-columns: minmax(0, .9fr) minmax(0, 1.1fr);
          gap: clamp(40px, 6vw, 80px);
          align-items: center;
        }
        .t07 .texture-visual{
          position: relative;
          aspect-ratio: 1;
          border-radius: 50% 50% 46% 54% / 52% 48% 52% 48%;
          background:
            radial-gradient(circle at 30% 25%, rgba(255, 255, 255, .9), transparent 42%),
            radial-gradient(circle at 68% 75%, rgba(157, 92, 99, .25), transparent 52%),
            linear-gradient(140deg, #f7dfe1 0%, var(--blush) 55%, #d99aa0 100%);
          box-shadow: var(--shadow-soft), inset 0 -20px 50px rgba(157, 92, 99, .18);
          display: grid; place-items: center;
        }
        .t07 .texture-visual .drop-svg{ width: 44%; opacity: .95; }
        .t07 .routine-steps{ display: grid; gap: 0; margin-top: 36px; }
        .t07 .routine-steps li{
          display: grid;
          grid-template-columns: 52px 1fr;
          gap: 20px;
          padding: 22px 4px;
          border-bottom: 1px solid rgba(157, 92, 99, .16);
        }
        .t07 .routine-steps li:last-child{ border-bottom: none; }
        .t07 .step-num{
          width: 52px; height: 52px; border-radius: 50%;
          display: grid; place-items: center;
          font-family: var(--font-serif); font-size: 19px; font-weight: 700;
          color: var(--rose-deep);
          background: var(--blush-mist);
          border: 1px solid rgba(232, 180, 184, .9);
        }
        .t07 .routine-steps h4{ font-size: 16.5px; font-weight: 700; margin-bottom: 4px; }
        .t07 .routine-steps p{ font-size: 14.5px; color: var(--ink-soft); }

        /* ============ 8. 임상 수치 ============ */
        .t07 .clinical{
          background: linear-gradient(165deg, var(--rose-deep) 0%, var(--rose-shadow) 100%);
          color: #fdf1f2;
        }
        .t07 .clinical .eyebrow{ color: var(--blush-soft); }
        .t07 .clinical .eyebrow::before{ background: var(--blush-soft); }
        .t07 .clinical .heading-lg{ color: #fffdfb; }
        .t07 .clinical .lead{ color: rgba(253, 241, 242, .82); }
        .t07 .stat-grid{
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 20px;
        }
        .t07 .stat-card{
          padding: 36px 26px 32px;
          border-radius: var(--radius-lg);
          background: rgba(255, 253, 251, .07);
          border: 1px solid rgba(253, 241, 242, .22);
          backdrop-filter: blur(4px);
          transition: transform .35s var(--ease-out), background .35s ease;
        }
        .t07 .stat-card:hover{ transform: translateY(-6px); background: rgba(255, 253, 251, .12); }
        .t07 .stat-card .num{
          font-family: var(--font-serif);
          font-size: clamp(38px, 4.4vw, 52px);
          font-weight: 700; line-height: 1.1;
          color: #fffdfb;
          display: flex; align-items: baseline; gap: 3px;
        }
        .t07 .stat-card .num small{ font-size: .48em; color: var(--blush-soft); }
        .t07 .stat-card .label{ font-size: 15px; font-weight: 700; margin-top: 12px; color: #fdf1f2; }
        .t07 .stat-card .desc{ font-size: 13px; color: rgba(253, 241, 242, .72); margin-top: 6px; line-height: 1.65; }
        .t07 .clinical-footnote{ margin-top: 34px; font-size: 12.5px; color: rgba(253, 241, 242, .62); }

        /* ============ 9. 고객 후기 ============ */
        .t07 .reviews{ background: var(--ivory); }
        .t07 .review-grid{
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 24px;
        }
        .t07 .review-card{
          background: var(--white);
          border: 1px solid rgba(232, 180, 184, .55);
          border-radius: var(--radius-lg);
          padding: 34px 30px 30px;
          box-shadow: var(--shadow-card);
          display: flex; flex-direction: column; gap: 18px;
          transition: transform .35s var(--ease-out), box-shadow .35s ease;
          text-align: left;
        }
        .t07 .review-card:hover{ transform: translateY(-8px); box-shadow: var(--shadow-soft); }
        .t07 .stars{ display: flex; gap: 3px; }
        .t07 .stars svg{ width: 17px; height: 17px; }
        .t07 .review-card blockquote{ font-size: 15.5px; line-height: 1.85; color: var(--ink); flex: 1; }
        .t07 .review-card blockquote strong{ color: var(--rose-deep); }
        .t07 .reviewer{
          display: flex; align-items: center; gap: 14px;
          padding-top: 18px;
          border-top: 1px dashed rgba(157, 92, 99, .25);
        }
        .t07 .avatar{
          width: 46px; height: 46px; border-radius: 50%;
          display: grid; place-items: center;
          font-family: var(--font-serif); font-weight: 700; font-size: 17px;
          color: #fff;
        }
        .t07 .avatar.a1{ background: linear-gradient(140deg, #d99aa0, var(--rose-deep)); }
        .t07 .avatar.a2{ background: linear-gradient(140deg, #c9a06a, var(--gold)); }
        .t07 .avatar.a3{ background: linear-gradient(140deg, #a98a90, #7d5f66); }
        .t07 .reviewer .name{ font-size: 14.5px; font-weight: 700; }
        .t07 .reviewer .meta{ font-size: 12.5px; color: var(--ink-soft); }
        .t07 .review-summary{
          margin-top: 44px;
          display: flex; flex-wrap: wrap; justify-content: center; gap: 14px 34px;
          font-size: 14px; font-weight: 700; color: var(--ink-soft);
        }
        .t07 .review-summary b{ color: var(--rose-deep); font-size: 17px; font-family: var(--font-serif); }

        /* ============ 10. 구매 CTA ============ */
        .t07 .cta{
          background:
            radial-gradient(900px 500px at 15% 10%, rgba(232, 180, 184, .5), transparent 60%),
            linear-gradient(170deg, #f9ece6 0%, var(--blush-mist) 55%, #f4dfe1 100%);
        }
        .t07 .cta-card{
          display: grid;
          grid-template-columns: minmax(0, .92fr) minmax(0, 1.08fr);
          gap: clamp(34px, 5vw, 70px);
          align-items: center;
          background: var(--white);
          border: 1px solid rgba(232, 180, 184, .7);
          border-radius: 36px;
          box-shadow: var(--shadow-soft);
          padding: clamp(34px, 5vw, 64px);
          overflow: hidden;
          position: relative;
        }
        .t07 .cta-card::before{
          content: "";
          position: absolute; top: -80px; right: -80px;
          width: 260px; height: 260px; border-radius: 50%;
          background: radial-gradient(circle, rgba(232, 180, 184, .4), transparent 70%);
        }
        .t07 .cta-visual{
          display: flex; justify-content: center;
          background: linear-gradient(150deg, var(--blush-mist), var(--blush-soft));
          border-radius: 26px;
          padding: clamp(26px, 3.6vw, 44px);
          border: 1px solid rgba(232, 180, 184, .8);
        }
        .t07 .cta-visual svg{ width: min(190px, 52vw); filter: drop-shadow(0 22px 22px rgba(125, 68, 76, .28)); }
        .t07 .launch-tag{
          display: inline-flex; align-items: center; gap: 8px;
          font-size: 12.5px; font-weight: 800; letter-spacing: .14em;
          color: var(--rose-deep);
          padding: 7px 16px; border-radius: 999px;
          background: var(--blush-mist);
          border: 1px solid rgba(157, 92, 99, .3);
          margin-bottom: 18px;
        }
        .t07 .cta-copy h2{ margin-bottom: 8px; }
        .t07 .cta-copy .sub{ font-size: 15.5px; color: var(--ink-soft); margin-bottom: 28px; }
        .t07 .price-row{
          display: flex; align-items: baseline; flex-wrap: wrap; gap: 12px 16px;
          margin-bottom: 8px;
        }
        .t07 .price-was{
          font-size: 18px; color: var(--ink-soft);
          text-decoration: line-through;
          text-decoration-color: rgba(157, 92, 99, .55);
        }
        .t07 .price-now{
          font-family: var(--font-serif);
          font-size: clamp(34px, 4vw, 44px); font-weight: 700;
          color: var(--rose-deep); line-height: 1.1;
        }
        .t07 .price-off{
          font-size: 14px; font-weight: 800; color: #fff;
          background: var(--rose-deep);
          padding: 5px 12px; border-radius: 8px;
        }
        .t07 .price-note{ font-size: 13px; color: var(--ink-soft); margin-bottom: 26px; }
        .t07 .cta-benefits{ display: grid; gap: 10px; margin-bottom: 32px; }
        .t07 .cta-benefits li{
          display: flex; align-items: center; gap: 10px;
          font-size: 14.5px; font-weight: 600; color: var(--ink);
        }
        .t07 .cta-benefits svg{ width: 18px; height: 18px; flex-shrink: 0; }
        .t07 .cta-actions{ display: flex; flex-wrap: wrap; gap: 14px; }

        /* ============ 11. FAQ 아코디언 ============ */
        .t07 .faq{ background: var(--ivory); }
        .t07 .faq-list{ max-width: 780px; margin-inline: auto; display: grid; gap: 14px; }
        .t07 .faq-item{
          background: var(--white);
          border: 1px solid rgba(232, 180, 184, .6);
          border-radius: var(--radius-md);
          overflow: hidden;
          transition: box-shadow .3s ease, border-color .3s ease;
        }
        .t07 .faq-item.is-open{ border-color: rgba(157, 92, 99, .5); box-shadow: var(--shadow-card); }
        .t07 .faq-q{
          width: 100%;
          display: flex; align-items: center; justify-content: space-between; gap: 18px;
          padding: 22px 26px;
          font-size: 16.5px; font-weight: 700; color: var(--ink);
          text-align: left;
          transition: color .25s ease;
        }
        .t07 .faq-q:hover{ color: var(--rose-deep); }
        .t07 .faq-q .faq-icon{
          flex-shrink: 0;
          width: 30px; height: 30px; border-radius: 50%;
          display: grid; place-items: center;
          background: var(--blush-mist);
          border: 1px solid rgba(232, 180, 184, .9);
          transition: transform .35s var(--ease-out), background .3s ease;
        }
        .t07 .faq-icon svg{ width: 13px; height: 13px; }
        .t07 .faq-item.is-open .faq-icon{ transform: rotate(45deg); background: var(--blush-soft); }
        .t07 .faq-a{
          display: grid;
          grid-template-rows: 0fr;
          transition: grid-template-rows .45s var(--ease-out);
        }
        .t07 .faq-item.is-open .faq-a{ grid-template-rows: 1fr; }
        .t07 .faq-a-inner{
          overflow: hidden; min-height: 0;
          padding: 0 26px;
          font-size: 15px; color: var(--ink-soft); line-height: 1.85;
        }
        .t07 .faq-item.is-open .faq-a-inner{ padding-bottom: 24px; }
        .t07 .faq-a-inner b{ color: var(--rose-deep); }
        .t07 .faq-contact{ text-align: center; margin-top: 40px; font-size: 14.5px; color: var(--ink-soft); }
        .t07 .faq-contact a{ color: var(--rose-deep); font-weight: 700; border-bottom: 1px solid currentColor; }

        /* ============ 12. 푸터 ============ */
        .t07 .footer{
          background: #3f2b2f;
          color: #d9c3c6;
          padding: clamp(56px, 8vw, 90px) 0 40px;
        }
        .t07 .footer-grid{
          display: grid;
          grid-template-columns: minmax(0, 1.4fr) repeat(3, minmax(0, 1fr));
          gap: clamp(30px, 5vw, 60px);
          padding-bottom: 48px;
          border-bottom: 1px solid rgba(217, 195, 198, .18);
        }
        .t07 .footer .brand{ color: #fdf1f2; margin-bottom: 16px; }
        .t07 .footer .brand em{ color: var(--blush); }
        .t07 .footer-desc{ font-size: 14px; line-height: 1.85; max-width: 34ch; color: #c4aab0; }
        .t07 .footer h4{
          font-size: 13px; font-weight: 800; letter-spacing: .16em;
          color: var(--blush); margin-bottom: 18px; text-transform: uppercase;
        }
        .t07 .footer-col li{ margin-bottom: 11px; }
        .t07 .footer-col a{ font-size: 14.5px; color: #d9c3c6; transition: color .25s ease; }
        .t07 .footer-col a:hover{ color: #fffdfb; }
        .t07 .footer-bottom{
          display: flex; flex-wrap: wrap; gap: 12px 30px;
          justify-content: space-between; align-items: center;
          padding-top: 32px;
          font-size: 12.5px; color: #a98a90;
        }
        .t07 .footer-bottom .legal{ display: flex; gap: 20px; }
        .t07 .footer-bottom .legal a:hover{ color: #fdf1f2; }

        /* ============ 13. 반응형 ============ */
        @media (max-width: 1024px){
          .t07 .ingredient-cards{ grid-template-columns: repeat(2, minmax(0, 1fr)); }
          .t07 .stat-grid{ grid-template-columns: repeat(2, minmax(0, 1fr)); }
        }
        @media (max-width: 900px){
          .t07 .hero-grid{ grid-template-columns: 1fr; text-align: left; }
          .t07 .hero-visual{ order: -1; margin-bottom: 8px; }
          .t07 .bottle-stage{ width: min(330px, 78vw); }
          .t07 .philosophy-grid,
          .t07 .texture-grid,
          .t07 .cta-card{ grid-template-columns: 1fr; }
          .t07 .texture-visual{ max-width: 400px; margin-inline: auto; }
          .t07 .review-grid{ grid-template-columns: 1fr; max-width: 560px; margin-inline: auto; }
          .t07 .footer-grid{ grid-template-columns: repeat(2, minmax(0, 1fr)); }
        }
        @media (max-width: 520px){
          .t07{ font-size: 16px; }
          .t07 .stat-grid{ grid-template-columns: 1fr; }
          .t07 .ingredient-cards{ grid-template-columns: 1fr; }
          .t07 .hero-actions .btn-primary,
          .t07 .hero-actions .btn-ghost,
          .t07 .cta-actions .btn-primary,
          .t07 .cta-actions .btn-ghost{ width: 100%; justify-content: center; }
          .t07 .footer-grid{ grid-template-columns: 1fr; }
          .t07 .hero-proof{ gap: 20px 28px; }
        }

        /* ============ 14. 모션 최소화 존중 ============ */
        @media (prefers-reduced-motion: reduce){
          .t07 *, .t07 *::before, .t07 *::after{
            animation-duration: .01ms !important;
            animation-iteration-count: 1 !important;
            transition-duration: .01ms !important;
          }
          .t07 .reveal{ opacity: 1; transform: none; }
          .t07 .hero-copy > *, .t07 .hero-visual{ opacity: 1; transform: none; animation: none; }
        }
      `}</style>

      <a className="skip-link" href="#t07-main" onClick={(e) => handleAnchor(e, '#t07-main')}>
        본문 바로가기
      </a>

      {/* ==================== 내비게이션 ==================== */}
      <header className={`nav${isScrolled ? ' is-scrolled' : ''}`}>
        <div className="container nav-inner">
          <a href="#t07-hero" className="brand" onClick={(e) => handleAnchor(e, '#t07-hero')}>
            온결<em>ONGYEOL</em>
          </a>
          <nav id="t07-nav-links" className={`nav-links${menuOpen ? ' is-open' : ''}`} aria-label="주요 메뉴">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={activeSection === link.href ? 'is-active' : ''}
                onClick={(e) => handleAnchor(e, link.href)}
              >
                {link.label}
              </a>
            ))}
            <a href="#t07-buy" className="nav-cta" onClick={(e) => handleAnchor(e, '#t07-buy')}>
              런칭 특가 구매
            </a>
          </nav>
          <button
            type="button"
            className="nav-toggle"
            aria-expanded={menuOpen}
            aria-controls="t07-nav-links"
            aria-label={menuOpen ? '메뉴 닫기' : '메뉴 열기'}
            onClick={() => setMenuOpen((v) => !v)}
          >
            <span /><span /><span />
          </button>
        </div>
      </header>

      <main id="t07-main">
        {/* ==================== 히어로 ==================== */}
        <section className="hero" id="t07-hero">
          <div className="container hero-grid">
            <div className="hero-copy">
              <span className="hero-badge">
                <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="M12 3c-3.5 4-7 6.5-7 11a7 7 0 0 0 14 0c0-4.5-3.5-7-7-11z" stroke="#9d5c63" strokeWidth="1.6" fill="#f3d3d6" />
                </svg>
                2026 F/W 신제품 · 100% 비건 인증
              </span>
              <h1 className="heading-xl">
                예민해진 피부의 결,<br />
                <span className="accent">다시 고요하게</span> 피어나다
              </h1>
              <p className="lead">
                온결 리페어 블룸 세럼은 병풀 추출물 71%와 식물성 스쿠알란으로 무너진 피부 장벽을 다독입니다.
                향료도, 동물성 원료도 덜어낸 자리에 오직 회복의 시간만 담았습니다.
              </p>
              <div className="hero-actions">
                <a href="#t07-buy" className="btn-primary" onClick={(e) => handleAnchor(e, '#t07-buy')}>
                  런칭 기념 27% 할인 받기
                  <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path d="M5 12h14m-6-6 6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </a>
                <a href="#t07-ingredients" className="btn-ghost" onClick={(e) => handleAnchor(e, '#t07-ingredients')}>
                  성분 이야기 먼저 보기
                </a>
              </div>
              <div className="hero-proof">
                <div className="item"><strong>96.7%</strong><span>8주 사용 만족도*</span></div>
                <div className="item"><strong>71%</strong><span>병풀 추출물 함량</span></div>
                <div className="item"><strong>0</strong><span>동물성 원료 · 인공향</span></div>
              </div>
            </div>

            <div className="hero-visual" aria-hidden="true">
              <div className="bottle-stage">
                <div className="bottle-float">
                  <SerumBottle idPrefix="t07-hero-bottle" />
                </div>
                <div className="bottle-shadow" />
                <div className="floating-chip chip-1">
                  <svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
                    <circle cx="16" cy="16" r="15" fill="#f3d3d6" />
                    <path d="M16 7c-4 4.4-7 7-7 11a7 7 0 0 0 14 0c0-4-3-6.6-7-11z" fill="#9d5c63" />
                    <path d="M13.4 18.5a3.4 3.4 0 0 0 2.8 3.3" stroke="#f9e9ea" strokeWidth="1.5" strokeLinecap="round" />
                  </svg>
                  <div>저자극 테스트 완료<small>피부과 전문의 협력 검증</small></div>
                </div>
                <div className="floating-chip chip-2">
                  <svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
                    <circle cx="16" cy="16" r="15" fill="#f4ece1" />
                    <path d="M9 20c3-9 9-11 14-11-1 6-4 12-11 12-1.2 0-2.2-.4-3-1z" fill="#7c9a6d" />
                    <path d="M10 22c2-4 5-7 9-9" stroke="#f4ece1" strokeWidth="1.4" strokeLinecap="round" />
                  </svg>
                  <div>비건소사이어티 인증<small>동물실험 · 동물성 원료 없음</small></div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <WaveDivider
          background="#f6e4e5"
          fill="#faf6f0"
          d="M0,64 C240,110 480,10 720,44 C960,78 1200,96 1440,40 L1440,110 L0,110 Z"
        />

        {/* ==================== 브랜드 철학 ==================== */}
        <section className="section philosophy" id="t07-philosophy">
          <div className="container">
            <div className="section-head reveal">
              <span className="eyebrow">Brand Philosophy</span>
              <h2 className="heading-lg">피부에도, 지구에도<br />거짓말하지 않는 화장품</h2>
            </div>
            <div className="philosophy-grid">
              <blockquote className="philosophy-quote reveal">
                “결이 고운 피부는 화려한 성분이 아니라,<br />
                <strong>덜어내는 용기</strong>에서 시작된다고 믿습니다.<br />
                온결은 넣는 것보다 빼는 것을<br />
                더 오래 고민하는 브랜드입니다.”
              </blockquote>
              <div className="philosophy-body reveal" style={{ '--delay': '.15s' }}>
                <p>
                  트러블이 올라올 때마다 새 제품을 더하던 습관을 멈추고, 우리는 반대로 물었습니다. “피부가 정말
                  필요로 하는 건 몇 가지일까?” 그렇게 3년, 217번의 처방 수정 끝에 단 19가지 성분으로 완성한 것이
                  리페어 블룸 세럼입니다.
                </p>
                <p>
                  모든 원료는 원산지와 추출 방식까지 공개하며, 동물성 원료와 동물실험은 처음부터 선택지에 두지
                  않았습니다. 온전한 결. 그 이름 그대로, 피부 본연의 결을 지키는 일에만 집중합니다.
                </p>
                <ul className="pledge-list">
                  {PLEDGES.map((pledge) => (
                    <li key={pledge.title}>
                      <CheckIcon />
                      <span>
                        {pledge.title}
                        <small>{pledge.desc}</small>
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        <WaveDivider
          background="#faf6f0"
          fill="#f9e9ea"
          d="M0,40 C280,100 520,0 760,42 C1000,84 1240,90 1440,36 L1440,110 L0,110 Z"
        />

        {/* ==================== 성분 스토리 ==================== */}
        <section className="section ingredients center" id="t07-ingredients">
          <div className="container">
            <div className="section-head reveal">
              <span className="eyebrow">Ingredient Story</span>
              <h2 className="heading-lg">단 19가지 성분,<br />하나하나에 이유가 있습니다</h2>
              <p className="lead">
                화려한 원료 목록 대신, 피부 장벽 회복이라는 하나의 목표를 향해 서로를 보완하는 네 개의 축으로
                처방을 설계했습니다.
              </p>
            </div>

            <div className="ingredient-cards">
              {INGREDIENTS.map((ing, i) => (
                <article className="ing-card reveal" style={{ '--delay': `${i * 0.1}s` }} key={ing.name}>
                  <div className="ing-icon">{ing.icon}</div>
                  <span className="pct">{ing.pct}</span>
                  <h3>{ing.name}</h3>
                  <p className="latin">{ing.latin}</p>
                  <p className="desc">{ing.desc}</p>
                </article>
              ))}
            </div>

            <div className="formula-note reveal" style={{ '--delay': '.15s' }}>
              <span>인공향 무첨가</span>
              <span>합성색소 무첨가</span>
              <span>에탄올 무첨가</span>
              <span>PEG 계면활성제 무첨가</span>
              <span>pH 5.5 약산성</span>
            </div>
          </div>
        </section>

        <WaveDivider
          background="#f6e7e8"
          fill="#faf6f0"
          d="M0,70 C200,20 460,105 740,60 C1020,15 1260,80 1440,55 L1440,110 L0,110 Z"
        />

        {/* ==================== 텍스처 & 루틴 ==================== */}
        <section className="section texture" id="t07-texture">
          <div className="container texture-grid">
            <div className="texture-visual reveal" aria-hidden="true">
              <svg className="drop-svg" viewBox="0 0 120 150" fill="none">
                <defs>
                  <linearGradient id="t07-big-drop" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stopColor="#fffdfb" />
                    <stop offset=".55" stopColor="#f6dadd" />
                    <stop offset="1" stopColor="#dfa0a7" />
                  </linearGradient>
                </defs>
                <path d="M60 8C36 40 18 60 18 92a42 42 0 0 0 84 0C102 60 84 40 60 8z" fill="url(#t07-big-drop)" />
                <path d="M60 8C36 40 18 60 18 92a42 42 0 0 0 84 0C102 60 84 40 60 8z" stroke="#fffdfb" strokeWidth="2" opacity=".7" />
                <ellipse cx="44" cy="78" rx="8" ry="14" fill="#fffdfb" opacity=".8" transform="rotate(-14 44 78)" />
                <circle cx="75" cy="108" r="5" fill="#fffdfb" opacity=".5" />
              </svg>
            </div>
            <div>
              <div className="section-head reveal">
                <span className="eyebrow">Texture &amp; Routine</span>
                <h2 className="heading-lg">물처럼 스미고,<br />보호막처럼 남습니다</h2>
                <p className="lead">
                  진정 세럼의 답답한 마무리감을 지웠습니다. 수분 앰플의 흡수력과 오일의 보호력, 그 사이의
                  텍스처를 찾기 위해 점도만 43번 다시 잡았습니다.
                </p>
              </div>
              <ol className="routine-steps">
                {ROUTINE_STEPS.map((step, i) => (
                  <li className="reveal" style={{ '--delay': `${i * 0.1}s` }} key={step.title}>
                    <span className="step-num" aria-hidden="true">{i + 1}</span>
                    <div>
                      <h4>{step.title}</h4>
                      <p>{step.desc}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        <WaveDivider
          background="#faf6f0"
          fill="#9d5c63"
          d="M0,50 C260,105 540,5 820,55 C1100,105 1300,60 1440,45 L1440,110 L0,110 Z"
        />

        {/* ==================== 임상 수치 ==================== */}
        <section className="section clinical" id="t07-clinical">
          <div className="container">
            <div className="section-head reveal">
              <span className="eyebrow">Clinical Results</span>
              <h2 className="heading-lg">느낌이 아니라, 수치로 증명합니다</h2>
              <p className="lead">
                피부임상시험 전문기관에서 성인 여성 42명을 대상으로 8주간 진행한 인체적용시험 결과입니다.
              </p>
            </div>
            <div className="stat-grid">
              {STATS.map((stat, i) => (
                <div className="stat-card reveal" style={{ '--delay': `${i * 0.1}s` }} key={stat.label}>
                  <div className="num">{stat.num}<small>{stat.unit}</small></div>
                  <div className="label">{stat.label}</div>
                  <p className="desc">{stat.desc}</p>
                </div>
              ))}
            </div>
            <p className="clinical-footnote reveal">
              * 한국피부과학연구원 인체적용시험 (2026.02–2026.04, 만 25–49세 여성 42명) 결과이며, 개인에 따라
              차이가 있을 수 있습니다.
            </p>
          </div>
        </section>

        <WaveDivider
          background="#7d444c"
          fill="#faf6f0"
          d="M0,60 C220,10 500,100 760,50 C1020,0 1260,90 1440,60 L1440,110 L0,110 Z"
        />

        {/* ==================== 고객 후기 ==================== */}
        <section className="section reviews center" id="t07-reviews">
          <div className="container">
            <div className="section-head reveal">
              <span className="eyebrow">Real Reviews</span>
              <h2 className="heading-lg">예민한 피부들이 남긴<br />가장 솔직한 기록</h2>
              <p className="lead">사전 체험단 1,200명이 8주간 기록한 리뷰 중, 동의를 받아 옮겼습니다.</p>
            </div>

            <div className="review-grid">
              {REVIEWS.map((review, i) => (
                <article className="review-card reveal" style={{ '--delay': `${i * 0.12}s` }} key={review.name}>
                  <Stars value={review.stars} />
                  <blockquote>{review.quote}</blockquote>
                  <div className="reviewer">
                    <span className={`avatar ${review.avatarClass}`} aria-hidden="true">{review.initial}</span>
                    <div>
                      <div className="name">{review.name}</div>
                      <div className="meta">{review.metaText}</div>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            <div className="review-summary reveal">
              <span>평균 만족도 <b>4.9</b> / 5.0</span>
              <span>체험단 재구매 의사 <b>94%</b></span>
              <span>누적 리뷰 <b>1,208</b>건</span>
            </div>
          </div>
        </section>

        <WaveDivider
          background="#faf6f0"
          fill="#f9ece6"
          d="M0,66 C240,16 520,100 800,50 C1080,0 1280,88 1440,58 L1440,110 L0,110 Z"
        />

        {/* ==================== 구매 CTA ==================== */}
        <section className="section cta" id="t07-buy">
          <div className="container">
            <div className="cta-card reveal">
              <div className="cta-visual" aria-hidden="true">
                <SerumBottle idPrefix="t07-cta-bottle" />
              </div>
              <div className="cta-copy">
                <span className="launch-tag">LAUNCHING OFFER · 이번 주까지</span>
                <h2 className="heading-lg">리페어 블룸 세럼 30ml</h2>
                <p className="sub">런칭을 기념해, 첫 구매 고객에게만 드리는 가격입니다.</p>
                <div className="price-row">
                  <span className="price-was">정가 52,000원</span>
                  <span className="price-now">37,900원</span>
                  <span className="price-off">27% OFF</span>
                </div>
                <p className="price-note">1인 2개 한정 · 종료 후 정가로 전환됩니다</p>
                <ul className="cta-benefits">
                  <li><CheckIcon />병풀 진정 미스트 30ml 본품 증정 (23,000원 상당)</li>
                  <li><CheckIcon />전 상품 무료배송 · 오후 2시 이전 주문 시 당일 출고</li>
                  <li><CheckIcon />30일 내 피부에 맞지 않으면, 사용 중이어도 전액 환불</li>
                </ul>
                <div className="cta-actions">
                  <a href="#t07-buy" className="btn-primary" onClick={(e) => handleAnchor(e, '#t07-buy')}>
                    런칭 특가로 시작하기
                    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                      <path d="M5 12h14m-6-6 6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </a>
                  <a href="#t07-faq" className="btn-ghost" onClick={(e) => handleAnchor(e, '#t07-faq')}>
                    배송·환불 정책 보기
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ==================== FAQ ==================== */}
        <section className="section faq" id="t07-faq">
          <div className="container">
            <div className="section-head center reveal" style={{ marginInline: 'auto' }}>
              <span className="eyebrow">FAQ · Shipping</span>
              <h2 className="heading-lg">자주 묻는 질문</h2>
              <p className="lead">배송, 교환·환불, 사용법까지. 궁금한 점을 미리 정리했습니다.</p>
            </div>

            <div className="faq-list">
              {FAQS.map((faq, i) => (
                <div className={`faq-item reveal${openFaq === i ? ' is-open' : ''}`} style={{ '--delay': `${i * 0.06}s` }} key={faq.q}>
                  <button
                    type="button"
                    className="faq-q"
                    aria-expanded={openFaq === i}
                    onClick={() => setOpenFaq((prev) => (prev === i ? -1 : i))}
                  >
                    <span>{faq.q}</span>
                    <span className="faq-icon" aria-hidden="true">
                      <svg viewBox="0 0 14 14" fill="none">
                        <path d="M7 1v12M1 7h12" stroke="#9d5c63" strokeWidth="2" strokeLinecap="round" />
                      </svg>
                    </span>
                  </button>
                  <div className="faq-a">
                    <div className="faq-a-inner">{faq.a}</div>
                  </div>
                </div>
              ))}
            </div>

            <p className="faq-contact reveal">
              더 궁금한 점이 있다면 <a href="mailto:care@ongyeol.kr">care@ongyeol.kr</a> 또는 카카오톡 채널{' '}
              <b>@온결</b>로 문의해 주세요. (평일 10:00–18:00)
            </p>
          </div>
        </section>
      </main>

      {/* ==================== 푸터 ==================== */}
      <footer className="footer">
        <div className="container">
          <div className="footer-grid">
            <div>
              <a href="#t07-hero" className="brand" onClick={(e) => handleAnchor(e, '#t07-hero')}>
                온결<em>ONGYEOL</em>
              </a>
              <p className="footer-desc">
                피부 본연의 결을 지키는 비건 스킨케어. 덜어내는 용기로 만든 정직한 처방을 약속합니다.
              </p>
            </div>
            <div className="footer-col">
              <h4>Shop</h4>
              <ul>
                <li><a href="#t07-buy" onClick={(e) => handleAnchor(e, '#t07-buy')}>리페어 블룸 세럼</a></li>
                <li><a href="#t07-ingredients" onClick={(e) => handleAnchor(e, '#t07-ingredients')}>성분 사전</a></li>
                <li><a href="#t07-clinical" onClick={(e) => handleAnchor(e, '#t07-clinical')}>임상 리포트</a></li>
                <li><a href="#t07-reviews" onClick={(e) => handleAnchor(e, '#t07-reviews')}>고객 후기</a></li>
              </ul>
            </div>
            <div className="footer-col">
              <h4>Support</h4>
              <ul>
                <li><a href="#t07-faq" onClick={(e) => handleAnchor(e, '#t07-faq')}>자주 묻는 질문</a></li>
                <li><a href="#t07-faq" onClick={(e) => handleAnchor(e, '#t07-faq')}>배송 안내</a></li>
                <li><a href="#t07-faq" onClick={(e) => handleAnchor(e, '#t07-faq')}>교환 · 환불</a></li>
                <li><a href="mailto:care@ongyeol.kr">1:1 문의</a></li>
              </ul>
            </div>
            <div className="footer-col">
              <h4>Brand</h4>
              <ul>
                <li><a href="#t07-philosophy" onClick={(e) => handleAnchor(e, '#t07-philosophy')}>브랜드 철학</a></li>
                <li><a href="#t07-philosophy" onClick={(e) => handleAnchor(e, '#t07-philosophy')}>공병 수거 프로그램</a></li>
                <li><a href="#t07-hero" onClick={(e) => handleAnchor(e, '#t07-hero')}>인스타그램</a></li>
                <li><a href="#t07-hero" onClick={(e) => handleAnchor(e, '#t07-hero')}>유튜브</a></li>
              </ul>
            </div>
          </div>
          <div className="footer-bottom">
            <p>© 2026 ONGYEOL Co., Ltd. 본 페이지는 포트폴리오용 템플릿이며 모든 브랜드·수치는 가상입니다.</p>
            <div className="legal">
              <a href="#t07-faq" onClick={(e) => handleAnchor(e, '#t07-faq')}>이용약관</a>
              <a href="#t07-faq" onClick={(e) => handleAnchor(e, '#t07-faq')}>개인정보처리방침</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
