import { Suspense, useEffect, useState } from 'react'
import { templates, groups } from './registry.js'

function useHashRoute() {
  const [hash, setHash] = useState(window.location.hash)
  useEffect(() => {
    const onChange = () => setHash(window.location.hash)
    window.addEventListener('hashchange', onChange)
    return () => window.removeEventListener('hashchange', onChange)
  }, [])
  return hash
}

function Gallery() {
  return (
    <div className="lib-gallery">
      <style>{`
        .lib-gallery { min-height: 100vh; background: #f4f4f6; color: #111; padding: 0 0 96px; }
        .lib-hero { padding: 72px 24px 40px; max-width: 1200px; margin: 0 auto; }
        .lib-hero__eyebrow { font-size: 13px; font-weight: 700; letter-spacing: 0.14em; color: #6366f1; text-transform: uppercase; margin: 0; }
        .lib-hero__title { font-size: clamp(30px, 5vw, 52px); font-weight: 800; margin: 12px 0 12px; letter-spacing: -0.03em; line-height: 1.1; }
        .lib-hero__desc { color: #555; font-size: clamp(15px, 2vw, 18px); margin: 0; max-width: 640px; line-height: 1.6; }
        .lib-hero__stats { display: flex; gap: 28px; margin-top: 28px; flex-wrap: wrap; }
        .lib-hero__stat b { display: block; font-size: 26px; font-weight: 800; letter-spacing: -0.02em; }
        .lib-hero__stat span { font-size: 13px; color: #777; }
        .lib-wrap { max-width: 1200px; margin: 0 auto; padding: 0 24px; }
        .lib-group { margin-top: 52px; }
        .lib-group__head { display: flex; align-items: baseline; gap: 12px; margin-bottom: 18px; border-bottom: 1px solid #e2e2e8; padding-bottom: 12px; }
        .lib-group__title { font-size: 21px; font-weight: 800; margin: 0; letter-spacing: -0.02em; }
        .lib-group__count { font-size: 13px; color: #999; font-weight: 600; }
        .lib-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(288px, 1fr)); gap: 18px; }
        .lib-card { display: flex; flex-direction: column; text-decoration: none; color: inherit; background: #fff; border-radius: 18px; overflow: hidden; border: 1px solid #e6e6ec; transition: transform 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease; }
        .lib-card:hover { transform: translateY(-4px); box-shadow: 0 18px 40px rgba(20,20,40,0.14); border-color: #d0d0e0; }
        .lib-card__thumb { position: relative; height: 150px; display: flex; align-items: flex-end; padding: 16px; }
        .lib-card__num { font-size: 15px; font-weight: 800; color: rgba(255,255,255,0.92); letter-spacing: 0.02em; background: rgba(0,0,0,0.22); backdrop-filter: blur(6px); padding: 5px 11px; border-radius: 999px; }
        .lib-card__tag { position: absolute; top: 14px; right: 14px; font-size: 11px; font-weight: 700; color: #fff; background: rgba(0,0,0,0.3); backdrop-filter: blur(6px); padding: 5px 10px; border-radius: 999px; letter-spacing: 0.02em; }
        .lib-card__body { padding: 16px 18px 20px; flex: 1; display: flex; flex-direction: column; }
        .lib-card__brand { font-size: 12px; color: #6366f1; font-weight: 700; margin: 0 0 5px; letter-spacing: 0.01em; }
        .lib-card__name { font-size: 17px; font-weight: 700; margin: 0 0 8px; letter-spacing: -0.01em; }
        .lib-card__concept { font-size: 13px; color: #666; margin: 0; line-height: 1.55; }
        .lib-card__cta { margin-top: 14px; font-size: 13px; font-weight: 700; color: #111; display: inline-flex; align-items: center; gap: 5px; }
        .lib-card:hover .lib-card__cta { color: #6366f1; }
        .lib-foot { max-width: 1200px; margin: 72px auto 0; padding: 28px 24px 0; border-top: 1px solid #e2e2e8; color: #999; font-size: 13px; line-height: 1.7; }
      `}</style>

      <header className="lib-hero">
        <p className="lib-hero__eyebrow">Landing Page Template Library</p>
        <h1 className="lib-hero__title">랜딩페이지 템플릿 라이브러리</h1>
        <p className="lib-hero__desc">
          회원사 외주 제작에 바로 투입할 수 있는 프리미엄 React 랜딩페이지 30종.
          업종별로 완전히 다른 아트 디렉션, 반응형 레이아웃, 스크롤 인터랙션을 갖췄습니다.
        </p>
        <div className="lib-hero__stats">
          <div className="lib-hero__stat"><b>30</b><span>템플릿</span></div>
          <div className="lib-hero__stat"><b>6</b><span>업종 그룹</span></div>
          <div className="lib-hero__stat"><b>React 18</b><span>컴포넌트 단위 이식</span></div>
          <div className="lib-hero__stat"><b>0</b><span>외부 이미지 의존</span></div>
        </div>
      </header>

      <div className="lib-wrap">
        {groups.map((group) => {
          const items = templates.filter((t) => t.group === group)
          if (!items.length) return null
          return (
            <section className="lib-group" key={group}>
              <div className="lib-group__head">
                <h2 className="lib-group__title">{group}</h2>
                <span className="lib-group__count">{items.length}종</span>
              </div>
              <div className="lib-grid">
                {items.map((t) => (
                  <a className="lib-card" href={`#/t/${t.id}`} key={t.id}>
                    <div className="lib-card__thumb" style={{ background: t.color }}>
                      <span className="lib-card__tag">{t.tag}</span>
                      <span className="lib-card__num">No.{t.id}</span>
                    </div>
                    <div className="lib-card__body">
                      <p className="lib-card__brand">{t.brand}</p>
                      <h3 className="lib-card__name">{t.name}</h3>
                      <p className="lib-card__concept">{t.concept}</p>
                      <span className="lib-card__cta">미리보기 →</span>
                    </div>
                  </a>
                ))}
              </div>
            </section>
          )
        })}
      </div>

      <footer className="lib-foot">
        각 템플릿은 <code>src/templates/</code> 아래 독립된 <code>.jsx</code> 파일 하나로 완결되어 있어,
        파일 하나만 복사하면 회원사 프로젝트에 그대로 이식할 수 있습니다. 스타일은 템플릿별 고유 클래스로
        스코프되어 서로 충돌하지 않습니다.
      </footer>
    </div>
  )
}

