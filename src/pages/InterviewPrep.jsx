import { useState } from 'react'
import questions from '../data/interview-questions.json'

export default function InterviewPrep() {
  const [practice, setPractice] = useState(false)
  const [index, setIndex] = useState(0)
  const current = questions[index]

  return (
    <div className="space-y-6">
      <div className="panel p-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-3xl font-extrabold text-brand-900">التحضير للمقابلة</h1>
            <p className="mt-2 text-brand-700">أسئلة شائعة مع نماذج أجوبة بالعربية والفرنسية.</p>
          </div>
          <button className="btn-primary" onClick={() => setPractice((prev) => !prev)}>{practice ? 'إيقاف التدريب' : 'بدء وضع التدريب'}</button>
        </div>
      </div>
      {practice ? (
        <div className="panel p-6">
          <p className="chip">Practice Mode</p>
          <h2 className="mt-4 text-2xl font-extrabold text-brand-900">{current.question}</h2>
          <button className="btn-secondary mt-5" onClick={() => setIndex((prev) => (prev + 1) % questions.length)}>سؤال آخر</button>
        </div>
      ) : (
        <div className="grid gap-4">
          {questions.map((item) => (
            <div key={item.question} className="panel p-5">
              <h2 className="text-lg font-extrabold text-brand-900">{item.question}</h2>
              <p className="mt-3 text-sm leading-7 text-brand-700"><strong>AR:</strong> {item.answerAr}</p>
              <p className="mt-2 text-sm leading-7 text-brand-700"><strong>FR:</strong> {item.answerFr}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}