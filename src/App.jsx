import Header from './components/layout/Header'
import Footer from './components/layout/Footer'
import Hero from './components/sections/Hero'
import About from './components/sections/About'
import Services from './components/sections/Services'
import Contact from './components/sections/Contact'
import Section from './components/ui/Section'

function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Services />
        <Section id="disponibilidad" title="Disponibilidad"><p>Próximamente.</p></Section>
        <Section id="cotizar" title="Cotizar"><p>Próximamente.</p></Section>
        <Contact />
      </main>
      <Footer />
    </>
  )
}

export default App
