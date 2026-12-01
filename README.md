# آيات | Ayaat

منصة ويب عربية هادئة ومفتوحة المصدر لقراءة القرآن الكريم والاستماع إليه والتأمل في
معانيه. تدعم الواجهة العربية والإنجليزية، الوضعين النهاري والليلي، البحث النصي
والصوتي، حفظ موضع القراءة والمفضلة، ومشاركة الآيات.

## المزايا

- تصميم متجاوب من اليمين إلى اليسار افتراضياً، مع تبديل اللغة والمظهر وحفظهما محلياً.
- خلفية زخرفية محلية، ولوحة بيضاء مركزية بعتامة 80% مطابقة للهوية البصرية المرفقة.
- تُعرض آيات السورة كنص متصل مع أدوات تظهر بالتحويم أو اللمس أو النقر الأيمن.
- رابط مشاركة يعيد فتح السورة كاملة، ويحدد الآية ويعرض شرحها في لوحة جانبية منفصلة.
- فهرس السور والآيات والتلاوة والتفسير الميسر عبر **AlQuran Cloud API** باستخدام HTTPS.
- سورة الفاتحة بآياتها السبع وتأملات موجزة محلية كخيار احتياطي دون اتصال بالخدمة.
- تشغيل تلاوة العفاسي، إيقافها مؤقتاً وتغيير سرعتها، مع تظليل الآية الجاري تشغيلها.
- بحث قرآني فوري وبديل للبحث الصوتي عبر Web Speech API عند دعم المتصفح.
- شرح للآية ومشاركته أو نسخه وحفظها في المفضلة، مع استعادة موضع القراءة.
- أصوات واجهة محلية منخفضة المستوى مع زر إيقاف/تشغيل وحفظ التفضيل؛ لا تعمل تلقائياً عند فتح الصفحة.
- أصول الصور والخطوط محلية؛ لا توجد مفاتيح صور أو مفاتيح API داخل المستودع.
- عناوين وأوصاف عربية/إنجليزية، وروابط canonical وOpen Graph وTwitter Cards وSchema.org.
- صفحات قابلة للربط لكل سورة وملفا `robots.txt` و`sitemap.xml` بعنوان الاستضافة الفعلي.

## التشغيل المحلي

تحتاج إلى Python 3 (أو أي خادم ملفات ثابت يدعم ES modules). لا تفتح `index.html`
مباشرةً عبر `file://` لأن المتصفح يمنع تحميل JSON والوحدات المحلية بهذه الطريقة.

```powershell
py -m http.server 8000
```

ثم افتح <http://localhost:8000>. يحتاج فهرس السور والتلاوات والبحث والتفسير إلى
اتصال بالإنترنت. تبقى بيانات الفاتحة المحلية متاحة عند تعذّر واجهة القرآن بعد
تشغيل الموقع بخادم محلي.

## النشر على GitHub Pages وHTTPS

1. أنشئ مستودعاً عاماً على GitHub وارفع محتويات هذا المجلد إلى الفرع `main`.
2. في إعدادات المستودع، اختر **Settings → Pages → Source: GitHub Actions**.
3. سير العمل `.github/workflows/pages.yml` ينشر الموقع تلقائياً عند كل دفع إلى `main`.
4. يضبط سير العمل canonical والبيانات المنظمة وملفات `robots.txt` و`sitemap.xml`
   تلقائياً لعنوان GitHub Pages، ويضيف الصفحة الرئيسية ومسارات السور الـ114 إلى خريطة الموقع.
   لاستخدام نطاق مخصص، أضف متغير Actions باسم `AYAAT_SITE_URL` وقيمته عنوانك الكامل
   مثل `https://example.com/` ثم أعد النشر.
5. يستضيف GitHub Pages الموقع عبر HTTPS تلقائياً. فعّل **Enforce HTTPS** من صفحة
   Pages بعد إتاحته. توجيه `upgrade-insecure-requests` موجود كسياسة محتوى احتياطية.
   يمكن أيضاً ربط نطاق مخصص واستخدام شهادة HTTPS من Pages أو Cloudflare.

> عند استخدام مشروع GitHub Pages داخل مستودع اسمه `Ayaat` يكون العنوان عادةً
> `https://OWNER.github.io/Ayaat/`. يُشتق اسم المالك والمستودع تلقائياً.

### النشر على استضافة ثابتة أخرى

قبل رفع الملفات إلى Cloudflare Pages أو Netlify أو استضافة ثابتة أخرى، ولّد بيانات
الاستضافة وخريطة الموقع بعنوان النطاق الفعلي:

```powershell
$env:AYAAT_SITE_URL = "https://example.com/"
$env:AYAAT_REPOSITORY_URL = "https://github.com/OWNER/REPOSITORY"
py scripts/prepare_site.py
```

يجب أن يكون `AYAAT_SITE_URL` عنوان HTTPS عاماً وينتهي بمسار الموقع عند استخدام مسار
فرعي. يعيد الأمر إنشاء خريطة تشمل الصفحة الرئيسية وروابط `?surah=1` إلى
`?surah=114`. أعد تشغيله بعنوان الاستضافة الجديد قبل النشر إلى نطاق مختلف.

بعد النشر، أرسل `https://example.com/sitemap.xml` إلى **Google Search Console**
و**Bing Webmaster Tools**، وتحقق من ملكية النطاق واطلب فهرسة الصفحة الرئيسية وصفحات
السور. لا تضمن الوسوم أو خريطة الموقع ترتيباً معيناً؛ يعتمد الانتشار أيضاً على جودة
المحتوى وسرعة الصفحة والروابط الخارجية ومراجعة مصادر النصوص.

