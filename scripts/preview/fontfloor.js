// Font floor for the preview: every explicit font-size in CSS, inline style or SVG
// props must be at least 12px. Returns the offending snippets (empty when clean).
export const MIN_FONT_PX = 12

export function fontSizeViolations(text) {
  const bad = []
  for (const m of text.matchAll(/font-size\s*:\s*([\d.]+)(px)?/gi)) {
    if (parseFloat(m[1]) < MIN_FONT_PX) bad.push(m[0])
  }
  for (const m of text.matchAll(/fontSize\s*:\s*"?([\d.]+)(px)?"?/g)) {
    if (parseFloat(m[1]) < MIN_FONT_PX) bad.push(m[0])
  }
  for (const m of text.matchAll(/fontSize="([\d.]+)"/g)) {
    if (parseFloat(m[1]) < MIN_FONT_PX) bad.push(m[0])
  }
  return bad
}
