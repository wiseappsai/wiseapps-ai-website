import { FiDribbble, FiGithub, FiLinkedin } from 'react-icons/fi'
import { useAppContext } from '../context/AppContext.jsx'

const footerLinks = [
  { icon: FiLinkedin, label: 'LinkedIn', href: 'https://www.linkedin.com' },
  { icon: FiDribbble, label: 'Dribbble', href: 'https://dribbble.com' },
  { icon: FiGithub, label: 'GitHub', href: 'https://github.com' },
]

const Footer = () => {
  const { t } = useAppContext()

  return (
    <footer className="border-t border-white/70 bg-white/80 py-10 text-sm text-slate-500 dark:border-white/10 dark:bg-brand-dark">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-semibold text-slate-700 dark:text-white">WiseApps AI</p>
          <p className="text-xs text-slate-500 dark:text-slate-300">{t('footer.tagline')}</p>
        </div>
        <div className="flex gap-4">
          {footerLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noreferrer"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200/80 text-slate-500 transition hover:border-slate-300 hover:text-slate-900 dark:border-white/20 dark:text-slate-300 dark:hover:text-white"
              aria-label={link.label}
            >
              <link.icon size={18} />
            </a>
          ))}
        </div>
        <p className="text-xs text-slate-400 dark:text-slate-500">{t('footer.rights')}</p>
      </div>
    </footer>
  )
}

export default Footer
