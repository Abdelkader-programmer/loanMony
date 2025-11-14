# خطوات رفع المشروع على GitHub

## المتطلبات الأساسية
✅ Git مثبت على الجهاز
✅ حساب GitHub نشط

## الخطوات المكتملة
✅ تم تهيئة مستودع Git محلي
✅ تم إضافة جميع الملفات
✅ تم إنشاء أول commit

## الخطوات التالية

### 1. إنشاء مستودع جديد على GitHub
1. افتح [github.com](https://github.com)
2. سجل الدخول إلى حسابك
3. اضغط على زر **"New"** أو **"+"** ثم **"New repository"**
4. أدخل اسم المستودع (مثلاً: `my-react-project`)
5. اختر إذا كنت تريده عام (Public) أو خاص (Private)
6. **لا تفعّل** خيار "Initialize this repository with a README"
7. اضغط **"Create repository"**

### 2. ربط المستودع المحلي مع GitHub
بعد إنشاء المستودع على GitHub، استخدم الأوامر التالية:

```bash
# استبدل YOUR_USERNAME باسم المستخدم الخاص بك
# استبدل REPOSITORY_NAME باسم المستودع الذي أنشأته

git remote add origin https://github.com/YOUR_USERNAME/REPOSITORY_NAME.git
git branch -M main
git push -u origin main
```

### 3. مثال عملي
إذا كان اسم المستخدم `ahmed` واسم المستودع `my-react-app`:

```bash
git remote add origin https://github.com/ahmed/my-react-app.git
git branch -M main
git push -u origin main
```

### 4. التحقق من الرفع
بعد تنفيذ الأوامر:
- سيطلب منك إدخال اسم المستخدم وكلمة المرور (أو Personal Access Token)
- بعد نجاح العملية، افتح صفحة المستودع على GitHub
- يجب أن تجد جميع ملفات المشروع موجودة

## أوامر إضافية مفيدة

### رفع تحديثات جديدة
```bash
git add .
git commit -m "وصف التحديث"
git push
```

### التحقق من حالة Git
```bash
git status
```

### عرض سجل التغييرات
```bash
git log
```

### التحقق من الروابط البعيدة
```bash
git remote -v
```

## ملاحظات مهمة
- تأكد من وجود ملف [`.gitignore`](.gitignore) لتجنب رفع مجلد `node_modules`
- ملف `.gitignore` موجود بالفعل في المشروع ✅
- استخدم Personal Access Token بدلاً من كلمة المرور للمصادقة

## إنشاء Personal Access Token
1. اذهب إلى GitHub Settings
2. اضغط على **Developer settings**
3. اختر **Personal access tokens** → **Tokens (classic)**
4. اضغط **Generate new token**
5. حدد الصلاحيات المطلوبة (على الأقل `repo`)
6. احفظ الـ Token في مكان آمن

---

## المشروع جاهز الآن للرفع! 🚀
اتبع الخطوات أعلاه لإكمال رفع المشروع على GitHub.