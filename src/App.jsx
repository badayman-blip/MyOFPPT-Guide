import { Navigate, Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import ProtectedRoute from './components/ProtectedRoute'
import { ToastProvider } from './components/ToastProvider'
import AdminDashboard from './pages/AdminDashboard'
import CareerGuidance from './pages/CareerGuidance'
import CompanyDashboard from './pages/CompanyDashboard'
import CvBuilder from './pages/CvBuilder'
import InterviewPrep from './pages/InterviewPrep'
import LandingLogin from './pages/LandingLogin'
import LetterBuilder from './pages/LetterBuilder'
import MarketSkills from './pages/MarketSkills'
import StageSearch from './pages/StageSearch'
import TipsByFiliere from './pages/TipsByFiliere'
import TraineeDashboard from './pages/TraineeDashboard'
import TraineeSignup from './pages/TraineeSignup'
import { initStorage } from './lib/storage'

initStorage()

export default function App() {
  return (
    <ToastProvider>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<LandingLogin />} />
          <Route path="/signup" element={<TraineeSignup />} />
          <Route path="/dashboard" element={<ProtectedRoute role="trainee"><TraineeDashboard /></ProtectedRoute>} />
          <Route path="/career-guidance" element={<ProtectedRoute role="trainee"><CareerGuidance /></ProtectedRoute>} />
          <Route path="/stage-search" element={<ProtectedRoute role="trainee"><StageSearch /></ProtectedRoute>} />
          <Route path="/cv-builder" element={<ProtectedRoute role="trainee"><CvBuilder /></ProtectedRoute>} />
          <Route path="/letter-builder" element={<ProtectedRoute role="trainee"><LetterBuilder /></ProtectedRoute>} />
          <Route path="/interview-prep" element={<ProtectedRoute role="trainee"><InterviewPrep /></ProtectedRoute>} />
          <Route path="/market-skills" element={<ProtectedRoute role="trainee"><MarketSkills /></ProtectedRoute>} />
          <Route path="/tips" element={<ProtectedRoute role="trainee"><TipsByFiliere /></ProtectedRoute>} />
          <Route path="/company" element={<ProtectedRoute role="company"><CompanyDashboard /></ProtectedRoute>} />
          <Route path="/admin" element={<ProtectedRoute role="admin"><AdminDashboard /></ProtectedRoute>} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </ToastProvider>
  )
}