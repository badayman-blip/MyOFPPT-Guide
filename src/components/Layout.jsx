import { BriefcaseBusiness, FileUser, Home, LogOut, Shield, Sparkles } from 'lucide-react'
import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom'
import { getCurrentUser, logout } from '../lib/storage'

const traineeLinks = [
  ['/', 'الرئيسية', Home],
  ['/dashboard', 'لوحة المتدرب', Sparkles],
  ['/career-guidance', 'التوجيه المهني', BriefcaseBusiness],
  ['/cv-builder', 'إنشاء CV', FileUser],
]

const roleLabel = {
  trainee: 'متدرب',
  company: 'شركة',
  admin: 'مشرف',
}

export default function Layout() {
  const navigate = useNavigate()
  const user = getCurrentUser()

  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-40 border-b border-white/60 bg-white/70 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 md:px-6">
          <Link to="/" className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-600 to-accent-500 text-white shadow-soft">
              <Shield size={22} />
            </div>
            <div>
              <p className="text-lg font-extrabold text-brand-900">دليلي OFPPT</p>
              <p className="text-xs text-brand-600">من التكوين إلى سوق الشغل بسهولة</p>
            </div>
          </Link>
          <div className="hidden items-center gap-3 lg:flex">
            {user?.role === 'trainee' &&
              traineeLinks.map(([to, label, Icon]) => (
                <NavLink key={to} to={to} className={({ isActive }) => `rounded-full px-4 py-2 text-sm font-bold ${isActive ? 'bg-brand-600 text-white' : 'text-brand-700 hover:bg-brand-50'}`}>
                  <span className="inline-flex items-center gap-2">
                    <Icon size={16} />
                    {label}
                  </span>
                </NavLink>
              ))}
          </div>
          <div className="flex items-center gap-3">
            {user && (
              <div className="hidden rounded-full bg-brand-50 px-4 py-2 text-sm font-bold text-brand-700 sm:block">
                {user.name} · {roleLabel[user.role]}
              </div>
            )}
            {user && (
              <button
                onClick={() => {
                  logout()
                  navigate('/')
                }}
                className="btn-secondary px-4 py-2"
              >
                <LogOut size={16} />
                خروج
              </button>
            )}
          </div>
        </div>
      </header>
      <main className="mx-auto max-w-7xl px-4 py-6 md:px-6">
        <Outlet />
      </main>
    </div>
  )
}