import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useToast } from '../components/ToastProvider'
import { saveUser, setCurrentUser } from '../lib/storage'

export default function TraineeSignup() {
  const navigate = useNavigate()
  const { showToast } = useToast()
  const [form, setForm] = useState({
    name: '', email: '', phone: '', city: '', institution: '', filiere: '', year: '', password: '123456',
  })

  const submit = (event) => {
    event.preventDefault()
    const user = { ...form, role: 'trainee' }
    saveUser(user)
    setCurrentUser(user)
    showToast('تم إنشاء حساب المتدرب')
    navigate('/dashboard')
  }

  return (
    <div className="mx-auto max-w-4xl panel p-6 md:p-8">
      <h1 className="text-3xl font-extrabold text-brand-900">تسجيل متدرب جديد</h1>
      <form onSubmit={submit} className="mt-8 grid gap-4 md:grid-cols-2">
        {[
          ['name', 'الاسم الكامل'],
          ['email', 'البريد الإلكتروني'],
          ['phone', 'الهاتف'],
          ['city', 'المدينة'],
          ['institution', 'المؤسسة'],
          ['filiere', 'الشعبة'],
          ['year', 'السنة الدراسية'],
          ['password', 'كلمة المرور'],
        ].map(([key, label]) => (
          <input
            key={key}
            className="field"
            type={key === 'password' ? 'password' : 'text'}
            placeholder={label}
            value={form[key]}
            onChange={(e) => setForm({ ...form, [key]: e.target.value })}
          />
        ))}
        <button className="btn-primary md:col-span-2">إنشاء الحساب</button>
      </form>
    </div>
  )
}