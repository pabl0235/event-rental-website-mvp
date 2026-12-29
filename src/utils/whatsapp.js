import { business } from '../data/business'

export function getWhatsAppUrl(message) {
  return `https://wa.me/${business.whatsapp}?text=${encodeURIComponent(message)}`
}
