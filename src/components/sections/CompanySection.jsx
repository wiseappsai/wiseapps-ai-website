import { useAppContext } from '../../context/AppContext.jsx'

const CompanySection = () => {
  const { t } = useAppContext()
  const facts = t('company.facts')
  const team = t('company.team')
  const other = t('company.other')

  return (
    <section id="about" aria-labelledby="company-title" className="border-t border-line">
      <div className="wrap grid gap-12 py-16 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:gap-16 lg:py-24">
        <div>
          <h2 id="company-title" className="h2">
            {t('company.title')}
          </h2>
          <p className="mt-4 max-w-[62ch] text-[17px] leading-relaxed text-muted">{t('company.body')}</p>

          <dl className="mt-10 grid gap-6 sm:grid-cols-3">
            {facts.map((fact) => (
              <div key={fact.label} className="border-t-2 border-ink pt-3">
                <dt className="text-[14px] text-muted">{fact.label}</dt>
                <dd className="mt-1 text-[17px] font-semibold tabular-nums">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="grid gap-10">
          <div id="team">
            <h3 className="text-[17px] font-semibold">{t('company.teamTitle')}</h3>
            <ul className="mt-3 divide-y divide-line border-y border-line">
              {team.map((member) => (
                <li key={member.name} className="flex flex-wrap items-baseline justify-between gap-x-4 py-3">
                  <span className="font-semibold">{member.name}</span>
                  <span className="text-[15px] text-muted">{member.role}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-[17px] font-semibold">{t('company.otherTitle')}</h3>
            <ul className="mt-3 grid gap-2">
              {other.map((item) => (
                <li key={item.href}>
                  <a href={item.href} target="_blank" rel="noreferrer" className="link">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}

export default CompanySection
