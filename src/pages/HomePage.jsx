import Header from '../components/Header.jsx'
import Footer from '../components/Footer.jsx'
import Hero from '../components/sections/Hero.jsx'
import AppsSection from '../components/sections/AppsSection.jsx'
import CompanySection from '../components/sections/CompanySection.jsx'
import ContactSection from '../components/sections/ContactSection.jsx'

const HomePage = () => (
  <div className="min-h-screen bg-page text-ink">
    <Header />
    <main>
      <Hero />
      <AppsSection />
      <CompanySection />
      <ContactSection />
    </main>
    <Footer />
  </div>
)

export default HomePage
