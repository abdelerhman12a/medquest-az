# Mobile QA Log (VG-04)

Status: **protocol defined - real-device pass NOT yet executed.**
Do not claim mobile performance until the runs below are logged.

| Device | Browser | Cases played | Load / FPS | Scroll past 3D canvas | WebGL context-loss fallback | Result |
|---|---|---|---|---|---|---|
| Mid/low-tier Android (<=4 GB RAM) | Chrome | _pending_ | | | | |
| Older iPhone | Safari | _pending_ | | | | |
| WebGL disabled / context lost | - | _pending_ | n/a | | Must fall back to CasePatientFigure, no blank viewport | |

Checks: `webglcontextlost` listener on `<Canvas>`, asset size budgets,
`touch-action: pan-y` so the canvas never traps vertical scrolling.

## 2026-12-02: EHEC case at 390x844 with CPU throttled 4x (round 2)

Method: headless Chromium (puppeteer-core), phone viewport with touch, CDP `Emulation.setCPUThrottlingRate` set to 4. Times are measured from opening `#/causal/ehec-hus` to the first 3D canvas. Frame rate is requestAnimationFrame count over 5 seconds after the canvas appears. Script: `audit/scripts/throttle-qa.cjs` (outside the repo).

| Build | CPU rate | Notice ready (ms) | 3D canvas ready (ms) | Frames per second (5 s) | Console or page errors |
|---|---|---|---|---|---|
| Public preview (procedural body) | 1x | 281 | 285 | 17.9 | none |
| Public preview (procedural body) | 4x | 1122 | 1131 | 13.2 | none |
| Mixamo private preview (Remy, 4-year-old case, scaled body) | 4x | 2901 | 3186 | 13.7 | none |

Limits: the browser uses software WebGL (SwiftShader) on a server CPU, so the frame rates are much lower than on a phone GPU. Use them to compare builds with each other, not as a phone result. The triangle count and texture size of the shipped build are still not recorded here.

Screenshots (after the notice is dismissed, at 4x throttle):
- `docs/evidence/round-2-mobile/ehec-public-390x844-cpu4x.png`
- `docs/evidence/round-2-mobile/ehec-mixamo-390x844-cpu4x.png`
