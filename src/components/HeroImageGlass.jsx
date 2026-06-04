import { useEffect, useRef, useState } from 'react'
import { motion, useMotionValue, useReducedMotion, useSpring } from 'motion/react'

const heroImages = import.meta.glob(
  '../assets/hero-character.{webp,jpg,jpeg,png}',
  {
    eager: true,
    import: 'default',
    query: '?url',
  },
)

const heroImage =
  heroImages['../assets/hero-character.webp'] ??
  heroImages['../assets/hero-character.jpg'] ??
  heroImages['../assets/hero-character.jpeg'] ??
  heroImages['../assets/hero-character.png']

function HeroImageGlass() {
  const cardRef = useRef(null)
  const prefersReducedMotion = useReducedMotion()
  const [canInteract, setCanInteract] = useState(false)
  const [isHovering, setIsHovering] = useState(false)

  const rotateXValue = useMotionValue(0)
  const rotateYValue = useMotionValue(0)
  const imageXValue = useMotionValue(0)
  const imageYValue = useMotionValue(0)

  const rotateX = useSpring(rotateXValue, { stiffness: 140, damping: 22 })
  const rotateY = useSpring(rotateYValue, { stiffness: 140, damping: 22 })
  const imageX = useSpring(imageXValue, { stiffness: 120, damping: 24 })
  const imageY = useSpring(imageYValue, { stiffness: 120, damping: 24 })

  useEffect(() => {
    const media = window.matchMedia('(pointer: fine) and (min-width: 1024px)')
    const sync = () => setCanInteract(media.matches && !prefersReducedMotion)

    sync()
    media.addEventListener('change', sync)

    return () => media.removeEventListener('change', sync)
  }, [prefersReducedMotion])

  const resetInteraction = () => {
    setIsHovering(false)
    rotateXValue.set(0)
    rotateYValue.set(0)
    imageXValue.set(0)
    imageYValue.set(0)

    if (cardRef.current) {
      cardRef.current.style.setProperty('--mx', '50%')
      cardRef.current.style.setProperty('--my', '50%')
    }
  }

  const handlePointerMove = (event) => {
    if (!canInteract || !cardRef.current) {
      return
    }

    const rect = cardRef.current.getBoundingClientRect()
    const x = event.clientX - rect.left
    const y = event.clientY - rect.top
    const px = x / rect.width
    const py = y / rect.height

    cardRef.current.style.setProperty('--mx', `${px * 100}%`)
    cardRef.current.style.setProperty('--my', `${py * 100}%`)

    rotateXValue.set((0.5 - py) * 7)
    rotateYValue.set((px - 0.5) * 8)
    imageXValue.set((px - 0.5) * 16)
    imageYValue.set((py - 0.5) * 14)
  }

  return (
    <motion.figure
      ref={cardRef}
      className="hero-glass-card group relative min-h-[440px] overflow-hidden rounded-lg border border-white/12 bg-[linear-gradient(145deg,rgba(255,255,255,0.105),rgba(255,255,255,0.018)_48%,rgba(255,255,255,0.065))] shadow-[0_30px_100px_rgba(255,255,255,0.065)] md:min-h-[640px]"
      data-cursor="hover"
      style={{
        rotateX: canInteract ? rotateX : 0,
        rotateY: canInteract ? rotateY : 0,
        transformPerspective: 1100,
        '--mx': '50%',
        '--my': '50%',
      }}
      initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96, y: 28 }}
      animate={prefersReducedMotion ? undefined : { opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.85, delay: 1.25, ease: [0.22, 1, 0.36, 1] }}
      onPointerEnter={() => canInteract && setIsHovering(true)}
      onPointerMove={handlePointerMove}
      onPointerLeave={resetInteraction}
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(255,255,255,0.11),transparent_34%),linear-gradient(180deg,rgba(255,255,255,0.055),transparent_42%,rgba(0,0,0,0.42))]" />
      <div className="pointer-events-none absolute inset-6 z-10 rounded-lg border border-white/10" />
      <div className="pointer-events-none absolute left-8 top-8 z-10 h-32 w-32 border border-white/15 bg-black/20" />
      <div className="pointer-events-none absolute bottom-12 right-8 z-10 h-44 w-44 border border-white/10 bg-white/[0.02]" />
      <div className="pointer-events-none absolute inset-x-10 top-1/2 z-10 h-px bg-white/15" />
      <div className="pointer-events-none absolute inset-y-10 left-1/2 z-10 w-px bg-white/15" />

      <motion.div
        className="absolute inset-0 z-0"
        style={{
          x: canInteract ? imageX : 0,
          y: canInteract ? imageY : 0,
          scale: canInteract && isHovering ? 1.035 : 1,
        }}
      >
        <img
          src={heroImage}
          alt="Premium monochrome anime character portrait"
          className="h-full w-full object-cover opacity-95 grayscale"
          style={{
            filter:
              'grayscale(1) contrast(1.08) brightness(0.88) drop-shadow(0 0 34px rgba(255,255,255,0.18))',
          }}
        />
      </motion.div>

      <div className="pointer-events-none absolute inset-0 z-20 bg-black/20 mix-blend-multiply" />
      <div
        className={`pointer-events-none absolute inset-0 z-30 transition-opacity duration-300 ${
          isHovering ? 'opacity-100' : 'opacity-55'
        }`}
        style={{
          background:
            'radial-gradient(420px circle at var(--mx) var(--my), rgba(255,255,255,0.24), rgba(255,255,255,0.075) 26%, transparent 58%)',
        }}
      />
      <div
        className={`pointer-events-none absolute z-40 size-36 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/18 bg-white/[0.055] shadow-[0_0_42px_rgba(255,255,255,0.16)] backdrop-blur-md transition-opacity duration-300 ${
          isHovering ? 'opacity-100' : 'opacity-0'
        }`}
        style={{
          left: 'var(--mx)',
          top: 'var(--my)',
        }}
      />
      <div className="pointer-events-none absolute inset-x-0 top-0 z-40 h-px bg-white/45" />

      
    </motion.figure>
  )
}

export default HeroImageGlass
