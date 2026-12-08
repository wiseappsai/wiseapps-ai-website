import { useAppContext } from '../../context/AppContext.jsx'

const CompanySection = () => {
  const { t } = useAppContext()
  const facts = t('company.facts')

  return (
    <section id="about" aria-labelledby="company-title" className="border-t border-line">
      <div className="wrap grid gap-12 py-16 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] lg:gap-20 lg:py-24">
        <div>
          <h2 id="company-title" className="h2">
            {t('company.title')}
          </h2>
          <p className="mt-4 max-w-[62ch] text-[17px] leading-relaxed text-muted">{t('company.body')}</p>
        </div>

        <dl className="grid content-start gap-6">
          {facts.map((fact) => (
            <div key={fact.label} className="border-t-2 border-ink pt-3">
              <dt className="text-[14px] text-muted">{fact.label}</dt>
              <dd className="mt-1 text-[17px] font-semibold tabular-nums">{fact.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}

export default CompanySection
