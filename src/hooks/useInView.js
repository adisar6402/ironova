import { useEffect, useRef, useState } from 'react'

export function useInView(options = { threshold: 0.1 }) {
  const ref = useRef(null)
  const [isInView, setIsInView] = useState(false)

  useEffect(() => {
    if (!ref.current) return

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsInView(true)
        observer.unobserve(entry.target)
      }
    }, options)

    observer.observe(ref.current)

    return () => {
      if (ref.current) {
        try {
          observer.unobserve(ref.current)
        } catch (e) {}
      }
    }
  }, [options])

  return [ref, isInView]
}