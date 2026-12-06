import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Marquee from './components/Marquee'
import Statement from './components/Statement'
import Showcase from './components/Showcase'
import Process from './components/Process'
import Testimonials from './components/Testimonials'
import ContactFooter from './components/ContactFooter'

export default function App() {
  return (
    <>
      <div className="ambient" aria-hidden="true" />
      <div className="page">
        <Navbar />
        <main>
          <Hero />
          <Marquee />
          <Statement />
          <Showcase />
          <Process />
          <Testimonials />
        </main>
        <ContactFooter />
      </div>
    </>
  )
}
