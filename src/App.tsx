import Header from './components/Header'
import Hero from './components/Hero'
import Pillars from './components/Pillars'
import Services from './components/Services'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  return (
    <>
      <Header />
      <main id="top">
        <Hero />
        <Pillars />
        <Services />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
