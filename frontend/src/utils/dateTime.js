/**
 * Date/time helpers.
 * All booking dates and times are handled as local wall-clock values.
 * Dates are keyed as YYYY-MM-DD strings and times as HH:mm 24-hour strings,
 * matching the API contract — no timezone conversion is applied.
 */

export function toDateKey(date) {
  const y = date.getFullYear()
  const m = String(date.getMonth() + 1).padStart(2, '0')
  const d = String(date.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}

export function dateKeyToDate(dateKey) {
  const [y, m, d] = dateKey.split('-').map(Number)
  return new Date(y, m - 1, d)
}

export function todayKey() {
  return toDateKey(new Date())
}

export function formatFriendlyDate(dateKey) {
  const date = dateKeyToDate(dateKey)
  return date.toLocaleDateString(undefined, {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
  })
}

export function formatShortDate(dateKey) {
  const date = dateKeyToDate(dateKey)
  return date.toLocaleDateString(undefined, {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  })
}

export function isPastDateKey(dateKey) {
  const date = dateKeyToDate(dateKey)
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  return date < today
}

export function isTodayKey(dateKey) {
  return dateKey === todayKey()
}

// "10:00" -> minutes since midnight
export function timeToMinutes(time) {
  const [h, m] = time.split(':').map(Number)
  return h * 60 + m
}

export function minutesToTime(minutes) {
  const h = String(Math.floor(minutes / 60)).padStart(2, '0')
  const m = String(minutes % 60).padStart(2, '0')
  return `${h}:${m}`
}

// "10:00" -> "10:00 AM"
export function formatTime12h(time) {
  const [h, m] = time.split(':').map(Number)
  const period = h >= 12 ? 'PM' : 'AM'
  const hour12 = h % 12 === 0 ? 12 : h % 12
  return `${hour12}:${String(m).padStart(2, '0')} ${period}`
}

export function currentTimeString() {
  const now = new Date()
  return `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`
}

export function nowMinutes() {
  const now = new Date()
  return now.getHours() * 60 + now.getMinutes()
}
