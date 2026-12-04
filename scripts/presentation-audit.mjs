#!/usr/bin/env node
// Presentation auditor. Opens each causal case in headless Chromium at 390x844 (or AUDIT_VIEWPORT, e.g. 360x640),
// as Remy and as Shannon, at the default step and after a few actions, and checks the 3D view against the case
// data: the signs shown, the markers on screen and not hidden, the numbered badges, the figure's size in the frame,
// the posture, the body cues, and a visible change at each sign that has a body cue (cues on against cues off).
// Writes one contact sheet per case to docs/evidence/presentation/ and the table to docs/PRESENTATION-AUDIT.md.
// Needs the dev server (npm run dev, port 3100) or AUDIT_BASE. Exit code 1 when any case fails.
// Usage: npm run presentation-audit   (AUDIT_CASES=id1,id2 runs some cases; AUDIT_VIEWPORT=360x640 another size)
import { mkdirSync, writeFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import puppeteer from 'puppeteer-core'
import sharp from 'sharp'
import { CAUSAL_CASES } from '../src/cases/causal/index.js'
import { NOTICE_KEY } from '../lib/disclaimer.js'
import { createRun, step } from '../src/engine/run.js'
import { bodySignState } from '../src/engine/signs.js'
import { bodyCues } from '../src/engine/body.js'
import {
  THRESHOLDS, markerChecks, signSetChecks, badgeChecks, coverageChecks, postureChecks, cueChecks,
  changedPixels, changedColourGroups, effectCheck, zoneCheck, verdict,
} from './presentation/checks.mjs'

const here = dirname(fileURLToPath(import.meta.url))
const repo = resolve(here, '..')
const OUT = resolve(repo, 'docs/evidence/presentation')
const DOC = resolve(repo, 'docs/PRESENTATION-AUDIT.md')
const BASE = process.env.AUDIT_BASE || 'http://127.0.0.1:3100'
const [VW, VH] = (process.env.AUDIT_VIEWPORT || '390x844').split('x').map(Number)
const LATER_STEPS = 3
const SEED = 1
const SHANNON = 'Switch to Shannon'
const sleep = ms => new Promise(r => setTimeout(r, ms))

// One screenshot of the 3D body with the page's own readout (window.__causalAudit) and the DOM counts.
async function snapshot(page, clicked) {
  // wait for fresh frames after the last action or switch, so the figure and markers have updated
  const f0 = await page.evaluate(() => (window.__causalAudit ? window.__causalAudit.frames : 0))
  await page.waitForFunction(f => Boolean(window.__causalAudit && window.__causalAudit.frames > f + 40), { timeout: 240000 }, f0)
  await sleep(400)
  const payload = await page.evaluate(() => window.__causalAudit)
  const listCount = await page.$$eval('ol.causal-signs li', els => els.length)
  const badgeTexts = await page.$$eval('.causal-badge', els => els.map(e => e.textContent.trim()))
  const el = await page.$('.causal-body3d')
  const png = await el.screenshot({ type: 'png' })
  return { clicked, payload, listCount, badgeTexts, png }
}

// Presses the first enabled action in the phases and returns its id.
async function clickFirstAction(page) {
  return page.evaluate(() => {
    const b = Array.from(document.querySelectorAll('.causal-phase button.opt')).find(x => !x.disabled)
    if (!b) return null
    const id = b.getAttribute('data-action')
    b.click()
    return id
  })
}

// One page visit: the default step, then the same case after LATER_STEPS actions.
async function session(browser, caseId, { nocues, female }) {
  const page = await browser.newPage()
  try {
    await page.setViewport({ width: VW, height: VH, deviceScaleFactor: 1 })
    // the first-visit notice is remembered in the browser; mark it as read so it does not cover the figure
    await page.evaluateOnNewDocument(key => { try { window.localStorage.setItem(key, '1') } catch {} }, NOTICE_KEY)
    const flags = ['audit=1', nocues ? 'nocues=1' : ''].filter(Boolean).join('&')
    await page.goto(`${BASE}/causal/${caseId}?${flags}`, { waitUntil: 'load', timeout: 180000 })
    // the fixed notice footer would sit over the bottom of the figure in every picture; hide it for the audit only
    await page.addStyleTag({ content: '.edu-footer { display: none !important; }' })
    await page.waitForFunction(() => Boolean(window.__causalAudit), { timeout: 120000 })
    if (female) {
      // The switch button renders a moment after the scene is ready, so wait for it before clicking.
      const offered = await page.waitForFunction(label => {
        const b = Array.from(document.querySelectorAll('button')).find(x => x.textContent.includes(label))
        if (b) b.click()
        return Boolean(b)
      }, { timeout: 60000 }, SHANNON).then(h => h.jsonValue()).catch(() => false)
      if (!offered) return { error: 'Shannon is not offered on this page' }
      await page.waitForFunction(() => Boolean(window.__causalAudit && window.__causalAudit.character === true), { timeout: 120000 })
      await sleep(2000)
    }
    const snaps = [await snapshot(page, [])]
    const clicked = []
    for (let i = 0; i < LATER_STEPS; i++) {
      const id = await clickFirstAction(page)
      if (!id) break
      clicked.push(id)
      await sleep(900)
    }
    await sleep(600)
    snaps.push(await snapshot(page, clicked))
    return { snaps }
  } catch (e) {
    console.log(`  ${caseId} ${female ? 'Shannon' : 'Remy'} ${nocues ? 'cues off' : 'cues on'}: ${String(e.message).split('\n')[0]}`)
    return { error: 'the 3D page did not render in time' }
  } finally {
    await page.close()
  }
}

// Pixel check for one marker: changed pixels around it, cues on against cues off.
async function changedAt(normalPng, plainPng, payload, m) {
  const a = await sharp(normalPng).ensureAlpha().raw().toBuffer({ resolveWithObject: true })
  const b = await sharp(plainPng).ensureAlpha().raw().toBuffer({ resolveWithObject: true })
  const sx = a.info.width / payload.width
  const sy = a.info.height / payload.height
  const at = [a.data, b.data, a.info.width, a.info.height, m.x * sx, m.y * sy, THRESHOLDS.regionPx * sx]
  return { changed: changedPixels(...at), groups: changedColourGroups(...at) }
}

// Every check for one step of one character.
async function evaluateStep(caseFile, who, label, snap, plain) {
  const reasons = []
  const notes = []
  const p = snap.payload
  if (!p) return { reasons: ['no 3D view'], notes }
  if (who === 'Shannon' && !p.character) reasons.push('Shannon did not load on the figure')
  // The expected signs come from the case data, replayed with the same actions the page took.
  let run = createRun(caseFile, SEED)
  for (const id of snap.clicked) run = step(run, id)
  const visible = bodySignState(run).visible
  reasons.push(...signSetChecks(p, visible.map(s => s.id)))
  reasons.push(...markerChecks(p))
  reasons.push(...badgeChecks(p, snap.listCount, snap.badgeTexts))
  reasons.push(...coverageChecks(p))
  reasons.push(...postureChecks(p, visible))
  reasons.push(...cueChecks(p, bodyCues(visible)))
  if (plain && plain.payload && plain.clicked.join() === snap.clicked.join()) {
    for (const m of p.markers) {
      const cues = bodyCues([{ label: m.label, text: m.text }])
      if (!cues.length) {
        notes.push(`${label}: sign ${m.number} (${m.label}) has no body cue, so it is checked by its marker only`)
        continue
      }
      const diff = await changedAt(snap.png, plain.png, p, m)
      reasons.push(...effectCheck(diff.changed, m.label))
      if (cues.includes('burn')) reasons.push(...zoneCheck(diff.groups, m.label))
    }
  } else {
    reasons.push('no matching run with the cues off, so the visible change could not be checked')
  }
  return { reasons: reasons.map(r => `${label}: ${r}`), notes }
}

async function contactSheet(pngs, file) {
  const H = 422
  const gap = 12
  const resized = await Promise.all(pngs.map(b => sharp(b).resize({ height: H }).png().toBuffer()))
  const metas = await Promise.all(resized.map(b => sharp(b).metadata()))
  const W = metas.reduce((s, m) => s + m.width, 0) + gap * (metas.length - 1)
  const parts = []
  let x = 0
  for (let i = 0; i < resized.length; i++) {
    parts.push({ input: resized[i], left: x, top: 0 })
    x += metas[i].width + gap
  }
  await sharp({ create: { width: W, height: H, channels: 4, background: '#ffffff' } }).composite(parts).png().toFile(file)
}

function docFor(rows, caseIds) {
  const lines = []
  lines.push('# Presentation audit')
  lines.push('')
  lines.push(`Run on 2026-12-03 at ${VW}x${VH}. Command: \`npm run presentation-audit\`. The auditor is \`scripts/presentation-audit.mjs\`, the pure checks are in \`scripts/presentation/checks.mjs\`.`)
  lines.push('')
  lines.push('## What is checked')
  lines.push('')
  lines.push('For each of the causal cases, as Remy and as Shannon, at the default step and after three actions:')
  lines.push('')
  lines.push('- The signs on the figure are the signs the case shows at that step (replayed from the case data).')
  lines.push('- Every marker is in the picture and not hidden behind the body.')
  lines.push('- The numbered list under the figure and the numbered badges on the figure match the markers.')
  lines.push(`- The figure fills at least ${Math.round(THRESHOLDS.minFigureHeight * 100)}% of the frame height.`)
  lines.push('- The posture (arched back, leaning forward, hand on the flank, hands on the belly, shaking) matches the wording of the signs, both ways.')
  lines.push('- The body cues on the figure are the ones the case signs give.')
  lines.push(`- For each sign with a body cue, the picture changes in a ${2 * THRESHOLDS.regionPx}px square around its marker when the cue is on (cues on against cues off; at least ${THRESHOLDS.changedPixels} pixels change by more than ${THRESHOLDS.diffLevel} in one colour channel).`)
  lines.push(`- A burn sign's area shows at least ${THRESHOLDS.burnColourGroups} distinct colour zones when its cue is on (heat redness, blister, dead skin), so it does not read as one flat patch.`)
  lines.push('')
  lines.push('Contact sheets, left to right: Remy default, Remy later, Shannon default, Shannon later.')
  lines.push('')
  lines.push('## Results')
  lines.push('')
  lines.push('| Case | Remy default | Remy later | Shannon default | Shannon later | Case result | Sheet |')
  lines.push('|---|---|---|---|---|---|---|')
  const failures = []
  for (const id of caseIds) {
    const mine = rows.filter(r => r.caseId === id)
    const cell = (who, st) => {
      const r = mine.find(x => x.who === who && x.step === st)
      return r ? r.status : 'n/a'
    }
    const overall = mine.length && mine.every(r => r.status === 'PASS') ? 'PASS' : 'FAIL'
    lines.push(`| ${id} | ${cell('Remy', 'default')} | ${cell('Remy', 'later')} | ${cell('Shannon', 'default')} | ${cell('Shannon', 'later')} | ${overall} | docs/evidence/presentation/${id}.png |`)
    for (const r of mine) for (const reason of r.reasons) failures.push(`- ${id}, ${r.who}, ${r.step}: ${reason}`)
  }
  lines.push('')
  lines.push('## Reasons for each FAIL')
  lines.push('')
  lines.push(failures.length ? failures.join('\n') : 'None.')
  lines.push('')
  lines.push('## Signs without a body cue')
  lines.push('')
  lines.push('These signs have no change on the body, so they are checked by their marker only (on the figure, not hidden, in the list and badge).')
  lines.push('')
  const notes = [...new Set(rows.flatMap(r => r.notes))]
  lines.push(notes.length ? notes.map(n => `- ${n}`).join('\n') : 'None.')
  lines.push('')
  return lines.join('\n')
}

const only = process.env.AUDIT_CASES ? new Set(process.env.AUDIT_CASES.split(',')) : null
const cases = CAUSAL_CASES.filter(c => !only || only.has(c.id))
const browser = await puppeteer.launch({
  executablePath: '/usr/bin/chromium',
  headless: true,
  args: ['--no-sandbox', '--no-proxy-server', '--use-gl=swiftshader', '--enable-unsafe-swiftshader'],
})
mkdirSync(OUT, { recursive: true })
const rows = []
try {
  for (const c of cases) {
    const sheetPngs = []
    for (const who of ['Remy', 'Shannon']) {
      const female = who === 'Shannon'
      const normal = await session(browser, c.id, { nocues: false, female })
      const plain = await session(browser, c.id, { nocues: true, female })
      for (let k = 0; k < 2; k++) {
        const label = k === 0 ? 'default' : 'later'
        if (normal.error || plain.error) {
          rows.push({ caseId: c.id, who, step: label, status: 'FAIL', reasons: [`${label}: ${normal.error || plain.error}`], notes: [] })
          continue
        }
        const { reasons, notes } = await evaluateStep(c, who, label, normal.snaps[k], plain.snaps?.[k])
        rows.push({ caseId: c.id, who, step: label, status: verdict(reasons), reasons, notes })
        sheetPngs.push(normal.snaps[k].png)
      }
    }
    if (sheetPngs.length) await contactSheet(sheetPngs, resolve(OUT, `${c.id}.png`))
    const mine = rows.filter(r => r.caseId === c.id)
    console.log(`${c.id}: ${mine.every(r => r.status === 'PASS') ? 'PASS' : 'FAIL'}`)
    for (const r of mine) console.log(`  ${r.who} ${r.step}: ${r.status}${r.reasons.length ? ' - ' + r.reasons.join('; ') : ''}`)
  }
} finally {
  await browser.close()
}
writeFileSync(DOC, docFor(rows, cases.map(c => c.id)))
const failed = cases.filter(c => rows.some(r => r.caseId === c.id && r.status === 'FAIL')).length
console.log(`${cases.length - failed} of ${cases.length} cases pass. Table: docs/PRESENTATION-AUDIT.md`)
process.exitCode = failed ? 1 : 0
