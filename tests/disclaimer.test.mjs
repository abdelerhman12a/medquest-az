// Educational-only notice: required wording, first-visit flag, mounting on every page, accessibility and font floor.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import {
  NOTICE_KEY, NOTICE_TITLE, NOTICE_BODY, NOTICE_FOOTER, NOTICE_BUTTON,
  noticeAcknowledged, acknowledgeNotice,
} from '../lib/disclaimer.js'
import { fontSizeViolations } from '../scripts/preview/fontfloor.js'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const read = (p) => readFileSync(join(root, p), 'utf8')

function memoryStorage() {
  const m = new Map()
  return {
    getItem: (k) => (m.has(k) ? m.get(k) : null),
    setItem: (k, v) => m.set(k, String(v)),
  }
}

test('the notice says what the brief requires, in English', () => {
  const text = `${NOTICE_TITLE} ${NOTICE_BODY} ${NOTICE_FOOTER}`.toLowerCase()
  for (const phrase of [
    'educational simulation',
    'medical students',
    'not medical advice',
    'not for diagnosing or treating real patients',
    'simplified',
    'textbooks',
    'clinicians',
  ]) {
    assert.ok(text.includes(phrase), `missing: ${phrase}`)
  }
  assert.equal(NOTICE_BUTTON, 'I understand')
})

test('the footer is short enough to stay small on a phone', () => {
  assert.ok(NOTICE_FOOTER.length <= 200, `footer is ${NOTICE_FOOTER.length} characters`)
})

test('first visit shows the notice; once acknowledged it stays hidden in this browser', () => {
  const storage = memoryStorage()
  assert.equal(noticeAcknowledged(storage), false)
  acknowledgeNotice(storage)
  assert.equal(storage.getItem(NOTICE_KEY), '1')
  assert.equal(noticeAcknowledged(storage), true)
})

test('a browser that blocks storage neither crashes nor hides the notice for good', () => {
  const blocked = {
    getItem() { throw new Error('blocked') },
    setItem() { throw new Error('blocked') },
  }
  assert.equal(noticeAcknowledged(blocked), false)
  assert.doesNotThrow(() => acknowledgeNotice(blocked))
  assert.equal(noticeAcknowledged(null), false)
  assert.doesNotThrow(() => acknowledgeNotice(undefined))
})

test('the notice is mounted in the app layout, so every app page shows the footer', () => {
  const layout = read('app/layout.jsx')
  assert.match(layout, /import EducationalNotice from '\.\.\/components\/EducationalNotice'/)
  assert.match(layout, /<EducationalNotice \/>/)
})

test('the notice is mounted in the single-file preview, outside the page switch', () => {
  const entry = read('scripts/preview/entry.jsx')
  assert.match(entry, /import EducationalNotice from '\.\.\/\.\.\/components\/EducationalNotice\.jsx'/)
  assert.match(entry, /<EducationalNotice \/>\s*\n\s*<\/>/)
})

test('the dialog is a labelled modal and the footer is rendered outside the dialog condition', () => {
  const src = read('components/EducationalNotice.jsx')
  assert.match(src, /role="dialog"/)
  assert.match(src, /aria-modal="true"/)
  assert.match(src, /aria-labelledby="notice-title"/)
  assert.match(src, /id="notice-title"/)
  assert.match(src, /aria-describedby="notice-body"/)
  assert.match(src, /id="notice-body"/)
  assert.match(src, /Escape/)
  assert.match(src, /\)\}\s*<footer className="edu-footer"/)
})

test('the notice CSS keeps the 12px text floor and 44px tap targets', () => {
  const css = read('app/globals.css')
  assert.deepEqual(fontSizeViolations(css), [])
  assert.match(css, /\.edu-footer p \{[^}]*font-size: 12px/)
  assert.match(css, /\.notice-ok \{[^}]*min-height: 44px/)
  assert.match(css, /\.notice-dialog \{[^}]*max-height: 90vh/)
  assert.match(css, /\.notice-dialog \{[^}]*overflow-y: auto/)
})

test('the fixed footer does not cover the end of the page', () => {
  const css = read('app/globals.css')
  assert.match(css, /body \{ padding-bottom: 72px; \}/)
  assert.match(css, /@media \(max-width: 640px\) \{ body \{ padding-bottom: 104px; \} \}/)
})
