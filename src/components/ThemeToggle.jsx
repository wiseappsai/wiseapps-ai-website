import { FiMoon, FiSun } from 'react-icons/fi'
import { useAppContext } from '../context/AppContext.jsx'

const ThemeToggle = () => {
  const { isDark, toggleTheme, t } = useAppContext()
  const label = isDark ? t('theme.toLight') : t('theme.toDark')

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className="flex h-11 w-11 items-center justify-center rounded-md text-muted hover:text-ink"
      aria-label={label}
      title={label}
    >
      {isDark ? <FiSun size={18} aria-hidden="true" /> : <FiMoon size={18} aria-hidden="true" />}
    </button>
  )
}

export default ThemeToggle
