import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { LanguageService } from '../../services/language.service';
import { FooterComponent } from '../footer/footer.component';

@Component({
  selector: 'app-privacy-policy',
  standalone: true,
  imports: [CommonModule, RouterLink, FooterComponent],
  template: `
    <div class="privacy-page" [attr.dir]="langService.isArabic() ? 'rtl' : 'ltr'">
      <!-- Top Bar -->
      <header class="privacy-header">
        <div class="container header-inner">
          <a routerLink="/" class="logo">
            <div class="logo-icon">
              <img
                src="./logo.png"
                alt="GetFit Logo"
                width="36"
                height="36"
                style="object-fit: cover; border-radius: 10px;"
              />
            </div>
            <span class="logo-text">GET<span class="highlight">FIT</span></span>
          </a>

          <div class="header-actions">
            <button
              type="button"
              class="lang-switch-btn"
              (click)="langService.toggleLanguage()"
              [attr.title]="langService.isArabic() ? 'Switch to English' : 'التحويل للعربية'"
            >
              <i class="fa-solid fa-globe"></i>
              <span>{{ langService.isArabic() ? 'English' : 'العربية' }}</span>
            </button>

            <a routerLink="/" class="back-btn">
              <i
                class="fa-solid"
                [ngClass]="langService.isArabic() ? 'fa-arrow-right' : 'fa-arrow-left'"
              ></i>
              <span>{{ langService.isArabic() ? 'العودة للرئيسية' : 'Back to Home' }}</span>
            </a>
          </div>
        </div>
      </header>

      <!-- Main Content -->
      <main class="privacy-main">
        <div class="container">
          <div class="page-hero">
            <span class="badge">
              <i class="fa-solid fa-shield-halved"></i>
              {{ langService.isArabic() ? 'الخصوصية والأمان' : 'Privacy & Protection' }}
            </span>
            <h1>
              {{ langService.isArabic() ? 'سياسة الخصوصية — Get Fit AI' : 'Get Fit AI — Privacy Policy' }}
            </h1>
            <p class="subtitle">
              {{
                langService.isArabic()
                  ? 'نحن ملتزمون بحماية خصوصية بياناتك الصحية والرياضية وصور التقدم الخاصة بك وفق أعلى معايير الأمان والشفافية.'
                  : 'We are committed to protecting your privacy and ensuring your personal fitness, health, nutrition data, and progress photos are handled transparently and responsibly.'
              }}
            </p>
          </div>

          <!-- English Content -->
          <article class="policy-card" *ngIf="!langService.isArabic()">
            <!-- 1. Effective Date & Scope -->
            <section class="policy-section">
              <h2>
                <i class="fa-solid fa-file-contract text-mint"></i>
                1. Effective Date &amp; Scope
              </h2>
              <p>
                <strong>Effective Date:</strong> December 2026
              </p>
              <p>
                Get Fit AI ("we", "our", "us") respects your privacy. This Privacy
                Policy explains how we collect, use, store, share, and delete your
                personal information when you use the Get Fit AI mobile
                application, website, and related backend services.
              </p>
            </section>

            <!-- 2. Information We Collect -->
            <section class="policy-section">
              <h2>
                <i class="fa-solid fa-database text-mint"></i>
                2. Information We Collect
              </h2>
              <ul class="policy-list">
                <li>
                  <strong>Account Profile:</strong> Your name, email address,
                  authentication identifiers, and optional profile photo provided
                  during account registration or via Google Sign-In / Facebook
                  Login.
                </li>
                <li>
                  <strong>Steps, Water &amp; Health Metrics:</strong> Daily step
                  counts (via Android Health Connect or your device pedometer),
                  daily water intake logs, weight, height, age, gender, body
                  measurements, activity level, fitness goals, and
                  <strong>non-diagnostic health safety screening responses</strong>
                  used to ensure AI workout and nutrition plans stay within safe
                  general-wellness guidelines.
                </li>
                <li>
                  <strong>AI Workout &amp; Nutrition Plans:</strong> Your
                  preferences, training location (gym or home), favorite/excluded
                  foods, and AI-generated workout and diet plans.
                </li>
                <li>
                  <strong>Food Logs &amp; Product Scans:</strong> Daily food log
                  entries, scanned product barcodes, nutrition label scans, and
                  meal analysis history.
                </li>
                <li>
                  <strong>Optional Meal &amp; Progress Photos:</strong> Body
                  progress photos (Before, Progress, After) and meal/label photos
                  that you explicitly capture with the camera or select through
                  the system Photo Picker.
                </li>
                <li>
                  <strong>App Activity &amp; Diagnostics:</strong> Screen views,
                  non-sensitive feature usage events, and server/client error
                  diagnostics used solely to maintain stability and improve
                  performance.
                </li>
              </ul>
              <p class="mt-note">
                AI-generated fitness, workout, and nutrition recommendations are
                provided for informational purposes only and do not constitute
                medical advice.
              </p>
            </section>

            <!-- 3. Android Health Connect & Limited Use Policy -->
            <section class="policy-section">
              <h2>
                <i class="fa-solid fa-heart-pulse text-mint"></i>
                3. Android Health Connect &amp; Limited Use Policy
              </h2>
              <p>
                If you choose to connect Android Health Connect, Get Fit AI
                requests read-only access to <strong>Steps</strong>
                (<code>android.permission.health.READ_STEPS</code>) solely to
                display your daily step progress and synchronize your step totals
                across your sessions.
              </p>
              <div class="policy-highlight">
                <i class="fa-solid fa-check-double text-mint"></i>
                <p>
                  The use of information received from Android Health Connect
                  strictly adheres to the
                  <strong>Health Connect Permissions Policy</strong>, including
                  the <strong>Limited Use</strong> requirements. Health Connect
                  data is <strong>never sold</strong>, never transferred to data
                  brokers, and <strong>never used for advertising</strong> or
                  marketing profiles.
                </p>
              </div>
            </section>

            <!-- 4. Third-Party Processors -->
            <section class="policy-section">
              <h2>
                <i class="fa-solid fa-server text-mint"></i>
                4. Third-Party Processors &amp; Data Sharing
              </h2>
              <p>
                To deliver core application functionality, we transmit only the
                necessary data over encrypted HTTPS/TLS connections to the
                following trusted service providers:
              </p>
              <ul class="policy-list">
                <li>
                  <strong>MongoDB Atlas &amp; Vercel:</strong> Managed cloud
                  database storage and serverless backend API hosting for account
                  records, plans, food logs, steps, water, and progress metadata.
                </li>
                <li>
                  <strong>Cloudinary:</strong> Private,
                  <code>authenticated</code> cloud image storage for optional
                  body progress photos uploaded by you, delivered via short-lived
                  signed URLs.
                </li>
                <li>
                  <strong>Google Gemini API, Groq &amp; OpenRouter:</strong> AI
                  processing of your fitness goals, meal descriptions, and
                  optional meal/label photos to generate personalized plans and
                  nutrition estimates.
                </li>
                <li>
                  <strong>Open Food Facts:</strong> Public packaged food barcode
                  lookups used to retrieve nutritional values for scanned
                  products.
                </li>
                <li>
                  <strong>Kashier Payment Gateway:</strong> Secure payment
                  processing in Egyptian Pounds (EGP) for prepaid Silver and Gold
                  subscriptions. Payment card details are handled directly by
                  Kashier and are never stored on Get Fit servers.
                </li>
                <li>
                  <strong>PostHog Analytics:</strong> Product analytics (user ID,
                  screen views, and non-sensitive feature usage events) to
                  improve usability and reliability.
                </li>
                <li>
                  <strong>Google Sign-In (and optional Facebook Login):</strong>
                  Optional third-party authentication. Automatic Facebook app
                  event logging and Advertising ID collection are disabled.
                </li>
              </ul>
              <p class="mt-note">
                We do <strong>not</strong> sell your personal or health data to
                third parties and do not display third-party behavioral ads.
              </p>
            </section>

            <!-- 5. Before & After Progress Photos – Marketing Usage -->
            <section class="policy-section">
              <h2>
                <i class="fa-solid fa-images text-mint"></i>
                5. Before &amp; After Progress Photos – Marketing Usage
              </h2>
              <p>
                Users' body progress and Before &amp; After transformation
                photos are strictly private by default and are never used for
                marketing unless explicit, separate written consent is ever
                provided by the user.
              </p>

              <h3>Marketing Eligibility and Privacy</h3>
              <ul class="policy-list">
                <li>
                  Before &amp; After photos of male users may only be considered
                  for Get Fit marketing, promotional campaigns, social media
                  content, or advertising if the user ever provides explicit,
                  separate written consent in advance.
                </li>
                <li>
                  Before &amp; After photos of female users will never be used
                  for marketing, advertising, or promotional purposes under any
                  circumstances.
                </li>
                <li>Users' progress photos are private by default.</li>
                <li>
                  Uploading progress photos to the application never
                  automatically grants Get Fit permission to use them for
                  marketing.
                </li>
                <li>
                  Any marketing consent must be obtained separately and
                  explicitly in writing, with clear disclosure of how photos
                  will be used beforehand.
                </li>
                <li>Users may withdraw their marketing consent at any time.</li>
                <li>
                  Withdrawing consent will not affect their ability to use the
                  application's fitness tracking features.
                </li>
              </ul>
            </section>

            <!-- 6. Data Security, Retention & Account Deletion -->
            <section class="policy-section">
              <h2>
                <i class="fa-solid fa-lock text-mint"></i>
                6. Data Security, Retention &amp; Account Deletion
              </h2>
              <ul class="policy-list">
                <li>
                  <strong>Encryption &amp; Security:</strong> All network traffic
                  is encrypted in transit via HTTPS/TLS, passwords are hashed
                  with bcrypt, and mobile authentication tokens are stored using
                  Android Keystore encryption.
                </li>
                <li>
                  <strong>Retention:</strong> We retain your account, fitness
                  records, and uploaded photos only while your account remains
                  active.
                </li>
                <li>
                  <strong>Immediate In-App Deletion:</strong> You can permanently
                  delete your account and all associated data (including MongoDB
                  records, payment history, personal promo codes, and uploaded
                  Cloudinary progress photos) immediately inside the app via
                  <em>Profile &rarr; Privacy &amp; Account &rarr; Delete Account Permanently</em>.
                </li>
                <li>
                  <strong>Web &amp; Email Deletion:</strong> You can also follow
                  our
                  <a routerLink="/delete-account" class="inline-link"
                    >Account &amp; Data Deletion page</a
                  >
                  or email
                  <a class="inline-link" href="mailto:getfit0026&#64;gmail.com"
                    >getfit0026&#64;gmail.com</a
                  >
                  (completed within 7 business days after ownership verification).
                </li>
              </ul>
            </section>

            <!-- 7. Contact Us -->
            <section class="policy-section">
              <h2>
                <i class="fa-solid fa-envelope text-mint"></i>
                7. Contact Us
              </h2>
              <p>
                If you have questions about this Privacy Policy, Android Health
                Connect permissions, or your data privacy rights, contact us at
                <a class="inline-link" href="mailto:getfit0026&#64;gmail.com"
                  >getfit0026&#64;gmail.com</a
                >.
              </p>
            </section>

            <div class="policy-note">
              <i class="fa-solid fa-lock text-mint"></i>
              <p>
                Get Fit is committed to protecting users' privacy and ensuring
                that personal fitness data and progress images are handled
                responsibly.
              </p>
            </div>

            <div class="policy-action-row">
              <div>
                <strong>Need to delete your account &amp; data?</strong>
                <p>
                  Read our step-by-step guide to permanently delete your Get Fit
                  AI account and all associated personal data.
                </p>
              </div>
              <a routerLink="/delete-account" class="delete-link-btn">
                <i class="fa-solid fa-user-xmark"></i>
                Delete Account &amp; Data
              </a>
            </div>
          </article>

          <!-- Arabic Content -->
          <article class="policy-card" *ngIf="langService.isArabic()">
            <!-- 1. تاريخ السريان والنطاق -->
            <section class="policy-section">
              <h2>
                <i class="fa-solid fa-file-contract text-mint"></i>
                1. تاريخ السريان والنطاق
              </h2>
              <p>
                <strong>تاريخ السريان:</strong> ديسمبر 2026
              </p>
              <p>
                يحترم تطبيق Get Fit AI ("نحن" أو "تطبيقنا") خصوصيتك. توضح سياسة
                الخصوصية هذه كيفية جمع معلوماتك الشخصية واستخدامها وتخزينها
                ومشاركتها وحذفها عند استخدامك لتطبيق Get Fit AI على الهاتف
                المحمول والموقع الإلكتروني والخدمات الخلفية المرتبطة به.
              </p>
            </section>

            <!-- 2. المعلومات التي نجمعها -->
            <section class="policy-section">
              <h2>
                <i class="fa-solid fa-database text-mint"></i>
                2. المعلومات التي نجمعها
              </h2>
              <ul class="policy-list">
                <li>
                  <strong>ملف الحساب الشخصي:</strong> الاسم، البريد الإلكتروني،
                  معرّفات تسجيل الدخول، والصورة الشخصية الاختيارية عند التسجيل أو
                  عبر تسجيل الدخول بحساب Google أو Facebook.
                </li>
                <li>
                  <strong>الخطوات والمياه والمؤشرات الصحية:</strong> عدد الخطوات
                  اليومية (عبر Android Health Connect أو عداد خطوات الجهاز)،
                  سجلات شرب المياه اليومية، الوزن، الطول، العمر، الجنس، قياسات
                  الجسم، مستوى النشاط، أهداف اللياقة البدنية، و
                  <strong>إجابات فحص السلامة الصحية غير التشخيصي</strong>
                  لضمان بقاء خطط التمرين والتغذية ضمن إرشادات السلامة العامة.
                </li>
                <li>
                  <strong>خطط التمرين والتغذية بالذكاء الاصطناعي:</strong>
                  تفضيلاتك التدريبية، مكان التمرين (الجيم أو المنزل)، الأطعمة
                  المفضّلة والمستبعدة، وخطط التمرين والأنظمة الغذائية المولّدة
                  بالذكاء الاصطناعي.
                </li>
                <li>
                  <strong>سجلات الطعام ومسح المنتجات:</strong> سجلات الطعام
                  اليومية، عمليات مسح الباركود، فحص ملصقات القيم الغذائية، وسجل
                  تحليل الوجبات.
                </li>
                <li>
                  <strong>صور الوجبات والتقدم الاختيارية:</strong> صور تطور الجسم
                  (قبل / تقدم / بعد) وصور الوجبات والملصقات الغذائية التي تختارها
                  صراحةً عبر الكاميرا أو منتقي الصور بالنظام (Photo Picker).
                </li>
                <li>
                  <strong>نشاط التطبيق وتشخيص الأعطال:</strong> الشاشات التي
                  تزورها وأحداث الاستخدام غير الحساسة وسجلات تشخيص الأخطاء لضمان
                  استقرار الخدمة وتحسين الأداء.
                </li>
              </ul>
              <p class="mt-note">
                التوصيات الرياضية والغذائية المولّدة بالذكاء الاصطناعي هي لأغراض
                إرشادية ومعلوماتية فقط ولا تُعد استشارة طبية.
              </p>
            </section>

            <!-- 3. Android Health Connect وسياسة الاستخدام المحدود -->
            <section class="policy-section">
              <h2>
                <i class="fa-solid fa-heart-pulse text-mint"></i>
                3. Android Health Connect وسياسة الاستخدام المحدود
              </h2>
              <p>
                إذا اخترت ربط Android Health Connect، يطلب تطبيق Get Fit AI إذن
                قراءة فقط لبيانات <strong>الخطوات</strong>
                (<code dir="ltr">android.permission.health.READ_STEPS</code>)
                بهدف عرض تقدم خطواتك اليومي ومزامنة إجمالي خطواتك فقط.
              </p>
              <div class="policy-highlight">
                <i class="fa-solid fa-check-double text-mint"></i>
                <p>
                  يلتزم استخدامنا للمعلومات الواردة من Android Health Connect
                  بشكل كامل بـ <strong>سياسة أذونات Health Connect</strong> بما
                  في ذلك متطلبات <strong>الاستخدام المحدود (Limited Use)</strong>.
                  نحن <strong>لا نبيع</strong> بيانات Health Connect أبداً ولا
                  نستخدمها للإعلانات أو التسويق.
                </p>
              </div>
            </section>

            <!-- 4. مزودو الخدمات الخارجيون -->
            <section class="policy-section">
              <h2>
                <i class="fa-solid fa-server text-mint"></i>
                4. مزودو الخدمات الخارجيون ومعالجة البيانات
              </h2>
              <p>
                لتقديم وظائف التطبيق، نرسل البيانات الضرورية فقط عبر اتصالات
                HTTPS/TLS مشفرة إلى المزودين الموثوقين التاليين:
              </p>
              <ul class="policy-list">
                <li>
                  <strong>MongoDB Atlas و Vercel:</strong> استضافة قاعدة البيانات
                  وواجهات البرمجة الخلفية (API) لحفظ بيانات الحساب والخطط وسجلات
                  الطعام والخطوات والمياه وبيانات التقدم.
                </li>
                <li>
                  <strong>Cloudinary:</strong> تخزين سحابي خاص
                  (<code dir="ltr">authenticated</code>) لصور تطور الجسم
                  الاختيارية التي ترفعها، مع عرضها عبر روابط موقّعة مؤقتة فقط.
                </li>
                <li>
                  <strong>Google Gemini API و Groq و OpenRouter:</strong> معالجة
                  أهدافك الرياضية ووصف الوجبات وصور الأكل الاختيارية بالذكاء
                  الاصطناعي لتوليد الخطط المخصصة وتقدير السعرات والماكروز.
                </li>
                <li>
                  <strong>Open Food Facts:</strong> البحث العام بباركود المنتجات
                  الغذائية المعلّبة لاسترجاع القيم الغذائية للمنتجات الممسوحة.
                </li>
                <li>
                  <strong>بوابة الدفع Kashier:</strong> معالجة مدفوعات باقات
                  Silver و Gold مسبقة الدفع بالجنيه المصري (EGP). تُعالج بيانات
                  البطاقات مباشرة لدى Kashier ولا تُحفظ أبداً على خوادم Get Fit.
                </li>
                <li>
                  <strong>PostHog Analytics:</strong> تحليلات المنتج (معرّف
                  المستخدم، الشاشات، وأحداث الاستخدام غير الحساسة) لتحسين تجربة
                  الاستخدام.
                </li>
                <li>
                  <strong>تسجيل الدخول عبر Google (و Facebook اختيارياً):</strong>
                  للمصادقة الاختيارية على الحساب. تم تعطيل التتبع التلقائي لأحداث
                  تطبيق Facebook وجمع معرّف الإعلانات (Advertising ID).
                </li>
              </ul>
              <p class="mt-note">
                نحن <strong>لا نبيع</strong> بياناتك الشخصية أو الصحية لأي طرف
                ثالث، ولا نعرض إعلانات استهداف سلوكي من أطراف خارجية.
              </p>
            </section>

            <!-- 5. صور التقدم قبل وبعد – الاستخدام التسويقي -->
            <section class="policy-section">
              <h2>
                <i class="fa-solid fa-images text-mint"></i>
                5. صور التقدم قبل وبعد – الاستخدام التسويقي
              </h2>
              <p>
                صور تطور الجسم وصور التقدم (قبل وبعد) الخاصة بالمستخدمين خاصة
                تماماً بشكل افتراضي ولا تُستخدم أبداً في التسويق إلا إذا قدّم
                المستخدم موافقة كتابية صريحة ومنفصلة بشكل مسبق.
              </p>

              <h3>الأهلية التسويقية والخصوصية</h3>
              <ul class="policy-list">
                <li>
                  لا يمكن استخدام صور (قبل وبعد) الخاصة بالمستخدمين الذكور في
                  التسويق أو الحملات الترويجية أو وسائل التواصل الاجتماعي
                  الخاصة بـ Get Fit إلا في حال تقديم المستخدم موافقة كتابية
                  صريحة ومنفصلة مسبقاً.
                </li>
                <li>
                  لن يتم استخدام صور (قبل وبعد) الخاصة بالمستخدمات الإناث أبداً
                  لأغراض التسويق أو الإعلان أو الترويج تحت أي ظرف.
                </li>
                <li>
                  صور التقدم الخاصة بالمستخدمين خاصة (غير مرئية للآخرين) بشكل
                  افتراضي.
                </li>
                <li>
                  رفع صور التقدم إلى التطبيق لا يمنح Get Fit تلقائياً إذناً
                  باستخدامها في التسويق.
                </li>
                <li>
                  يجب الحصول على أي موافقة تسويقية بشكل كتابي منفصل وصريح مع
                  توضيح كيفية استخدام الصور قبل تقديم الموافقة.
                </li>
                <li>يمكن للمستخدمين سحب موافقتهم التسويقية في أي وقت.</li>
                <li>
                  سحب الموافقة لن يؤثر على قدرتهم على استخدام ميزات تتبع اللياقة
                  البدنية في التطبيق.
                </li>
              </ul>
            </section>

            <!-- 6. أمان البيانات والاحتفاظ وحذف الحساب -->
            <section class="policy-section">
              <h2>
                <i class="fa-solid fa-lock text-mint"></i>
                6. أمان البيانات والاحتفاظ وحذف الحساب
              </h2>
              <ul class="policy-list">
                <li>
                  <strong>التشفير والأمان:</strong> جميع الاتصالات مشفرة عبر
                  HTTPS/TLS، وتُحفظ كلمات المرور بتشفير bcrypt، وتُخزّن رموز
                  الجلسة على الهاتف باستخدام تشفير Android Keystore.
                </li>
                <li>
                  <strong>الاحتفاظ بالبيانات:</strong> نحتفظ ببيانات حسابك
                  وسجلاتك الرياضية وصورك المرفوعة فقط طوال فترة بقاء حسابك نشطاً.
                </li>
                <li>
                  <strong>الحذف الفوري من داخل التطبيق:</strong> يمكنك حذف حسابك
                  وجميع بياناتك المرتبطة به نهائياً وفوراً (بما في ذلك سجلات
                  MongoDB وسجل المدفوعات وأكوادك الشخصية وصور التقدم على
                  Cloudinary) من داخل التطبيق عبر:
                  <em>الملف الشخصي &larr; الخصوصية والحساب &larr; حذف الحساب نهائياً</em>.
                </li>
                <li>
                  <strong>الحذف عبر الويب أو البريد الإلكتروني:</strong> يمكنك
                  أيضاً زيارة
                  <a routerLink="/delete-account" class="inline-link"
                    >صفحة حذف الحساب والبيانات</a
                  >
                  أو مراسلة
                  <a class="inline-link" href="mailto:getfit0026&#64;gmail.com"
                    >getfit0026&#64;gmail.com</a
                  >
                  (يُنفَّذ الحذف خلال 7 أيام عمل بعد التحقق من ملكية الحساب).
                </li>
              </ul>
            </section>

            <!-- 7. تواصل معنا -->
            <section class="policy-section">
              <h2>
                <i class="fa-solid fa-envelope text-mint"></i>
                7. تواصل معنا
              </h2>
              <p>
                إذا كانت لديك أي أسئلة حول سياسة الخصوصية أو أذونات Health
                Connect أو حقوقك المتعلقة ببياناتك، تواصل معنا عبر البريد
                الإلكتروني
                <a class="inline-link" href="mailto:getfit0026&#64;gmail.com"
                  >getfit0026&#64;gmail.com</a
                >.
              </p>
            </section>

            <div class="policy-note">
              <i class="fa-solid fa-lock text-mint"></i>
              <p>
                يلتزم Get Fit بحماية خصوصية المستخدمين وضمان التعامل مع البيانات
                الصحية وصور التقدم الرياضي الشخصية بمسؤولية تامة.
              </p>
            </div>

            <div class="policy-action-row">
              <div>
                <strong>هل تريد حذف حسابك وبياناتك؟</strong>
                <p>
                  اطّلع على دليلنا الواضح لحذف حساب Get Fit AI وجميع البيانات
                  الشخصية المرتبطة به نهائياً.
                </p>
              </div>
              <a routerLink="/delete-account" class="delete-link-btn">
                <i class="fa-solid fa-user-xmark"></i>
                حذف الحساب والبيانات
              </a>
            </div>
          </article>
        </div>
      </main>

      <app-footer></app-footer>
    </div>
  `,
  styles: [
    `
      .privacy-page {
        min-height: 100vh;
        display: flex;
        flex-direction: column;
        background: #070a0f;
        color: var(--text-primary, #f8fafc);
      }

      .privacy-header {
        position: sticky;
        top: 0;
        z-index: 100;
        background: rgba(7, 10, 15, 0.85);
        backdrop-filter: blur(14px);
        border-bottom: 1px solid rgba(255, 255, 255, 0.08);
        padding: 1rem 0;
      }

      .header-inner {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 1rem;
        flex-wrap: wrap;
      }

      .logo {
        display: flex;
        align-items: center;
        gap: 0.6rem;
        font-family: var(--font-heading);
        font-weight: 900;
        font-size: 1.4rem;
        color: #ffffff;
        text-decoration: none;
      }

      .logo-icon {
        width: 36px;
        height: 36px;
        background: linear-gradient(135deg, var(--accent-red) 0%, #0d9488 100%);
        border-radius: 10px;
        display: flex;
        align-items: center;
        justify-content: center;
        overflow: hidden;
      }

      .logo-text .highlight {
        color: var(--accent-red);
      }

      .header-actions {
        display: flex;
        align-items: center;
        gap: 0.75rem;
      }

      .lang-switch-btn,
      .back-btn {
        display: inline-flex;
        align-items: center;
        gap: 0.5rem;
        padding: 0.55rem 1rem;
        border-radius: 10px;
        font-size: 0.88rem;
        font-weight: 600;
        cursor: pointer;
        text-decoration: none;
        transition: all 0.2s ease;
      }

      .lang-switch-btn {
        background: rgba(255, 255, 255, 0.06);
        border: 1px solid rgba(255, 255, 255, 0.12);
        color: #ffffff;
      }

      .lang-switch-btn:hover {
        background: rgba(255, 255, 255, 0.12);
      }

      .back-btn {
        background: rgba(212, 168, 67, 0.14);
        border: 1px solid rgba(212, 168, 67, 0.35);
        color: #ffffff;
      }

      .back-btn:hover {
        background: rgba(212, 168, 67, 0.24);
      }

      .privacy-main {
        flex: 1;
        padding: 4.5rem 0 5rem;
      }

      .page-hero {
        max-width: 820px;
        margin: 0 auto 2.5rem;
        text-align: center;
      }

      .badge {
        display: inline-flex;
        align-items: center;
        gap: 0.5rem;
        padding: 0.4rem 1rem;
        border-radius: 999px;
        background: rgba(20, 184, 166, 0.12);
        border: 1px solid rgba(20, 184, 166, 0.3);
        color: #2dd4bf;
        font-size: 0.85rem;
        font-weight: 600;
        margin-bottom: 1.25rem;
      }

      .page-hero h1 {
        font-size: clamp(2rem, 4vw, 3rem);
        font-weight: 800;
        color: #ffffff;
        margin-bottom: 0.9rem;
      }

      .subtitle {
        font-size: 1.05rem;
        color: var(--text-secondary, #94a3b8);
        line-height: 1.7;
      }

      .policy-card {
        max-width: 820px;
        margin: 0 auto;
        background: #0f131b;
        border: 1px solid rgba(255, 255, 255, 0.1);
        border-radius: 24px;
        padding: 2.5rem;
        box-shadow: 0 25px 60px rgba(0, 0, 0, 0.45);
        display: flex;
        flex-direction: column;
        gap: 2rem;
      }

      .policy-section h2 {
        display: flex;
        align-items: center;
        gap: 0.75rem;
        font-size: 1.3rem;
        font-weight: 700;
        color: #ffffff;
        margin-bottom: 0.85rem;
        line-height: 1.4;
      }

      .policy-section h3 {
        font-size: 1.05rem;
        font-weight: 700;
        color: #ffffff;
        margin: 1rem 0 0.75rem;
      }

      .policy-section p {
        font-size: 0.96rem;
        color: var(--text-secondary, #cbd5e1);
        line-height: 1.8;
        margin: 0 0 0.65rem;
      }

      .policy-section code {
        background: rgba(255, 255, 255, 0.08);
        padding: 0.12rem 0.4rem;
        border-radius: 6px;
        font-size: 0.86rem;
        color: #5eead4;
      }

      .mt-note {
        margin-top: 0.85rem !important;
        font-size: 0.92rem !important;
        color: #94a3b8 !important;
      }

      .policy-list {
        margin: 0;
        padding-inline-start: 1.5rem;
        display: flex;
        flex-direction: column;
        gap: 0.75rem;
        color: var(--text-secondary, #cbd5e1);
        font-size: 0.95rem;
        line-height: 1.75;
      }

      .policy-highlight {
        display: flex;
        align-items: flex-start;
        gap: 0.85rem;
        padding: 1.1rem 1.25rem;
        border-radius: 14px;
        background: rgba(20, 184, 166, 0.09);
        border: 1px solid rgba(20, 184, 166, 0.28);
        margin-top: 0.75rem;
      }

      .policy-highlight i {
        margin-top: 0.2rem;
        font-size: 1rem;
      }

      .policy-highlight p {
        margin: 0;
        color: #e2e8f0;
        font-size: 0.93rem;
      }

      .inline-link {
        color: #2dd4bf;
        text-decoration: underline;
        font-weight: 600;
      }

      .inline-link:hover {
        color: #5eead4;
      }

      .policy-note {
        display: flex;
        align-items: flex-start;
        gap: 0.85rem;
        padding: 1.25rem 1.4rem;
        border-radius: 14px;
        background: rgba(20, 184, 166, 0.08);
        border: 1px solid rgba(20, 184, 166, 0.25);
      }

      .policy-note i {
        margin-top: 0.2rem;
        font-size: 1.05rem;
      }

      .policy-note p {
        margin: 0;
        font-size: 0.93rem;
        color: #e2e8f0;
        line-height: 1.7;
      }

      .policy-action-row {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 1.25rem;
        flex-wrap: wrap;
        padding: 1.25rem 1.4rem;
        border-radius: 14px;
        background: rgba(239, 68, 68, 0.08);
        border: 1px solid rgba(239, 68, 68, 0.28);
      }

      .policy-action-row strong {
        display: block;
        color: #ffffff;
        font-size: 0.98rem;
        margin-bottom: 0.25rem;
      }

      .policy-action-row p {
        margin: 0;
        font-size: 0.88rem;
        color: var(--text-secondary, #cbd5e1);
        line-height: 1.55;
      }

      .delete-link-btn {
        display: inline-flex;
        align-items: center;
        gap: 0.5rem;
        padding: 0.65rem 1.2rem;
        border-radius: 10px;
        background: rgba(239, 68, 68, 0.16);
        border: 1px solid rgba(239, 68, 68, 0.4);
        color: #fecaca;
        font-size: 0.88rem;
        font-weight: 700;
        text-decoration: none;
        white-space: nowrap;
        transition: all 0.2s ease;
      }

      .delete-link-btn:hover {
        background: #ef4444;
        color: #ffffff;
      }

      @media (max-width: 640px) {
        .privacy-main {
          padding: 3rem 0 3.5rem;
        }

        .policy-card {
          padding: 1.5rem;
          border-radius: 18px;
        }

        .policy-section h2 {
          font-size: 1.15rem;
        }
      }
    `,
  ],
})
export class PrivacyPolicyComponent implements OnInit {
  langService = inject(LanguageService);

  ngOnInit(): void {
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }
}
