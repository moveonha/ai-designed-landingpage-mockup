// ============================================================
// 템플릿: T05DevTool | 용도: 개발자 도구(API 플랫폼) 랜딩페이지 | 메인 컬러: #0a0a0f 다크 + #a3e635 라임 그린
// ============================================================
import { useState, useEffect, useRef } from 'react';

export const meta = {
  id: '05',
  name: '개발자 API 플랫폼',
  brand: '라임스택 LimeStack',
  category: '개발자·도구',
  color: 'linear-gradient(135deg,#0a0a0f 0%,#1a2e05 55%,#a3e635 130%)',
  concept: '다크 테마 + 모노스페이스, 터미널 타이핑 히어로와 라임 그린 액센트의 API 플랫폼 랜딩',
};

/* ==========================================================
   터미널 타이핑 스크립트 (토큰: [클래스, 텍스트])
========================================================== */
const SCRIPT = [
  [['tk-lime', '$ '], ['tk-plain', 'npm i @limestack/sdk']],
  [['tk-cm', '✓ added 1 package in 1.2s — 의존성 0개, 진심입니다']],
  [],
  [['tk-key', 'import'], ['tk-punc', ' { '], ['tk-plain', 'LimeStack'], ['tk-punc', ' } '], ['tk-key', 'from'], ['tk-str', " '@limestack/sdk'"], ['tk-punc', ';']],
  [],
  [['tk-key', 'const'], ['tk-plain', ' lime '], ['tk-punc', '= '], ['tk-key', 'new'], ['tk-fn', ' LimeStack'], ['tk-punc', '('], ['tk-plain', 'env'], ['tk-punc', '.'], ['tk-plain', 'LIMESTACK_KEY'], ['tk-punc', ');']],
  [['tk-key', 'const'], ['tk-plain', ' pay '], ['tk-punc', '= '], ['tk-key', 'await'], ['tk-plain', ' lime'], ['tk-punc', '.'], ['tk-plain', 'payments'], ['tk-punc', '.'], ['tk-fn', 'create'], ['tk-punc', '({']],
  [['tk-plain', '  '], ['tk-key', 'provider'], ['tk-punc', ': '], ['tk-str', "'tosspay'"], ['tk-punc', ','], ['tk-cm', '   // PG 교체 = 문자열 교체']],
  [['tk-plain', '  '], ['tk-key', 'amount'], ['tk-punc', ':   '], ['tk-num', '42_000'], ['tk-punc', ',']],
  [['tk-plain', '  '], ['tk-key', 'orderName'], ['tk-punc', ': '], ['tk-str', "'프로 플랜 (연간)'"], ['tk-punc', ',']],
  [['tk-punc', '});']],
  [],
  [['tk-lime', '$ '], ['tk-plain', 'node payment.ts']],
  [['tk-ok', '✓ 201 Created'], ['tk-plain', '  pay_01HXQ4K9ZR'], ['tk-cm', '  (38ms)']],
  [['tk-ok', '✓ checkout_url'], ['tk-plain', ' → https://pay.limestack.dev/c/01HX…']],
];

// 전체 타이핑 단위 수 계산 (빈 줄 = 1단위, 글자 = 1단위)
const TOTAL_UNITS = SCRIPT.reduce(
  (sum, line) => sum + (line.length === 0 ? 1 : line.reduce((s, [, t]) => s + t.length, 0)),
  0
);

// n번째 단위가 속한 토큰의 클래스 반환 (타이핑 속도 조절용)
function classAt(n) {
  let acc = 0;
  for (const line of SCRIPT) {
    if (line.length === 0) {
      acc += 1;
      if (n <= acc) return 'tk-plain';
      continue;
    }
    for (const [cls, text] of line) {
      acc += text.length;
      if (n <= acc) return cls;
    }
  }
  return 'tk-plain';
}

// count 단위까지 타이핑된 상태의 라인 배열 렌더
function renderTyped(count) {
  const out = [];
  let budget = count;
  for (let li = 0; li < SCRIPT.length; li++) {
    if (budget <= 0) break;
    const line = SCRIPT[li];
    if (line.length === 0) {
      budget -= 1;
      out.push(<span className="ln" key={li}>{' '}</span>);
      continue;
    }
    const tokens = [];
    for (let ti = 0; ti < line.length && budget > 0; ti++) {
      const [cls, text] = line[ti];
      const take = Math.min(text.length, budget);
      budget -= take;
      tokens.push(<span className={cls} key={ti}>{text.slice(0, take)}</span>);
    }
    out.push(<span className="ln" key={li}>{tokens}</span>);
  }
  return out;
}

/* ==========================================================
   SDK 코드 탭 콘텐츠 (정적 구문 강조 HTML)
========================================================== */
const CODE_NODE = `<pre><code><span class="tk-key">import</span> <span class="tk-punc">{</span> <span class="tk-plain">LimeStack</span> <span class="tk-punc">}</span> <span class="tk-key">from</span> <span class="tk-str">'@limestack/sdk'</span><span class="tk-punc">;</span>

<span class="tk-key">const</span> <span class="tk-plain">lime</span> <span class="tk-punc">=</span> <span class="tk-key">new</span> <span class="tk-fn">LimeStack</span><span class="tk-punc">(</span><span class="tk-plain">process</span><span class="tk-punc">.</span><span class="tk-plain">env</span><span class="tk-punc">.</span><span class="tk-plain">LIMESTACK_KEY</span><span class="tk-punc">);</span>

<span class="tk-key">const</span> <span class="tk-plain">payment</span> <span class="tk-punc">=</span> <span class="tk-key">await</span> <span class="tk-plain">lime</span><span class="tk-punc">.</span><span class="tk-plain">payments</span><span class="tk-punc">.</span><span class="tk-fn">create</span><span class="tk-punc">({</span>
  <span class="tk-key">provider</span><span class="tk-punc">:</span> <span class="tk-str">'tosspay'</span><span class="tk-punc">,</span>
  <span class="tk-key">amount</span><span class="tk-punc">:</span>   <span class="tk-num">42_000</span><span class="tk-punc">,</span>
  <span class="tk-key">orderName</span><span class="tk-punc">:</span> <span class="tk-str">'프로 플랜 (연간)'</span><span class="tk-punc">,</span>
  <span class="tk-key">customer</span><span class="tk-punc">:</span> <span class="tk-punc">{</span> <span class="tk-key">id</span><span class="tk-punc">:</span> <span class="tk-str">'usr_8f2k'</span> <span class="tk-punc">},</span>
<span class="tk-punc">});</span>

<span class="tk-plain">console</span><span class="tk-punc">.</span><span class="tk-fn">log</span><span class="tk-punc">(</span><span class="tk-plain">payment</span><span class="tk-punc">.</span><span class="tk-plain">checkoutUrl</span><span class="tk-punc">);</span> <span class="tk-cm">// 끝. 진짜 끝.</span></code></pre>`;

const CODE_PY = `<pre><code><span class="tk-key">import</span> <span class="tk-plain">limestack</span>

<span class="tk-plain">lime</span> <span class="tk-punc">=</span> <span class="tk-plain">limestack</span><span class="tk-punc">.</span><span class="tk-fn">Client</span><span class="tk-punc">()</span>  <span class="tk-cm"># LIMESTACK_KEY 자동 탐지</span>

<span class="tk-plain">payment</span> <span class="tk-punc">=</span> <span class="tk-plain">lime</span><span class="tk-punc">.</span><span class="tk-plain">payments</span><span class="tk-punc">.</span><span class="tk-fn">create</span><span class="tk-punc">(</span>
    <span class="tk-key">provider</span><span class="tk-punc">=</span><span class="tk-str">"tosspay"</span><span class="tk-punc">,</span>
    <span class="tk-key">amount</span><span class="tk-punc">=</span><span class="tk-num">42_000</span><span class="tk-punc">,</span>
    <span class="tk-key">order_name</span><span class="tk-punc">=</span><span class="tk-str">"프로 플랜 (연간)"</span><span class="tk-punc">,</span>
    <span class="tk-key">customer</span><span class="tk-punc">=</span><span class="tk-punc">{</span><span class="tk-str">"id"</span><span class="tk-punc">:</span> <span class="tk-str">"usr_8f2k"</span><span class="tk-punc">},</span>
<span class="tk-punc">)</span>

<span class="tk-fn">print</span><span class="tk-punc">(</span><span class="tk-plain">payment</span><span class="tk-punc">.</span><span class="tk-plain">checkout_url</span><span class="tk-punc">)</span>  <span class="tk-cm"># 타입 힌트 100% 커버리지</span></code></pre>`;

