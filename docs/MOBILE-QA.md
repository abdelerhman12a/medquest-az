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
