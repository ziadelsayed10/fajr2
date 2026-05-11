# فجر انترناشيوال - Fajr International

منصة متكاملة لربط المزارع بمصانع الأعمال

## خطوات التشغيل

### 1. إعداد صورة الخلفية
ضع صورة المزرعة (farm background) بداخل:
```
src/assets/farm-bg.jpg
```

### 2. تحديد البريد الإلكتروني
في ملفي `FarmClientForm.jsx` و `FactoryForm.jsx`، غيّر السطر:
```js
const FORMSUBMIT_EMAIL = "YOUR_EMAIL@gmail.com";
```
إلى بريدك الإلكتروني الفعلي، مثلاً:
```js
const FORMSUBMIT_EMAIL = "ahmed@gmail.com";
```

> **ملاحظة:** عند أول إرسال، ستصلك رسالة تفعيل من formsubmit.co — افتحها وفعّل الحساب.

### 3. تثبيت المكتبات وتشغيل المشروع
```bash
npm install
npm run dev
```

## الميزات
- ✅ الصفحة الرئيسية مع بطاقتي التسجيل
- ✅ نموذج تسجيل عميل مزرعة (مع validation)
- ✅ نموذج تسجيل مصنع أعلاف وإضافات علفية (مع validation)
- ✅ إرسال البيانات عبر formsubmit.co إلى بريدك الإلكتروني
- ✅ رسالة نجاح كما في التصميم
- ✅ تصميم RTL بالعربية مع Cairo font
- ✅ Responsive على جميع الشاشات
