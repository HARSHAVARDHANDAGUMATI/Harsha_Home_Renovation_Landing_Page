import { useEffect, useMemo, useRef, useState } from 'react'

export default function useIntersectionObserver({ root = null, rootMargin = '0px', threshold = 0 } = {}) {
  const ref = useRef(null)
  const [isVisible, setIsVisible] = useState(false)
  const observerOptions = useMemo(
    () => ({ root, rootMargin, threshold }),
    [root, rootMargin, threshold],
  )

  useEffect(() => {
    const node = ref.current
    if (!node) return undefined

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) setIsVisible(true)
    }, observerOptions)

    observer.observe(node)
    return () => observer.disconnect()
  }, [observerOptions])

  return [ref, isVisible]
}
