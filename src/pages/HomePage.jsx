import Navbar from '../components/Navbar.jsx'
import Hero from '../components/Hero.jsx'
import SelectedProjects from '../components/SelectedProjects.jsx'
import Services from '../components/Services.jsx'
import MotionReel from '../components/MotionReel.jsx'
import FilmSection from '../components/FilmSection.jsx'
import Footer from '../components/Footer.jsx'

export default function HomePage() {
  return (
    <main className="min-h-screen overflow-hidden bg-night text-white">
      <div className="site-glow" />
      <Navbar />
      <Hero />
      <SelectedProjects />
      <Services />
      <MotionReel />
      <FilmSection />
      <Footer />
    </main>
  )
}
