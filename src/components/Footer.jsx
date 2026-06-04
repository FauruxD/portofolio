import { personalInfo, navLinks } from '../data/portfolio'

function Footer() {
  return (
    <footer className="border-t border-white/10 px-5 py-10 md:px-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 text-sm text-steel md:flex-row md:items-center md:justify-between">
        <p>
          {new Date().getFullYear()} {personalInfo.name}. Built with React,
          motion, and a little bit of 3D.
        </p>
        <div className="flex flex-wrap gap-4">
          {navLinks.slice(0, 5).map((link) => (
            <a key={link.href} href={link.href} className="hover:text-mist">
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  )
}

export default Footer
