import { useAppContext } from '../context/AppContext.jsx'
import { PLAY_DEVELOPER_URL, PRIVACY_INDEX_URL } from '../data/apps.js'
import Logo from './Logo.jsx'

const Footer = () => {
  const { t } = useAppContext()
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-line">
      <div className="wrap flex flex-col gap-4 py-10 text-[14px] text-muted sm:flex-row sm:items-center sm:justify-between">
        <Logo />
        <p className="flex flex-wrap items-center gap-x-4">
          <span>© {year} WiseApps AI. {t('footer.line')}{' '}
          <a href={PLAY_DEVELOPER_URL} className="link" target="_blank" rel="noreferrer">
            Google Play
          </a>
          </span>
          <a href={PRIVACY_INDEX_URL} className="link">
            {t('footer.privacy')}
          </a>
        </p>
      </div>
    </footer>
  )
}

export default Footer
