import { toDateKey } from './dates'

export function validateQuote(values) {
  const errors = {}
  const digits = values.phone.replace(/\D/g, '')

  if (!values.name.trim()) errors.name = 'Escribe tu nombre.'
  if (digits.length < 10 || digits.length > 12) errors.phone = 'Escribe un teléfono de 10 dígitos.'
  if (values.email && !/^\S+@\S+\.\S+$/.test(values.email)) errors.email = 'Revisa tu correo.'
  if (values.services.length === 0) errors.services = 'Elige al menos un servicio.'
  if (!values.date) errors.date = 'Elige la fecha del evento.'
  else if (values.date < toDateKey(new Date())) errors.date = 'Elige una fecha de hoy en adelante.'
  if (!values.location.trim()) errors.location = 'Escribe el lugar del evento.'
  if (values.guests && Number(values.guests) < 1) errors.guests = 'Debe ser 1 o más.'

  return errors
}
