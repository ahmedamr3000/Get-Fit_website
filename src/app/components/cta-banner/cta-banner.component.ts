import { Component, computed, signal, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { API_BASE_URL, LOCAL_DEV_API_BASE_URL } from '../../config/api.config';
import { LanguageService } from '../../services/language.service';

type CtaErrorKey = 'invalid_email' | 'too_many' | 'server' | 'network' | 'generic';

@Component({
  selector: 'app-cta-banner',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <section id="pre-register" class="cta-section">
      <div class="container">
        <div class="cta-card glass-card">
          <div class="cta-glow glow-1"></div>
          <div class="cta-glow glow-2"></div>

          <div class="cta-grid">
            <div class="cta-text-side">
              <div class="badge-pill badge-red mb-3">
                <i class="fa-solid fa-bell"></i>
                {{ langService.isArabic() ? 'التسجيل المسبق قبل إطلاق التطبيق' : 'Pre-Register For App Launch' }}
              </div>

              <h2 *ngIf="!langService.isArabic()">
                Be The First To Experience <br /><span class="gradient-text-red"
                  >The Next-Gen Fitness App</span
                >
              </h2>
              <h2 *ngIf="langService.isArabic()">
                كن أول من يخوض تجربة <br /><span class="gradient-text-red"
                  >تطبيق اللياقة البدنية الأحدث</span
                >
              </h2>

              <p>
                {{ langService.isArabic()
                    ? 'تطبيق GetFit ينطلق قريباً على Android و iOS. أدخل بريدك الإلكتروني أدناه ليصلك إشعار فوري فور الإطلاق وتحديثات الوصول المبكر للنسخة التجريبية.'
                    : 'GetFit is releasing soon on Android & iOS. Submit your email below to receive instant launch notifications and early beta access updates.' }}
              </p>

              <!-- Pre-Registration Email Form -->
              <div
                class="pre-register-box"
                *ngIf="!submitted(); else successState"
              >
                <form (ngSubmit)="onSubscribe($event)" class="email-form" novalidate>
                  <div class="input-wrapper">
                    <i class="fa-regular fa-envelope mail-icon"></i>
                    <input
                      type="email"
                      name="userEmail"
                      [placeholder]="langService.isArabic() ? 'أدخل بريدك الإلكتروني هنا...' : 'Enter your email address...'"
                      required
                      class="email-input"
                      [(ngModel)]="emailValue"
                      (ngModelChange)="errorKey.set(null)"
                    />
                  </div>
                  <button
                    type="submit"
                    class="btn-primary form-submit-btn"
                    [disabled]="isLoading()"
                  >
                    <i
                      class="fa-solid"
                      [ngClass]="
                        isLoading() ? 'fa-spinner fa-spin' : 'fa-paper-plane'
                      "
                    ></i>
                    {{ isLoading() ? (langService.isArabic() ? 'جاري الحفظ...' : 'Sending...') : (langService.isArabic() ? 'سجلني الآن' : 'Notify Me') }}
                  </button>
                </form>

                <!-- Error Banner -->
                <div
                  *ngIf="errorText()"
                  class="error-alert animate-fade"
                  role="alert"
                >
                  <i class="fa-solid fa-triangle-exclamation"></i>
                  <span>{{ errorText() }}</span>
                </div>
              </div>

              <ng-template #successState>
                <div class="success-alert animate-fade">
                  <i class="fa-solid fa-circle-check success-icon"></i>
                  <div class="success-content">
                    <h4>{{ langService.isArabic() ? 'تم تسجيلك في قائمة الوصول المبكر بنجاح! 🎉' : "You're On The Early Access Waitlist! 🎉" }}</h4>
                    <p>
                      {{ langService.isArabic()
                          ? 'شكرًا لك! تم حفظ بريدك الإلكتروني بنجاح في قاعدة البيانات وسنخطرك فور الإطلاق.'
                          : 'Thank you! Your email has been saved successfully and we will notify you as soon as GetFit launches.' }}
                    </p>
                    <div *ngIf="referenceId()" class="ref-pill">
                      <span class="ref-lbl">
                        {{ langService.isArabic() ? 'الرقم المرجعي:' : 'Reference ID:' }}
                      </span>
                      <code class="ref-code" dir="ltr">{{ referenceId() }}</code>
                    </div>
                  </div>
                </div>
              </ng-template>

              <!-- Store Badges Coming Soon -->
              <div class="cta-buttons">
                <div class="store-btn store-apple disabled-store">
                  <i class="fa-brands fa-apple store-icon"></i>
                  <div class="store-text">
                    <span class="sub">{{ langService.isArabic() ? 'قريباً على' : 'COMING SOON ON' }}</span>
                    <span class="main">App Store</span>
                  </div>
                  <span class="store-tag">{{ langService.isArabic() ? 'قريباً' : 'Coming Soon' }}</span>
                </div>

                <div class="store-btn store-google disabled-store">
                  <i class="fa-brands fa-google-play store-icon"></i>
                  <div class="store-text">
                    <span class="sub">{{ langService.isArabic() ? 'قريباً على' : 'COMING SOON ON' }}</span>
                    <span class="main">Google Play</span>
                  </div>
                  <span class="store-tag">{{ langService.isArabic() ? 'قريباً' : 'Coming Soon' }}</span>
                </div>
              </div>

              <div class="guarantee-row">
                <span>
                  <i class="fa-solid fa-shield-check text-mint"></i>
                  {{ langService.isArabic() ? '100% تتبع أساسي مجاني' : '100% Free Core Tracking' }}
                </span>
                <span>
                  <i class="fa-solid fa-lock text-mint"></i>
                  {{ langService.isArabic() ? 'بدون إعلانات وآمن تماماً' : 'Zero Ads & Privacy Safe' }}
                </span>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  `,
  styles: [
    `
      .cta-section {
        padding: 6rem 0;
        background: var(--bg-primary);
        position: relative;
      }

      .cta-card {
        position: relative;
        padding: 4.5rem 4rem;
        border-radius: 32px;
        overflow: hidden;
        border: 1px solid rgba(20, 184, 166, 0.3);
        background: linear-gradient(
          135deg,
          rgba(20, 25, 35, 0.95) 0%,
          rgba(11, 30, 32, 0.8) 100%
        );
      }

      .cta-glow {
        position: absolute;
        border-radius: 50%;
        filter: blur(90px);
        pointer-events: none;
      }

      .glow-1 {
        top: -20%;
        right: -10%;
        width: 400px;
        height: 400px;
        background: rgba(20, 184, 166, 0.25);
      }

      .glow-2 {
        bottom: -20%;
        left: -10%;
        width: 350px;
        height: 350px;
        background: rgba(45, 212, 191, 0.15);
      }

      .cta-grid {
        position: relative;
        z-index: 1;
        width: 100%;
        text-align: center;
      }

      .cta-text-side {
        width: 100%;
        display: flex;
        flex-direction: column;
        align-items: center;
        text-align: center;
      }

      .cta-text-side h2 {
        font-size: 2.75rem;
        margin-bottom: 1.25rem;
        line-height: 1.25;
        text-align: center;
      }

      .cta-text-side p {
        font-size: 1.15rem;
        color: var(--text-secondary);
        line-height: 1.7;
        margin: 0 auto 2rem auto;
        max-width: 850px;
        text-align: center;
      }

      /* Email Form */
      .pre-register-box {
        margin: 0 auto 2rem auto;
        width: 100%;
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 0.85rem;
      }

      .email-form {
        display: flex;
        gap: 0.8rem;
        max-width: 680px;
        width: 100%;
        flex-wrap: wrap;
        justify-content: center;
        margin: 0 auto;
      }

      .input-wrapper {
        position: relative;
        flex: 1;
        min-width: 280px;
      }

      .mail-icon {
        position: absolute;
        left: 1.2rem;
        top: 50%;
        transform: translateY(-50%);
        color: var(--text-muted);
        font-size: 1.1rem;
      }

      .email-input {
        width: 100%;
        background: rgba(10, 12, 20, 0.9);
        border: 1px solid rgba(255, 255, 255, 0.15);
        border-radius: 50px;
        padding: 0.9rem 1rem 0.9rem 3rem;
        color: #ffffff;
        font-size: 1rem;
        outline: none;
        transition: border-color 0.3s ease;
      }

      .email-input:focus {
        border-color: var(--accent-red);
        box-shadow: 0 0 15px rgba(20, 184, 166, 0.3);
      }

      .form-submit-btn {
        padding: 0.9rem 2.2rem;
        white-space: nowrap;
      }

      .form-submit-btn:disabled {
        opacity: 0.7;
        cursor: not-allowed;
      }

      .error-alert {
        max-width: 680px;
        width: 100%;
        background: rgba(239, 68, 68, 0.14);
        border: 1px solid rgba(239, 68, 68, 0.42);
        color: #fca5a5;
        padding: 0.8rem 1.2rem;
        border-radius: 14px;
        font-size: 0.92rem;
        font-weight: 600;
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 0.65rem;
      }

      .success-alert {
        background: rgba(45, 212, 191, 0.12);
        border: 1px solid rgba(45, 212, 191, 0.3);
        padding: 1.25rem 1.5rem;
        border-radius: 20px;
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 1rem;
        margin: 0 auto 2rem auto;
        max-width: 680px;
        text-align: center;
      }

      .success-icon {
        font-size: 2rem;
        color: var(--accent-mint);
        flex-shrink: 0;
      }

      .success-alert h4 {
        font-size: 1.1rem;
        color: #ffffff;
        margin-bottom: 0.25rem;
      }

      .success-alert p {
        font-size: 0.9rem;
        color: var(--text-secondary);
        margin: 0;
      }

      .ref-pill {
        margin-top: 0.75rem;
        display: inline-flex;
        align-items: center;
        gap: 0.5rem;
        padding: 0.35rem 0.85rem;
        border-radius: 10px;
        background: rgba(11, 14, 20, 0.65);
        border: 1px solid rgba(45, 212, 191, 0.35);
        font-size: 0.85rem;
      }

      .ref-lbl {
        color: var(--text-secondary);
        font-weight: 600;
      }

      .ref-code {
        color: #5eead4;
        font-weight: 800;
        letter-spacing: 0.5px;
      }

      /* Store Buttons */
      .cta-buttons {
        display: flex;
        gap: 1rem;
        margin: 0 auto 2rem auto;
        flex-wrap: wrap;
        justify-content: center;
      }

      .store-btn {
        display: flex;
        align-items: center;
        gap: 0.9rem;
        background: #141923;
        border: 1px solid rgba(255, 255, 255, 0.12);
        padding: 0.75rem 1.6rem;
        border-radius: 14px;
        color: #ffffff;
        transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
      }

      .disabled-store {
        opacity: 0.8;
        cursor: default;
      }

      .store-icon {
        font-size: 1.8rem;
      }

      .store-apple .store-icon {
        color: #ffffff;
      }
      .store-google .store-icon {
        color: #2dd4bf;
      }

      .store-text {
        display: flex;
        flex-direction: column;
      }
      .store-text .sub {
        font-size: 0.65rem;
        text-transform: uppercase;
        color: var(--accent-mint);
        font-weight: 700;
      }
      .store-text .main {
        font-size: 1rem;
        font-weight: 700;
        font-family: var(--font-heading);
      }
      .store-tag {
        font-size: 0.65rem;
        background: rgba(20, 184, 166, 0.2);
        color: var(--accent-red);
        padding: 0.2rem 0.5rem;
        border-radius: 6px;
        margin-inline-start: auto;
        font-weight: 700;
      }

      .guarantee-row {
        display: flex;
        gap: 1.8rem;
        font-size: 0.9rem;
        color: var(--text-primary);
        font-weight: 600;
        justify-content: center;
        margin: 0 auto;
      }

      .guarantee-row span {
        display: flex;
        align-items: center;
        gap: 0.5rem;
      }

      @media (max-width: 992px) {
        .cta-section {
          padding: 4rem 0;
        }
        .cta-card {
          padding: 2.5rem 1.75rem;
          border-radius: 24px;
        }
        .cta-text-side h2 {
          font-size: clamp(1.65rem, 5.5vw, 2.35rem);
        }
        .cta-text-side p {
          font-size: 1rem;
        }
        .cta-grid {
          text-align: center;
        }
        .email-form {
          margin: 0 auto;
          justify-content: center;
        }
        .cta-buttons {
          justify-content: center;
        }
        .guarantee-row {
          justify-content: center;
          flex-direction: column;
          align-items: center;
          gap: 0.75rem;
        }
      }

      @media (max-width: 576px) {
        .cta-card {
          padding: 2rem 1.25rem;
        }
        .input-wrapper {
          min-width: 0;
          width: 100%;
        }
        .form-submit-btn {
          width: 100%;
        }
        .cta-buttons {
          flex-direction: column;
          width: 100%;
        }
        .store-btn {
          width: 100%;
        }
      }
    `,
  ],
})
export class CtaBannerComponent {
  langService = inject(LanguageService);
  submitted = signal(false);
  isLoading = signal(false);
  errorKey = signal<CtaErrorKey | null>(null);
  referenceId = signal<string>('');
  emailValue = '';

  private async postPreRegister(
    url: string,
    email: string
  ): Promise<{ ok: boolean; status: number; data: any }> {
    const response = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email }),
    });
    const contentType = (response.headers.get('content-type') || '').toLowerCase();
    let data: any = null;
    if (contentType.includes('application/json')) {
      try {
        data = await response.json();
      } catch {
        data = null;
      }
    }
    return { ok: response.ok, status: response.status, data };
  }

  errorText = computed<string | null>(() => {
    const key = this.errorKey();
    if (!key) return null;
    const isAr = this.langService.isArabic();
    switch (key) {
      case 'invalid_email':
        return isAr ? 'يرجى إدخال بريد إلكتروني صحيح.' : 'Please enter a valid email address.';
      case 'too_many':
        return isAr
          ? 'محاولات كثيرة جداً، يرجى المحاولة مرة أخرى بعد 15 دقيقة.'
          : 'Too many attempts, please try again in 15 minutes.';
      case 'server':
        return isAr
          ? 'حدث خطأ في الخادم أثناء التسجيل. يرجى المحاولة مرة أخرى لاحقاً.'
          : 'Server error while saving your email. Please try again shortly.';
      case 'network':
        return isAr
          ? 'تعذر الاتصال بالخادم. يرجى التحقق من اتصالك بالإنترنت والمحاولة مرة أخرى.'
          : 'Unable to reach the server. Please check your internet connection and try again.';
      default:
        return isAr
          ? 'تعذر إكمال التسجيل حالياً. يرجى المحاولة مرة أخرى.'
          : 'Could not complete pre-registration. Please try again.';
    }
  });

  private mapErrorForStatus(status: number): CtaErrorKey {
    if (status === 400) return 'invalid_email';
    if (status === 429) return 'too_many';
    if (status >= 500) return 'server';
    return 'generic';
  }

  async onSubscribe(event: Event): Promise<void> {
    event.preventDefault();
    if (this.isLoading()) return;
    const cleanEmail = this.emailValue.trim().toLowerCase();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

    this.errorKey.set(null);

    if (!cleanEmail || cleanEmail.length > 254 || !emailPattern.test(cleanEmail)) {
      this.errorKey.set('invalid_email');
      return;
    }

    this.isLoading.set(true);

    const apiUrl = `${API_BASE_URL}/api/auth/pre-register`;
    const fallbackLocalUrl = `${LOCAL_DEV_API_BASE_URL}/api/auth/pre-register`;
    const isLocalOrigin =
      typeof window !== 'undefined' &&
      (window.location.hostname === 'localhost' ||
        window.location.hostname === '127.0.0.1');

    let result: { ok: boolean; status: number; data: any } | null = null;
    let networkFailed = false;

    try {
      result = await this.postPreRegister(apiUrl, cleanEmail);
    } catch {
      networkFailed = true;
    }

    // Try local backend fallback ONLY during local development when production API is unreachable
    if (networkFailed && isLocalOrigin) {
      try {
        result = await this.postPreRegister(fallbackLocalUrl, cleanEmail);
        networkFailed = false;
      } catch {
        networkFailed = true;
      }
    }

    this.isLoading.set(false);

    if (networkFailed || !result) {
      this.errorKey.set('network');
      return;
    }

    if (result.ok && result.data?.success) {
      this.referenceId.set(String(result.data.referenceId || ''));
      this.submitted.set(true);
      return;
    }

    this.errorKey.set(this.mapErrorForStatus(result.status));
  }
}
