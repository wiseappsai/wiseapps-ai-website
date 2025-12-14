import { useState } from 'react'
import { Link } from 'react-router-dom'
import { FiMenu, FiX } from 'react-icons/fi'
import { useAppContext } from '../context/AppContext.jsx'
import LanguageToggle from './LanguageToggle.jsx'
import ThemeToggle from './ThemeToggle.jsx'

const navItems = ['about', 'work', 'team', 'contact']

const Header = () => {
  const { t } = useAppContext()
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const closeMenu = () => setIsMenuOpen(false)

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/60 bg-white/70 backdrop-blur-xl transition dark:border-white/10 dark:bg-brand-dark/60">
      <div className="mx-auto flex h-20 w-full max-w-6xl items-center justify-between px-6 sm:px-10">
        <Link to="/" className="flex items-center gap-2 text-lg font-semibold tracking-tight text-slate-900 dark:text-white">
          <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-blue to-brand-pink text-white shadow-lg shadow-brand-pink/40">
            WA
          </span>
          WiseApps&nbsp;AI
        </Link>

        <nav className="hidden items-center gap-8 text-sm font-medium text-slate-600 dark:text-slate-200 md:flex">
          {navItems.map((item) => (
            <Link key={item} to={`/#${item}`} className="transition hover:text-slate-900 dark:hover:text-white">
              {t(`nav.${item}`)}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <LanguageToggle />
          <ThemeToggle />
          <Link
            to="/#contact"
            className="btn-gradient whitespace-nowrap text-sm"
          >
            {t('headerHire')}
          </Link>
        </div>

        <button
          type="button"
          className="flex items-center rounded-full border border-slate-200 p-2 text-slate-700 transition hover:bg-white md:hidden dark:border-white/20 dark:text-white dark:hover:bg-white/10"
          onClick={() => setIsMenuOpen((prev) => !prev)}
          aria-label="Toggle menu"
        >
          {isMenuOpen ? <FiX size={20} /> : <FiMenu size={20} />}
        </button>
      </div>

      {isMenuOpen && (
        <div className="border-t border-white/60 bg-white/95 px-6 py-6 text-sm text-slate-700 shadow-xl dark:border-white/10 dark:bg-brand-dark">
          <div className="flex flex-col gap-5">
            {navItems.map((item) => (
              <Link
                key={item}
                to={`/#${item}`}
                className="text-base font-medium hover:text-slate-900 dark:text-slate-100 dark:hover:text-white"
                onClick={closeMenu}
              >
                {t(`nav.${item}`)}
              </Link>
            ))}
            <div className="flex items-center gap-3 pt-2">
              <LanguageToggle />
              <ThemeToggle />
            </div>
            <Link
              to="/#contact"
              className="btn-gradient text-center text-sm"
              onClick={closeMenu}
            >
              {t('headerHire')}
            </Link>
          </div>
        </div>
      )}
    </header>
  )
}

export default Header
