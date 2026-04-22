import { useState } from 'react'

export default function BeforeAfterSlider({ before, after }) {
  const [position, setPosition] = useState(52)

  const updatePosition = (clientX, target) => {
    const rect = target.getBoundingClientRect()
    const nextPosition = ((clientX - rect.left) / rect.width) * 100
    setPosition(Math.min(95, Math.max(5, nextPosition)))
  }

  return (
    <div
      className="compare-shell before-after-custom"
      onMouseMove={(event) => {
        if (event.buttons === 1) updatePosition(event.clientX, event.currentTarget)
      }}
      onTouchMove={(event) => updatePosition(event.touches[0].clientX, event.currentTarget)}
    >
      <img className="compare-image" src={after} alt="Room after renovation" loading="lazy" />
      <div className="compare-before" style={{ width: `${position}%` }}>
        <img
          className="compare-image"
          src={before}
          alt="Room before renovation"
          loading="lazy"
          style={{ width: `${10000 / position}%` }}
        />
      </div>
      <input
        aria-label="Drag to compare before and after renovation"
        className="compare-range"
        max="95"
        min="5"
        type="range"
        value={position}
        onChange={(event) => setPosition(Number(event.target.value))}
      />
      <div className="compare-handle" style={{ left: `${position}%` }}>
        <span />
      </div>
      <span className="compare-label compare-label-before">Before</span>
      <span className="compare-label compare-label-after">After</span>
    </div>
  )
}
