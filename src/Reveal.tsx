import { useEffect, useRef, useState, type ReactNode } from 'react'

export default function Reveal({
  children,
  className = '',
  delay = 0,
  immediate = false,
  forceVisible = false,
  threshold = 0.14,
}: {
  children: ReactNode
  className?: string
  delay?: number
  immediate?: boolean
  forceVisible?: boolean
  threshold?: number
}) {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(immediate || forceVisible)

  useEffect(() => {
    if (forceVisible && !visible) setVisible(true)
  }, [forceVisible, visible])

  useEffect(() => {
    if (visible) return
    const el = ref.current
    if (!el || typeof IntersectionObserver === 'undefined' || matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setVisible(true)
      return
    }
    const showIfPassed = () => {
      const rect = el.getBoundingClientRect()
      if (rect.top < window.innerHeight * 0.9) {
        setVisible(true)
        return true
      }
      return false
    }
    if (showIfPassed()) return

    const observer = new IntersectionObserver(
      entries => {
        for (const entry of entries) {
          if (entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight * 0.9) {
            setVisible(true)
            observer.disconnect()
            break
          }
        }
      },
      { threshold, rootMargin: '0px 0px -8% 0px' },
    )
    observer.observe(el)
    // A jump can skip the entire intersection region between two frames.
    window.addEventListener('scroll', showIfPassed, { passive: true })
    return () => {
      window.removeEventListener('scroll', showIfPassed)
      observer.disconnect()
    }
  }, [visible, threshold])

  return (
    <div
      ref={ref}
      className={`reveal${visible ? ' is-visible' : ''}${className ? ' ' + className : ''}`}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </div>
  )
}