function Loader({ template }) {
  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 20,
        background: '#0d0d12',
        color: '#fff',
      }}
    >
      <div
        style={{
          width: 44,
          height: 44,
          borderRadius: '50%',
          border: '3px solid rgba(255,255,255,0.18)',
          borderTopColor: '#fff',
          animation: 'libspin 0.8s linear infinite',
        }}
      />
      <p style={{ margin: 0, fontSize: 14, letterSpacing: '0.02em', opacity: 0.8 }}>
        No.{template.id} · {template.name} 불러오는 중…
      </p>
      <style>{`@keyframes libspin { to { transform: rotate(360deg); } }`}</style>
    </div>
  )
}

function TemplateView({ template }) {
  const Comp = template.component
  return (
    <div>
      <style>{`
        .lib-back { position: fixed; bottom: 24px; right: 24px; z-index: 99999; background: rgba(17,17,17,0.86); color: #fff; border: none; border-radius: 999px; padding: 12px 20px; font-size: 14px; font-weight: 700; backdrop-filter: blur(8px); box-shadow: 0 8px 24px rgba(0,0,0,0.28); transition: background 0.18s ease, transform 0.18s ease; }
        .lib-back:hover { background: #000; transform: translateY(-2px); }
      `}</style>
      <Suspense fallback={<Loader template={template} />}>
        <Comp />
      </Suspense>
      <button className="lib-back" onClick={() => (window.location.hash = '')}>
        ← 템플릿 목록
      </button>
    </div>
  )
}

export default function App() {
  const hash = useHashRoute()
  const match = hash.match(/^#\/t\/(\w+)/)
  const template = match ? templates.find((t) => t.id === match[1]) : null

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [hash])

  return template ? <TemplateView template={template} /> : <Gallery />
}
