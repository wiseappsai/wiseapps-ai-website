import { Route, Routes, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import HomePage from './pages/HomePage.jsx'

const scrollBehavior = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'

const ScrollToHash = () => {
  const location = useLocation()

  useEffect(() => {
    const hash = location.hash?.replace('#', '')
    if (hash) {
      const element = document.getElementById(hash)
      if (element) {
        element.scrollIntoView({ behavior: scrollBehavior(), block: 'start' })
      }
    } else {
      window.scrollTo({ top: 0, behavior: scrollBehavior() })
    }
  }, [location])

  return null
}

// Policy pages are static files in public/privacy and public/terms, served as <path>/index.html.
// A link typed without the trailing slash falls back to this app, so send it to the static page.
const StaticPageRedirect = () => {
  useEffect(() => {
    const { pathname, search, hash } = window.location
    if (/^\/(privacy|terms)(\/[^/]+)*$/.test(pathname)) {
      window.location.replace(`${pathname}/${search}${hash}`)
    }
  }, [])

  return null
}

const App = () => (
  <>
    <ScrollToHash />
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="*" element={<StaticPageRedirect />} />
    </Routes>
  </>
)

export default App
