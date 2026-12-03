'use client'
// Causal-format case player. Every visible finding comes from bodySignState(run);
// the vitals, the body figure and the sign list all read the same state.
// Hidden variables are shown only after the player finishes and asks for the debrief.
import { useEffect, useMemo, useState } from 'react'
import { CAUSAL_CASES, CAUSAL_BY_ID } from '../src/cases/causal/index.js'
import { createRun, step, rewind, activeSteps, actionById, compareWithPreferred, stateOf } from '../src/engine/run.js'
import { bodySignState, revealHidden } from '../src/engine/signs.js'
import { markerPlacements, breathingPeriodSeconds, webglAvailable, figureVariantFromText, figureAgeFromText, characterHeightScale, bodyCues, severityLevel, signLegend } from '../src/engine/body.js'
import CausalBody3D from './CausalBody3D.jsx'
import { useCharacter } from './body/loadCharacter.js'
import { tintSkin } from './body/characterPose.js'

const PHASES = [
  { id: 'history', label: 'History' },
  { id: 'exam', label: 'Examination' },
  { id: 'test', label: 'Tests' },
  { id: 'treatment', label: 'Treatment' },
]

const VITAL_LABELS = { hr: ['Heart rate', 'bpm'], bpSys: ['Systolic BP', 'mmHg'], bpDia: ['Diastolic BP', 'mmHg'], rr: ['Resp. rate', '/min'], temp: ['Temperature', 'C'], spo2: ['SpO2', '%'] }

// Flat body figure in the same 200 x 420 space as the region anchors. Primitives only.
// Markers come from markerPlacements(), so every visible sign gets its own dot.
function BodyFigure({ markers }) {
  return (
    <svg viewBox="0 0 200 420" role="img" aria-label={markers.length ? `Body figure with ${markers.length} visible sign marker(s)` : 'Body figure, nothing abnormal visible yet'} className="causal-figure">
      <circle cx="100" cy="42" r="24" fill="#1b2c52" stroke="#3a5288" />
      <rect x="62" y="72" width="76" height="130" rx="18" fill="#1b2c52" stroke="#3a5288" />
      <rect x="24" y="76" width="30" height="130" rx="14" fill="#1b2c52" stroke="#3a5288" />
      <rect x="146" y="76" width="30" height="130" rx="14" fill="#1b2c52" stroke="#3a5288" />
      <rect x="66" y="200" width="30" height="200" rx="12" fill="#1b2c52" stroke="#3a5288" />
      <rect x="104" y="200" width="30" height="200" rx="12" fill="#1b2c52" stroke="#3a5288" />
      {markers.map(m => (
        <g key={m.id}>
          <circle cx={m.x} cy={m.y} r="9" fill="#ffc24b" stroke="#06122b" strokeWidth="2" />
          <text x={m.x} y={m.y + 4} textAnchor="middle" fontSize="12" fontWeight="700" fill="#06122b">{m.number}</text>
        </g>
      ))}
    </svg>
  )
}

// Shows the 3D body when WebGL works, and the flat figure otherwise or on request.
// The flat figure is always one tap away, and it is the fallback if 3D fails.
// Signs in these regions put the 3D figure on the exam couch (seated). Leg signs keep it standing.
const SEATED_REGIONS = ['chest', 'abdomen', 'neck']

// Test hooks, only with URL flags: ?audit=1 holds the 3D body still; ?nocues=1 turns the body cues off.
function auditFlag(name) {
  return typeof window !== 'undefined' && new URLSearchParams(window.location.search).has(name)
}

function BodyView({ markers, breathingPeriod, variant, cues, reduceMotion, severity, fullBody, seated }) {
  const [view, setView] = useState('flat')
  const [webgl, setWebgl] = useState(false)
  useEffect(() => {
    const ok = webglAvailable()
    setWebgl(ok)
    if (ok) setView('3d')
  }, [])
  // The optional Mixamo character loads here (the caller), never inside CausalBody3D. Null keeps the procedural body.
  // Children too: the character is scaled down by age (variant.heightScale). Remy is the default for every case:
  // on screen the female model (Shannon) still reads as male (audit/round-4.md), so the member switches to her by hand.
  // The name is shown only when a character file really loaded.
  const [swapped, setSwapped] = useState(false)
  const sexShown = swapped ? 'female' : 'male'
  const character = useCharacter(webgl, sexShown)
  const characterName = sexShown === 'female' ? 'Shannon' : 'Remy'
  const otherName = sexShown === 'female' ? 'Remy' : 'Shannon'
  const cueKey = cues.join(',')
  useEffect(() => { if (character) tintSkin(character, cues) }, [character, cueKey]) // eslint-disable-line react-hooks/exhaustive-deps
  const flat = <BodyFigure markers={markers} />
  return (
    <div>
      <div className="causal-view-toggle" role="group" aria-label="Body view">
        {webgl && <button className="opt small-opt" aria-pressed={view === '3d'} onClick={() => setView('3d')}>3D body</button>}
        <button className="opt small-opt" aria-pressed={view === 'flat'} onClick={() => setView('flat')}>Flat figure</button>
      </div>
      {view === '3d' && webgl && character && (
        <div className="causal-character-line">
          <span>Character: <strong>{characterName}</strong></span>
          <button className="opt small-opt" onClick={() => setSwapped(v => !v)}>Switch to {otherName}</button>
        </div>
      )}
      {view === '3d' && webgl
        ? <CausalBody3D markers={markers} breathingPeriod={breathingPeriod} variant={variant} cues={cues} reduceMotion={reduceMotion} character={character} fullBody={fullBody} seated={seated} severity={severity} fallback={flat} />
        : <div className="causal-figure-wrap">{flat}</div>}
    </div>
  )
}

