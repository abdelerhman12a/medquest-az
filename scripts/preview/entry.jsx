// Single-file preview entry. Renders the existing home, section and case pages
// in the browser, with a hash router and an in-page API (the same route handlers
// the Next app uses). No network: any other request is refused.
import { useEffect, useMemo, useState, Suspense } from 'react'
import { createRoot } from 'react-dom/client'
import '../../app/globals.css'
import { pathFromHash } from './hash.js'
import HomePage from '../../app/page.jsx'
import SectionPage from '../../app/section/[sectionId]/page.jsx'
import GameClient from '../../components/GameClient.jsx'
import { CausalCase, CausalIndex } from '../../components/CausalCase.jsx'
import EducationalNotice from '../../components/EducationalNotice.jsx'
import { CAUSAL_BY_ID } from '../../src/cases/causal/index.js'
import * as casesRoute from '../../app/api/cases/route.js'
import * as caseRoute from '../../app/api/case/[id]/route.js'
import * as answerRoute from '../../app/api/case/[id]/answer/route.js'

const API_CASE = /^\/api\/case\/([^/]+)$/
const API_ANSWER = /^\/api\/case\/([^/]+)\/answer$/

const nativeFetch = window.fetch.bind(window)
window.fetch = async (input, init = {}) => {
  // Blob URLs are made in this page (for example the optional character's textures). They make no request.
  const raw = typeof input === 'string' ? input : input.url
  if (typeof raw === 'string' && raw.startsWith('blob:')) return nativeFetch(input, init)
  const url = new URL(typeof input === 'string' ? input : input.url, 'http://preview.local/')
  if (url.pathname === '/api/cases') return casesRoute.GET()
  const a = url.pathname.match(API_ANSWER)
  if (a && (init.method || 'GET').toUpperCase() === 'POST') {
    const req = new Request('http://preview.local' + url.pathname, { method: 'POST', headers: init.headers, body: init.body })
    return answerRoute.POST(req, { params: Promise.resolve({ id: decodeURIComponent(a[1]) }) })
  }
  const c = url.pathname.match(API_CASE)
  if (c) return caseRoute.GET(null, { params: Promise.resolve({ id: decodeURIComponent(c[1]) }) })
  // Model and texture files are not in this preview. Refuse without a request.
  throw new TypeError('Not available in the preview: ' + url.pathname)
}

function useHashPath() {
  const read = () => pathFromHash(window.location.hash)
  const [path, setPath] = useState(read)
  useEffect(() => {
    const on = () => { setPath(read()); window.scrollTo(0, 0) }
    window.addEventListener('hashchange', on)
    return () => window.removeEventListener('hashchange', on)
  }, [])
  return path
}

function SectionRoute({ sectionId }) {
  const params = useMemo(() => Promise.resolve({ sectionId }), [sectionId])
  return <SectionPage params={params} />
}

function Preview() {
  const path = useHashPath()
  let page
  const sec = path.match(/^\/section\/([^/]+)$/)
  const cas = path.match(/^\/case\/([^/]+)$/)
  const causal = path.match(/^\/causal\/([^/]+)$/)
  if (path === '/' || path === '') page = <HomePage />
  else if (path === '/causal') page = <CausalIndex />
  else if (causal) page = <CausalCase key={causal[1]} caseId={causal[1]} />
  else if (sec) page = <SectionRoute key={sec[1]} sectionId={sec[1]} />
  else if (cas && CAUSAL_BY_ID[cas[1]]) page = <CausalCase key={cas[1]} caseId={cas[1]} />
  else if (cas) page = <GameClient key={cas[1]} caseId={cas[1]} />
  else page = <HomePage />
  return (
    <>
      <div className="preview-banner" role="note">
        {__PREVIEW_BODY_NOTE__}
      </div>
      {(path === '/' || path === '') && (
        <div className="page">
          <a href="/causal" className="card clickable" style={{display:'block',padding:'16px',fontSize:'16px',fontWeight:700,textAlign:'center',border:'2px solid #3ee6c4'}}>
            Open the new cases with the 3D body (stages 1 to 6)
          </a>
        </div>
      )}
      <Suspense fallback={<div className="page"><p className="small">Loading...</p></div>}>{page}</Suspense>
      <EducationalNotice />
    </>
  )
}

// Links inside the preview stay inside it.
document.addEventListener('click', e => {
  const a = e.target && e.target.closest ? e.target.closest('a[href]') : null
  if (!a) return
  const href = a.getAttribute('href')
  if (href && href.startsWith('/') && !href.startsWith('//')) {
    e.preventDefault()
    window.location.hash = href
  }
})

const style = document.createElement('style')
style.textContent = '.preview-banner{background:#3a2a05;color:#ffe9b0;font-size:13px;padding:8px 14px;line-height:1.45;border-bottom:1px solid #6b4d0c}'
document.head.appendChild(style)

createRoot(document.getElementById('root')).render(<Preview />)
