import { useMemo, useState } from 'react'
import stages from '../data/stages.json'
import { useToast } from '../components/ToastProvider'
import { addApplication, getApplications, getCompanyOffers, getCurrentUser } from '../lib/storage'

export default function StageSearch() {
  const user = getCurrentUser()
  const { showToast } = useToast()
  const [filters, setFilters] = useState({ city: '', filiere: '', type: '' })
  const [appliedIds, setAppliedIds] = useState(() =>
    new Set(getApplications().filter((app) => app.candidate === (user?.name || '')).map((app) => app.offerId)),
  )

  const allOffers = useMemo(() => [...stages, ...getCompanyOffers()], [])

  const offers = useMemo(
    () =>
      allOffers.filter((stage) =>
        Object.entries(filters).every(([key, value]) =>
          !value || (stage[key] || '').toString().toLowerCase().includes(value.toLowerCase()),
        ),
      ),
    [allOffers, filters],
  )

  const apply = (offer) => {
    if (appliedIds.has(offer.id)) {
      showToast('سبق التقديم لهذا العرض', 'error')
      return
    }
    addApplication({
      offerId: offer.id,
      candidate: user?.name || 'متدرب',
      title: offer.title,
      date: new Date().toISOString(),
    })
    setAppliedIds((prev) => new Set(prev).add(offer.id))
    showToast('تم إرسال طلب الترشح')
  }

  return (
    <div className="space-y-6">
      <div className="panel p-6">
        <h1 className="text-3xl font-extrabold text-brand-900">البحث عن Stage</h1>
        <div className="mt-5 grid gap-3 md:grid-cols-3">
          {['city', 'filiere', 'type'].map((field) => (
            <input
              key={field}
              className="field"
              placeholder={field === 'city' ? 'المدينة' : field === 'filiere' ? 'الشعبة' : 'النوع'}
              aria-label={field === 'city' ? 'المدينة' : field === 'filiere' ? 'الشعبة' : 'النوع'}
              name={field}
              value={filters[field]}
              onChange={(e) => setFilters({ ...filters, [field]: e.target.value })}
            />
          ))}
        </div>
      </div>
      <div className="grid gap-4 xl:grid-cols-2">
        {offers.length ? (
          offers.map((offer) => {
            const already = appliedIds.has(offer.id)
            return (
              <article key={offer.id} className="panel p-5">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h2 className="text-xl font-extrabold text-brand-900">{offer.title}</h2>
                    <p className="mt-2 text-sm text-brand-700">{offer.company || '—'} · {offer.city || '—'}</p>
                  </div>
                  {offer.type ? <span className="chip">{offer.type}</span> : null}
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  {offer.filiere ? <span className="chip">{offer.filiere}</span> : null}
                  {offer.duration ? <span className="chip">{offer.duration}</span> : null}
                </div>
                <button
                  onClick={() => apply(offer)}
                  disabled={already}
                  className="btn-primary mt-5 disabled:opacity-60"
                >
                  {already ? 'تم التقديم' : 'تقديم'}
                </button>
              </article>
            )
          })
        ) : (
          <div className="panel p-8 text-center text-brand-700 xl:col-span-2">لا توجد عروض مطابقة حالياً. جرّب تغيير الفلاتر.</div>
        )}
      </div>
    </div>
  )
}
