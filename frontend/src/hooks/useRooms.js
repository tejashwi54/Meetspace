import { useCallback, useEffect, useState } from 'react'
import { getRooms } from '../services/roomService.js'

export function useRooms() {
  const [rooms, setRooms] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState(null)

  const fetchRooms = useCallback(async () => {
    setIsLoading(true)
    setError(null)
    try {
      const data = await getRooms()
      setRooms(data)
    } catch (err) {
      setError(err)
    } finally {
      setIsLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchRooms()
  }, [fetchRooms])

  return { rooms, isLoading, error, refetch: fetchRooms }
}
