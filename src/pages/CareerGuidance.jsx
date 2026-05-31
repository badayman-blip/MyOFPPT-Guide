import { useState } from 'react'
import filieres from '../data/filieres.json'

export default function CareerGuidance() {
  const [selected, setSelected] = useState(filieres[0])

  return (
    <div className="grid gap-6 lg:grid-cols-[0.35fr,0.65fr]">
      <aside className="panel p-4">
        <h1 className="mb-4 text-2xl font-extrabold text-brand-900">التوجيه المهني</h1>
        <div className="space-y-2">
          {filieres.map((item) => (
            <button
              key={item.id}
              onClick={() => setSelected(item)}
              className={`w-full rounded-2xl px-4 py-3 text-right text-sm font-bold ${selected.id === item.id ? 'bg-brand-600 text-white' : 'bg-brand-50 text-brand-700'}`}
            >
              {item.name}
            </button>
          ))}
        </div>
      </aside>
      <section className="panel p-6">
        <span className="chip">{selected.name}</span>
        <h2 className="mt-4 text-3xl font-extrabold text-brand-900">المسارات المهنية المقترحة</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {selected.careers.map((career) => (
            <div key={career} className="rounded-3xl bg-brand-50 p-5">
              <p className="text-lg font-extrabold text-brand-800">{career}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}