import { useState } from 'react'
import { useToast } from '../components/ToastProvider'
import { generateCvPdf } from '../lib/pdf'

const fields = [
  ['name', 'Nom complet', 'الاسم الكامل'],
  ['formation', 'Formation', 'مسارك الدراسي'],
  ['skills', 'Compétences', 'مهاراتك التقنية والشخصية'],
  ['experience', 'Expériences', 'مشاريع، stages، أو أعمال حرة'],
  ['languages', 'Langues', 'العربية، الفرنسية، الإنجليزية...'],
  ['certificates', 'Certificats', 'أي certificat أو badge مهني'],
]

export default function CvBuilder() {
  const { showToast } = useToast()
  const [busy, setBusy] = useState(false)
  const [form, setForm] = useState({
    name: '', formation: '', skills: '', experience: '', languages: '', certificates: '',
  })

  const download = async () => {
    if (busy) return
    if (!form.name.trim()) {
      showToast('من فضلك أدخل اسمك أولاً', 'error')
      return
    }
    try {
      setBusy(true)
      await generateCvPdf(form)
      showToast('تم تحميل CV بصيغة PDF')
    } catch (error) {
      showToast('تعذّر تصدير PDF، حاول مجدداً', 'error')
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[0.55fr,0.45fr]">
      <section className="panel p-6">
        <h1 className="text-3xl font-extrabold text-brand-900">إنشاء CV</h1>
        <div className="mt-6 space-y-4">
          {fields.map(([key, label, hint]) => (
            <label key={key} className="block">
              <span className="mb-2 block text-xs font-bold text-brand-600">{label}</span>
              <textarea
                className="field min-h-[84px]"
                placeholder={hint}
                aria-label={label}
                name={key}
                value={form[key]}
                onChange={(e) => setForm({ ...form, [key]: e.target.value })}
              />
            </label>
          ))}
          <button onClick={download} disabled={busy} className="btn-primary disabled:opacity-60">
            {busy ? 'جاري التحضير...' : 'تحميل PDF'}
          </button>
        </div>
      </section>
      <aside className="panel p-6">
        <h2 className="text-2xl font-extrabold text-brand-900">معاينة سريعة</h2>
        <div className="mt-5 space-y-4 text-sm text-brand-700">
          <p><strong>الاسم:</strong> {form.name || 'أدخل اسمك الكامل'}</p>
          <p><strong>التكوين:</strong> {form.formation || 'اكتب مسارك الدراسي'}</p>
          <p><strong>المهارات:</strong> {form.skills || 'أضف مهاراتك التقنية والشخصية'}</p>
          <p><strong>الخبرات:</strong> {form.experience || 'مشاريع، stages، أو أعمال حرة'}</p>
          <p><strong>اللغات:</strong> {form.languages || 'العربية، الفرنسية، الإنجليزية...'}</p>
          <p><strong>الشهادات:</strong> {form.certificates || 'أي certificat أو badge مهني'}</p>
        </div>
      </aside>
    </div>
  )
}
