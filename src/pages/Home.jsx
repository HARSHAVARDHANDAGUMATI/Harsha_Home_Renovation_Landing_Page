import Footer from '../components/layout/Footer'
import Navbar from '../components/layout/Navbar'
import BeforeAfter from '../sections/BeforeAfter/BeforeAfter'
import Contact from '../sections/Contact/Contact'
import FAQ from '../sections/FAQ/FAQ'
import Gallery from '../sections/Gallery/Gallery'
import Hero from '../sections/Hero/Hero'
import Process from '../sections/Process/Process'
import Services from '../sections/Services/Services'
import Stats from '../sections/Stats/Stats'
import Testimonials from '../sections/Testimonials/Testimonials'

export default function Home() {
  return (
    <div className="app-shell">
      <Navbar />
      <main>
        <Hero />
        <Services />
        <BeforeAfter />
        <Gallery />
        <Stats />
        <Process />
        <Testimonials />
        <Contact />
        <FAQ />
      </main>
      <Footer />
    </div>
  )
}
