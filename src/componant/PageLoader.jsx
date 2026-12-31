import { useEffect, useState } from 'react'

const PageLoader = ({ onFadeStart }) => {
  const [fadingOut, setFadingOut] = useState(false)
  const [visible, setVisible] = useState(
    () =>
      !(
        typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches
      ),
  )

  useEffect(() => {
    if (!visible) return undefined

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const fadeTimer = window.setTimeout(() => {
      setFadingOut(true)
      onFadeStart?.()
      document.body.style.overflow = previousOverflow
    }, 850)

    const hideTimer = window.setTimeout(() => {
      setVisible(false)
    }, 1300)

    return () => {
      window.clearTimeout(fadeTimer)
      window.clearTimeout(hideTimer)
      document.body.style.overflow = previousOverflow
    }
  }, [visible, onFadeStart])

  if (!visible) return null

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Loading page"
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-white transition-opacity duration-[450ms] ease-out ${
        fadingOut ? 'pointer-events-none opacity-0' : 'opacity-100'
      }`}
    >
      <div className="h-12 w-12 animate-spin rounded-full border-[3.5px] border-[#e4eeee] border-t-[#16847d]" />
      <p className="mt-5 font-[Montserrat] text-[13px] font-bold tracking-[0.2em] text-[#1a1e2b] uppercase">
        Siddhi Vinayak <span className="text-[#16847d]">Enterprise</span>
      </p>
      <p className="mt-1.5 text-[11px] font-medium tracking-[0.12em] text-[#6d7c80]">
        Loading...
      </p>
    </div>
  )
}

export default PageLoader
