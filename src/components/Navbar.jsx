import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { navLinks, personalInfo } from '../data/portfolio'

function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24)
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })

    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const closeMenu = () => setIsOpen(false)

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'border-b border-white/10 bg-ink/92 shadow-[0_18px_70px_rgba(0,0,0,0.35)] backdrop-blur-xl'
          : 'border-b border-transparent bg-ink/55 backdrop-blur-md'
      }`}
    >
      <nav
        className={`mx-auto flex max-w-7xl items-center gap-5 px-5 transition-[padding] duration-300 md:px-8 ${
          isScrolled ? 'py-3' : 'py-4'
        }`}
        aria-label="Primary navigation"
      >
        <a
          href="#home"
          onClick={closeMenu}
          className="flex shrink-0 items-center gap-3"
        >
          <span className="flex flex-col leading-none">
            <span className="text-sm font-semibold text-mist">
              {personalInfo.name}
            </span>
            <span className="mt-1 hidden text-xs text-steel sm:block">
              Portofolio
            </span>
          </span>
        </a>

        <div className="hidden min-w-0 flex-1 justify-end md:flex">
          <div className="flex gap-1 rounded-full border border-white/10 bg-white/[0.035] p-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="whitespace-nowrap rounded-full px-4 py-2 text-xs font-semibold text-steel transition hover:bg-white/10 hover:text-mist"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>

        <button
          type="button"
          aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={isOpen}
          onClick={() => setIsOpen((current) => !current)}
          className="ml-auto grid size-11 place-items-center rounded-md border border-white/10 bg-white/[0.04] text-mist transition hover:border-white/25 md:hidden"
        >
          <span className="flex w-5 flex-col gap-1.5">
            <span
              className={`h-px bg-current transition ${
                isOpen ? 'translate-y-2 rotate-45' : ''
              }`}
            />
            <span
              className={`h-px bg-current transition ${
                isOpen ? 'opacity-0' : 'opacity-100'
              }`}
            />
            <span
              className={`h-px bg-current transition ${
                isOpen ? '-translate-y-2 -rotate-45' : ''
              }`}
            />
          </span>
        </button>
      </nav>

      <AnimatePresence>
        {isOpen ? (
          <motion.div
            className="absolute inset-x-0 top-full px-5 pb-5 md:hidden"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
          >
            <div className="rounded-lg border border-white/10 bg-charcoal/98 p-2 shadow-[0_24px_80px_rgba(0,0,0,0.55)] backdrop-blur-xl">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={closeMenu}
                  className="block rounded-md px-4 py-3 text-sm font-semibold text-steel transition hover:bg-white/[0.06] hover:text-mist"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  )
}

export default Navbar
