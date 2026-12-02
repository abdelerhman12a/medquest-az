// Educational-only notice: wording, and the browser flag that records it was acknowledged.
// Shown as a dialog on the first visit and as a persistent footer on every page.

export const NOTICE_KEY = 'medsim-educational-notice-v1'

export const NOTICE_TITLE = 'Educational simulation only'

export const NOTICE_BODY =
  'This is an educational simulation for medical students. It is not medical advice and must not be used to diagnose or treat real patients. The cases are fictional and simplified. Verify what you learn with textbooks and qualified clinicians.'

export const NOTICE_FOOTER =
  'Educational simulation for medical students. Not medical advice. Not for diagnosing or treating real patients. Cases are simplified; verify with textbooks and clinicians.'

export const NOTICE_BUTTON = 'I understand'

// True when the learner has already acknowledged the notice in this browser.
// A browser that blocks storage counts as "not acknowledged", so the notice stays visible.
export function noticeAcknowledged(storage) {
  try {
    return Boolean(storage) && storage.getItem(NOTICE_KEY) === '1'
  } catch {
    return false
  }
}

// Records the acknowledgement. Failing to write (blocked storage) must not break the page.
export function acknowledgeNotice(storage) {
  try {
    if (storage) storage.setItem(NOTICE_KEY, '1')
  } catch {
    // Storage blocked: the notice will simply show again next time.
  }
}
