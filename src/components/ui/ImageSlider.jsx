import { useEffect, useState } from 'react'
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa6'
import Button from '../common/Button'

export default function ImageSlider({ images = [] }) {
  const [active, setActive] = useState(0)

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActive((current) => (current + 1) % images.length)
    }, 4200)
    return () => window.clearInterval(timer)
  }, [images.length])

  const go = (direction) => {
    setActive((current) => (current + direction + images.length) % images.length)
  }

  if (!images.length) return null

  return (
    <div className="slider-shell">
      <div
        className="slide-frame"
        onTouchStart={(event) => {
          event.currentTarget.dataset.startX = event.touches[0].clientX
        }}
        onTouchEnd={(event) => {
          const startX = Number(event.currentTarget.dataset.startX || 0)
          const delta = event.changedTouches[0].clientX - startX
          if (Math.abs(delta) > 45) go(delta > 0 ? -1 : 1)
        }}
      >
        <img src={images[active]} alt="Premium home renovation showcase" loading="lazy" />
      </div>
      <div className="slider-controls">
        <Button aria-label="Previous slide" className="btn-icon" type="button" variant="secondary" onClick={() => go(-1)}>
          <FaChevronLeft />
        </Button>
        <Button aria-label="Next slide" className="btn-icon" type="button" variant="secondary" onClick={() => go(1)}>
          <FaChevronRight />
        </Button>
      </div>
    </div>
  )
}
