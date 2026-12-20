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
              {{ langService.isArabic() ? 'سياسة الخصوصية' : 'Privacy Policy' }}
            </h1>
            <p class="subtitle">
              {{
                langService.isArabic()
                  ? 'نحن ملتزمون بحماية خصوصية بياناتك وصور التقدم الرياضي الخاصة بك.'
                  : 'We are committed to protecting your privacy and ensuring your personal fitness data and progress photos are handled responsibly.'
              }}
            </p>
          </div>

          <!-- English Content -->
          <article class="policy-card" *ngIf="!langService.isArabic()">
            <section class="policy-section">
              <h2>
                <i class="fa-solid fa-images text-mint"></i>
                Before &amp; After Progress Photos – Marketing Usage
              </h2>
              <p>
                Get Fit may offer users the option to share their fitness
                transformation and Before &amp; After progress photos for
                marketing and promotional purposes.
              </p>
            </section>

            <section class="policy-section">
              <h3>Marketing Eligibility and Privacy</h3>
              <ul class="policy-list">
                <li>
                  Before &amp; After photos of male users may be used for Get
                  Fit marketing, promotional campaigns, social media content,
                  and advertising, but only with the user's explicit consent.
                </li>
                <li>
                  Before &amp; After photos of female users will never be used
                  for marketing, advertising, or promotional purposes.
                </li>
                <li>Users' progress photos are private by default.</li>
                <li>
                  Uploading progress photos to the application does not
                  automatically grant Get Fit permission to use them for
                  marketing.
                </li>
                <li>
                  Marketing consent must be obtained separately and explicitly.
                </li>
                <li>
                  Users must be informed about how their photos will be used
                  before providing consent.
                </li>
                <li>Users may withdraw their marketing consent at any time.</li>
                <li>
                  Withdrawing consent will not affect their ability to use the
                  application's fitness tracking features.
                </li>
              </ul>
            </section>

            <div class="policy-note">
              <i class="fa-solid fa-lock text-mint"></i>
              <p>
                Get Fit is committed to protecting users' privacy and ensuring
                that personal fitness progress images are handled responsibly.
              </p>
            </div>

            <div class="policy-action-row">
              <div>
                <strong>Need to delete your account &amp; data?</strong>
                <p>
                  Read our step-by-step guide to permanently delete your Get Fit
                  AI account and associated personal data.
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
            <section class="policy-section">
              <h2>
                <i class="fa-solid fa-images text-mint"></i>
                صور التقدم قبل وبعد – الاستخدام التسويقي
              </h2>
              <p>
                قد يتيح تطبيق Get Fit للمستخدمين خيار مشاركة تحولهم الرياضي وصور
                التقدم (قبل وبعد) لأغراض تسويقية وترويجية.
              </p>
            </section>

            <section class="policy-section">
              <h3>الأهلية التسويقية والخصوصية</h3>
              <ul class="policy-list">
                <li>
                  يمكن استخدام صور (قبل وبعد) الخاصة بالمستخدمين الذكور في
                  التسويق والحملات الترويجية ومحتوى وسائل التواصل الاجتماعي
                  والإعلانات الخاصة بـ Get Fit، وذلك فقط بعد الحصول على موافقة
                  صريحة من المستخدم.
                </li>
                <li>
                  لن يتم استخدام صور (قبل وبعد) الخاصة بالمستخدمات الإناث أبداً
                  لأغراض التسويق أو الإعلان أو الترويج.
                </li>
                <li>
                  صور التقدم الخاصة بالمستخدمين خاصة (غير مرئية للآخرين) بشكل
                  افتراضي.
                </li>
                <li>
                  رفع صور التقدم إلى التطبيق لا يمنح Get Fit تلقائياً إذناً
                  باستخدامها في التسويق.
                </li>
                <li>يجب الحصول على الموافقة التسويقية بشكل منفصل وصريح.</li>
                <li>
                  يجب إبلاغ المستخدمين بكيفية استخدام صورهم قبل تقديم الموافقة.
                </li>
                <li>يمكن للمستخدمين سحب موافقتهم التسويقية في أي وقت.</li>
                <li>
                  سحب الموافقة لن يؤثر على قدرتهم على استخدام ميزات تتبع اللياقة
                  البدنية في التطبيق.
                </li>
              </ul>
            </section>

            <div class="policy-note">
              <i class="fa-solid fa-lock text-mint"></i>
              <p>
                يلتزم Get Fit بحماية خصوصية المستخدمين وضمان التعامل مع صور
                التقدم الرياضي الشخصية بمسؤولية تامة.
              </p>
            </div>

            <div class="policy-action-row">
              <div>
                <strong>هل تريد حذف حسابك وبياناتك؟</strong>
                <p>
                  اطّلع على دليلنا الواضح لحذف حساب Get Fit AI والبيانات الشخصية
                  المرتبطة به نهائياً.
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
        font-size: 1.35rem;
        font-weight: 700;
        color: #ffffff;
        margin-bottom: 0.85rem;
        line-height: 1.4;
      }

      .policy-section h3 {
        font-size: 1.1rem;
        font-weight: 700;
        color: #ffffff;
        margin-bottom: 0.85rem;
      }

      .policy-section p {
        font-size: 0.98rem;
        color: var(--text-secondary, #cbd5e1);
        line-height: 1.8;
        margin: 0;
      }

      .policy-list {
        margin: 0;
        padding-inline-start: 1.5rem;
        display: flex;
        flex-direction: column;
        gap: 0.75rem;
        color: var(--text-secondary, #cbd5e1);
        font-size: 0.96rem;
        line-height: 1.75;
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
