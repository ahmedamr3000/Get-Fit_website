import { Component, HostListener, signal, inject, OnInit, OnDestroy } from '@angular/core';
import { NavigationEnd, Router } from '@angular/router';
import { Subscription, filter } from 'rxjs';
import { CommonModule } from '@angular/common';
import { LanguageService } from '../../services/language.service';

type BillingCycle = 'monthly' | '3months' | '6months' | 'annual';

@Component({
  selector: 'app-pricing',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section id="pricing" class="pricing-section">
      <div class="container">
        <!-- Section Header -->
        <div class="section-header text-center">
          <div class="badge-pill badge-gold mb-3">
            <i class="fa-solid fa-tags"></i>
            {{
              langService.isArabic()
                ? 'خطط اشتراك شفافة ومناسبة'
                : 'Transparent Pricing Tiers'
            }}
          </div>
          <h2 *ngIf="!langService.isArabic()">
            Choose The Plan That <span class="gradient-text-red">Fits Your Goals</span>
          </h2>
          <h2 *ngIf="langService.isArabic()">
            اختر الباقة المناسبة <span class="gradient-text-red">لهدفك الرياضي</span>
          </h2>
          <p class="section-subtitle">
            {{
              langService.isArabic()
                ? 'اختر مدة الباقة مسبقة الدفع المناسبة لك (شهري، 3 شهور، 6 شهور، أو سنة) بالجنيه المصري عبر Kashier — بدون تجديد تلقائي أو خصم متكرر.'
                : 'Choose your preferred prepaid pass (Monthly, 3 Months, 6 Months, or 1 Year) in EGP via Kashier — one-time billing with no automatic renewals.'
            }}
          </p>

          <!-- Referral Program Promo Callout Banner -->
          <div class="referral-promo-banner glass-card mt-3 mb-4">
            <div class="referral-promo-content">
              <span class="promo-badge"><i class="fa-solid fa-gift"></i> {{ langService.isArabic() ? 'برنامج الإحالة والمكافآت' : 'Referral Rewards' }}</span>
              <p class="promo-text mb-0">
                <strong>{{ langService.isArabic() ? 'احصل على خصم 20% علي اشتراك الجولد باستعمال كود إحالة!' : 'Get 20% OFF Gold Subscription with any Referral Code!' }}</strong>
                <span class="promo-subtext">
                  {{ langService.isArabic() ? 'وحين تقوم بدعوة 5 أصدقاء ويفتحون التطبيق لـ 7 أيام متتالية، تحصل على خصم 40% على اشتراك الـ Gold 🎉' : 'Invite 5 friends who use the app for 7 consecutive days to unlock a 40% OFF Gold Subscription reward! 🎉' }}
                </span>
              </p>
            </div>
          </div>
        </div>

        <!-- Billing Cycle Tabs (Monthly, 3 Months, 6 Months, Annual) -->
        <div class="billing-tabs-container">
          <div class="billing-tabs glass-card">
            <button 
              class="billing-tab-btn" 
              [class.active]="selectedCycle() === 'monthly'"
              (click)="setCycle('monthly')"
            >
              <i class="fa-regular fa-calendar-days me-1"></i>
              {{ langService.isArabic() ? 'شهرياً' : 'Monthly' }}
            </button>

            <button 
              class="billing-tab-btn" 
              [class.active]="selectedCycle() === '3months'"
              (click)="setCycle('3months')"
            >
              {{ langService.isArabic() ? '3 شهور (وفر 15%)' : '3 Months (Save 15%)' }}
            </button>

            <button 
              class="billing-tab-btn" 
              [class.active]="selectedCycle() === '6months'"
              (click)="setCycle('6months')"
            >
              {{ langService.isArabic() ? '6 شهور (وفر 25%)' : '6 Months (Save 25%)' }}
            </button>

            <button 
              class="billing-tab-btn" 
              [class.active]="selectedCycle() === 'annual'"
              (click)="setCycle('annual')"
            >
              <span>{{ langService.isArabic() ? 'سنة كاملة' : '1 Year' }}</span>
              <span class="save-tag">{{ langService.isArabic() ? 'وفر 40%' : 'Save 40%' }}</span>
            </button>
          </div>
        </div>

        <!-- Pricing Grid -->
        <div class="pricing-grid">
          
          <!-- 1. FREE TIER (المجانية) -->
          <div class="glass-card pricing-card">
            <div class="card-badge-placeholder"></div>
            <div class="plan-header">
              <div class="plan-header-top">
                <div class="plan-icon-box mint">
                  <i class="fa-solid fa-leaf"></i>
                </div>
                <h3>
                  {{
                    langService.isArabic()
                      ? 'الباقة المجانية'
                      : 'Free Starter'
                  }}
                </h3>
              </div>
              <p class="plan-desc">
                {{
                  langService.isArabic()
                    ? 'تتبع الخطوات والمياه، سجل الطعام اليومي، ماسح الباركود، وتجربة مجانية 7 أيام للماسح الذكي.'
                    : 'Track steps, water, daily food log, 17,030-product barcode scanner, body progress, plus a 7-day AI scan trial.'
                }}
              </p>
              
              <div class="price-container">
                <div class="price-box">
                  <span class="currency">{{
                    langService.isArabic() ? 'ج.م' : 'EGP'
                  }}</span>
                  <span class="amount">0</span>
                  <span class="period">{{
                    langService.isArabic() ? '/ مجاناً' : '/ free'
                  }}</span>
                </div>
                <div class="egp-arabic" *ngIf="langService.isArabic()">
                  (0 ج.م مدى الحياة)
                </div>
              </div>
            </div>

            <ul class="plan-features">
              <li>
                <i class="fa-solid fa-check text-mint"></i>
                {{
                  langService.isArabic()
                    ? 'تجربة مجانية 7 أيام للماسح الذكي (5 عمليات فحص/يوم)'
                    : '7-Day Free Scan Trial (5 scans/day)'
                }}
              </li>
              <li>
                <i class="fa-solid fa-check text-mint"></i>
                {{
                  langService.isArabic()
                    ? 'ماسح باركود لـ 17,030 منتج مصري وعالمي'
                    : '17,030-Product Barcode Scanner'
                }}
              </li>
              <li>
                <i class="fa-solid fa-check text-mint"></i>
                {{
                  langService.isArabic()
                    ? '50 طعاماً شائعاً + سجل الطعام اليومي'
                    : '50 Common Foods & Daily Food Log'
                }}
              </li>
              <li>
                <i class="fa-solid fa-check text-mint"></i>
                {{
                  langService.isArabic()
                    ? 'تتبع الخطوات والمياه + تطور الجسم وكشف التحولات'
                    : 'Steps, Hydration, Body Progress & Reveal Transformations'
                }}
              </li>
              <li class="disabled">
                <i class="fa-solid fa-xmark"></i>
                {{
                  langService.isArabic()
                    ? 'إنشاء خطط التمارين والدايت المخصصة وتبديلها'
                    : 'Custom Workout & Diet Plans + Instant Swaps'
                }}
              </li>
              <li class="disabled">
                <i class="fa-solid fa-xmark"></i>
                {{
                  langService.isArabic()
                    ? 'حصة يومية مستمرة لماسح الذكاء الاصطناعي ومزايا VIP'
                    : 'Ongoing Daily AI Scan Quota & Gold VIP Cosmetics'
                }}
              </li>
            </ul>

            <a href="#pre-register" class="btn-secondary plan-btn">
              {{
                langService.isArabic() ? 'ابدأ مجاناً الان' : 'Get Started Free'
              }}
            </a>
          </div>

          <!-- 2. SILVER TIER (السيلفر) -->
          <div class="glass-card pricing-card">
            <div class="card-badge-placeholder"></div>
            <div class="plan-header">
              <div class="plan-header-top">
                <div class="plan-icon-box silver">
                  <i class="fa-solid fa-medal"></i>
                </div>
                <h3>
                  {{
                    langService.isArabic() ? 'الباقة الفضية (Silver)' : 'Silver Tier'
                  }}
                </h3>
              </div>
              <p class="plan-desc">
                {{
                  langService.isArabic()
                    ? 'خطتان للتمارين أسبوعياً، تبديل التمارين والوجبات، و 5 عمليات فحص يومية مشتركة للمنتجات والوجبات بالذكاء الاصطناعي.'
                    : '2 custom workout plans/week, exercise & meal swaps, plus 5 shared AI product & meal scans per day.'
                }}
              </p>

              <div class="price-container">
                <div class="price-box">
                  <span class="currency">{{
                    langService.isArabic() ? 'ج.م' : 'EGP'
                  }}</span>
                  <span class="amount">{{ getSilverPrice() }}</span>
                  <span class="period">{{ getSilverPeriod() }}</span>
                </div>
                <div class="egp-arabic" *ngIf="langService.isArabic()">
                  {{ getSilverDetailAr() }}
                </div>
              </div>
            </div>

            <ul class="plan-features">
              <li>
                <i class="fa-solid fa-check text-mint"></i>
                {{
                  langService.isArabic()
                    ? 'كل مميزات الباقة المجانية'
                    : 'Everything in Free Tier'
                }}
              </li>
              <li>
                <i class="fa-solid fa-check text-mint"></i>
                {{
                  langService.isArabic()
                    ? 'إنشاء خطتين تمارين مخصصتين أسبوعياً'
                    : '2 Custom Workout Plans / Week'
                }}
              </li>
              <li>
                <i class="fa-solid fa-check text-mint"></i>
                {{
                  langService.isArabic()
                    ? 'تبديل التمارين وشرح فيديو الأداء الصحيح'
                    : 'Exercise Swapping with Form Videos'
                }}
              </li>
              <li>
                <i class="fa-solid fa-check text-mint"></i>
                {{
                  langService.isArabic()
                    ? 'تبديل أصناف الأكل والوجبات بحرية'
                    : 'Full Diet & Meal Swapping Engine'
                }}
              </li>
              <li>
                <i class="fa-solid fa-check text-mint"></i>
                {{
                  langService.isArabic()
                    ? 'حساب احتياج السعرات والماكروز المخصصة'
                    : 'Custom Macro & Calorie Targets'
                }}
              </li>
              <li>
                <i class="fa-solid fa-check text-mint"></i>
                {{
                  langService.isArabic()
                    ? '5 عمليات فحص يومياً بالذكاء الاصطناعي (مشتركة للمنتجات والوجبات)'
                    : '5 Shared AI Product & Meal Scans / Day'
                }}
              </li>
            </ul>

            <a href="#pre-register" class="btn-secondary plan-btn">
              {{
                langService.isArabic()
                  ? 'سجل في باقة السيلفر'
                  : 'Pre-Register Silver'
              }}
            </a>
          </div>

          <!-- 3. GOLD TIER (الجولد - VIP) -->
          <div class="glass-card pricing-card featured">
            <div class="card-badge">
              {{ langService.isArabic() ? 'الباقة الذهبية VIP ⭐' : 'Gold VIP Ultimate ⭐' }}
            </div>
            <div class="plan-header">
              <div class="plan-header-top">
                <div class="plan-icon-box gold">
                  <i class="fa-solid fa-crown"></i>
                </div>
                <h3>
                  {{
                    langService.isArabic() ? 'الباقة الذهبية (Gold)' : 'Gold Tier'
                  }}
                </h3>
              </div>
              <p class="plan-desc">
                {{
                  langService.isArabic()
                    ? 'كل مميزات السيلفر + 10 عمليات فحص يومية بالذكاء الاصطناعي وتخطيط غير محدود وهوية Gold VIP الحصرية.'
                    : 'Everything in Silver + 10 shared AI scans/day, unlimited plans, and exclusive Gold VIP Obsidian identity.'
                }}
              </p>

              <div class="price-container">
                <div class="price-box">
                  <span class="currency">{{
                    langService.isArabic() ? 'ج.م' : 'EGP'
                  }}</span>
                  <span class="amount">{{ getGoldPrice() }}</span>
                  <span class="period">{{ getGoldPeriod() }}</span>
                </div>
                <div class="egp-arabic" *ngIf="langService.isArabic()">
                  {{ getGoldDetailAr() }}
                </div>
              </div>
            </div>

            <ul class="plan-features">
              <li>
                <i class="fa-solid fa-check text-mint"></i>
                {{
                  langService.isArabic()
                    ? 'كل مميزات الباقة الفضية (Silver)'
                    : 'Everything in Silver Tier'
                }}
              </li>
              <li>
                <i class="fa-solid fa-star text-gold"></i>
                <strong style="color: var(--accent-gold);">
                  {{
                    langService.isArabic()
                      ? '10 عمليات فحص يومياً بالذكاء الاصطناعي (مشتركة للمنتجات والوجبات)'
                      : '10 Shared AI Product & Meal Scans / Day'
                  }}
                </strong>
              </li>
              <li>
                <i class="fa-solid fa-check text-mint"></i>
                {{
                  langService.isArabic()
                    ? 'جداول تمارين وأنظمة غذائية غير محدودة مع التبديل الفوري'
                    : 'Unlimited Workout & Diet Plans + Instant Swaps'
                }}
              </li>
              <li>
                <i class="fa-solid fa-crown text-gold"></i>
                {{
                  langService.isArabic()
                    ? 'ثيم Gold VIP Obsidian الفاخر + إطار Sovereign Wings للصورة'
                    : 'Gold VIP Obsidian Theme & Sovereign Wings Avatar Frame'
                }}
              </li>
              <li>
                <i class="fa-solid fa-share-from-square text-gold"></i>
                {{
                  langService.isArabic()
                    ? 'قصص Gold 9:16 الاحترافية القابلة للمشاركة'
                    : 'Exclusive Gold 9:16 Shareable Stories'
                }}
              </li>
              <li>
                <i class="fa-solid fa-check text-mint"></i>
                {{
                  langService.isArabic()
                    ? 'دعم فني وأولوية خاصة VIP'
                    : 'Priority VIP Customer Support'
                }}
              </li>
            </ul>

            <a href="#pre-register" class="btn-primary plan-btn">
              {{
                langService.isArabic()
                  ? 'سجل في الباقة الذهبية VIP'
                  : 'Pre-Register Gold VIP'
              }}
            </a>
          </div>

        </div>

        <!-- Payment & Billing Policy Bar -->
        <div class="payment-trust-bar glass-card">
          <div class="trust-info">
            <div class="trust-item">
              <i class="fa-solid fa-shield-halved text-mint trust-icon"></i>
              <div>
                <h4>
                  {{
                    langService.isArabic()
                      ? 'باقات مسبقة الدفع بدون تجديد تلقائي'
                      : 'Prepaid Non-Renewing Passes • No Auto-Charges'
                  }}
                </h4>
                <p *ngIf="!langService.isArabic()">
                  Every plan is a one-time prepaid pass processed securely in EGP via Kashier — never auto-renewed. Review our
                  <a
                    role="button"
                    tabindex="0"
                    (click)="openRefundModal()"
                    (keydown.enter)="openRefundModal()"
                    (keydown.space)="$event.preventDefault(); openRefundModal()"
                    class="policy-link"
                    >Billing &amp; Support Policy</a
                  >.
                </p>
                <p *ngIf="langService.isArabic()">
                  جميع الباقات مسبقة الدفع لمرة واحدة بالجنيه المصري عبر Kashier دون أي تجديد تلقائي. اطّلع على
                  <a
                    role="button"
                    tabindex="0"
                    (click)="openRefundModal()"
                    (keydown.enter)="openRefundModal()"
                    (keydown.space)="$event.preventDefault(); openRefundModal()"
                    class="policy-link"
                    >سياسة الفوترة والدعم</a
                  >.
                </p>
              </div>
            </div>

            <!-- Standalone Reference Number Badge -->
            <div class="ref-number-badge">
              <i class="fa-solid fa-headset ref-icon"></i>
              <span class="ref-label">
                {{
                  langService.isArabic()
                    ? 'الرقم المرجعي للدعم:'
                    : 'Support Reference Phone:'
                }}
              </span>
              <a href="tel:01069873931" class="ref-phone-link">
                <strong class="ref-value">01069873931</strong>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Billing & Support Policy Modal -->
    <div
      class="modal-overlay"
      *ngIf="showRefundModal()"
      (click)="closeRefundModal()"
    >
      <div class="modal-card glass-card" (click)="$event.stopPropagation()">
        <div class="modal-header">
          <div class="modal-title">
            <i class="fa-solid fa-file-invoice-dollar text-mint"></i>
            <h3>
              {{
                langService.isArabic()
                  ? 'سياسة الفوترة والدعم الخاصة بتطبيق GetFit'
                  : 'GetFit Billing & Support Policy'
              }}
            </h3>
          </div>
          <button class="close-btn" (click)="closeRefundModal()" aria-label="Close">
            &times;
          </button>
        </div>

        <div class="modal-body" *ngIf="!langService.isArabic()">
          <div class="policy-section">
            <h4>1. Prepaid Non-Renewing Passes</h4>
            <p>
              All GetFit Silver and Gold plans (Monthly, 3 Months, 6 Months, and
              1 Year) are <strong>one-time prepaid passes</strong>. We do not
              store your payment card or auto-renew your subscription — when
              your pass expires, your account automatically reverts to the Free
              Starter tier unless you choose to purchase another pass.
            </p>
          </div>

          <div class="policy-section">
            <h4>2. Secure Payment Processing &amp; Currency</h4>
            <p>
              All payments are processed securely in
              <strong>Egyptian Pounds (EGP)</strong> via
              <strong>Kashier</strong> (Credit/Debit Card, Meeza, or Mobile
              Wallet). Payment details are handled directly by Kashier and are
              never stored on GetFit servers.
            </p>
          </div>

          <div class="policy-section">
            <h4>3. Billing Issues &amp; Support Reviews</h4>
            <p>
              Because prepaid passes unlock digital AI quota and personalized
              plans immediately upon activation, passes are non-renewing and
              generally non-refundable once activated. If you experience a
              duplicate charge, failed activation after payment, or billing
              discrepancy, our support team will review and resolve your case
              promptly.
            </p>
          </div>

          <div class="policy-section">
            <h4>4. How to Contact Billing Support</h4>
            <p>
              Please email
              <strong>getfit0026&#64;gmail.com</strong> with the subject line
              <em>"Billing Support Request"</em> and include:
            </p>
            <ul>
              <li>Your Registered Account Email</li>
              <li>Transaction Reference ID / Order ID</li>
              <li>Date of Purchase &amp; Issue Summary</li>
            </ul>

            <div class="ref-info-box">
              <i class="fa-solid fa-circle-question ref-info-icon"></i>
              <div class="ref-info-text">
                <strong>What is a Transaction Reference ID?</strong>
                <p>
                  A Transaction Reference ID is the
                  <strong
                    >unique payment code (e.g. KASH-987425 or ORD-88102)</strong
                  >
                  shown on your Kashier receipt or bank confirmation.
                  <u>It is not a personal phone number.</u>
                </p>
              </div>
            </div>
          </div>

          <div class="policy-footer-note">
            <p>
              <i class="fa-solid fa-circle-info"></i> For any billing
              assistance, contact customer care at
              <strong>getfit0026&#64;gmail.com</strong> or call our Reference
              Phone: <strong>01069873931</strong> (<span dir="ltr">+20 106 987 3931</span>).
            </p>
          </div>
        </div>

        <div
          class="modal-body"
          *ngIf="langService.isArabic()"
          style="direction: rtl; text-align: right;"
        >
          <div class="policy-section">
            <h4>1. باقات مسبقة الدفع بدون تجديد تلقائي</h4>
            <p>
              جميع باقات GetFit الفضية والذهبية (شهري، 3 شهور، 6 شهور، أو سنة)
              هي <strong>باقات مسبقة الدفع لمرة واحدة</strong>. نحن لا نحفظ
              بيانات بطاقتك ولا نقوم بالتجديد التلقائي أبداً؛ وعند انتهاء مدة
              الباقة يعود حسابك تلقائياً إلى الباقة المجانية ما لم تختر الشراء
              مجدداً.
            </p>
          </div>

          <div class="policy-section">
            <h4>2. بوابة الدفع الآمنة والعملة</h4>
            <p>
              تتم جميع عمليات الدفع بشكل آمن بالعملة الرسمية
              <strong>الجنيه المصري (EGP)</strong> عبر بوابة
              <strong>Kashier</strong> (بطاقة ائتمان، ميزة، أو المحفظة
              الإلكترونية). تُعالج بيانات البطاقة مباشرة لدى Kashier ولا تُخزّن
              على خوادم GetFit.
            </p>
          </div>

          <div class="policy-section">
            <h4>3. مشكلات الدفع ومراجعات الدعم</h4>
            <p>
              نظراً لتفعيل حصة الذكاء الاصطناعي والخطط الرقمية فور إتمام الشراء،
              تُعد الباقات مسبقة الدفع نهائية بعد التفعيل. وفي حال حدوث خصم
              مكرر أو عدم تفعيل الباقة بعد الدفع أو أي خطأ مالي، يقوم فريق
              الدعم بمراجعة الحالة ومعالجتها سريعاً.
            </p>
          </div>

          <div class="policy-section">
            <h4>4. كيفية التواصل مع دعم الفوترة</h4>
            <p>
              يرجى إرسال بريد إلكتروني إلى
              <strong>getfit0026&#64;gmail.com</strong> بعنوان
              <em>"طلب دعم فوترة"</em> مع إرفاق البيانات التالية:
            </p>
            <ul>
              <li>البريد الإلكتروني المسجل به في التطبيق</li>
              <li>
                الرقم المرجعي للمعاملة / رقم الطلب (Transaction Reference ID)
              </li>
              <li>تاريخ الشراء ووصف المشكلة</li>
            </ul>

            <div class="ref-info-box">
              <i class="fa-solid fa-circle-question ref-info-icon"></i>
              <div class="ref-info-text">
                <strong
                  >ما هو الرقم المرجعي للمعاملة (Transaction Reference
                  ID)؟</strong
                >
                <p>
                  الرقم المرجعي هو
                  <strong
                    >كود فريد للعملية المالية (مثل: KASH-987425 أو
                    ORD-88102)</strong
                  >
                  يظهر في إيصال Kashier أو إشعار البنك.
                  <u>وهو ليس رقم تليفون شخصي.</u>
                </p>
              </div>
            </div>
          </div>

          <div class="policy-footer-note">
            <p>
              <i class="fa-solid fa-circle-info"></i> لأي استفسارات مالية أو دعم
              للفوترة، تواصل مع فريق الدعم عبر البريد
              <strong>getfit0026&#64;gmail.com</strong> أو عبر الرقم المرجعي
              للدعم: <strong>01069873931</strong> (<span dir="ltr">+20 106 987 3931</span>).
            </p>
          </div>
        </div>

        <div class="modal-actions">
          <button class="btn-primary modal-ok-btn" (click)="closeRefundModal()">
            {{ langService.isArabic() ? 'فهمت وتأكيد' : 'I Understand' }}
          </button>
        </div>
      </div>
    </div>
  `,
  styles: [
    `
      .pricing-section {
        padding: 6rem 0;
        background: var(--bg-primary);
        position: relative;
      }

      .section-header {
        max-width: 700px;
        margin: 0 auto 2.5rem auto;
        text-align: center;
      }

      .section-subtitle {
        font-size: 1.1rem;
        color: var(--text-secondary);
        margin-top: 1rem;
      }

      /* Billing Cycle Switcher Tabs */
      .billing-tabs-container {
        display: flex;
        justify-content: center;
        margin-bottom: 3.5rem;
      }

      .billing-tabs {
        display: inline-flex;
        align-items: center;
        background: rgba(20, 25, 35, 0.85);
        border: 1px solid rgba(255, 255, 255, 0.12);
        border-radius: 50px;
        padding: 0.4rem;
        gap: 0.4rem;
        flex-wrap: wrap;
        justify-content: center;
      }

      .billing-tab-btn {
        background: transparent;
        border: none;
        color: var(--text-secondary);
        padding: 0.65rem 1.4rem;
        border-radius: 40px;
        font-size: 0.95rem;
        font-weight: 600;
        cursor: pointer;
        transition: all 0.3s ease;
        display: flex;
        align-items: center;
        gap: 0.5rem;
      }

      .billing-tab-btn:hover {
        color: #ffffff;
      }

      .billing-tab-btn.active {
        background: var(--accent-red);
        color: #ffffff;
        box-shadow: var(--shadow-glow-red);
      }

      .save-tag {
        background: #d4a843;
        color: #000000;
        font-size: 0.65rem;
        font-weight: 800;
        padding: 0.15rem 0.5rem;
        border-radius: 20px;
        margin-inline-start: 0.3rem;
      }

      .pricing-grid {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: 2rem;
        align-items: stretch;
        margin-bottom: 3.5rem;
      }

      .pricing-card {
        position: relative;
        padding: 2.5rem 2rem;
        border-radius: 24px;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        transition:
          transform 0.3s ease,
          box-shadow 0.3s ease;
        border: 1px solid rgba(255, 255, 255, 0.08);
      }

      .pricing-card:hover {
        transform: translateY(-8px);
        box-shadow: 0 20px 40px rgba(0, 0, 0, 0.4);
      }

      .pricing-card.featured {
        border: 2px solid var(--accent-gold);
        background: linear-gradient(
          180deg,
          rgba(212, 168, 67, 0.12) 0%,
          rgba(20, 25, 35, 0.95) 100%
        );
      }

      .card-badge {
        position: absolute;
        top: -14px;
        left: 50%;
        transform: translateX(-50%);
        background: linear-gradient(135deg, #d4a843 0%, #a8842f 100%);
        color: #000000;
        padding: 0.35rem 1.2rem;
        border-radius: 50px;
        font-size: 0.75rem;
        font-weight: 800;
        letter-spacing: 0.5px;
        box-shadow: 0 0 20px rgba(212, 168, 67, 0.4);
        white-space: nowrap;
      }

      /* Card Header Styling */
      .plan-header-top {
        display: flex;
        align-items: center;
        gap: 0.8rem;
        margin-bottom: 0.8rem;
      }

      .plan-icon-box {
        width: 44px;
        height: 44px;
        border-radius: 12px;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 1.2rem;
        flex-shrink: 0;
      }

      .plan-icon-box.mint {
        background: rgba(45, 212, 191, 0.15);
        color: var(--accent-mint);
      }

      .plan-icon-box.silver {
        background: rgba(224, 225, 221, 0.15);
        color: #e0e1dd;
        border: 1px solid rgba(224, 225, 221, 0.3);
      }

      .plan-icon-box.gold {
        background: rgba(212, 168, 67, 0.15);
        color: var(--accent-gold);
        border: 1px solid rgba(212, 168, 67, 0.3);
      }

      .plan-header h3 {
        font-size: 1.5rem;
        font-weight: 800;
        margin: 0;
      }

      .plan-desc {
        font-size: 0.9rem;
        color: var(--text-muted);
        line-height: 1.5;
        margin-bottom: 1.5rem;
        min-height: 42px;
      }

      /* Price Box Styling Container */
      .price-container {
        background: rgba(255, 255, 255, 0.03);
        border: 1px solid rgba(255, 255, 255, 0.08);
        border-radius: 16px;
        padding: 1rem 1.25rem;
        margin-bottom: 1.5rem;
      }

      .price-box {
        display: flex;
        align-items: baseline;
        gap: 0.4rem;
        flex-wrap: nowrap;
        white-space: nowrap;
      }

      .price-box .currency {
        font-size: 1.05rem;
        font-weight: 800;
        color: var(--accent-red);
        white-space: nowrap;
      }

      .price-box .amount {
        font-family: var(--font-heading);
        font-size: 2.6rem;
        font-weight: 900;
        color: #ffffff;
        line-height: 1;
        letter-spacing: -1px;
      }

      .price-box .period {
        font-size: 0.85rem;
        color: var(--text-muted);
        font-weight: 600;
        white-space: nowrap;
      }

      .egp-arabic {
        font-size: 0.82rem;
        color: var(--accent-mint);
        margin-top: 0.4rem;
        font-weight: 600;
      }

      .plan-features {
        list-style: none;
        display: flex;
        flex-direction: column;
        gap: 0.9rem;
        margin-bottom: 2rem;
        border-top: 1px solid rgba(255, 255, 255, 0.08);
        padding-top: 1.5rem;
      }

      .plan-features li {
        font-size: 0.9rem;
        color: var(--text-secondary);
        display: flex;
        align-items: center;
        gap: 0.75rem;
      }

      .plan-features li.disabled {
        color: var(--text-muted);
        opacity: 0.5;
      }

      .plan-btn {
        width: 100%;
        text-align: center;
        padding: 0.85rem;
      }

      /* Trust & Payment Bar */
      .payment-trust-bar {
        padding: 1.8rem 2.5rem;
        border-radius: 24px;
        display: flex;
        flex-direction: column;
        gap: 1.5rem;
        border: 1px solid rgba(255, 255, 255, 0.1);
      }

      .trust-info {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 1.5rem;
        flex-wrap: wrap;
      }

      .trust-item {
        display: flex;
        align-items: flex-start;
        gap: 1rem;
        max-width: 620px;
        flex: 1 1 320px;
      }

      .trust-icon {
        font-size: 1.8rem;
        flex-shrink: 0;
        margin-top: 0.2rem;
      }

      .trust-item h4 {
        font-size: 1.05rem;
        margin-bottom: 0.3rem;
      }

      .trust-item p {
        font-size: 0.9rem;
        color: var(--text-secondary);
        margin: 0;
      }

      .policy-link {
        color: var(--accent-mint);
        text-decoration: underline;
        cursor: pointer;
      }

      /* Standalone Highlighted Reference Badge */
      .ref-number-badge {
        display: inline-flex;
        align-items: center;
        gap: 0.6rem;
        background: rgba(45, 212, 191, 0.08);
        border: 1px solid rgba(45, 212, 191, 0.25);
        border-radius: 12px;
        padding: 0.65rem 1.1rem;
        backdrop-filter: blur(8px);
        transition: all 0.3s ease;
        box-shadow: 0 4px 15px rgba(45, 212, 191, 0.08);
        flex-shrink: 0;
      }

      .ref-number-badge:hover {
        background: rgba(45, 212, 191, 0.15);
        border-color: rgba(45, 212, 191, 0.45);
        transform: translateY(-1px);
        box-shadow: 0 6px 18px rgba(45, 212, 191, 0.18);
      }

      .ref-icon {
        color: var(--accent-mint);
        font-size: 1.05rem;
      }

      .ref-label {
        color: var(--text-secondary);
        font-size: 0.88rem;
        font-weight: 500;
      }

      .ref-phone-link {
        text-decoration: none;
      }

      .ref-value {
        color: var(--accent-mint);
        font-size: 0.98rem;
        letter-spacing: 0.5px;
        background: rgba(45, 212, 191, 0.18);
        padding: 0.2rem 0.6rem;
        border-radius: 6px;
        font-family: monospace;
        font-weight: 700;
        direction: ltr;
        display: inline-block;
      }

      /* Modal Overlay & Styling */
      .modal-overlay {
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: rgba(5, 7, 12, 0.85);
        backdrop-filter: blur(12px);
        z-index: 2000;
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 1.5rem;
      }

      .modal-card {
        background: #0f131b;
        border: 1px solid rgba(255, 255, 255, 0.12);
        border-radius: 24px;
        width: 100%;
        max-width: 680px;
        max-height: 85vh;
        display: flex;
        flex-direction: column;
        box-shadow: 0 25px 60px rgba(0, 0, 0, 0.8);
        overflow: hidden;
      }

      .modal-header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 1.5rem 2rem;
        border-bottom: 1px solid rgba(255, 255, 255, 0.08);
      }

      .modal-title {
        display: flex;
        align-items: center;
        gap: 0.8rem;
      }

      .modal-title h3 {
        font-size: 1.2rem;
        font-weight: 700;
      }

      .close-btn {
        background: none;
        border: none;
        color: var(--text-muted);
        font-size: 1.8rem;
        cursor: pointer;
        transition: color 0.2s ease;
      }

      .close-btn:hover {
        color: #ffffff;
      }

      .modal-body {
        padding: 2rem;
        overflow-y: auto;
        display: flex;
        flex-direction: column;
        gap: 1.5rem;
      }

      .policy-section h4 {
        font-size: 1rem;
        color: #ffffff;
        margin-bottom: 0.5rem;
      }

      .policy-section p {
        font-size: 0.9rem;
        color: var(--text-secondary);
        line-height: 1.6;
      }

      .promo-subtext {
        display: block;
        margin-top: 0.25rem;
        font-size: 0.85rem;
        color: var(--text-muted);
      }

      .policy-section ul {
        margin-top: 0.5rem;
        padding-inline-start: 1.5rem;
        color: var(--text-secondary);
        font-size: 0.9rem;
      }

      .ref-info-box {
        margin-top: 1rem;
        background: rgba(212, 168, 67, 0.12);
        border: 1px solid rgba(212, 168, 67, 0.3);
        border-radius: 14px;
        padding: 1rem;
        display: flex;
        gap: 0.8rem;
        align-items: flex-start;
      }

      .ref-info-icon {
        color: var(--accent-purple);
        font-size: 1.2rem;
        margin-top: 0.2rem;
      }

      .ref-info-text strong {
        color: #ffffff;
        font-size: 0.9rem;
        display: block;
        margin-bottom: 0.25rem;
      }

      .ref-info-text p {
        font-size: 0.85rem;
        margin: 0;
      }

      .policy-footer-note {
        background: rgba(255, 255, 255, 0.03);
        padding: 1rem;
        border-radius: 12px;
        border-top: 1px solid rgba(255, 255, 255, 0.06);
      }

      .policy-footer-note p {
        font-size: 0.85rem;
        color: var(--text-muted);
        margin: 0;
      }

      .modal-actions {
        padding: 1.25rem 2rem;
        border-top: 1px solid rgba(255, 255, 255, 0.08);
        display: flex;
        justify-content: flex-end;
      }

      .modal-ok-btn {
        padding: 0.6rem 2rem;
      }

      .referral-promo-banner {
        max-width: 700px;
        margin: 1.5rem auto;
        padding: 1.25rem 1.5rem;
        border-radius: 16px;
        background: linear-gradient(135deg, rgba(212, 168, 67, 0.1) 0%, rgba(20, 184, 166, 0.1) 100%);
        border: 1px solid rgba(212, 168, 67, 0.3);
        box-shadow: 0 8px 24px rgba(212, 168, 67, 0.1);
      }

      .promo-badge {
        display: inline-block;
        padding: 0.25rem 0.75rem;
        font-size: 0.8rem;
        font-weight: 700;
        color: #d4a843;
        background: rgba(212, 168, 67, 0.15);
        border-radius: 20px;
        margin-bottom: 0.5rem;
      }

      .promo-text strong {
        color: #fff;
        font-size: 1rem;
      }

      @media (max-width: 992px) {
        .pricing-section {
          padding: 4rem 0;
        }
        .pricing-grid {
          grid-template-columns: 1fr;
          gap: 1.75rem;
        }
        .billing-tabs {
          width: 100%;
          border-radius: 20px;
          padding: 0.5rem;
        }
      }

      @media (max-width: 576px) {
        .billing-tab-btn {
          padding: 0.55rem 0.95rem;
          font-size: 0.84rem;
        }
        .pricing-card {
          padding: 2rem 1.35rem;
        }
        .price-box .amount {
          font-size: 2.2rem;
        }
        .payment-trust-bar {
          padding: 1.35rem;
        }
        .ref-number-badge {
          width: 100%;
          justify-content: center;
          flex-wrap: wrap;
        }
        .modal-header,
        .modal-body,
        .modal-actions {
          padding: 1.15rem 1.25rem;
        }
      }
    `,
  ],
})
export class PricingComponent implements OnInit, OnDestroy {
  langService = inject(LanguageService);
  private readonly router = inject(Router);
  private navSub?: Subscription;

  ngOnInit(): void {
    this.openPolicyFromUrl();
    this.navSub = this.router.events
      .pipe(filter((e) => e instanceof NavigationEnd))
      .subscribe(() => this.openPolicyFromUrl());
  }

  ngOnDestroy(): void {
    this.navSub?.unsubscribe();
  }

  private openPolicyFromUrl(): void {
    if (this.router.url.split('#')[1] === 'billing-policy') {
      document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' });
      this.openRefundModal();
    }
  }
  showRefundModal = signal<boolean>(false);
  selectedCycle = signal<BillingCycle>('monthly');

  setCycle(cycle: BillingCycle) {
    this.selectedCycle.set(cycle);
  }

  // Silver Tier Amounts (Base 400 EGP)
  getSilverPrice(): string {
    switch (this.selectedCycle()) {
      case 'monthly': return '400';
      case '3months': return '1,020';
      case '6months': return '1,800';
      case 'annual': return '2,880';
    }
  }

  getSilverPeriod(): string {
    const isAr = this.langService.isArabic();
    switch (this.selectedCycle()) {
      case 'monthly': return isAr ? '/ شهرياً' : '/ month';
      case '3months': return isAr ? '/ 3 شهور' : '/ 3 months';
      case '6months': return isAr ? '/ 6 شهور' : '/ 6 months';
      case 'annual': return isAr ? '/ سنوياً' : '/ year';
    }
  }

  getSilverDetailAr(): string {
    switch (this.selectedCycle()) {
      case 'monthly': return '(400 ج.م / شهرياً - ~31 ريال سعودي)';
      case '3months': return '(340 ج.م / شهرياً - إجمالي 1,020 ج.م)';
      case '6months': return '(300 ج.م / شهرياً - إجمالي 1,800 ج.م)';
      case 'annual': return '(240 ج.م / شهرياً - إجمالي 2,880 ج.م)';
    }
  }

  // Gold Tier Amounts (Base 500 EGP)
  getGoldPrice(): string {
    switch (this.selectedCycle()) {
      case 'monthly': return '500';
      case '3months': return '1,275';
      case '6months': return '2,250';
      case 'annual': return '3,600';
    }
  }

  getGoldPeriod(): string {
    const isAr = this.langService.isArabic();
    switch (this.selectedCycle()) {
      case 'monthly': return isAr ? '/ شهرياً' : '/ month';
      case '3months': return isAr ? '/ 3 شهور' : '/ 3 months';
      case '6months': return isAr ? '/ 6 شهور' : '/ 6 months';
      case 'annual': return isAr ? '/ سنوياً' : '/ year';
    }
  }

  getGoldDetailAr(): string {
    switch (this.selectedCycle()) {
      case 'monthly': return '(500 ج.م / شهرياً - ~39 ريال سعودي)';
      case '3months': return '(425 ج.م / شهرياً - إجمالي 1,275 ج.م)';
      case '6months': return '(375 ج.م / شهرياً - إجمالي 2,250 ج.م)';
      case 'annual': return '(300 ج.م / شهرياً - إجمالي 3,600 ج.م)';
    }
  }

  openRefundModal() {
    this.showRefundModal.set(true);
  }

  closeRefundModal() {
    this.showRefundModal.set(false);
  }

  @HostListener('document:keydown.escape')
  onEscapeKey(): void {
    if (this.showRefundModal()) {
      this.closeRefundModal();
    }
  }
}
