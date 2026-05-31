import { Navigate } from 'react-router-dom'
import { getCurrentUser } from '../lib/storage'

export default function ProtectedRoute({ role, children }) {
  const user = getCurrentUser()
  if (!user) return <Navigate to="/" replace />
  if (role && user.role !== role) return <Navigate to="/" replace />
  return children
}