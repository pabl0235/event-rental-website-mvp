import { useState } from 'react'
import Section from '../ui/Section'
import { calendarEvents } from '../../data/calendarEvents'
import { getMonthCells, toDateKey } from '../../utils/dates'
import styles from './Availability.module.css'

const statusLabels = { available: 'Disponible', tentative: 'Tentativo', confirmed: 'Confirmado' }
const marks = { tentative: 'T', confirmed: 'C' }
const weekdays = ['Lu', 'Ma', 'Mi', 'Ju', 'Vi', 'Sá', 'Do']

function Availability() {
  const [monthOffset, setMonthOffset] = useState(0)
  const today = new Date()
  const todayKey = toDateKey(today)
  const firstDay = new Date(today.getFullYear(), today.getMonth() + monthOffset, 1)
  const title = firstDay.toLocaleDateString('es-MX', { month: 'long', year: 'numeric' })

  return (
    <Section id="disponibilidad" title="Disponibilidad">
      <p>Calendario de demostración: las fechas son ilustrativas y no reservan nada.</p>
      <div className={styles.calendar}>
        <div className={styles.header}>
          <button type="button" disabled={monthOffset === 0} onClick={() => setMonthOffset(monthOffset - 1)}>Anterior</button>
          <h3 aria-live="polite">{title}</h3>
          <button type="button" onClick={() => setMonthOffset(monthOffset + 1)}>Siguiente</button>
        </div>
        <div className={styles.grid}>
          {weekdays.map((day) => <strong key={day}>{day}</strong>)}
          {getMonthCells(firstDay).map((date, index) => {
            if (!date) return <span key={`blank-${index}`} />
            const key = toDateKey(date)
            const isPast = key < todayKey
            const status = calendarEvents.find((event) => event.date === key)?.status ?? 'available'
            return (
              <div key={key} className={`${styles.day} ${isPast ? styles.past : styles[status]}`}>
                {date.getDate()}
                {!isPast && <small aria-hidden="true">{marks[status]}</small>}
                <span className={styles.hidden}>{isPast ? 'Fecha pasada' : statusLabels[status]}</span>
              </div>
            )
          })}
        </div>
      </div>
      <ul className={styles.legend}>
        <li>Sin marca: disponible</li>
        <li>T: tentativo (no disponible por ahora)</li>
        <li>C: confirmado (ocupado)</li>
      </ul>
    </Section>
  )
}

export default Availability
