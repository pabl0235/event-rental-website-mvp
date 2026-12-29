import { useState } from 'react'
import { business, navLinks } from '../../data/business'
import styles from './Header.module.css'

function Header() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <header className={styles.header}>
      <div className={`container ${styles.bar}`}>
        <a className={styles.brand} href="#inicio">{business.name}</a>
        <button
          type="button"
          className={styles.toggle}
          aria-expanded={isOpen}
          aria-controls="main-nav"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? 'Cerrar' : 'Menú'}
        </button>
        <nav id="main-nav" className={isOpen ? `${styles.nav} ${styles.open}` : styles.nav}>
          {navLinks.map((link) => (
            <a key={link.id} href={`#${link.id}`} onClick={() => setIsOpen(false)}>
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  )
}

export default Header
