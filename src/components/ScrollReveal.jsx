import { motion, useReducedMotion } from 'motion/react'

function ScrollReveal({ children, className = '' }) {
  const prefersReducedMotion = useReducedMotion()

  if (prefersReducedMotion) {
    return children
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 34, clipPath: 'inset(0 0 12% 0)' }}
      whileInView={{ opacity: 1, y: 0, clipPath: 'inset(0 0 0% 0)' }}
      viewport={{ once: true, amount: 0.16 }}
      transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}

export default ScrollReveal
