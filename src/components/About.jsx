import SectionTitle from './SectionTitle'
import { aboutHighlights, personalInfo } from '../data/portfolio'

function About() {
  return (
    <section id="about" className="px-5 py-28 md:px-8 md:py-36">
      <div className="mx-auto max-w-7xl">
        <SectionTitle
          kicker="About Me"
          title="A developer profile shaped by computer science, design taste, and product thinking."
          description="This portofolio is structured as both a professional identity and a practical online CV for recruiters, collaborators, and academic opportunities."
        />

        <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="rounded-lg border border-white/10 bg-white/[0.025] p-6 md:p-10">
            <p className="max-w-3xl text-xl leading-9 text-silver md:text-2xl md:leading-10">
              Faru Ganzz is a {personalInfo.major} student at{' '}
              {personalInfo.university}, interested in web interfaces that feel
              polished, usable, and technically reliable.
            </p>
            <p className="mt-8 max-w-2xl text-base leading-8 text-steel md:text-lg">
              My work direction combines clean frontend engineering, thoughtful
              interface composition, and a strong attention to how digital
              products feel in use.
            </p>
          </div>

          <div className="grid gap-4">
            {aboutHighlights.map((item) => (
              <div
                key={item.label}
                className="group rounded-lg border border-white/10 bg-charcoal p-6 transition hover:border-white/25 hover:bg-white/[0.035]"
              >
                <p className="text-sm font-semibold uppercase text-steel">
                  {item.label}
                </p>
                <p className="mt-4 text-xl font-semibold leading-8 text-mist">
                  {item.value}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
