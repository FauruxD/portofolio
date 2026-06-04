import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import About from './components/About'
import Certificates from './components/Certificates'
import Contact from './components/Contact'
import CustomCursor from './components/CustomCursor'
import Education from './components/Education'
import Footer from './components/Footer'
import Hero from './components/Hero'
import Navbar from './components/Navbar'
import Preloader from './components/Preloader'
import Projects from './components/Projects'
import ScrollReveal from './components/ScrollReveal'
import Skills from './components/Skills'
import SmoothScroll from './components/SmoothScroll'

function App() {
  const [isLoading, setIsLoading] = useState(true)
  const prefersReducedMotion = useReducedMotion()

  useEffect(() => {
    const timeout = window.setTimeout(
      () => setIsLoading(false),
      prefersReducedMotion ? 350 : 1150,
    )

    return () => window.clearTimeout(timeout)
  }, [prefersReducedMotion])

  return (
    <div className="min-h-screen bg-ink text-mist">
      <SmoothScroll />
      <CustomCursor />
      <AnimatePresence mode="wait">
        {isLoading ? <Preloader key="preloader" /> : null}
      </AnimatePresence>
      <Navbar />
      <motion.main
        initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
        animate={isLoading || prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
      >
        <Hero />
        <ScrollReveal>
          <About />
        </ScrollReveal>
        <ScrollReveal>
          <Skills />
        </ScrollReveal>
        <ScrollReveal>
          <Projects />
        </ScrollReveal>
        <ScrollReveal>
          <Education />
        </ScrollReveal>
        <ScrollReveal>
          <Certificates />
        </ScrollReveal>
        <ScrollReveal>
          <Contact />
        </ScrollReveal>
      </motion.main>
      <Footer />
    </div>
  )
}

export default App
