// 템플릿 17: 숨결요가원 — 요가/명상 웰니스 스튜디오 랜딩페이지 · 메인 컬러: 세이지 그린 #8A9A7B + 샌드/크림 베이지
import { useState, useEffect, useRef } from 'react'

export const meta = {
  id: '17',
  name: '요가·명상 웰니스 스튜디오',
  brand: '숨결요가원',
  category: '헬스·웰니스',
  color: 'linear-gradient(135deg, #8A9A7B 0%, #DCE3D3 55%, #EDE6D6 100%)',
  concept: '세이지 그린과 샌드 베이지 위에서 블롭이 호흡하듯 움직이는 차분한 미니멀 요가 스튜디오',
}

/* ============================================================
   공용 소형 컴포넌트
   ============================================================ */

function Star() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
      <path d="M8 1L10 6H15L11 9.5L12.5 15L8 11.8L3.5 15L5 9.5L1 6H6L8 1Z" fill="#C4A24E" />
    </svg>
  )
}

function Check({ light = false }) {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
      <path
        d="M2 7.5L5.5 11L12 3.5"
        stroke={light ? '#F7F3EA' : '#8A9A7B'}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function BrandMark({ inner = '#F7F3EA', ground = '#5C6B4F' }) {
  return (
    <svg className="brand-mark" viewBox="0 0 40 40" fill="none" aria-hidden="true">
      <path d="M20 4C23 10 29 12 29 19C29 25 25 29 20 29C15 29 11 25 11 19C11 12 17 10 20 4Z" fill="#8A9A7B" />
      <path
        d="M20 12C21.6 15.2 24.5 16.3 24.5 20C24.5 23.2 22.5 25.4 20 25.4C17.5 25.4 15.5 23.2 15.5 20C15.5 16.3 18.4 15.2 20 12Z"
        fill={inner}
      />
      <path d="M8 33C12 30.5 16 29.6 20 29.6C24 29.6 28 30.5 32 33" stroke={ground} strokeWidth="2" strokeLinecap="round" />
    </svg>
  )
}

function SvgBlob({ d, fill, className, style }) {
  return (
    <svg className={className} style={style} viewBox="0 0 200 200" aria-hidden="true">
      <path fill={fill} d={d} transform="translate(100 100)" />
    </svg>
  )
}

/* 자주 쓰는 유기적 블롭 패스 */
const BLOB_A =
  'M43.9,-64.5C57.8,-56.2,70.8,-45.4,76.9,-31.4C83,-17.4,82.2,-0.3,77.6,14.9C73,30.1,64.6,43.3,53.1,53.8C41.6,64.3,26.9,72.1,10.9,75.4C-5.2,78.7,-22.7,77.6,-36.9,70.1C-51.1,62.7,-62.1,49,-69.3,33.6C-76.4,18.2,-79.7,1.1,-76.4,-14.3C-73.1,-29.8,-63.2,-43.6,-50.5,-52.2C-37.7,-60.8,-22.1,-64.1,-6.4,-66.2C9.3,-68.4,30,-72.9,43.9,-64.5Z'
const BLOB_B =
  'M39.5,-61.6C52.9,-53.9,66.6,-45.4,73.3,-32.8C80.1,-20.3,79.9,-3.7,75.6,11C71.3,25.6,62.8,38.3,51.8,48.5C40.8,58.7,27.2,66.4,12.2,70.2C-2.8,74,-19.2,73.9,-33.2,67.8C-47.2,61.7,-58.8,49.6,-66.3,35.4C-73.8,21.2,-77.2,4.9,-74.3,-10C-71.4,-24.9,-62.3,-38.4,-50.4,-46.6C-38.5,-54.9,-23.9,-57.9,-9.5,-61C4.9,-64.1,26.1,-69.2,39.5,-61.6Z'
const BLOB_C =
  'M41.3,-60.6C55.3,-52.9,69.4,-44.1,75.9,-31.2C82.4,-18.3,81.2,-1.2,76.4,13.9C71.6,29,63.2,42.2,51.6,52.3C40,62.4,25.3,69.4,9.4,72.9C-6.5,76.4,-23.6,76.3,-37.5,69.4C-51.4,62.5,-62.1,48.8,-68.9,33.6C-75.7,18.4,-78.6,1.7,-75.2,-13.3C-71.9,-28.2,-62.3,-41.4,-50,-49.5C-37.7,-57.7,-22.6,-60.7,-7.4,-62.2C7.8,-63.7,27.3,-68.3,41.3,-60.6Z'
const BLOB_D =
  'M44.6,-65.3C57.4,-57.5,67.2,-44.6,72.6,-30.2C78.1,-15.8,79.2,.1,75.1,14.4C71,28.6,61.8,41.2,50.1,50.9C38.4,60.7,24.2,67.7,8.6,71.2C-7,74.7,-24,74.8,-38.1,68.3C-52.2,61.8,-63.4,48.8,-69.9,33.9C-76.4,19,-78.2,2.2,-74.6,-13C-71,-28.1,-62,-41.6,-49.9,-49.6C-37.9,-57.6,-22.7,-60,-7.9,-63.1C6.9,-66.2,31.7,-73.1,44.6,-65.3Z'

/* 카운트업 — IntersectionObserver + rAF, prefers-reduced-motion 존중 */
function CountUp({ target, decimal = false }) {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const divisor = decimal ? 10 : 1
    const format = (v) => (decimal ? v.toFixed(1) : Math.round(v).toLocaleString('ko-KR'))
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced || !('IntersectionObserver' in window)) {
      el.textContent = format(target / divisor)
      return
    }
    let raf = 0
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return
          io.unobserve(el)
          const duration = 2000
          let start = null
          const step = (ts) => {
            if (!start) start = ts
            const p = Math.min((ts - start) / duration, 1)
            const eased = 1 - Math.pow(1 - p, 4) /* easeOutQuart */
            el.textContent = format((target * eased) / divisor)
            if (p < 1) raf = requestAnimationFrame(step)
          }
          raf = requestAnimationFrame(step)
        })
      },
      { threshold: 0.5 }
    )
    io.observe(el)
    return () => {
      io.disconnect()
      cancelAnimationFrame(raf)
    }
  }, [target, decimal])
  return (
    <span className="count" ref={ref}>
      0
    </span>
  )
}

/* ============================================================
   콘텐츠 데이터
   ============================================================ */

const NAV_LINKS = [
  { href: '#t17-classes', label: '클래스' },
  { href: '#t17-timetable', label: '시간표' },
  { href: '#t17-teachers', label: '강사진' },
  { href: '#t17-pricing', label: '수강권' },
  { href: '#t17-visit', label: '오시는 길' },
  { href: '#t17-faq', label: '자주 묻는 질문' },
]

