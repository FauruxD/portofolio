import SectionTitle from './SectionTitle'
import { skills } from '../data/portfolio'

function Skills() {
  return (
    <section
      id="skills"
      className="border-y border-white/10 bg-white/[0.018] px-5 py-28 md:px-8 md:py-36"
    >
      <div className="mx-auto max-w-7xl">
        <SectionTitle
          kicker="Skills"
          title="A focused technical stack for modern frontend work."
          description="The current stack highlights core web foundations, React development, typed JavaScript, and backend fundamentals with PHP."
        />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {skills.map((skill, index) => (
            <div
              key={skill}
              className="group relative overflow-hidden rounded-lg border border-white/10 bg-ink p-6 transition duration-300 hover:-translate-y-1 hover:border-white/30 hover:bg-white/[0.045]"
            >
              <div className="absolute right-5 top-5 text-sm font-semibold text-white/15">
                {String(index + 1).padStart(2, '0')}
              </div>
              <p className="text-2xl font-semibold text-mist">{skill}</p>
              <p className="mt-4 text-sm leading-6 text-steel">
                Practical foundation for building structured, responsive, and
                maintainable web interfaces.
              </p>
              <div className="mt-8 h-px w-full bg-white/10">
                <div className="h-px w-1/3 bg-silver transition-all duration-300 group-hover:w-2/3" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Skills
