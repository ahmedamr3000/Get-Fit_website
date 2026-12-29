import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { LanguageService } from '../../services/language.service';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <footer class="site-footer">
      <div class="container">
        <div class="footer-grid">
          <!-- Brand Column -->
          <div class="brand-col">
            <a [routerLink]="['/']" class="logo">
              <div class="logo-icon">
                <img
                  src="./logo.png"
                  alt="GetFit Logo"
                  width="36"
                  height="36"
                  style="object-fit: cover; border-radius: 10px;"
                />
              </div>
              <span class="logo-text"
                >GET<span class="highlight">FIT</span></span
              >
            </a>

            <p class="brand-desc">
              {{ langService.isArabic()
                  ? 'تطبيق لياقة بدنية عالي الأداء للموبايل. مصمم لتتبع الخطوات، التمارين والخطط الذكية بالذكاء الاصطناعي، التغذية والماكروز، والتروية اليومية.'
                  : 'High-performance mobile fitness app. Built for step tracking, AI-personalized workout & diet plans, macro nutrition scanning, and daily hydration.' }}
            </p>
          </div>

          <!-- Column 2: Navigation -->
          <div class="footer-col">
            <h4>{{ langService.isArabic() ? 'خريطة الموقع' : 'App Navigation' }}</h4>
            <ul>
              <li><a [routerLink]="['/']" fragment="features">{{ langService.isArabic() ? 'المميزات الأساسية' : 'Core Features' }}</a></li>
              <li><a [routerLink]="['/']" fragment="showcase">{{ langService.isArabic() ? 'تفاعلي والتصميم' : 'Interactive Demo' }}</a></li>
              <li><a [routerLink]="['/']" fragment="pricing">{{ langService.isArabic() ? 'الأسعار والخطط' : 'Pricing Plans' }}</a></li>
              <li><a [routerLink]="['/']" fragment="pre-register">{{ langService.isArabic() ? 'احجز مكانك الآن' : 'Pre-Register Now' }}</a></li>
            </ul>
          </div>

          <!-- Column 3: Support & Policies -->
          <div class="footer-col">
            <h4>{{ langService.isArabic() ? 'الفوترة والدعم' : 'Billing & Support' }}</h4>
            <ul>
              <li><a [routerLink]="['/']" fragment="billing-policy">{{ langService.isArabic() ? 'سياسة الفوترة والدعم' : 'Billing & Support Policy' }}</a></li>
              <li><a [routerLink]="['/']" fragment="pricing">{{ langService.isArabic() ? 'الأسعار والاشتراكات' : 'Pricing & Billing' }}</a></li>
              <li><a routerLink="/privacy-policy">{{ langService.isArabic() ? 'سياسة الخصوصية' : 'Privacy Policy' }}</a></li>
              <li><a routerLink="/delete-account">{{ langService.isArabic() ? 'حذف الحساب والبيانات' : 'Delete Account & Data' }}</a></li>
            </ul>
          </div>
        </div>

        <div class="footer-bottom">
          <p>
            {{ langService.isArabic() 
                ? '© 2026 جميع الحقوق محفوظة لشركة GetFit Technologies. مسجلة في جمهورية مصر العربية.' 
                : '© 2026 GetFit Technologies S.A.E. All rights reserved. Registered in Egypt.' }}
          </p>

          <div class="payment-methods-inline">
            <span class="pay-tag"><i class="fa-brands fa-cc-visa"></i> Visa</span>
            <span class="pay-tag"><i class="fa-brands fa-cc-mastercard"></i> Mastercard</span>
            <span class="pay-tag"><i class="fa-solid fa-credit-card"></i> {{ langService.isArabic() ? 'ميزة' : 'Meeza' }}</span>
            <span class="pay-tag"><i class="fa-solid fa-lock"></i> Kashier Secured</span>
          </div>

          <div class="bottom-badge">
            <i class="fa-solid fa-shield-halved text-mint"></i>
            {{ langService.isArabic() ? 'بنية بيانات آمنة ومشفرة' : 'Secure Data Architecture' }}
          </div>
        </div>
      </div>
    </footer>
  `,
  styles: [
    `
      .site-footer {
        background: #070a0f;
        border-top: 1px solid rgba(255, 255, 255, 0.08);
        padding: 4.5rem 0 2rem 0;
        color: var(--text-secondary);
      }

      .footer-grid {
        display: grid;
        grid-template-columns: 1.8fr 1fr 1fr;
        gap: 3rem;
        margin-bottom: 3rem;
      }

      .logo {
        display: flex;
        align-items: center;
        gap: 0.6rem;
        font-family: var(--font-heading);
        font-weight: 900;
        font-size: 1.5rem;
        color: #ffffff;
        margin-bottom: 1rem;
      }

      .logo-icon {
        width: 36px;
        height: 36px;
        background: linear-gradient(135deg, var(--accent-red) 0%, #0d9488 100%);
        border-radius: 10px;
        display: flex;
        align-items: center;
        justify-content: center;
        color: #ffffff;
        overflow: hidden;
      }

      .logo-text .highlight {
        color: var(--accent-red);
      }

      .brand-desc {
        font-size: 0.95rem;
        line-height: 1.6;
        color: var(--text-muted);
        margin-bottom: 1.5rem;
      }

      .footer-col h4 {
        font-size: 1.05rem;
        margin-bottom: 1.25rem;
        color: #ffffff;
      }

      .footer-col ul {
        list-style: none;
        display: flex;
        flex-direction: column;
        gap: 0.8rem;
        padding: 0;
      }

      .footer-col a {
        font-size: 0.9rem;
        color: var(--text-muted);
      }

      .footer-col a:hover {
        color: var(--accent-red);
      }

      .footer-bottom {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding-top: 2rem;
        border-top: 1px solid rgba(255, 255, 255, 0.06);
        font-size: 0.85rem;
        color: var(--text-muted);
        flex-wrap: wrap;
        gap: 1rem;
      }

      .payment-methods-inline {
        display: flex;
        flex-wrap: wrap;
        justify-content: center;
        gap: 0.5rem;
      }

      .pay-tag {
        background: rgba(255, 255, 255, 0.06);
        padding: 0.25rem 0.6rem;
        border-radius: 6px;
        font-size: 0.75rem;
        color: #ffffff;
        font-weight: 600;
        display: flex;
        align-items: center;
        gap: 0.4rem;
      }

      .bottom-badge {
        display: flex;
        align-items: center;
        gap: 0.5rem;
        font-weight: 600;
        color: var(--text-primary);
      }

      @media (max-width: 992px) {
        .footer-grid {
          grid-template-columns: 1fr 1fr;
        }
      }

      @media (max-width: 576px) {
        .footer-grid {
          grid-template-columns: 1fr;
        }
        .footer-bottom {
          flex-direction: column;
          gap: 1rem;
          text-align: center;
        }
      }
    `,
  ],
})
export class FooterComponent {
  langService = inject(LanguageService);
}
