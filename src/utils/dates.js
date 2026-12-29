// Builds "YYYY-MM-DD" from local time (toISOString would use UTC).
export function toDateKey(date) {
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${date.getFullYear()}-${month}-${day}`
}

// Cells for a Monday-first month grid; null means an empty cell.
export function getMonthCells(firstDay) {
  const year = firstDay.getFullYear()
  const month = firstDay.getMonth()
  const blanks = (firstDay.getDay() + 6) % 7
  const total = new Date(year, month + 1, 0).getDate()
  const days = Array.from({ length: total }, (_, i) => new Date(year, month, i + 1))
  return [...Array(blanks).fill(null), ...days]
}
