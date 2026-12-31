import { useEffect, useRef, useState } from 'react'
import { FaArrowUp } from 'react-icons/fa'
import { navigateToSection } from '../utils/navigation'

const pageSections = [
  { id: '#home', label: 'Home' },
  { id: '#divisions', label: 'Divisions' },
  { id: '#about', label: 'About' },
  { id: '#services', label: 'Services' },
  { id: '#maintenance', label: 'Maintenance' },
  { id: '#team', label: 'Experts' },
  { id: '#specifications', label: 'Specifications' },
  { id: '#partners', label: 'Partners' },
  { id: '#contact', label: 'Contact' },
]

/**
 * Fixed top scroll-progress bar that tracks page scroll depth smoothly.
 */
export const ScrollProgressBar = () => {
  const barRef = useRef(null)

  useEffect(() => {
    let rafId = 0

    const updateProgress = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight
      const ratio = docHeight > 0 ? Math.min(Math.max(window.scrollY / docHeight, 0), 1) : 0
      if (barRef.current) {
        barRef.current.style.transform = `scaleX(${ratio})`
      }
      rafId = 0
    }

    const handleScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateProgress)
      }
    }

    updateProgress()
    window.addEventListener('scroll', handleScroll, { passive: true })
    window.addEventListener('resize', handleScroll, { passive: true })

    return () => {
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('resize', handleScroll)
      if (rafId) window.cancelAnimationFrame(rafId)
    }
  }, [])

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 right-0 top-0 z-[70] h-[2.5px] bg-transparent"
    >
      <div
        ref={barRef}
        className="h-full w-full origin-left bg-gradient-to-r from-[#16847d] via-[#26b5ac] to-[#5cd8d0]"
        style={{ transform: 'scaleX(0)' }}
      />
    </div>
  )
}

/**
 * Subtle top hairline sweep displayed briefly when jumping between page sections.
 */
export const PageNavigationSweep = () => {
  const [sweepKey, setSweepKey] = useState(0)

  useEffect(() => {
    let timer = 0
    const handleNavigate = () => {
      setSweepKey((prev) => prev + 1)
      window.clearTimeout(timer)
      timer = window.setTimeout(() => {
        setSweepKey(0)
      }, 720)
    }

    window.addEventListener('sv-page-navigate', handleNavigate)
    return () => {
      window.removeEventListener('sv-page-navigate', handleNavigate)
      window.clearTimeout(timer)
    }
  }, [])

  if (!sweepKey) return null

  return (
    <div
      key={sweepKey}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 right-0 top-[104px] z-[60] h-[2px] overflow-hidden sm:top-[114px] lg:top-[132px]"
    >
      <div className="animate-page-sweep h-full w-full bg-gradient-to-r from-transparent via-[#16847d] to-transparent" />
    </div>
  )
}

/**
 * Minimal vertical section rail for quick multi-section navigation on wide viewports.
 */
export const SectionIndicator = () => {
  const [activeId, setActiveId] = useState('#home')

  useEffect(() => {
    let rafId = 0

    const updateActive = () => {
      const marker = window.scrollY + window.innerHeight * 0.32
      let current = '#home'
      for (const sec of pageSections) {
        const el = document.querySelector(sec.id)
        if (el && el.offsetTop <= marker) {
          current = sec.id
        }
      }
      setActiveId(current)
      rafId = 0
    }

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateActive)
      }
    }

    updateActive()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      if (rafId) window.cancelAnimationFrame(rafId)
    }
  }, [])

  return (
    <nav
      aria-label="Section navigation"
      className="fixed right-4 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-end gap-2 rounded-full border border-[#16847d]/15 bg-white/80 px-2 py-3 shadow-[0_8px_24px_rgba(16,23,34,0.08)] backdrop-blur-md xl:flex"
    >
      {pageSections.map((sec) => {
        const isActive = activeId === sec.id
        return (
          <button
            key={sec.id}
            type="button"
            onClick={() => navigateToSection(sec.id)}
            aria-label={`Jump to ${sec.label}`}
            className="group relative flex items-center gap-2 py-0.5 focus:outline-none"
          >
            <span className="pointer-events-none absolute right-7 translate-x-2 whitespace-nowrap rounded-md bg-[#1a1e2b] px-2.5 py-1 font-[Montserrat] text-[10px] font-bold tracking-[0.06em] text-white uppercase opacity-0 shadow-md transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100">
              {sec.label}
            </span>
            <span
              className={`block rounded-full transition-all duration-300 ${
                isActive
                  ? 'h-5 w-2 bg-[#16847d] shadow-[0_0_8px_rgba(22,132,125,0.45)]'
                  : 'h-2 w-2 bg-[#9fb5b7] group-hover:scale-125 group-hover:bg-[#16847d]'
              }`}
            />
          </button>
        )
      })}
    </nav>
  )
}

/**
 * Floating Back-to-Top button with live circular scroll-progress indicator.
 */
export const ScrollToTopButton = () => {
  const [visible, setVisible] = useState(false)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    let rafId = 0

    const update = () => {
      const scrollY = window.scrollY
      const docHeight = document.documentElement.scrollHeight - window.innerHeight
      const ratio = docHeight > 0 ? Math.min(Math.max(scrollY / docHeight, 0), 1) : 0
      setVisible(scrollY > 360)
      setProgress(ratio)
      rafId = 0
    }

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(update)
      }
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      if (rafId) window.cancelAnimationFrame(rafId)
    }
  }, [])

  const radius = 20
  const circumference = 2 * Math.PI * radius
  const strokeOffset = circumference * (1 - progress)

  return (
    <button
      type="button"
      onClick={() => navigateToSection('#home')}
      aria-label="Scroll back to top"
      className={`group fixed bottom-5 right-5 z-40 grid h-11 w-11 place-items-center rounded-full bg-[#1a1e2b]/90 text-white shadow-[0_10px_25px_rgba(0,0,0,0.22)] backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:bg-[#16847d] sm:bottom-7 sm:right-7 sm:h-12 sm:w-12 ${
        visible
          ? 'pointer-events-auto translate-y-0 scale-100 opacity-100'
          : 'pointer-events-none translate-y-4 scale-75 opacity-0'
      }`}
    >
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full -rotate-90"
        viewBox="0 0 48 48"
        aria-hidden="true"
      >
        <circle
          cx="24"
          cy="24"
          r={radius}
          fill="none"
          stroke="rgba(255,255,255,0.14)"
          strokeWidth="2"
        />
        <circle
          cx="24"
          cy="24"
          r={radius}
          fill="none"
          stroke="#48e0d6"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={strokeOffset}
        />
      </svg>
      <FaArrowUp className="relative text-[13px] transition-transform duration-300 group-hover:-translate-y-0.5" />
    </button>
  )
}
