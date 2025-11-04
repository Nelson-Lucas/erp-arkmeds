import axios from 'axios'
import { AuthService } from './auth'

export const api = axios.create({
  baseURL: 'https://n8ndev.arkmeds.xyz',
  headers: {
    'Content-Type': 'application/json',
    'Cache-Control': 'no-cache',
  },
})

api.interceptors.request.use((config) => {
  const token = AuthService.getToken()

  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  } else {
    config.headers.Authorization = 'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJjYW5kaWRhdG8iOiJyb2dlcl93YXRlcnMifQ.tjPrNiPs5gx0xtc1Lhl1gCTK0PiUJ_gbw4lVncRclM0'
  }

  config.headers['Cache-Control'] = 'no-cache'

  return config
})
