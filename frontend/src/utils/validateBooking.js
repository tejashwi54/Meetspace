import { isPastDateKey, isTodayKey, timeToMinutes, currentTimeString, formatTime12h } from './dateTime.js'

/**
 * Client-side validation for good UX. The backend remains the final
 * authority, particularly for overlap detection.
 * Returns a map of field -> error message. Empty object means valid.
 */
export function validateBookingForm({ date, startTime, endTime }) {
  const errors = {}

  if (!date) errors.date = 'Please select a date.'
  if (!startTime) errors.startTime = 'Please select a start time.'
  if (!endTime) errors.endTime = 'Please select an end time.'

  if (date && isPastDateKey(date)) {
    errors.date = 'Bookings cannot be made for a past date.'
  }

  if (startTime && endTime) {
    if (timeToMinutes(endTime) <= timeToMinutes(startTime)) {
      errors.endTime = 'End time must be later than start time.'
    }
  }

  if (date && startTime && !errors.date && isTodayKey(date)) {
    const nowStr = currentTimeString()
    if (timeToMinutes(startTime) < timeToMinutes(nowStr)) {
      errors.startTime = `Start time has already passed today. It's currently ${formatTime12h(nowStr)}.`
    }
  }

  return errors
}

export function isFormValid(errors) {
  return Object.keys(errors).length === 0
}
