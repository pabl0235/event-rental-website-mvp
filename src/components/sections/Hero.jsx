import { business } from '../../data/business'
import styles from './Hero.module.css'

function Hero() {
  return (
    <section id="inicio" className={styles.hero}>
      <div className="container">
        <h1>{business.tagline}</h1>
        <p>{business.description}</p>
        <div className={styles.actions}>
          <a className={styles.primary} href="#cotizar">Cotizar mi evento</a>
          <a className={styles.secondary} href="#servicios">Ver servicios</a>
        </div>
      </div>
    </section>
  )
}

export default Hero
