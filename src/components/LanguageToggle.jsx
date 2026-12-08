import { useAppContext } from '../context/AppContext.jsx'

const options = [
  { code: 'en', label: 'EN', name: 'English' },
  { code: 'tr', label: 'TR', name: 'Türkçe' },
]

const LanguageToggle = () => {
  const { language, setLanguage, t } = useAppContext()

  return (
    <div role="group" aria-label={t('language')} className="flex items-center text-[13px] font-semibold">
      {options.map((option) => {
        const active = language === option.code
        return (
          <button
            key={option.code}
            type="button"
            lang={option.code}
            onClick={() => setLanguage(option.code)}
            aria-pressed={active}
            aria-label={option.name}
            className={`h-11 min-w-[40px] px-2 ${active ? 'text-ink underline decoration-2 underline-offset-[6px]' : 'text-muted hover:text-ink'}`}
          >
            {option.label}
          </button>
        )
      })}
    </div>
  )
}

export default LanguageToggle
