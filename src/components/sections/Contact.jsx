import Section from '../ui/Section'
import WhatsAppButton from '../ui/WhatsAppButton'

function Contact() {
  return (
    <Section id="contacto" title="Contacto">
      <p>Cuéntanos la fecha y el lugar de tu evento.</p>
      <WhatsAppButton message="Hola, quiero cotizar un evento.">Escribir por WhatsApp</WhatsAppButton>
    </Section>
  )
}

export default Contact