const CODE_GO = `<pre><code><span class="tk-plain">lime</span> <span class="tk-punc">:=</span> <span class="tk-plain">limestack</span><span class="tk-punc">.</span><span class="tk-fn">New</span><span class="tk-punc">(</span><span class="tk-plain">os</span><span class="tk-punc">.</span><span class="tk-fn">Getenv</span><span class="tk-punc">(</span><span class="tk-str">"LIMESTACK_KEY"</span><span class="tk-punc">))</span>

<span class="tk-plain">payment</span><span class="tk-punc">,</span> <span class="tk-plain">err</span> <span class="tk-punc">:=</span> <span class="tk-plain">lime</span><span class="tk-punc">.</span><span class="tk-plain">Payments</span><span class="tk-punc">.</span><span class="tk-fn">Create</span><span class="tk-punc">(</span><span class="tk-plain">ctx</span><span class="tk-punc">,</span> <span class="tk-punc">&amp;</span><span class="tk-plain">limestack</span><span class="tk-punc">.</span><span class="tk-plain">PaymentParams</span><span class="tk-punc">{</span>
    <span class="tk-key">Provider</span><span class="tk-punc">:</span>  <span class="tk-str">"tosspay"</span><span class="tk-punc">,</span>
    <span class="tk-key">Amount</span><span class="tk-punc">:</span>    <span class="tk-num">42000</span><span class="tk-punc">,</span>
    <span class="tk-key">OrderName</span><span class="tk-punc">:</span> <span class="tk-str">"프로 플랜 (연간)"</span><span class="tk-punc">,</span>
    <span class="tk-key">Customer</span><span class="tk-punc">:</span>  <span class="tk-punc">&amp;</span><span class="tk-plain">limestack</span><span class="tk-punc">.</span><span class="tk-plain">Customer</span><span class="tk-punc">{</span><span class="tk-key">ID</span><span class="tk-punc">:</span> <span class="tk-str">"usr_8f2k"</span><span class="tk-punc">},</span>
<span class="tk-punc">})</span>
<span class="tk-key">if</span> <span class="tk-plain">err</span> <span class="tk-punc">!=</span> <span class="tk-key">nil</span> <span class="tk-punc">{</span> <span class="tk-plain">log</span><span class="tk-punc">.</span><span class="tk-fn">Fatal</span><span class="tk-punc">(</span><span class="tk-plain">err</span><span class="tk-punc">)</span> <span class="tk-punc">}</span> <span class="tk-cm">// 에러도 구조화되어 옵니다</span>

<span class="tk-plain">fmt</span><span class="tk-punc">.</span><span class="tk-fn">Println</span><span class="tk-punc">(</span><span class="tk-plain">payment</span><span class="tk-punc">.</span><span class="tk-plain">CheckoutURL</span><span class="tk-punc">)</span></code></pre>`;

const CODE_RESP = `<span class="resp-badge">201 Created · 38ms</span><pre><code><span class="tk-punc">{</span>
  <span class="tk-key">"id"</span><span class="tk-punc">:</span> <span class="tk-str">"pay_01HXQ4K9ZR"</span><span class="tk-punc">,</span>
  <span class="tk-key">"status"</span><span class="tk-punc">:</span> <span class="tk-str">"ready"</span><span class="tk-punc">,</span>
  <span class="tk-key">"provider"</span><span class="tk-punc">:</span> <span class="tk-str">"tosspay"</span><span class="tk-punc">,</span>
  <span class="tk-key">"amount"</span><span class="tk-punc">:</span> <span class="tk-num">42000</span><span class="tk-punc">,</span>
  <span class="tk-key">"currency"</span><span class="tk-punc">:</span> <span class="tk-str">"KRW"</span><span class="tk-punc">,</span>
  <span class="tk-key">"checkout_url"</span><span class="tk-punc">:</span> <span class="tk-str">"https://pay.limestack.dev/c/01HXQ4K9ZR"</span><span class="tk-punc">,</span>
  <span class="tk-key">"expires_at"</span><span class="tk-punc">:</span> <span class="tk-str">"2026-07-08T15:30:00+09:00"</span><span class="tk-punc">,</span>
  <span class="tk-key">"_links"</span><span class="tk-punc">:</span> <span class="tk-punc">{</span>
    <span class="tk-key">"cancel"</span><span class="tk-punc">:</span> <span class="tk-str">"/v3/payments/pay_01HXQ4K9ZR/cancel"</span>
  <span class="tk-punc">}</span>
<span class="tk-punc">}</span></code></pre>`;

const SDK_TABS = [
  { id: 'node', label: 'Node.js', html: CODE_NODE },
  { id: 'py', label: 'Python', html: CODE_PY },
  { id: 'go', label: 'Go', html: CODE_GO },
  { id: 'resp', label: '응답 JSON', html: CODE_RESP },
];

/* ==========================================================
   콘텐츠 데이터
========================================================== */
const FEATURES = [
  {
    icon: <svg viewBox="0 0 24 24" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="16 18 22 12 16 6" /><polyline points="8 6 2 12 8 18" /></svg>,
    title: '하나의 인터페이스, 27개 프로바이더',
    desc: 'KG이니시스, 토스, 나이스, 카카오·네이버페이까지 전부 같은 함수 시그니처로 호출합니다. PG를 갈아타도 코드 변경은 문자열 하나뿐입니다.',
    snippet: `<span class="tk-key">provider</span><span class="tk-punc">:</span> <span class="tk-str">'tosspay'</span> <span class="tk-cm">// ← 이거 하나 바꾸면 이관 끝</span>`,
  },
  {
    icon: <svg viewBox="0 0 24 24" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" /></svg>,
    title: '웹훅, 이제 안 놓칩니다',
    desc: '지수 백오프 재시도, 서명 검증, 순서 보장, 리플레이 콘솔까지 기본 제공. 새벽 3시에 "입금 확인이 안 돼요" CS 받고 일어나는 일은 없게 해드립니다.',
    snippet: `<span class="tk-lime">✓</span> retry 5/5 · signature verified · <span class="tk-key">idempotency-key</span> dedup`,
  },
  {
    icon: <svg viewBox="0 0 24 24" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></svg>,
    title: '샌드박스가 진짜 같습니다',
    desc: '실패 케이스 시뮬레이터로 한도 초과, 도난 카드, 타임아웃을 마음껏 재현하세요. 운영에서 처음 만나는 에러를 개발 단계에서 미리 겪게 합니다.',
    snippet: `$ limestack sandbox <span class="tk-key">--fail</span> <span class="tk-str">card_stolen</span> <span class="tk-cm"># 도난 카드 시나리오 주입</span>`,
  },
  {
    icon: <svg viewBox="0 0 24 24" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="20" x2="18" y2="10" /><line x1="12" y1="20" x2="12" y2="4" /><line x1="6" y1="20" x2="6" y2="14" /></svg>,
    title: '관측 가능성 내장',
    desc: '모든 요청의 트레이스, 지연 시간 히트맵, 에러율 알림이 대시보드에 기본 탑재. Datadog·Grafana 익스포터도 클릭 한 번이면 연결됩니다.',
    snippet: `p50 <span class="tk-num">32ms</span> · p99 <span class="tk-num">118ms</span> · error <span class="tk-lime">0.002%</span> (지난 30일)`,
  },
];

const STATS = [
  { count: 99.99, suffix: '%', decimals: 2, label: 'SLA 업타임 (12개월)' },
  { count: 21, suffix: '억', decimals: 0, label: '월간 API 호출' },
  { count: 38, suffix: 'ms', decimals: 0, label: '평균 응답 속도' },
  { count: 4200, suffix: '+', decimals: 0, label: '함께하는 개발팀' },
];

const TESTIMONIALS = [
  {
    body: <>PG 3사 직연동으로 2개월 잡았던 일정이 <strong>라임스택으로 갈아타니 4일</strong>로 줄었습니다. 남은 시간엔 밀린 기술 부채를 갚았어요. 이게 진짜 ROI죠.</>,
    initials: 'JH', avatar: 'a1', name: '박지훈', role: 'CTO @ 페이롤리',
  },
  {
    body: <>웹훅 리플레이 콘솔은 물건입니다. 장애 재현하려고 결제 다시 돌리던 시절이 있었는데, 이제 <strong>버튼 하나로 그날 새벽 이벤트를 그대로 재생</strong>합니다.</>,
    initials: 'SY', avatar: 'a2', name: '김서연', role: '백엔드 리드 @ 모빌리오',
  },
  {
    body: <>문서가 좋다는 말로는 부족합니다. <strong>curl 예제 복사 → 붙여넣기 → 동작</strong>. 세 단계가 전부였어요. 신입 온보딩 자료를 라임스택 문서로 대체했습니다.</>,
    initials: 'DK', avatar: 'a3', name: '이도경', role: '풀스택 개발자 @ codebrew_',
  },
];

const PLANS = [
  {
    name: '// Hobby',
    price: <>₩0<span className="per"> /월</span></>,
    desc: '사이드 프로젝트와 검증 단계 스타트업을 위한 영원한 무료 티어.',
    feats: [
      <><span className="em">월 10만 호출</span> 무료</>,
      <>전체 API + 4개 언어 SDK</>,
      <>무제한 샌드박스</>,
      <>커뮤니티 Discord 지원</>,
    ],
    cta: '무료로 시작', hot: false, delay: '',
  },
  {
    name: '// Pro',
    price: <>₩99,000<span className="per"> /월</span></>,
    desc: '프로덕션 트래픽을 받는 팀의 표준 선택지.',
    feats: [
      <><span className="em">월 500만 호출</span> 포함, 초과분 ₩0.02/건</>,
      <>웹훅 리플레이 + 90일 로그 보관</>,
      <>99.95% SLA · 다중 리전 페일오버</>,
      <>이메일 지원 (응답 4시간 이내)</>,
      <>팀원 무제한 초대</>,
    ],
    cta: '14일 무료 체험', hot: true, delay: 'd1',
  },
  {
    name: '// Enterprise',
    price: <>맞춤 견적</>,
    desc: '금융·대규모 커머스를 위한 전용 인프라와 계약 SLA.',
    feats: [
      <><span className="em">무제한 호출</span> · 전용 처리 클러스터</>,
      <>99.99% 계약 SLA + 위약 조항</>,
      <>온프레미스 / VPC 피어링 배포</>,
      <>전담 솔루션 엔지니어 + Slack 채널</>,
    ],
    cta: '영업팀과 통화', hot: false, delay: 'd2',
  },
];

