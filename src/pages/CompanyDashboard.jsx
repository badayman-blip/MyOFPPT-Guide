import { useEffect, useMemo, useState } from 'react'
import { useToast } from '../components/ToastProvider'
import companies from '../data/companies.json'
import { addCompanyOffer, getApplications, getCompanyOffers, getCurrentUser } from '../lib/storage'

const emptyForm = (company) => ({
  title: '',
  city: company.city,
  filiere: '',
  type: 'Présentiel',
  company: company.name,
})

export default function CompanyDashboard() {
  const { showToast } = useToast()
  const user = getCurrentUser()
  const company = useMemo(
    () => companies.find((item) => item.name === user?.name) || companies[0],
    [user],
  )
  const [form, setForm] = useState(() => emptyForm(company))
  const [offers, setOffers] = useState(() =>
    getCompanyOffers().filter((offer) => offer.company === company.name),
  )
  const [applications, setApplications] = useState(() => getApplications())

  useEffect(() => {
    setForm(emptyForm(company))
    setOffers(getCompanyOffers().filter((offer) => offer.company === company.name))
  }, [company])

  const myApplications = useMemo(() => {
    const ids = new Set(offers.map((offer) => offer.id))
    return applications.filter((app) => ids.has(app.offerId))
  }, [applications, offers])

  const publish = () => {
    if (!form.title.trim() || !form.filiere.trim()) {
      showToast('من فضلك أكمل عنوان العرض والشعبة', 'error')
      return
    }
    addCompanyOffer(form)
    setOffers(getCompanyOffers().filter((offer) => offer.company === company.name))
    setApplications(getApplications())
    setForm(emptyForm(company))
    showToast('تم نشر العرض')
  }

  return (
    <div className="space-y-6">
      <section className="panel p-6">
        <h1 className="text-3xl font-extrabold text-brand-900">لوحة الشركة</h1>
        <p className="mt-2 text-brand-700">نشر عروض، متابعة المترشحين، وتدبير معلومات المؤسسة.</p>
      </section>
      <section className="grid gap-6 lg:grid-cols-[0.45fr,0.55fr]">
        <div className="panel p-6">
          <h2 className="text-2xl font-extrabold text-brand-900">نشر عرض جديد</h2>
          <div className="mt-5 space-y-3">
            {[
              ['title', 'عنوان العرض'],
              ['city', 'المدينة'],
              ['filiere', 'الشعبة'],
              ['type', 'نوع العرض'],
            ].map(([key, label]) => (
              <input
                key={key}
                className="field"
                placeholder={label}
                aria-label={label}
                name={key}
                value={form[key]}
                onChange={(e) => setForm({ ...form, [key]: e.target.value })}
              />
            ))}
            <button onClick={publish} className="btn-primary">نشر العرض</button>
          </div>
        </div>
        <div className="space-y-6">
          <div className="panel p-6">
            <h2 className="text-2xl font-extrabold text-brand-900">معلومات الشركة</h2>
            <p className="mt-3 text-sm text-brand-700">{company.name} · {company.city} · {company.sector}</p>
            <p className="mt-2 text-sm text-brand-700">{company.contact}</p>
          </div>
          <div className="panel p-6">
            <h2 className="text-2xl font-extrabold text-brand-900">المترشحون</h2>
            <div className="mt-4 space-y-3">
              {myApplications.length ? (
                myApplications.map((app) => (
                  <div key={`${app.offerId}-${app.date}`} className="rounded-2xl bg-brand-50 p-3 text-sm text-brand-700">
                    {app.candidate} · {app.title}
                  </div>
                ))
              ) : (
                <p className="text-sm text-brand-700">لا توجد ترشيحات بعد لعروضك.</p>
              )}
            </div>
          </div>
        </div>
      </section>
      <section className="panel p-6">
        <h2 className="text-2xl font-extrabold text-brand-900">العروض المنشورة</h2>
        {offers.length ? (
          <div className="mt-4 grid gap-3 md:grid-cols-2">
            {offers.map((offer) => (
              <div key={offer.id} className="rounded-3xl bg-brand-50 p-4 text-sm text-brand-700">
                <p className="font-extrabold text-brand-900">{offer.title}</p>
                <p>{offer.city} · {offer.filiere} · {offer.type}</p>
              </div>
            ))}
          </div>
        ) : (
          <p className="mt-4 text-sm text-brand-700">لم تنشر أي عرض بعد. ابدأ بنموذج النشر أعلاه.</p>
        )}
      </section>
    </div>
  )
}
