# 🔗 دليل إعداد Supabase - NAFT Catering Training

## 📋 الخطوات الكاملة لإعداد Supabase:

### 1️⃣ إنشاء مشروع Supabase

1. اذهب إلى [supabase.com](https://supabase.com)
2. أنشئ حساب جديد أو سجل دخول
3. اضغط على **"New Project"**
4. أدخل:
   - **Name**: `naft-catering-training`
   - **Database Password**: (اختر كلمة مرور قوية)
   - **Region**: اختر الأقرب لك
5. اضغط **"Create new project"**
6. انتظر حتى يكتمل الإعداد (~2 دقيقة)

---

### 2️⃣ تطبيق Schema على قاعدة البيانات

1. في لوحة تحكم Supabase، اذهب إلى **SQL Editor**
2. اضغط **"New Query"**
3. انسخ محتوى ملف `supabase/COPY_PASTE_SCHEMA.sql` بالكامل
4. الصقه في المحرر
5. اضغط **"Run"** (أو `Ctrl/Cmd + Enter`)
6. انتظر حتى يكتمل التنفيذ (30-60 ثانية)

✅ يجب أن تشاهد رسالة: `Success. No rows returned`

---

### 3️⃣ الحصول على مفاتيح API

1. اذهب إلى **Settings > API**
2. ستجد:
   - **Project URL** (يبدأ بـ `https://`)
   - **anon public key** (مفتاح طويل)
3. انسخ القيمتين

---

### 4️⃣ إعداد ملف `.env`

أنشئ ملف `.env` في جذر المشروع:

```env
VITE_SUPABASE_URL=https://your-project-id.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.your-anon-key
VITE_DEMO_MODE=false
```

⚠️ **مهم**: استبدل القيم بالقيم الفعلية من مشروعك!

---

### 5️⃣ إنشاء مستخدم Admin

1. في Supabase، اذهب إلى **Authentication > Users**
2. اضغط **"Add user"** > **"Create new user"**
3. أدخل:
   - **Email**: `admin@naft-co.com`
   - **Password**: `admin123` (غيّرها لاحقاً!)
   - **Auto Confirm User**: ✅ ON
4. اضغط **"Create user"**

---

### 6️⃣ ربط المستخدم بـ Database

1. في **SQL Editor**، شغّل هذا الاستعلام (استبدل `USER-UUID-HERE` بـ UUID المستخدم من الخطوة السابقة):

```sql
INSERT INTO public.users (id, email, full_name, role, is_active)
VALUES (
  'USER-UUID-HERE',
  'admin@naft-co.com',
  'المسؤول الرئيسي',
  'admin',
  true
);
```

للحصول على UUID:
- اذهب إلى **Authentication > Users**
- اضغط على المستخدم `admin@naft-co.com`
- انسخ الـ UUID

---

### 7️⃣ إنشاء Storage Buckets

1. اذهب إلى **Storage**
2. اضغط **"Create a new bucket"**
3. أنشئ 4 buckets:

| Bucket Name | Public |
|------------|--------|
| `media` | ✅ Yes |
| `brochures` | ✅ Yes |
| `certificates` | ✅ Yes |
| `avatars` | ✅ Yes |

---

### 8️⃣ تشغيل المشروع

```bash
npm install
npm run dev
```

---

### 9️⃣ تسجيل الدخول

1. افتح المتصفح: `http://localhost:5173/admin/login`
2. أدخل:
   - **Email**: `admin@naft-co.com`
   - **Password**: `admin123`
3. ستدخل إلى لوحة التحكم

---

## 🔄 المزامنة الفورية (Real-Time Sync)

المشروع يدعم **Real-Time Subscriptions** من Supabase. عند تعديل أي شيء في لوحة التحكم، سيظهر التحديث فوراً في الموقع.

### جداول Realtime المفعّلة:
- ✅ `pages`
- ✅ `news`
- ✅ `programs`
- ✅ `trainers`
- ✅ `partners`
- ✅ `stats`
- ✅ `messages`
- ✅ `trainees`
- ✅ `certificates`

---

## 📊 بنية قاعدة البيانات

```
supabase/
├── users (المستخدمين)
├── pages (الصفحات)
├── news (الأخبار)
├── programs (الدورات التدريبية)
├── trainers (المدربون)
├── trainees (المتدربون)
├── certificates (الشهادات)
├── messages (الرسائل)
├── partners (الشركاء)
├── stats (الإحصائيات)
├── media (الملفات)
├── site_settings (إعدادات الموقع)
└── activity_log (سجل الأنشطة)
```

---

## 🔐 الأمان (Row Level Security)

الـ Schema يتضمن سياسات RLS شاملة:

| الدور | الصلاحيات |
|------|----------|
| **Admin** | كل شيء (CRUD على جميع الجداول) |
| **Editor** | إدارة المحتوى (Pages, News, Programs, Trainers) |
| **Moderator** | عرض المتدربين والرسائل |
| **User** | عرض المحتوى العام فقط |

---

## 🧪 اختبار المزامنة

بعد إعداد Supabase:

1. افتح `/admin/news`
2. أضف مقال جديد
3. افتح `/news` في تبويب آخر
4. يجب أن يظهر المقال **فوراً** بدون تحديث الصفحة

---

## 🆘 حل المشاكل

### ❌ خطأ "Invalid API key"
- تأكد من نسخ المفتاح بشكل صحيح بدون مسافات إضافية
- تأكد من استخدام `anon public` وليس `service_role`

### ❌ خطأ "Row Level Security"
- تأكد من تشغيل Schema بالكامل
- تحقق من وجود المستخدم في جدول `public.users`

### ❌ خطأ "Bucket not found"
- تأكد من إنشاء Storage Buckets المطلوبة

### ❌ البيانات لا تظهر
- تأكد من إضافة Seed Data (آخر جزء من Schema)
- تحقق من أن `is_active = true` للبيانات

---

## 📞 معلومات الاتصال

- 📧 **Email**: training@naft-co.com
- 📱 **WhatsApp**: +966 50 000 0000
- 🌐 **Website**: https://naft-co.com

---

## ✅ قائمة التحقق

- [ ] إنشاء مشروع Supabase
- [ ] تطبيق Schema
- [ ] نسخ مفاتيح API إلى `.env`
- [ ] إنشاء مستخدم Admin
- [ ] ربط المستخدم بـ Database
- [ ] إنشاء Storage Buckets
- [ ] تشغيل المشروع
- [ ] تسجيل الدخول في `/admin/login`
- [ ] اختبار إضافة محتوى
- [ ] التحقق من المزامنة الفورية

🎉 **كل شيء جاهز!** المشروع الآن متصل بالكامل بـ Supabase.