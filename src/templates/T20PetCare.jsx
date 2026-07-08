// 템플릿: T20PetCare | 용도: 동물병원 + 펫호텔 복합시설 랜딩페이지 | 메인 컬러: 웜 옐로 #FBBF24 · 코랄 #FB7185 · 오렌지 #F97316
import { useEffect, useRef, useState } from 'react'

export const meta = {
  id: '20',
  name: '포포즈 펫케어',
  brand: '포포즈 동물메디컬센터 · 펫호텔',
  category: '펫케어',
  color: 'linear-gradient(135deg, #FBBF24 0%, #F97316 55%, #FB7185 100%)',
  concept: '따뜻한 옐로·코랄의 플레이풀 무드로 24시 동물병원과 프리미엄 펫호텔을 한 페이지에 담은 랜딩',
}

/* ============================================================
   공용 아이콘 컴포넌트
   ============================================================ */
const PhoneIcon = ({ size = 15 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.4.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.6 21 3 13.4 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1l-2.3 2.2z" />
  </svg>
)

const InfoIcon = ({ size = 19, fill = '#B45309' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={fill} aria-hidden="true">
    <path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm-1 5h2v7h-2zm0 9h2v2h-2z" />
  </svg>
)

const CheckTick = ({ size = 11, stroke = 'currentColor' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" stroke={stroke} aria-hidden="true">
    <use href="#t20-check" />
  </svg>
)

const Star = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <use href="#t20-star" />
  </svg>
)

const Arrow = () => (
  <svg className="q-arrow" width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M5 9l7 7 7-7" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

/* ============================================================
   콘텐츠 데이터
   ============================================================ */
const STATS = [
  { target: 38000, format: 'comma', unit: '건+', label: '누적 진료 건수' },
  { target: 94, unit: '%', label: '보호자 재방문율' },
  { target: 12, unit: '년', label: '지역과 함께한 시간' },
  { target: 4.9, decimal: 1, unit: '점', label: '펫호텔 이용 평점 (5점 만점)' },
]

const SERVICES = [
  {
    name: '일반 · 응급 진료',
    copy: '내과·외과·치과·피부과 협진과 24시 응급의료센터를 함께 운영합니다.',
    feats: ['수의사 6인 과목별 협진', '야간·공휴일 응급 수술 가능', '입원실 산소·모니터링 완비'],
    priceLabel: '초진 기준',
    price: '3만 원대~',
    icon: (
      <svg width="34" height="34" viewBox="0 0 48 48" fill="none" aria-hidden="true">
        <path d="M14 8 v10 a10 10 0 0 0 20 0 V8" stroke="#F43F5E" strokeWidth="4" strokeLinecap="round" />
        <path d="M24 28 v6 a8 8 0 0 0 16 0 v-5" stroke="#F43F5E" strokeWidth="4" strokeLinecap="round" />
        <circle cx="40" cy="24" r="5" fill="#FB7185" />
        <circle cx="14" cy="6.5" r="2.8" fill="#F43F5E" />
        <circle cx="34" cy="6.5" r="2.8" fill="#F43F5E" />
      </svg>
    ),
  },
  {
    name: '건강검진 프로그램',
    copy: '혈액·영상·심장까지, 연령과 품종에 맞춘 3단계 맞춤 검진입니다.',
    feats: ['당일 결과 상담 리포트 제공', '노령견·묘 심화 검진 별도', '검진 후 1:1 케어 플랜 설계'],
    priceLabel: '베이직 기준',
    price: '12만 원대~',
    icon: (
      <svg width="34" height="34" viewBox="0 0 48 48" fill="none" aria-hidden="true">
        <rect x="8" y="6" width="32" height="36" rx="6" stroke="#F97316" strokeWidth="4" />
        <path d="M16 16 h16 M16 24 h16 M16 32 h9" stroke="#F97316" strokeWidth="4" strokeLinecap="round" />
        <circle cx="36" cy="36" r="9" fill="#FDE68A" stroke="#F59E0B" strokeWidth="3.5" />
        <path d="M32.5 36 l2.5 2.5 4.5 -5" stroke="#B45309" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </svg>
    ),
  },
  {
    name: '펫호텔 · 데이케어',
    copy: '수의사가 지키는 호텔. 전 객실 CCTV를 보호자 앱으로 실시간 공유합니다.',
    feats: ['1일 3회 산책 + 상태 리포트', '강아지·고양이 층 완전 분리', '지병 아이 투약 케어 가능'],
    priceLabel: '스탠다드 1박',
    price: '4만 원대~',
    icon: (
      <svg width="34" height="34" viewBox="0 0 48 48" fill="none" aria-hidden="true">
        <path d="M6 40 V22 L24 8 L42 22 V40" stroke="#F59E0B" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M6 40 h36" stroke="#F59E0B" strokeWidth="4" strokeLinecap="round" />
        <use href="#t20-paw" fill="#FBBF24" transform="translate(14 20) scale(.5)" />
        <path d="M30 34 q2 -5 6 0" stroke="#F59E0B" strokeWidth="3" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    name: '위생미용 · 스파',
    copy: '피부 상태를 확인한 뒤 진행하는 메디컬 그루밍. 노령견도 안심하세요.',
    feats: ['미용 전 수의사 피부 체크', '저자극 약용 스파 프로그램', '무마취 스케일링 상담 가능'],
    priceLabel: '소형견 기준',
    price: '5만 원대~',
    icon: (
      <svg width="34" height="34" viewBox="0 0 48 48" fill="none" aria-hidden="true">
        <path d="M10 6 L26 30 M38 6 L22 30" stroke="#0D9488" strokeWidth="4" strokeLinecap="round" />
        <circle cx="16" cy="37" r="6" stroke="#0D9488" strokeWidth="4" />
        <circle cx="32" cy="37" r="6" stroke="#0D9488" strokeWidth="4" />
        <path d="M40 34 q4 4 0 8" stroke="#14B8A6" strokeWidth="3" strokeLinecap="round" />
      </svg>
    ),
  },
]

const PLANS = [
  {
    name: '베이직 검진',
    forWho: '3세 이하 · 첫 검진을 시작하는 아이',
    price: '12만 원',
    featured: false,
    items: [
      { text: '기초 신체검사 · 문진', ok: true },
      { text: '혈액검사 12종 (CBC 포함)', ok: true },
      { text: '흉부 방사선 2매', ok: true },
      { text: '당일 결과 상담', ok: true },
      { text: '복부 초음파', ok: false },
      { text: '심장 정밀 검사', ok: false },
    ],
  },
  {
    name: '스탠다드 검진',
    forWho: '4~7세 · 중장년기 정기 검진',
    price: '24만 원',
    featured: true,
    flag: '보호자 선택 1위',
    items: [
      { text: '베이직 검진 전체 포함', ok: true },
      { text: '혈액검사 19종 + 전해질', ok: true },
      { text: '복부 초음파 정밀 스캔', ok: true },
      { text: '소변 · 분변 검사', ok: true },
      { text: '맞춤 영양 · 체중 관리 플랜', ok: true },
      { text: '심장 초음파 · 혈압', ok: false },
    ],
  },
  {
    name: '시니어 정밀 검진',
    forWho: '8세 이상 · 노령기 집중 관리',
    price: '39만 원',
    featured: false,
    items: [
      { text: '스탠다드 검진 전체 포함', ok: true },
      { text: '심장 초음파 + 혈압 측정', ok: true },
      { text: '호르몬 · 갑상선 검사', ok: true },
      { text: '관절 방사선 평가', ok: true },
      { text: '6개월 추적 관찰 1회 포함', ok: true },
      { text: '노령 케어 상담 리포트', ok: true },
    ],
  },
]

const ROOMS = [
  {
    tier: 'STANDARD',
    visualClass: 'standard',
    name: '스탠다드 룸',
    size: '1.2평형 · 단독 룸 · 소형견/고양이',
    check: '#F59E0B',
    feats: ['개별 온도 · 환기 관리 룸', '1일 3회 산책 & 배변 케어', '실시간 CCTV 앱 열람', '하루 1회 사진 리포트'],
    price: '45,000',
    visual: (
      <svg width="120" height="110" viewBox="0 0 120 110" aria-hidden="true">
        <rect x="18" y="38" width="84" height="52" rx="14" fill="#fff" stroke="#B45309" strokeWidth="4" />
        <path d="M34 90 v8 M86 90 v8" stroke="#B45309" strokeWidth="5" strokeLinecap="round" />
        <ellipse cx="60" cy="66" rx="26" ry="14" fill="#FDE68A" stroke="#B45309" strokeWidth="3" />
        <use href="#t20-paw" fill="#B45309" transform="translate(48 54) scale(.55)" />
        <use href="#t20-bone" fill="#F59E0B" transform="translate(78 12) scale(.42) rotate(-16 24 24)" />
      </svg>
    ),
  },
  {
    tier: 'DELUXE',
    visualClass: 'deluxe',
    name: '디럭스 룸',
    size: '2평형 · 창가 채광 · 전 견종/묘종',
    check: '#F97316',
    feats: [
      '스탠다드 전 항목 포함',
      '자연 채광 창가 배치 + 개인 놀이 시간 30분',
      '수제 간식 1일 1회 제공',
      '영상 리포트 1일 2회',
    ],
    price: '68,000',
    visual: (
      <svg width="130" height="110" viewBox="0 0 130 110" aria-hidden="true">
        <rect x="12" y="30" width="106" height="60" rx="16" fill="#fff" stroke="#C2410C" strokeWidth="4" />
        <path d="M28 90 v8 M102 90 v8" stroke="#C2410C" strokeWidth="5" strokeLinecap="round" />
        <ellipse cx="52" cy="64" rx="26" ry="14" fill="#FFEDD5" stroke="#C2410C" strokeWidth="3" />
        <use href="#t20-paw" fill="#C2410C" transform="translate(40 52) scale(.55)" />
        <circle cx="96" cy="58" r="13" fill="#FDBA74" stroke="#C2410C" strokeWidth="3" />
        <path d="M90 58 q6 -8 12 0" stroke="#7C2D12" strokeWidth="2.6" fill="none" strokeLinecap="round" />
        <use href="#t20-heart" fill="#FB7185" transform="translate(52 6) scale(.36)" />
      </svg>
    ),
  },
  {
    tier: 'VIP SUITE',
    visualClass: 'suite',
    name: 'VIP 스위트',
    size: '3.5평형 · 프라이빗 룸 · 형제견 동반 가능',
    check: '#F43F5E',
    feats: ['디럭스 전 항목 포함', '전담 매니저 1:1 케어', '퇴실 전 스파 · 위생미용 서비스', '수의사 데일리 건강 브리핑'],
    price: '110,000',
    visual: (
      <svg width="130" height="110" viewBox="0 0 130 110" aria-hidden="true">
        <path d="M50 22 l8 -12 8 12 M58 10 v12" stroke="#BE123C" strokeWidth="4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M42 22 h44 l6 14 h-56z" fill="#fff" stroke="#BE123C" strokeWidth="4" strokeLinejoin="round" />
        <rect x="14" y="36" width="102" height="54" rx="16" fill="#fff" stroke="#BE123C" strokeWidth="4" />
        <path d="M30 90 v8 M100 90 v8" stroke="#BE123C" strokeWidth="5" strokeLinecap="round" />
        <ellipse cx="65" cy="66" rx="30" ry="15" fill="#FFE4E6" stroke="#BE123C" strokeWidth="3" />
        <use href="#t20-paw" fill="#BE123C" transform="translate(52 54) scale(.6)" />
        <use href="#t20-star" fill="#FBBF24" transform="translate(18 14) scale(.8)" />
        <use href="#t20-star" fill="#FBBF24" transform="translate(96 12) scale(.6)" />
      </svg>
    ),
  },
]

const VETS = [
  {
    avatarClass: 'a1',
    role: '대표원장 · 외과',
    name: '김보듬',
    title: '수의사 · 수의외과학 석사',
    bio: ['서울대학교 수의과대학 졸업', '前 대학동물병원 외과 임상교수', '정형·연부조직 수술 4,800례 집도'],
    face: (
      <svg width="72" height="72" viewBox="0 0 80 80" aria-hidden="true">
        <circle cx="40" cy="40" r="30" fill="#FFF7ED" stroke="#78350F" strokeWidth="3.5" />
        <path d="M18 34 q-10 2 -8 16 q1 9 8 10 q6 1 7 -6 q1 -13 -7 -20z" fill="#F59E0B" stroke="#78350F" strokeWidth="3.5" strokeLinejoin="round" />
        <path d="M62 34 q10 2 8 16 q-1 9 -8 10 q-6 1 -7 -6 q-1 -13 7 -20z" fill="#F59E0B" stroke="#78350F" strokeWidth="3.5" strokeLinejoin="round" />
        <circle cx="31" cy="39" r="3.4" fill="#292524" />
        <circle cx="49" cy="39" r="3.4" fill="#292524" />
        <ellipse cx="40" cy="50" rx="11" ry="8.5" fill="#fff" stroke="#78350F" strokeWidth="2.6" />
        <ellipse cx="40" cy="46.5" rx="4" ry="3" fill="#78350F" />
        <path d="M40 50 v4 M40 54 q-4 4 -8 1 M40 54 q4 4 8 1" stroke="#78350F" strokeWidth="2.4" fill="none" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    avatarClass: 'a2',
    role: '진료원장 · 고양이의학',
    name: '이온기',
    title: '수의사 · ISFM 정회원',
    bio: ['건국대학교 수의과대학 졸업', '고양이 친화 진료(Cat Friendly) 인증의', '묘내과 · 만성신장병 집중 관리'],
    face: (
      <svg width="72" height="72" viewBox="0 0 80 80" aria-hidden="true">
        <circle cx="40" cy="42" r="27" fill="#FDE68A" stroke="#78350F" strokeWidth="3.5" />
        <path d="M20 26 l-4 -16 16 8z" fill="#FDE68A" stroke="#78350F" strokeWidth="3.5" strokeLinejoin="round" />
        <path d="M60 26 l4 -16 -16 8z" fill="#FDE68A" stroke="#78350F" strokeWidth="3.5" strokeLinejoin="round" />
        <path d="M28 40 q4 -5 8 0 M44 40 q4 -5 8 0" stroke="#292524" strokeWidth="3" fill="none" strokeLinecap="round" />
        <path d="M38 49 l2 2 2 -2z" fill="#F43F5E" stroke="#F43F5E" strokeWidth="2" strokeLinejoin="round" />
        <path d="M40 52 v3 M40 55 q-4 4 -7 0 M40 55 q4 4 7 0" stroke="#78350F" strokeWidth="2.2" fill="none" strokeLinecap="round" />
        <path d="M22 46 h-12 M23 52 l-11 4 M58 46 h12 M57 52 l11 4" stroke="#78350F" strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    avatarClass: 'a3',
    role: '영상의학 · 검진센터장',
    name: '박다감',
    title: '수의사 · 영상의학 전공',
    bio: ['충북대학교 수의과대학 졸업', '한국수의영상의학연구회 정회원', 'CT · 초음파 판독 연 3,000건 이상'],
    face: (
      <svg width="72" height="72" viewBox="0 0 80 80" aria-hidden="true">
        <circle cx="40" cy="40" r="30" fill="#FFF7ED" stroke="#78350F" strokeWidth="3.5" />
        <path d="M22 18 q-8 8 -4 20 q6 -2 10 -10 q3 -7 -6 -10z" fill="#78350F" />
        <path d="M58 18 q8 8 4 20 q-6 -2 -10 -10 q-3 -7 6 -10z" fill="#78350F" />
        <circle cx="31" cy="40" r="3.4" fill="#292524" />
        <circle cx="49" cy="40" r="3.4" fill="#292524" />
        <ellipse cx="40" cy="51" rx="10" ry="8" fill="#fff" stroke="#78350F" strokeWidth="2.6" />
        <ellipse cx="40" cy="48" rx="3.6" ry="2.8" fill="#78350F" />
        <path d="M40 51 v3.6 M40 54.6 q-4 4 -7.5 .6 M40 54.6 q4 4 7.5 .6" stroke="#78350F" strokeWidth="2.2" fill="none" strokeLinecap="round" />
        <ellipse cx="25" cy="48" rx="4.5" ry="3" fill="#FB7185" opacity=".5" />
        <ellipse cx="55" cy="48" rx="4.5" ry="3" fill="#FB7185" opacity=".5" />
      </svg>
    ),
  },
]

const REVIEWS = [
  {
    avatarClass: 'r1',
    pawFill: '#B45309',
    text: (
      <>
        "새벽 2시에 초코가 갑자기 구토를 반복해서 정말 무서웠는데, 전화하자마자{' '}
        <b>바로 오라고 해주시고 도착 10분 만에 처치</b>가 시작됐어요. 다음 날 낮병원 경과까지 챙겨주셔서 지금은 언제
        아팠냐는 듯 뛰어다닙니다."
      </>
    ),
    who: '정○원 보호자',
    pet: '초코 · 푸들 6세 · 응급진료',
  },
  {
    avatarClass: 'r2',
    pawFill: '#BE123C',
    text: (
      <>
        "겁 많은 고양이라 호텔은 꿈도 못 꿨는데, <b>고양이 전용 층이 따로 있고 조명·소음까지 관리</b>된다는 말에 5박을
        맡겼어요. 앱으로 CCTV 보는데 첫날 저녁부터 밥을 다 먹더라고요. 휴가 내내 마음이 편했습니다."
      </>
    ),
    who: '한○아 보호자',
    pet: '모리 · 코숏 3세 · 펫호텔 5박',
  },
  {
    avatarClass: 'r3',
    pawFill: '#C2410C',
    text: (
      <>
        "시니어 검진에서 <b>초기 심장병을 발견</b>했어요. 약만 처방하고 끝이 아니라, 산책 강도와 식단까지 표로 정리해
        주시고 두 달마다 수치를 비교해서 보여주세요. 13살 몽이가 요즘 더 활발해진 게 느껴집니다."
      </>
    ),
    who: '윤○석 보호자',
    pet: '몽이 · 말티즈 13세 · 시니어 검진',
  },
]

const FAQS = [
  {
    q: '야간 응급 진료는 추가 비용이 있나요?',
    a: (
      <>
        네, 야간(오후 9시~오전 9시)·공휴일 응급 내원 시 <b>응급 진료비 3만 원</b>이 기본 진료비에 더해집니다. 처치·검사
        비용은 진행 전에 예상 범위를 먼저 안내드리고 보호자 동의 후 진행하니 안심하세요.
      </>
    ),
  },
  {
    q: '건강검진 전에 준비할 것이 있나요?',
    a: (
      <>
        정확한 혈액·초음파 검사를 위해 <b>검사 전 8시간 금식</b>(물은 가능)이 필요합니다. 복용 중인 약이나 영양제가
        있다면 접수 시 알려주시고, 이전 병원 기록이 있으면 지참해 주시면 판독에 큰 도움이 됩니다.
      </>
    ),
  },
  {
    q: '펫호텔은 어떤 아이든 맡길 수 있나요?',
    a: (
      <>
        종합백신·켄넬코프·광견병 <b>예방접종 완료가 확인된 아이</b>만 입실할 수 있어요. 심장병·당뇨 등 지병이 있어도
        수의사 상담 후 투약 케어와 함께 입실 가능합니다. 다만 전염성 질환이 의심되는 경우 다른 아이들의 안전을 위해
        격리 입원실로 안내됩니다.
      </>
    ),
  },
  {
    q: '호텔에 맡긴 아이가 아프면 어떻게 되나요?',
    a: (
      <>
        같은 건물 24시 의료센터의 수의사가 <b>즉시 진찰</b>합니다. 이상 징후 발견 시 보호자께 바로 연락드려 상태를
        공유하고, 동의를 받은 뒤 필요한 처치를 진행합니다. 체크인 시 응급 상황 대응 동의서를 함께 작성하는 이유입니다.
      </>
    ),
  },
  {
    q: '고양이도 스트레스 없이 진료받을 수 있을까요?',
    a: (
      <>
        포포즈는 <b>고양이 전용 대기실과 진료실을 분리 운영</b>합니다. 개 소리와 냄새가 차단된 공간에서 페로몬 디퓨저를
        사용하고, 고양이의학 전공 수의사가 낮은 조도에서 천천히 진료합니다. 예약 시 '고양이 진료'라고 말씀해 주시면
        대기 동선을 미리 조정해 드려요.
      </>
    ),
  },
  {
    q: '미용만 단독으로 예약할 수 있나요?',
    a: (
      <>
        가능합니다. 다만 모든 미용은 시작 전 <b>수의사의 무료 피부·건강 체크</b>를 거칩니다. 미용 중 피부 이상이
        발견되면 즉시 보호자께 사진과 함께 안내드리고, 원하시면 당일 진료로 바로 연결됩니다. 첫 방문 미용은 아이 성향
        파악을 위해 30분 정도 여유를 두고 와주세요.
      </>
    ),
  },
]

const NAV_LINKS = [
  { href: 't20-services', label: '진료 안내' },
  { href: 't20-checkup', label: '건강검진' },
  { href: 't20-hotel', label: '펫호텔' },
  { href: 't20-team', label: '의료진' },
  { href: 't20-visit', label: '오시는 길' },
  { href: 't20-faq', label: '자주 묻는 질문' },
]

/* ============================================================
   스타일 (전부 .t20 하위로 스코프)
   ============================================================ */
const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Jua&display=swap');

.t20{
  --yellow:#FBBF24;
  --yellow-deep:#F59E0B;
  --yellow-soft:#FDE68A;
  --yellow-pale:#FEF3C7;
  --cream:#FFFBEB;
  --coral:#FB7185;
  --coral-deep:#F43F5E;
  --coral-pale:#FFE4E6;
  --orange:#F97316;
  --orange-pale:#FFEDD5;
  --brown:#451A03;
  --brown-soft:#78350F;
  --charcoal:#292524;
  --gray:#78716C;
  --line:#F5E9D0;
  --teal:#0D9488;
  --font-body:"Pretendard Variable",Pretendard,-apple-system,BlinkMacSystemFont,system-ui,"Segoe UI","Apple SD Gothic Neo","Noto Sans KR","Malgun Gothic",sans-serif;
  --font-display:"Jua",var(--font-body);
  --radius-lg:28px;
  --radius-md:20px;
  --radius-sm:14px;
  --shadow-sm:0 2px 8px rgba(69,26,3,.06);
  --shadow-md:0 10px 30px rgba(69,26,3,.10);
  --shadow-lg:0 24px 60px rgba(69,26,3,.14);
  --ease-bounce:cubic-bezier(.34,1.56,.64,1);
  font-family:var(--font-body);
  color:var(--charcoal);
  background:var(--cream);
  line-height:1.65;
  overflow-x:hidden;
  word-break:keep-all;
  -webkit-text-size-adjust:100%;
}
.t20,.t20 *,.t20 *::before,.t20 *::after{box-sizing:border-box}
.t20 h1,.t20 h2,.t20 h3,.t20 h4,.t20 p,.t20 ul,.t20 ol,.t20 table,.t20 figure{margin:0;padding:0}
.t20 img,.t20 svg{max-width:100%;display:block}
.t20 a{color:inherit;text-decoration:none}
.t20 ul,.t20 ol{list-style:none}
.t20 button{font:inherit;cursor:pointer;border:none;background:none;color:inherit;margin:0;padding:0}
.t20 strong,.t20 b{font-weight:800}
.t20 .container{width:min(1160px,calc(100% - 48px));margin-inline:auto}
@media (max-width:520px){.t20 .container{width:calc(100% - 40px)}}

/* 스킵 링크 (접근성) */
.t20 .skip-link{position:absolute;left:-999px;top:0;background:var(--brown);color:#fff;padding:10px 18px;border-radius:0 0 12px 0;z-index:9999;font-weight:700}
.t20 .skip-link:focus{left:0}

/* ── 24시 응급 스트립 ─────────────────────────────── */
.t20 .emergency-strip{
  position:sticky;top:0;z-index:120;
  background:linear-gradient(90deg,var(--coral-deep) 0%,var(--coral) 55%,var(--orange) 100%);
  color:#fff;font-size:.9rem;overflow:hidden;
}
.t20 .emergency-strip .container{
  display:flex;align-items:center;justify-content:center;gap:14px;
  padding:9px 0;flex-wrap:wrap;text-align:center;
}
.t20 .pulse-dot{
  width:9px;height:9px;border-radius:50%;background:#fff;flex:none;
  box-shadow:0 0 0 0 rgba(255,255,255,.7);
  animation:t20-pulse 1.8s infinite;
}
@keyframes t20-pulse{
  0%{box-shadow:0 0 0 0 rgba(255,255,255,.65)}
  70%{box-shadow:0 0 0 9px rgba(255,255,255,0)}
  100%{box-shadow:0 0 0 0 rgba(255,255,255,0)}
}
.t20 .em-call{
  display:inline-flex;align-items:center;gap:6px;
  background:rgba(255,255,255,.18);
  border:1px solid rgba(255,255,255,.45);
  padding:3px 14px;border-radius:999px;font-weight:800;letter-spacing:.3px;
  transition:background .25s,transform .25s;white-space:nowrap;
}
.t20 .em-call:hover{background:rgba(255,255,255,.3);transform:scale(1.04)}
@media (max-width:640px){
  .t20 .emergency-strip{font-size:.8rem}
  .t20 .em-text-sub{display:none}
}

/* ── 내비게이션 ──────────────────────────────────── */
.t20 .site-header{
  position:sticky;top:38px;z-index:110;
  background:rgba(255,251,235,.86);
  backdrop-filter:blur(14px);
  -webkit-backdrop-filter:blur(14px);
  border-bottom:1px solid transparent;
  transition:border-color .3s,box-shadow .3s;
}
.t20 .site-header.scrolled{border-bottom-color:var(--line);box-shadow:var(--shadow-sm)}
.t20 .nav-inner{display:flex;align-items:center;justify-content:space-between;height:74px;gap:20px}
.t20 .brand{display:flex;align-items:center;gap:10px;flex:none}
.t20 .brand-logo{
  width:46px;height:46px;border-radius:16px;
  background:linear-gradient(135deg,var(--yellow) 0%,var(--yellow-deep) 100%);
  display:grid;place-items:center;flex:none;
  box-shadow:inset 0 -3px 0 rgba(69,26,3,.14);
  transition:transform .35s var(--ease-bounce);
}
.t20 .brand:hover .brand-logo{transform:rotate(-8deg) scale(1.06)}
.t20 .brand-name{font-family:var(--font-display);font-size:1.3rem;color:var(--brown);line-height:1.15}
.t20 .brand-name small{display:block;font-family:var(--font-body);font-size:.66rem;font-weight:700;color:var(--brown-soft);letter-spacing:.16em}
.t20 .nav-menu{display:flex;align-items:center;gap:4px}
.t20 .nav-menu a{
  padding:9px 15px;border-radius:999px;font-weight:700;font-size:.95rem;color:var(--brown-soft);
  transition:background .25s,color .25s;
}
.t20 .nav-menu a:hover{background:var(--yellow-pale);color:var(--brown)}
.t20 .nav-cta{
  display:inline-flex;align-items:center;gap:8px;
  background:var(--brown);color:#fff!important;
  padding:11px 22px!important;border-radius:999px;font-weight:800;
  box-shadow:var(--shadow-sm);
  transition:transform .3s var(--ease-bounce),box-shadow .3s,background .25s;
}
.t20 .nav-cta:hover{background:#5A2606!important;transform:translateY(-2px);box-shadow:var(--shadow-md)}
.t20 .hamburger{
  display:none;width:46px;height:46px;border-radius:14px;
  background:var(--yellow-pale);
  place-items:center;position:relative;z-index:130;
}
.t20 .hamburger span{
  display:block;width:20px;height:2.5px;background:var(--brown);border-radius:2px;
  transition:transform .3s var(--ease-bounce),opacity .2s;
}
.t20 .hamburger span:nth-child(2){margin:5px 0}
.t20 .hamburger[aria-expanded="true"] span:nth-child(1){transform:translateY(7.5px) rotate(45deg)}
.t20 .hamburger[aria-expanded="true"] span:nth-child(2){opacity:0}
.t20 .hamburger[aria-expanded="true"] span:nth-child(3){transform:translateY(-7.5px) rotate(-45deg)}
@media (max-width:920px){
  .t20 .hamburger{display:grid}
  .t20 .nav-menu{
    position:fixed;inset:0;z-index:120;
    background:var(--cream);
    flex-direction:column;justify-content:center;gap:8px;
    opacity:0;visibility:hidden;transform:translateY(-12px);
    transition:opacity .3s,transform .3s,visibility .3s;
  }
  .t20 .nav-menu.open{opacity:1;visibility:visible;transform:translateY(0)}
  .t20 .nav-menu a{font-size:1.25rem;padding:13px 30px}
  .t20 .nav-cta{margin-top:14px}
}

/* ── 히어로 ─────────────────────────────────────── */
.t20 .hero{position:relative;padding:64px 0 100px;overflow:hidden}
.t20 .hero-paws{position:absolute;inset:0;pointer-events:none;opacity:.5}
.t20 .hero-grid{display:grid;grid-template-columns:1.05fr .95fr;gap:48px;align-items:center;position:relative}
.t20 .hero-badge{
  display:inline-flex;align-items:center;gap:8px;
  background:#fff;border:1.5px solid var(--yellow-soft);
  padding:8px 18px;border-radius:999px;font-weight:800;font-size:.86rem;color:var(--brown-soft);
  box-shadow:var(--shadow-sm);margin-bottom:22px;
}
.t20 .hero-badge .dot{width:8px;height:8px;border-radius:50%;background:var(--teal)}
.t20 .hero h1{
  font-family:var(--font-display);font-weight:400;
  font-size:clamp(2.3rem,5.2vw,3.7rem);
  line-height:1.22;color:var(--brown);margin-bottom:20px;
}
.t20 .hero h1 .hl{position:relative;display:inline-block;color:var(--brown)}
.t20 .hero h1 .hl::after{
  content:"";position:absolute;left:-4px;right:-4px;bottom:6px;height:.45em;
  background:linear-gradient(90deg,var(--yellow) 0%,var(--yellow-soft) 100%);
  z-index:-1;border-radius:6px;
}
.t20 .hero h1 .hl-coral::after{background:linear-gradient(90deg,var(--coral-pale),var(--coral) 140%)}
.t20 .hero-lead{font-size:clamp(1rem,1.6vw,1.15rem);color:var(--gray);max-width:34em;margin-bottom:32px}
.t20 .hero-lead strong{color:var(--brown-soft)}
.t20 .hero-actions{display:flex;gap:14px;flex-wrap:wrap;margin-bottom:36px}
.t20 .btn{
  display:inline-flex;align-items:center;justify-content:center;gap:9px;
  padding:16px 30px;border-radius:999px;font-weight:800;font-size:1.02rem;
  transition:transform .3s var(--ease-bounce),box-shadow .3s,background .25s;
}
.t20 .btn-primary{background:var(--brown);color:#fff;box-shadow:var(--shadow-md)}
.t20 .btn-primary:hover{background:#5A2606;transform:translateY(-3px);box-shadow:var(--shadow-lg)}
.t20 .btn-secondary{background:#fff;color:var(--brown);border:2px solid var(--yellow);box-shadow:var(--shadow-sm)}
.t20 .btn-secondary:hover{background:var(--yellow-pale);transform:translateY(-3px)}
.t20 .btn-coral{background:linear-gradient(120deg,var(--coral) 0%,var(--orange) 100%);color:#fff;box-shadow:0 12px 28px rgba(244,63,94,.32)}
.t20 .btn-coral:hover{transform:translateY(-3px);box-shadow:0 18px 38px rgba(244,63,94,.4)}
.t20 .hero-trust{display:flex;gap:26px;flex-wrap:wrap}
.t20 .hero-trust li{display:flex;align-items:center;gap:9px;font-size:.9rem;font-weight:700;color:var(--brown-soft)}
.t20 .hero-trust .check{
  width:22px;height:22px;border-radius:50%;flex:none;
  background:var(--yellow-pale);display:grid;place-items:center;color:var(--yellow-deep);
}
.t20 .hero-stage{position:relative;display:grid;place-items:center;min-height:420px}
.t20 .hero-blob{
  position:absolute;width:min(480px,92%);aspect-ratio:1;
  background:linear-gradient(140deg,var(--yellow-soft) 0%,var(--yellow) 60%,var(--yellow-deep) 120%);
  border-radius:58% 42% 55% 45%/48% 55% 45% 52%;
  animation:t20-blob 14s ease-in-out infinite alternate;
}
@keyframes t20-blob{
  0%{border-radius:58% 42% 55% 45%/48% 55% 45% 52%;transform:rotate(0)}
  100%{border-radius:45% 55% 44% 56%/56% 44% 58% 42%;transform:rotate(5deg)}
}
.t20 .hero-illust{position:relative;width:min(420px,86%);filter:drop-shadow(0 24px 40px rgba(69,26,3,.18))}
.t20 .float-chip{
  position:absolute;background:#fff;border-radius:18px;box-shadow:var(--shadow-md);
  padding:12px 18px;display:flex;align-items:center;gap:11px;
  font-size:.85rem;font-weight:800;color:var(--brown);
  animation:t20-floaty 5s ease-in-out infinite;
}
.t20 .float-chip small{display:block;font-weight:600;color:var(--gray);font-size:.74rem}
.t20 .float-chip .chip-ico{width:38px;height:38px;border-radius:12px;display:grid;place-items:center;flex:none}
.t20 .chip-1{top:8%;left:-2%;animation-delay:0s}
.t20 .chip-1 .chip-ico{background:var(--coral-pale)}
.t20 .chip-2{bottom:14%;right:-3%;animation-delay:1.4s}
.t20 .chip-2 .chip-ico{background:var(--yellow-pale)}
.t20 .chip-3{bottom:-2%;left:6%;animation-delay:2.6s}
.t20 .chip-3 .chip-ico{background:var(--orange-pale)}
@keyframes t20-floaty{0%,100%{transform:translateY(0)}50%{transform:translateY(-12px)}}
@media (max-width:920px){
  .t20 .hero{padding:44px 0 72px}
  .t20 .hero-grid{grid-template-columns:1fr;gap:40px}
  .t20 .hero-stage{min-height:360px}
  .t20 .chip-1{left:0}
  .t20 .chip-2{right:0}
}

/* ── 공통 섹션 & 리빌 ─────────────────────────────── */
.t20 section{position:relative}
.t20 .section{padding:96px 0}
.t20 .section-tight{padding:72px 0}
.t20 .sec-head{max-width:640px;margin-bottom:52px}
.t20 .sec-head.center{margin-inline:auto;text-align:center}
.t20 .sec-eyebrow{
  display:inline-flex;align-items:center;gap:7px;
  font-weight:800;font-size:.82rem;letter-spacing:.14em;color:var(--orange);
  margin-bottom:14px;text-transform:uppercase;
}
.t20 .sec-eyebrow::before{content:"";width:22px;height:2.5px;border-radius:2px;background:var(--orange)}
.t20 .sec-head.center .sec-eyebrow::after{content:"";width:22px;height:2.5px;border-radius:2px;background:var(--orange)}
.t20 .sec-title{
  font-family:var(--font-display);font-weight:400;
  font-size:clamp(1.7rem,3.4vw,2.5rem);line-height:1.3;color:var(--brown);margin-bottom:14px;
}
.t20 .sec-desc{color:var(--gray);font-size:1.02rem}
.t20 .reveal{opacity:0;transform:translateY(28px);transition:opacity .7s ease,transform .7s ease}
.t20 .reveal.in{opacity:1;transform:translateY(0)}
.t20 .reveal-d1{transition-delay:.08s}
.t20 .reveal-d2{transition-delay:.16s}
.t20 .reveal-d3{transition-delay:.24s}
.t20 .reveal-d4{transition-delay:.32s}

/* ── 수치 카운터 바 ───────────────────────────────── */
.t20 .stats-band{background:var(--brown);color:#fff;position:relative;overflow:hidden}
.t20 .band-paws{position:absolute;inset:0;opacity:.08;pointer-events:none}
.t20 .stats-grid{position:relative;display:grid;grid-template-columns:repeat(4,1fr);gap:24px;padding:58px 0}
.t20 .stat-item{text-align:center}
.t20 .stat-num{font-family:var(--font-display);font-size:clamp(2rem,3.6vw,2.9rem);line-height:1.1;color:var(--yellow)}
.t20 .stat-num .unit{font-size:.55em;margin-left:2px;color:var(--yellow-soft)}
.t20 .stat-label{margin-top:6px;font-size:.92rem;color:#EAD9C4;font-weight:600}
@media (max-width:760px){
  .t20 .stats-grid{grid-template-columns:repeat(2,1fr);gap:34px 16px;padding:48px 0}
}

/* ── 서비스 카드 ─────────────────────────────────── */
.t20 .services{background:#fff}
.t20 .svc-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:22px}
.t20 .svc-card{
  background:var(--cream);border:1.5px solid var(--line);border-radius:var(--radius-lg);
  padding:30px 26px 28px;position:relative;overflow:hidden;
  transition:transform .35s var(--ease-bounce),box-shadow .35s,border-color .3s;
  transform-style:preserve-3d;will-change:transform;
}
.t20 .svc-card::before{
  content:"";position:absolute;top:-42px;right:-42px;width:120px;height:120px;border-radius:50%;
  background:var(--yellow-pale);transition:transform .45s var(--ease-bounce);
}
.t20 .svc-card:nth-child(2)::before{background:var(--coral-pale)}
.t20 .svc-card:nth-child(3)::before{background:var(--orange-pale)}
.t20 .svc-card:nth-child(4)::before{background:#E7F6F4}
.t20 .svc-card:hover{box-shadow:var(--shadow-lg);border-color:var(--yellow)}
.t20 .svc-card:hover::before{transform:scale(1.45)}
.t20 .svc-ico{
  position:relative;width:64px;height:64px;border-radius:20px;background:#fff;
  display:grid;place-items:center;margin-bottom:20px;box-shadow:var(--shadow-sm);
  transition:transform .4s var(--ease-bounce);
}
.t20 .svc-card:hover .svc-ico{transform:rotate(-8deg) scale(1.08)}
.t20 .svc-name{font-family:var(--font-display);font-weight:400;font-size:1.32rem;color:var(--brown);margin-bottom:8px;position:relative}
.t20 .svc-copy{font-size:.92rem;color:var(--gray);margin-bottom:16px;position:relative}
.t20 .svc-feats{position:relative;margin-bottom:18px;display:grid;gap:7px}
.t20 .svc-feats li{display:flex;gap:8px;font-size:.86rem;color:var(--brown-soft);font-weight:600}
.t20 .svc-feats li::before{content:"•";color:var(--orange);font-weight:900}
.t20 .svc-price{
  position:relative;display:flex;align-items:baseline;gap:6px;
  border-top:1.5px dashed var(--yellow-soft);padding-top:15px;
}
.t20 .svc-price small{font-size:.76rem;color:var(--gray);font-weight:600}
.t20 .svc-price b{font-size:1.08rem;color:var(--coral-deep);font-weight:800}
@media (max-width:1024px){.t20 .svc-grid{grid-template-columns:repeat(2,1fr)}}
@media (max-width:560px){.t20 .svc-grid{grid-template-columns:1fr}}

/* ── 건강검진 프로그램 ────────────────────────────── */
.t20 .checkup{background:linear-gradient(180deg,var(--cream) 0%,var(--yellow-pale) 100%)}
.t20 .checkup-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:22px}
.t20 .plan-card{
  background:#fff;border-radius:var(--radius-lg);padding:34px 30px;position:relative;
  border:1.5px solid var(--line);box-shadow:var(--shadow-sm);
  transition:transform .35s var(--ease-bounce),box-shadow .35s;
  display:flex;flex-direction:column;
}
.t20 .plan-card:hover{transform:translateY(-8px);box-shadow:var(--shadow-lg)}
.t20 .plan-card.featured{border:2.5px solid var(--yellow);box-shadow:var(--shadow-md)}
.t20 .plan-flag{
  position:absolute;top:-15px;left:50%;transform:translateX(-50%);
  background:linear-gradient(90deg,var(--coral),var(--orange));color:#fff;
  font-size:.76rem;font-weight:800;padding:6px 18px;border-radius:999px;white-space:nowrap;
  box-shadow:0 6px 16px rgba(244,63,94,.35);
}
.t20 .plan-name{font-family:var(--font-display);font-weight:400;font-size:1.3rem;color:var(--brown)}
.t20 .plan-for{font-size:.85rem;color:var(--gray);font-weight:600;margin:4px 0 18px}
.t20 .plan-price{display:flex;align-items:baseline;gap:6px;margin-bottom:20px}
.t20 .plan-price b{font-size:2rem;font-weight:900;color:var(--brown);letter-spacing:-.02em}
.t20 .plan-price span{color:var(--gray);font-size:.86rem;font-weight:600}
.t20 .plan-list{display:grid;gap:10px;margin-bottom:26px;flex:1}
.t20 .plan-list li{display:flex;gap:9px;font-size:.9rem;color:var(--charcoal)}
.t20 .plan-list .pk{width:20px;height:20px;border-radius:50%;background:var(--yellow-pale);color:var(--yellow-deep);display:grid;place-items:center;flex:none;margin-top:2px}
.t20 .plan-list li.dim{color:#B8AFA6}
.t20 .plan-list li.dim .pk{background:#F3EFE7;color:#CFC6BA}
.t20 .plan-btn{
  display:block;width:100%;padding:14px;border-radius:999px;font-weight:800;text-align:center;
  transition:transform .3s var(--ease-bounce),background .25s,box-shadow .3s;
}
.t20 .plan-btn.solid{background:var(--brown);color:#fff}
.t20 .plan-btn.solid:hover{background:#5A2606;transform:translateY(-2px)}
.t20 .plan-btn.ghost{border:2px solid var(--yellow);color:var(--brown)}
.t20 .plan-btn.ghost:hover{background:var(--yellow-pale);transform:translateY(-2px)}
@media (max-width:920px){.t20 .checkup-grid{grid-template-columns:1fr;max-width:460px;margin-inline:auto}}

/* ── 펫호텔 객실 등급 ─────────────────────────────── */
.t20 .hotel{background:#fff;overflow:hidden}
.t20 .hotel-note{
  display:flex;gap:12px;align-items:flex-start;background:var(--orange-pale);
  border:1.5px solid #FDD8B4;border-radius:var(--radius-sm);padding:16px 20px;margin-top:34px;
  font-size:.9rem;color:var(--brown-soft);
}
.t20 .hotel-note svg{flex:none;margin-top:2px}
.t20 .room-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:24px}
.t20 .room-card{
  border-radius:var(--radius-lg);overflow:hidden;background:var(--cream);
  border:1.5px solid var(--line);box-shadow:var(--shadow-sm);
  transition:transform .35s var(--ease-bounce),box-shadow .35s;
  display:flex;flex-direction:column;
}
.t20 .room-card:hover{transform:translateY(-8px);box-shadow:var(--shadow-lg)}
.t20 .room-visual{position:relative;height:170px;display:grid;place-items:center;overflow:hidden}
.t20 .room-visual.standard{background:linear-gradient(135deg,var(--yellow-pale),var(--yellow-soft))}
.t20 .room-visual.deluxe{background:linear-gradient(135deg,var(--orange-pale),#FDBA74)}
.t20 .room-visual.suite{background:linear-gradient(135deg,var(--coral-pale),var(--coral))}
.t20 .room-visual svg{transition:transform .45s var(--ease-bounce)}
.t20 .room-card:hover .room-visual svg{transform:scale(1.1) rotate(-3deg)}
.t20 .room-tier{
  position:absolute;top:14px;left:14px;background:rgba(255,255,255,.9);
  padding:5px 14px;border-radius:999px;font-size:.74rem;font-weight:800;letter-spacing:.1em;color:var(--brown);
}
.t20 .room-body{padding:26px 26px 28px;display:flex;flex-direction:column;flex:1}
.t20 .room-name{font-family:var(--font-display);font-weight:400;font-size:1.28rem;color:var(--brown)}
.t20 .room-size{font-size:.82rem;color:var(--gray);font-weight:600;margin:2px 0 14px}
.t20 .room-feats{display:grid;gap:8px;margin-bottom:20px;flex:1}
.t20 .room-feats li{display:flex;gap:9px;font-size:.88rem;color:var(--charcoal)}
.t20 .room-feats svg{flex:none;margin-top:3px}
.t20 .room-price{display:flex;align-items:baseline;justify-content:space-between;border-top:1.5px dashed var(--yellow-soft);padding-top:16px}
.t20 .room-price small{color:var(--gray);font-size:.8rem;font-weight:600}
.t20 .room-price b{font-size:1.35rem;font-weight:900;color:var(--brown)}
.t20 .room-price b em{font-style:normal;font-size:.6em;color:var(--gray);font-weight:600}
@media (max-width:920px){.t20 .room-grid{grid-template-columns:1fr;max-width:460px;margin-inline:auto}}
.t20 .hotel-cta{
  margin-top:64px;border-radius:var(--radius-lg);position:relative;overflow:hidden;
  background:linear-gradient(120deg,var(--coral) 0%,var(--orange) 100%);
  color:#fff;padding:52px 48px;
  display:flex;align-items:center;justify-content:space-between;gap:32px;flex-wrap:wrap;
  box-shadow:0 24px 56px rgba(244,63,94,.28);
}
.t20 .hotel-cta .cta-paws{position:absolute;inset:0;opacity:.14;pointer-events:none}
.t20 .hotel-cta h3{font-family:var(--font-display);font-weight:400;font-size:clamp(1.5rem,3vw,2.1rem);margin-bottom:8px;position:relative}
.t20 .hotel-cta p{position:relative;opacity:.94;max-width:32em}
.t20 .hotel-cta .btn{background:#fff;color:var(--coral-deep);position:relative;flex:none}
.t20 .hotel-cta .btn:hover{transform:translateY(-3px) scale(1.03);box-shadow:0 16px 32px rgba(69,26,3,.22)}
@media (max-width:640px){.t20 .hotel-cta{padding:38px 28px}}

/* ── 의료진 ─────────────────────────────────────── */
.t20 .team{background:var(--cream)}
.t20 .team-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:24px}
.t20 .vet-card{
  background:#fff;border-radius:var(--radius-lg);border:1.5px solid var(--line);
  padding:34px 28px 30px;text-align:center;box-shadow:var(--shadow-sm);
  transition:transform .35s var(--ease-bounce),box-shadow .35s;
}
.t20 .vet-card:hover{transform:translateY(-8px);box-shadow:var(--shadow-lg)}
.t20 .vet-avatar{
  width:116px;height:116px;border-radius:50%;margin:0 auto 18px;
  display:grid;place-items:center;position:relative;
  transition:transform .4s var(--ease-bounce);
}
.t20 .vet-card:hover .vet-avatar{transform:scale(1.07) rotate(-4deg)}
.t20 .vet-avatar.a1{background:linear-gradient(140deg,var(--yellow-soft),var(--yellow))}
.t20 .vet-avatar.a2{background:linear-gradient(140deg,var(--coral-pale),var(--coral))}
.t20 .vet-avatar.a3{background:linear-gradient(140deg,var(--orange-pale),#FDBA74)}
.t20 .vet-role{
  display:inline-block;font-size:.74rem;font-weight:800;letter-spacing:.08em;
  color:var(--coral-deep);background:var(--coral-pale);padding:4px 13px;border-radius:999px;margin-bottom:10px;
}
.t20 .vet-name{font-family:var(--font-display);font-weight:400;font-size:1.25rem;color:var(--brown);margin-bottom:10px}
.t20 .vet-name small{font-family:var(--font-body);font-weight:700;font-size:.72em;color:var(--gray);margin-left:6px}
.t20 .vet-bio{font-size:.87rem;color:var(--gray);display:grid;gap:4px}
@media (max-width:920px){.t20 .team-grid{grid-template-columns:1fr;max-width:440px;margin-inline:auto}}

/* ── 보호자 후기 ─────────────────────────────────── */
.t20 .reviews{background:#fff}
.t20 .review-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:24px}
.t20 .review-card{
  background:var(--cream);border:1.5px solid var(--line);border-radius:var(--radius-lg);
  padding:30px 28px;display:flex;flex-direction:column;gap:16px;
  transition:transform .35s var(--ease-bounce),box-shadow .35s;
}
.t20 .review-card:hover{transform:translateY(-6px);box-shadow:var(--shadow-md)}
.t20 .review-stars{display:flex;gap:3px;color:var(--yellow-deep)}
.t20 .review-text{font-size:.95rem;color:var(--charcoal);flex:1}
.t20 .review-text b{color:var(--brown)}
.t20 .reviewer{display:flex;align-items:center;gap:12px;border-top:1.5px dashed var(--yellow-soft);padding-top:16px}
.t20 .reviewer-avatar{width:44px;height:44px;border-radius:50%;display:grid;place-items:center;flex:none}
.t20 .reviewer-avatar.r1{background:var(--yellow-soft)}
.t20 .reviewer-avatar.r2{background:var(--coral-pale)}
.t20 .reviewer-avatar.r3{background:var(--orange-pale)}
.t20 .reviewer-name{font-weight:800;font-size:.9rem;color:var(--brown)}
.t20 .reviewer-pet{font-size:.78rem;color:var(--gray);font-weight:600}
@media (max-width:920px){.t20 .review-grid{grid-template-columns:1fr;max-width:460px;margin-inline:auto}}

/* ── 위치 · 진료시간 ──────────────────────────────── */
.t20 .visit{background:linear-gradient(180deg,#fff 0%,var(--cream) 100%)}
.t20 .visit-grid{display:grid;grid-template-columns:1.05fr .95fr;gap:28px;align-items:stretch}
.t20 .hours-card,.t20 .map-card{
  background:#fff;border:1.5px solid var(--line);border-radius:var(--radius-lg);
  box-shadow:var(--shadow-sm);overflow:hidden;
}
.t20 .hours-card{padding:34px 32px}
.t20 .hours-title{display:flex;align-items:center;gap:10px;font-family:var(--font-display);font-weight:400;font-size:1.3rem;color:var(--brown);margin-bottom:22px}
.t20 .hours-table{width:100%;border-collapse:collapse;font-size:.93rem}
.t20 .hours-table th,.t20 .hours-table td{padding:12px 4px;border-bottom:1px solid var(--line);text-align:left;vertical-align:top}
.t20 .hours-table th{font-weight:800;color:var(--brown-soft);width:38%}
.t20 .hours-table td{color:var(--charcoal);font-weight:600}
.t20 .hours-table .em-row th,.t20 .hours-table .em-row td{color:var(--coral-deep);font-weight:800}
.t20 .hours-tag{display:inline-block;font-size:.7rem;font-weight:800;padding:2px 9px;border-radius:999px;margin-left:8px;vertical-align:1px}
.t20 .tag-open{background:#DCFCE7;color:#15803D}
.t20 .tag-247{background:var(--coral-pale);color:var(--coral-deep)}
.t20 .hours-notice{
  margin-top:20px;background:var(--yellow-pale);border-radius:var(--radius-sm);
  padding:15px 18px;font-size:.85rem;color:var(--brown-soft);display:flex;gap:10px;
}
.t20 .hours-notice svg{flex:none;margin-top:2px}
.t20 .map-card{display:flex;flex-direction:column}
.t20 .map-visual{position:relative;flex:1;min-height:250px;background:linear-gradient(135deg,#FEF6DE 0%,var(--yellow-pale) 100%);overflow:hidden}
.t20 .map-pin{
  position:absolute;left:50%;top:44%;transform:translate(-50%,-100%);
  animation:t20-pin-bounce 2.2s ease-in-out infinite;filter:drop-shadow(0 8px 12px rgba(69,26,3,.25));
}
@keyframes t20-pin-bounce{
  0%,100%{transform:translate(-50%,-100%)}
  50%{transform:translate(-50%,calc(-100% - 12px))}
}
.t20 .map-roads{position:absolute;inset:0;opacity:.55}
.t20 .map-info{padding:26px 30px;display:grid;gap:13px}
.t20 .map-info li{display:flex;gap:12px;font-size:.92rem;color:var(--charcoal)}
.t20 .map-info li svg{flex:none;margin-top:3px}
.t20 .map-info b{color:var(--brown)}
@media (max-width:920px){.t20 .visit-grid{grid-template-columns:1fr}}

/* ── FAQ 아코디언 ─────────────────────────────────── */
.t20 .faq{background:var(--cream)}
.t20 .faq-list{max-width:800px;margin-inline:auto;display:grid;gap:14px}
.t20 .faq-item{
  background:#fff;border:1.5px solid var(--line);border-radius:var(--radius-md);
  overflow:hidden;transition:border-color .3s,box-shadow .3s;
}
.t20 .faq-item.open{border-color:var(--yellow);box-shadow:var(--shadow-sm)}
.t20 .faq-q{
  width:100%;display:flex;align-items:center;gap:14px;text-align:left;
  padding:20px 24px;font-weight:800;font-size:1rem;color:var(--brown);
}
.t20 .faq-q .q-mark{
  width:32px;height:32px;border-radius:11px;background:var(--yellow-pale);color:var(--yellow-deep);
  display:grid;place-items:center;font-family:var(--font-display);font-size:1rem;flex:none;
}
.t20 .faq-q .q-text{flex:1}
.t20 .faq-q .q-arrow{flex:none;transition:transform .35s var(--ease-bounce);color:var(--brown-soft)}
.t20 .faq-item.open .q-arrow{transform:rotate(180deg)}
.t20 .faq-a{display:grid;grid-template-rows:0fr;transition:grid-template-rows .4s ease}
.t20 .faq-item.open .faq-a{grid-template-rows:1fr}
.t20 .faq-a-wrap{overflow:hidden;min-height:0}
.t20 .faq-a-inner{padding:0 24px 22px 70px;font-size:.93rem;color:var(--gray)}
.t20 .faq-a-inner b{color:var(--brown-soft)}
@media (max-width:560px){.t20 .faq-a-inner{padding-left:24px}}

/* ── 최종 CTA & 푸터 ─────────────────────────────── */
.t20 .final-cta{background:var(--cream);padding-bottom:110px}
.t20 .final-box{
  position:relative;overflow:hidden;border-radius:var(--radius-lg);
  background:linear-gradient(135deg,var(--yellow) 0%,var(--yellow-deep) 100%);
  padding:72px 40px;text-align:center;box-shadow:0 28px 64px rgba(245,158,11,.32);
}
.t20 .final-box .cta-paws{position:absolute;inset:0;opacity:.16;pointer-events:none}
.t20 .final-box h2{
  position:relative;font-family:var(--font-display);font-weight:400;
  font-size:clamp(1.8rem,3.8vw,2.7rem);color:var(--brown);margin-bottom:14px;line-height:1.3;
}
.t20 .final-box p{position:relative;color:var(--brown-soft);font-weight:600;max-width:36em;margin:0 auto 32px}
.t20 .final-actions{position:relative;display:flex;gap:14px;justify-content:center;flex-wrap:wrap}
.t20 .site-footer{background:var(--brown);color:#EAD9C4;padding:70px 0 0;position:relative;overflow:hidden}
.t20 .footer-grid{display:grid;grid-template-columns:1.4fr 1fr 1fr 1.2fr;gap:40px;padding-bottom:52px}
.t20 .footer-brand .brand-name{color:var(--yellow)}
.t20 .footer-brand .brand-name small{color:#C9A97E}
.t20 .footer-brand p{margin-top:16px;font-size:.88rem;line-height:1.75;color:#CDB59A}
.t20 .footer-col h4{font-family:var(--font-display);font-weight:400;color:#fff;font-size:1.05rem;margin-bottom:18px}
.t20 .footer-col ul{display:grid;gap:10px;font-size:.9rem}
.t20 .footer-col a{color:#CDB59A;transition:color .25s}
.t20 .footer-col a:hover{color:var(--yellow)}
.t20 .footer-col .f-em{color:var(--coral);font-weight:800}
.t20 .footer-bottom{
  border-top:1px solid rgba(255,255,255,.12);padding:22px 0;
  display:flex;justify-content:space-between;align-items:center;gap:14px;flex-wrap:wrap;
  font-size:.8rem;color:#A98F6F;
}
@media (max-width:920px){.t20 .footer-grid{grid-template-columns:1fr 1fr}}
@media (max-width:560px){.t20 .footer-grid{grid-template-columns:1fr}}

/* ── 플로팅 응급 버튼 & 발자국 흔들림 ─────────────────── */
.t20 .float-emergency{
  position:fixed;right:22px;bottom:22px;z-index:100;
  display:flex;align-items:center;gap:10px;
  background:linear-gradient(120deg,var(--coral-deep),var(--orange));color:#fff;
  padding:15px 24px;border-radius:999px;font-weight:800;font-size:.95rem;
  box-shadow:0 14px 34px rgba(244,63,94,.4);
  transition:transform .3s var(--ease-bounce),box-shadow .3s;
}
.t20 .float-emergency:hover{transform:translateY(-4px) scale(1.04);box-shadow:0 20px 44px rgba(244,63,94,.5)}
.t20 .float-emergency svg{animation:t20-ring 2.4s ease-in-out infinite}
@keyframes t20-ring{
  0%,72%,100%{transform:rotate(0)}
  76%{transform:rotate(-14deg)}
  80%{transform:rotate(12deg)}
  84%{transform:rotate(-10deg)}
  88%{transform:rotate(8deg)}
  92%{transform:rotate(-4deg)}
}
@media (max-width:560px){.t20 .float-emergency{right:14px;bottom:14px;padding:13px 19px;font-size:.86rem}}
.t20 .paw-wiggle{transition:transform .35s var(--ease-bounce)}
.t20 .paw-wiggle:hover{transform:rotate(14deg) scale(1.15)}
@keyframes t20-paw-walk{
  0%,100%{transform:translateY(0) rotate(var(--pr,0deg))}
  50%{transform:translateY(-7px) rotate(var(--pr,0deg))}
}
.t20 .paw-float{animation:t20-paw-walk 4.5s ease-in-out infinite}

/* ── 모션 축소 존중 ───────────────────────────────── */
@media (prefers-reduced-motion:reduce){
  .t20 *,.t20 *::before,.t20 *::after{
    animation-duration:.01ms!important;
    animation-iteration-count:1!important;
    transition-duration:.01ms!important;
  }
  .t20 .reveal{opacity:1;transform:none}
}
`

/* ============================================================
   메인 컴포넌트
   ============================================================ */
export default function T20PetCare() {
  const rootRef = useRef(null)
  const headerRef = useRef(null)
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [openFaq, setOpenFaq] = useState(null)
  const [canTilt, setCanTilt] = useState(false)

  /* 스크롤 시 헤더 그림자 */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  /* 모바일 메뉴: 바디 스크롤 잠금 + ESC 닫기 + 리사이즈 시 닫기 */
  useEffect(() => {
    if (!menuOpen) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e) => {
      if (e.key === 'Escape') setMenuOpen(false)
    }
    const onResize = () => {
      if (window.innerWidth > 920) setMenuOpen(false)
    }
    document.addEventListener('keydown', onKey)
    window.addEventListener('resize', onResize)
    return () => {
      document.body.style.overflow = prevOverflow
      document.removeEventListener('keydown', onKey)
      window.removeEventListener('resize', onResize)
    }
  }, [menuOpen])

  /* IntersectionObserver 스크롤 등장 애니메이션 */
  useEffect(() => {
    const root = rootRef.current
    if (!root) return
    const els = root.querySelectorAll('.reveal')
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced || !('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('in'))
      return
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in')
            io.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.14, rootMargin: '0px 0px -40px 0px' },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  /* 숫자 카운트업 */
  useEffect(() => {
    const root = rootRef.current
    if (!root) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const counters = root.querySelectorAll('.count')
    const rafIds = new Set()

    const fmt = (el, v) => {
      const decimals = parseInt(el.dataset.decimal || '0', 10)
      let s = v.toFixed(decimals)
      if (el.dataset.format === 'comma') s = Number(s).toLocaleString('ko-KR')
      return s
    }
    const animate = (el) => {
      const target = parseFloat(el.dataset.target)
      if (reduced) {
        el.textContent = fmt(el, target)
        return
      }
      const duration = 1800
      let start = null
      const step = (ts) => {
        if (start === null) start = ts
        const p = Math.min((ts - start) / duration, 1)
        const eased = 1 - Math.pow(1 - p, 3) /* easeOutCubic */
        el.textContent = fmt(el, target * eased)
        if (p < 1) rafIds.add(requestAnimationFrame(step))
        else el.textContent = fmt(el, target)
      }
      rafIds.add(requestAnimationFrame(step))
    }

    if (!('IntersectionObserver' in window)) {
      counters.forEach(animate)
      return
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animate(entry.target)
            io.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.5 },
    )
    counters.forEach((el) => io.observe(el))
    return () => {
      io.disconnect()
      rafIds.forEach((id) => cancelAnimationFrame(id))
    }
  }, [])

  /* 3D 틸트 활성 여부 (포인터 있는 기기 + 모션 허용) */
  useEffect(() => {
    const hover = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    setCanTilt(hover && !reduced)
  }, [])

  /* 부드러운 앵커 스크롤 (스티키 헤더 높이 보정) */
  const handleAnchor = (e, id) => {
    e.preventDefault()
    setMenuOpen(false)
    const target = document.getElementById(id)
    if (!target) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const headerH = headerRef.current ? headerRef.current.offsetHeight : 74
    const top = target.getBoundingClientRect().top + window.scrollY - headerH - 44
    window.scrollTo({ top, behavior: reduced ? 'auto' : 'smooth' })
  }

  /* 서비스 카드 3D 틸트 핸들러 */
  const onTiltMove = (e) => {
    if (!canTilt) return
    const card = e.currentTarget
    const rect = card.getBoundingClientRect()
    const px = (e.clientX - rect.left) / rect.width - 0.5
    const py = (e.clientY - rect.top) / rect.height - 0.5
    card.style.transform =
      'perspective(800px) rotateY(' + (px * 7).toFixed(2) + 'deg)' +
      ' rotateX(' + (-py * 7).toFixed(2) + 'deg) translateY(-6px)'
  }
  const onTiltLeave = (e) => {
    e.currentTarget.style.transform = ''
  }

  const toggleFaq = (i) => setOpenFaq((prev) => (prev === i ? null : i))

  return (
    <div className="t20" ref={rootRef} id="t20-top">
      <style>{CSS}</style>
      <a className="skip-link" href="#t20-main" onClick={(e) => handleAnchor(e, 't20-main')}>
        본문 바로가기
      </a>

      {/* ═══ SVG 심볼 정의 ═══ */}
      <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true">
        <defs>
          {/* 발자국 */}
          <g id="t20-paw">
            <ellipse cx="20" cy="26" rx="9.5" ry="8" />
            <ellipse cx="8.5" cy="15" rx="4.2" ry="5.4" transform="rotate(-22 8.5 15)" />
            <ellipse cx="16.5" cy="9.5" rx="4.2" ry="5.6" transform="rotate(-7 16.5 9.5)" />
            <ellipse cx="25" cy="9.8" rx="4.2" ry="5.6" transform="rotate(9 25 9.8)" />
            <ellipse cx="32.4" cy="16" rx="4.1" ry="5.3" transform="rotate(24 32.4 16)" />
          </g>
          {/* 뼈다귀 */}
          <g id="t20-bone">
            <path d="M14 20 L34 20 M14 28 L34 28" strokeWidth="10" strokeLinecap="round" />
            <circle cx="12" cy="18" r="6" />
            <circle cx="12" cy="30" r="6" />
            <circle cx="36" cy="18" r="6" />
            <circle cx="36" cy="30" r="6" />
            <rect x="12" y="18" width="24" height="12" rx="6" />
          </g>
          {/* 하트 */}
          <path
            id="t20-heart"
            d="M24 41C10 31 4 23 4 15.5 4 9.7 8.7 5 14.5 5 18.4 5 21.9 7 24 10.2 26.1 7 29.6 5 33.5 5 39.3 5 44 9.7 44 15.5 44 23 38 31 24 41Z"
          />
          {/* 체크 */}
          <path id="t20-check" d="M4 12.5 L9.5 18 L20 6" fill="none" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" />
          {/* 별 */}
          <path id="t20-star" d="M12 1.8 L14.9 8.1 21.8 8.9 16.7 13.6 18.1 20.4 12 17 5.9 20.4 7.3 13.6 2.2 8.9 9.1 8.1Z" />
          {/* 발자국 배경 패턴 */}
          <pattern id="t20-pat-paws" width="140" height="140" patternUnits="userSpaceOnUse" patternTransform="rotate(-14)">
            <use href="#t20-paw" fill="#F59E0B" opacity=".16" transform="translate(12,14) scale(.78)" />
            <use href="#t20-paw" fill="#FB7185" opacity=".13" transform="translate(84,78) scale(.62) rotate(28 20 20)" />
            <use href="#t20-bone" fill="#F59E0B" opacity=".1" transform="translate(80,10) scale(.5) rotate(-18 24 24)" />
          </pattern>
          <pattern id="t20-pat-paws-light" width="150" height="150" patternUnits="userSpaceOnUse" patternTransform="rotate(10)">
            <use href="#t20-paw" fill="#FFFFFF" transform="translate(16,20) scale(.85)" />
            <use href="#t20-paw" fill="#FFFFFF" transform="translate(92,88) scale(.6) rotate(-24 20 20)" />
          </pattern>
        </defs>
      </svg>

      {/* ═══ 24시 응급 스트립 ═══ */}
      <div className="emergency-strip" role="alert">
        <div className="container">
          <span className="pulse-dot" aria-hidden="true"></span>
          <span>
            <strong>24시 응급의료센터 연중무휴 운영</strong>
            <span className="em-text-sub"> — 야간·공휴일에도 수의사가 상주합니다</span>
          </span>
          <a className="em-call" href="tel:0215442475" aria-label="응급 전화 02-1544-2475로 전화하기">
            <PhoneIcon size={14} />
            02-1544-2475
          </a>
        </div>
      </div>

      {/* ═══ 헤더 ═══ */}
      <header className={'site-header' + (scrolled ? ' scrolled' : '')} ref={headerRef}>
        <div className="container nav-inner">
          <a className="brand" href="#t20-top" onClick={(e) => handleAnchor(e, 't20-top')} aria-label="포포즈 동물메디컬센터 홈으로">
            <span className="brand-logo" aria-hidden="true">
              <svg width="26" height="26" viewBox="0 0 40 40">
                <use href="#t20-paw" fill="#451A03" />
              </svg>
            </span>
            <span className="brand-name">
              포포즈<small>4PAWS MEDICAL &amp; HOTEL</small>
            </span>
          </a>
          <button
            className="hamburger"
            aria-expanded={menuOpen}
            aria-controls="t20-nav-menu"
            aria-label={menuOpen ? '메뉴 닫기' : '메뉴 열기'}
            onClick={() => setMenuOpen((v) => !v)}
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
          <nav id="t20-nav-menu" className={'nav-menu' + (menuOpen ? ' open' : '')} aria-label="주요 메뉴">
            {NAV_LINKS.map((link) => (
              <a key={link.href} href={'#' + link.href} onClick={(e) => handleAnchor(e, link.href)}>
                {link.label}
              </a>
            ))}
            <a className="nav-cta" href="tel:0215442475" onClick={() => setMenuOpen(false)}>
              <PhoneIcon />
              전화 상담
            </a>
          </nav>
        </div>
      </header>

      <main id="t20-main">
        {/* ═══ 히어로 ═══ */}
        <section className="hero">
          <svg className="hero-paws" aria-hidden="true" width="100%" height="100%" preserveAspectRatio="none">
            <rect width="100%" height="100%" fill="url(#t20-pat-paws)" />
          </svg>
          <div className="container hero-grid">
            <div>
              <span className="hero-badge reveal">
                <span className="dot" aria-hidden="true"></span>지금 진료 접수 가능 · 야간 응급 대기 중
              </span>
              <h1 className="reveal reveal-d1">
                아이의 하루를
                <br />
                <span className="hl">건강하게</span>, 그리고
                <br />
                <span className="hl hl-coral">행복하게</span> 지켜드려요
              </h1>
              <p className="hero-lead reveal reveal-d2">
                포포즈는 <strong>수의사 6인 협진 체계의 동물메디컬센터</strong>와{' '}
                <strong>전 객실 CCTV 실시간 공유 펫호텔</strong>을 한 공간에서 운영합니다. 진료부터 입원, 호캉스,
                미용까지 — 우리 아이의 모든 순간을 한 곳에서 책임집니다.
              </p>
              <div className="hero-actions reveal reveal-d3">
                <a className="btn btn-primary" href="#t20-checkup" onClick={(e) => handleAnchor(e, 't20-checkup')}>
                  <svg width="18" height="18" viewBox="0 0 40 40" aria-hidden="true">
                    <use href="#t20-paw" fill="#FBBF24" />
                  </svg>
                  건강검진 예약하기
                </a>
                <a className="btn btn-secondary" href="#t20-hotel" onClick={(e) => handleAnchor(e, 't20-hotel')}>
                  펫호텔 둘러보기
                </a>
              </div>
              <ul className="hero-trust reveal reveal-d4">
                {['서울시 수의사회 인증 병원', 'CT · 초음파 · 자체 검사실 보유', '고양이 친화 진료실 별도 운영'].map(
                  (t) => (
                    <li key={t}>
                      <span className="check" aria-hidden="true">
                        <CheckTick />
                      </span>
                      {t}
                    </li>
                  ),
                )}
              </ul>
            </div>

            {/* 히어로 일러스트: 강아지 & 고양이 */}
            <div className="hero-stage reveal reveal-d2">
              <div className="hero-blob" aria-hidden="true"></div>
              <svg
                className="hero-illust"
                viewBox="0 0 420 360"
                role="img"
                aria-label="청진기를 목에 건 강아지와 그 옆에 앉은 고양이 일러스트"
              >
                {/* 바닥 그림자 */}
                <ellipse cx="210" cy="330" rx="150" ry="18" fill="#78350F" opacity=".14" />
                {/* ── 강아지 ── */}
                <g>
                  <ellipse cx="165" cy="272" rx="86" ry="62" fill="#FFF7ED" />
                  <ellipse cx="165" cy="272" rx="86" ry="62" fill="none" stroke="#78350F" strokeWidth="5" />
                  <rect x="118" y="288" width="26" height="46" rx="13" fill="#FFF7ED" stroke="#78350F" strokeWidth="5" />
                  <rect x="186" y="288" width="26" height="46" rx="13" fill="#FFF7ED" stroke="#78350F" strokeWidth="5" />
                  <path d="M246 258 q40 -8 44 -44" fill="none" stroke="#78350F" strokeWidth="12" strokeLinecap="round" />
                  <circle cx="160" cy="150" r="82" fill="#FFF7ED" stroke="#78350F" strokeWidth="5" />
                  <path d="M96 118 A82 82 0 0 1 160 68 q-4 34 -30 58 q-20 8 -34 -8z" fill="#FBBF24" opacity=".85" />
                  <path
                    d="M92 100 q-34 6 -30 58 q2 34 26 40 q18 4 22 -18 q6 -44 -18 -80z"
                    fill="#F59E0B"
                    stroke="#78350F"
                    strokeWidth="5"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M228 100 q34 6 30 58 q-2 34 -26 40 q-18 4 -22 -18 q-6 -44 18 -80z"
                    fill="#F59E0B"
                    stroke="#78350F"
                    strokeWidth="5"
                    strokeLinejoin="round"
                  />
                  <circle cx="132" cy="146" r="9" fill="#292524" />
                  <circle cx="188" cy="146" r="9" fill="#292524" />
                  <circle cx="135" cy="143" r="3" fill="#fff" />
                  <circle cx="191" cy="143" r="3" fill="#fff" />
                  <ellipse cx="112" cy="172" rx="12" ry="7" fill="#FB7185" opacity=".4" />
                  <ellipse cx="208" cy="172" rx="12" ry="7" fill="#FB7185" opacity=".4" />
                  <ellipse cx="160" cy="184" rx="30" ry="22" fill="#fff" stroke="#78350F" strokeWidth="4" />
                  <ellipse cx="160" cy="173" rx="10" ry="7.5" fill="#78350F" />
                  <path
                    d="M160 181 v9 M160 190 q-9 9 -18 2 M160 190 q9 9 18 2"
                    fill="none"
                    stroke="#78350F"
                    strokeWidth="4"
                    strokeLinecap="round"
                  />
                  <path d="M152 199 q8 14 16 0 q-2 12 -8 12 q-6 0 -8 -12z" fill="#FB7185" stroke="#F43F5E" strokeWidth="2" />
                  {/* 청진기 */}
                  <path d="M118 216 q-6 44 47 46 q53 -2 47 -46" fill="none" stroke="#0D9488" strokeWidth="7" strokeLinecap="round" />
                  <circle cx="165" cy="264" r="14" fill="#0D9488" />
                  <circle cx="165" cy="264" r="7" fill="#CCFBF1" />
                  <circle cx="118" cy="214" r="7" fill="#0D9488" />
                  <circle cx="212" cy="214" r="7" fill="#0D9488" />
                </g>
                {/* ── 고양이 ── */}
                <g>
                  <path d="M392 300 q26 -22 8 -52" fill="none" stroke="#78350F" strokeWidth="11" strokeLinecap="round" />
                  <path
                    d="M300 334 q-14 -74 42 -76 q56 2 42 76z"
                    fill="#FDE68A"
                    stroke="#78350F"
                    strokeWidth="5"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M322 276 q4 12 0 22 M342 270 q3 14 0 26 M362 276 q-4 12 0 22"
                    fill="none"
                    stroke="#F59E0B"
                    strokeWidth="5"
                    strokeLinecap="round"
                  />
                  <circle cx="342" cy="222" r="52" fill="#FDE68A" stroke="#78350F" strokeWidth="5" />
                  <path d="M302 192 l-8 -34 32 16z" fill="#FDE68A" stroke="#78350F" strokeWidth="5" strokeLinejoin="round" />
                  <path d="M382 192 l8 -34 -32 16z" fill="#FDE68A" stroke="#78350F" strokeWidth="5" strokeLinejoin="round" />
                  <path d="M303 184 l-4 -17 16 8z" fill="#FB7185" />
                  <path d="M381 184 l4 -17 -16 8z" fill="#FB7185" />
                  <path d="M316 218 q7 -8 14 0 M354 218 q7 -8 14 0" fill="none" stroke="#292524" strokeWidth="5" strokeLinecap="round" />
                  <path d="M338 234 l4 4 4 -4z" fill="#F43F5E" stroke="#F43F5E" strokeWidth="3" strokeLinejoin="round" />
                  <path
                    d="M342 239 v5 M342 244 q-6 7 -12 1 M342 244 q6 7 12 1"
                    fill="none"
                    stroke="#78350F"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                  />
                  <path
                    d="M300 228 h-24 M302 238 l-22 7 M384 228 h24 M382 238 l22 7"
                    stroke="#78350F"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                  <ellipse cx="310" cy="234" rx="9" ry="5.5" fill="#FB7185" opacity=".45" />
                  <ellipse cx="374" cy="234" rx="9" ry="5.5" fill="#FB7185" opacity=".45" />
                  <use href="#t20-heart" fill="#FB7185" transform="translate(288 268) scale(.5)" />
                </g>
                {/* 떠다니는 발자국 */}
                <use
                  href="#t20-paw"
                  fill="#F97316"
                  opacity=".8"
                  transform="translate(30 40) scale(.8) rotate(-18 20 20)"
                  className="paw-float"
                  style={{ '--pr': '-18deg' }}
                />
                <use
                  href="#t20-paw"
                  fill="#FB7185"
                  opacity=".8"
                  transform="translate(360 60) scale(.65) rotate(20 20 20)"
                  className="paw-float"
                  style={{ '--pr': '20deg', animationDelay: '1.2s' }}
                />
                <use
                  href="#t20-bone"
                  fill="#F59E0B"
                  opacity=".9"
                  transform="translate(48 300) scale(.6) rotate(-24 24 24)"
                  className="paw-float"
                  style={{ animationDelay: '2s' }}
                />
              </svg>
              <div className="float-chip chip-1">
                <span className="chip-ico" aria-hidden="true">
                  <svg width="20" height="20" viewBox="0 0 48 48">
                    <use href="#t20-heart" fill="#F43F5E" />
                  </svg>
                </span>
                <span>
                  24시 응급센터<small>수의사 상시 대기</small>
                </span>
              </div>
              <div className="float-chip chip-2">
                <span className="chip-ico" aria-hidden="true">
                  <svg width="20" height="20" viewBox="0 0 40 40">
                    <use href="#t20-paw" fill="#F59E0B" />
                  </svg>
                </span>
                <span>
                  누적 진료 38,000+<small>보호자가 믿는 병원</small>
                </span>
              </div>
              <div className="float-chip chip-3">
                <span className="chip-ico" aria-hidden="true">
                  <svg width="22" height="22" viewBox="0 0 48 48">
                    <use href="#t20-bone" fill="#F97316" />
                  </svg>
                </span>
                <span>
                  펫호텔 만족도 4.9<small>실시간 CCTV 공유</small>
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* ═══ 수치 밴드 ═══ */}
        <section className="stats-band" aria-label="포포즈 주요 수치">
          <svg className="band-paws" aria-hidden="true" width="100%" height="100%" preserveAspectRatio="none">
            <rect width="100%" height="100%" fill="url(#t20-pat-paws-light)" />
          </svg>
          <div className="container stats-grid">
            {STATS.map((s, i) => (
              <div key={s.label} className={'stat-item reveal' + (i > 0 ? ' reveal-d' + i : '')}>
                <div className="stat-num">
                  <span
                    className="count"
                    data-target={s.target}
                    {...(s.format ? { 'data-format': s.format } : {})}
                    {...(s.decimal ? { 'data-decimal': s.decimal } : {})}
                  >
                    0
                  </span>
                  <span className="unit">{s.unit}</span>
                </div>
                <div className="stat-label">{s.label}</div>
              </div>
            ))}
          </div>
        </section>

        {/* ═══ 서비스 ═══ */}
        <section className="services section" id="t20-services">
          <div className="container">
            <div className="sec-head center reveal">
              <span className="sec-eyebrow">Our Services</span>
              <h2 className="sec-title">
                진료부터 호캉스까지,
                <br />한 곳에서 해결하세요
              </h2>
              <p className="sec-desc">
                병원 따로, 호텔 따로 다니며 아이가 받는 스트레스를 줄였습니다. 모든 서비스에 진료 기록이 연동되어 더
                안전합니다.
              </p>
            </div>
            <div className="svc-grid">
              {SERVICES.map((svc, i) => (
                <article
                  key={svc.name}
                  className={'svc-card reveal' + (i > 0 ? ' reveal-d' + i : '')}
                  onMouseMove={onTiltMove}
                  onMouseLeave={onTiltLeave}
                >
                  <span className="svc-ico paw-wiggle" aria-hidden="true">
                    {svc.icon}
                  </span>
                  <h3 className="svc-name">{svc.name}</h3>
                  <p className="svc-copy">{svc.copy}</p>
                  <ul className="svc-feats">
                    {svc.feats.map((f) => (
                      <li key={f}>{f}</li>
                    ))}
                  </ul>
                  <p className="svc-price">
                    <small>{svc.priceLabel}</small>
                    <b>{svc.price}</b>
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ═══ 건강검진 ═══ */}
        <section className="checkup section" id="t20-checkup">
          <div className="container">
            <div className="sec-head center reveal">
              <span className="sec-eyebrow">Health Check</span>
              <h2 className="sec-title">
                말하지 못하는 아이의 몸,
                <br />
                1년에 한 번은 꼭 확인해 주세요
              </h2>
              <p className="sec-desc">
                반려동물의 1년은 사람의 4~7년과 같습니다. 나이와 생활 환경에 맞는 검진 플랜을 수의사가 직접 설계해
                드립니다.
              </p>
            </div>
            <div className="checkup-grid">
              {PLANS.map((plan, i) => (
                <article
                  key={plan.name}
                  className={'plan-card' + (plan.featured ? ' featured' : '') + ' reveal' + (i > 0 ? ' reveal-d' + i : '')}
                >
                  {plan.flag && <span className="plan-flag">{plan.flag}</span>}
                  <h3 className="plan-name">{plan.name}</h3>
                  <p className="plan-for">{plan.forWho}</p>
                  <p className="plan-price">
                    <b>{plan.price}</b>
                    <span>/ 1회</span>
                  </p>
                  <ul className="plan-list">
                    {plan.items.map((item) => (
                      <li key={item.text} className={item.ok ? undefined : 'dim'}>
                        <span className="pk" aria-hidden="true">
                          {item.ok ? <CheckTick size={10} /> : '−'}
                        </span>
                        {item.text}
                      </li>
                    ))}
                  </ul>
                  <a className={'plan-btn ' + (plan.featured ? 'solid' : 'ghost')} href="tel:0215442475">
                    전화로 예약하기
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ═══ 펫호텔 ═══ */}
        <section className="hotel section" id="t20-hotel">
          <div className="container">
            <div className="sec-head center reveal">
              <span className="sec-eyebrow">Pet Hotel</span>
              <h2 className="sec-title">
                병원이 지키는 호텔이라
                <br />
                맡기는 마음이 다릅니다
              </h2>
              <p className="sec-desc">
                체크인 시 수의사 건강 체크는 기본. 응급 상황이 생겨도 같은 건물 24시 의료센터가 즉시 대응합니다. 전
                객실 CCTV는 보호자 앱에서 언제든 확인하세요.
              </p>
            </div>
            <div className="room-grid">
              {ROOMS.map((room, i) => (
                <article key={room.tier} className={'room-card reveal' + (i > 0 ? ' reveal-d' + i : '')}>
                  <div className={'room-visual ' + room.visualClass}>
                    <span className="room-tier">{room.tier}</span>
                    {room.visual}
                  </div>
                  <div className="room-body">
                    <h3 className="room-name">{room.name}</h3>
                    <p className="room-size">{room.size}</p>
                    <ul className="room-feats">
                      {room.feats.map((f) => (
                        <li key={f}>
                          <CheckTick size={13} stroke={room.check} />
                          {f}
                        </li>
                      ))}
                    </ul>
                    <p className="room-price">
                      <small>1박 기준</small>
                      <b>
                        {room.price}
                        <em>원</em>
                      </b>
                    </p>
                  </div>
                </article>
              ))}
            </div>
            <p className="hotel-note reveal">
              <InfoIcon size={20} fill="#F97316" />
              <span>
                <b>장기 투숙 할인</b> — 7박 이상 10%, 14박 이상 15% 할인. 예방접종 증명서(종합·켄넬코프·광견병) 지참
                필수이며, 지병이 있는 아이는 체크인 전 수의사 상담 후 투약 케어 계획을 함께 세웁니다.
              </span>
            </p>
            <div className="hotel-cta reveal">
              <svg className="cta-paws" aria-hidden="true" width="100%" height="100%" preserveAspectRatio="none">
                <rect width="100%" height="100%" fill="url(#t20-pat-paws-light)" />
              </svg>
              <div>
                <h3>연휴 · 휴가철 객실은 금방 마감돼요</h3>
                <p>
                  원하는 날짜가 있다면 지금 바로 예약 상담을 남겨주세요. 첫 이용 보호자께는 데이케어 1일권을 선물로
                  드립니다.
                </p>
              </div>
              <a className="btn" href="tel:0215442475">
                <svg width="18" height="18" viewBox="0 0 40 40" aria-hidden="true">
                  <use href="#t20-paw" fill="currentColor" />
                </svg>
                펫호텔 예약 상담
              </a>
            </div>
          </div>
        </section>

        {/* ═══ 의료진 ═══ */}
        <section className="team section" id="t20-team">
          <div className="container">
            <div className="sec-head center reveal">
              <span className="sec-eyebrow">Medical Team</span>
              <h2 className="sec-title">
                아이 이름을 먼저 부르는
                <br />
                수의사 선생님들
              </h2>
              <p className="sec-desc">
                포포즈의 의료진은 과잉 진료 없는 정직한 진료를 원칙으로 합니다. 진단 근거와 치료 선택지를 보호자가
                이해할 때까지 설명해 드립니다.
              </p>
            </div>
            <div className="team-grid">
              {VETS.map((vet, i) => (
                <article key={vet.name} className={'vet-card reveal' + (i > 0 ? ' reveal-d' + i : '')}>
                  <div className={'vet-avatar ' + vet.avatarClass} aria-hidden="true">
                    {vet.face}
                  </div>
                  <span className="vet-role">{vet.role}</span>
                  <h3 className="vet-name">
                    {vet.name} <small>{vet.title}</small>
                  </h3>
                  <p className="vet-bio">
                    {vet.bio.map((line) => (
                      <span key={line}>{line}</span>
                    ))}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ═══ 후기 ═══ */}
        <section className="reviews section" id="t20-reviews">
          <div className="container">
            <div className="sec-head center reveal">
              <span className="sec-eyebrow">Reviews</span>
              <h2 className="sec-title">
                보호자들이 남겨주신
                <br />
                진짜 이야기
              </h2>
              <p className="sec-desc">포털·앱 리뷰 1,200여 건 중 실제 이용 확인 후기를 그대로 옮겼습니다.</p>
            </div>
            <div className="review-grid">
              {REVIEWS.map((rv, i) => (
                <article key={rv.who} className={'review-card reveal' + (i > 0 ? ' reveal-d' + i : '')}>
                  <div className="review-stars" aria-label="별점 5점 만점에 5점">
                    {[0, 1, 2, 3, 4].map((n) => (
                      <Star key={n} />
                    ))}
                  </div>
                  <p className="review-text">{rv.text}</p>
                  <div className="reviewer">
                    <span className={'reviewer-avatar ' + rv.avatarClass} aria-hidden="true">
                      <svg width="22" height="22" viewBox="0 0 40 40">
                        <use href="#t20-paw" fill={rv.pawFill} />
                      </svg>
                    </span>
                    <span>
                      <span className="reviewer-name">{rv.who}</span>
                      <br />
                      <span className="reviewer-pet">{rv.pet}</span>
                    </span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ═══ 위치 · 진료시간 ═══ */}
        <section className="visit section" id="t20-visit">
          <div className="container">
            <div className="sec-head center reveal">
              <span className="sec-eyebrow">Visit Us</span>
              <h2 className="sec-title">오시는 길 · 진료 시간</h2>
              <p className="sec-desc">건물 지하 전용 주차장을 이용하시면 진료 시 2시간 무료입니다.</p>
            </div>
            <div className="visit-grid">
              <div className="hours-card reveal">
                <h3 className="hours-title">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <circle cx="12" cy="12" r="9" stroke="#F59E0B" strokeWidth="2.5" />
                    <path d="M12 7v5l3.5 2.5" stroke="#F59E0B" strokeWidth="2.5" strokeLinecap="round" />
                  </svg>
                  진료 시간 안내
                </h3>
                <table className="hours-table">
                  <tbody>
                    <tr className="em-row">
                      <th scope="row">24시 응급의료센터</th>
                      <td>
                        연중무휴 24시간<span className="hours-tag tag-247">365일</span>
                      </td>
                    </tr>
                    <tr>
                      <th scope="row">일반 진료 (평일)</th>
                      <td>
                        오전 9:00 – 오후 9:00<span className="hours-tag tag-open">야간진료</span>
                      </td>
                    </tr>
                    <tr>
                      <th scope="row">일반 진료 (토·일)</th>
                      <td>오전 10:00 – 오후 6:00</td>
                    </tr>
                    <tr>
                      <th scope="row">공휴일</th>
                      <td>오전 10:00 – 오후 5:00</td>
                    </tr>
                    <tr>
                      <th scope="row">건강검진 접수</th>
                      <td>평일 오전 9:00 – 오후 4:00 (8시간 금식 필수)</td>
                    </tr>
                    <tr>
                      <th scope="row">펫호텔 체크인/아웃</th>
                      <td>입실 오후 1시 ~ / 퇴실 ~ 정오 12시</td>
                    </tr>
                  </tbody>
                </table>
                <p className="hours-notice">
                  <InfoIcon />
                  <span>
                    일반 진료 마감 이후에는 응급의료센터로 자동 연결됩니다. 응급 내원 시 <strong>02-1544-2475</strong>로
                    미리 전화 주시면 도착 즉시 처치가 가능하도록 준비해 둡니다.
                  </span>
                </p>
              </div>
              <div className="map-card reveal reveal-d1">
                <div className="map-visual" role="img" aria-label="포포즈 동물메디컬센터 약도. 반려로 사거리 하늘공원 방면">
                  <svg
                    className="map-roads"
                    width="100%"
                    height="100%"
                    viewBox="0 0 520 300"
                    preserveAspectRatio="xMidYMid slice"
                    aria-hidden="true"
                  >
                    <path d="M-20 150 H540" stroke="#fff" strokeWidth="34" />
                    <path d="M260 -20 V320" stroke="#fff" strokeWidth="28" />
                    <path d="M-20 150 H540" stroke="#FBBF24" strokeWidth="3" strokeDasharray="14 12" />
                    <path d="M260 -20 V320" stroke="#FBBF24" strokeWidth="3" strokeDasharray="14 12" />
                    <rect x="60" y="42" width="120" height="66" rx="12" fill="#FDE68A" />
                    <rect x="330" y="40" width="130" height="70" rx="12" fill="#FFEDD5" />
                    <rect x="62" y="196" width="120" height="66" rx="12" fill="#FFE4E6" />
                    <rect x="332" y="196" width="130" height="66" rx="12" fill="#FDE68A" />
                    <text x="120" y="80" textAnchor="middle" fontSize="14" fontWeight="700" fill="#92400E" fontFamily="Pretendard Variable,sans-serif">
                      하늘공원
                    </text>
                    <text x="395" y="80" textAnchor="middle" fontSize="14" fontWeight="700" fill="#9A3412" fontFamily="Pretendard Variable,sans-serif">
                      반려역 3번 출구
                    </text>
                    <text x="122" y="234" textAnchor="middle" fontSize="14" fontWeight="700" fill="#9F1239" fontFamily="Pretendard Variable,sans-serif">
                      멍냥카페거리
                    </text>
                    <text x="397" y="234" textAnchor="middle" fontSize="14" fontWeight="700" fill="#92400E" fontFamily="Pretendard Variable,sans-serif">
                      중앙마트
                    </text>
                    <use href="#t20-paw" fill="#F59E0B" opacity=".7" transform="translate(228 168) scale(.45) rotate(30 20 20)" />
                    <use href="#t20-paw" fill="#F59E0B" opacity=".7" transform="translate(252 196) scale(.45) rotate(38 20 20)" />
                    <use href="#t20-paw" fill="#F59E0B" opacity=".7" transform="translate(280 220) scale(.45) rotate(30 20 20)" />
                  </svg>
                  <div className="map-pin">
                    <svg width="58" height="72" viewBox="0 0 58 72" aria-hidden="true">
                      <path
                        d="M29 2C14 2 3 13 3 27.5 3 45 29 70 29 70S55 45 55 27.5C55 13 44 2 29 2z"
                        fill="#F43F5E"
                        stroke="#fff"
                        strokeWidth="4"
                      />
                      <circle cx="29" cy="27" r="15" fill="#fff" />
                      <use href="#t20-paw" fill="#F43F5E" transform="translate(16 14) scale(.65)" />
                    </svg>
                  </div>
                </div>
                <ul className="map-info">
                  <li>
                    <svg width="17" height="17" viewBox="0 0 24 24" fill="#F97316" aria-hidden="true">
                      <path d="M12 2C7.6 2 4 5.6 4 10c0 5.4 8 12 8 12s8-6.6 8-12c0-4.4-3.6-8-8-8zm0 11a3 3 0 1 1 0-6 3 3 0 0 1 0 6z" />
                    </svg>
                    <span>
                      <b>서울시 하늘구 반려로 247, 포포즈타워 1~3층</b>
                      <br />
                      지하철 4호선 반려역 3번 출구에서 도보 2분
                    </span>
                  </li>
                  <li>
                    <svg width="17" height="17" viewBox="0 0 24 24" fill="#F97316" aria-hidden="true">
                      <path d="M18.9 6c-.2-.6-.8-1-1.4-1H6.5c-.6 0-1.2.4-1.4 1L3 12v8c0 .6.4 1 1 1h1c.6 0 1-.4 1-1v-1h12v1c0 .6.4 1 1 1h1c.6 0 1-.4 1-1v-8l-2.1-6zM6.5 15c-.8 0-1.5-.7-1.5-1.5S5.7 12 6.5 12s1.5.7 1.5 1.5S7.3 15 6.5 15zm11 0c-.8 0-1.5-.7-1.5-1.5s.7-1.5 1.5-1.5 1.5.7 1.5 1.5-.7 1.5-1.5 1.5zM5 10l1.5-4.5h11L19 10H5z" />
                    </svg>
                    <span>
                      <b>지하 1~2층 전용 주차장 60면</b> · 진료 2시간, 호텔 체크인 당일 종일 무료
                    </span>
                  </li>
                  <li>
                    <svg width="17" height="17" viewBox="0 0 24 24" fill="#F97316" aria-hidden="true">
                      <path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.4.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.6 21 3 13.4 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1l-2.3 2.2z" />
                    </svg>
                    <span>
                      <b>대표번호 02-1544-2475</b> · 카카오톡 채널 「포포즈」 상담 가능 (평일 9–18시)
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* ═══ FAQ ═══ */}
        <section className="faq section" id="t20-faq">
          <div className="container">
            <div className="sec-head center reveal">
              <span className="sec-eyebrow">FAQ</span>
              <h2 className="sec-title">자주 묻는 질문</h2>
              <p className="sec-desc">더 궁금한 점은 전화나 카카오톡 채널로 편하게 물어보세요.</p>
            </div>
            <div className="faq-list">
              {FAQS.map((faq, i) => (
                <div key={faq.q} className={'faq-item reveal' + (i > 0 ? ' reveal-d' + Math.min(i, 4) : '') + (openFaq === i ? ' open' : '')}>
                  <button className="faq-q" aria-expanded={openFaq === i} onClick={() => toggleFaq(i)}>
                    <span className="q-mark" aria-hidden="true">
                      Q
                    </span>
                    <span className="q-text">{faq.q}</span>
                    <Arrow />
                  </button>
                  <div className="faq-a">
                    <div className="faq-a-wrap">
                      <p className="faq-a-inner">{faq.a}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ═══ 최종 CTA ═══ */}
        <section className="final-cta section-tight">
          <div className="container">
            <div className="final-box reveal">
              <svg className="cta-paws" aria-hidden="true" width="100%" height="100%" preserveAspectRatio="none">
                <rect width="100%" height="100%" fill="url(#t20-pat-paws-light)" />
              </svg>
              <h2>
                우리 아이의 평생 주치의,
                <br />
                오늘 만나보세요
              </h2>
              <p>
                첫 방문 보호자께는 기초 신체검사와 구강 체크를 무료로 진행해 드립니다. 아이의 건강 수첩을 함께 만들어
                가요.
              </p>
              <div className="final-actions">
                <a className="btn btn-primary" href="tel:0215442475">
                  <PhoneIcon size={17} />
                  02-1544-2475 전화 예약
                </a>
                <a className="btn btn-coral" href="#t20-hotel" onClick={(e) => handleAnchor(e, 't20-hotel')}>
                  펫호텔 요금 다시 보기
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* ═══ 푸터 ═══ */}
      <footer className="site-footer">
        <div className="container">
          <div className="footer-grid">
            <div className="footer-brand">
              <a className="brand" href="#t20-top" onClick={(e) => handleAnchor(e, 't20-top')}>
                <span className="brand-logo" aria-hidden="true">
                  <svg width="26" height="26" viewBox="0 0 40 40">
                    <use href="#t20-paw" fill="#451A03" />
                  </svg>
                </span>
                <span className="brand-name">
                  포포즈<small>4PAWS MEDICAL &amp; HOTEL</small>
                </span>
              </a>
              <p>
                포포즈 동물메디컬센터 · 펫호텔
                <br />
                대표자 김보듬 · 사업자등록번호 123-45-67890
                <br />
                서울시 하늘구 반려로 247, 포포즈타워 1~3층
                <br />
                동물병원 개설 등록 제2014-0247호
              </p>
            </div>
            <nav className="footer-col" aria-label="푸터 서비스 메뉴">
              <h4>서비스</h4>
              <ul>
                <li>
                  <a href="#t20-services" onClick={(e) => handleAnchor(e, 't20-services')}>일반 · 응급 진료</a>
                </li>
                <li>
                  <a href="#t20-checkup" onClick={(e) => handleAnchor(e, 't20-checkup')}>건강검진 프로그램</a>
                </li>
                <li>
                  <a href="#t20-hotel" onClick={(e) => handleAnchor(e, 't20-hotel')}>펫호텔 · 데이케어</a>
                </li>
                <li>
                  <a href="#t20-services" onClick={(e) => handleAnchor(e, 't20-services')}>위생미용 · 스파</a>
                </li>
              </ul>
            </nav>
            <nav className="footer-col" aria-label="푸터 병원 안내 메뉴">
              <h4>병원 안내</h4>
              <ul>
                <li>
                  <a href="#t20-team" onClick={(e) => handleAnchor(e, 't20-team')}>의료진 소개</a>
                </li>
                <li>
                  <a href="#t20-reviews" onClick={(e) => handleAnchor(e, 't20-reviews')}>보호자 후기</a>
                </li>
                <li>
                  <a href="#t20-visit" onClick={(e) => handleAnchor(e, 't20-visit')}>오시는 길 · 주차</a>
                </li>
                <li>
                  <a href="#t20-faq" onClick={(e) => handleAnchor(e, 't20-faq')}>자주 묻는 질문</a>
                </li>
              </ul>
            </nav>
            <div className="footer-col">
              <h4>진료 문의</h4>
              <ul>
                <li>
                  <span className="f-em">24시 응급 02-1544-2475</span>
                </li>
                <li>일반 진료 평일 09:00 – 21:00</li>
                <li>주말 10:00 – 18:00 · 공휴일 10:00 – 17:00</li>
                <li>카카오톡 채널 「포포즈」</li>
              </ul>
            </div>
          </div>
          <div className="footer-bottom">
            <span>© 2026 4PAWS Animal Medical Center &amp; Pet Hotel. All rights reserved.</span>
            <span>본 페이지는 데모용 템플릿이며 기재된 상호·연락처는 가상입니다.</span>
          </div>
        </div>
      </footer>

      {/* 플로팅 응급 버튼 */}
      <a className="float-emergency" href="tel:0215442475" aria-label="24시 응급전화 02-1544-2475">
        <PhoneIcon size={18} />
        24시 응급
      </a>
    </div>
  )
}
