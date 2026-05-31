import { BadgeHelp, BriefcaseBusiness, FileBadge2, FileText, GraduationCap, MessagesSquare, Search, Sparkles } from 'lucide-react'
import { Link } from 'react-router-dom'
import { getCurrentUser } from '../lib/storage'

const services = [
  ['التوجيه المهني', '/career-guidance', BriefcaseBusiness],
  ['البحث عن Stage', '/stage-search', Search],
  ['إنشاء CV', '/cv-builder', FileBadge2],
  ['Lettre de motivation', '/letter-builder', FileText],
  ['التحضير للمقابلة', '/interview-prep', MessagesSquare],
  ['مهارات سوق الشغل', '/market-skills', GraduationCap],
  ['نصائح حسب الشعبة', '/tips', BadgeHelp],
]

export default function TraineeDashboard() {
  const user = getCurrentUser()
  return (
    <div className="space-y-6">
      <section className="panel overflow-hidden p-6 md:p-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <span className="chip">لوحة المتدرب</span>
            <h1 className="mt-4 text-3xl font-extrabold text-brand-900 md:text-5xl">مرحباً {user?.name || 'بك'}</h1>
            <p className="mt-3 max-w-2xl text-brand-700">تابع رحلتك المهنية خطوة بخطوة: اكتشف المسارات المناسبة، جهز ملفك، وابدأ البحث عن فرص stage بثقة.</p>
          </div>
          <div className="rounded-[32px] bg-gradient-to-br from-brand-700 to-brand-500 p-6 text-white shadow-soft">
            <Sparkles />
            <p className="mt-4 text-sm">الشعبة الحالية</p>
            <h2 className="text-2xl font-extrabold">{user?.filiere || 'Développement Digital'}</h2>
          </div>
        </div>
      </section>
      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {services.map(([title, href, Icon]) => (
          <Link key={title} to={href} className="panel group p-5 transition hover:-translate-y-1">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-50 text-brand-700 group-hover:bg-accent-500 group-hover:text-white">
              <Icon size={24} />
            </div>
            <h3 className="mt-4 text-xl font-extrabold text-brand-900">{title}</h3>
            <p className="mt-2 text-sm leading-7 text-brand-700">خدمة عملية ومهيأة لمتدربي OFPPT مع تجربة مباشرة وسريعة.</p>
          </Link>
        ))}
      </section>
    </div>
  )
}