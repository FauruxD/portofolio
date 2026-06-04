import SectionTitle from './SectionTitle'
import { education } from '../data/portfolio'

function Education() {
  return (
    <section
      id="education"
      className="border-y border-white/10 bg-white/[0.018] px-5 py-28 md:px-8 md:py-36"
    >
      <div className="mx-auto max-w-7xl">
        <SectionTitle
          kicker="Education Journey"
          title="A chronological learning path from school foundations to informatics."
          description="The timeline is structured so future experience, internships, or organization roles can be added cleanly alongside education."
        />

        <div className="relative">
          <div className="absolute bottom-8 left-4 top-8 hidden w-px bg-white/10 md:block" />
          <div className="grid gap-5">
            {education.map((item, index) => (
              <article
                key={item.institution}
                className="relative grid gap-5 md:grid-cols-[64px_1fr]"
              >
                <div className="hidden md:block">
                  <span
                    className={`relative z-10 grid size-8 place-items-center rounded-full border ${
                      item.current
                        ? 'border-white/45 bg-mist text-ink shadow-[0_0_32px_rgba(255,255,255,0.18)]'
                        : 'border-white/20 bg-ink text-steel'
                    }`}
                  >
                    <span
                      className={`rounded-full ${
                        item.current ? 'size-2.5 bg-ink' : 'size-2 bg-silver'
                      }`}
                    />
                  </span>
                </div>

                <div
                  className={`group rounded-lg border p-6 transition md:p-8 ${
                    item.current
                      ? 'border-white/25 bg-[linear-gradient(135deg,rgba(255,255,255,0.09),rgba(255,255,255,0.025))] shadow-silver'
                      : 'border-white/10 bg-ink hover:border-white/25 hover:bg-white/[0.025]'
                  }`}
                  data-cursor="hover"
                >
                  <div className="flex flex-wrap items-center gap-3">
                    <p className="rounded-full border border-white/15 px-4 py-2 text-sm font-semibold uppercase text-steel">
                      {String(index + 1).padStart(2, '0')} / {item.level}
                    </p>
                    <p className="text-sm text-white/40">
                      Period: {item.period}
                    </p>
                    {item.current ? (
                      <p className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-ink">
                        Current
                      </p>
                    ) : null}
                  </div>

                  <div className="mt-8 grid gap-5 lg:grid-cols-[1fr_auto] lg:items-end">
                    <div>
                      <h3 className="text-2xl font-semibold text-mist md:text-4xl">
                        {item.institution}
                      </h3>
                      {item.major ? (
                        <p className="mt-4 text-lg text-silver">
                          Major: {item.major}
                        </p>
                      ) : null}
                    </div>
                    <p className="inline-flex w-fit rounded-full border border-white/15 px-4 py-2 text-sm text-steel">
                      {item.status}
                    </p>
                  </div>

                  <p className="mt-6 max-w-3xl text-base leading-8 text-steel">
                    {item.summary}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Education
