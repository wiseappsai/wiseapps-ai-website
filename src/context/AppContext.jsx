import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { translations } from '../i18n/translations'

const AppContext = createContext()

const getValue = (source, path) => {
  if (!path) return undefined
  return path.split('.').reduce((acc, key) => (acc ? acc[key] : undefined), source)
}

const getStoredValue = (key, fallback) => {
  if (typeof window === 'undefined') return fallback
  const value = window.localStorage.getItem(key)
  return value ?? fallback
}

const resolveInitialTheme = () => {
  if (typeof window === 'undefined') return 'light'
  const stored = getStoredValue('wiseapps-theme', null)
  if (stored) return stored
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
  return prefersDark ? 'dark' : 'light'
}

const resolveInitialLanguage = () => {
  if (typeof window === 'undefined') return 'en'
  const stored = getStoredValue('wiseapps-language', null)
  if (stored === 'en' || stored === 'tr') return stored
  return window.navigator.language?.toLowerCase().startsWith('tr') ? 'tr' : 'en'
}

export const AppProvider = ({ children }) => {
  const [language, setLanguage] = useState(resolveInitialLanguage)
  const [theme, setTheme] = useState(resolveInitialTheme)

  useEffect(() => {
    if (typeof window === 'undefined') return
    window.localStorage.setItem('wiseapps-language', language)
    document.documentElement.setAttribute('lang', language)
  }, [language])

  useEffect(() => {
    if (typeof window === 'undefined') return
    window.localStorage.setItem('wiseapps-theme', theme)
    const root = document.documentElement
    if (theme === 'dark') {
      root.classList.add('dark')
      root.style.colorScheme = 'dark'
    } else {
      root.classList.remove('dark')
      root.style.colorScheme = 'light'
    }
  }, [theme])

  const strings = translations[language] ?? translations.en

  const t = useCallback((path) => getValue(strings, path) ?? path, [strings])

  const value = useMemo(
    () => ({
      language,
      theme,
      isDark: theme === 'dark',
      toggleTheme: () => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark')),
      toggleLanguage: () => setLanguage((prev) => (prev === 'en' ? 'tr' : 'en')),
      setLanguage,
      setTheme,
      strings,
      t,
    }),
    [language, strings, t, theme],
  )

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export const useAppContext = () => {
  const context = useContext(AppContext)
  if (!context) {
    throw new Error('useAppContext must be used within AppProvider')
  }
  return context
}
