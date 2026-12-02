'use client'
// Educational-only notice. A dialog on the first visit (remembered in this browser),
// then a small footer that stays on every page. Wording and storage flag: lib/disclaimer.js.
import { useEffect, useRef, useState } from 'react'
import {
  NOTICE_TITLE, NOTICE_BODY, NOTICE_FOOTER, NOTICE_BUTTON,
  noticeAcknowledged, acknowledgeNotice,
} from '../lib/disclaimer'

function browserStorage() {
  try {
    return window.localStorage
  } catch {
    return null
  }
}

export default function EducationalNotice() {
  const [open, setOpen] = useState(false)
  const okButton = useRef(null)

  useEffect(() => {
    if (!noticeAcknowledged(browserStorage())) setOpen(true)
  }, [])

  useEffect(() => {
    if (open && okButton.current) okButton.current.focus()
  }, [open])

  const close = () => {
    acknowledgeNotice(browserStorage())
    setOpen(false)
  }

  // The dialog has one control, so keyboard focus stays on it. Escape closes it.
  const onKeyDown = (e) => {
    if (e.key === 'Escape') {
      e.preventDefault()
      close()
    } else if (e.key === 'Tab') {
      e.preventDefault()
      if (okButton.current) okButton.current.focus()
    }
  }

  return (
    <>
      {open && (
        <div className="notice-backdrop">
          <section
            className="notice-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="notice-title"
            aria-describedby="notice-body"
            onKeyDown={onKeyDown}
          >
            <h2 id="notice-title">{NOTICE_TITLE}</h2>
            <p id="notice-body">{NOTICE_BODY}</p>
            <button ref={okButton} type="button" className="notice-ok" onClick={close}>
              {NOTICE_BUTTON}
            </button>
          </section>
        </div>
      )}
      <footer className="edu-footer" aria-label="Educational use notice">
        <p>{NOTICE_FOOTER}</p>
      </footer>
    </>
  )
}
