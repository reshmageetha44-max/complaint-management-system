import { Navigate, Route, Routes } from 'react-router-dom'
import { AuthProvider, useAuth } from './auth'
import AuthPage from './pages/AuthPage'
import UserDashboard from './pages/UserDashboard'
import SupportDashboard from './pages/SupportDashboard'

function Protected({ children, role }) {
  const { user } = useAuth()
  if (!user) return <Navigate to="/login" replace />
  if (role && user.role !== role) return <Navigate to={user.role === 'SUPPORT' ? '/support' : '/dashboard'} replace />
  return children
}
function HomeRedirect() {
  const { user } = useAuth()
  return <Navigate to={user ? (user.role === 'SUPPORT' ? '/support' : '/dashboard') : '/login'} replace />
}
function AppRoutes() {
  return <Routes>
    <Route path="/" element={<HomeRedirect />} />
    <Route path="/login" element={<AuthPage mode="login" />} />
    <Route path="/register" element={<AuthPage mode="register" />} />
    <Route path="/dashboard" element={<Protected role="USER"><UserDashboard /></Protected>} />
    <Route path="/support" element={<Protected role="SUPPORT"><SupportDashboard /></Protected>} />
    <Route path="*" element={<HomeRedirect />} />
  </Routes>
}
export default function App() {
  return <AuthProvider><AppRoutes /></AuthProvider>
}
