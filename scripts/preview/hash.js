// Route from the URL hash. The host viewer sets its own hash, so anything that
// does not start with "/" (or cannot be decoded) is the home page.
export function pathFromHash(hash) {
  let h = ''
  try { h = decodeURIComponent(String(hash || '').replace(/^#/, '')) } catch (e) { h = '' }
  return h.startsWith('/') ? h : '/'
}
