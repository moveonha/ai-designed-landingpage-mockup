// jsdom 위에서 30개 템플릿을 실제로 마운트해 런타임 크래시를 검출하는 스모크 테스트.
// useEffect / IntersectionObserver / matchMedia / rAF 등을 폴리필해 브라우저와 동등한 환경을 만든 뒤,
// 각 컴포넌트를 mount → 300ms 경과(setInterval/타이핑 애니메이션 tick) → unmount 하며 오류를 수집한다.
import { JSDOM } from 'jsdom'

const dom = new JSDOM('<!doctype html><html><head></head><body><div id="root"></div></body></html>', {
  url: 'http://localhost/',
  pretendToBeVisual: true,
})
const { window } = dom

// ── 전역 주입 ─────────────────────────────────────────────
globalThis.window = window
globalThis.document = window.document
try {
  Object.defineProperty(globalThis, 'navigator', { value: window.navigator, configurable: true })
} catch {
  // Node 24 내장 navigator를 그대로 사용 (userAgent 존재)
}
globalThis.HTMLElement = window.HTMLElement
globalThis.Node = window.Node
globalThis.getComputedStyle = window.getComputedStyle.bind(window)
globalThis.IS_REACT_ACT_ENVIRONMENT = true

// ── 브라우저 API 폴리필 (jsdom 미지원분) ──────────────────
class IO {
  constructor(cb) { this.cb = cb }
  observe(el) { this.cb([{ isIntersecting: true, intersectionRatio: 1, target: el }], this) }
  unobserve() {}
  disconnect() {}
  takeRecords() { return [] }
}
window.IntersectionObserver = IO
globalThis.IntersectionObserver = IO

class RO { observe() {} unobserve() {} disconnect() {} }
window.ResizeObserver = RO
globalThis.ResizeObserver = RO

if (!window.matchMedia) {
  window.matchMedia = (q) => ({
    matches: false, media: q, onchange: null,
    addEventListener() {}, removeEventListener() {},
    addListener() {}, removeListener() {}, dispatchEvent() { return false },
  })
}
globalThis.matchMedia = window.matchMedia

const raf = (cb) => window.setTimeout(() => cb(Date.now()), 16)
window.requestAnimationFrame = raf
globalThis.requestAnimationFrame = raf
window.cancelAnimationFrame = (id) => window.clearTimeout(id)
globalThis.cancelAnimationFrame = window.cancelAnimationFrame
window.scrollTo = () => {}
globalThis.scrollTo = window.scrollTo

// ── React 오류 수집: console.error를 후킹 ──────────────────
const errors = []
const origError = console.error
console.error = (...args) => {
  errors.push(args.map((a) => (a && a.stack) || String(a)).join(' '))
}

const { comps, act, createRoot, React, Suspense } = await import('./entry.bundle.mjs')

const sleep = (ms) => new Promise((r) => setTimeout(r, ms))
const results = []

for (const { name, C } of comps) {
  const container = document.createElement('div')
  document.body.appendChild(container)
  const before = errors.length
  let crash = null
  try {
    const root = createRoot(container)
    await act(async () => {
      root.render(React.createElement(Suspense, { fallback: null }, React.createElement(C)))
    })
    // 타이머 기반 애니메이션(타이핑, 카운트다운, 카운트업)이 한두 tick 돌게 둔다
    await act(async () => { await sleep(320) })
    const html = container.innerHTML.length
    await act(async () => { root.unmount() })
    const newErrors = errors.slice(before)
    results.push({ name, ok: newErrors.length === 0, htmlLen: html, errs: newErrors })
  } catch (e) {
    crash = (e && e.stack) || String(e)
    results.push({ name, ok: false, htmlLen: 0, errs: [crash] })
  }
  document.body.removeChild(container)
}

console.error = origError

let pass = 0
for (const r of results) {
  if (r.ok) {
    pass++
    origError.call(console, `  ✅ ${r.name.padEnd(22)} rendered (${r.htmlLen.toLocaleString()} chars DOM)`)
  } else {
    origError.call(console, `  ❌ ${r.name.padEnd(22)} — ${r.errs.length} issue(s)`)
    for (const e of r.errs.slice(0, 2)) {
      origError.call(console, `       ${e.split('\n').slice(0, 3).join('\n       ').slice(0, 500)}`)
    }
  }
}
origError.call(console, `\n=== ${pass}/${results.length} 컴포넌트 정상 렌더 ===`)
process.exit(pass === results.length ? 0 : 1)
