import { useMemo, useState } from 'react'
import { useToast } from '../components/ToastProvider'
import { generateLetterPdf } from '../lib/pdf'

const templates = {
  Stage: (filiere) => `السلام عليكم،\n\nأتقدم إليكم بطلب Stage في مجال ${filiere}. أنا متدرب(ة) بـ OFPPT وأرغب في تطوير مهاراتي داخل بيئة مهنية حقيقية، والمساهمة بروح التعلم والانضباط.\n\nأتطلع لفرصة لقاء من أجل تقديم ترشيحي بشكل أفضل.\n\nمع كامل الاحترام.`,
  Emploi: (filiere) => `Bonjour,\n\nJe vous adresse ma candidature pour un poste junior en ${filiere}. Ma formation à l'OFPPT m'a permis d'acquérir des bases solides et une vraie motivation pour rejoindre votre équipe.\n\nJe reste à votre disposition pour un entretien.\n\nCordialement.`,
  Spontanée: (filiere) => `السلام عليكم،\n\nأبعث إليكم هذه candidature spontanée في تخصص ${filiere}. أبحث عن فرصة تتيح لي التعلم والمشاركة في مشاريع عملية داخل مؤسسة مهنية محترفة.\n\nشكراً على اهتمامكم.\n\nمع التقدير.`,
}

export default function LetterBuilder() {
  const { showToast } = useToast()
  const [busy, setBusy] = useState(false)
  const [form, setForm] = useState({ target: 'Stage', filiere: 'Développement Digital', content: '' })

  const content = useMemo(() => form.content || templates[form.target](form.filiere), [form])

  const download = async () => {
    if (busy) return
    try {
      setBusy(true)
      await generateLetterPdf({ ...form, content })
      showToast('تم تحميل الرسالة بصيغة PDF')
    } catch (error) {
      showToast('تعذّر تصدير PDF، حاول مجدداً', 'error')
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[0.42fr,0.58fr]">
      <section className="panel p-6">
        <h1 className="text-3xl font-extrabold text-brand-900">Lettre de motivation</h1>
        <label className="mt-5 block">
          <span className="mb-2 block text-xs font-bold text-brand-600">نوع الرسالة</span>
          <select
            className="field"
            aria-label="نوع الرسالة"
            value={form.target}
            onChange={(e) => setForm({ ...form, target: e.target.value, content: '' })}
          >
            <option>Stage</option>
            <option>Emploi</option>
            <option>Spontanée</option>
          </select>
        </label>
        <label className="mt-4 block">
          <span className="mb-2 block text-xs font-bold text-brand-600">Filière</span>
          <input
            className="field"
            placeholder="Filière"
            aria-label="Filière"
            value={form.filiere}
            onChange={(e) => setForm({ ...form, filiere: e.target.value, content: '' })}
          />
        </label>
        <button onClick={download} disabled={busy} className="btn-primary mt-4 disabled:opacity-60">
          {busy ? 'جاري التحضير...' : 'تحميل PDF'}
        </button>
        <button
          type="button"
          onClick={() => setForm((prev) => ({ ...prev, content: '' }))}
          className="btn-secondary mt-3"
        >
          استرجاع القالب الافتراضي
        </button>
      </section>
      <section className="panel p-6">
        <textarea
          aria-label="Contenu de la lettre"
          className="field min-h-[420px]"
          value={content}
          onChange={(e) => setForm({ ...form, content: e.target.value })}
        />
      </section>
    </div>
  )
}
