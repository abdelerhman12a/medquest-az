// Stage 6 rules: 44px tap targets for page links, visible focus, reduced motion stops breathing.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'
import { breathingPeriodSeconds } from '../src/engine/body.js'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const css = readFileSync(join(root, 'app', 'globals.css'), 'utf8')
const causal = readFileSync(join(root, 'components', 'CausalCase.jsx'), 'utf8')

test('page links in the top bar are at least 44px tall', () => {
  assert.match(css, /\.topbar a, \.page > a \{[^}]*min-height: 44px/)
})

test('keyboard focus is visible on links and controls', () => {
  assert.match(css, /a:focus-visible, button:focus-visible[^{]*\{[^}]*outline: 3px solid/)
})

test('reduced motion turns off the CSS animations and stops the 3D breathing', () => {
  assert.match(css, /@media \(prefers-reduced-motion: reduce\)/)
  assert.match(causal, /const reduceMotion = /)
  assert.match(causal, /!reduceMotion && body && body\.vitals/)
})

test('breathing period is null without a usable rate', () => {
  assert.equal(breathingPeriodSeconds(undefined), null)
  assert.equal(breathingPeriodSeconds(0), null)
  assert.equal(breathingPeriodSeconds(20), 3)
})
