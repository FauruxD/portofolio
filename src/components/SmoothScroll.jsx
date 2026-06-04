import { useEffect } from 'react'
import Lenis from 'lenis'

function SmoothScroll() {
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches

    if (prefersReducedMotion) {
      return undefined
    }

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - 2 ** (-10 * t)),
      smoothWheel: true,
      wheelMultiplier: 0.85,
      touchMultiplier: 1.35,
    })

    let frameId
    const raf = (time) => {
      lenis.raf(time)
      frameId = requestAnimationFrame(raf)
    }

    frameId = requestAnimationFrame(raf)

    const handleAnchorClick = (event) => {
      const link = event.target.closest('a[href^="#"]')

      if (!link) {
        return
      }

      const hash = link.getAttribute('href')

      if (!hash || hash === '#') {
        return
      }

      const target = document.querySelector(hash)

      if (!target) {
        return
      }

      event.preventDefault()
      history.pushState(null, '', hash)
      lenis.scrollTo(target, {
        offset: -88,
        duration: 1,
      })
    }

    document.addEventListener('click', handleAnchorClick)

    return () => {
      document.removeEventListener('click', handleAnchorClick)
      cancelAnimationFrame(frameId)
      lenis.destroy()
    }
  }, [])

  return null
}

export default SmoothScroll
