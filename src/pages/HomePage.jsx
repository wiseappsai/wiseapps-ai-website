import Header from '../components/Header.jsx'
import Hero from '../components/Hero.jsx'
import AboutSection from '../components/sections/AboutSection.jsx'
import ProjectsSection from '../components/sections/ProjectsSection.jsx'
import TeamSection from '../components/sections/TeamSection.jsx'
import CtaSection from '../components/sections/CtaSection.jsx'
import Footer from '../components/Footer.jsx'

const HomePage = () => (
  <div className="min-h-screen bg-[#f7f9fc] text-slate-900 dark:bg-brand-dark dark:text-slate-100">
    <Header />
    <main className="mx-auto flex w-full flex-col gap-28 px-6 pb-24 pt-32 sm:px-10 lg:px-16">
      <Hero />
      <AboutSection />
      <ProjectsSection />
      <TeamSection />
      <CtaSection />
    </main>
    <Footer />
  </div>
)

export default HomePage
