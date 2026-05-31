# MyOFPPT Guide | دليلي OFPPT

منصة توجيه مهني وتدريب عملي موجهة لمتدربي OFPPT في المغرب، مبنية بواجهة حديثة RTL وتجربة متعددة الأدوار: متدرب، شركة، ومشرف.

## التشغيل السريع

```bash
npm install
npm run dev
```

## المزايا

- تسجيل دخول وتسجيل حسابات محليًا عبر `localStorage`
- مسارات كاملة لثلاثة أدوار
- إنشاء CV وتصدير PDF
- إنشاء Lettre de motivation وتصدير PDF
- عروض Stage ببيانات مغربية تجريبية واقعية
- توجيه مهني، مهارات السوق، مقابلات، ونصائح حسب الشعبة
- تصميم RTL متجاوب للموبايل والتابلت والديسكتوب

## Future Roadmap

- Firebase backend for real authentication and data sync
- React Native mobile application
- Notifications and trainee-company messaging
- Analytics dashboard for institutions and admins

## ملاحظة أمنية

نموذج المصادقة الحالي يعتمد على `localStorage` لأغراض MVP فقط ويخزن كلمة المرور بنص صريح. عند الانتقال إلى الإنتاج يجب الاعتماد كليًا على Auth Provider (Firebase Auth مثلاً) وعدم تخزين كلمات المرور على العميل. تصدير PDF يتم عبر `html2canvas + jsPDF` لضمان عرض الحروف العربية وRTL بشكل صحيح.

---

# English

MyOFPPT Guide is a responsive RTL career guidance platform for OFPPT trainees in Morocco. It includes local mock authentication, trainee/company/admin flows, internship discovery, CV and motivation letter PDF export, interview preparation, and market-ready guidance by filière.

## Run

```bash
npm install
npm run dev
```

## Main Features

- LocalStorage auth with role-based routing
- 12 required screens implemented
- CV PDF generator
- Motivation letter PDF generator
- Moroccan internship mock data
- Responsive RTL UI with Arabic-first content

## Roadmap

- Firebase backend
- React Native mobile app
- Messaging, bookmarks, notifications
- Advanced analytics and admin moderation