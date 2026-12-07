# نظام إدارة السلامة والصحة المهنية – جامعة النيل

نسخة تأسيسية عربية (RTL) لنظام إدارة السلامة بجامعة النيل.

## التقنيات
- Angular 19
- Supabase PostgreSQL / Auth / Storage / REST API

## التشغيل محلياً
1. ثبّت Node.js LTS.
2. نفّذ `npm install`.
3. نفّذ `npm start` ثم افتح http://localhost:4200.

## قاعدة البيانات
نفّذ ملف `supabase/schema.sql` في SQL Editor بمشروع Supabase جديد.
ضع Project URL و anon key في `src/environments/environment.ts`.
لا تضع service_role key في الواجهة الأمامية مطلقاً.

## تنبيه
هذه نسخة تأسيسية للتطوير والاختبار فقط، وليست معتمدة للاستخدام التشغيلي أو لتخزين بيانات حوادث حقيقية قبل مراجعة الأمن والصلاحيات والنسخ الاحتياطي.
