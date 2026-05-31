import skills from '../data/skills.json'

export default function MarketSkills() {
  return (
    <div className="space-y-6">
      <div className="panel p-6">
        <h1 className="text-3xl font-extrabold text-brand-900">مهارات سوق الشغل</h1>
        <p className="mt-2 text-brand-700">أهم المهارات المطلوبة لكل filière داخل السوق المغربي.</p>
      </div>
      <div className="grid gap-4 xl:grid-cols-2">
        {skills.map((item) => (
          <div key={item.filiere} className="panel p-5">
            <h2 className="text-xl font-extrabold text-brand-900">{item.filiere}</h2>
            <div className="mt-4 flex flex-wrap gap-2">
              {item.skills.map((skill) => <span key={skill} className="chip">{skill}</span>)}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}