## مصادر البيانات والصوت

- القرآن، قائمة السور، البحث، والتفسير الميسر: <https://alquran.cloud/api>
- التلاوة: ملفات HTTPS من `cdn.islamic.network` بصوت مشاري العفاسي.
- القراءة الصوتية للشرح والبحث الصوتي: واجهات المتصفح، حسب دعم المتصفح والأذونات.
- مؤثرات الواجهة من `Assets/sounds/` وتُدار عبر `services/ui-sounds.js`؛ يمكن
  تعطيلها من زر السماعة، ولا تتداخل مع تشغيل التلاوة.
- الصوت والصور الخارجية لا تُحمّل من HTTP. يتطلب الميكروفون سياقاً آمناً (HTTPS أو localhost).
- لا يوجد تكامل Fish Audio في الواجهة الثابتة: مفتاحه لا يُحفظ أو يُرسل من المتصفح.
  يتطلب ربطه الآمن وسيطاً خلفياً يحتفظ بالمفتاح في متغير بيئة؛ القراءة الصوتية الحالية
  تستخدم Web Speech API.
  **إذا ظهر مفتاح Fish في المحادثة أو سجل Git، اعتبره مكشوفاً ودوّره فوراً**؛ الحذف اللاحق
  من Git لا يزيل النسخ القديمة أو السجل. لا ترسل مفتاحاً جديداً في HTML أو JavaScript.

التأملات المحلية الموجزة في `data/fatiha.json` للتعريف والتدبر وليست تفسيراً معتمداً.
يُعرض مصدر التفسير الميسر في لوحة الشرح. يُرجى مراجعة شروط التراخيص ومصادر البيانات
والخطوط والأصول قبل إعادة التوزيع التجاري.

## هيكل المشروع

```text
.
├── .github/workflows/pages.yml
├── .nojekyll
├── Assets/
│   ├── Fonts/                   # الخطوط الموجودة في المشروع
│   ├── Icons/                   # الخلفية والأيقونات الموجودة وأيقونة الموقع
│   ├── images/                  # صورك المرفقة والصور المحلية
│   └── sounds/                  # مؤثرات واجهة محلية قابلة للكتم
├── css/style.css
├── data/fatiha.json
├── docs/ASSETS.md
├── js/app.js
├── services/
│   ├── quran.js
│   ├── speech.js
│   └── ui-sounds.js
├── scripts/prepare_site.py
├── SECURITY.md
├── _headers
├── index.html
├── LICENSE
├── README.md
├── robots.txt
└── sitemap.xml
```

التفاصيل الدقيقة للصور والخطوط: [docs/ASSETS.md](docs/ASSETS.md).

## الخصوصية والأمان

تُحفظ اللغة والمظهر والتقدم والمفضلة في `localStorage` على جهاز المستخدم. لا يوجد
خادم خلفي أو تسجيل حسابات. البحث عبر Web Speech API يعتمد على مزود المتصفح وقد
يرسل الصوت إلى خدمته؛ لا تستخدمه للمحتوى الخاص. لا تضع مفاتيح API سرية في ملفات
الواجهة المنشورة.

## الترخيص | License

الشفرة المصدرية مرخصة بموجب MIT؛ راجع [LICENSE](LICENSE). تراخيص الأصول ومصادر نص
القرآن والتفسير قد تختلف عن ترخيص الشفرة، لذا راجع المصدر قبل إعادة استخدامها.

---

# English

Ayaat is a calm, responsive, open-source Quran reading and reflection website.
It includes Arabic and English UI, light/dark themes, Quran search, browser voice
search, recitation, tafsir, bookmarks, and saved reading progress.
The supplied local pattern fills the page background behind a centered white panel
with 80% opacity.
Local interface sounds are low-volume, user-controllable, and never autoplay on page load.

### Run locally

Serve this folder over HTTP (ES modules and local JSON do not work reliably from
`file://`):

```powershell
py -m http.server 8000
```

Open <http://localhost:8000>. Internet access is needed for the surah index,
recitation, Quran search, and tafsir. A local Al-Fatiha JSON copy is provided as
a fallback.

### Deploy

Push the project to a public GitHub repository on `main`, then select **Settings →
Pages → Source: GitHub Actions**. The included workflow prepares the canonical URL,
Open Graph data, and a sitemap containing the home page and all 114 surah routes.
Set the repository Actions variable `AYAAT_SITE_URL` to your HTTPS custom domain
when using one. GitHub Pages provides HTTPS; enable **Enforce HTTPS** in Pages settings.

For another static host, set `AYAAT_SITE_URL` and run `py scripts/prepare_site.py`
before uploading. Submit the generated sitemap to Google Search Console and Bing
Webmaster Tools after verifying the domain.

On PowerShell, for example:

```powershell
$env:AYAAT_SITE_URL = "https://example.com/"
py scripts/prepare_site.py
```

### APIs and licensing

Quran data and Tafsir al-Muyassar use AlQuran Cloud over HTTPS. Audio is served over
HTTPS from islamic.network. Browser speech features vary by browser and permissions.
Fish Audio is not configured in the static client: API credentials must remain in a
server-side proxy environment variable. Built-in Web Speech is used for speech synthesis.
Source code is MIT-licensed; Quran data, tafsir, fonts, and images may have separate
terms. See [docs/ASSETS.md](docs/ASSETS.md) and [LICENSE](LICENSE).
