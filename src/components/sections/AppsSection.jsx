import { useAppContext } from '../../context/AppContext.jsx'
import { apps, order, playUrl } from '../../data/apps.js'

const AppRow = ({ pkg }) => {
  const { t, language } = useAppContext()
  const app = apps[pkg]
  const url = playUrl(pkg)
  const facts = [app.paid ? t('apps.paid') : t('apps.free'), ...app.facts[language]]

  return (
    <li className="grid grid-cols-[56px_minmax(0,1fr)] gap-x-4 border-b border-line py-6 sm:grid-cols-[64px_minmax(0,1fr)] sm:gap-x-5">
      <img
        src={app.icon}
        alt=""
        width="64"
        height="64"
        loading="lazy"
        className="aspect-square w-14 rounded-[22%] ring-1 ring-line sm:w-16"
      />
      <div className="min-w-0">
        <h3 className="text-[17px] font-semibold leading-snug">{app.name[language]}</h3>
        <p className="mt-1 text-[15px] leading-relaxed text-muted">{app.summary[language]}</p>
        <div className="mt-1 flex flex-wrap items-center gap-x-4 text-[14px]">
          <span className="text-muted">{facts.join(', ')}</span>
          {app.upcoming ? (
            <span className="inline-flex min-h-[44px] items-center font-semibold text-muted">{t('apps.soon')}</span>
          ) : (
            <a
              href={url}
              target="_blank"
              rel="noreferrer"
              className="-mx-1 inline-flex min-h-[44px] items-center px-1 font-semibold text-accent underline decoration-accent/30 underline-offset-4 hover:decoration-accent"
              aria-label={`${t('apps.open')}: ${app.name[language]}`}
            >
              {t('apps.open')}
            </a>
          )}
          <a
            href={app.privacy}
            className="-mx-1 inline-flex min-h-[44px] items-center px-1 text-accent underline decoration-accent/30 underline-offset-4 hover:decoration-accent"
            aria-label={`${t('apps.privacy')}: ${app.name[language]}`}
          >
            {t('apps.privacy')}
          </a>
        </div>
      </div>
    </li>
  )
}

const AppsSection = () => {
  const { t } = useAppContext()

  return (
    <section id="work" aria-labelledby="apps-title" className="border-t border-line bg-surface">
      <div className="wrap py-16 lg:py-24">
        <div className="max-w-[60ch]">
          <h2 id="apps-title" className="h2">
            {t('apps.title')}
          </h2>
          <p className="mt-3 text-[17px] leading-relaxed text-muted">{t('apps.body')}</p>
        </div>

        <ul className="mt-10 grid border-t border-line lg:grid-cols-2 lg:gap-x-12">
          {order.map((pkg) => (
            <AppRow key={pkg} pkg={pkg} />
          ))}
        </ul>
      </div>
    </section>
  )
}

export default AppsSection
