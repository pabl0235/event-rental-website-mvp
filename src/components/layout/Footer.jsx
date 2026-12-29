import { business } from '../../data/business'
import styles from './Footer.module.css'

function Footer() {
  return (
    <footer className={styles.footer}>
      <div className="container">
        <p>{business.name}</p>
        <p>Sitio de demostración: la información es ficticia.</p>
      </div>
    </footer>
  )
}

export default Footer
