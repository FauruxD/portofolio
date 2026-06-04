import { motion } from 'motion/react'

function Preloader() {
  return (
    <motion.div
      className="fixed inset-0 z-[80] grid place-items-center bg-ink text-mist"
      initial={{ opacity: 1 }}
      exit={{
        opacity: 0,
        transition: { duration: 0.55, ease: [0.76, 0, 0.24, 1] },
      }}
      role="status"
      aria-live="polite"
      aria-label="Loading Faru Ganzz portofolio"
    >
      <div className="relative flex flex-col items-center gap-5">
        <motion.div
          className="h-px w-44 bg-white/15"
          initial={{ scaleX: 0, transformOrigin: 'left' }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.85, ease: [0.76, 0, 0.24, 1] }}
        />
        <motion.p
          className="text-sm font-semibold uppercase text-silver"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.15 }}
        >
          Faru Ganzz
        </motion.p>
        <motion.p
          className="text-xs uppercase text-steel"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.45, delay: 0.35 }}
        >
          Loading Portfolio
        </motion.p>
      </div>
    </motion.div>
  )
}

export default Preloader
