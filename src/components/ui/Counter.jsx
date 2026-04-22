import { useEffect, useState } from 'react'
import useIntersectionObserver from '../../hooks/useIntersectionObserver'

export default function Counter({ value, suffix = '', label }) {
  const [ref, isVisible] = useIntersectionObserver({ threshold: 0.45 })
  const [displayValue, setDisplayValue] = useState(0)

  useEffect(() => {
    if (!isVisible) return undefined

    let frameId
    const duration = 1400
    const start = performance.now()

    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setDisplayValue(Math.round(value * eased))
      if (progress < 1) frameId = requestAnimationFrame(tick)
    }

    frameId = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frameId)
  }, [isVisible, value])

  return (
    <div className="stat-card" ref={ref}>
      <strong>
        {displayValue}
        {suffix}
      </strong>
      <span>{label}</span>
    </div>
  )
}
