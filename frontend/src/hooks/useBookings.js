import { useCallback, useEffect, useState } from 'react'
import { getBookings } from '../services/bookingService.js'

export function useBookings(dateKey) {
  const [bookings, setBookings] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState(null)

  const fetchBookings = useCallback(async () => {
    if (!dateKey) return
    setIsLoading(true)
    setError(null)
    try {
      const data = await getBookings(dateKey)
      setBookings(data)
    } catch (err) {
      setError(err)
    } finally {
      setIsLoading(false)
    }
  }, [dateKey])

  useEffect(() => {
    fetchBookings()
  }, [fetchBookings])

  return { bookings, isLoading, error, refetch: fetchBookings }
}
