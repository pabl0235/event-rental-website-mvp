import { toDateKey } from '../utils/dates'

// Demo data. Dates are relative to today so the demo never goes out of date.
function daysFromToday(days) {
  const date = new Date()
  date.setDate(date.getDate() + days)
  return toDateKey(date)
}

export const calendarEvents = [
  { date: daysFromToday(1), status: 'confirmed' },
  { date: daysFromToday(5), status: 'tentative' },
  { date: daysFromToday(12), status: 'confirmed' },
  { date: daysFromToday(19), status: 'tentative' },
  { date: daysFromToday(26), status: 'confirmed' },
]
