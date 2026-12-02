'use client'
// Causal-format case player. Every visible finding comes from bodySignState(run);
// the vitals, the body figure and the sign list all read the same state.
// Hidden variables are shown only after the player finishes and asks for the debrief.
import { useMemo, useState } from 'react'
import { CAUSAL_CASES, CAUSAL_BY_ID } from '../src/cases/causal/index.js'
import { createRun, step, rewind, activeSteps, actionById, compareWithPreferred, stateOf } from '../src/engine/run.js'
import { bodySignState, revealHidden } from '../src/engine/signs.js'
import { anchorFor } from '../src/engine/regions.js'

const PHASES = [
  { id: 'history', label: 'History' },
  { id: 'exam', label: 'Examination' },
  { id: 'test', label: 'Tests' },
  { id: 'treatment', label: 'Treatment' },
]

const VITAL_LABELS = { hr: ['Heart rate', 'bpm'], bpSys: ['Systolic BP', 'mmHg'], bpDia: ['Diastolic BP', 'mmHg'], rr: ['Resp. rate', '/min'], temp: ['Temperature', 'C'], spo2: ['SpO2', '%'] }

// Flat body figure in the same 200 x 420 space as the region anchors. Primitives only.
function BodyFigure({ visible }) {
  return (
    <svg viewBox="0 0 200 420" role="img" aria-label="Body figure showing where the visible signs are" className="causal-figure">
      <circle cx="100" cy="42" r="24" fill="#1b2c52" stroke="#3a5288" />
      <rect x="62" y="72" width="76" height="130" rx="18" fill="#1b2c52" stroke="#3a5288" />
      <rect x="24" y="76" width="30" height="130" rx="14" fill="#1b2c52" stroke="#3a5288" />
      <rect x="146" y="76" width="30" height="130" rx="14" fill="#1b2c52" stroke="#3a5288" />
      <rect x="66" y="200" width="30" height="200" rx="12" fill="#1b2c52" stroke="#3a5288" />
      <rect x="104" y="200" width="30" height="200" rx="12" fill="#1b2c52" stroke="#3a5288" />
      {visible.map((s, i) => {
        const p = anchorFor(s.region)
        return (
          <g key={s.id}>
            <circle cx={p.x} cy={p.y} r="9" fill="#ffc24b" stroke="#06122b" strokeWidth="2" />
            <text x={p.x} y={p.y + 4} textAnchor="middle" fontSize="12" fontWeight="700" fill="#06122b">{i + 1}</text>
          </g>
        )
      })}
    </svg>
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
          <div className="causal-figure-wrap">
            <BodyFigure visible={body.visible} />
          </div>
          {body.visible.length === 0 && <p className="small">Nothing abnormal is visible yet.</p>}
          <ol className="causal-signs">
            {body.visible.map(s => <li key={s.id}><b>{s.label}.</b> {s.text}</li>)}
          </ol>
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
                    <button key={a.id} className="opt" disabled={done || finished} onClick={() => act(a.id)}>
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