function VitalsRow({ vitals }) {
  if (!vitals) return <p className="small">No vitals are set for this case yet (draft).</p>
  return (
    <div className="vitals">
      {Object.keys(vitals).map(k => {
        const [label, unit] = VITAL_LABELS[k] || [k, '']
        const v = Math.round(vitals[k] * 10) / 10
        return (
          <div className="vital" key={k}>
            <div className="name">{label}</div>
            <div className="val">{v}<span className="unit"> {unit}</span></div>
          </div>
        )
      })}
    </div>
  )
}

export function CausalCase({ caseId, seed = 1 }) {
  const caseFile = CAUSAL_BY_ID[caseId]
  const [run, setRun] = useState(() => (caseFile ? createRun(caseFile, seed) : null))
  const [finished, setFinished] = useState(false)

  const body = useMemo(() => (run ? bodySignState(run) : null), [run])
  const markers = useMemo(() => (body ? markerPlacements(body.visible) : []), [body])
  // Visual cues for the 3D body (pale, sweaty, spots...) come from the visible sign wording.
  // ?nocues=1 (test hook for the presentation auditor) keeps the markers but turns off the body cues.
  const cues = useMemo(() => (body && !auditFlag('nocues') ? bodyCues(body.visible) : []), [body])
  // How strong the visible signs look follows the run's illness value (0.5 when the case hides it).
  const severity = useMemo(() => severityLevel(body ? body.illness : undefined), [body])
  // Leg signs need the whole figure in view; otherwise the camera stays on the upper body.
  const fullBody = Boolean(body && body.visible.some(s => s.region === 'leg'))
  // Chest, belly and throat or neck signs: the figure sits on the exam couch, unless a leg sign needs it standing.
  const seated = Boolean(body && !fullBody && body.visible.some(s => SEATED_REGIONS.includes(s.region)))
  // Legend: each mark's sign name next to the effect it has on the body.
  const legend = useMemo(() => (body ? signLegend(body.visible, markers) : []), [body, markers])
  // Reduced motion: no breathing animation in the 3D body (the rate is still shown as a number).
  // ?audit=1 (test hook) also holds the body still, so two screenshots differ only by the cues.
  const reduceMotion = (typeof window !== 'undefined' && Boolean(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches)) || auditFlag('audit')
  const breathingPeriod = !reduceMotion && body && body.vitals ? breathingPeriodSeconds(body.vitals.rr) : null
  // Age and sex are not fields of the causal schema, so the figure reads them from the vignette.
  const variant = useMemo(() => {
    if (!caseFile) return null
    const base = figureVariantFromText(caseFile.vignette)
    return { ...base, heightScale: characterHeightScale(base, figureAgeFromText(caseFile.vignette)) }
  }, [caseFile])
  const taken = useMemo(() => (run ? activeSteps(run) : []), [run])
  const verdict = useMemo(() => (run && finished ? compareWithPreferred(run) : null), [run, finished])
  const hidden = useMemo(() => (run && finished ? revealHidden(run) : null), [run, finished])

  if (!caseFile) {
    return (
      <div className="page">
        <p>This case is not in the causal format.</p>
        <a href="/causal">Back to the causal cases</a>
      </div>
    )
  }

  const act = actionId => { setRun(r => step(r, actionId)) }
  const undoTo = keep => { setRun(r => rewind(r, keep)); setFinished(false) }
  const lastId = taken[taken.length - 1]
  const lastAction = lastId ? actionById(caseFile, lastId) : null
  const clock = stateOf(run).clock
  const draft = caseFile.reviewStatus !== 'reviewed'

  return (
    <div className="page causal">
      <div className="topbar">
        <a href="/causal" className="small">Cases</a>
      </div>
      <h1 className="causal-title">{caseFile.title}</h1>
      {draft && (
        <p className="causal-banner" role="note">
          Draft, not yet reviewed by a clinician. Educational simulation only, not clinical decision support.
        </p>
      )}
      <p className="vignette">{caseFile.vignette}</p>
      <p className="small">Clock: {clock} min elapsed</p>

      <div className="causal-grid">
        <section className="causal-panel" aria-labelledby="signs-h">
          <h2 id="signs-h">What you can see</h2>
          <BodyView markers={markers} breathingPeriod={breathingPeriod} variant={variant} cues={cues} reduceMotion={reduceMotion} severity={severity} fullBody={fullBody} seated={seated} />
          {body.visible.length === 0 && <p className="small">Nothing abnormal is visible yet.</p>}
          <ol className="causal-signs">
            {markers.map(m => <li key={m.id} value={m.number}><b>{m.label}.</b> {m.text}</li>)}
          </ol>
          {legend.length > 0 && (
            <div className="causal-legend-wrap">
              <h3 className="small">How the body shows each sign</h3>
              <ul className="causal-legend" aria-label="Legend: what each sign looks like on the body">
                {legend.map(row => (
                  <li key={row.id}>
                    <b>{row.number}. {row.label}:</b>{' '}
                    {row.drawn ? row.effects.join('; ') : 'listed only, not drawn on the body'}
                  </li>
                ))}
              </ul>
            </div>
          )}
          {body.notShownCount > 0 && <p className="small">{body.notShownCount} more finding(s) not shown yet. Examine or test to learn more.</p>}
          <h3 className="small">Vitals</h3>
          <VitalsRow vitals={body.vitals} />
        </section>

        <section className="causal-panel" aria-labelledby="act-h">
          <h2 id="act-h">What do you do next?</h2>
          {PHASES.map(ph => {
            const actions = caseFile.actions.filter(a => a.phase === ph.id)
            if (!actions.length) return null
            return (
              <div key={ph.id} className="causal-phase">
                <h3 className="small">{ph.label}</h3>
                {actions.map(a => {
                  const done = taken.includes(a.id)
                  return (
                    <button key={a.id} className="opt" data-action={a.id} disabled={done || finished} onClick={() => act(a.id)}>
                      {a.label} <span className="small">({a.minutes} min){done ? ' - done' : ''}</span>
                    </button>
                  )
                })}
              </div>
            )
          })}

          {lastAction && (
            <div className="causal-result" aria-live="polite">
              <p><b>Result:</b> {lastAction.result}</p>
            </div>
          )}

          <h3 className="small">Your path so far</h3>
          {taken.length === 0 && <p className="small">No steps yet.</p>}
          <ol className="causal-path">
            {taken.map((id, i) => (
              <li key={`${id}-${i}`}>
                {actionById(caseFile, id).label}{' '}
                {!finished && <button className="btn ghost small-btn" onClick={() => undoTo(i)}>Undo to here</button>}
              </li>
            ))}
          </ol>

          {!finished && (
            <button className="btn" disabled={taken.length === 0} onClick={() => setFinished(true)}>Finish and see the debrief</button>
          )}

          {finished && verdict && (
            <div className="causal-debrief">
              <h2>Debrief</h2>
              <p className={`verdict ${verdict.outcome.kind}`}><b>{verdict.outcome.kind.replace('_', ' ')}.</b> {verdict.outcome.text}</p>
              {verdict.risksRaised.map(r => <p key={r.id} className="small">{r.text}</p>)}
              {verdict.missing.length > 0 && <p className="small">Preferred steps you did not take: {verdict.missing.map(id => actionById(caseFile, id).label).join('; ')}.</p>}
              {taken.map((id, i) => <p key={`d-${id}-${i}`} className="small">{actionById(caseFile, id).debrief}</p>)}
              <h3 className="small">Teaching points</h3>
              <ul>{caseFile.pearls.map((p, i) => <li key={i} className="small">{p}</li>)}</ul>
              <h3 className="small">Under the hood (hidden values, after the debrief)</h3>
              <ul>
                {hidden.map(v => <li key={v.id} className="small">{v.label}: {Math.round(v.value * 100) / 100}{v.hidden ? ' (hidden)' : ''}</li>)}
              </ul>
              <button className="btn ghost" onClick={() => setFinished(false)}>Keep going</button>
            </div>
          )}
        </section>
      </div>
    </div>
  )
}

export function CausalIndex() {
  return (
    <div className="page causal">
      <div className="topbar"><a href="/" className="small">Home</a></div>
      <h1 className="causal-title">Causal cases (new format)</h1>
      <p className="vignette">Each finding comes from one shared list. Vitals move only through complications. Drafts are marked.</p>
      <div className="casegrid">
        {CAUSAL_CASES.map(c => (
          <a key={c.id} href={`/causal/${c.id}`} className="card clickable">
            <h3>{c.title}</h3>
            <p className="sub">{c.organism}</p>
            <p className="small">{c.reviewStatus === 'reviewed' ? 'Reviewed' : 'Needs clinician review'}</p>
          </a>
        ))}
      </div>
    </div>
  )
}

export default CausalCase