const CLASSES = [
  {
    name: '하타 요가',
    level: '입문 · 모든 레벨',
    desc: '한 자세에 오래 머무르며 몸의 정렬과 호흡을 익히는 가장 기본이 되는 수련입니다. 요가가 처음이라면 하타에서 시작하기를 권합니다. 동작 사이 충분한 휴식으로 몸의 반응을 관찰합니다.',
    info: ['60분', '정원 8명', '주 12회'],
    blobFill: '#DCE3D3',
    icon: (
      <svg width="30" height="30" viewBox="0 0 30 30" fill="none" aria-hidden="true">
        <circle cx="15" cy="8" r="4" fill="#5C6B4F" />
        <path d="M15 13C11 13.5 9 16 8.5 20L8 25H22L21.5 20C21 16 19 13.5 15 13Z" fill="#5C6B4F" />
        <path d="M5 25H25" stroke="#5C6B4F" strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    name: '빈야사 플로우',
    level: '중급 · 활력',
    desc: '호흡과 동작을 하나의 흐름으로 잇는 역동적인 수련입니다. 물 흐르듯 이어지는 시퀀스 속에서 체력과 집중력을 함께 기릅니다. 땀이 나는 만큼 마음도 가벼워지는 클래스입니다.',
    info: ['60분', '정원 8명', '주 10회'],
    blobFill: '#EDE0CC',
    icon: (
      <svg width="30" height="30" viewBox="0 0 30 30" fill="none" aria-hidden="true">
        <path d="M4 20C8 14 12 11 15 11C18 11 22 14 26 20" stroke="#5C6B4F" strokeWidth="2.4" strokeLinecap="round" />
        <path d="M4 25C8 19 12 16 15 16C18 16 22 19 26 25" stroke="#8A9A7B" strokeWidth="2.4" strokeLinecap="round" />
        <circle cx="15" cy="6" r="3" fill="#5C6B4F" />
      </svg>
    ),
  },
  {
    name: '명상 & 프라나야마',
    level: '모든 레벨 · 이완',
    desc: '앉는 법, 숨 쉬는 법부터 차근히 안내하는 호흡·명상 클래스입니다. 생각이 많은 날, 잠이 얕아진 날 특히 도움이 됩니다. 수련 후 따뜻한 차 한 잔과 함께 마무리합니다.',
    info: ['50분', '정원 10명', '주 8회'],
    blobFill: '#E3DFEE',
    icon: (
      <svg width="30" height="30" viewBox="0 0 30 30" fill="none" aria-hidden="true">
        <path d="M15 25C11 21 9 16 9 10C9 7 11 4 15 2C19 4 21 7 21 10C21 16 19 21 15 25Z" fill="#5C6B4F" />
        <path d="M15 25C9 24 5 20 3 14" stroke="#8A9A7B" strokeWidth="2" strokeLinecap="round" />
        <path d="M15 25C21 24 25 20 27 14" stroke="#8A9A7B" strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    name: '테라피 & 소도구 요가',
    level: '회복 · 1:1 가능',
    desc: '볼스터, 블록, 스트랩을 활용해 몸을 안전하게 받쳐두고 깊은 이완으로 들어가는 회복 중심 수련입니다. 거북목, 허리 불편감, 산후 회복 등 개별 상태에 맞춰 강도를 조절합니다.',
    info: ['70분', '정원 6명', '주 6회 + 개인 레슨'],
    blobFill: '#F0E4C8',
    icon: (
      <svg width="30" height="30" viewBox="0 0 30 30" fill="none" aria-hidden="true">
        <path d="M6 22C6 15 10 10 15 10C20 10 24 15 24 22" stroke="#5C6B4F" strokeWidth="2.4" strokeLinecap="round" />
        <path d="M3 22H27" stroke="#5C6B4F" strokeWidth="2.4" strokeLinecap="round" />
        <path d="M15 10V5" stroke="#8A9A7B" strokeWidth="2.4" strokeLinecap="round" />
        <circle cx="15" cy="4" r="2" fill="#8A9A7B" />
      </svg>
    ),
  },
]

/* 시간표 — t: hatha | vinyasa | medi | thera, null은 수업 없음 */
const TIMETABLE = [
  {
    time: '07:00',
    cells: [
      { t: 'hatha', b: '모닝 하타', i: '김서안' },
      { t: 'medi', b: '새벽 명상', i: '박하린' },
      { t: 'hatha', b: '모닝 하타', i: '김서안' },
      { t: 'medi', b: '새벽 명상', i: '박하린' },
      { t: 'hatha', b: '모닝 하타', i: '김서안' },
      null,
    ],
  },
  {
    time: '10:30',
    cells: [
      { t: 'thera', b: '테라피', i: '박하린' },
      { t: 'hatha', b: '하타 베이직', i: '이도윤' },
      { t: 'thera', b: '테라피', i: '박하린' },
      { t: 'hatha', b: '하타 베이직', i: '이도윤' },
      { t: 'thera', b: '소도구 회복', i: '박하린' },
      { t: 'hatha', b: '주말 하타', i: '김서안' },
    ],
  },
  {
    time: '12:10',
    cells: [
      { t: 'vinyasa', b: '런치 플로우', i: '이도윤 · 45분' },
      null,
      { t: 'vinyasa', b: '런치 플로우', i: '이도윤 · 45분' },
      null,
      { t: 'vinyasa', b: '런치 플로우', i: '이도윤 · 45분' },
      { t: 'vinyasa', b: '주말 빈야사', i: '이도윤' },
    ],
  },
  {
    time: '19:30',
    cells: [
      { t: 'vinyasa', b: '빈야사', i: '이도윤' },
      { t: 'hatha', b: '이브닝 하타', i: '김서안' },
      { t: 'vinyasa', b: '빈야사', i: '이도윤' },
      { t: 'hatha', b: '이브닝 하타', i: '김서안' },
      { t: 'vinyasa', b: '빈야사', i: '이도윤' },
      { t: 'medi', b: '주말 명상', i: '박하린 · 16:00' },
    ],
  },
  {
    time: '21:00',
    cells: [
      { t: 'medi', b: '수면 명상', i: '박하린 · 50분' },
      { t: 'thera', b: '이브닝 테라피', i: '박하린' },
      { t: 'medi', b: '수면 명상', i: '박하린 · 50분' },
      { t: 'thera', b: '이브닝 테라피', i: '박하린' },
      { t: 'medi', b: '수면 명상', i: '박하린 · 50분' },
      null,
    ],
  },
]

const TT_LEGEND = [
  { color: '#8A9A7B', label: '하타' },
  { color: '#C08552', label: '빈야사' },
  { color: '#9A8FBF', label: '명상·프라나야마' },
  { color: '#C4A24E', label: '테라피·소도구' },
]

const TEACHERS = [
  {
    name: '김서안',
    role: '원장 · 하타 / 명상',
    quote: '“힘을 빼는 데 10년이 걸렸습니다. 그 시간을 줄여 드리는 것이 제 일이라고 생각합니다.”',
    certs: [
      'RYT-500 (Yoga Alliance 국제 지도자)',
      '인도 리시케시 아쉬람 3년 수련',
      '지도 경력 12년 · 지도자 과정 배출 140명',
      'MBSR(마음챙김 기반 스트레스 완화) 수료',
    ],
    avatar: (
      <svg viewBox="0 0 120 120" fill="none" aria-hidden="true">
        <path fill="#DCE3D3" d="M60 6C86 6 108 26 110 54C112 84 88 112 60 112C32 112 8 84 10 54C12 26 34 6 60 6Z" />
        <circle cx="60" cy="48" r="19" fill="#5C6B4F" />
        <path d="M60 70C42 72 32 84 30 100C39 108 49 112 60 112C71 112 81 108 90 100C88 84 78 72 60 70Z" fill="#5C6B4F" />
        <path d="M60 32C66 24 66 16 60 10C54 16 54 24 60 32Z" fill="#8A9A7B" />
      </svg>
    ),
  },
  {
    name: '이도윤',
    role: '빈야사 / 아쉬탕가',
    quote: '“움직임이 거칠어질 때 호흡을 돌아보게 합니다. 흐름 안에서 각자의 속도를 존중하는 수업을 만듭니다.”',
    certs: [
      'RYT-200 + 빈야사 심화 TT 수료',
      '아쉬탕가 마이솔 프라이머리 시리즈 인증',
      '지도 경력 8년 · 前 국가대표 리커버리 코치',
      '기능해부학·움직임 분석 과정 이수',
    ],
    avatar: (
      <svg viewBox="0 0 120 120" fill="none" aria-hidden="true">
        <path fill="#EDE0CC" d="M60 8C88 6 110 28 110 56C110 86 86 112 60 112C34 112 10 86 10 56C10 28 32 10 60 8Z" />
        <circle cx="60" cy="48" r="19" fill="#6B5E48" />
        <path d="M60 70C42 72 32 84 30 100C39 108 49 112 60 112C71 112 81 108 90 100C88 84 78 72 60 70Z" fill="#6B5E48" />
        <path d="M46 24C50 16 56 12 64 12C70 12 74 15 76 20C70 18 64 19 58 23C54 26 49 26 46 24Z" fill="#C08552" />
      </svg>
    ),
  },
  {
    name: '박하린',
    role: '명상 / 테라피 / 소도구',
    quote: '“몸이 불편한 날에도 올 수 있는 수업을 만들고 싶었습니다. 잘 쉬는 것도 훈련이 필요하니까요.”',
    certs: [
      'RYT-500 · 인요가 지도자 과정 수료',
      '물리치료학 전공 · 재활 요가 임상 6년',
      '사운드 힐링(싱잉볼) 레벨 2 인증',
      '산전·산후 요가 전문 지도자 과정 수료',
    ],
    avatar: (
      <svg viewBox="0 0 120 120" fill="none" aria-hidden="true">
        <path fill="#E3DFEE" d="M58 6C86 4 112 26 110 56C108 86 86 114 58 112C32 110 8 86 10 56C12 28 32 8 58 6Z" />
        <circle cx="60" cy="48" r="19" fill="#4A4458" />
        <path d="M60 70C42 72 32 84 30 100C39 108 49 112 60 112C71 112 81 108 90 100C88 84 78 72 60 70Z" fill="#4A4458" />
        <path d="M60 30C54 30 49 27 46 22C52 20 58 21 62 25C64 27 63 30 60 30Z" fill="#9A8FBF" />
        <path d="M60 30C66 30 71 27 74 22C68 20 62 21 58 25C56 27 57 30 60 30Z" fill="#9A8FBF" />
      </svg>
    ),
  },
]

const STATS = [
  { target: 3800, unit: '+', label: '누적 수련생' },
  { target: 49, decimal: true, label: '수강 만족도 (5점 만점)' },
  { target: 92, unit: '%', label: '3개월 이상 재등록률' },
  { target: 42, unit: '회', label: '주간 정규 클래스' },
]

const REVIEWS = [
  {
    text: '“요가원 여러 곳을 옮겨 다녔는데, 처음으로 ‘비교당하지 않는다’는 느낌을 받았어요. 8명 정원이라 선생님이 수업 내내 제 호흡까지 봐주십니다. 두 달 만에 수면의 질이 달라졌어요.”',
    name: '정민아',
    tag: '이브닝 하타 · 수련 7개월차',
    faceBg: '#DCE3D3',
    faceInk: '#5C6B4F',
  },
  {
    text: '“디스크 시술 후 재활 목적으로 테라피 클래스를 시작했습니다. 물리치료사 출신 선생님이 매번 상태를 물어보고 동작을 바꿔 주셔서 안심이 됩니다. 6개월째, 진통제를 끊었습니다.”',
    name: '최운형',
    tag: '테라피 클래스 · 수련 6개월차',
    faceBg: '#EDE0CC',
    faceInk: '#6B5E48',
  },
  {
    text: '“점심시간 45분 런치 플로우가 회사 생활의 유일한 낙입니다. 샤워실이 깨끗하고 수건, 매트가 다 준비되어 있어 몸만 가면 돼요. 팀원 셋을 데려갔는데 전부 등록했습니다.”',
    name: '한지수',
    tag: '런치 플로우 · 수련 1년 2개월차',
    faceBg: '#E3DFEE',
    faceInk: '#4A4458',
  },
]

const PLANS = [
  {
    name: '첫 체험 클래스',
    sub: '숨결이 처음이라면',
    price: '15,000',
    per: '1회 · 매트/수건 포함',
    feats: ['모든 정규 클래스 중 선택 가능', '수련 전 10분 몸 상태 상담', '당일 등록 시 체험비 전액 환급'],
    cta: '체험 예약하기',
    featured: false,
  },
  {
    name: '월 8회 정기권',
    sub: '주 2회, 꾸준함의 리듬',
    price: '160,000',
    per: '월 · 회당 20,000원',
    badge: '수련생 68%의 선택',
    feats: ['전 클래스 자유 예약', '미사용 2회까지 익월 이월', '매트·수건·샤워실 무료', '월 1회 자세 점검 리포트'],
    cta: '이 수강권으로 시작',
    featured: true,
  },
  {
    name: '월 무제한',
    sub: '매일이 수련인 분께',
    price: '220,000',
    per: '월 · 3개월 결제 시 월 198,000원',
    feats: ['주 42회 전 클래스 무제한', '월간 심화 워크숍 무료 참여', '개인 사물함 + 소도구 대여', '1:1 테라피 레슨 20% 할인'],
    cta: '상담 신청하기',
    featured: false,
  },
]

const VISIT_ITEMS = [
  {
    title: '오시는 길',
    main: '서울 성동구 연무장길 47, 소요빌딩 3층 (성수동2가)',
    sub: '2호선 성수역 3번 출구 도보 6분 · 수인분당선 서울숲역 4번 출구 도보 9분',
    icon: (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
        <path d="M11 21C11 21 18 14.5 18 9C18 5 15 2 11 2C7 2 4 5 4 9C4 14.5 11 21 11 21Z" stroke="#5C6B4F" strokeWidth="1.8" />
        <circle cx="11" cy="9" r="2.6" fill="#5C6B4F" />
      </svg>
    ),
  },
  {
    title: '운영 시간',
    main: '평일 06:30 – 22:00 · 토요일 09:00 – 18:00',
    sub: '일요일·설날·추석 연휴 휴무 / 공휴일 특별 시간표 운영',
    icon: (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
        <circle cx="11" cy="11" r="8.5" stroke="#5C6B4F" strokeWidth="1.8" />
        <path d="M11 6.5V11L14 13.5" stroke="#5C6B4F" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: '예약 및 문의',
    main: '02-6404-1108 · soomgyeol@studio.kr',
    sub: '네이버 예약 “숨결요가원” 검색 · 카카오채널 @숨결요가원',
    icon: (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
        <path
          d="M4 4H8L10 9L7.5 10.5C8.6 13 10.5 14.9 13 16L14.5 13.5L19.5 15.5V19C19.5 19.8 18.8 20.5 18 20.5C10 20 2.5 12.5 2 4.5C2 3.7 3.2 4 4 4Z"
          stroke="#5C6B4F"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    title: '준비물 안내',
    main: '매트, 수건, 소도구는 모두 스튜디오에 준비되어 있습니다.',
    sub: '편한 옷차림으로 수업 15분 전까지 도착해 주세요. 샤워실·파우더룸 완비.',
    icon: (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
        <rect x="3" y="7" width="16" height="12" rx="2" stroke="#5C6B4F" strokeWidth="1.8" />
        <path d="M7 7V5C7 3.9 7.9 3 9 3H13C14.1 3 15 3.9 15 5V7" stroke="#5C6B4F" strokeWidth="1.8" />
      </svg>
    ),
  },
]

const FAQS = [
  {
    q: '몸이 아주 뻣뻣한데 괜찮을까요?',
    a: '오히려 좋은 출발점입니다. 요가는 유연한 사람을 위한 운동이 아니라, 유연해지고 싶은 몸을 위한 수련입니다. 첫 체험 시 10분간 몸 상태를 살핀 뒤 블록·스트랩을 활용해 지금 몸에 맞는 형태로 안내하므로 걱정 없이 오셔도 됩니다.',
  },
  {
    q: '예약과 취소는 어떻게 하나요?',
    a: '네이버 예약, 카카오채널, 전화 모두 가능합니다. 수업 시작 2시간 전까지 취소하면 횟수가 차감되지 않습니다. 정원 마감 시 대기 신청을 걸어두면 자리가 나는 즉시 알림을 보내 드립니다.',
  },
  {
    q: '임신 중이거나 부상이 있어도 수련할 수 있나요?',
    a: '물리치료학을 전공한 박하린 강사의 테라피 클래스 또는 1:1 레슨을 권합니다. 임신 16주 이후에는 산전 요가 프로그램으로, 시술·수술 이력이 있다면 주치의 소견 확인 후 회복 단계에 맞춰 수련 계획을 세워 드립니다.',
  },
  {
    q: '샤워 시설과 주차가 가능한가요?',
    a: '개별 샤워부스 3칸과 파우더룸(드라이어, 기초 화장품)이 준비되어 있습니다. 건물 내 주차는 2시간 무료 지원되며, 만차 시 도보 2분 거리 공영주차장을 이용하실 수 있습니다(주차권 지원).',
  },
  {
    q: '수강권을 쓰지 못하는 기간이 생기면 어떻게 되나요?',
    a: '모든 정기권은 여행·출장·건강 사유로 월 최대 14일까지 무료 정지가 가능합니다(카카오채널로 신청). 장기 부상 등 부득이한 경우 진단서 지참 시 잔여 기간 전체를 보류해 드립니다.',
  },
  {
    q: '명상 클래스는 종교와 관련이 있나요?',
    a: '아니요. 숨결의 명상 수업은 MBSR(마음챙김 기반 스트레스 완화) 등 과학적으로 검증된 프로그램을 기반으로 하며, 호흡 관찰과 신체 감각 알아차림을 중심으로 진행됩니다. 특정 종교 의식이나 교리는 포함되지 않습니다.',
  },
]

/* ============================================================
   스타일 — 전부 .t17 하위로 스코프
   ============================================================ */
const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Gowun+Batang:wght@400;700&display=swap');

.t17{
  --sage:#8A9A7B;
  --sage-deep:#5C6B4F;
  --sage-ink:#3B4633;
  --sage-soft:#AEBCA0;
  --sage-mist:#DCE3D3;
  --cream:#F7F3EA;
  --sand:#EDE6D6;
  --sand-deep:#E2D8C3;
  --paper:#FBF9F3;
  --white:#FFFFFF;
  --terra:#C08552;
  --ink:#2E3529;
  --line:rgba(92,107,79,.18);
  --shadow-soft:0 18px 50px -24px rgba(59,70,51,.28);
  --serif:'Gowun Batang','Nanum Myeongjo',ui-serif,Georgia,serif;
  --sans:'Pretendard Variable',Pretendard,-apple-system,BlinkMacSystemFont,'Apple SD Gothic Neo','Noto Sans KR',system-ui,sans-serif;
  --radius-lg:32px;
  --radius-md:20px;
  --ease-breath:cubic-bezier(.37,0,.28,1);
  --dur-reveal:1.1s;

  font-family:var(--sans);
  background:var(--cream);
  color:var(--ink);
  line-height:1.75;
  font-size:16px;
  letter-spacing:-.01em;
  overflow-x:hidden;
}
.t17 *,.t17 *::before,.t17 *::after{margin:0;padding:0;box-sizing:border-box;}
.t17 img,.t17 svg{display:block;max-width:100%;}
.t17 a{color:inherit;text-decoration:none;}
.t17 ul,.t17 ol{list-style:none;}
.t17 button{font:inherit;color:inherit;background:none;border:0;cursor:pointer;}
.t17 ::selection{background:var(--sage-mist);color:var(--sage-ink);}
.t17 h1,.t17 h2,.t17 h3,.t17 .serif{font-family:var(--serif);font-weight:400;letter-spacing:-.005em;}
.t17 table{border-collapse:separate;}

.t17 .container{width:min(1160px,calc(100% - 48px));margin-inline:auto;}
@media(max-width:640px){.t17 .container{width:calc(100% - 40px);}}

.t17 section{position:relative;padding:120px 0;}
@media(max-width:768px){.t17 section{padding:84px 0;}}

/* 섹션 공통 헤더 */
.t17 .sec-head{max-width:640px;margin-bottom:64px;}
.t17 .sec-head.center{margin-inline:auto;text-align:center;}
.t17 .eyebrow{
  display:inline-flex;align-items:center;gap:10px;
  font-size:13px;font-weight:600;letter-spacing:.22em;
  color:var(--sage-deep);text-transform:uppercase;
  margin-bottom:18px;
}
.t17 .eyebrow::before{content:"";width:28px;height:1px;background:var(--sage);}
.t17 .sec-head.center .eyebrow::after{content:"";width:28px;height:1px;background:var(--sage);}
.t17 .sec-title{font-size:clamp(28px,4vw,44px);line-height:1.35;color:var(--sage-ink);}
.t17 .sec-desc{margin-top:20px;color:#5A6252;font-size:17px;font-weight:300;}
@media(max-width:768px){.t17 .sec-head{margin-bottom:44px;}.t17 .sec-desc{font-size:15.5px;}}

/* 호흡 블롭 애니메이션 (morph + scale, 6~10초 주기) */
@keyframes t17-breathe-morph{
  0%,100%{border-radius:58% 42% 55% 45% / 52% 55% 45% 48%;transform:rotate(0deg) scale(1);}
  33%    {border-radius:44% 56% 46% 54% / 58% 44% 56% 42%;transform:rotate(4deg) scale(1.06);}
  66%    {border-radius:52% 48% 62% 38% / 44% 58% 42% 56%;transform:rotate(-3deg) scale(.96);}
}
@keyframes t17-breathe-scale{
  0%,100%{transform:scale(1);}
  50%{transform:scale(1.08);}
}
@keyframes t17-drift{
  0%,100%{transform:translate(0,0) rotate(0deg);}
  50%{transform:translate(-14px,18px) rotate(6deg);}
}
@keyframes t17-float-slow{
  0%,100%{transform:translateY(0);}
  50%{transform:translateY(-16px);}
}
.t17 .blob{
  position:absolute;pointer-events:none;z-index:0;
  animation:t17-breathe-morph 9s var(--ease-breath) infinite;
  will-change:transform,border-radius;
}
.t17 .blob.b-mist{background:var(--sage-mist);}
.t17 .blob.b-sand{background:var(--sand-deep);}
.t17 .blob.b-sage{background:var(--sage-soft);}
.t17 .svg-blob{position:absolute;pointer-events:none;z-index:0;}
.t17 .svg-blob.breath{animation:t17-breathe-scale 8s var(--ease-breath) infinite;transform-origin:center;}
.t17 .svg-blob.drift{animation:t17-drift 10s var(--ease-breath) infinite;}

/* 스크롤 등장 */
.t17 .reveal{
  opacity:0;transform:translateY(34px);
  transition:opacity var(--dur-reveal) var(--ease-breath),transform var(--dur-reveal) var(--ease-breath);
  transition-delay:var(--d,0s);
}
.t17 .reveal.in{opacity:1;transform:none;}

/* 내비게이션 */
.t17 .nav{
  position:fixed;inset:0 0 auto 0;z-index:100;
  transition:background .5s ease,box-shadow .5s ease,backdrop-filter .5s ease;
}
.t17 .nav.scrolled{
  background:rgba(247,243,234,.88);
  backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);
  box-shadow:0 1px 0 var(--line);
}
.t17 .nav-inner{display:flex;align-items:center;justify-content:space-between;height:76px;}
.t17 .brand{display:flex;align-items:center;gap:12px;z-index:110;}
.t17 .brand-mark{width:38px;height:38px;flex:none;}
.t17 .brand-name{font-family:var(--serif);font-size:21px;color:var(--sage-ink);line-height:1.2;}
.t17 .brand-name small{display:block;font-family:var(--sans);font-size:10px;letter-spacing:.32em;color:var(--sage-deep);font-weight:500;}
.t17 .nav-links{display:flex;align-items:center;gap:36px;}
.t17 .nav-links a{
  font-size:15px;font-weight:500;color:var(--sage-ink);
  position:relative;padding:6px 0;transition:color .3s;
}
.t17 .nav-links a::after{
  content:"";position:absolute;left:0;bottom:0;height:1px;width:0;
  background:var(--sage-deep);transition:width .45s var(--ease-breath);
}
.t17 .nav-links a:hover{color:var(--sage-deep);}
.t17 .nav-links a:hover::after{width:100%;}
.t17 .nav-cta{
  padding:11px 24px;border-radius:999px;
  background:var(--sage-deep);color:var(--cream)!important;
  font-size:14px;font-weight:600;
  transition:background .3s,transform .3s,box-shadow .3s;
  box-shadow:0 8px 20px -10px rgba(92,107,79,.55);
}
.t17 .nav-cta::after{display:none;}
.t17 .nav-cta:hover{background:var(--sage-ink);transform:translateY(-2px);}
.t17 .hamburger{
  display:none;z-index:110;width:44px;height:44px;
  align-items:center;justify-content:center;flex-direction:column;gap:6px;
}
.t17 .hamburger span{
  width:24px;height:1.6px;background:var(--sage-ink);border-radius:2px;
  transition:transform .45s var(--ease-breath),opacity .3s;
}
.t17 .hamburger[aria-expanded="true"] span:nth-child(1){transform:translateY(7.6px) rotate(45deg);}
.t17 .hamburger[aria-expanded="true"] span:nth-child(2){opacity:0;}
.t17 .hamburger[aria-expanded="true"] span:nth-child(3){transform:translateY(-7.6px) rotate(-45deg);}
@media(max-width:900px){
  .t17 .hamburger{display:flex;}
  .t17 .nav-links{
    position:fixed;inset:0;z-index:105;
    flex-direction:column;justify-content:center;gap:30px;
    background:var(--cream);
    opacity:0;visibility:hidden;transform:translateY(-12px);
    transition:opacity .5s var(--ease-breath),transform .5s var(--ease-breath),visibility .5s;
  }
  .t17 .nav-links.open{opacity:1;visibility:visible;transform:none;}
  .t17 .nav-links a{font-size:22px;font-family:var(--serif);}
  .t17 .nav-cta{font-size:16px;padding:14px 34px;}
}

/* 히어로 */
.t17 .hero{
  min-height:100svh;display:flex;align-items:center;
  padding:150px 0 100px;overflow:hidden;
}
.t17 .hero-grid{
  position:relative;z-index:2;
  display:grid;grid-template-columns:1.05fr .95fr;gap:60px;align-items:center;
}
.t17 .hero-tag{
  display:inline-flex;align-items:center;gap:10px;
  padding:9px 18px;border:1px solid var(--line);border-radius:999px;
  background:rgba(255,255,255,.55);
  font-size:13px;font-weight:500;color:var(--sage-deep);letter-spacing:.04em;
  margin-bottom:28px;
}
.t17 .hero-tag .dot{width:7px;height:7px;border-radius:50%;background:var(--sage);animation:t17-breathe-scale 4s ease-in-out infinite;}
.t17 .hero-title{font-size:clamp(38px,5.4vw,62px);line-height:1.32;color:var(--sage-ink);}
.t17 .hero-title em{font-style:normal;color:var(--sage-deep);position:relative;}
.t17 .hero-title em::after{
  content:"";position:absolute;left:0;right:0;bottom:6px;height:12px;
  background:var(--sage-mist);z-index:-1;border-radius:6px;
}
.t17 .hero-desc{
  margin-top:26px;max-width:480px;
  font-size:17.5px;font-weight:300;color:#4E5747;line-height:1.9;
}
.t17 .hero-actions{display:flex;flex-wrap:wrap;gap:14px;margin-top:40px;}
.t17 .btn{
  display:inline-flex;align-items:center;gap:10px;
  padding:16px 32px;border-radius:999px;font-size:15.5px;font-weight:600;
  transition:transform .35s var(--ease-breath),box-shadow .35s,background .35s,color .35s;
}
.t17 .btn-primary{
  background:var(--sage-deep);color:var(--cream);
  box-shadow:0 14px 30px -14px rgba(92,107,79,.6);
}
.t17 .btn-primary:hover{background:var(--sage-ink);transform:translateY(-3px);}
.t17 .btn-primary svg{transition:transform .35s var(--ease-breath);}
.t17 .btn-primary:hover svg{transform:translateX(4px);}
.t17 .btn-ghost{border:1px solid var(--sage);color:var(--sage-deep);background:transparent;}
.t17 .btn-ghost:hover{background:var(--sage-mist);transform:translateY(-3px);}
.t17 .hero-meta{
  display:flex;gap:36px;margin-top:56px;padding-top:28px;
  border-top:1px solid var(--line);flex-wrap:wrap;
}
.t17 .hero-meta .m strong{
  display:block;font-family:var(--serif);font-size:26px;color:var(--sage-ink);line-height:1.3;
}
.t17 .hero-meta .m span{font-size:13px;color:#6B7362;letter-spacing:.02em;}
.t17 .hero-visual{position:relative;display:flex;justify-content:center;}
.t17 .hero-figure{
  position:relative;z-index:2;width:min(440px,100%);
  animation:t17-float-slow 9s var(--ease-breath) infinite;
}
.t17 .hero-ring{
  position:absolute;z-index:1;
  width:120%;left:-10%;top:-6%;opacity:.9;
}
@media(max-width:960px){
  .t17 .hero{padding:130px 0 80px;min-height:auto;}
  .t17 .hero-grid{grid-template-columns:1fr;gap:56px;}
  .t17 .hero-visual{order:-1;}
  .t17 .hero-figure{width:min(320px,78%);}
  .t17 .hero-meta{gap:24px;}
}

/* 철학 인용 */
.t17 .philosophy{padding:100px 0;overflow:hidden;}
.t17 .phil-quote{max-width:760px;margin-inline:auto;text-align:center;position:relative;z-index:2;}
.t17 .phil-quote .lotus{width:52px;margin:0 auto 30px;animation:t17-breathe-scale 7s var(--ease-breath) infinite;}
.t17 .phil-quote blockquote{
  font-family:var(--serif);font-size:clamp(22px,3.2vw,32px);
  line-height:1.75;color:var(--sage-ink);
}
.t17 .phil-quote cite{
  display:block;margin-top:26px;font-style:normal;font-size:14px;
  letter-spacing:.18em;color:var(--sage-deep);font-weight:500;
}

/* 클래스 소개 */
.t17 .classes{background:var(--paper);overflow:hidden;}
.t17 .class-grid{
  position:relative;z-index:2;
  display:grid;grid-template-columns:repeat(2,1fr);gap:28px;
}
.t17 .class-card{
  position:relative;overflow:hidden;
  background:var(--white);border:1px solid var(--line);border-radius:var(--radius-lg);
  padding:44px 40px;
  transition:transform .5s var(--ease-breath),box-shadow .5s;
}
.t17 .class-card:hover{transform:translateY(-8px);box-shadow:var(--shadow-soft);}
.t17 .class-card .card-blob{
  position:absolute;top:-70px;right:-70px;width:190px;height:190px;
  opacity:.55;transition:transform .7s var(--ease-breath);
}
.t17 .class-card:hover .card-blob{transform:scale(1.18) rotate(10deg);}
.t17 .class-icon{
  width:60px;height:60px;border-radius:20px;
  display:grid;place-items:center;margin-bottom:26px;
  background:var(--sage-mist);position:relative;z-index:1;
  transition:transform .5s var(--ease-breath);
}
.t17 .class-card:hover .class-icon{transform:rotate(-6deg) scale(1.06);}
.t17 .class-card h3{font-size:24px;color:var(--sage-ink);position:relative;z-index:1;}
.t17 .class-lv{
  display:inline-block;margin:10px 0 16px;padding:4px 12px;border-radius:999px;
  font-size:12px;font-weight:600;letter-spacing:.06em;
  background:var(--sand);color:#7A6A4C;position:relative;z-index:1;
}
.t17 .class-card p{font-size:15px;color:#59614F;font-weight:300;position:relative;z-index:1;}
.t17 .class-info{
  display:flex;gap:18px;margin-top:24px;padding-top:20px;
  border-top:1px dashed var(--line);position:relative;z-index:1;
  font-size:13px;color:var(--sage-deep);font-weight:500;flex-wrap:wrap;
}
.t17 .class-info span{display:inline-flex;align-items:center;gap:7px;}
@media(max-width:820px){
  .t17 .class-grid{grid-template-columns:1fr;}
  .t17 .class-card{padding:36px 28px;}
}

/* 주간 시간표 */
.t17 .timetable{overflow:hidden;}
.t17 .tt-scroll{
  position:relative;z-index:2;
  overflow-x:auto;-webkit-overflow-scrolling:touch;
  padding-bottom:14px;
  scrollbar-width:thin;scrollbar-color:var(--sage-soft) transparent;
}
.t17 .tt-scroll::-webkit-scrollbar{height:6px;}
.t17 .tt-scroll::-webkit-scrollbar-thumb{background:var(--sage-soft);border-radius:3px;}
.t17 .tt{min-width:860px;width:100%;border-spacing:6px;}
.t17 .tt th{
  font-family:var(--serif);font-weight:400;font-size:16px;color:var(--sage-ink);
  padding:14px 8px;background:var(--sage-mist);border-radius:14px;
}
.t17 .tt th.time-col{background:transparent;font-family:var(--sans);font-size:12.5px;letter-spacing:.1em;color:var(--sage-deep);font-weight:600;}
.t17 .tt td{
  padding:0;text-align:center;vertical-align:middle;
  background:var(--white);border:1px solid var(--line);border-radius:14px;
  min-width:112px;height:74px;
  transition:transform .35s var(--ease-breath),box-shadow .35s;
}
.t17 .tt td:hover{transform:translateY(-3px);box-shadow:0 10px 24px -14px rgba(59,70,51,.3);}
.t17 .tt td.time{
  background:transparent;border:0;font-size:13px;color:#6B7362;font-weight:500;
  min-width:78px;letter-spacing:.02em;
}
.t17 .tt td.off{background:transparent;border:1px dashed var(--line);}
.t17 .tt td.off:hover{transform:none;box-shadow:none;}
.t17 .slot{display:block;padding:12px 8px;line-height:1.45;}
.t17 .slot b{display:block;font-size:14px;font-weight:600;color:var(--sage-ink);}
.t17 .slot i{font-style:normal;font-size:11.5px;color:#7C8471;}
.t17 td.c-hatha{border-top:3px solid var(--sage);}
.t17 td.c-vinyasa{border-top:3px solid var(--terra);}
.t17 td.c-medi{border-top:3px solid #9A8FBF;}
.t17 td.c-thera{border-top:3px solid #C4A24E;}
.t17 .tt-legend{
  display:flex;gap:22px;flex-wrap:wrap;margin-top:26px;
  font-size:13px;color:#59614F;position:relative;z-index:2;
}
.t17 .tt-legend span{display:inline-flex;align-items:center;gap:8px;}
.t17 .tt-legend i{width:12px;height:12px;border-radius:4px;display:inline-block;}
.t17 .tt-note{margin-top:14px;font-size:13px;color:#7C8471;position:relative;z-index:2;}
.t17 .tt-hint{
  display:none;margin-bottom:14px;font-size:12.5px;color:var(--sage-deep);
  align-items:center;gap:8px;position:relative;z-index:2;
}
@media(max-width:900px){.t17 .tt-hint{display:flex;}}

/* 강사 소개 */
.t17 .teachers{background:var(--sand);overflow:hidden;}
.t17 .teacher-grid{
  position:relative;z-index:2;
  display:grid;grid-template-columns:repeat(3,1fr);gap:28px;
}
.t17 .teacher-card{
  background:var(--paper);border-radius:var(--radius-lg);
  padding:40px 32px;text-align:center;
  border:1px solid rgba(92,107,79,.12);
  transition:transform .5s var(--ease-breath),box-shadow .5s;
}
.t17 .teacher-card:hover{transform:translateY(-8px);box-shadow:var(--shadow-soft);}
.t17 .t-avatar{width:120px;height:120px;margin:0 auto 24px;position:relative;}
.t17 .t-avatar svg{width:100%;height:100%;}
.t17 .teacher-card h3{font-size:22px;color:var(--sage-ink);}
.t17 .t-role{
  display:block;margin:6px 0 18px;font-size:13px;font-weight:600;
  letter-spacing:.12em;color:var(--sage-deep);
}
.t17 .teacher-card p{font-size:14.5px;color:#59614F;font-weight:300;}
.t17 .t-certs{
  margin-top:22px;padding-top:18px;border-top:1px dashed var(--line);
  display:flex;flex-direction:column;gap:8px;text-align:left;
}
.t17 .t-certs li{display:flex;gap:10px;font-size:13px;color:#4E5747;align-items:flex-start;}
.t17 .t-certs li::before{
  content:"";flex:none;width:14px;height:14px;margin-top:4px;
  background:var(--sage-mist);border-radius:50% 50% 50% 4px;
}
@media(max-width:900px){.t17 .teacher-grid{grid-template-columns:1fr;max-width:460px;margin-inline:auto;}}

/* 수치 + 후기 */
.t17 .proof{overflow:hidden;}
.t17 .stats{
  position:relative;z-index:2;
  display:grid;grid-template-columns:repeat(4,1fr);gap:20px;margin-bottom:80px;
}
.t17 .stat{
  text-align:center;padding:36px 16px;
  background:var(--white);border:1px solid var(--line);border-radius:var(--radius-md);
  transition:transform .5s var(--ease-breath),box-shadow .5s;
}
.t17 .stat:hover{transform:translateY(-6px);box-shadow:var(--shadow-soft);}
.t17 .stat b{
  font-family:var(--serif);font-size:clamp(30px,3.4vw,40px);
  color:var(--sage-deep);line-height:1.2;font-weight:700;
}
.t17 .stat b .unit{font-size:.55em;margin-left:2px;}
.t17 .stat > span{display:block;margin-top:8px;font-size:13.5px;color:#6B7362;}
.t17 .review-grid{
  position:relative;z-index:2;
  display:grid;grid-template-columns:repeat(3,1fr);gap:26px;
}
.t17 .review{
  background:var(--paper);border:1px solid var(--line);border-radius:var(--radius-lg);
  padding:36px 30px;display:flex;flex-direction:column;
  transition:transform .5s var(--ease-breath),box-shadow .5s;
}
.t17 .review:hover{transform:translateY(-6px);box-shadow:var(--shadow-soft);}
.t17 .stars{display:flex;gap:3px;margin-bottom:18px;}
.t17 .review p{
  font-size:15px;color:#454D3E;font-weight:300;flex:1;
  font-family:var(--serif);line-height:1.9;
}
.t17 .reviewer{
  display:flex;align-items:center;gap:14px;margin-top:26px;
  padding-top:20px;border-top:1px dashed var(--line);
}
.t17 .reviewer .rv-face{width:44px;height:44px;flex:none;}
.t17 .reviewer b{display:block;font-size:14.5px;color:var(--sage-ink);}
.t17 .reviewer span{font-size:12.5px;color:#7C8471;}
@media(max-width:900px){
  .t17 .stats{grid-template-columns:repeat(2,1fr);margin-bottom:56px;}
  .t17 .review-grid{grid-template-columns:1fr;max-width:520px;margin-inline:auto;}
}

/* 멤버십 / 가격 */
.t17 .pricing{background:var(--paper);overflow:hidden;}
.t17 .price-grid{
  position:relative;z-index:2;
  display:grid;grid-template-columns:repeat(3,1fr);gap:28px;align-items:stretch;
}
.t17 .price-card{
  position:relative;background:var(--white);border:1px solid var(--line);
  border-radius:var(--radius-lg);padding:44px 36px;
  display:flex;flex-direction:column;
  transition:transform .5s var(--ease-breath),box-shadow .5s;
}
.t17 .price-card:hover{transform:translateY(-8px);box-shadow:var(--shadow-soft);}
.t17 .price-card.featured{
  background:var(--sage-deep);color:var(--cream);border-color:var(--sage-deep);
  box-shadow:0 30px 60px -30px rgba(59,70,51,.55);
}
.t17 .price-badge{
  position:absolute;top:-14px;left:50%;transform:translateX(-50%);
  padding:6px 18px;border-radius:999px;background:var(--terra);color:#FFF7EE;
  font-size:12px;font-weight:700;letter-spacing:.08em;white-space:nowrap;
}
.t17 .price-card h3{font-size:20px;}
.t17 .price-card .p-sub{font-size:13.5px;margin-top:6px;opacity:.75;font-weight:300;}
.t17 .price-value{
  margin:26px 0 6px;font-family:var(--serif);
  font-size:clamp(32px,3.2vw,40px);line-height:1.2;
}
.t17 .price-value .won{font-size:.5em;font-family:var(--sans);font-weight:500;margin-left:4px;}
.t17 .price-per{font-size:13px;opacity:.7;margin-bottom:26px;}
.t17 .price-feats{flex:1;display:flex;flex-direction:column;gap:12px;margin-bottom:32px;}
.t17 .price-feats li{display:flex;gap:11px;font-size:14.5px;align-items:flex-start;font-weight:300;}
.t17 .price-feats svg{flex:none;margin-top:5px;}
.t17 .price-card .btn{justify-content:center;width:100%;}
.t17 .price-card.featured .btn{background:var(--cream);color:var(--sage-ink);box-shadow:none;}
.t17 .price-card.featured .btn:hover{background:var(--white);transform:translateY(-3px);}
.t17 .price-note{
  position:relative;z-index:2;margin-top:32px;text-align:center;
  font-size:13.5px;color:#7C8471;
}
@media(max-width:900px){.t17 .price-grid{grid-template-columns:1fr;max-width:440px;margin-inline:auto;}}

/* 위치 · 운영시간 */
.t17 .visit{overflow:hidden;}
.t17 .visit-grid{
  position:relative;z-index:2;
  display:grid;grid-template-columns:1fr 1fr;gap:56px;align-items:center;
}
.t17 .visit-map{
  position:relative;border-radius:var(--radius-lg);overflow:hidden;
  border:1px solid var(--line);background:var(--sage-mist);
  aspect-ratio:4/3.4;
}
.t17 .visit-map svg{width:100%;height:100%;}
.t17 .visit-list{display:flex;flex-direction:column;gap:26px;margin-top:40px;}
.t17 .visit-item{display:flex;gap:18px;align-items:flex-start;}
.t17 .visit-item .v-ic{
  flex:none;width:48px;height:48px;border-radius:16px;
  background:var(--sage-mist);display:grid;place-items:center;
}
.t17 .visit-item h4{font-family:var(--sans);font-size:15.5px;font-weight:700;color:var(--sage-ink);}
.t17 .visit-item p{font-size:14.5px;color:#59614F;font-weight:300;margin-top:4px;}
.t17 .visit-item p small{display:block;color:#8A917F;font-size:13px;margin-top:2px;}
@media(max-width:900px){.t17 .visit-grid{grid-template-columns:1fr;gap:44px;}}

/* FAQ 아코디언 */
.t17 .faq{background:var(--sand);overflow:hidden;}
.t17 .faq-list{position:relative;z-index:2;max-width:780px;margin-inline:auto;}
.t17 .faq-item{
  background:var(--paper);border:1px solid rgba(92,107,79,.12);
  border-radius:var(--radius-md);margin-bottom:14px;overflow:hidden;
  transition:box-shadow .4s;
}
.t17 .faq-item.open{box-shadow:var(--shadow-soft);}
.t17 .faq-q{
  width:100%;display:flex;align-items:center;justify-content:space-between;gap:18px;
  padding:24px 28px;text-align:left;
  font-size:16.5px;font-weight:600;color:var(--sage-ink);
  transition:color .3s;
}
.t17 .faq-q:hover{color:var(--sage-deep);}
.t17 .faq-q .fx{
  flex:none;width:30px;height:30px;border-radius:50%;
  background:var(--sage-mist);display:grid;place-items:center;
  transition:transform .5s var(--ease-breath),background .3s;
}
.t17 .faq-item.open .fx{transform:rotate(45deg);background:var(--sage-deep);}
.t17 .faq-item.open .fx svg path{stroke:var(--cream);}
.t17 .faq-a{
  display:grid;grid-template-rows:0fr;
  transition:grid-template-rows .6s var(--ease-breath);
}
.t17 .faq-item.open .faq-a{grid-template-rows:1fr;}
.t17 .faq-a-inner{overflow:hidden;}
.t17 .faq-a p{padding:0 28px 26px;font-size:15px;color:#59614F;font-weight:300;}
@media(max-width:640px){.t17 .faq-q{padding:20px 20px;font-size:15px;}.t17 .faq-a p{padding:0 20px 22px;}}

/* 마지막 CTA */
.t17 .cta{overflow:hidden;padding:130px 0;}
.t17 .cta-box{
  position:relative;z-index:2;overflow:hidden;
  background:var(--sage-deep);border-radius:44px;
  padding:clamp(56px,8vw,96px) clamp(28px,6vw,80px);
  text-align:center;color:var(--cream);
}
.t17 .cta-box .blob{opacity:.14;}
.t17 .cta-box h2{font-size:clamp(28px,4vw,44px);line-height:1.4;position:relative;z-index:2;}
.t17 .cta-box > .container-inner > p,
.t17 .cta-box .cta-desc{
  margin:22px auto 0;max-width:520px;font-size:16.5px;font-weight:300;
  color:#E4E9DB;position:relative;z-index:2;
}
.t17 .cta-actions{
  display:flex;justify-content:center;gap:14px;margin-top:40px;flex-wrap:wrap;
  position:relative;z-index:2;
}
.t17 .cta-box .btn-primary{background:var(--cream);color:var(--sage-ink);}
.t17 .cta-box .btn-primary:hover{background:var(--white);}
.t17 .cta-box .btn-ghost{border-color:rgba(247,243,234,.5);color:var(--cream);}
.t17 .cta-box .btn-ghost:hover{background:rgba(247,243,234,.12);}

/* 푸터 */
.t17 .footer{
  background:var(--sage-ink);color:#C9CFBE;padding:80px 0 36px;
  position:relative;overflow:hidden;
}
.t17 .footer-grid{
  position:relative;z-index:2;
  display:grid;grid-template-columns:1.4fr 1fr 1fr 1fr;gap:44px;margin-bottom:64px;
}
.t17 .footer .brand-name{color:var(--cream);}
.t17 .footer .brand-name small{color:var(--sage-soft);}
.t17 .footer-about{margin-top:20px;font-size:14px;font-weight:300;max-width:300px;line-height:1.85;}
.t17 .footer h4{
  font-family:var(--sans);font-size:13px;font-weight:700;
  letter-spacing:.16em;color:var(--sage-soft);margin-bottom:20px;
}
.t17 .footer-col li{margin-bottom:11px;}
.t17 .footer-col a{font-size:14px;transition:color .3s;font-weight:300;}
.t17 .footer-col a:hover{color:var(--cream);}
.t17 .footer-col p{font-size:14px;font-weight:300;margin-bottom:11px;}
.t17 .footer-bottom{
  position:relative;z-index:2;
  display:flex;justify-content:space-between;gap:16px;flex-wrap:wrap;
  padding-top:28px;border-top:1px solid rgba(201,207,190,.16);
  font-size:12.5px;color:#8E967F;
}
@media(max-width:900px){.t17 .footer-grid{grid-template-columns:1fr 1fr;}}
@media(max-width:560px){.t17 .footer-grid{grid-template-columns:1fr;gap:36px;}}

/* 모션 최소화 존중 */
@media(prefers-reduced-motion:reduce){
  .t17 *,.t17 *::before,.t17 *::after{
    animation-duration:.01ms!important;animation-iteration-count:1!important;
    transition-duration:.01ms!important;
  }
  .t17 .reveal{opacity:1;transform:none;}
}
`

/* ============================================================
   메인 컴포넌트
   ============================================================ */
export default function T17YogaWellness() {
  const rootRef = useRef(null)
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [openFaq, setOpenFaq] = useState(-1)

  /* 내비게이션 스크롤 상태 */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  /* 모바일 메뉴 열림 시 배경 스크롤 잠금 */
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  /* ESC 키로 메뉴 닫기 */
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') setMenuOpen(false)
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [])

  /* 스크롤 등장 애니메이션 (IntersectionObserver, cleanup 포함) */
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
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  /* 부드러운 앵커 스크롤 (고정 헤더 보정) */
  const goTo = (e, href) => {
    e.preventDefault()
    setMenuOpen(false)
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (href === '#t17-top') {
      window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' })
      return
    }
    const target = rootRef.current && rootRef.current.querySelector(href)
    if (!target) return
    const top = target.getBoundingClientRect().top + window.scrollY - 72
    window.scrollTo({ top, behavior: reduced ? 'auto' : 'smooth' })
  }

  return (
    <div className="t17" ref={rootRef} id="t17-top">
      <style>{CSS}</style>

      {/* ============================ 내비게이션 ============================ */}
      <header>
        <nav className={'nav' + (scrolled ? ' scrolled' : '')} aria-label="주요 메뉴">
          <div className="container nav-inner">
            <a href="#t17-top" className="brand" aria-label="숨결요가원 홈" onClick={(e) => goTo(e, '#t17-top')}>
              <BrandMark />
              <span className="brand-name">
                숨결요가원<small>SOOMGYEOL YOGA</small>
              </span>
            </a>
            <ul className={'nav-links' + (menuOpen ? ' open' : '')} id="t17-nav-links">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a href={link.href} onClick={(e) => goTo(e, link.href)}>
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a href="#t17-cta" className="nav-cta" onClick={(e) => goTo(e, '#t17-cta')}>
                  첫 체험 예약
                </a>
              </li>
            </ul>
            <button
              className="hamburger"
              aria-expanded={menuOpen}
              aria-controls="t17-nav-links"
              aria-label={menuOpen ? '메뉴 닫기' : '메뉴 열기'}
              onClick={() => setMenuOpen((v) => !v)}
            >
              <span></span>
              <span></span>
              <span></span>
            </button>
          </div>
        </nav>
      </header>

      <main>
        {/* ============================ 히어로 ============================ */}
        <section className="hero" aria-label="숨결요가원 소개">
          <div
            className="blob b-mist"
            style={{ width: 520, height: 520, top: -140, left: -160, animationDuration: '10s' }}
          ></div>
          <div
            className="blob b-sand"
            style={{ width: 340, height: 340, bottom: -100, left: '32%', animationDuration: '8s', animationDelay: '-3s', opacity: 0.7 }}
          ></div>
          <SvgBlob d={BLOB_A} fill="#DCE3D3" className="svg-blob drift" style={{ width: 200, top: '18%', right: '6%', opacity: 0.5 }} />

          <div className="container hero-grid">
            <div>
              <span className="hero-tag reveal">
                <span className="dot"></span>성수동 · 소수정예 요가 스튜디오
              </span>
              <h1 className="hero-title reveal" style={{ '--d': '.1s' }}>
                숨이 머무는 자리,
                <br />
                몸과 마음이 <em>고요해지는</em> 시간
              </h1>
              <p className="hero-desc reveal" style={{ '--d': '.2s' }}>
                숨결요가원은 한 클래스 최대 8명, 매트 사이의 넉넉한 간격을 지키는 소수정예 스튜디오입니다. 자세를 잘 만드는
                요가가 아니라, 내 몸의 호흡을 다시 듣는 요가를 안내합니다.
              </p>
              <div className="hero-actions reveal" style={{ '--d': '.3s' }}>
                <a href="#t17-cta" className="btn btn-primary" onClick={(e) => goTo(e, '#t17-cta')}>
                  첫 체험 예약하기
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                    <path d="M3 8H13M13 8L8.5 3.5M13 8L8.5 12.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </a>
                <a href="#t17-timetable" className="btn btn-ghost" onClick={(e) => goTo(e, '#t17-timetable')}>
                  주간 시간표 보기
                </a>
              </div>
              <div className="hero-meta reveal" style={{ '--d': '.4s' }}>
                <div className="m">
                  <strong>9년차</strong>
                  <span>2017년 개원</span>
                </div>
                <div className="m">
                  <strong>최대 8명</strong>
                  <span>클래스 정원</span>
                </div>
                <div className="m">
                  <strong>주 42회</strong>
                  <span>정규 클래스</span>
                </div>
              </div>
            </div>

            <div className="hero-visual reveal" style={{ '--d': '.25s' }}>
              {/* 후광 링 블롭 */}
              <svg className="hero-ring svg-blob breath" viewBox="0 0 500 500" aria-hidden="true">
                <path
                  fill="#E2D8C3"
                  d="M411,285Q397,320,375.5,350Q354,380,320,396.5Q286,413,249,417.5Q212,422,177,409.5Q142,397,113.5,373.5Q85,350,70,315.5Q55,281,57,244.5Q59,208,74.5,175.5Q90,143,115,118.5Q140,94,172.5,80Q205,66,241,66.5Q277,67,310.5,80.5Q344,94,370,119.5Q396,145,410.5,177.5Q425,210,411,285Z"
                />
                <path
                  fill="#F7F3EA"
                  d="M373,272Q362,304,341.5,330Q321,356,290,368.5Q259,381,226.5,378.5Q194,376,164,362Q134,348,113.5,321.5Q93,295,88.5,261.5Q84,228,95,196.5Q106,165,128.5,141Q151,117,181.5,104Q212,91,244.5,94Q277,97,306,111.5Q335,126,355.5,151.5Q376,177,380,208.5Q384,240,373,272Z"
                />
              </svg>
              {/* 명상 실루엣 (가부좌) */}
              <svg className="hero-figure" viewBox="0 0 440 440" fill="none" role="img" aria-label="가부좌 자세로 명상하는 사람의 실루엣">
                <ellipse cx="220" cy="366" rx="128" ry="16" fill="#5C6B4F" opacity=".14" />
                {/* 연꽃 방석 */}
                <path
                  d="M116 344C138 326 176 316 220 316C264 316 302 326 324 344C330 350 327 360 318 360H122C113 360 110 350 116 344Z"
                  fill="#8A9A7B"
                />
                <path d="M138 344C156 333 186 327 220 327C254 327 284 333 302 344" stroke="#F7F3EA" strokeWidth="3" strokeLinecap="round" opacity=".5" />
                {/* 인체 실루엣 */}
                <g fill="#3B4633">
                  <circle cx="220" cy="128" r="30" />
                  <path d="M220 158C196 160 180 176 174 200C168 226 168 254 172 272H268C272 254 272 226 266 200C260 176 244 160 220 158Z" />
                  <path d="M180 190C160 200 144 224 138 252C135 266 138 278 148 284C154 288 162 286 165 279C170 266 178 252 190 244L180 190Z" />
                  <path d="M260 190C280 200 296 224 302 252C305 266 302 278 292 284C286 288 278 286 275 279C270 266 262 252 250 244L260 190Z" />
                  <path d="M220 262C176 262 138 276 124 296C114 310 120 322 136 324C160 327 190 328 220 328C250 328 280 327 304 324C320 322 326 310 316 296C302 276 264 262 220 262Z" />
                  <path d="M150 300C170 288 194 282 220 282C246 282 270 288 290 300" stroke="#F7F3EA" strokeWidth="4" strokeLinecap="round" fill="none" opacity=".35" />
                  <circle cx="152" cy="285" r="10" />
                  <circle cx="288" cy="285" r="10" />
                </g>
                {/* 머리 위 잎 장식 */}
                <g opacity=".9">
                  <path d="M220 66C226 54 226 44 220 34C214 44 214 54 220 66Z" fill="#8A9A7B" />
                  <path d="M204 74C204 62 199 53 189 48C187 60 192 69 204 74Z" fill="#AEBCA0" />
                  <path d="M236 74C236 62 241 53 251 48C253 60 248 69 236 74Z" fill="#AEBCA0" />
                </g>
                {/* 호흡 파동 */}
                <g stroke="#8A9A7B" strokeWidth="2" strokeLinecap="round" fill="none" opacity=".45">
                  <path d="M96 176C88 190 84 206 84 222" />
                  <path d="M344 176C352 190 356 206 356 222" />
                  <path d="M74 160C62 180 56 202 56 226" opacity=".6" />
                  <path d="M366 160C378 180 384 202 384 226" opacity=".6" />
                </g>
              </svg>
            </div>
          </div>
        </section>

        {/* ============================ 철학 인용 ============================ */}
        <section className="philosophy" aria-label="수련 철학">
          <SvgBlob d={BLOB_B} fill="#EDE6D6" className="svg-blob breath" style={{ width: 260, left: -90, top: '10%', opacity: 0.5 }} />
          <div className="container">
            <div className="phil-quote reveal">
              <svg className="lotus" viewBox="0 0 52 40" fill="none" aria-hidden="true">
                <path d="M26 38C20 32 17 24 17 14C17 9 20 3 26 0C32 3 35 9 35 14C35 24 32 32 26 38Z" fill="#8A9A7B" />
                <path d="M26 38C16 36 8 30 4 20C10 17 18 18 24 24" fill="#AEBCA0" />
                <path d="M26 38C36 36 44 30 48 20C42 17 34 18 28 24" fill="#AEBCA0" />
              </svg>
              <blockquote>
                “요가는 잘 하는 것이 아니라,
                <br />
                지금의 나를 있는 그대로 만나는 일입니다.”
              </blockquote>
              <cite>숨결요가원 원장 · 김서안</cite>
            </div>
          </div>
        </section>

        {/* ============================ 클래스 소개 ============================ */}
        <section className="classes" id="t17-classes" aria-label="클래스 소개">
          <div className="blob b-mist" style={{ width: 380, height: 380, top: -120, right: -140, animationDuration: '9s', opacity: 0.6 }}></div>
          <div className="container">
            <div className="sec-head reveal">
              <span className="eyebrow">Classes</span>
              <h2 className="sec-title">
                몸의 속도에 맞춘
                <br />네 갈래의 수련
              </h2>
              <p className="sec-desc">
                처음 매트에 서는 분부터 오랜 수련자까지, 오늘의 몸 상태에 맞는 클래스를 고를 수 있도록 네 가지 결로 나누어
                안내합니다.
              </p>
            </div>

            <div className="class-grid">
              {CLASSES.map((cls, i) => (
                <article className="class-card reveal" style={{ '--d': `${i * 0.07}s` }} key={cls.name}>
                  <SvgBlob d={BLOB_A} fill={cls.blobFill} className="card-blob" />
                  <div className="class-icon">{cls.icon}</div>
                  <h3>{cls.name}</h3>
                  <span className="class-lv">{cls.level}</span>
                  <p>{cls.desc}</p>
                  <div className="class-info">
                    {cls.info.map((item) => (
                      <span key={item}>{item}</span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ============================ 주간 시간표 ============================ */}
        <section className="timetable" id="t17-timetable" aria-label="주간 클래스 시간표">
          <div className="blob b-sand" style={{ width: 300, height: 300, bottom: -80, left: -110, animationDuration: '7s', opacity: 0.7 }}></div>
          <div className="container">
            <div className="sec-head reveal">
              <span className="eyebrow">Weekly Schedule</span>
              <h2 className="sec-title">이번 주, 매트 위의 시간</h2>
              <p className="sec-desc">
                모든 클래스는 예약제로 운영됩니다. 네이버 예약 또는 전화로 수업 시작 2시간 전까지 신청해 주세요. 일요일은
                쉽니다.
              </p>
            </div>

            <p className="tt-hint" aria-hidden="true">
              <svg width="18" height="12" viewBox="0 0 18 12" fill="none">
                <path d="M1 6H16M16 6L11.5 1.5M16 6L11.5 10.5" stroke="#5C6B4F" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              옆으로 밀어 전체 시간표를 확인하세요
            </p>

            <div className="tt-scroll reveal" role="region" aria-label="요일별 시간표 (가로 스크롤 가능)" tabIndex={0}>
              <table className="tt">
                <thead>
                  <tr>
                    <th className="time-col" scope="col">
                      TIME
                    </th>
                    {['월', '화', '수', '목', '금', '토'].map((day) => (
                      <th scope="col" key={day}>
                        {day}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {TIMETABLE.map((row) => (
                    <tr key={row.time}>
                      <td className="time">{row.time}</td>
                      {row.cells.map((cell, ci) =>
                        cell ? (
                          <td className={'c-' + cell.t} key={ci}>
                            <span className="slot">
                              <b>{cell.b}</b>
                              <i>{cell.i}</i>
                            </span>
                          </td>
                        ) : (
                          <td className="off" aria-label="수업 없음" key={ci}></td>
                        )
                      )}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="tt-legend reveal">
              {TT_LEGEND.map((lg) => (
                <span key={lg.label}>
                  <i style={{ background: lg.color }}></i>
                  {lg.label}
                </span>
              ))}
            </div>
            <p className="tt-note reveal">
              * 공휴일은 특별 시간표로 운영되며, 매월 마지막 주 토요일에는 3시간 심화 워크숍이 열립니다.
            </p>
          </div>
        </section>

        {/* ============================ 강사 소개 ============================ */}
        <section className="teachers" id="t17-teachers" aria-label="강사 소개">
          <SvgBlob d={BLOB_C} fill="#F7F3EA" className="svg-blob breath" style={{ width: 320, right: -120, top: -60, opacity: 0.6 }} />
          <div className="container">
            <div className="sec-head center reveal">
              <span className="eyebrow">Teachers</span>
              <h2 className="sec-title">오래 수련한 사람의 다정함</h2>
              <p className="sec-desc">
                숨결의 강사진은 모두 국제 요가 지도자 자격과 5년 이상의 지도 경력을 갖추고, 매년 해외 수련과 해부학 보수
                교육을 이어가고 있습니다.
              </p>
            </div>

            <div className="teacher-grid">
              {TEACHERS.map((t, i) => (
                <article className="teacher-card reveal" style={{ '--d': `${i * 0.12}s` }} key={t.name}>
                  <div className="t-avatar">{t.avatar}</div>
                  <h3>{t.name}</h3>
                  <span className="t-role">{t.role}</span>
                  <p>{t.quote}</p>
                  <ul className="t-certs">
                    {t.certs.map((c) => (
                      <li key={c}>{c}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ============================ 수치 + 후기 ============================ */}
        <section className="proof" id="t17-proof" aria-label="수련생 후기와 성과">
          <div className="blob b-mist" style={{ width: 420, height: 420, top: '30%', right: -160, animationDuration: '10s', opacity: 0.55 }}></div>
          <div className="container">
            <div className="sec-head center reveal">
              <span className="eyebrow">Voices</span>
              <h2 className="sec-title">먼저 다녀간 사람들의 숨</h2>
            </div>

            <div className="stats">
              {STATS.map((s, i) => (
                <div className="stat reveal" style={{ '--d': `${i * 0.08}s` }} key={s.label}>
                  <b>
                    <CountUp target={s.target} decimal={s.decimal} />
                    {s.unit && <span className="unit">{s.unit}</span>}
                  </b>
                  <span>{s.label}</span>
                </div>
              ))}
            </div>

            <div className="review-grid">
              {REVIEWS.map((rv, i) => (
                <article className="review reveal" style={{ '--d': `${i * 0.12}s` }} key={rv.name}>
                  <div className="stars" aria-label="별점 5점 만점에 5점">
                    <Star />
                    <Star />
                    <Star />
                    <Star />
                    <Star />
                  </div>
                  <p>{rv.text}</p>
                  <div className="reviewer">
                    <svg className="rv-face" viewBox="0 0 44 44" aria-hidden="true">
                      <path fill={rv.faceBg} d="M22 2C33 2 42 11 42 22C42 33 33 42 22 42C11 42 2 33 2 22C2 11 11 2 22 2Z" />
                      <circle cx="22" cy="17" r="7" fill={rv.faceInk} />
                      <path
                        d="M22 26C15 27 11 31 10 37C13.5 40 17.5 42 22 42C26.5 42 30.5 40 34 37C33 31 29 27 22 26Z"
                        fill={rv.faceInk}
                      />
                    </svg>
                    <div>
                      <b>{rv.name}</b>
                      <span>{rv.tag}</span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ============================ 멤버십 / 가격 ============================ */}
        <section className="pricing" id="t17-pricing" aria-label="수강권 안내">
          <div className="blob b-mist" style={{ width: 360, height: 360, bottom: -120, right: -120, animationDuration: '8s', opacity: 0.6 }}></div>
          <div className="container">
            <div className="sec-head center reveal">
              <span className="eyebrow">Membership</span>
              <h2 className="sec-title">부담 없이 시작하는 수련</h2>
              <p className="sec-desc">
                모든 수강권은 등록일 기준이며, 여행·출장 시 최대 14일까지 무료로 정지할 수 있습니다. 장기권은 무이자 분할
                결제가 가능합니다.
              </p>
            </div>

            <div className="price-grid">
              {PLANS.map((plan, i) => (
                <article className={'price-card reveal' + (plan.featured ? ' featured' : '')} style={{ '--d': `${i * 0.12}s` }} key={plan.name}>
                  {plan.badge && <span className="price-badge">{plan.badge}</span>}
                  <h3>{plan.name}</h3>
                  <p className="p-sub">{plan.sub}</p>
                  <div className="price-value">
                    {plan.price}
                    <span className="won">원</span>
                  </div>
                  <p className="price-per">{plan.per}</p>
                  <ul className="price-feats">
                    {plan.feats.map((f) => (
                      <li key={f}>
                        <Check light={plan.featured} />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <a
                    href="#t17-cta"
                    className={'btn ' + (plan.featured ? 'btn-primary' : 'btn-ghost')}
                    onClick={(e) => goTo(e, '#t17-cta')}
                  >
                    {plan.cta}
                  </a>
                </article>
              ))}
            </div>

            <p className="price-note reveal">
              1:1 개인 레슨(테라피·산전산후)은 회당 80,000원, 4회권 300,000원입니다. 전화로 문의해 주세요.
            </p>
          </div>
        </section>

        {/* ============================ 위치 · 운영시간 ============================ */}
        <section className="visit" id="t17-visit" aria-label="위치 및 운영시간">
          <div className="blob b-sand" style={{ width: 280, height: 280, top: -60, left: -100, animationDuration: '9s', opacity: 0.6 }}></div>
          <div className="container visit-grid">
            <div className="reveal">
              <div className="sec-head" style={{ marginBottom: 0 }}>
                <span className="eyebrow">Visit Us</span>
                <h2 className="sec-title">
                  골목 안쪽,
                  <br />
                  조용한 3층입니다
                </h2>
              </div>
              <ul className="visit-list">
                {VISIT_ITEMS.map((item) => (
                  <li className="visit-item" key={item.title}>
                    <span className="v-ic">{item.icon}</span>
                    <div>
                      <h4>{item.title}</h4>
                      <p>
                        {item.main}
                        <small>{item.sub}</small>
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="visit-map reveal" style={{ '--d': '.15s' }} role="img" aria-label="성수역과 서울숲역 사이에 위치한 숨결요가원 약도">
              <svg viewBox="0 0 480 408" fill="none" aria-hidden="true">
                <rect width="480" height="408" fill="#E9EEE0" />
                {/* 도로 */}
                <path d="M0 120 H480" stroke="#F7F3EA" strokeWidth="26" />
                <path d="M0 268 H480" stroke="#F7F3EA" strokeWidth="20" />
                <path d="M120 0 V408" stroke="#F7F3EA" strokeWidth="22" />
                <path d="M330 0 V408" stroke="#F7F3EA" strokeWidth="18" />
                <path d="M0 120 H480" stroke="#D8CFA9" strokeWidth="2" strokeDasharray="10 12" />
                {/* 공원 (서울숲) */}
                <path
                  d="M20 300C20 284 36 274 56 274C80 274 96 288 96 306C96 326 76 338 52 336C32 334 20 318 20 300Z"
                  fill="#AEBCA0"
                />
                <circle cx="44" cy="298" r="9" fill="#8A9A7B" />
                <circle cx="66" cy="292" r="11" fill="#8A9A7B" />
                <circle cx="62" cy="314" r="8" fill="#8A9A7B" />
                {/* 건물들 */}
                <rect x="150" y="30" width="52" height="52" rx="8" fill="#DED4BC" />
                <rect x="222" y="42" width="66" height="40" rx="8" fill="#E6DCC6" />
                <rect x="360" y="26" width="60" height="56" rx="8" fill="#DED4BC" />
                <rect x="150" y="150" width="44" height="80" rx="8" fill="#E6DCC6" />
                <rect x="360" y="150" width="72" height="52" rx="8" fill="#DED4BC" />
                <rect x="150" y="300" width="60" height="60" rx="8" fill="#E6DCC6" />
                <rect x="360" y="296" width="52" height="72" rx="8" fill="#DED4BC" />
                {/* 역 마커 */}
                <g>
                  <circle cx="120" cy="120" r="13" fill="#F7F3EA" stroke="#5C6B4F" strokeWidth="3" />
                  <text x="120" y="98" textAnchor="middle" fontFamily="Pretendard Variable,sans-serif" fontSize="13" fontWeight="600" fill="#3B4633">
                    성수역 3번 출구
                  </text>
                </g>
                <g>
                  <circle cx="120" cy="268" r="11" fill="#F7F3EA" stroke="#5C6B4F" strokeWidth="3" />
                  <text x="120" y="246" textAnchor="middle" fontFamily="Pretendard Variable,sans-serif" fontSize="12" fontWeight="600" fill="#3B4633">
                    서울숲역
                  </text>
                </g>
                {/* 경로 점선 */}
                <path d="M133 124 C190 140 220 160 244 186" stroke="#C08552" strokeWidth="3" strokeDasharray="2 9" strokeLinecap="round" />
                {/* 스튜디오 핀 */}
                <g>
                  <circle cx="252" cy="210" r="34" fill="#8A9A7B" opacity=".25">
                    <animate attributeName="r" values="30;40;30" dur="4s" repeatCount="indefinite" />
                    <animate attributeName="opacity" values=".3;.1;.3" dur="4s" repeatCount="indefinite" />
                  </circle>
                  <path
                    d="M252 236C252 236 274 216 274 200C274 187 264 178 252 178C240 178 230 187 230 200C230 216 252 236 252 236Z"
                    fill="#5C6B4F"
                  />
                  <path
                    d="M252 208C256 204 258 199 258 194C258 191 256 187 252 185C248 187 246 191 246 194C246 199 248 204 252 208Z"
                    fill="#F7F3EA"
                  />
                  <text x="252" y="262" textAnchor="middle" fontFamily="Gowun Batang,serif" fontSize="17" fontWeight="700" fill="#3B4633">
                    숨결요가원 3F
                  </text>
                </g>
                <text x="52" y="356" textAnchor="middle" fontFamily="Pretendard Variable,sans-serif" fontSize="12" fontWeight="600" fill="#4E5747">
                  서울숲
                </text>
              </svg>
            </div>
          </div>
        </section>

        {/* ============================ FAQ ============================ */}
        <section className="faq" id="t17-faq" aria-label="자주 묻는 질문">
          <SvgBlob d={BLOB_D} fill="#F7F3EA" className="svg-blob drift" style={{ width: 220, left: -70, bottom: '6%', opacity: 0.5 }} />
          <div className="container">
            <div className="sec-head center reveal">
              <span className="eyebrow">FAQ</span>
              <h2 className="sec-title">자주 묻는 질문</h2>
            </div>

            <div className="faq-list">
              {FAQS.map((item, i) => (
                <div className={'faq-item reveal' + (openFaq === i ? ' open' : '')} style={{ '--d': `${i * 0.06}s` }} key={item.q}>
                  <button
                    className="faq-q"
                    aria-expanded={openFaq === i}
                    onClick={() => setOpenFaq((cur) => (cur === i ? -1 : i))}
                  >
                    {item.q}
                    <span className="fx">
                      <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                        <path d="M6 1V11M1 6H11" stroke="#5C6B4F" strokeWidth="1.8" strokeLinecap="round" />
                      </svg>
                    </span>
                  </button>
                  <div className="faq-a">
                    <div className="faq-a-inner">
                      <p>{item.a}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ============================ CTA ============================ */}
        <section className="cta" id="t17-cta" aria-label="체험 예약 안내">
          <div className="container">
            <div className="cta-box reveal">
              <div className="blob b-mist" style={{ width: 400, height: 400, top: -140, right: -120, animationDuration: '10s' }}></div>
              <div className="blob b-sand" style={{ width: 300, height: 300, bottom: -120, left: -80, animationDuration: '8s', animationDelay: '-4s' }}></div>
              <h2>
                오늘의 몸으로 오세요.
                <br />
                그거면 충분합니다.
              </h2>
              <p className="cta-desc">첫 체험 15,000원, 당일 등록 시 전액 환급. 매트도 수건도 준비되어 있으니 몸만 오시면 됩니다.</p>
              <div className="cta-actions">
                <a href="tel:0264041108" className="btn btn-primary">
                  02-6404-1108 전화 예약
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                    <path
                      d="M3 3H6L7.5 6.5L5.8 7.6C6.6 9.4 8 10.8 9.8 11.6L11 10L14.5 11.5V14C14.5 14.6 14 15 13.5 15C7.7 14.6 2.8 9.7 2.4 4C2.4 3.4 2.9 3 3 3Z"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinejoin="round"
                    />
                  </svg>
                </a>
                <a href="#t17-visit" className="btn btn-ghost" onClick={(e) => goTo(e, '#t17-visit')}>
                  오시는 길 확인
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* ============================ 푸터 ============================ */}
      <footer className="footer">
        <SvgBlob d={BLOB_A} fill="#F7F3EA" className="svg-blob breath" style={{ width: 340, right: -120, bottom: -140, opacity: 0.06 }} />
        <div className="container">
          <div className="footer-grid">
            <div>
              <a href="#t17-top" className="brand" aria-label="숨결요가원 홈" onClick={(e) => goTo(e, '#t17-top')}>
                <BrandMark inner="#2E3529" ground="#AEBCA0" />
                <span className="brand-name">
                  숨결요가원<small>SOOMGYEOL YOGA</small>
                </span>
              </a>
              <p className="footer-about">
                2017년 성수동 골목에 문을 연 소수정예 요가·명상 스튜디오. 잘하는 요가보다 오래 가는 수련을 안내합니다.
              </p>
            </div>
            <div className="footer-col">
              <h4>STUDIO</h4>
              <ul>
                <li>
                  <a href="#t17-classes" onClick={(e) => goTo(e, '#t17-classes')}>클래스 소개</a>
                </li>
                <li>
                  <a href="#t17-timetable" onClick={(e) => goTo(e, '#t17-timetable')}>주간 시간표</a>
                </li>
                <li>
                  <a href="#t17-teachers" onClick={(e) => goTo(e, '#t17-teachers')}>강사진</a>
                </li>
                <li>
                  <a href="#t17-pricing" onClick={(e) => goTo(e, '#t17-pricing')}>수강권 안내</a>
                </li>
              </ul>
            </div>
            <div className="footer-col">
              <h4>SUPPORT</h4>
              <ul>
                <li>
                  <a href="#t17-faq" onClick={(e) => goTo(e, '#t17-faq')}>자주 묻는 질문</a>
                </li>
                <li>
                  <a href="#t17-visit" onClick={(e) => goTo(e, '#t17-visit')}>오시는 길</a>
                </li>
                <li>
                  <a href="#t17-cta" onClick={(e) => goTo(e, '#t17-cta')}>체험 예약</a>
                </li>
                <li>
                  <a href="#t17-top" onClick={(e) => goTo(e, '#t17-top')}>개인 레슨 문의</a>
                </li>
              </ul>
            </div>
            <div className="footer-col">
              <h4>CONTACT</h4>
              <p>서울 성동구 연무장길 47, 3층</p>
              <p>02-6404-1108</p>
              <p>soomgyeol@studio.kr</p>
              <p>평일 06:30–22:00 · 토 09:00–18:00</p>
            </div>
          </div>
          <div className="footer-bottom">
            <span>© 2026 숨결요가원 SOOMGYEOL YOGA. All rights reserved.</span>
            <span>사업자등록번호 214-88-73021 · 대표 김서안</span>
          </div>
        </div>
      </footer>
    </div>
  )
}
