import Header from './components/layout/Header'
import Footer from './components/layout/Footer'
import Hero from './components/sections/Hero'
import Section from './components/ui/Section'
import { navLinks } from './data/business'

function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        {navLinks.map((link) => (
          <Section key={link.id} id={link.id} title={link.label}>
            <p>Próximamente.</p>
          </Section>
        ))}
      </main>
      <Footer />
    </>
  )
}

export default App
