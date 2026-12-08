import { Link } from 'react-router-dom'
import { useAppContext } from '../../context/AppContext.jsx'
import { PLAY_DEVELOPER_URL } from '../../data/apps.js'

const Hero = () => {
  const { t } = useAppContext()

  return (
    <section id="hero" className="wrap pb-20 pt-16 sm:pt-24 lg:pb-28 lg:pt-32">
      <h1 className="max-w-[20ch] text-[2.5rem] font-semibold leading-[1.08] tracking-tight sm:text-6xl lg:text-[4.5rem]">
        {t('hero.title')}
      </h1>
      <p className="mt-8 max-w-[60ch] text-lg leading-relaxed text-muted sm:text-xl">{t('hero.body')}</p>
      <div className="mt-10 flex flex-wrap gap-3">
        <Link to="/#work" className="btn-primary">
          {t('hero.primaryCta')}
        </Link>
        <a href={PLAY_DEVELOPER_URL} target="_blank" rel="noreferrer" className="btn-secondary">
          {t('hero.secondaryCta')}
        </a>
      </div>
    </section>
  )
}

export default Hero
