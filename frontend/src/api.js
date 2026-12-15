import axios from 'axios'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080/api',
  headers: { 'Content-Type': 'application/json' }
})

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token')
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

export function messageFromError(error) {
  return error?.response?.data?.message || error?.response?.data?.error ||
    (error?.response?.status === 403 ? 'You do not have permission for this action.' :
    error?.message || 'Something went wrong. Please try again.')
}
export default api
