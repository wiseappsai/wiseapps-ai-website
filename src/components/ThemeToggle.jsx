import { FiMoon, FiSun } from 'react-icons/fi'
import { useAppContext } from '../context/AppContext.jsx'

const ThemeToggle = () => {
  const { isDark, toggleTheme } = useAppContext()

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200/80 bg-white/80 text-slate-600 shadow-sm transition hover:-translate-y-0.5 hover:border-slate-300 hover:text-slate-900 dark:border-white/20 dark:bg-white/10 dark:text-white"
      aria-label="Toggle theme"
    >
      {isDark ? <FiSun size={18} /> : <FiMoon size={18} />}
    </button>
  )
}

export default ThemeToggle