const FAQS = [
  {
    q: '기존 PG 직연동 코드가 있는데, 이관이 얼마나 걸리나요?',
    a: `평균 이관 기간은 2~5일입니다. <code>limestack migrate</code> CLI가 기존 결제 데이터와 빌링키를 무중단으로 옮겨주고, 이관 기간 동안 기존 연동과 라임스택을 병행 운영하는 듀얼 라이트 모드를 지원합니다. 이니시스·토스·나이스 마이그레이션 가이드는 문서에 단계별로 정리되어 있습니다.`,
  },
  {
    q: '라임스택이 중간에 있으면 결제 지연이 생기지 않나요?',
    a: `라임스택 게이트웨이가 추가하는 오버헤드는 p50 기준 3ms 미만입니다. 서울 리전(ap-northeast-2)에 전용 엣지를 두고 PG사와 전용선으로 연결되어 있어, 대부분의 경우 직연동보다 오히려 빠릅니다. 실시간 지연 수치는 status.limestack.dev에서 공개합니다.`,
  },
  {
    q: '무료 티어의 월 10만 호출을 초과하면 어떻게 되나요?',
    a: `갑자기 요금이 청구되는 일은 절대 없습니다. 한도의 80% 도달 시 이메일과 웹훅으로 알림을 보내고, 초과 시에는 새 요청에 <code>429 Too Many Requests</code>가 반환됩니다. 진행 중이던 결제·웹훅 전달은 한도와 무관하게 끝까지 처리됩니다.`,
  },
  {
    q: '보안 인증은 어떤 것을 보유하고 있나요?',
    a: `PCI DSS Level 1, ISMS-P, ISO 27001을 보유하고 있으며 카드 정보는 라임스택 서버에 평문으로 저장되지 않습니다(토큰화 후 즉시 폐기). 연 2회 외부 침투 테스트 결과 요약본을 Enterprise 고객에게 공유하고, 버그 바운티 프로그램을 상시 운영합니다.`,
  },
  {
    q: '지원하지 않는 프로바이더가 필요하면요?',
    a: `로드맵 보드에서 투표하실 수 있고, 분기마다 최다 득표 프로바이더를 신규 지원합니다. Enterprise 플랜은 요청 프로바이더를 계약 조건에 포함해 우선 개발할 수 있습니다. 참고로 지난 1년간 커뮤니티 투표로 추가된 프로바이더는 7개입니다.`,
  },
  {
    q: '서비스가 종료되면 우리 결제는 어떻게 되나요?',
    a: `계약서에 명시된 이그레스 보장 조항에 따라, 어떤 경우에도 빌링키·거래 데이터를 표준 포맷으로 전량 내보낼 수 있습니다. SDK의 프로바이더 추상화 덕분에 직연동으로 되돌리는 것도 구조적으로 열려 있습니다. 락인 없는 설계가 저희의 영업 전략입니다 — 떠나기 쉬워야 머물 이유가 생기니까요.`,
  },
];

/* ==========================================================
   보조 컴포넌트
========================================================== */
function Check() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="#a3e635" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}

function LogoMark() {
  return (
    <span className="logo-mark" aria-hidden="true">
      <svg viewBox="0 0 24 24" fill="none" stroke="#0d1102" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="4 17 10 11 4 5" /><line x1="12" y1="19" x2="20" y2="19" />
      </svg>
    </span>
  );
}

// 통계 카운트업
function Stat({ count, suffix, decimals, label, delay, reduced }) {
  const ref = useRef(null);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || done) return undefined;
    const fmt = (v) => v.toLocaleString('ko-KR', { minimumFractionDigits: decimals, maximumFractionDigits: decimals }) + suffix;

    if (reduced || !('IntersectionObserver' in window)) {
      el.textContent = fmt(count);
      setDone(true);
      return undefined;
    }
    let raf = 0;
    const io = new IntersectionObserver((entries) => {
      if (!entries[0].isIntersecting) return;
      io.disconnect();
      const dur = 1400;
      const start = performance.now();
      const frame = (now) => {
        const t = Math.min((now - start) / dur, 1);
        const eased = 1 - Math.pow(1 - t, 3);
        el.textContent = fmt(count * eased);
        if (t < 1) raf = requestAnimationFrame(frame);
        else setDone(true);
      };
      raf = requestAnimationFrame(frame);
    }, { threshold: 0.6 });
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, [count, suffix, decimals, reduced, done]);

  return (
    <div className={`stat reveal ${delay}`}>
      <span className="num" ref={ref}>0</span>
      <span className="label">{label}</span>
    </div>
  );
}

