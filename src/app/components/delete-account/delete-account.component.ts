import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Meta, Title } from '@angular/platform-browser';
import { LanguageService } from '../../services/language.service';
import { FooterComponent } from '../footer/footer.component';

@Component({
  selector: 'app-delete-account',
  standalone: true,
  imports: [CommonModule, RouterLink, FooterComponent],
  template: `
    <div class="delete-page" [attr.dir]="langService.isArabic() ? 'rtl' : 'ltr'">
      <!-- Top Bar -->
      <header class="page-header">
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
              [attr.title]="
                langService.isArabic() ? 'Switch to English' : 'التحويل للعربية'
              "
            >
              <i class="fa-solid fa-globe"></i>
              <span>{{ langService.isArabic() ? 'English' : 'العربية' }}</span>
            </button>

            <a routerLink="/" class="back-btn">
              <i
                class="fa-solid"
                [ngClass]="
                  langService.isArabic() ? 'fa-arrow-right' : 'fa-arrow-left'
                "
              ></i>
              <span>{{
                langService.isArabic() ? 'العودة للرئيسية' : 'Back to Home'
              }}</span>
            </a>
          </div>
        </div>
      </header>

      <!-- Main Content -->
      <main class="delete-main">
        <div class="container">
          <!-- Hero -->
          <div class="page-hero">
            <span class="badge danger-badge">
              <i class="fa-solid fa-user-xmark"></i>
              {{
                langService.isArabic()
                  ? 'حذف الحساب والبيانات'
                  : 'Account & Data Deletion'
              }}
            </span>
            <h1>
              {{
                langService.isArabic()
                  ? 'حذف حسابي وبياناتي نهائياً'
                  : 'Delete My Account & Data Permanently'
              }}
            </h1>
            <p class="subtitle">
              {{
                langService.isArabic()
                  ? 'دليل واضح يشرح كيف تطلب حذف حساب Get Fit AI وبياناتك الشخصية المرتبطة به نهائياً، والفرق بين حذف الحساب وإلغاء تثبيت التطبيق.'
                  : 'A clear guide explaining how to permanently request the deletion of your Get Fit AI account and associated personal data, and how account deletion differs from logging out or uninstalling the app.'
              }}
            </p>
          </div>

          <!-- English Content -->
          <article class="content-card" *ngIf="!langService.isArabic()">
            <!-- Permanent Warning Banner -->
            <div class="warning-banner" role="alert">
              <i class="fa-solid fa-triangle-exclamation"></i>
              <div>
                <strong>Permanent Action — May Not Be Recoverable</strong>
                <p>
                  Deleting your account is permanent. Once your deletion request
                  is processed and completed, your account and permanently
                  removed data may not be recoverable.
                </p>
              </div>
            </div>

            <!-- Section 1: Difference from Logout / Uninstall -->
            <section class="policy-section">
              <h2>
                <i class="fa-solid fa-circle-info text-mint"></i>
                1. Account Deletion vs. Logging Out or Uninstalling
              </h2>
              <div class="comparison-grid">
                <div class="comparison-item">
                  <div class="comp-title">
                    <i class="fa-solid fa-right-from-bracket"></i>
                    Logging Out
                  </div>
                  <p>
                    Only ends your session on your device. Your account and
                    data remain stored on Get Fit servers.
                  </p>
                </div>
                <div class="comparison-item">
                  <div class="comp-title">
                    <i class="fa-solid fa-trash-can-arrow-up"></i>
                    Uninstalling the App
                  </div>
                  <p>
                    Does <strong>not</strong> delete your account or server-side
                    data. If you reinstall and sign in again, your account may
                    still exist.
                  </p>
                </div>
                <div class="comparison-item danger-item">
                  <div class="comp-title">
                    <i class="fa-solid fa-user-slash"></i>
                    Permanent Account Deletion
                  </div>
                  <p>
                    Requests permanent removal or anonymization of your account
                    and associated personal data from our systems, subject to
                    any required legal retention.
                  </p>
                </div>
              </div>
            </section>

            <!-- Section 2: How to Request Deletion -->
            <section class="policy-section">
              <h2>
                <i class="fa-solid fa-list-check text-mint"></i>
                2. How to Delete Your Get Fit AI Account
              </h2>
              <p>
                You can request permanent deletion of your account using either
                of the options below:
              </p>

              <div class="steps-list">
                <div class="step-item">
                  <div class="step-number">1</div>
                  <div class="step-body">
                    <h3>Check Your App Settings (If Available)</h3>
                    <p>
                      Open the Get Fit AI mobile app and check your account
                      settings for an account deletion option, if provided in
                      your installed version.
                    </p>
                  </div>
                </div>

                <div class="step-item">
                  <div class="step-number">2</div>
                  <div class="step-body">
                    <h3>Submit a Request by Official Support Email</h3>
                    <p>
                      If you cannot access your account or do not see an in-app
                      deletion option in your version of the app, email our
                      official support team at
                      <a
                        class="inline-link"
                        href="mailto:support&#64;getfit-app.com?subject=Account%20%26%20Data%20Deletion%20Request"
                        >support&#64;getfit-app.com</a
                      >
                      with the subject line
                      <em>"Account &amp; Data Deletion Request"</em>.
                    </p>
                  </div>
                </div>

                <div class="step-item">
                  <div class="step-number">3</div>
                  <div class="step-body">
                    <h3>Verify Account Ownership</h3>
                    <p>
                      Include the information needed to identify your account
                      and confirm ownership (see Section 5 below). We will
                      review your request and confirm once processing is
                      underway or completed.
                    </p>
                  </div>
                </div>
              </div>

              <div class="cta-row">
                <a
                  class="btn-primary email-cta"
                  href="mailto:support&#64;getfit-app.com?subject=Account%20%26%20Data%20Deletion%20Request"
                >
                  <i class="fa-solid fa-envelope"></i>
                  Request Deletion via Email
                </a>
                <a class="btn-secondary-outline" href="tel:01069873931">
                  <i class="fa-solid fa-phone"></i>
                  Support Phone: 01069873931
                </a>
              </div>
            </section>

            <!-- Section 3: What Data Is Covered -->
            <section class="policy-section">
              <h2>
                <i class="fa-solid fa-database text-mint"></i>
                3. Data Covered by Account Deletion
              </h2>
              <p>
                A permanent account deletion request covers your associated
                personal data where stored by Get Fit AI, including:
              </p>
              <ul class="policy-list">
                <li>Account information and profile details.</li>
                <li>Workout plans and workout history.</li>
                <li>
                  Nutrition plans, meal logs, and calorie tracking history.
                </li>
                <li>Weight, body measurements, and progress history.</li>
                <li>
                  Before &amp; After progress photos and associated uploaded
                  image files.
                </li>
                <li>
                  Water intake, steps, activity, and related tracking history.
                </li>
                <li>User preferences and app-related personal records.</li>
                <li>
                  Other personal information stored on our servers or external
                  storage providers on your behalf.
                </li>
              </ul>

              <div class="info-note">
                <i class="fa-solid fa-shield-halved text-mint"></i>
                <p>
                  <strong>Important note on retention:</strong> Certain limited
                  records (such as payment transactions, invoices, refund
                  records, or security/fraud-prevention logs) may be retained or
                  anonymized only where required to comply with applicable laws,
                  financial obligations, or dispute resolution.
                </p>
              </div>
            </section>

            <!-- Section 4: Deletion Timeline -->
            <section class="policy-section">
              <h2>
                <i class="fa-solid fa-clock text-mint"></i>
                4. Deletion Timeline &amp; Cancellation
              </h2>
              <ul class="policy-list">
                <li>
                  <strong>Submission:</strong> Your request is logged when
                  submitted via our official support email
                  (<strong>support&#64;getfit-app.com</strong>).
                </li>
                <li>
                  <strong>Processing:</strong> Requests are reviewed after we
                  verify account ownership. Exact processing times depend on the
                  type of request and verification steps.
                </li>
                <li>
                  <strong>Cancellation:</strong> If you change your mind before
                  deletion is finalized, reply to your request email thread as
                  soon as possible to ask us to cancel it. Once permanent
                  deletion is completed, it cannot be undone.
                </li>
                <li>
                  <strong>Retained records:</strong> Where any record must be
                  kept for legal, security, fraud-prevention, or financial
                  purposes, it is restricted to those purposes only and not used
                  for marketing or general product tracking.
                </li>
              </ul>
            </section>

            <!-- Section 5: Alternative Request & Ownership Verification -->
            <section class="policy-section">
              <h2>
                <i class="fa-solid fa-id-card text-mint"></i>
                5. What to Include for Ownership Verification
              </h2>
              <p>
                When emailing
                <a
                  class="inline-link"
                  href="mailto:support&#64;getfit-app.com?subject=Account%20%26%20Data%20Deletion%20Request"
                  >support&#64;getfit-app.com</a
                >
                to delete your account, please include:
              </p>
              <ul class="policy-list">
                <li>The email address registered with your Get Fit AI account.</li>
                <li>Your account display name (if applicable).</li>
                <li>
                  An optional phone number or subscription/transaction reference
                  ID to help locate your record if needed.
                </li>
                <li>
                  A clear statement confirming that you want your account and
                  associated personal data permanently deleted.
                </li>
              </ul>

              <div class="security-note">
                <i class="fa-solid fa-lock"></i>
                <p>
                  <strong>Security Reminder:</strong> Never send your password,
                  OTP verification codes, or any sensitive authentication
                  credentials by email. Get Fit AI support will never ask you
                  for your password.
                </p>
              </div>
            </section>

            <!-- Footer Link back to Privacy Policy -->
            <div class="policy-footer-note">
              <p>
                For details about how we handle your data and progress photos
                (including our policy on Before &amp; After photos), please read
                our
                <a routerLink="/privacy-policy" class="inline-link"
                  >Privacy Policy</a
                >.
              </p>
            </div>
          </article>

          <!-- Arabic Content -->
          <article class="content-card" *ngIf="langService.isArabic()">
            <!-- Permanent Warning Banner -->
            <div class="warning-banner" role="alert">
              <i class="fa-solid fa-triangle-exclamation"></i>
              <div>
                <strong>إجراء نهائي — قد لا يمكن استعادة البيانات</strong>
                <p>
                  حذف حسابك هو إجراء نهائي. بمجرد معالجة طلب الحذف وإتمامه، قد
                  لا يكون من الممكن استعادة حسابك أو البيانات التي تم حذفها
                  نهائياً.
                </p>
              </div>
            </div>

            <!-- Section 1: Difference from Logout / Uninstall -->
            <section class="policy-section">
              <h2>
                <i class="fa-solid fa-circle-info text-mint"></i>
                1. الفرق بين حذف الحساب وتسجيل الخروج أو إلغاء تثبيت التطبيق
              </h2>
              <div class="comparison-grid">
                <div class="comparison-item">
                  <div class="comp-title">
                    <i class="fa-solid fa-right-from-bracket"></i>
                    تسجيل الخروج
                  </div>
                  <p>
                    ينهي جلستك على جهازك فقط. يظل حسابك وبياناتك محفوظة على
                    خوادم Get Fit.
                  </p>
                </div>
                <div class="comparison-item">
                  <div class="comp-title">
                    <i class="fa-solid fa-trash-can-arrow-up"></i>
                    إلغاء تثبيت التطبيق
                  </div>
                  <p>
                    <strong>لا</strong> يحذف حسابك أو بياناتك المحفوظة على
                    الخادم. إذا أعدت تثبيت التطبيق وسجلت الدخول، فقد يظل حسابك
                    موجوداً.
                  </p>
                </div>
                <div class="comparison-item danger-item">
                  <div class="comp-title">
                    <i class="fa-solid fa-user-slash"></i>
                    حذف الحساب نهائياً
                  </div>
                  <p>
                    يطلب إزالة حسابك وبياناتك الشخصية المرتبطة به أو إخفاء هويتها
                    نهائياً من أنظمتنا، باستثناء أي سجلات يجب الاحتفاظ بها
                    قانونياً.
                  </p>
                </div>
              </div>
            </section>

            <!-- Section 2: How to Request Deletion -->
            <section class="policy-section">
              <h2>
                <i class="fa-solid fa-list-check text-mint"></i>
                2. كيفية طلب حذف حساب Get Fit AI
              </h2>
              <p>يمكنك طلب حذف حسابك نهائياً من خلال إحدى الطرق التالية:</p>

              <div class="steps-list">
                <div class="step-item">
                  <div class="step-number">1</div>
                  <div class="step-body">
                    <h3>التحقق من إعدادات التطبيق (إن وجدت)</h3>
                    <p>
                      افتح تطبيق Get Fit AI وراجع إعدادات الحساب للتحقق من وجود
                      خيار حذف الحساب داخل الإصدار المثبّت لديك.
                    </p>
                  </div>
                </div>

                <div class="step-item">
                  <div class="step-number">2</div>
                  <div class="step-body">
                    <h3>إرسال طلب عبر البريد الإلكتروني الرسمي للدعم</h3>
                    <p>
                      إذا لم تتمكن من الوصول إلى حسابك أو لم تجد خيار الحذف داخل
                      إصدار التطبيق لديك، أرسل رسالة إلى فريق الدعم الرسمي على
                      <a
                        class="inline-link"
                        href="mailto:support&#64;getfit-app.com?subject=Account%20%26%20Data%20Deletion%20Request"
                        >support&#64;getfit-app.com</a
                      >
                      بعنوان <em>"طلب حذف الحساب والبيانات"</em>.
                    </p>
                  </div>
                </div>

                <div class="step-item">
                  <div class="step-number">3</div>
                  <div class="step-body">
                    <h3>التحقق من ملكية الحساب</h3>
                    <p>
                      أرفق المعلومات اللازمة لتحديد حسابك وتأكيد ملكيته (انظر
                      القسم 5 بالأسفل). سنراجع طلبك ونبلغك عند بدء المعالجة أو
                      إتمامها.
                    </p>
                  </div>
                </div>
              </div>

              <div class="cta-row">
                <a
                  class="btn-primary email-cta"
                  href="mailto:support&#64;getfit-app.com?subject=Account%20%26%20Data%20Deletion%20Request"
                >
                  <i class="fa-solid fa-envelope"></i>
                  طلب الحذف عبر البريد الإلكتروني
                </a>
                <a class="btn-secondary-outline" href="tel:01069873931">
                  <i class="fa-solid fa-phone"></i>
                  هاتف الدعم: <span dir="ltr">01069873931</span>
                </a>
              </div>
            </section>

            <!-- Section 3: What Data Is Covered -->
            <section class="policy-section">
              <h2>
                <i class="fa-solid fa-database text-mint"></i>
                3. البيانات التي يشملها حذف الحساب
              </h2>
              <p>
                يشمل طلب الحذف النهائي بياناتك الشخصية المرتبطة بحسابك أينما كانت
                مخزّنة لدى Get Fit AI، بما في ذلك:
              </p>
              <ul class="policy-list">
                <li>معلومات الحساب وتفاصيل الملف الشخصي.</li>
                <li>خطط التمرين وسجل التمارين.</li>
                <li>خطط التغذية وسجلات الوجبات وتاريخ تتبع السعرات الحرارية.</li>
                <li>الوزن وقياسات الجسم وسجل التقدم.</li>
                <li>صور التقدم (قبل وبعد) وملفات الصور المرفوعة المرتبطة بها.</li>
                <li>سجلات شرب المياه والخطوات والنشاط والتتبع المرتبط بها.</li>
                <li>تفضيلات المستخدم والسجلات الشخصية المرتبطة بالتطبيق.</li>
                <li>
                  أي معلومات شخصية أخرى مخزّنة على خوادمنا أو لدى مزودي التخزين
                  الخارجيين نيابةً عنك.
                </li>
              </ul>

              <div class="info-note">
                <i class="fa-solid fa-shield-halved text-mint"></i>
                <p>
                  <strong>ملاحظة مهمة حول الاحتفاظ بالبيانات:</strong> قد يتم
                  الاحتفاظ ببعض السجلات المحدودة (مثل معاملات الدفع أو الفواتير
                  أو سجلات الاسترجاع أو سجلات الأمان ومنع الاحتيال) أو إخفاء
                  هويتها فقط عندما يتطلب القانون ذلك أو للالتزامات المالية أو فض
                  النزاعات.
                </p>
              </div>
            </section>

            <!-- Section 4: Deletion Timeline -->
            <section class="policy-section">
              <h2>
                <i class="fa-solid fa-clock text-mint"></i>
                4. الجدول الزمني للحذف وإمكانية الإلغاء
              </h2>
              <ul class="policy-list">
                <li>
                  <strong>تقديم الطلب:</strong> يُسجّل طلبك بمجرد إرساله إلى
                  البريد الرسمي للدعم
                  (<strong>support&#64;getfit-app.com</strong>).
                </li>
                <li>
                  <strong>المعالجة:</strong> تتم مراجعة الطلبات بعد التحقق من
                  ملكية الحساب. تعتمد المدة الفعلية على نوع الطلب وخطوات التحقق.
                </li>
                <li>
                  <strong>الإلغاء:</strong> إذا غيّرت رأيك قبل إتمام الحذف
                  نهائياً، يرجى الرد على رسالة الطلب في أقرب وقت لطلب الإلغاء.
                  بمجرد إتمام الحذف النهائي لا يمكن التراجع عنه.
                </li>
                <li>
                  <strong>السجلات المحتفظ بها:</strong> عند الحاجة للاحتفاظ بأي
                  سجل لأغراض قانونية أو أمنية أو مالية أو لمنع الاحتيال، يقتصر
                  استخدامه على تلك الأغراض فقط ولا يُستخدم للتسويق أو التتبع.
                </li>
              </ul>
            </section>

            <!-- Section 5: Ownership Verification -->
            <section class="policy-section">
              <h2>
                <i class="fa-solid fa-id-card text-mint"></i>
                5. البيانات المطلوبة للتحقق من ملكية الحساب
              </h2>
              <p>
                عند مراسلة
                <a
                  class="inline-link"
                  href="mailto:support&#64;getfit-app.com?subject=Account%20%26%20Data%20Deletion%20Request"
                  >support&#64;getfit-app.com</a
                >
                لطلب حذف حسابك، يرجى تضمين:
              </p>
              <ul class="policy-list">
                <li>البريد الإلكتروني المسجّل به حسابك في Get Fit AI.</li>
                <li>اسم العرض الخاص بحسابك (إن وجد).</li>
                <li>
                  رقم هاتف أو الرقم المرجعي للاشتراك/المعاملة (اختياري) للمساعدة
                  في الوصول إلى حسابك عند الحاجة.
                </li>
                <li>
                  عبارة واضحة تؤكد رغبتك في حذف حسابك والبيانات الشخصية المرتبطة
                  به نهائياً.
                </li>
              </ul>

              <div class="security-note">
                <i class="fa-solid fa-lock"></i>
                <p>
                  <strong>تنبيه أمني:</strong> لا ترسل أبداً كلمة المرور الخاصة بك
                  أو رموز التحقق (OTP) أو أي بيانات دخول حساسة عبر البريد
                  الإلكتروني. لن يطلب فريق دعم Get Fit AI كلمة المرور الخاصة بك
                  أبداً.
                </p>
              </div>
            </section>

            <!-- Footer Link back to Privacy Policy -->
            <div class="policy-footer-note">
              <p>
                لمعرفة تفاصيل كيفية تعاملنا مع بياناتك وصور التقدم (بما في ذلك
                سياسة صور قبل وبعد)، يرجى قراءة
                <a routerLink="/privacy-policy" class="inline-link"
                  >سياسة الخصوصية</a
                >.
              </p>
            </div>
          </article>
        </div>
      </main>

      <app-footer></app-footer>
    </div>
  `,
  styles: [
    `
      .delete-page {
        min-height: 100vh;
        display: flex;
        flex-direction: column;
        background: #070a0f;
        color: var(--text-primary, #f8fafc);
      }

      .page-header {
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

      .delete-main {
        flex: 1;
        padding: 4.5rem 0 5rem;
      }

      .page-hero {
        max-width: 860px;
        margin: 0 auto 2.5rem;
        text-align: center;
      }

      .badge {
        display: inline-flex;
        align-items: center;
        gap: 0.5rem;
        padding: 0.4rem 1rem;
        border-radius: 999px;
        font-size: 0.85rem;
        font-weight: 600;
        margin-bottom: 1.25rem;
      }

      .danger-badge {
        background: rgba(239, 68, 68, 0.12);
        border: 1px solid rgba(239, 68, 68, 0.35);
        color: #f87171;
      }

      .page-hero h1 {
        font-size: clamp(2rem, 4vw, 2.9rem);
        font-weight: 800;
        color: #ffffff;
        margin-bottom: 0.9rem;
        line-height: 1.25;
      }

      .subtitle {
        font-size: 1.03rem;
        color: var(--text-secondary, #94a3b8);
        line-height: 1.75;
      }

      .content-card {
        max-width: 860px;
        margin: 0 auto;
        background: #0f131b;
        border: 1px solid rgba(255, 255, 255, 0.1);
        border-radius: 24px;
        padding: 2.5rem;
        box-shadow: 0 25px 60px rgba(0, 0, 0, 0.45);
        display: flex;
        flex-direction: column;
        gap: 2.25rem;
      }

      .warning-banner {
        display: flex;
        align-items: flex-start;
        gap: 1rem;
        padding: 1.25rem 1.4rem;
        border-radius: 16px;
        background: rgba(239, 68, 68, 0.1);
        border: 1px solid rgba(239, 68, 68, 0.35);
        color: #fecaca;
      }

      .warning-banner i {
        font-size: 1.25rem;
        color: #f87171;
        margin-top: 0.15rem;
      }

      .warning-banner strong {
        display: block;
        font-size: 1rem;
        color: #ffffff;
        margin-bottom: 0.35rem;
      }

      .warning-banner p {
        margin: 0;
        font-size: 0.93rem;
        line-height: 1.65;
      }

      .policy-section h2 {
        display: flex;
        align-items: center;
        gap: 0.7rem;
        font-size: 1.25rem;
        font-weight: 700;
        color: #ffffff;
        margin-bottom: 0.9rem;
        line-height: 1.4;
      }

      .policy-section > p {
        font-size: 0.96rem;
        color: var(--text-secondary, #cbd5e1);
        line-height: 1.75;
        margin: 0 0 1rem;
      }

      .comparison-grid {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: 1rem;
      }

      .comparison-item {
        background: rgba(255, 255, 255, 0.03);
        border: 1px solid rgba(255, 255, 255, 0.08);
        border-radius: 14px;
        padding: 1.2rem;
      }

      .comparison-item.danger-item {
        background: rgba(239, 68, 68, 0.07);
        border-color: rgba(239, 68, 68, 0.28);
      }

      .comp-title {
        display: flex;
        align-items: center;
        gap: 0.55rem;
        font-weight: 700;
        font-size: 0.96rem;
        color: #ffffff;
        margin-bottom: 0.55rem;
      }

      .comparison-item p {
        margin: 0;
        font-size: 0.88rem;
        line-height: 1.65;
        color: var(--text-secondary, #cbd5e1);
      }

      .steps-list {
        display: flex;
        flex-direction: column;
        gap: 1rem;
        margin: 1rem 0 1.4rem;
      }

      .step-item {
        display: flex;
        gap: 1rem;
        align-items: flex-start;
        background: rgba(255, 255, 255, 0.03);
        border: 1px solid rgba(255, 255, 255, 0.08);
        border-radius: 14px;
        padding: 1.15rem 1.25rem;
      }

      .step-number {
        flex-shrink: 0;
        width: 34px;
        height: 34px;
        border-radius: 50%;
        background: linear-gradient(135deg, var(--accent-red) 0%, #0d9488 100%);
        color: #ffffff;
        font-weight: 800;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 0.95rem;
      }

      .step-body h3 {
        font-size: 1rem;
        font-weight: 700;
        color: #ffffff;
        margin: 0 0 0.35rem;
      }

      .step-body p {
        margin: 0;
        font-size: 0.92rem;
        line-height: 1.7;
        color: var(--text-secondary, #cbd5e1);
      }

      .cta-row {
        display: flex;
        flex-wrap: wrap;
        gap: 0.85rem;
        margin-top: 0.5rem;
      }

      .email-cta,
      .btn-secondary-outline {
        display: inline-flex;
        align-items: center;
        gap: 0.55rem;
        padding: 0.75rem 1.35rem;
        border-radius: 12px;
        font-size: 0.92rem;
        font-weight: 700;
        text-decoration: none;
        transition: all 0.2s ease;
      }

      .btn-secondary-outline {
        background: rgba(255, 255, 255, 0.05);
        border: 1px solid rgba(255, 255, 255, 0.16);
        color: #ffffff;
      }

      .btn-secondary-outline:hover {
        background: rgba(255, 255, 255, 0.12);
      }

      .policy-list {
        margin: 0;
        padding-inline-start: 1.5rem;
        display: flex;
        flex-direction: column;
        gap: 0.65rem;
        color: var(--text-secondary, #cbd5e1);
        font-size: 0.95rem;
        line-height: 1.7;
      }

      .inline-link {
        color: #2dd4bf;
        text-decoration: underline;
        font-weight: 600;
      }

      .inline-link:hover {
        color: #5eead4;
      }

      .info-note,
      .security-note {
        display: flex;
        align-items: flex-start;
        gap: 0.85rem;
        padding: 1.15rem 1.3rem;
        border-radius: 14px;
        margin-top: 1.2rem;
      }

      .info-note {
        background: rgba(20, 184, 166, 0.08);
        border: 1px solid rgba(20, 184, 166, 0.25);
      }

      .security-note {
        background: rgba(212, 168, 67, 0.1);
        border: 1px solid rgba(212, 168, 67, 0.3);
      }

      .security-note i {
        color: #facc15;
        margin-top: 0.2rem;
        font-size: 1rem;
      }

      .info-note i {
        margin-top: 0.2rem;
        font-size: 1rem;
      }

      .info-note p,
      .security-note p {
        margin: 0;
        font-size: 0.91rem;
        color: #e2e8f0;
        line-height: 1.65;
      }

      .policy-footer-note {
        background: rgba(255, 255, 255, 0.03);
        border-top: 1px solid rgba(255, 255, 255, 0.08);
        padding: 1.15rem 1.3rem;
        border-radius: 12px;
      }

      .policy-footer-note p {
        margin: 0;
        font-size: 0.92rem;
        color: var(--text-muted, #94a3b8);
        line-height: 1.65;
      }

      @media (max-width: 768px) {
        .comparison-grid {
          grid-template-columns: 1fr;
        }
      }

      @media (max-width: 640px) {
        .delete-main {
          padding: 3rem 0 3.5rem;
        }

        .content-card {
          padding: 1.45rem;
          border-radius: 18px;
          gap: 1.75rem;
        }

        .policy-section h2 {
          font-size: 1.1rem;
        }

        .cta-row {
          flex-direction: column;
        }

        .email-cta,
        .btn-secondary-outline {
          justify-content: center;
          width: 100%;
        }
      }
    `,
  ],
})
export class DeleteAccountComponent implements OnInit {
  langService = inject(LanguageService);
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);

  ngOnInit(): void {
    this.title.setTitle('Delete My Account & Data Permanently | GetFit AI');
    this.meta.updateTag({
      name: 'description',
      content:
        'Learn how to permanently delete your GetFit AI account and associated personal data, what data is covered, how to verify ownership, and how deletion differs from uninstalling the app.',
    });

    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }
}
