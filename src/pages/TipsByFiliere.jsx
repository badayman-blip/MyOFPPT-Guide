import filieres from '../data/filieres.json'

export default function TipsByFiliere() {
  return (
    <div className="space-y-6">
      <div className="panel p-6">
        <h1 className="text-3xl font-extrabold text-brand-900">نصائح حسب الشعبة</h1>
      </div>
      <div className="grid gap-4">
        {filieres.map((item) => (
          <div key={item.id} className="panel p-5">
            <h2 className="text-xl font-extrabold text-brand-900">{item.name}</h2>
            <ul className="mt-4 space-y-2 text-sm leading-7 text-brand-700">
              {item.tips.map((tip) => <li key={tip}>• {tip}</li>)}
            </ul>
          </div>
        ))}
      </div>
    </div>
  )
}