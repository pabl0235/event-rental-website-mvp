import Header from './components/layout/Header'
import Footer from './components/layout/Footer'
import Hero from './components/sections/Hero'
import About from './components/sections/About'
import Services from './components/sections/Services'
import Availability from './components/sections/Availability'
import QuoteForm from './components/sections/QuoteForm'
import Contact from './components/sections/Contact'

function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Services />
        <Availability />
        <QuoteForm />
        <Contact />
      </main>
      <Footer />
    </>
  )
}

export default App
