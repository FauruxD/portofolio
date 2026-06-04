import { motion, useReducedMotion } from 'motion/react'
import HeroImageGlass from './HeroImageGlass'
import { personalInfo, socialLinks } from '../data/portfolio'

const heroVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      delayChildren: 1.15,
      staggerChildren: 0.09,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 22 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.72, ease: [0.22, 1, 0.36, 1] },
  },
}

function Hero() {
  const prefersReducedMotion = useReducedMotion()
  const motionProps = prefersReducedMotion
    ? {}
    : {
        initial: 'hidden',
        animate: 'visible',
        variants: heroVariants,
      }

  return (
    <section id="home" className="relative isolate overflow-hidden px-5 pt-32 md:px-8">
      <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-px bg-white/20" />
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(115deg,rgba(255,255,255,0.075),transparent_32%,rgba(255,255,255,0.035)_68%,transparent)]" />

      <div className="mx-auto grid min-h-[92svh] max-w-7xl items-center gap-10 pb-24 md:grid-cols-[1.08fr_0.92fr] md:gap-16 md:pb-28">
        <motion.div className="relative z-10" {...motionProps}>
          <motion.p
            className="mb-6 text-sm font-semibold uppercase text-steel"
            variants={itemVariants}
          >
            Portofolio
          </motion.p>
          <motion.h1
            className="max-w-5xl text-6xl font-semibold leading-none text-white sm:text-7xl md:text-8xl xl:text-[9.5rem]"
            variants={itemVariants}
          >
            {personalInfo.name}
          </motion.h1>
          <motion.p
            className="mt-7 max-w-3xl text-2xl font-medium leading-tight text-silver md:text-3xl"
            variants={itemVariants}
          >
            {personalInfo.role}
          </motion.p>
          <motion.p
            className="mt-7 max-w-2xl text-base leading-8 text-steel md:text-lg"
            variants={itemVariants}
          >
            {personalInfo.intro}
          </motion.p>

          <motion.div className="mt-10 flex flex-wrap gap-3" variants={itemVariants}>
            <a
              href="#projects"
              className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-ink transition hover:bg-silver"
            >
              View Projects
            </a>
            <a
              href="#contact"
              className="rounded-full border border-white/15 px-6 py-3 text-sm font-semibold text-mist transition hover:border-white/40 hover:bg-white/10"
            >
              Contact Me
            </a>
          </motion.div>

          <motion.div
            className="mt-12 hidden max-w-xl grid-cols-1 gap-3 border-y border-white/10 py-5 text-sm text-steel sm:grid sm:grid-cols-3"
            variants={itemVariants}
          >
            {socialLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target={link.href.startsWith('http') ? '_blank' : undefined}
                rel={link.href.startsWith('http') ? 'noreferrer' : undefined}
                className="group flex items-center justify-between gap-3 transition hover:text-mist"
              >
                <span>{link.label}</span>
                <span className="h-px w-8 bg-current opacity-30 transition group-hover:w-12 group-hover:opacity-70" />
              </a>
            ))}
          </motion.div>
        </motion.div>

        <HeroImageGlass />
      </div>
    </section>
  )
}

export default Hero
