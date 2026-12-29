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
                  ? 'دليل واضح يشرح كيف تحذف حساب Get Fit AI وجميع بياناتك الشخصية المرتبطة به نهائياً من داخل التطبيق فوراً أو عبر البريد الإلكتروني الرسمي، والفرق بين حذف الحساب وإلغاء تثبيت التطبيق.'
                  : 'A clear guide explaining how to permanently delete your Get Fit AI account and all associated personal data immediately in-app or via official support email, and how account deletion differs from logging out or uninstalling.'
              }}
            </p>
          </div>

          <!-- English Content -->
          <article class="content-card" *ngIf="!langService.isArabic()">
            <!-- Permanent Warning Banner -->
            <div class="warning-banner" role="alert">
              <i class="fa-solid fa-triangle-exclamation"></i>
              <div>
                <strong>Permanent Action — Cannot Be Undone</strong>
                <p>
                  Deleting your account is permanent and irreversible. Once
                  completed, your account and all associated data cannot be
                  recovered.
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
                    data. If you reinstall and sign in again, your account will
                    still exist.
                  </p>
                </div>
                <div class="comparison-item danger-item">
                  <div class="comp-title">
                    <i class="fa-solid fa-user-slash"></i>
                    Permanent Account Deletion
                  </div>
                  <p>
                    Permanently deletes your account, fitness logs, payment
                    history, personal promo codes, and uploaded Cloudinary
                    photos from our systems.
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
                You can permanently delete your account using either of the two
                official methods below:
              </p>

              <div class="steps-list">
                <div class="step-item">
                  <div class="step-number">1</div>
                  <div class="step-body">
                    <h3>Option 1: Delete Immediately Inside the App (Recommended)</h3>
                    <p>
                      Open the <strong>Get Fit AI</strong> mobile app, sign in,
                      and go to
                      <strong>Profile &rarr; Privacy &amp; Account &rarr; Delete Account Permanently</strong>.
                      Confirm deletion to permanently remove your account and
                      all associated data immediately and sign out your session.
                    </p>
                  </div>
                </div>

                <div class="step-item">
                  <div class="step-number">2</div>
                  <div class="step-body">
                    <h3>Option 2: Request Deletion by Official Support Email</h3>
                    <p>
                      If you no longer have access to the app, send an email
                      from your registered account email address to
                      <a
                        class="inline-link"
                        href="mailto:getfit0026&#64;gmail.com?subject=Delete%20My%20Get%20Fit%20AI%20Account"
                        >getfit0026&#64;gmail.com</a
                      >
                      with the subject line
                      <em>"Delete My Get Fit AI Account"</em>.
                    </p>
                  </div>
                </div>

                <div class="step-item">
                  <div class="step-number">3</div>
                  <div class="step-body">
                    <h3>Optional: Remove Connected Social Login</h3>
                    <p>
                      If you connected Facebook Login, you can also revoke app
                      access at any time via
                      <strong>Facebook Settings &rarr; Apps and Websites &rarr; Get Fit &rarr; Remove</strong>.
                    </p>
                  </div>
                </div>
              </div>

              <div class="cta-row">
                <a
                  class="btn-primary email-cta"
                  href="mailto:getfit0026&#64;gmail.com?subject=Delete%20My%20Get%20Fit%20AI%20Account"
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

            <!-- Section 3: What Data Is Permanently Deleted -->
            <section class="policy-section">
              <h2>
                <i class="fa-solid fa-database text-mint"></i>
                3. Data Permanently Deleted
              </h2>
              <p>
                Permanent account deletion completely removes all personal data
                associated with your Get Fit AI account, including:
              </p>
              <ul class="policy-list">
                <li>
                  Account profile (name, email, login identifiers, authentication
                  tokens, non-diagnostic health safety screening profile, and
                  pre-registration records).
                </li>
                <li>Saved AI workout plans and workout history.</li>
                <li>
                  AI nutrition plans, daily food logs, barcode scans, and meal
                  analysis history.
                </li>
                <li>
                  Daily step history, water intake logs, weight, body
                  measurements, and body progress entries.
                </li>
                <li>
                  All uploaded Before, Progress, and After transformation photos
                  stored in private Cloudinary storage.
                </li>
                <li>
                  Subscription records, payment history, referral records, and
                  personal promo codes linked to your account.
                </li>
              </ul>

              <div class="info-note">
                <i class="fa-solid fa-shield-halved text-mint"></i>
                <p>
                  <strong>Full Deletion &amp; Promo-Log PII Scrubbing:</strong>
                  Once deleted in-app, your account, database records (including
                  health safety screening profile, pre-registration entries,
                  payment history, personal promo codes, and fitness logs), and
                  all uploaded Cloudinary photos are permanently removed
                  immediately. In shared promo code redemption logs kept for
                  aggregate redemption counts, personal identifiers are
                  immediately scrubbed (<code>userName: "[deleted]"</code> and
                  email/user references cleared). No personal fitness records or
                  photos are retained after deletion.
                </p>
              </div>
            </section>

            <!-- Section 4: Deletion Timeline -->
            <section class="policy-section">
              <h2>
                <i class="fa-solid fa-clock text-mint"></i>
                4. Deletion Timeline (SLA) &amp; Cancellation
              </h2>
              <ul class="policy-list">
                <li>
                  <strong>In-App Deletion (Immediate):</strong> Triggering
                  <em>Profile &rarr; Privacy &amp; Account &rarr; Delete Account Permanently</em>
                  permanently deletes your account and data
                  <strong>immediately</strong> and revokes your session.
                </li>
                <li>
                  <strong>Email Requests (Within 7 Business Days):</strong>
                  Deletion requests sent to
                  <strong>getfit0026&#64;gmail.com</strong> are verified for
                  account ownership and permanently completed
                  <strong>within 7 business days</strong>.
                </li>
                <li>
                  <strong>Cancellation:</strong> Email deletion requests can be
                  cancelled by replying to the same thread before processing
                  completes. Once permanent deletion completes (immediately
                  in-app or after email processing), it cannot be undone.
                </li>
              </ul>
            </section>

            <!-- Section 5: Ownership Verification -->
            <section class="policy-section">
              <h2>
                <i class="fa-solid fa-id-card text-mint"></i>
                5. What to Include for Email Verification
              </h2>
              <p>
                When emailing
                <a
                  class="inline-link"
                  href="mailto:getfit0026&#64;gmail.com?subject=Delete%20My%20Get%20Fit%20AI%20Account"
                  >getfit0026&#64;gmail.com</a
                >
                to delete your account, please include:
              </p>
              <ul class="policy-list">
                <li>The email address registered with your Get Fit AI account.</li>
                <li>Your account display name (if applicable).</li>
                <li>
                  An optional order or transaction reference ID to help locate
                  your account if needed.
                </li>
                <li>
                  A clear statement confirming that you want your account and
                  all associated personal data permanently deleted.
                </li>
              </ul>

              <div class="security-note">
                <i class="fa-solid fa-lock"></i>
                <p>
                  <strong>Security Reminder:</strong> Never send your password,
                  OTP verification codes, or sensitive authentication
                  credentials by email. Get Fit AI support will never ask you
                  for your password.
                </p>
              </div>
            </section>

            <!-- Footer Link back to Privacy Policy -->
            <div class="policy-footer-note">
              <p>
                For full details on how we handle your data, Health Connect
                permissions, and progress photos, please read our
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
                <strong>إجراء نهائي — لا يمكن التراجع عنه</strong>
                <p>
                  حذف حسابك إجراء نهائي لا يمكن عكسه. بمجرد إتمام الحذف لا يمكن
                  استعادة حسابك أو أي من بياناتك المحذوفة.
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
                    الخادم. إذا أعدت تثبيت التطبيق وسجلت الدخول فسيظل حسابك
                    موجوداً.
                  </p>
                </div>
                <div class="comparison-item danger-item">
                  <div class="comp-title">
                    <i class="fa-solid fa-user-slash"></i>
                    حذف الحساب نهائياً
                  </div>
                  <p>
                    يحذف حسابك وسجلاتك الرياضية وسجل المدفوعات وأكواد الخصم
                    الشخصية وصور التقدم على Cloudinary نهائياً من أنظمتنا.
                  </p>
                </div>
              </div>
            </section>

            <!-- Section 2: How to Request Deletion -->
            <section class="policy-section">
              <h2>
                <i class="fa-solid fa-list-check text-mint"></i>
                2. كيفية حذف حساب Get Fit AI
              </h2>
              <p>
                يمكنك حذف حسابك نهائياً من خلال إحدى الطريقتين الرسميتين
                التاليتين:
              </p>

              <div class="steps-list">
                <div class="step-item">
                  <div class="step-number">1</div>
                  <div class="step-body">
                    <h3>الخيار الأول: الحذف الفوري من داخل التطبيق (موصى به)</h3>
                    <p>
                      افتح تطبيق <strong>Get Fit AI</strong> وسجّل الدخول، ثم
                      انتقل إلى
                      <strong>الملف الشخصي &larr; الخصوصية والحساب &larr; حذف الحساب نهائياً</strong>
                      (Profile &rarr; Privacy &amp; Account &rarr; Delete Account Permanently).
                      عند التأكيد يتم حذف حسابك وجميع بياناتك نهائياً وفوراً
                      وتسجيل الخروج من الجلسة.
                    </p>
                  </div>
                </div>

                <div class="step-item">
                  <div class="step-number">2</div>
                  <div class="step-body">
                    <h3>الخيار الثاني: طلب الحذف عبر البريد الإلكتروني الرسمي</h3>
                    <p>
                      إذا لم يعد لديك وصول إلى التطبيق، أرسل رسالة من بريدك
                      الإلكتروني المسجّل بالحساب إلى
                      <a
                        class="inline-link"
                        href="mailto:getfit0026&#64;gmail.com?subject=Delete%20My%20Get%20Fit%20AI%20Account"
                        >getfit0026&#64;gmail.com</a
                      >
                      بعنوان <em>"Delete My Get Fit AI Account"</em> أو
                      <em>"طلب حذف الحساب والبيانات"</em>.
                    </p>
                  </div>
                </div>

                <div class="step-item">
                  <div class="step-number">3</div>
                  <div class="step-body">
                    <h3>اختياري: إزالة ربط تسجيل الدخول الاجتماعي</h3>
                    <p>
                      إذا كنت قد ربطت تسجيل الدخول عبر Facebook، يمكنك أيضاً
                      إزالة التطبيق من خلال
                      <strong>إعدادات Facebook &larr; التطبيقات ومواقع الويب &larr; Get Fit &larr; إزالة</strong>.
                    </p>
                  </div>
                </div>
              </div>

              <div class="cta-row">
                <a
                  class="btn-primary email-cta"
                  href="mailto:getfit0026&#64;gmail.com?subject=Delete%20My%20Get%20Fit%20AI%20Account"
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

            <!-- Section 3: What Data Is Permanently Deleted -->
            <section class="policy-section">
              <h2>
                <i class="fa-solid fa-database text-mint"></i>
                3. البيانات التي يتم حذفها نهائياً
              </h2>
              <p>
                يشمل الحذف النهائي إزالة كافة البيانات الشخصية المرتبطة بحسابك
                في Get Fit AI بشكل كامل، بما في ذلك:
              </p>
              <ul class="policy-list">
                <li>
                  ملف الحساب (الاسم، البريد الإلكتروني، معرّفات تسجيل الدخول،
                  ورموز المصادقة، وملف فحص السلامة الصحية غير التشخيصي، وسجلات
                  التسجيل المسبق).
                </li>
                <li>خطط التمرين المولّدة بالذكاء الاصطناعي وسجل التمارين.</li>
                <li>
                  خطط التغذية وسجلات الطعام اليومية وعمليات مسح الباركود وسجل
                  تحليل الوجبات.
                </li>
                <li>
                  سجل الخطوات اليومية وسجلات شرب المياه والوزن وقياسات الجسم
                  وتسجيلات التقدم.
                </li>
                <li>
                  جميع صور التقدم (قبل / تقدم / بعد) المرفوعة على التخزين الخاص
                  في Cloudinary.
                </li>
                <li>
                  سجلات الاشتراك وسجل المدفوعات وسجلات الإحالات وأكواد الخصم
                  الشخصية المرتبطة بحسابك.
                </li>
              </ul>

              <div class="info-note">
                <i class="fa-solid fa-shield-halved text-mint"></i>
                <p>
                  <strong>الحذف الكامل وإزالة المعرّفات من سجلات الأكواد:</strong>
                  بمجرد الحذف من داخل التطبيق، يتم حذف حسابك وسجلات قاعدة
                  البيانات (بما يشمل ملف فحص السلامة الصحية وسجلات التسجيل
                  المسبق وسجل المدفوعات وأكواد الخصم الشخصية وسجلات اللياقة)
                  وجميع صور Cloudinary المرفوعة نهائياً وفوراً، كما يتم محو
                  المعرّفات الشخصية من سجلات استخدام أكواد الخصم المشتركة
                  (<code dir="ltr">userName: "[deleted]"</code> وإزالة البريد
                  والمرجع الشخصي). لا يتم الاحتفاظ بأي سجلات لياقة شخصية أو صور
                  بعد إتمام الحذف.
                </p>
              </div>
            </section>

            <!-- Section 4: Deletion Timeline -->
            <section class="policy-section">
              <h2>
                <i class="fa-solid fa-clock text-mint"></i>
                4. المدة الزمنية للحذف وإمكانية الإلغاء
              </h2>
              <ul class="policy-list">
                <li>
                  <strong>الحذف من داخل التطبيق (فوري):</strong> عند استخدام
                  <em>الملف الشخصي &larr; الخصوصية والحساب &larr; حذف الحساب نهائياً</em>
                  يتم حذف حسابك وجميع بياناتك <strong>فوراً</strong> وإنهاء
                  الجلسة مباشرة.
                </li>
                <li>
                  <strong>الطلبات عبر البريد الإلكتروني (خلال 7 أيام عمل):</strong>
                  تتم مراجعة الطلبات المرسلة إلى
                  <strong>getfit0026&#64;gmail.com</strong> والتحقق من ملكية
                  الحساب وإتمام الحذف النهائي <strong>خلال 7 أيام عمل</strong>.
                </li>
                <li>
                  <strong>الإلغاء:</strong> يمكن إلغاء طلب الحذف عبر البريد
                  الإلكتروني بالرد على نفس الرسالة قبل إتمام المعالجة. بمجرد
                  إتمام الحذف النهائي (فوراً في التطبيق أو بعد تنفيذ طلب البريد)
                  لا يمكن التراجع عنه.
                </li>
              </ul>
            </section>

            <!-- Section 5: Ownership Verification -->
            <section class="policy-section">
              <h2>
                <i class="fa-solid fa-id-card text-mint"></i>
                5. البيانات المطلوبة عند الطلب بالبريد الإلكتروني
              </h2>
              <p>
                عند مراسلة
                <a
                  class="inline-link"
                  href="mailto:getfit0026&#64;gmail.com?subject=Delete%20My%20Get%20Fit%20AI%20Account"
                  >getfit0026&#64;gmail.com</a
                >
                لطلب حذف حسابك، يرجى تضمين:
              </p>
              <ul class="policy-list">
                <li>البريد الإلكتروني المسجّل به حسابك في Get Fit AI.</li>
                <li>اسم العرض الخاص بحسابك (إن وجد).</li>
                <li>
                  رقم الطلب أو الرقم المرجعي للمعاملة (اختياري) للمساعدة في
                  الوصول إلى حسابك عند الحاجة.
                </li>
                <li>
                  عبارة واضحة تؤكد رغبتك في حذف حسابك وجميع البيانات الشخصية
                  المرتبطة به نهائياً.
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
                لمعرفة تفاصيل كيفية تعاملنا مع بياناتك وأذونات Health Connect
                وصور التقدم، يرجى قراءة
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
        'Learn how to permanently delete your GetFit AI account and all associated personal data immediately in-app or within 7 business days via getfit0026@gmail.com.',
    });

    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }
}
