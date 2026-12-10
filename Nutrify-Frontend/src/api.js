import axios from 'axios'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:3000',
  headers: { 'Content-Type': 'application/json' }
})

// Automatically attach JWT token
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('nutrify_token')
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

// If a logged-in user's token expires / becomes invalid, send them back to login
api.interceptors.response.use(
  (response) => response,
  (error) => {
    const url = error?.config?.url || ''
    const isAuthCall = url.includes('/api/users/')
    if (error?.response?.status === 401 && !isAuthCall && localStorage.getItem('nutrify_token')) {
      localStorage.removeItem('nutrify_token')
      window.location.reload()
    }
    return Promise.reject(error)
  }
)

export const getErrorMessage = (error) => (
  error?.response?.data?.message ||
  error?.response?.data?.error ||
  (error?.code === 'ERR_NETWORK' ? 'Cannot reach the server. Is the backend running on port 3000?' : null) ||
  error?.message ||
  'Something went wrong. Please try again.'
)

export default api
