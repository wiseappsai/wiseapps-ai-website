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

const App = () => (
  <>
    <ScrollToHash />
    <Routes>
      <Route path="/" element={<HomePage />} />
    </Routes>
  </>
)

export default App
