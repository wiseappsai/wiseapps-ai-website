import { useAppContext } from '../context/AppContext.jsx'

const LanguageToggle = () => {
  const { language, toggleLanguage } = useAppContext()

  return (
    <button
      type="button"
      onClick={toggleLanguage}
      className="flex items-center rounded-full border border-slate-200/80 bg-white/70 text-xs font-semibold text-slate-700 shadow-sm transition hover:border-slate-300 hover:bg-white dark:border-white/20 dark:bg-white/10 dark:text-white"
      aria-label="Toggle language"
    >
      <span className={`px-3 py-1 ${language === 'en' ? 'text-brand-pink' : 'text-slate-400 dark:text-slate-500'}`}>EN</span>
      <span className={`px-3 py-1 ${language === 'tr' ? 'text-brand-pink' : 'text-slate-400 dark:text-slate-500'}`}>TR</span>
    </button>
  )
}

export default LanguageToggle
