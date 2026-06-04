import SectionTitle from './SectionTitle'
import { personalInfo, socialLinks } from '../data/portfolio'

const iconPaths = {
  Email: (
    <>
      <path d="M4.75 6.75h14.5v10.5H4.75z" />
      <path d="m5.25 7.25 6.45 5.2a2 2 0 0 0 2.6 0l6.45-5.2" />
    </>
  ),
  GitHub: (
    <path d="M12 3.5a8.5 8.5 0 0 0-2.69 16.57c.43.08.59-.18.59-.41v-1.48c-2.4.52-2.91-1.03-2.91-1.03-.39-.99-.96-1.25-.96-1.25-.78-.53.06-.52.06-.52.86.06 1.31.89 1.31.89.77 1.3 2.01.93 2.5.71.08-.55.3-.93.54-1.14-1.92-.22-3.94-.96-3.94-4.26 0-.94.34-1.71.89-2.31-.09-.22-.39-1.1.08-2.28 0 0 .73-.23 2.38.88a8.25 8.25 0 0 1 4.34 0c1.65-1.11 2.37-.88 2.37-.88.48 1.18.18 2.06.09 2.28.56.6.89 1.37.89 2.31 0 3.31-2.02 4.04-3.95 4.25.31.27.58.8.58 1.61v2.39c0 .23.16.42.6.41A8.5 8.5 0 0 0 12 3.5Z" />
  ),
  LinkedIn: (
    <>
      <path d="M5.75 9.75h3v8.5h-3z" />
      <path d="M7.25 7.6a1.55 1.55 0 1 0 0-3.1 1.55 1.55 0 0 0 0 3.1Z" />
      <path d="M11.25 9.75h2.85v1.16h.04c.4-.75 1.36-1.48 2.8-1.48 3 0 3.55 1.93 3.55 4.44v4.38h-3v-3.89c0-.93-.02-2.13-1.33-2.13-1.34 0-1.54 1.02-1.54 2.06v3.96h-3.37z" />
    </>
  ),
}

const ariaLabels = {
  Email: 'Send email',
  GitHub: 'Visit GitHub profile',
  LinkedIn: 'Visit LinkedIn profile',
}

function Contact() {
  const handleSubmit = (event) => {
    event.preventDefault()
  }

  return (
    <section id="contact" className="px-5 py-28 md:px-8 md:py-36">
      <div className="mx-auto max-w-7xl">
        <div className="relative overflow-hidden rounded-lg border border-white/10 bg-[linear-gradient(135deg,rgba(255,255,255,0.12),rgba(255,255,255,0.035)_42%,rgba(255,255,255,0.08))] p-6 md:p-10 lg:p-12">
          <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-white/40" />
          <div className="pointer-events-none absolute bottom-0 right-0 h-40 w-40 border-l border-t border-white/10" />

          <div className="grid gap-10 lg:grid-cols-[0.9fr_0.9fr] lg:items-start">
            <div>
              <SectionTitle
                kicker="Contact"
                title={personalInfo.contactCopy}
                description="Reach out through email, GitHub, or LinkedIn."
              />

              <div className="flex flex-wrap gap-3">
                {socialLinks.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target={link.href.startsWith('http') ? '_blank' : undefined}
                    rel={link.href.startsWith('http') ? 'noreferrer' : undefined}
                    aria-label={ariaLabels[link.label]}
                    title={link.label}
                    className="group relative grid size-14 place-items-center overflow-hidden rounded-full border border-white/12 bg-black/25 text-silver shadow-[0_16px_45px_rgba(0,0,0,0.25)] backdrop-blur transition duration-300 hover:-translate-y-1 hover:scale-105 hover:border-white/40 hover:bg-white/10 hover:text-white hover:shadow-[0_18px_55px_rgba(255,255,255,0.08)] focus:outline-none focus:ring-2 focus:ring-white/35 focus:ring-offset-2 focus:ring-offset-black"
                  >
                    <span className="pointer-events-none absolute inset-0 rounded-full bg-[radial-gradient(circle_at_35%_18%,rgba(255,255,255,0.22),transparent_48%)] opacity-0 transition duration-300 group-hover:opacity-100" />
                    <span className="pointer-events-none absolute inset-px rounded-full border border-white/5 bg-white/[0.03]" />
                    <span className="relative z-10 transition duration-300 group-hover:scale-110">
                      <svg
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                        className="size-5"
                        fill={link.label === 'GitHub' ? 'currentColor' : 'none'}
                        stroke={link.label === 'GitHub' ? 'none' : 'currentColor'}
                        strokeWidth="1.6"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        {iconPaths[link.label]}
                      </svg>
                    </span>
                  </a>
                ))}
              </div>
            </div>

            <form
              onSubmit={handleSubmit}
              className="relative rounded-lg border border-white/12 bg-ink/70 p-5 shadow-[0_24px_80px_rgba(0,0,0,0.32)] md:p-6"
            >
              <div className="mb-8 flex flex-wrap items-start justify-between gap-4">
                <div>
                  <p className="text-sm font-semibold uppercase text-steel">
                    Send Me a Message
                  </p>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block">
                  <span className="mb-2 block text-sm font-semibold text-silver">
                    Name
                  </span>
                  <input
                    type="text"
                    name="name"
                    placeholder="Your name"
                    className="w-full rounded-lg border border-white/10 bg-white/[0.035] px-4 py-3 text-sm text-mist outline-none transition placeholder:text-white/25 focus:border-white/35 focus:bg-white/[0.06]"
                  />
                </label>

                <label className="block">
                  <span className="mb-2 block text-sm font-semibold text-silver">
                    Email
                  </span>
                  <input
                    type="email"
                    name="email"
                    placeholder="your@email.com"
                    className="w-full rounded-lg border border-white/10 bg-white/[0.035] px-4 py-3 text-sm text-mist outline-none transition placeholder:text-white/25 focus:border-white/35 focus:bg-white/[0.06]"
                  />
                </label>
              </div>

              <label className="mt-4 block">
                <span className="mb-2 block text-sm font-semibold text-silver">
                  Message
                </span>
                <textarea
                  name="message"
                  rows="6"
                  placeholder="Tell me about your idea, collaboration, or project."
                  className="w-full resize-none rounded-lg border border-white/10 bg-white/[0.035] px-4 py-3 text-sm leading-7 text-mist outline-none transition placeholder:text-white/25 focus:border-white/35 focus:bg-white/[0.06]"
                />
              </label>

              <button
                type="submit"
                className="mt-5 w-full rounded-full border border-white/15 bg-white px-5 py-3 text-sm font-semibold text-ink transition hover:bg-silver sm:w-auto"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact
