import { ArrowLeft, Briefcase, Building2, ShieldCheck, UserRound } from 'lucide-react'
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useToast } from '../components/ToastProvider'
import { authenticate, setCurrentUser } from '../lib/storage'

const roles = [
  { value: 'trainee', label: 'متدرب', icon: UserRound },
  { value: 'company', label: 'شركة', icon: Building2 },
  { value: 'admin', label: 'مشرف', icon: ShieldCheck },
]

export default function LandingLogin() {
  const navigate = useNavigate()
  const { showToast } = useToast()
  const [form, setForm] = useState({ email: '', password: '', role: 'trainee' })

  const submit = (event) => {
    event.preventDefault()
    const user = authenticate(form.email, form.password, form.role)
    if (!user) {
      showToast('بيانات الدخول غير صحيحة', 'error')
      return
    }
    setCurrentUser(user)
    showToast('تم تسجيل الدخول بنجاح')
    navigate(user.role === 'trainee' ? '/dashboard' : user.role === 'company' ? '/company' : '/admin')
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[1.15fr,0.85fr]">
      <section className="panel grid-pattern relative overflow-hidden p-6 md:p-10">
        <div className="absolute inset-y-0 left-0 w-36 bg-gradient-to-l from-transparent to-brand-100/50" />
        <span className="chip">Career Guidance Platform</span>
        <h1 className="mt-6 max-w-2xl text-4xl font-extrabold leading-tight text-brand-900 md:text-6xl">
          انطلق من <span className="text-gradient">التكوين</span> نحو Stage ووظيفة تناسب مستقبلك
        </h1>
        <p className="mt-5 max-w-2xl text-base leading-8 text-brand-700 md:text-lg">
          دليلي OFPPT منصة موجهة لمتدربي المغرب تجمع التوجيه المهني، بناء CV، Lettre de motivation، عروض Stage، وتمارين المقابلة في تجربة عربية احترافية.
        </p>
        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          {[
            ['7 خدمات أساسية', Briefcase],
            ['3 أدوار متكاملة', Building2],
            ['PDF جاهز للتحميل', ArrowLeft],
          ].map(([label, Icon]) => (
            <div key={label} className="rounded-3xl bg-white/80 p-4 shadow-soft">
              <Icon className="text-accent-500" />
              <p className="mt-4 text-sm font-bold text-brand-800">{label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="panel p-6 md:p-8">
        <p className="text-sm font-bold text-brand-600">تسجيل الدخول</p>
        <h2 className="mt-2 text-3xl font-extrabold text-brand-900">أهلاً بك في MyOFPPT Guide</h2>
        <form onSubmit={submit} className="mt-8 space-y-4" noValidate>
          <label className="block">
            <span className="mb-2 block text-xs font-bold text-brand-600">البريد الإلكتروني</span>
            <input
              className="field"
              type="email"
              name="email"
              autoComplete="email"
              required
              placeholder="example@ofppt.ma"
              aria-label="البريد الإلكتروني"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            />
          </label>
          <label className="block">
            <span className="mb-2 block text-xs font-bold text-brand-600">كلمة المرور</span>
            <input
              className="field"
              type="password"
              name="password"
              autoComplete="current-password"
              required
              placeholder="••••••"
              aria-label="كلمة المرور"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
            />
          </label>
          <fieldset>
            <legend className="mb-2 block text-xs font-bold text-brand-600">اختر دورك</legend>
            <div className="grid grid-cols-3 gap-3">
              {roles.map(({ value, label, icon: Icon }) => (
                <button
                  type="button"
                  key={value}
                  onClick={() => setForm({ ...form, role: value })}
                  aria-pressed={form.role === value}
                  className={`rounded-2xl border p-3 text-sm font-bold transition ${form.role === value ? 'border-brand-500 bg-brand-50 text-brand-800' : 'border-brand-100 bg-white text-brand-600'}`}
                >
                  <Icon className="mx-auto mb-2" size={18} />
                  {label}
                </button>
              ))}
            </div>
          </fieldset>
          <button type="submit" className="btn-primary w-full">دخول</button>
        </form>

        <div className="mt-5 rounded-2xl bg-brand-50 p-4 text-sm text-brand-700">
          <p className="font-bold">حسابات تجريبية</p>
          <p>trainee@ofppt.ma / 123456</p>
          <p>company@ofppt.ma / 123456</p>
          <p>admin@ofppt.ma / 123456</p>
        </div>

        <Link to="/signup" className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-accent-600">
          إنشاء حساب متدرب جديد
          <ArrowLeft size={16} />
        </Link>
      </section>
    </div>
  )
}
