import { useEffect, useRef, useState } from 'react'

/**
 * Splits headings/lines into masked words that rise smoothly when scrolled into view.
 */
export const AnimatedWords = ({
  text,
  lines,
  as: Tag = 'h2',
  className = '',
  shimmer = false,
  staggerMs = 55,
  delayMs = 0,
  immediate = false,
  lineBreakClass = 'hidden sm:block',
}) => {
  const lineList = lines ?? [text]
  const shimmerClass =
    shimmer === 'light'
      ? 'brand-shimmer-light'
      : shimmer
        ? 'brand-shimmer-text'
        : ''

  const tokenizedLines = lineList.reduce((acc, line) => {
    const words = String(line).trim().split(/\s+/)
    const prevCount =
      acc.length > 0 ? acc[acc.length - 1].startIndex + acc[acc.length - 1].words.length : 0
    acc.push({ line, words, startIndex: prevCount })
    return acc
  }, [])

  return (
    <Tag
      data-reveal={immediate ? undefined : 'words'}
      className={`${immediate ? 'is-visible' : ''} ${className}`}
    >
      {tokenizedLines.map(({ line, words, startIndex }, lineIdx) => (
        <span key={`${line}-${lineIdx}`} className="inline">
          {lineIdx > 0 && <br className={lineBreakClass} />}
          {lineIdx > 0 && <span className="sm:hidden"> </span>}
          {words.map((word, idx) => (
            <span key={`${word}-${idx}`}>
              <span className="word-mask">
                <span
                  className={`word-inner ${shimmerClass}`}
                  style={{
                    transitionDelay: `${delayMs + (startIndex + idx) * staggerMs}ms`,
                  }}
                >
                  {word}
                </span>
              </span>
              {idx < words.length - 1 ? ' ' : ''}
            </span>
          ))}
        </span>
      ))}
    </Tag>
  )
}

/**
 * Animated eyebrow label with a smooth expanding accent bar.
 */
export const AnimatedEyebrow = ({
  text,
  className = '',
  align = 'left',
  lineColor = 'bg-[#16847d]',
}) => {
  const isCentered = align === 'center'

  return (
    <div
      data-reveal="eyebrow"
      className={`inline-flex items-center gap-2.5 ${isCentered ? 'justify-center' : ''}`}
    >
      {isCentered && (
        <span className={`eyebrow-line h-[2px] w-6 rounded-full ${lineColor}`} aria-hidden="true" />
      )}
      <p className={className}>{text}</p>
      <span className={`eyebrow-line h-[2px] w-7 rounded-full ${lineColor}`} aria-hidden="true" />
    </div>
  )
}

/**
 * Smooth easeOutExpo number counter triggered when scrolled into view.
 */
export const CountUp = ({
  target,
  suffix = '',
  duration = 1500,
  formatComma = false,
}) => {
  const ref = useRef(null)
  const [displayValue, setDisplayValue] = useState(0)
  const hasAnimatedRef = useRef(false)

  useEffect(() => {
    const node = ref.current
    if (!node) return undefined

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    let rafId = 0

    const runAnimation = () => {
      if (hasAnimatedRef.current) return
      hasAnimatedRef.current = true

      if (prefersReducedMotion) {
        setDisplayValue(target)
        return
      }

      const startTime = performance.now()
      const step = (now) => {
        const progress = Math.min((now - startTime) / duration, 1)
        const eased = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress)
        setDisplayValue(Math.round(eased * target))
        if (progress < 1) {
          rafId = window.requestAnimationFrame(step)
        }
      }

      rafId = window.requestAnimationFrame(step)
    }

    if (!('IntersectionObserver' in window)) {
      const timer = window.setTimeout(runAnimation, 0)
      return () => window.clearTimeout(timer)
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            runAnimation()
            observer.disconnect()
          }
        })
      },
      { threshold: 0.25 },
    )

    observer.observe(node)

    return () => {
      observer.disconnect()
      window.cancelAnimationFrame(rafId)
    }
  }, [target, duration])

  const formatted = formatComma
    ? displayValue.toLocaleString('en-US')
    : String(displayValue)

  return (
    <span ref={ref} className="tabular-nums">
      {formatted}
      {suffix}
    </span>
  )
}
