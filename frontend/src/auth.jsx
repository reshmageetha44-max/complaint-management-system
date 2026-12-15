import { createContext, useContext, useMemo, useState } from 'react'
import api from './api'

const AuthContext = createContext(null)
const savedUser = () => {
  try { return JSON.parse(localStorage.getItem('user') || 'null') } catch { return null }
}
export function AuthProvider({ children }) {
  const [user, setUser] = useState(savedUser)
  const login = async (email, password) => {
    const { data } = await api.post('/auth/login', { email, password })
    localStorage.setItem('token', data.token)
    const profile = { userId: data.userId, name: data.name, email: data.email, role: data.role }
    localStorage.setItem('user', JSON.stringify(profile))
    setUser(profile)
    return profile
  }
  const register = async (name, email, password) => {
    const { data } = await api.post('/auth/register', { name, email, password })
    localStorage.setItem('token', data.token)
    const profile = { userId: data.userId, name: data.name, email: data.email, role: data.role }
    localStorage.setItem('user', JSON.stringify(profile))
    setUser(profile)
    return profile
  }
  const logout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    setUser(null)
  }
  const value = useMemo(() => ({ user, login, register, logout }), [user])
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
export const useAuth = () => useContext(AuthContext)
