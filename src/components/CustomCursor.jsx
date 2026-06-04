import { useEffect, useRef, useState } from 'react'

const finePointerQuery = '(pointer: fine) and (min-width: 1024px)'

function CustomCursor() {
  const cursorRef = useRef(null)
  const dotRef = useRef(null)
  const frameRef = useRef(null)
  const hasMovedRef = useRef(false)
  const targetRef = useRef({ x: 0, y: 0 })
  const currentRef = useRef({ x: 0, y: 0 })
  const [enabled, setEnabled] = useState(false)
  const [isHovering, setIsHovering] = useState(false)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const media = window.matchMedia(finePointerQuery)

    const syncEnabled = () => {
      setEnabled(media.matches)
    }

    syncEnabled()
    media.addEventListener('change', syncEnabled)

    return () => media.removeEventListener('change', syncEnabled)
  }, [])

  useEffect(() => {
    if (!enabled) {
      document.documentElement.classList.remove('has-custom-cursor')
      return undefined
    }

    document.documentElement.classList.add('has-custom-cursor')

    const handleMouseMove = (event) => {
      targetRef.current = { x: event.clientX, y: event.clientY }

      if (!hasMovedRef.current) {
        hasMovedRef.current = true
        currentRef.current = { x: event.clientX, y: event.clientY }
        setIsVisible(true)
      }
    }

    const handleMouseOver = (event) => {
      setIsHovering(Boolean(event.target.closest('a, button, [data-cursor="hover"]')))
    }

    const animate = () => {
      const current = currentRef.current
      const target = targetRef.current

      current.x += (target.x - current.x) * 0.18
      current.y += (target.y - current.y) * 0.18

      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${current.x}px, ${current.y}px, 0) translate(-50%, -50%)`
      }

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${target.x}px, ${target.y}px, 0) translate(-50%, -50%)`
      }

      frameRef.current = requestAnimationFrame(animate)
    }

    window.addEventListener('mousemove', handleMouseMove, { passive: true })
    document.addEventListener('mouseover', handleMouseOver)
    frameRef.current = requestAnimationFrame(animate)

    return () => {
      document.documentElement.classList.remove('has-custom-cursor')
      window.removeEventListener('mousemove', handleMouseMove)
      document.removeEventListener('mouseover', handleMouseOver)
      cancelAnimationFrame(frameRef.current)
      hasMovedRef.current = false
      setIsVisible(false)
    }
  }, [enabled])

  if (!enabled) {
    return null
  }

  return (
    <>
      <div
        ref={cursorRef}
        className={`pointer-events-none fixed left-0 top-0 z-[90] rounded-full border transition-[width,height,border-color,background-color,opacity] duration-200 ${
          isHovering
            ? 'size-14 border-white/45 bg-white/10'
            : 'size-9 border-white/25 bg-transparent'
        } ${isVisible ? 'opacity-100' : 'opacity-0'}`}
        aria-hidden="true"
      />
      <div
        ref={dotRef}
        className={`pointer-events-none fixed left-0 top-0 z-[91] rounded-full bg-white transition-[width,height,opacity] duration-200 ${
          isHovering ? 'size-1 opacity-70' : 'size-1.5 opacity-100'
        } ${isVisible ? '' : '!opacity-0'}`}
        aria-hidden="true"
      />
    </>
  )
}

export default CustomCursor
