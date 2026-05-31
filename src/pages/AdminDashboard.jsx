import companies from '../data/companies.json'
import filieres from '../data/filieres.json'
import stages from '../data/stages.json'
import { getUsers } from '../lib/storage'

export default function AdminDashboard() {
  const users = getUsers()
  const stats = [
    ['المستخدمون', users.length],
    ['الشركات', companies.length],
    ['العروض', stages.length],
    ['الشعب', filieres.length],
  ]

  return (
    <div className="space-y-6">
      <section className="panel p-6">
        <h1 className="text-3xl font-extrabold text-brand-900">لوحة المشرف</h1>
        <p className="mt-2 text-brand-700">عرض عام لإدارة المحتوى والمستخدمين والمنصة.</p>
      </section>
      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map(([label, value]) => (
          <div key={label} className="panel p-5 text-center">
            <p className="text-sm font-bold text-brand-600">{label}</p>
            <p className="mt-3 text-4xl font-extrabold text-brand-900">{value}</p>
          </div>
        ))}
      </section>
      <section className="grid gap-6 lg:grid-cols-2">
        <div className="panel p-6">
          <h2 className="text-2xl font-extrabold text-brand-900">آخر المستخدمين</h2>
          <div className="mt-4 space-y-3">
            {users.slice(0, 6).map((user) => (
              <div key={`${user.email}-${user.role}`} className="rounded-2xl bg-brand-50 p-3 text-sm text-brand-700">
                {user.name} · {user.role} · {user.email}
              </div>
            ))}
          </div>
        </div>
        <div className="panel p-6">
          <h2 className="text-2xl font-extrabold text-brand-900">متابعة المحتوى</h2>
          <div className="mt-4 space-y-3 text-sm text-brand-700">
            <div className="rounded-2xl bg-brand-50 p-3">المنصة تحتوي على بيانات mock جاهزة للإطلاق التجريبي.</div>
            <div className="rounded-2xl bg-brand-50 p-3">كل الشاشات مرتبطة بمسارات واضحة وRTL كامل.</div>
            <div className="rounded-2xl bg-brand-50 p-3">المرحلة القادمة: backend حقيقي وإدارة صلاحيات موسعة.</div>
          </div>
        </div>
      </section>
    </div>
  )
}