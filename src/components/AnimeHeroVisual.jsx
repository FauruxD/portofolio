import { motion, useReducedMotion } from 'motion/react'
import silhouette from '../assets/anime-silhouette.webp'

function seededValue(seed) {
  const value = Math.sin(seed * 812.37) * 10000
  return value - Math.floor(value)
}

const particles = Array.from({ length: 30 }, (_, index) => ({
  id: index,
  left: `${8 + seededValue(index + 1) * 84}%`,
  top: `${10 + seededValue(index + 9) * 78}%`,
  size: 2 + seededValue(index + 21) * 4,
  opacity: 0.16 + seededValue(index + 31) * 0.42,
  delay: seededValue(index + 41) * 2.6,
  distance: 12 + seededValue(index + 51) * 18,
}))

function AnimeHeroVisual() {
  const prefersReducedMotion = useReducedMotion()

  return (
    <motion.div
      className="relative min-h-[440px] overflow-hidden rounded-lg border border-white/10 bg-[linear-gradient(145deg,rgba(255,255,255,0.08),rgba(255,255,255,0.012)_45%,rgba(255,255,255,0.05))] shadow-silver md:min-h-[640px]"
      initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96, y: 28 }}
      animate={prefersReducedMotion ? undefined : { opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.85, delay: 1.25, ease: [0.22, 1, 0.36, 1] }}
      data-cursor="hover"
    >
      <div className="pointer-events-none absolute inset-6 z-10 rounded-lg border border-white/10" />
      <div className="pointer-events-none absolute left-8 top-8 z-10 h-32 w-32 border border-white/15 bg-black/20" />
      <div className="pointer-events-none absolute bottom-12 right-8 z-10 h-44 w-44 border border-white/10 bg-white/[0.02]" />
      <div className="pointer-events-none absolute inset-x-10 top-1/2 z-10 h-px bg-white/15" />
      <div className="pointer-events-none absolute inset-y-10 left-1/2 z-10 w-px bg-white/15" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_42%,rgba(255,255,255,0.16),transparent_30%),radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.07),transparent_52%)]" />

      <div className="pointer-events-none absolute inset-0">
        {particles.map((particle) => (
          <motion.span
            key={particle.id}
            className={`absolute rounded-full bg-white ${
              particle.id > 13 ? 'hidden md:block' : ''
            }`}
            style={{
              left: particle.left,
              top: particle.top,
              width: particle.size,
              height: particle.size,
              opacity: particle.opacity,
              boxShadow: '0 0 14px rgba(255, 255, 255, 0.5)',
            }}
            animate={
              prefersReducedMotion
                ? undefined
                : {
                    y: [0, -particle.distance, 0],
                    opacity: [particle.opacity * 0.55, particle.opacity, particle.opacity * 0.45],
                  }
            }
            transition={{
              duration: 4.8 + particle.id * 0.08,
              delay: particle.delay,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
        ))}
      </div>

      <motion.div
        className="absolute inset-x-6 bottom-24 top-12 z-20 grid place-items-center md:bottom-28 md:top-14"
        animate={
          prefersReducedMotion
            ? undefined
            : {
                y: [-10, 10, -10],
                rotate: [-0.8, 0.8, -0.8],
              }
        }
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
      >
        <img
          src={silhouette}
          alt=""
          aria-hidden="true"
          className="absolute max-h-[82%] w-auto object-contain opacity-35 blur-md brightness-150"
          style={{
            filter:
              'blur(16px) brightness(1.8) drop-shadow(0 0 32px rgba(255,255,255,0.35))',
          }}
        />
        <img
          src={silhouette}
          alt="Monochrome anime silhouette hero visual"
          className="relative max-h-[88%] w-auto object-contain opacity-95 grayscale"
          style={{
            filter:
              'drop-shadow(0 0 18px rgba(255,255,255,0.34)) drop-shadow(0 0 46px rgba(255,255,255,0.12))',
          }}
        />
      </motion.div>

      <div className="absolute bottom-6 left-6 right-6 z-30 rounded-lg border border-white/10 bg-black/72 p-5 backdrop-blur">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase text-mist">
              Monochrome Anime Silhouette
            </p>
            <p className="mt-2 text-sm leading-6 text-steel">
              Premium hero visual with subtle particles and silver rim lighting.
            </p>
          </div>
          <span className="hidden h-px w-16 bg-white/20 sm:block" />
        </div>
      </div>
    </motion.div>
  )
}

export default AnimeHeroVisual
