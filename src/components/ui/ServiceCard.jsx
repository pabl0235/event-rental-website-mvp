import WhatsAppButton from './WhatsAppButton'
import styles from './ServiceCard.module.css'

function ServiceCard({ service }) {
  return (
    <article className={styles.card}>
      {service.image ? (
        <img className={styles.media} src={service.image} alt={service.name} loading="lazy" />
      ) : (
        <div className={styles.media}>Foto pendiente</div>
      )}
      <div className={styles.body}>
        <h3>{service.name}</h3>
        <p>{service.description}</p>
        <WhatsAppButton message={`Hola, quiero información sobre: ${service.name}.`}>
          Preguntar por WhatsApp
        </WhatsAppButton>
      </div>
    </article>
  )
}

export default ServiceCard
