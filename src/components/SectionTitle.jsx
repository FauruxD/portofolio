function SectionTitle({
  kicker,
  title,
  description,
  tone = 'dark',
  align = 'left',
}) {
  const isLight = tone === 'light'
  const kickerClass = isLight ? 'text-black/55' : 'text-steel'
  const titleClass = isLight ? 'text-ink' : 'text-mist'
  const descriptionClass = isLight ? 'text-black/60' : 'text-steel'
  const alignClass = align === 'center' ? 'mx-auto text-center' : ''

  return (
    <div className={`mb-12 max-w-4xl md:mb-16 ${alignClass}`}>
      {kicker ? (
        <div
          className={`mb-5 flex items-center gap-4 ${
            align === 'center' ? 'justify-center' : ''
          }`}
        >
          <span className="h-px w-10 bg-current opacity-30" />
          <p className={`text-sm font-semibold uppercase ${kickerClass}`}>
            {kicker}
          </p>
        </div>
      ) : null}
      <h2
        className={`text-4xl font-semibold leading-[1.05] md:text-6xl ${titleClass}`}
      >
        {title}
      </h2>
      {description ? (
        <p
          className={`mt-6 max-w-2xl text-base leading-8 md:text-lg ${
            align === 'center' ? 'mx-auto' : ''
          } ${descriptionClass}`}
        >
          {description}
        </p>
      ) : null}
    </div>
  )
}

export default SectionTitle
