import axios from 'axios'

const baseURL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api'

export const api = axios.create({
  baseURL,
  timeout: 15000,
  headers: {
    'Content-Type': 'application/json',
  },
})

/**
 * Normalized error shape used throughout the app:
 * { status, code, message }
 * `message` is always safe to show directly to the user.
 */
export class ApiError extends Error {
  constructor(message, status, code) {
    super(message)
    this.name = 'ApiError'
    this.status = status
    this.code = code
  }
}

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (!error.response) {
      return Promise.reject(
        new ApiError(
          'Unable to connect to the booking server. Please check your connection and try again.',
          0,
          'NETWORK_ERROR'
        )
      )
    }

    const { status, data } = error.response
    const serverMessage = data?.message || data?.error

    let message
    switch (status) {
      case 400:
        message = serverMessage || 'Please check the booking details and try again.'
        break
      case 404:
        message = serverMessage || 'That booking could not be found. It may already be cancelled.'
        break
      case 409:
        message = serverMessage || 'This room is already booked for the selected time.'
        break
      case 500:
        message = 'Something went wrong on our end. Please try again in a moment.'
        break
      default:
        message = serverMessage || 'Unable to connect to the booking server. Please try again.'
    }

    return Promise.reject(new ApiError(message, status, data?.code))
  }
)
