import { getWhatsAppUrl } from '../../utils/whatsapp'
import styles from './WhatsAppButton.module.css'

function WhatsAppButton({ message, children }) {
  return (
    <a className={styles.button} href={getWhatsAppUrl(message)} target="_blank" rel="noreferrer">
      {children}
    </a>
  )
}

export default WhatsAppButton
