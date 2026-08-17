import { api } from './api.js'

export async function getBookings(dateKey) {
  const { data } = await api.get('/bookings', { params: { date: dateKey } })
  return data
}

export async function createBooking({ date, startTime, endTime, roomId }) {
  const { data } = await api.post('/bookings', { date, startTime, endTime, roomId })
  return data
}

export async function cancelBooking(bookingId) {
  const { data } = await api.delete(`/bookings/${bookingId}`)
  return data
}
