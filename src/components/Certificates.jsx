import SectionTitle from './SectionTitle'
import { certificates } from '../data/portfolio'

function Certificates() {
  return (
    <section id="certificates" className="px-5 py-28 md:px-8 md:py-36">
      <div className="mx-auto max-w-7xl">
        <SectionTitle
          kicker="Certificates"
          title="Credentials and achievements prepared for future updates."
          description="This section is structured so certificates can later include issuers, dates, credential links, and preview images."
        />

        <div className="grid gap-5 md:grid-cols-2">
          {certificates.map((certificate, index) => (
            <article
              key={certificate.title}
              className="group relative overflow-hidden rounded-lg border border-white/10 bg-charcoal p-6 transition hover:border-white/25 hover:bg-white/[0.04] md:p-8"
            >
              <div className="mb-10 flex items-center justify-between">
                <span className="grid size-12 place-items-center rounded-md border border-white/10 bg-ink text-sm font-semibold text-steel">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span className="h-px w-16 bg-white/15 transition group-hover:w-24" />
              </div>
              <p className="text-2xl font-semibold text-mist">
                {certificate.title}
              </p>
              <p className="mt-3 text-sm text-steel">{certificate.issuer}</p>
              <p className="mt-6 text-base leading-8 text-steel">
                {certificate.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Certificates
