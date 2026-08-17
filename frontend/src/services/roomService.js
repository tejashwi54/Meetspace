import { api } from './api.js'

export async function getRooms() {
  const { data } = await api.get('/rooms')
  return data
}
