import { Link } from 'react-router-dom'
import { useAppContext } from '../../context/AppContext.jsx'
import { PLAY_DEVELOPER_URL, apps, order, playUrl } from '../../data/apps.js'

const Hero = () => {
  const { t, language } = useAppContext()

  return (
    <section id="hero" className="wrap grid gap-12 pb-16 pt-14 sm:pt-20 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:items-center lg:gap-16 lg:pb-24">
      <div>
        <h1 className="max-w-[18ch] text-[2.25rem] font-semibold leading-[1.12] tracking-tight sm:text-5xl lg:text-[3.25rem]">
          {t('hero.title')}
        </h1>
        <p className="mt-6 max-w-[58ch] text-[17px] leading-relaxed text-muted sm:text-lg">{t('hero.body')}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link to="/#work" className="btn-primary">
            {t('hero.primaryCta')}
          </Link>
          <a href={PLAY_DEVELOPER_URL} target="_blank" rel="noreferrer" className="btn-secondary">
            {t('hero.secondaryCta')}
          </a>
        </div>
      </div>

      <ul aria-label={t('hero.iconsLabel')} className="grid grid-cols-4 gap-3 sm:gap-4 lg:gap-5">
        {order.map((pkg) => {
          const app = apps[pkg]
          return (
            <li key={pkg}>
              <a href={playUrl(pkg)} target="_blank" rel="noreferrer" className="block rounded-[22%]">
                <img
                  src={app.icon}
                  alt={app.name[language]}
                  width="96"
                  height="96"
                  className="aspect-square w-full rounded-[22%] ring-1 ring-line"
                />
              </a>
            </li>
          )
        })}
      </ul>
    </section>
  )
}

export default Hero
