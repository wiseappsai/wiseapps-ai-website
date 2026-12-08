import { Link } from 'react-router-dom'
import { useAppContext } from '../context/AppContext.jsx'
import LanguageToggle from './LanguageToggle.jsx'
import ThemeToggle from './ThemeToggle.jsx'
import Logo from './Logo.jsx'

const navItems = ['work', 'about', 'contact']

const Header = () => {
  const { t } = useAppContext()

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-page/95 backdrop-blur supports-[backdrop-filter]:bg-page/85">
      <a
        href="#work"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-10 focus:rounded-md focus:bg-accent focus:px-3 focus:py-2 focus:text-on-accent"
      >
        {t('skip')}
      </a>
      <div className="wrap flex h-16 items-center justify-between gap-4">
        <Link to="/" aria-label="WiseApps AI" className="-m-1 p-1">
          <Logo />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-1 md:flex">
          {navItems.map((item) => (
            <Link key={item} to={`/#${item}`} className="rounded-md px-3 py-2 text-[15px] text-muted hover:text-ink">
              {t(`nav.${item}`)}
            </Link>
          ))}
        </nav>

        <div className="flex items-center">
          <LanguageToggle />
          <ThemeToggle />
        </div>
      </div>

      <nav aria-label="Main" className="border-t border-line md:hidden">
        <div className="wrap flex gap-1">
          {navItems.map((item) => (
            <Link key={item} to={`/#${item}`} className="flex h-11 items-center px-2 text-[15px] text-muted first:-ml-2 hover:text-ink">
              {t(`nav.${item}`)}
            </Link>
          ))}
        </div>
      </nav>
    </header>
  )
}

export default Header
