import { useState } from 'react'
import Section from '../ui/Section'
import Field from '../ui/Field'
import { services } from '../../data/services'
import { toDateKey } from '../../utils/dates'
import { validateQuote } from '../../utils/validateQuote'
import styles from './QuoteForm.module.css'

const emptyValues = { name: '', phone: '', email: '', services: [], date: '', location: '', guests: '', comments: '' }

function QuoteForm() {
  const [values, setValues] = useState(emptyValues)
  const [errors, setErrors] = useState({})
  const [isDone, setIsDone] = useState(false)

  function handleChange(event) {
    const { name, value } = event.target
    setValues({ ...values, [name]: value })
    setErrors({ ...errors, [name]: undefined })
    setIsDone(false)
  }

  function toggleService(id) {
    const selected = values.services.includes(id)
      ? values.services.filter((item) => item !== id)
      : [...values.services, id]
    setValues({ ...values, services: selected })
    setErrors({ ...errors, services: undefined })
    setIsDone(false)
  }

  function handleSubmit(event) {
    event.preventDefault()
    const newErrors = validateQuote(values)
    setErrors(newErrors)
    if (Object.keys(newErrors).length === 0) {
      setIsDone(true)
      setValues(emptyValues)
    }
  }

  // Props shared by every field
  const bind = (name) => ({ name, value: values[name], error: errors[name], onChange: handleChange })

  return (
    <Section id="cotizar" title="Cotizar">
      <p>Formulario de demostración: no envía ni guarda tus datos.</p>
      <form className={styles.form} onSubmit={handleSubmit} noValidate>
        <Field label="Nombre" autoComplete="name" {...bind('name')} />
        <Field label="Teléfono" type="tel" autoComplete="tel" {...bind('phone')} />
        <Field label="Correo (opcional)" type="email" autoComplete="email" {...bind('email')} />
        <fieldset className={styles.services} aria-describedby={errors.services ? 'services-error' : undefined}>
          <legend>Servicios (puedes elegir varios)</legend>
          {services.map((service) => (
            <label key={service.id} className={styles.option}>
              <input
                type="checkbox"
                checked={values.services.includes(service.id)}
                onChange={() => toggleService(service.id)}
              />
              {service.name}
            </label>
          ))}
          {errors.services && <p id="services-error" className={styles.error}>{errors.services}</p>}
        </fieldset>
        <Field label="Fecha del evento" type="date" min={toDateKey(new Date())} {...bind('date')} />
        <Field label="Lugar del evento" {...bind('location')} />
        <Field label="Invitados (opcional)" type="number" min="1" {...bind('guests')} />
        <Field label="Comentarios (opcional)" as="textarea" rows="4" {...bind('comments')} />
        {Object.values(errors).some(Boolean) && <p role="alert">Revisa los campos marcados.</p>}
        <button className={styles.submit} type="submit">Probar solicitud (demo)</button>
        <p role="status">{isDone && 'Demostración completada. Tu solicitud no se envió.'}</p>
      </form>
    </Section>
  )
}

export default QuoteForm
