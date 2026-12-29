import Section from '../ui/Section'
import { business } from '../../data/business'

function About() {
  return (
    <Section id="nosotros" title="Nosotros">
      <p>{business.about}</p>
      <p>{business.serviceArea}</p>
    </Section>
  )
}

export default About
