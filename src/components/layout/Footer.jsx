import { business } from '../../data/business'
import styles from './Footer.module.css'

function Footer() {
  return (
    <footer className={styles.footer}>
      <div className="container">
        <p>{business.name}</p>
        <p>Sitio de demostración: la información es ficticia.</p>
        <details>
          <summary>Aviso de privacidad (borrador)</summary>
          <p>
            El formulario de esta demostración no envía ni guarda tus datos. Los botones de
            WhatsApp abren un servicio externo con sus propias políticas. Este borrador debe
            sustituirse por el aviso definitivo antes de publicar la versión final.
          </p>
        </details>
        <p>
          <small>
            Desarrollado por{' '}
            <a href="https://pablo-mojica-site.netlify.app/" target="_blank" rel="noopener">Pablo</a>
          </small>
        </p>
      </div>
    </footer>
  )
}

export default Footer
