import { useRef } from 'react'

/**
 * Adds a refined 3D depth tilt and subtle cursor-tracking spotlight on pointer devices.
 */
const InteractiveCard = ({
  as: Tag = 'article',
  children,
  className = '',
  spotlightColor = 'rgba(22, 132, 125, 0.10)',
  maxTilt = 2.6,
  ...props
}) => {
  const cardRef = useRef(null)
  const spotRef = useRef(null)

  const handleMouseMove = (event) => {
    const card = cardRef.current
    if (!card) return
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return
    }

    const rect = card.getBoundingClientRect()
    const x = event.clientX - rect.left
    const y = event.clientY - rect.top
    const px = x / rect.width
    const py = y / rect.height

    const rotateY = (px - 0.5) * (maxTilt * 2)
    const rotateX = (0.5 - py) * (maxTilt * 2)

    card.style.transform = `perspective(900px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-5px)`

    if (spotRef.current) {
      spotRef.current.style.opacity = '1'
      spotRef.current.style.background = `radial-gradient(380px circle at ${x}px ${y}px, ${spotlightColor}, transparent 62%)`
    }
  }

  const handleMouseLeave = () => {
    if (cardRef.current) {
      cardRef.current.style.transform = ''
    }
    if (spotRef.current) {
      spotRef.current.style.opacity = '0'
    }
  }

  return (
    <Tag
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`relative will-change-transform ${className}`}
      {...props}
    >
      <div
        ref={spotRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 rounded-[inherit] opacity-0 transition-opacity duration-300"
      />
      {children}
    </Tag>
  )
}

export default InteractiveCard
