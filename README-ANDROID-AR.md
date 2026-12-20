# تطبيق مدير المشاريع الذكي — Android

هذا مشروع Android Studio يحوّل تطبيق الويب الحالي إلى تطبيق Android مستقل يعمل بواجهة WebView محلية.

## المزايا
- يعمل دون اتصال بعد تثبيت التطبيق؛ ملفات HTML/CSS/JavaScript مضمنة داخل APK.
- يستخدم أصل HTTPS محليًا عبر AndroidX WebViewAssetLoader حتى تعمل IndexedDB والتخزين المحلي بصورة صحيحة.
- بيانات المشاريع محفوظة داخل بيانات التطبيق على الهاتف.
- اختيار ملفات من الهاتف عبر منتقي الملفات.
- تصدير النسخ الاحتياطية والملفات إلى مجلد Downloads/AI Project Manager.
- فتح روابط ChatGPT الخارجية في المتصفح.

## البناء
1. افتح مجلد المشروع `ai-project-manager-android` في Android Studio.
2. اسمح بمزامنة Gradle وتنزيل Android Gradle Plugin وAndroidX WebKit.
3. ثبّت Android SDK Platform 35 إذا طلب Android Studio ذلك.
4. وصّل الهاتف مع تفعيل USB debugging أو استخدم محاكي Android.
5. اضغط Run لتثبيت التطبيق، أو من Build اختر Build APK(s).

ملف APK الناتج عادةً:
`app/build/outputs/apk/debug/app-debug.apk`

## متطلبات البناء
- Android Studio حديث.
- JDK 17.
- Android SDK Platform 35.
- اتصال إنترنت أول مرة لتنزيل إضافات Gradle والمكتبات.

## ملاحظات مهمة
- هذا مجلد مشروع Android Studio، وليس APK مبنيًا.
- بيئة الإنشاء التي أُعد فيها هذا المشروع لا تحتوي Android SDK أو Gradle أو أدوات بناء APK؛ لذلك لم يكن ممكنًا إخراج APK قابل للتثبيت والتحقق منه هنا.
- التطبيق يحفظ بياناته محليًا داخل مساحة التطبيق. احفظ نسخة احتياطية قبل حذف التطبيق أو مسح بياناته.
- الحد الأدنى Android 10 (API 29).