// FAQ 아코디언 항목 (열림 높이 측정)
function FaqItem({ q, a, open, onToggle }) {
  const panelRef = useRef(null);
  const [maxH, setMaxH] = useState(0);

  useEffect(() => {
    if (open && panelRef.current) setMaxH(panelRef.current.scrollHeight);
    else setMaxH(0);
  }, [open]);

  useEffect(() => {
    if (!open) return undefined;
    const onResize = () => {
      if (panelRef.current) setMaxH(panelRef.current.scrollHeight);
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [open]);

  return (
    <div className={`faq-item ${open ? 'open' : ''}`}>
      <button type="button" className="faq-q" aria-expanded={open} onClick={onToggle}>
        {q}
        <span className="chev" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none" strokeWidth="3" strokeLinecap="round">
            <line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" />
          </svg>
        </span>
      </button>
      <div className="faq-a" style={{ maxHeight: maxH }}>
        <div className="faq-a-inner" ref={panelRef} dangerouslySetInnerHTML={{ __html: a }} />
      </div>
    </div>
  );
}

/* ==========================================================
   메인 컴포넌트
========================================================== */
export default function T05DevTool() {
  const rootRef = useRef(null);
  const terminalRef = useRef(null);

  const [reduced] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('node');
  const [openFaq, setOpenFaq] = useState(-1);
  const [typed, setTyped] = useState(0);
  const [termVisible, setTermVisible] = useState(false);
  const [newsMsg, setNewsMsg] = useState({ text: '', error: false });

  /* ---- 스크롤 등장 애니메이션 ---- */
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;
    const items = root.querySelectorAll('.reveal');
    if (reduced || !('IntersectionObserver' in window)) {
      items.forEach((el) => el.classList.add('in'));
      return undefined;
    }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('in');
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    items.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [reduced]);

  /* ---- 터미널 가시성 감지 ---- */
  useEffect(() => {
    const el = terminalRef.current;
    if (!el) return undefined;
    if (reduced || !('IntersectionObserver' in window)) {
      setTermVisible(true);
      return undefined;
    }
    const io = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) {
        setTermVisible(true);
        io.disconnect();
      }
    }, { threshold: 0.25 });
    io.observe(el);
    return () => io.disconnect();
  }, [reduced]);

  /* ---- 터미널 타이핑 애니메이션 ---- */
  useEffect(() => {
    if (!termVisible) return undefined;
    if (reduced) {
      setTyped(TOTAL_UNITS);
      return undefined;
    }
    let timer = 0;
    let n = 0;
    let cancelled = false;

    const tick = () => {
      if (cancelled) return;
      n += 1;
      setTyped(n);
      if (n >= TOTAL_UNITS) {
        // 잠시 멈춘 뒤 처음부터 반복
        timer = window.setTimeout(() => {
          if (cancelled) return;
          n = 0;
          setTyped(0);
          timer = window.setTimeout(tick, 400);
        }, 6000);
        return;
      }
      const cls = classAt(n + 1);
      const isOutput = cls === 'tk-cm' || cls === 'tk-ok';
      timer = window.setTimeout(tick, isOutput ? 6 : 16 + Math.random() * 34);
    };
    timer = window.setTimeout(tick, 500);
    return () => { cancelled = true; window.clearTimeout(timer); };
  }, [termVisible, reduced]);

  /* ---- 부드러운 앵커 스크롤 ---- */
  const handleAnchor = (e) => {
    const href = e.currentTarget.getAttribute('href');
    if (!href || href.length < 2 || !href.startsWith('#')) return;
    const el = rootRef.current?.querySelector(href);
    if (!el) return;
    e.preventDefault();
    setMenuOpen(false);
    const y = el.getBoundingClientRect().top + window.scrollY - 66 - 8;
    window.scrollTo({ top: Math.max(y, 0), behavior: reduced ? 'auto' : 'smooth' });
  };

  /* ---- 기능 카드 마우스 팔로우 글로우 ---- */
  const handleCardMove = (e) => {
    if (reduced) return;
    const card = e.currentTarget;
    const r = card.getBoundingClientRect();
    card.style.setProperty('--mx', `${((e.clientX - r.left) / r.width) * 100}%`);
    card.style.setProperty('--my', `${((e.clientY - r.top) / r.height) * 100}%`);
  };

  /* ---- 뉴스레터 폼 ---- */
  const handleNewsletter = (e) => {
    e.preventDefault();
    const input = e.currentTarget.elements.email;
    const val = input.value.trim();
    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(val);
    if (!valid) {
      setNewsMsg({ text: '✗ 이메일 형식을 확인해 주세요. 예: dev@yourcompany.io', error: true });
      input.focus();
      return;
    }
    setNewsMsg({ text: `✓ 발급 완료! ${val} 로 API 키와 퀵스타트를 보냈습니다.`, error: false });
    e.currentTarget.reset();
  };

  return (
    <div className="t05" ref={rootRef} id="t05-top">
      <style>{`
@import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:ital,wght@0,400;0,500;0,700;1,400&display=swap');

/* ==========================================================
   0. 토큰 & 스코프 리셋 (.t05 하위 한정)
========================================================== */
.t05{
  --bg-0:#0a0a0f;
  --bg-1:#0e0e15;
  --bg-2:#111318;
  --bg-3:#161920;
  --bg-card:#13151c;
  --line:#23262f;
  --line-soft:#1b1e26;
  --lime:#a3e635;
  --lime-deep:#84cc16;
  --lime-dim:rgba(163,230,53,.12);
  --lime-glow:rgba(163,230,53,.25);
  --text-hi:#f2f4f8;
  --text-mid:#a8b0bf;
  --text-low:#6b7280;
  --red:#ff5f57;
  --yellow:#febc2e;
  --green:#28c840;
  --code-key:#7dd3fc;
  --code-str:#fca5a5;
  --code-fn:#c4b5fd;
  --code-num:#fdba74;
  --code-cm:#5b6472;
  --code-punc:#8b93a5;
  --font-sans:'Pretendard Variable',Pretendard,-apple-system,sans-serif;
  --font-mono:'JetBrains Mono','SF Mono',ui-monospace,monospace;
  --radius:14px;
  --max-w:1160px;
  --ease:cubic-bezier(.22,1,.36,1);

  font-family:var(--font-sans);
  background:var(--bg-0);
  color:var(--text-hi);
  line-height:1.65;
  overflow-x:hidden;
}
.t05 *,.t05 *::before,.t05 *::after{margin:0;padding:0;box-sizing:border-box}
.t05 img,.t05 svg{max-width:100%;display:block}
.t05 a{color:inherit;text-decoration:none}
.t05 ul,.t05 ol{list-style:none}
.t05 button{font-family:inherit;cursor:pointer;border:none;background:none;color:inherit}
.t05 input{font-family:inherit}
.t05 ::selection{background:var(--lime);color:#0a0a0f}
.t05 :focus-visible{outline:2px solid var(--lime);outline-offset:3px;border-radius:4px}

/* ==========================================================
   1. 공통 유틸
========================================================== */
.t05 .container{max-width:var(--max-w);margin:0 auto;padding:0 24px}
.t05 .mono{font-family:var(--font-mono)}
.t05 .section{padding:110px 0}
.t05 .section-head{max-width:640px;margin:0 auto 64px;text-align:center}
.t05 .eyebrow{
  display:inline-flex;align-items:center;gap:8px;
  font-family:var(--font-mono);font-size:.78rem;font-weight:500;
  color:var(--lime);letter-spacing:.06em;
  padding:6px 14px;border:1px solid rgba(163,230,53,.3);
  border-radius:999px;background:var(--lime-dim);
  margin-bottom:20px;
}
.t05 .eyebrow::before{content:'';width:6px;height:6px;border-radius:50%;background:var(--lime);box-shadow:0 0 8px var(--lime)}
.t05 .section-title{
  font-size:clamp(1.7rem,3.4vw,2.6rem);
  font-weight:800;letter-spacing:-.02em;line-height:1.25;
  margin-bottom:16px;
}
.t05 .section-sub{color:var(--text-mid);font-size:clamp(.98rem,1.4vw,1.08rem)}

/* 스크롤 등장 */
.t05 .reveal{opacity:0;transform:translateY(28px);transition:opacity .7s var(--ease),transform .7s var(--ease)}
.t05 .reveal.in{opacity:1;transform:none}
.t05 .reveal.d1{transition-delay:.08s}
.t05 .reveal.d2{transition-delay:.16s}
.t05 .reveal.d3{transition-delay:.24s}

/* 버튼 */
.t05 .btn{
  display:inline-flex;align-items:center;justify-content:center;gap:8px;
  font-weight:700;font-size:.95rem;letter-spacing:-.01em;
  padding:13px 26px;border-radius:10px;
  transition:transform .2s var(--ease),box-shadow .2s var(--ease),background .2s,border-color .2s,color .2s;
  white-space:nowrap;
}
.t05 .btn-primary{
  background:var(--lime);color:#0d1102;
  box-shadow:0 0 0 0 var(--lime-glow);
}
.t05 .btn-primary:hover{transform:translateY(-2px);box-shadow:0 8px 28px var(--lime-glow);background:#b5f24a}
.t05 .btn-primary:active{transform:translateY(0)}
.t05 .btn-ghost{
  border:1px solid var(--line);color:var(--text-hi);background:rgba(255,255,255,.02);
}
.t05 .btn-ghost:hover{border-color:var(--lime);color:var(--lime);transform:translateY(-2px)}
.t05 .btn .arrow{transition:transform .2s var(--ease)}
.t05 .btn:hover .arrow{transform:translateX(3px)}

/* ==========================================================
   2. 내비게이션
========================================================== */
.t05 .nav{
  position:sticky;top:0;z-index:100;
  background:rgba(10,10,15,.78);
  backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);
  border-bottom:1px solid var(--line-soft);
}
.t05 .nav-inner{
  max-width:var(--max-w);margin:0 auto;padding:0 24px;
  height:66px;display:flex;align-items:center;justify-content:space-between;gap:24px;
}
.t05 .logo{display:flex;align-items:center;gap:10px;font-weight:800;font-size:1.12rem;letter-spacing:-.02em}
.t05 .logo-mark{
  width:30px;height:30px;border-radius:8px;
  background:linear-gradient(135deg,var(--lime) 0%,var(--lime-deep) 100%);
  display:grid;place-items:center;
  box-shadow:0 0 18px rgba(163,230,53,.35);
}
.t05 .logo-mark svg{width:16px;height:16px}
.t05 .logo .tld{color:var(--lime);font-family:var(--font-mono);font-weight:500;font-size:.95rem}
.t05 .nav-links{display:flex;align-items:center;gap:6px}
.t05 .nav-links a{
  padding:8px 14px;border-radius:8px;font-size:.92rem;color:var(--text-mid);
  transition:color .2s,background .2s;
}
.t05 .nav-links a:hover{color:var(--text-hi);background:rgba(255,255,255,.05)}
.t05 .nav-cta{display:flex;align-items:center;gap:10px}
.t05 .nav-cta .btn{padding:9px 18px;font-size:.88rem}
.t05 .nav-login{font-size:.9rem;color:var(--text-mid);padding:8px 12px;transition:color .2s}
.t05 .nav-login:hover{color:var(--lime)}

/* 햄버거 */
.t05 .hamburger{
  display:none;width:44px;height:44px;border-radius:10px;
  align-items:center;justify-content:center;flex-direction:column;gap:5px;
  border:1px solid var(--line);
}
.t05 .hamburger span{
  display:block;width:18px;height:2px;background:var(--text-hi);border-radius:2px;
  transition:transform .3s var(--ease),opacity .2s;
}
.t05 .hamburger.open span:nth-child(1){transform:translateY(7px) rotate(45deg)}
.t05 .hamburger.open span:nth-child(2){opacity:0}
.t05 .hamburger.open span:nth-child(3){transform:translateY(-7px) rotate(-45deg)}
.t05 .mobile-menu{
  display:none;flex-direction:column;gap:4px;
  padding:12px 24px 24px;border-bottom:1px solid var(--line-soft);
  background:rgba(10,10,15,.97);
}
.t05 .mobile-menu.open{display:flex}
.t05 .mobile-menu a{
  padding:13px 14px;border-radius:10px;color:var(--text-mid);font-size:1rem;
  transition:background .2s,color .2s;
}
.t05 .mobile-menu a:hover{background:rgba(255,255,255,.05);color:var(--text-hi)}
.t05 .mobile-menu .btn{margin-top:10px;justify-content:center;color:#0d1102}

/* ==========================================================
   3. 히어로
========================================================== */
.t05 .hero{
  position:relative;
  padding:96px 0 120px;
  overflow:hidden;
}
.t05 .hero::before{
  content:'';position:absolute;inset:0;
  background-image:
    linear-gradient(rgba(163,230,53,.045) 1px,transparent 1px),
    linear-gradient(90deg,rgba(163,230,53,.045) 1px,transparent 1px);
  background-size:44px 44px;
  mask-image:radial-gradient(ellipse 90% 70% at 50% 0%,#000 30%,transparent 75%);
  -webkit-mask-image:radial-gradient(ellipse 90% 70% at 50% 0%,#000 30%,transparent 75%);
  animation:t05GridDrift 22s linear infinite;
  pointer-events:none;
}
@keyframes t05GridDrift{
  from{background-position:0 0,0 0}
  to{background-position:0 44px,44px 0}
}
.t05 .hero-glow{
  position:absolute;width:720px;height:720px;border-radius:50%;
  background:radial-gradient(circle,rgba(163,230,53,.14) 0%,transparent 62%);
  top:-320px;left:50%;transform:translateX(-50%);
  animation:t05GlowPulse 7s ease-in-out infinite;
  pointer-events:none;
}
.t05 .hero-glow.g2{
  width:480px;height:480px;top:auto;bottom:-260px;left:-160px;transform:none;
  background:radial-gradient(circle,rgba(125,211,252,.08) 0%,transparent 60%);
  animation-delay:3s;
}
@keyframes t05GlowPulse{0%,100%{opacity:.75}50%{opacity:1}}
.t05 .hero-inner{position:relative;display:grid;grid-template-columns:1fr 1fr;gap:56px;align-items:center}
.t05 .hero-badge{
  display:inline-flex;align-items:center;gap:10px;
  font-size:.82rem;color:var(--text-mid);
  border:1px solid var(--line);border-radius:999px;
  padding:7px 16px 7px 8px;margin-bottom:26px;
  background:rgba(255,255,255,.02);
  transition:border-color .2s;
}
.t05 .hero-badge:hover{border-color:var(--lime)}
.t05 .hero-badge .tag{
  background:var(--lime);color:#0d1102;font-weight:800;font-size:.72rem;
  padding:3px 10px;border-radius:999px;font-family:var(--font-mono);
}
.t05 .hero h1{
  font-size:clamp(2.1rem,4.6vw,3.4rem);
  font-weight:900;letter-spacing:-.035em;line-height:1.18;
  margin-bottom:22px;
}
.t05 .hero h1 .u{position:relative;white-space:nowrap}
.t05 .hero h1 .u::after{
  content:'';position:absolute;left:0;right:0;bottom:4px;height:.34em;
  background:var(--lime-dim);border-bottom:2px solid var(--lime);z-index:-1;
}
.t05 .hero-sub{
  color:var(--text-mid);font-size:clamp(1rem,1.6vw,1.13rem);
  max-width:33em;margin-bottom:34px;
}
.t05 .hero-sub .mono{font-size:.92em;color:var(--lime);background:var(--lime-dim);padding:2px 7px;border-radius:6px}
.t05 .hero-actions{display:flex;gap:14px;flex-wrap:wrap;margin-bottom:34px}
.t05 .hero-meta{display:flex;gap:26px;flex-wrap:wrap}
.t05 .hero-meta li{
  font-size:.84rem;color:var(--text-low);display:flex;align-items:center;gap:8px;
  font-family:var(--font-mono);
}
.t05 .hero-meta svg{width:15px;height:15px;flex-shrink:0}

/* ---------- 터미널 목업 ---------- */
.t05 .terminal-wrap{position:relative}
.t05 .terminal-wrap::before{
  content:'';position:absolute;inset:-30px;
  background:radial-gradient(ellipse at center,rgba(163,230,53,.10) 0%,transparent 65%);
  z-index:0;pointer-events:none;
}
.t05 .terminal{
  position:relative;z-index:1;
  background:#0c0e13;
  border:1px solid var(--line);
  border-radius:var(--radius);
  box-shadow:0 30px 80px rgba(0,0,0,.55),0 0 0 1px rgba(163,230,53,.06),inset 0 1px 0 rgba(255,255,255,.04);
  overflow:hidden;
  transform:perspective(1400px) rotateY(-4deg) rotateX(2deg);
  transition:transform .5s var(--ease);
}
.t05 .terminal:hover{transform:perspective(1400px) rotateY(0) rotateX(0)}
.t05 .term-bar{
  display:flex;align-items:center;gap:8px;
  padding:12px 16px;
  background:linear-gradient(#161920,#12141a);
  border-bottom:1px solid var(--line-soft);
}
.t05 .term-dot{width:12px;height:12px;border-radius:50%}
.t05 .term-dot.r{background:var(--red)}
.t05 .term-dot.y{background:var(--yellow)}
.t05 .term-dot.g{background:var(--green)}
.t05 .term-title{
  margin-left:auto;margin-right:auto;
  font-family:var(--font-mono);font-size:.74rem;color:var(--text-low);
  transform:translateX(-26px);
}
.t05 .term-body{
  padding:22px 22px 26px;
  font-family:var(--font-mono);
  font-size:.83rem;line-height:1.85;
  min-height:340px;
  overflow-x:auto;
}
.t05 .term-body pre{white-space:pre;min-width:max-content;font-family:inherit}
.t05 .term-body .ln{display:block}
/* 구문 강조 */
.t05 .tk-key{color:var(--code-key)}
.t05 .tk-str{color:var(--code-str)}
.t05 .tk-fn{color:var(--code-fn)}
.t05 .tk-num{color:var(--code-num)}
.t05 .tk-cm{color:var(--code-cm);font-style:italic}
.t05 .tk-punc{color:var(--code-punc)}
.t05 .tk-lime{color:var(--lime)}
.t05 .tk-plain{color:#d7dce6}
.t05 .tk-ok{color:var(--green)}
.t05 .cursor{
  display:inline-block;width:8px;height:1.05em;
  background:var(--lime);vertical-align:text-bottom;
  animation:t05Blink 1s steps(1) infinite;
  box-shadow:0 0 8px var(--lime-glow);
}
@keyframes t05Blink{0%,49%{opacity:1}50%,100%{opacity:0}}
.t05 .term-foot{
  display:flex;justify-content:space-between;align-items:center;
  padding:10px 18px;border-top:1px solid var(--line-soft);
  font-family:var(--font-mono);font-size:.7rem;color:var(--text-low);
  background:#0b0d12;
}
.t05 .term-foot .status{display:flex;align-items:center;gap:7px;color:var(--lime)}
.t05 .term-foot .status::before{
  content:'';width:7px;height:7px;border-radius:50%;background:var(--lime);
  animation:t05GlowPulse 2.4s ease-in-out infinite;
}

/* ==========================================================
   4. 로고 스트립 (사용 기업)
========================================================== */
.t05 .trust{padding:54px 0;border-top:1px solid var(--line-soft);border-bottom:1px solid var(--line-soft);background:var(--bg-1)}
.t05 .trust p{
  text-align:center;font-size:.82rem;color:var(--text-low);
  font-family:var(--font-mono);letter-spacing:.08em;margin-bottom:30px;
}
.t05 .trust-logos{
  display:flex;flex-wrap:wrap;justify-content:center;align-items:center;
  gap:20px 52px;
}
.t05 .trust-logos span{
  font-weight:800;font-size:1.06rem;letter-spacing:-.02em;
  color:var(--text-low);
  transition:color .25s;
  display:inline-flex;align-items:center;gap:8px;
}
.t05 .trust-logos span:hover{color:var(--text-mid)}
.t05 .trust-logos .lg-mono{font-family:var(--font-mono);font-weight:700}

/* ==========================================================
   5. 기능 섹션
========================================================== */
.t05 .features{background:var(--bg-0)}
.t05 .feature-grid{display:grid;grid-template-columns:repeat(2,1fr);gap:22px}
.t05 .feature-card{
  position:relative;
  background:var(--bg-card);
  border:1px solid var(--line-soft);
  border-radius:var(--radius);
  padding:34px 30px;
  overflow:hidden;
  transition:transform .3s var(--ease),border-color .3s,box-shadow .3s;
}
.t05 .feature-card::before{
  content:'';position:absolute;inset:0;
  background:radial-gradient(420px circle at var(--mx,50%) var(--my,0%),rgba(163,230,53,.07),transparent 45%);
  opacity:0;transition:opacity .3s;pointer-events:none;
}
.t05 .feature-card:hover{transform:translateY(-4px);border-color:rgba(163,230,53,.35);box-shadow:0 18px 44px rgba(0,0,0,.4)}
.t05 .feature-card:hover::before{opacity:1}
.t05 .feature-icon{
  width:46px;height:46px;border-radius:12px;
  background:var(--lime-dim);border:1px solid rgba(163,230,53,.25);
  display:grid;place-items:center;margin-bottom:20px;
}
.t05 .feature-icon svg{width:22px;height:22px;stroke:var(--lime)}
.t05 .feature-card h3{font-size:1.18rem;font-weight:800;letter-spacing:-.01em;margin-bottom:10px}
.t05 .feature-card p{color:var(--text-mid);font-size:.94rem;margin-bottom:16px}
.t05 .feature-snippet{
  font-family:var(--font-mono);font-size:.76rem;
  background:#0b0d12;border:1px solid var(--line-soft);border-radius:10px;
  padding:12px 15px;color:var(--text-mid);
  overflow-x:auto;white-space:nowrap;
}
.t05 .feature-snippet .tk-lime{font-weight:700}

/* ==========================================================
   6. SDK 코드 탭
========================================================== */
.t05 .sdk{background:var(--bg-1);border-top:1px solid var(--line-soft);border-bottom:1px solid var(--line-soft)}
.t05 .sdk-layout{display:grid;grid-template-columns:.9fr 1.1fr;gap:56px;align-items:center}
.t05 .sdk-copy h2{font-size:clamp(1.6rem,3vw,2.3rem);font-weight:800;letter-spacing:-.02em;line-height:1.28;margin-bottom:18px}
.t05 .sdk-copy>p{color:var(--text-mid);margin-bottom:28px}
.t05 .sdk-list{display:flex;flex-direction:column;gap:16px}
.t05 .sdk-list li{display:flex;gap:14px;align-items:flex-start}
.t05 .sdk-list .num{
  font-family:var(--font-mono);font-size:.78rem;font-weight:700;color:var(--lime);
  border:1px solid rgba(163,230,53,.3);background:var(--lime-dim);
  width:28px;height:28px;border-radius:8px;display:grid;place-items:center;flex-shrink:0;
  margin-top:2px;
}
.t05 .sdk-list strong{display:block;font-size:.98rem;margin-bottom:2px}
.t05 .sdk-list span.sdk-desc{color:var(--text-mid);font-size:.9rem}
.t05 .code-panel{
  background:#0c0e13;border:1px solid var(--line);border-radius:var(--radius);
  overflow:hidden;
  box-shadow:0 24px 60px rgba(0,0,0,.45);
}
.t05 .code-tabs{
  display:flex;gap:2px;padding:10px 12px 0;
  background:linear-gradient(#14161d,#0f1117);
  border-bottom:1px solid var(--line-soft);
  overflow-x:auto;
}
.t05 .code-tab{
  font-family:var(--font-mono);font-size:.78rem;font-weight:500;
  color:var(--text-low);
  padding:9px 16px;border-radius:9px 9px 0 0;
  border:1px solid transparent;border-bottom:none;
  transition:color .2s,background .2s;
  white-space:nowrap;
}
.t05 .code-tab:hover{color:var(--text-mid)}
.t05 .code-tab.active{
  color:var(--lime);background:#0c0e13;
  border-color:var(--line-soft);
  position:relative;top:1px;
}
.t05 .code-view{
  font-family:var(--font-mono);font-size:.8rem;line-height:1.85;
  padding:22px;overflow-x:auto;min-height:300px;
}
.t05 .code-view pre{white-space:pre;min-width:max-content;font-family:inherit}
.t05 .code-pane{animation:t05FadeUp .35s var(--ease)}
@keyframes t05FadeUp{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
.t05 .resp-badge{
  display:inline-flex;align-items:center;gap:8px;
  font-family:var(--font-mono);font-size:.72rem;color:var(--green);
  background:rgba(40,200,64,.1);border:1px solid rgba(40,200,64,.3);
  padding:4px 12px;border-radius:999px;margin-bottom:12px;
}

/* ==========================================================
   7. 수치 / 사회적 증거
========================================================== */
.t05 .stats-band{
  display:grid;grid-template-columns:repeat(4,1fr);gap:22px;
  margin-bottom:80px;
}
.t05 .stat{
  text-align:center;padding:34px 16px;
  background:var(--bg-card);border:1px solid var(--line-soft);border-radius:var(--radius);
  transition:border-color .3s,transform .3s var(--ease);
}
.t05 .stat:hover{border-color:rgba(163,230,53,.35);transform:translateY(-3px)}
.t05 .stat .num{
  font-family:var(--font-mono);font-size:clamp(1.7rem,3vw,2.3rem);font-weight:700;
  color:var(--lime);letter-spacing:-.03em;display:block;margin-bottom:6px;
}
.t05 .stat .label{font-size:.86rem;color:var(--text-mid)}
.t05 .testi-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:22px}
.t05 .testi{
  background:var(--bg-card);border:1px solid var(--line-soft);border-radius:var(--radius);
  padding:30px 28px;display:flex;flex-direction:column;gap:18px;
  transition:transform .3s var(--ease),border-color .3s;
}
.t05 .testi:hover{transform:translateY(-4px);border-color:rgba(163,230,53,.3)}
.t05 .testi .quote-mark{
  font-family:var(--font-mono);color:var(--lime);font-size:1.5rem;font-weight:700;line-height:1;
}
.t05 .testi p{color:var(--text-mid);font-size:.94rem;flex:1}
.t05 .testi p strong{color:var(--text-hi);font-weight:600}
.t05 .testi-author{display:flex;align-items:center;gap:13px}
.t05 .avatar{
  width:42px;height:42px;border-radius:50%;flex-shrink:0;
  display:grid;place-items:center;
  font-weight:800;font-size:.9rem;color:#0d1102;
}
.t05 .avatar.a1{background:linear-gradient(135deg,#a3e635,#4ade80)}
.t05 .avatar.a2{background:linear-gradient(135deg,#7dd3fc,#a3e635)}
.t05 .avatar.a3{background:linear-gradient(135deg,#c4b5fd,#7dd3fc)}
.t05 .testi-author .name{font-weight:700;font-size:.92rem}
.t05 .testi-author .role{font-size:.8rem;color:var(--text-low);font-family:var(--font-mono)}

/* ==========================================================
   8. 가격표
========================================================== */
.t05 .pricing{background:var(--bg-1);border-top:1px solid var(--line-soft);border-bottom:1px solid var(--line-soft)}
.t05 .price-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:22px;align-items:stretch}
.t05 .price-card{
  position:relative;
  background:var(--bg-card);border:1px solid var(--line-soft);border-radius:var(--radius);
  padding:36px 30px;display:flex;flex-direction:column;
  transition:transform .3s var(--ease),border-color .3s,box-shadow .3s;
}
.t05 .price-card:hover{transform:translateY(-5px)}
.t05 .price-card.hot{
  border-color:rgba(163,230,53,.5);
  background:linear-gradient(180deg,rgba(163,230,53,.06),transparent 42%),var(--bg-card);
  box-shadow:0 24px 60px rgba(0,0,0,.4),0 0 40px rgba(163,230,53,.08);
}
.t05 .price-card .plan-tag{
  position:absolute;top:-13px;left:50%;transform:translateX(-50%);
  background:var(--lime);color:#0d1102;font-weight:800;font-size:.72rem;
  font-family:var(--font-mono);padding:5px 14px;border-radius:999px;
  letter-spacing:.04em;white-space:nowrap;
  box-shadow:0 4px 16px var(--lime-glow);
}
.t05 .plan-name{font-family:var(--font-mono);font-size:.85rem;color:var(--lime);font-weight:700;margin-bottom:10px}
.t05 .plan-price{font-size:2.3rem;font-weight:900;letter-spacing:-.03em;line-height:1.1}
.t05 .plan-price .per{font-size:.85rem;font-weight:500;color:var(--text-low);letter-spacing:0}
.t05 .plan-desc{color:var(--text-mid);font-size:.88rem;margin:12px 0 26px;min-height:2.6em}
.t05 .plan-feats{display:flex;flex-direction:column;gap:12px;margin-bottom:30px;flex:1}
.t05 .plan-feats li{display:flex;gap:10px;font-size:.9rem;color:var(--text-mid);align-items:flex-start}
.t05 .plan-feats svg{width:17px;height:17px;flex-shrink:0;margin-top:3px}
.t05 .plan-feats .em{color:var(--text-hi);font-weight:600}
.t05 .price-card .btn{width:100%}
.t05 .price-note{text-align:center;margin-top:34px;color:var(--text-low);font-size:.85rem}
.t05 .price-note code{
  font-family:var(--font-mono);color:var(--lime);background:var(--lime-dim);
  padding:2px 8px;border-radius:6px;font-size:.82em;
}

/* ==========================================================
   9. FAQ 아코디언
========================================================== */
.t05 .faq-list{max-width:760px;margin:0 auto;display:flex;flex-direction:column;gap:12px}
.t05 .faq-item{
  background:var(--bg-card);border:1px solid var(--line-soft);border-radius:12px;
  overflow:hidden;transition:border-color .25s;
}
.t05 .faq-item.open{border-color:rgba(163,230,53,.35)}
.t05 .faq-q{
  width:100%;display:flex;justify-content:space-between;align-items:center;gap:18px;
  padding:20px 24px;text-align:left;
  font-size:1rem;font-weight:700;letter-spacing:-.01em;color:var(--text-hi);
  transition:color .2s;
}
.t05 .faq-q:hover{color:var(--lime)}
.t05 .faq-q .chev{
  flex-shrink:0;width:22px;height:22px;border-radius:6px;
  display:grid;place-items:center;
  border:1px solid var(--line);
  transition:transform .3s var(--ease),border-color .3s,background .3s;
}
.t05 .faq-item.open .chev{transform:rotate(45deg);border-color:var(--lime);background:var(--lime-dim)}
.t05 .faq-q .chev svg{width:11px;height:11px;stroke:currentColor}
.t05 .faq-a{max-height:0;overflow:hidden;transition:max-height .45s var(--ease)}
.t05 .faq-a-inner{padding:0 24px 22px;color:var(--text-mid);font-size:.93rem}
.t05 .faq-a-inner code{
  font-family:var(--font-mono);font-size:.85em;color:var(--lime);
  background:var(--lime-dim);padding:2px 7px;border-radius:6px;
}

/* ==========================================================
   10. CTA / 뉴스레터
========================================================== */
.t05 .cta{position:relative;overflow:hidden;background:var(--bg-1);border-top:1px solid var(--line-soft)}
.t05 .cta::before{
  content:'';position:absolute;inset:0;
  background-image:
    linear-gradient(rgba(163,230,53,.05) 1px,transparent 1px),
    linear-gradient(90deg,rgba(163,230,53,.05) 1px,transparent 1px);
  background-size:44px 44px;
  mask-image:radial-gradient(ellipse 60% 90% at 50% 100%,#000 20%,transparent 75%);
  -webkit-mask-image:radial-gradient(ellipse 60% 90% at 50% 100%,#000 20%,transparent 75%);
  pointer-events:none;
}
.t05 .cta-box{position:relative;text-align:center;max-width:640px;margin:0 auto}
.t05 .cta-box .term-prompt{
  font-family:var(--font-mono);font-size:.86rem;color:var(--lime);margin-bottom:20px;display:block;
}
.t05 .cta-box h2{font-size:clamp(1.7rem,3.4vw,2.5rem);font-weight:900;letter-spacing:-.025em;margin-bottom:16px}
.t05 .cta-box>p{color:var(--text-mid);margin-bottom:34px}
.t05 .newsletter{display:flex;gap:10px;max-width:480px;margin:0 auto 14px}
.t05 .newsletter input{
  flex:1;min-width:0;
  background:#0c0e13;border:1px solid var(--line);border-radius:10px;
  padding:13px 18px;color:var(--text-hi);font-size:.93rem;
  font-family:var(--font-mono);
  transition:border-color .2s,box-shadow .2s;
}
.t05 .newsletter input::placeholder{color:var(--text-low)}
.t05 .newsletter input:focus{outline:none;border-color:var(--lime);box-shadow:0 0 0 3px var(--lime-dim)}
.t05 .newsletter-msg{min-height:1.4em;font-size:.83rem;font-family:var(--font-mono);color:var(--lime)}
.t05 .newsletter-msg.error{color:var(--red)}
.t05 .cta-sub{font-size:.8rem;color:var(--text-low)}
.t05 .sr-only{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}

/* ==========================================================
   11. 푸터
========================================================== */
.t05 .footer{background:var(--bg-0);border-top:1px solid var(--line-soft);padding:70px 0 40px}
.t05 .footer-grid{display:grid;grid-template-columns:2fr 1fr 1fr 1fr;gap:44px;margin-bottom:54px}
.t05 .footer-brand p{color:var(--text-low);font-size:.87rem;margin-top:16px;max-width:26em}
.t05 .footer-status{
  display:inline-flex;align-items:center;gap:8px;margin-top:18px;
  font-family:var(--font-mono);font-size:.76rem;color:var(--green);
  border:1px solid rgba(40,200,64,.3);background:rgba(40,200,64,.07);
  padding:6px 14px;border-radius:999px;
}
.t05 .footer-status::before{content:'';width:7px;height:7px;border-radius:50%;background:var(--green);animation:t05GlowPulse 2.4s ease-in-out infinite}
.t05 .footer h4{
  font-family:var(--font-mono);font-size:.78rem;font-weight:700;color:var(--text-low);
  letter-spacing:.1em;margin-bottom:18px;
}
.t05 .footer-col ul{display:flex;flex-direction:column;gap:11px}
.t05 .footer-col a{color:var(--text-mid);font-size:.9rem;transition:color .2s}
.t05 .footer-col a:hover{color:var(--lime)}
.t05 .footer-bottom{
  display:flex;justify-content:space-between;align-items:center;gap:16px;flex-wrap:wrap;
  padding-top:28px;border-top:1px solid var(--line-soft);
  color:var(--text-low);font-size:.82rem;
}
.t05 .footer-bottom .mono{font-size:.78rem}

/* ==========================================================
   12. 반응형
========================================================== */
@media (max-width:1024px){
  .t05 .hero-inner{grid-template-columns:1fr;gap:52px}
  .t05 .terminal{transform:none}
  .t05 .sdk-layout{grid-template-columns:1fr;gap:44px}
  .t05 .stats-band{grid-template-columns:repeat(2,1fr)}
  .t05 .testi-grid{grid-template-columns:1fr;max-width:600px;margin:0 auto}
  .t05 .footer-grid{grid-template-columns:1fr 1fr}
}
@media (max-width:860px){
  .t05 .nav-links,.t05 .nav-cta .nav-login,.t05 .nav-cta .btn-ghost{display:none}
  .t05 .hamburger{display:flex}
  .t05 .feature-grid{grid-template-columns:1fr}
  .t05 .price-grid{grid-template-columns:1fr;max-width:460px;margin:0 auto}
  .t05 .price-card.hot{order:-1}
  .t05 .section{padding:84px 0}
}
@media (max-width:560px){
  .t05 .hero{padding:64px 0 84px}
  .t05 .hero-actions .btn{width:100%}
  .t05 .stats-band{grid-template-columns:1fr 1fr;gap:14px}
  .t05 .stat{padding:26px 12px}
  .t05 .newsletter{flex-direction:column}
  .t05 .newsletter .btn{width:100%}
  .t05 .footer-grid{grid-template-columns:1fr;gap:34px}
  .t05 .term-body{font-size:.76rem;padding:18px 16px 22px;min-height:300px}
  .t05 .container{padding:0 20px}
}

/* ==========================================================
   13. 모션 최소화
========================================================== */
@media (prefers-reduced-motion:reduce){
  .t05 *,.t05 *::before,.t05 *::after{
    animation-duration:.01ms!important;animation-iteration-count:1!important;
    transition-duration:.01ms!important;
  }
  .t05 .reveal{opacity:1;transform:none}
  .t05 .cursor{animation:none;opacity:1}
}
      `}</style>

      {/* ======================= 내비게이션 ======================= */}
      <header className="nav">
        <div className="nav-inner">
          <a href="#t05-top" className="logo" aria-label="라임스택 홈" onClick={handleAnchor}>
            <LogoMark />
            라임스택<span className="tld">.dev</span>
          </a>
          <nav className="nav-links" aria-label="주요 메뉴">
            <a href="#t05-features" onClick={handleAnchor}>기능</a>
            <a href="#t05-sdk" onClick={handleAnchor}>SDK</a>
            <a href="#t05-social" onClick={handleAnchor}>고객사례</a>
            <a href="#t05-pricing" onClick={handleAnchor}>가격</a>
            <a href="#t05-faq" onClick={handleAnchor}>FAQ</a>
          </nav>
          <div className="nav-cta">
            <a href="#t05-cta" className="nav-login" onClick={handleAnchor}>로그인</a>
            <a href="#t05-pricing" className="btn btn-ghost" onClick={handleAnchor}>문서 보기</a>
            <a href="#t05-cta" className="btn btn-primary" onClick={handleAnchor}>무료로 시작</a>
            <button
              type="button"
              className={`hamburger ${menuOpen ? 'open' : ''}`}
              aria-label={menuOpen ? '메뉴 닫기' : '메뉴 열기'}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((v) => !v)}
            >
              <span /><span /><span />
            </button>
          </div>
        </div>
        <nav className={`mobile-menu ${menuOpen ? 'open' : ''}`} aria-label="모바일 메뉴">
          <a href="#t05-features" onClick={handleAnchor}>기능</a>
          <a href="#t05-sdk" onClick={handleAnchor}>SDK</a>
          <a href="#t05-social" onClick={handleAnchor}>고객사례</a>
          <a href="#t05-pricing" onClick={handleAnchor}>가격</a>
          <a href="#t05-faq" onClick={handleAnchor}>FAQ</a>
          <a href="#t05-cta" className="btn btn-primary" onClick={handleAnchor}>무료로 시작하기</a>
        </nav>
      </header>

      <main>
        {/* ======================= 히어로 ======================= */}
        <section className="hero">
          <div className="hero-glow" aria-hidden="true" />
          <div className="hero-glow g2" aria-hidden="true" />
          <div className="container hero-inner">
            <div className="hero-copy">
              <a href="#t05-sdk" className="hero-badge reveal" onClick={handleAnchor}>
                <span className="tag">v3.2</span>
                웹훅 재시도 정책 커스텀 지원 — 릴리스 노트 →
              </a>
              <h1 className="reveal d1">API 연동,<br /><span className="u">커피 식기 전에</span> 끝냅니다</h1>
              <p className="hero-sub reveal d2">
                결제·알림톡·본인인증·PG 정산까지, 파편화된 국내 API를 하나의 SDK로.{' '}
                <span className="mono">npm i @limestack/sdk</span> 한 줄이면 문서 탭 42개를 닫아도 됩니다.
              </p>
              <div className="hero-actions reveal d3">
                <a href="#t05-cta" className="btn btn-primary" onClick={handleAnchor}>
                  무료 API 키 발급 <span className="arrow" aria-hidden="true">→</span>
                </a>
                <a href="#t05-sdk" className="btn btn-ghost" onClick={handleAnchor}>라이브 데모 보기</a>
              </div>
              <ul className="hero-meta reveal d3">
                <li><Check /> 신용카드 등록 불필요</li>
                <li><Check /> 월 10만 호출 무료</li>
                <li><Check /> 5분 안에 첫 응답</li>
              </ul>
            </div>

            {/* 터미널 목업 */}
            <div className="terminal-wrap reveal d2">
              <div className="terminal" ref={terminalRef} role="img" aria-label="라임스택 SDK로 결제 API를 호출하는 터미널 예시">
                <div className="term-bar">
                  <span className="term-dot r" aria-hidden="true" />
                  <span className="term-dot y" aria-hidden="true" />
                  <span className="term-dot g" aria-hidden="true" />
                  <span className="term-title">payment.ts — limestack-demo</span>
                </div>
                <div className="term-body">
                  <pre>
                    <code aria-live="off">{renderTyped(typed)}</code>
                    <span className="cursor" aria-hidden="true" />
                  </pre>
                </div>
                <div className="term-foot">
                  <span className="status">connected · ap-northeast-2</span>
                  <span>latency 38ms</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ======================= 사용 기업 ======================= */}
        <section className="trust" aria-label="라임스택을 사용하는 기업">
          <div className="container">
            <p className="reveal">TRUSTED BY 4,200+ TEAMS</p>
            <div className="trust-logos reveal d1">
              <span>더블유쇼핑</span>
              <span className="lg-mono">codebrew_</span>
              <span>페이롤리</span>
              <span className="lg-mono">{'<banchan/>'}</span>
              <span>모빌리오</span>
              <span className="lg-mono">seoulstack</span>
              <span>큐브릿지</span>
            </div>
          </div>
        </section>

        {/* ======================= 핵심 기능 ======================= */}
        <section className="section features" id="t05-features">
          <div className="container">
            <div className="section-head reveal">
              <span className="eyebrow">core features</span>
              <h2 className="section-title">연동 지옥에서 탈출하는<br />가장 짧은 경로</h2>
              <p className="section-sub">
                PG사 문서 PDF를 인쇄해서 형광펜 칠하던 시대는 끝났습니다. 라임스택은 개발자가 "그냥 되는" 경험만 남기고 나머지를 전부 추상화합니다.
              </p>
            </div>
            <div className="feature-grid">
              {FEATURES.map((f, i) => (
                <article className={`feature-card reveal ${i % 2 === 1 ? 'd1' : ''}`} key={f.title} onPointerMove={handleCardMove}>
                  <div className="feature-icon">{f.icon}</div>
                  <h3>{f.title}</h3>
                  <p>{f.desc}</p>
                  <div className="feature-snippet" dangerouslySetInnerHTML={{ __html: f.snippet }} />
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ======================= SDK 코드 탭 ======================= */}
        <section className="section sdk" id="t05-sdk">
          <div className="container sdk-layout">
            <div className="sdk-copy reveal">
              <span className="eyebrow">developer experience</span>
              <h2>당신이 쓰는 언어로,<br />당신이 기대한 그대로</h2>
              <p>
                타입 정의는 자동 생성이 아니라 사람이 다듬었습니다. 자동완성만 따라가도 결제 플로우가 완성되는 SDK — Node.js, Python, Go, Kotlin 공식 지원.
              </p>
              <ul className="sdk-list">
                <li>
                  <span className="num">01</span>
                  <div><strong>설치하고 키 넣기</strong><span className="sdk-desc">환경변수 하나면 인증 끝. OAuth 춤은 저희가 대신 춥니다.</span></div>
                </li>
                <li>
                  <span className="num">02</span>
                  <div><strong>함수 하나 호출</strong><span className="sdk-desc">payments.create() — 파라미터는 IDE가 알려주는 대로.</span></div>
                </li>
                <li>
                  <span className="num">03</span>
                  <div><strong>웹훅으로 결과 받기</strong><span className="sdk-desc">검증된 이벤트만 도착합니다. 위조 요청은 문 앞에서 컷.</span></div>
                </li>
              </ul>
            </div>
            <div className="code-panel reveal d1">
              <div className="code-tabs" role="tablist" aria-label="SDK 언어 선택">
                {SDK_TABS.map((tab) => (
                  <button
                    type="button"
                    key={tab.id}
                    className={`code-tab ${activeTab === tab.id ? 'active' : ''}`}
                    role="tab"
                    aria-selected={activeTab === tab.id}
                    aria-controls={`t05-pane-${tab.id}`}
                    onClick={() => setActiveTab(tab.id)}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
              <div className="code-view">
                {SDK_TABS.map((tab) => (
                  activeTab === tab.id && (
                    <div
                      className="code-pane"
                      key={tab.id}
                      id={`t05-pane-${tab.id}`}
                      role="tabpanel"
                      dangerouslySetInnerHTML={{ __html: tab.html }}
                    />
                  )
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ======================= 사회적 증거 ======================= */}
        <section className="section" id="t05-social">
          <div className="container">
            <div className="section-head reveal">
              <span className="eyebrow">social proof</span>
              <h2 className="section-title">숫자는 거짓말을 안 합니다.<br />개발자도요.</h2>
              <p className="section-sub">지난 12개월, 라임스택 인프라가 실제로 기록한 수치입니다.</p>
            </div>
            <div className="stats-band">
              {STATS.map((s, i) => (
                <Stat key={s.label} {...s} delay={i > 0 ? `d${i}` : ''} reduced={reduced} />
              ))}
            </div>
            <div className="testi-grid">
              {TESTIMONIALS.map((t, i) => (
                <article className={`testi reveal ${i > 0 ? `d${i}` : ''}`} key={t.name}>
                  <span className="quote-mark" aria-hidden="true">&gt;_</span>
                  <p>{t.body}</p>
                  <div className="testi-author">
                    <span className={`avatar ${t.avatar}`} aria-hidden="true">{t.initials}</span>
                    <div>
                      <div className="name">{t.name}</div>
                      <div className="role">{t.role}</div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ======================= 가격표 ======================= */}
        <section className="section pricing" id="t05-pricing">
          <div className="container">
            <div className="section-head reveal">
              <span className="eyebrow">pricing</span>
              <h2 className="section-title">쓴 만큼만. 숨긴 요금 없이.</h2>
              <p className="section-sub">모든 플랜에 전체 API·SDK·샌드박스가 포함됩니다. 차이는 호출량과 지원 수준뿐입니다.</p>
            </div>
            <div className="price-grid">
              {PLANS.map((plan) => (
                <article className={`price-card ${plan.hot ? 'hot' : ''} reveal ${plan.delay}`} key={plan.name}>
                  {plan.hot && <span className="plan-tag">MOST POPULAR</span>}
                  <div className="plan-name">{plan.name}</div>
                  <div className="plan-price">{plan.price}</div>
                  <p className="plan-desc">{plan.desc}</p>
                  <ul className="plan-feats">
                    {plan.feats.map((feat, fi) => (
                      <li key={fi}><Check /><span>{feat}</span></li>
                    ))}
                  </ul>
                  <a href="#t05-cta" className={`btn ${plan.hot ? 'btn-primary' : 'btn-ghost'}`} onClick={handleAnchor}>
                    {plan.cta}
                  </a>
                </article>
              ))}
            </div>
            <p className="price-note reveal">
              모든 유료 플랜은 <code>연간 결제 시 2개월 무료</code>. 오픈소스 프로젝트는 Pro 플랜을 무상 지원합니다.
            </p>
          </div>
        </section>

        {/* ======================= FAQ ======================= */}
        <section className="section" id="t05-faq">
          <div className="container">
            <div className="section-head reveal">
              <span className="eyebrow">faq</span>
              <h2 className="section-title">자주 묻는 질문</h2>
              <p className="section-sub">여기 없는 질문은 Discord #ask 채널에서 평균 11분 안에 답변됩니다.</p>
            </div>
            <div className="faq-list reveal">
              {FAQS.map((faq, i) => (
                <FaqItem
                  key={faq.q}
                  q={faq.q}
                  a={faq.a}
                  open={openFaq === i}
                  onToggle={() => setOpenFaq(openFaq === i ? -1 : i)}
                />
              ))}
            </div>
          </div>
        </section>

        {/* ======================= CTA / 뉴스레터 ======================= */}
        <section className="section cta" id="t05-cta">
          <div className="container">
            <div className="cta-box reveal">
              <span className="term-prompt">$ limestack init --project my-service_</span>
              <h2>오늘 밤 배포까지<br />같이 가시죠</h2>
              <p>
                이메일만 남기면 API 키와 5분 퀵스타트 가이드를 바로 보내드립니다.<br />
                스팸 대신 월 1회 개발자 뉴스레터 — 그마저도 원클릭 해지.
              </p>
              <form className="newsletter" onSubmit={handleNewsletter} noValidate>
                <label htmlFor="t05-email" className="sr-only">이메일 주소</label>
                <input type="email" id="t05-email" name="email" placeholder="dev@yourcompany.io" required autoComplete="email" />
                <button type="submit" className="btn btn-primary">
                  API 키 받기 <span className="arrow" aria-hidden="true">→</span>
                </button>
              </form>
              <p className={`newsletter-msg ${newsMsg.error ? 'error' : ''}`} role="status" aria-live="polite">
                {newsMsg.text}
              </p>
              <p className="cta-sub">가입 후 60초 안에 첫 요청을 보낼 수 있습니다. 진짜로 재봤습니다.</p>
            </div>
          </div>
        </section>
      </main>

      {/* ======================= 푸터 ======================= */}
      <footer className="footer">
        <div className="container">
          <div className="footer-grid">
            <div className="footer-brand">
              <a href="#t05-top" className="logo" onClick={handleAnchor}>
                <LogoMark />
                라임스택<span className="tld">.dev</span>
              </a>
              <p>주식회사 라임스택 — 대한민국 개발자의 연동 시간을 되찾는 통합 API 플랫폼. 서울특별시 강남구 테헤란로 427, 15층.</p>
              <span className="footer-status">all systems operational</span>
            </div>
            <div className="footer-col">
              <h4>PRODUCT</h4>
              <ul>
                <li><a href="#t05-features" onClick={handleAnchor}>기능 소개</a></li>
                <li><a href="#t05-sdk" onClick={handleAnchor}>SDK &amp; 문서</a></li>
                <li><a href="#t05-pricing" onClick={handleAnchor}>가격 정책</a></li>
                <li><a href="#t05-cta" onClick={handleAnchor}>변경 로그</a></li>
                <li><a href="#t05-cta" onClick={handleAnchor}>시스템 상태</a></li>
              </ul>
            </div>
            <div className="footer-col">
              <h4>DEVELOPERS</h4>
              <ul>
                <li><a href="#t05-sdk" onClick={handleAnchor}>API 레퍼런스</a></li>
                <li><a href="#t05-sdk" onClick={handleAnchor}>퀵스타트 가이드</a></li>
                <li><a href="#t05-faq" onClick={handleAnchor}>마이그레이션</a></li>
                <li><a href="#t05-cta" onClick={handleAnchor}>Discord 커뮤니티</a></li>
                <li><a href="#t05-cta" onClick={handleAnchor}>GitHub</a></li>
              </ul>
            </div>
            <div className="footer-col">
              <h4>COMPANY</h4>
              <ul>
                <li><a href="#t05-social" onClick={handleAnchor}>고객 사례</a></li>
                <li><a href="#t05-cta" onClick={handleAnchor}>블로그</a></li>
                <li><a href="#t05-cta" onClick={handleAnchor}>채용 (백엔드 모집 중)</a></li>
                <li><a href="#t05-cta" onClick={handleAnchor}>이용약관</a></li>
                <li><a href="#t05-cta" onClick={handleAnchor}>개인정보처리방침</a></li>
              </ul>
            </div>
          </div>
          <div className="footer-bottom">
            <span>© 2026 LimeStack Inc. All rights reserved.</span>
            <span className="mono">사업자등록번호 220-88-77143 · 대표 한지운</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
