import { motion, useReducedMotion } from 'motion/react'
import SectionTitle from './SectionTitle'
import { projects } from '../data/portfolio'

function Projects() {
  const prefersReducedMotion = useReducedMotion()

  return (
    <section id="projects" className="px-5 py-28 md:px-8 md:py-36">
      <div className="mx-auto max-w-7xl">
        <SectionTitle
          kicker="Projects"
          title="Selected work presented with a clean case-study rhythm."
          description="This section is ready for richer project media, metrics, and repository details as the portofolio matures."
        />

        <div className="grid gap-5 md:grid-cols-2">
          {projects.map((project, index) => (
            <motion.article
              key={`${project.title}-${index}`}
              data-cursor="hover"
              className="group relative flex min-h-[360px] flex-col overflow-hidden rounded-lg border border-white/10 bg-charcoal p-6 transition-colors duration-300 hover:border-white/30 hover:bg-white/[0.045] md:p-8"
              whileHover={
                prefersReducedMotion
                  ? undefined
                  : {
                      y: -8,
                      boxShadow: '0 24px 80px rgba(255,255,255,0.055)',
                    }
              }
              transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-white/0 transition group-hover:bg-white/35" />

              <div className="flex items-start justify-between gap-6">
                <motion.p
                  className="text-5xl font-semibold text-white/15 transition group-hover:text-white/25"
                  animate={prefersReducedMotion ? undefined : { y: 0 }}
                  whileHover={prefersReducedMotion ? undefined : { y: -4 }}
                >
                  {String(index + 1).padStart(2, '0')}
                </motion.p>
                <div className="text-right">
                  <p className="text-sm font-semibold uppercase text-steel">
                    {project.type}
                  </p>
                  <p className="mt-2 text-sm text-white/35">
                    {project.status}
                  </p>
                </div>
              </div>

              <h3 className="mt-12 text-3xl font-semibold text-mist md:text-4xl">
                {project.title}
              </h3>
              <p className="mt-6 flex-1 text-base leading-8 text-steel">
                {project.description}
              </p>
              <a
                href={project.url}
                target="_blank"
                rel="noreferrer"
                className="mt-10 inline-flex w-fit items-center gap-3 rounded-full border border-white/15 px-5 py-3 text-sm font-semibold text-silver transition hover:border-white/40 hover:bg-white/10 hover:text-white"
              >
                GitHub Link
                <span className="h-px w-8 bg-current opacity-50 transition group-hover:w-12" />
              </a>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects
