import Section from '../ui/Section'
import ServiceCard from '../ui/ServiceCard'
import { services } from '../../data/services'
import styles from './Services.module.css'

function Services() {
  return (
    <Section id="servicios" title="Servicios">
      <div className={styles.grid}>
        {services.map((service) => (
          <ServiceCard key={service.id} service={service} />
        ))}
      </div>
    </Section>
  )
}

export default Services
