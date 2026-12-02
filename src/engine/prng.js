// Deterministic, stateless draws: the same seed and draw counter always give the
// same number, so a rewound run replays identically. No Math.random in the engine.

function mix(x) {
  x = Math.imul(x ^ (x >>> 16), 0x85ebca6b)
  x = Math.imul(x ^ (x >>> 13), 0xc2b2ae35)
  return (x ^ (x >>> 16)) >>> 0
}

// Returns a number in [0, 1) for (seed, counter).
export function unitDraw(seed, counter) {
  return mix((mix(seed >>> 0) + Math.imul(counter + 1, 0x9e3779b9)) >>> 0) / 4294967296
}
