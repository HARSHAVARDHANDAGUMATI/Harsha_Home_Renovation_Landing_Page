import { useEffect, useState } from 'react'

export default function useScrollSpy(ids = []) {
  const [activeId, setActiveId] = useState(ids[0] || '')

  useEffect(() => {
    const observers = ids
      .map((id) => document.getElementById(id))
      .filter(Boolean)
      .map((section) => {
        const observer = new IntersectionObserver(
          ([entry]) => {
            if (entry.isIntersecting) setActiveId(section.id)
          },
          { rootMargin: '-35% 0px -55% 0px', threshold: 0.01 },
        )
        observer.observe(section)
        return observer
      })

    return () => observers.forEach((observer) => observer.disconnect())
  }, [ids])

  return activeId
}
