import {
  Component,
  HostListener,
  OnDestroy,
  OnInit,
  computed,
  inject,
  signal,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink, ActivatedRoute } from '@angular/router';
import { AdminAuthService } from '../../../services/admin-auth.service';
import {
  AdminDataService,
  UserItem,
  SubscriptionItem,
  PreRegisterItem,
  DiscountCodeItem,
  ReferrerLeaderboardItem,
  PromoPlanType,
  PromoDurationType,
  PromoRewardType,
  PromoRedemptionItem,
  PromoAuditLogItem,
  AdminTransformationUserRow,
  AdminTransformationPhoto,
  AdminUserTransformationDetail,
} from '../../../services/admin-data.service';
import { LanguageService } from '../../../services/language.service';

type DashboardTab = 'overview' | 'users' | 'transformations' | 'subscriptions' | 'preregister' | 'discounts' | 'referrals' | 'analytics' | 'settings';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  template: `
    <div class="dashboard-root" [class.rtl]="langService.isArabic()">
      <!-- Ambient Glow Orbs -->
      <div class="glow-orb orb-red"></div>
      <div class="glow-orb orb-purple"></div>

      <!-- Toast Notification -->
      @if (toastMessage()) {
        <div
          class="dashboard-toast animate-slide-down"
          [class.toast-error]="toastType() === 'error'"
          [class.toast-warning]="toastType() === 'warning'"
          role="status"
        >
          <i
            class="fa-solid"
            [class.fa-circle-check]="toastType() === 'success'"
            [class.fa-triangle-exclamation]="toastType() !== 'success'"
          ></i>
          <span>{{ toastMessage() }}</span>
        </div>
      }

      <!-- Mobile Sidebar Backdrop -->
      <div
        class="sidebar-backdrop"
        [class.active]="isMobileSidebarOpen()"
        (click)="closeMobileSidebar()"
      ></div>

      <!-- ================= SIDEBAR ================= -->
      <aside class="dashboard-sidebar" [class.open]="isMobileSidebarOpen()">
        <!-- Sidebar Brand -->
        <div class="sidebar-brand">
          <a routerLink="/" class="brand-link">
            <div class="logo-box">
              <img
                src="./logo.png"
                alt="GetFit Logo"
                class="brand-img"
              />
            </div>
            <div class="brand-meta">
              <span class="brand-title">GET<span class="highlight">FIT</span></span>
              <span class="brand-tag">MISSION CONTROL</span>
            </div>
          </a>
          <button class="mobile-close-btn" (click)="closeMobileSidebar()">
            <i class="fa-solid fa-xmark"></i>
          </button>
        </div>

        <!-- System Status Indicator -->
        <div
          class="system-status-chip"
          [class.offline]="dataService.backendReachable() === false"
        >
          <span
            class="status-pulse"
            [class.offline]="dataService.backendReachable() === false"
          ></span>
          <span class="status-txt">
            @if (dataService.backendReachable() === false) {
              {{ langService.isArabic() ? 'الخادم غير متصل' : 'Backend Unreachable' }}
            } @else if (dataService.backendReachable() === null) {
              {{ langService.isArabic() ? 'جارِ المزامنة...' : 'Syncing Live Feed...' }}
            } @else {
              {{ langService.isArabic() ? 'النظام متصل • مباشر' : 'System Online • Live' }}
            }
          </span>
          <span class="version-tag">v2.4</span>
        </div>

        <!-- Navigation Menu -->
        <nav class="sidebar-nav">
          <div class="nav-section-label">
            {{ langService.isArabic() ? 'القائمة الرئيسية' : 'MAIN MENU' }}
          </div>

          <button
            class="nav-item"
            [class.active]="activeTab() === 'overview'"
            (click)="selectTab('overview')"
          >
            <i class="fa-solid fa-chart-pie nav-icon"></i>
            <span class="nav-label">{{ langService.isArabic() ? 'نظرة عامة' : 'Overview' }}</span>
            <span class="badge-dot red"></span>
          </button>

          <button
            class="nav-item"
            [class.active]="activeTab() === 'users'"
            (click)="selectTab('users')"
          >
            <i class="fa-solid fa-users nav-icon"></i>
            <span class="nav-label">{{ langService.isArabic() ? 'المستخدمين' : 'Users' }}</span>
            <span class="nav-count">{{ dataService.overview().totalUsers }}</span>
          </button>

          <button
            class="nav-item"
            [class.active]="activeTab() === 'transformations'"
            (click)="openTransformationsTab()"
          >
            <i class="fa-solid fa-images nav-icon"></i>
            <span class="nav-label">{{ langService.isArabic() ? 'المستخدمون والتحولات' : 'Users & Transformations' }}</span>
            <span class="nav-count active-sub">{{ dataService.transformationUsersTotal() }}</span>
          </button>

          <button
            class="nav-item"
            [class.active]="activeTab() === 'subscriptions'"
            (click)="selectTab('subscriptions')"
          >
            <i class="fa-solid fa-credit-card nav-icon"></i>
            <span class="nav-label">{{ langService.isArabic() ? 'الاشتراكات' : 'Subscriptions' }}</span>
            <span class="nav-count active-sub">{{ dataService.overview().activeSubscriptions }}</span>
          </button>

          <button
            class="nav-item"
            [class.active]="activeTab() === 'preregister'"
            (click)="selectTab('preregister')"
          >
            <i class="fa-solid fa-envelope-open-text nav-icon"></i>
            <span class="nav-label">{{ langService.isArabic() ? 'التسجيل المسبق' : 'Pre-Register' }}</span>
            <span class="nav-count highlight">{{ dataService.overview().totalPreRegisters }}</span>
          </button>

          <button
            class="nav-item"
            [class.active]="activeTab() === 'discounts'"
            (click)="selectTab('discounts')"
          >
            <i class="fa-solid fa-tags nav-icon"></i>
            <span class="nav-label">{{ langService.isArabic() ? 'أكواد الخصم' : 'Discount Codes' }}</span>
            <span class="nav-count gold">{{ dataService.promoPagination().total }}</span>
          </button>

          <button
            class="nav-item"
            [class.active]="activeTab() === 'referrals'"
            (click)="selectTab('referrals')"
          >
            <i class="fa-solid fa-share-nodes nav-icon"></i>
            <span class="nav-label">{{ langService.isArabic() ? 'شبكة الإحالات' : 'Referrals' }}</span>
          </button>

          <div class="nav-section-label" style="margin-top: 1.25rem;">
            {{ langService.isArabic() ? 'التقارير والإعدادات' : 'SYSTEM & ANALYTICS' }}
          </div>

          <button
            class="nav-item"
            [class.active]="activeTab() === 'analytics'"
            (click)="selectTab('analytics')"
          >
            <i class="fa-solid fa-chart-line nav-icon"></i>
            <span class="nav-label">{{ langService.isArabic() ? 'تحليلات النشاط' : 'Analytics' }}</span>
          </button>

          <button
            class="nav-item"
            [class.active]="activeTab() === 'settings'"
            (click)="selectTab('settings')"
          >
            <i class="fa-solid fa-sliders nav-icon"></i>
            <span class="nav-label">{{ langService.isArabic() ? 'إعدادات الأدمن' : 'Settings' }}</span>
          </button>
        </nav>

        <!-- Admin Profile & Logout Box -->
        <div class="sidebar-footer">
          <div class="admin-profile-card">
            <img
              [src]="authService.currentAdmin()?.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80'"
              alt="Admin Avatar"
              class="admin-thumb"
            />
            <div class="admin-info">
              <span class="admin-name">{{ authService.currentAdmin()?.name || 'Admin' }}</span>
              <span class="admin-role">{{ authService.currentAdmin()?.role || 'Super Admin' }}</span>
            </div>
            <button
              class="logout-icon-btn"
              (click)="onLogout()"
              [attr.title]="langService.isArabic() ? 'تسجيل الخروج' : 'Sign Out'"
            >
              <i class="fa-solid fa-arrow-right-from-bracket"></i>
            </button>
          </div>
        </div>
      </aside>

      <!-- ================= MAIN CONTENT WRAPPER ================= -->
      <main class="dashboard-main">
        <!-- Top Navbar -->
        <header class="dashboard-topbar">
          <div class="topbar-left">
            <button class="mobile-sidebar-toggle" (click)="toggleMobileSidebar()">
              <i class="fa-solid fa-bars-staggered"></i>
            </button>
            <div class="topbar-title-box">
              <h1 class="page-title">{{ getTabTitle() }}</h1>
              <span class="page-breadcrumbs">
                {{ langService.isArabic() ? 'إدارة GetFit' : 'GetFit Admin' }} / {{ getTabTitle() }}
              </span>
            </div>
          </div>

          <div class="topbar-right">
            <!-- Contextual Quick Search -->
            <div class="topbar-search">
              <i class="fa-solid fa-magnifying-glass search-icon"></i>
              <input
                type="text"
                [ngModel]="globalSearch()"
                (ngModelChange)="onGlobalSearchChange($event)"
                (keyup.enter)="onGlobalSearchEnter()"
                [placeholder]="getGlobalSearchPlaceholder()"
              />
            </div>

            <!-- Language Switcher -->
            <button
              class="topbar-action-btn lang-btn"
              (click)="langService.toggleLanguage()"
              [attr.title]="langService.isArabic() ? 'Switch to English' : 'التحويل للعربية'"
            >
              <i class="fa-solid fa-globe"></i>
              <span>{{ langService.isArabic() ? 'EN' : 'عربي' }}</span>
            </button>

            <!-- Visit Public Site -->
            <a
              routerLink="/"
              class="topbar-action-btn visit-btn"
              [attr.title]="langService.isArabic() ? 'زيارة الموقع الرئيسي' : 'View Public Landing'"
            >
              <i class="fa-solid fa-arrow-up-right-from-square"></i>
              <span class="desktop-only">{{ langService.isArabic() ? 'الموقع' : 'Live Site' }}</span>
            </a>

            <!-- Quick Refresh -->
            <button
              class="topbar-action-btn"
              (click)="refreshData()"
              [attr.title]="langService.isArabic() ? 'تحديث البيانات' : 'Refresh Data'"
            >
              <i class="fa-solid fa-rotate" [class.fa-spin]="isRefreshing()"></i>
            </button>
          </div>
        </header>

        <!-- Tab Content Body -->
        <div class="dashboard-body">

          <!-- ================= TAB 1: OVERVIEW ================= -->
          @if (activeTab() === 'overview') {
            <section class="tab-pane animate-fade-in">
              <!-- KPI Cards Row (100% Live MongoDB Data) -->
              @if (dataService.dashboardError()) {
                <div class="card glass-panel" style="margin-bottom: 1rem; border-color: rgba(239,68,68,0.45); color: #fca5a5;">
                  <i class="fa-solid fa-triangle-exclamation"></i>
                  {{ dataService.dashboardError() }}
                </div>
              }
              <div class="kpi-grid">
                <!-- Card 1: Total Users -->
                <div class="kpi-card">
                  <div class="kpi-header">
                    <span class="kpi-label">{{ langService.isArabic() ? 'إجمالي المستخدمين' : 'Total Users' }}</span>
                    <div class="kpi-icon-wrap red">
                      <i class="fa-solid fa-users"></i>
                    </div>
                  </div>
                  <div class="kpi-value-row">
                    <span class="kpi-number">{{ dataService.overview().totalUsers }}</span>
                    <span class="kpi-trend positive">
                      <i class="fa-solid fa-database"></i> {{ langService.isArabic() ? 'مباشر' : 'Live' }}
                    </span>
                  </div>
                  <div class="kpi-footer">
                    <span>
                      {{ langService.isArabic()
                        ? ('منهم ' + dataService.overview().activeThisMonth + ' مستخدم نشط خلال آخر 30 يوم')
                        : (dataService.overview().activeThisMonth + ' active in last 30 days') }}
                    </span>
                  </div>
                </div>

                <!-- Card 2: Active Subscriptions -->
                <div class="kpi-card">
                  <div class="kpi-header">
                    <span class="kpi-label">{{ langService.isArabic() ? 'الاشتراكات النشطة' : 'Active Subscriptions' }}</span>
                    <div class="kpi-icon-wrap cyan">
                      <i class="fa-solid fa-crown"></i>
                    </div>
                  </div>
                  <div class="kpi-value-row">
                    <span class="kpi-number">{{ dataService.overview().activeSubscriptions }}</span>
                    <span class="kpi-trend positive">
                      <i class="fa-solid fa-star"></i> {{ dataService.overview().goldSharePercent }}% Gold
                    </span>
                  </div>
                  <div class="kpi-footer">
                    <span>{{ langService.isArabic() ? 'اشتراكات مفعّلة حالياً في قاعدة البيانات' : 'Currently active paid/promo plans' }}</span>
                  </div>
                </div>

                <!-- Card 3: Monthly Revenue -->
                <div class="kpi-card">
                  <div class="kpi-header">
                    <span class="kpi-label">{{ langService.isArabic() ? 'إيرادات الشهر الحالي' : 'Monthly Revenue' }}</span>
                    <div class="kpi-icon-wrap gold">
                      <i class="fa-solid fa-sack-dollar"></i>
                    </div>
                  </div>
                  <div class="kpi-value-row">
                    <span class="kpi-number">{{ dataService.overview().monthlyRevenueEgp | number }} <span class="currency">EGP</span></span>
                  </div>
                  <div class="kpi-footer">
                    <span>
                      {{ langService.isArabic()
                        ? ('الإجمالي الكلي: ' + (dataService.overview().totalRevenueEgp | number) + ' جنيه')
                        : ('All-time total: ' + (dataService.overview().totalRevenueEgp | number) + ' EGP') }}
                    </span>
                  </div>
                </div>

                <!-- Card 4: Pre-Registrations -->
                <div class="kpi-card">
                  <div class="kpi-header">
                    <span class="kpi-label">{{ langService.isArabic() ? 'قائمة الوصول المبكر' : 'Pre-Registrations' }}</span>
                    <div class="kpi-icon-wrap purple">
                      <i class="fa-solid fa-rocket"></i>
                    </div>
                  </div>
                  <div class="kpi-value-row">
                    <span class="kpi-number">{{ dataService.overview().totalPreRegisters }}</span>
                    <span class="kpi-trend positive">
                      <i class="fa-solid fa-bolt"></i> +{{ dataService.overview().preRegistersThisWeek }}/wk
                    </span>
                  </div>
                  <div class="kpi-footer">
                    <span>{{ langService.isArabic() ? 'مسجلون فعلياً عبر الموقع' : 'Real leads saved in MongoDB' }}</span>
                  </div>
                </div>
              </div>

              <!-- Quick Actions & Revenue Growth Visual -->
              <div class="overview-grid-2">
                <!-- Revenue & Growth Visual Chart -->
                <div class="card glass-panel chart-card">
                  <div class="panel-header">
                    <div>
                      <h3 class="panel-title">{{ langService.isArabic() ? 'نمو الإيرادات (آخر 6 شهور)' : 'Revenue Growth (Last 6 Months)' }}</h3>
                      <p class="panel-sub">{{ langService.isArabic() ? 'إيرادات حقيقية من سجل المدفوعات بالجنيه المصري' : 'Real payment totals per month in EGP' }}</p>
                    </div>
                    <span class="tag-pill live-pill">
                      <span class="pulse-dot"></span> {{ langService.isArabic() ? 'مباشر' : 'Live Data' }}
                    </span>
                  </div>

                  <div class="bars-chart">
                    @for (bar of dataService.monthlyGrowth(); track bar.month) {
                      <div class="bar-col">
                        <div class="bar-track">
                          <div class="bar-fill" [style.height]="bar.percent + '%'" [class.highlight]="bar.isCurrent">
                            <span class="bar-tooltip">{{ bar.amount }} EGP</span>
                          </div>
                        </div>
                        <span class="bar-month">{{ bar.month }}</span>
                      </div>
                    }
                  </div>
                </div>

                <!-- Quick Admin Shortcuts -->
                <div class="card glass-panel shortcuts-card">
                  <div class="panel-header">
                    <h3 class="panel-title">{{ langService.isArabic() ? 'إجراءات سريعة' : 'Quick Actions' }}</h3>
                  </div>
                  <div class="shortcuts-list">
                    <button class="shortcut-btn" (click)="selectTab('discounts')">
                      <div class="shortcut-icon red">
                        <i class="fa-solid fa-plus"></i>
                      </div>
                      <div class="shortcut-text">
                        <strong>{{ langService.isArabic() ? 'إنشاء كود خصم جديد' : 'Create Discount Code' }}</strong>
                        <small>{{ langService.isArabic() ? 'أكواد 10% حتى 50%' : '10% to 50% promo coupons' }}</small>
                      </div>
                      <i class="fa-solid arrow-icon" [class.fa-chevron-right]="!langService.isArabic()" [class.fa-chevron-left]="langService.isArabic()"></i>
                    </button>

                    <button class="shortcut-btn" (click)="exportPreRegs()">
                      <div class="shortcut-icon purple">
                        <i class="fa-solid fa-file-export"></i>
                      </div>
                      <div class="shortcut-text">
                        <strong>{{ langService.isArabic() ? 'تصدير قائمة المسجلين (CSV)' : 'Export Pre-Registrations' }}</strong>
                        <small>{{ langService.isArabic() ? 'تحميل ملف إكسل لجهات الاتصال' : 'Download leads as CSV' }}</small>
                      </div>
                      <i class="fa-solid fa-download arrow-icon"></i>
                    </button>

                    <button class="shortcut-btn" (click)="selectTab('users')">
                      <div class="shortcut-icon cyan">
                        <i class="fa-solid fa-user-shield"></i>
                      </div>
                      <div class="shortcut-text">
                        <strong>{{ langService.isArabic() ? 'إدارة المشتركين النشطين' : 'Manage Subscribers' }}</strong>
                        <small>{{ langService.isArabic() ? 'متابعة المستخدمين والستريك والـ VIP' : 'Manage users, active streaks & VIP' }}</small>
                      </div>
                      <i class="fa-solid arrow-icon" [class.fa-chevron-right]="!langService.isArabic()" [class.fa-chevron-left]="langService.isArabic()"></i>
                    </button>

                    <button class="shortcut-btn" (click)="selectTab('settings')">
                      <div class="shortcut-icon gold">
                        <i class="fa-solid fa-shield-halved"></i>
                      </div>
                      <div class="shortcut-text">
                        <strong>{{ langService.isArabic() ? 'الأمان وإدارة الجلسات' : 'Security & Session Control' }}</strong>
                        <small>{{ langService.isArabic() ? 'زر طوارئ AI وإلغاء جلسات الإدارة' : 'AI kill switch & session revocation' }}</small>
                      </div>
                      <i class="fa-solid arrow-icon" [class.fa-chevron-right]="!langService.isArabic()" [class.fa-chevron-left]="langService.isArabic()"></i>
                    </button>
                  </div>
                </div>
              </div>

              <!-- Recent Activity & Subscriptions -->
              <div class="card glass-panel" style="margin-top: 1.5rem;">
                <div class="panel-header">
                  <div>
                    <h3 class="panel-title">{{ langService.isArabic() ? 'أحدث الاشتراكات والمعاملات' : 'Recent Subscriptions & Orders' }}</h3>
                    <p class="panel-sub">{{ langService.isArabic() ? 'آخر العمليات الناجحة عبر بوابة الدفع' : 'Latest completed transactions via Kashier' }}</p>
                  </div>
                  <button class="view-all-link" (click)="selectTab('subscriptions')">
                    {{ langService.isArabic() ? 'عرض كل الاشتراكات ←' : 'View All Subscriptions →' }}
                  </button>
                </div>

                <div class="table-responsive">
                  <table class="dash-table">
                    <thead>
                      <tr>
                        <th>{{ langService.isArabic() ? 'رقم الطلب' : 'Order ID' }}</th>
                        <th>{{ langService.isArabic() ? 'المشترك' : 'Subscriber' }}</th>
                        <th>{{ langService.isArabic() ? 'الباقة' : 'Plan' }}</th>
                        <th>{{ langService.isArabic() ? 'المبلغ' : 'Amount' }}</th>
                        <th>{{ langService.isArabic() ? 'بوابة الدفع' : 'Gateway' }}</th>
                        <th>{{ langService.isArabic() ? 'الحالة' : 'Status' }}</th>
                        <th>{{ langService.isArabic() ? 'تاريخ البدء' : 'Date' }}</th>
                      </tr>
                    </thead>
                    <tbody>
                      @for (sub of recentSubscriptions(); track sub.id) {
                        <tr>
                          <td><span class="code-badge">{{ sub.orderId }}</span></td>
                          <td>
                            <div class="user-cell">
                              @if (sub.userAvatar) {
                                <img [src]="sub.userAvatar" alt="User" class="avatar-sm" />
                              } @else {
                                <div class="avatar-sm" style="display:flex;align-items:center;justify-content:center;background:#14b8a6;color:#fff;font-weight:700;">
                                  {{ (sub.userName || '?').charAt(0).toUpperCase() }}
                                </div>
                              }
                              <div>
                                <div class="user-name">{{ sub.userName }}</div>
                                <div class="user-email">{{ sub.userEmail }}</div>
                              </div>
                            </div>
                          </td>
                          <td>
                            <span class="plan-badge" [class.gold]="sub.tier === 'Gold VIP'" [class.silver]="sub.tier === 'Silver'">
                              {{ sub.planName }}
                            </span>
                          </td>
                          <td>
                            <strong class="amount-val">
                              {{ sub.amountEgp + ' EGP' }}
                            </strong>
                          </td>
                          <td>
                            <span
                              class="gateway-pill"
                              [class.kashier]="sub.gateway === 'Kashier'"
                              [class.promo]="sub.gateway === 'Promo'"
                            >
                              <i
                                class="fa-solid"
                                [class.fa-credit-card]="sub.gateway !== 'Promo'"
                                [class.fa-ticket]="sub.gateway === 'Promo'"
                              ></i>
                              {{ sub.gateway }}
                            </span>
                          </td>
                          <td>
                            <span class="status-badge" [class.active]="sub.status === 'active'" [class.expired]="sub.status === 'expired'">
                              {{ formatStatusLabel(sub.status) }}
                            </span>
                          </td>
                          <td class="date-cell">{{ sub.startDate }}</td>
                        </tr>
                      } @empty {
                        <tr>
                          <td colspan="7" style="text-align:center; padding: 1.5rem; color: #94a3b8;">
                            {{ langService.isArabic() ? 'لا توجد اشتراكات مسجلة حتى الآن.' : 'No subscriptions recorded yet.' }}
                          </td>
                        </tr>
                      }
                    </tbody>
                  </table>
                </div>
              </div>
            </section>
          }

          <!-- ================= TAB 2: USERS MANAGEMENT ================= -->
          @if (activeTab() === 'users') {
            <section class="tab-pane animate-fade-in">
              <!-- Users Control Bar -->
              <div class="card glass-panel filter-panel">
                <div class="filter-row">
                  <div class="filter-search">
                    <i class="fa-solid fa-magnifying-glass"></i>
                    <input
                      type="text"
                      [ngModel]="globalSearch()"
                      (ngModelChange)="onGlobalSearchChange($event)"
                      [placeholder]="langService.isArabic() ? 'بحث بالاسم، الإيميل أو كود الإحالة...' : 'Search by name, email, or referral code...'"
                    />
                  </div>

                  <div class="filter-chips">
                    <button
                      class="filter-chip"
                      [class.active]="userFilterStatus() === 'all'"
                      (click)="userFilterStatus.set('all')"
                    >
                      {{ langService.isArabic() ? 'الكل' : 'All' }} ({{ dataService.users().length }})
                    </button>
                    <button
                      class="filter-chip"
                      [class.active]="userFilterStatus() === 'active'"
                      (click)="userFilterStatus.set('active')"
                    >
                      {{ langService.isArabic() ? 'مشتركون نشطون' : 'Active VIP' }}
                    </button>
                    <button
                      class="filter-chip"
                      [class.active]="userFilterStatus() === 'gold_streak'"
                      (click)="userFilterStatus.set('gold_streak')"
                    >
                      {{ langService.isArabic() ? 'ستريك 40% Gold' : '40% Gold Earners' }}
                    </button>
                    <button
                      class="filter-chip"
                      [class.active]="userFilterStatus() === 'banned'"
                      (click)="userFilterStatus.set('banned')"
                    >
                      {{ langService.isArabic() ? 'المحظورون' : 'Banned' }}
                    </button>
                  </div>
                </div>
              </div>

              <!-- Users Table -->
              <div class="card glass-panel" style="margin-top: 1.25rem;">
                <div class="panel-header">
                  <h3 class="panel-title">
                    {{ langService.isArabic() ? 'قائمة المشتركين والمستخدمين' : 'Subscribers & Members Registry' }}
                    <span class="counter-badge">({{ filteredUsers().length }})</span>
                  </h3>
                </div>

                <div class="table-responsive">
                  <table class="dash-table">
                    <thead>
                      <tr>
                        <th>{{ langService.isArabic() ? 'المستخدم' : 'User' }}</th>
                        <th>{{ langService.isArabic() ? 'طريقة الدخول' : 'Auth Method' }}</th>
                        <th>{{ langService.isArabic() ? 'حالة الاشتراك' : 'Subscription' }}</th>
                        <th>{{ langService.isArabic() ? 'الستريك اليومي' : 'Active Streak' }}</th>
                        <th>{{ langService.isArabic() ? 'كود الإحالة' : 'Referral Code' }}</th>
                        <th>{{ langService.isArabic() ? 'خصم 40% VIP' : '40% Gold Tier' }}</th>
                        <th>{{ langService.isArabic() ? 'تاريخ التسجيل' : 'Joined' }}</th>
                        <th>{{ langService.isArabic() ? 'الإجراءات' : 'Actions' }}</th>
                      </tr>
                    </thead>
                    <tbody>
                      @for (user of filteredUsers(); track user.id) {
                        <tr [class.banned-row]="user.isBanned">
                          <td>
                            <div class="user-cell">
                              @if (user.avatar) {
                                <img [src]="user.avatar" alt="Avatar" class="avatar-sm" />
                              } @else {
                                <div class="avatar-sm" style="display:flex;align-items:center;justify-content:center;background:#14b8a6;color:#fff;font-weight:700;">
                                  {{ (user.name || '?').charAt(0).toUpperCase() }}
                                </div>
                              }
                              <div>
                                <div class="user-name">
                                  {{ user.name }}
                                  @if (user.isBanned) {
                                    <span class="banned-tag">{{ langService.isArabic() ? 'محظور' : 'BANNED' }}</span>
                                  }
                                </div>
                                <div class="user-email">{{ user.email }}</div>
                              </div>
                            </div>
                          </td>
                          <td><span class="country-txt">{{ user.country }}</span></td>
                          <td>
                            <span
                              class="status-badge"
                              [class.active]="user.subscription.status === 'active'"
                              [class.expired]="user.subscription.status === 'expired'"
                              [class.free]="user.subscription.status === 'free'"
                            >
                              {{ user.subscription.planName }}
                            </span>
                          </td>
                          <td>
                            <div class="streak-badge">
                              <i class="fa-solid fa-fire fire-icon"></i>
                              <span>{{ user.consecutiveActiveDays }} {{ langService.isArabic() ? 'يوم' : 'days' }}</span>
                            </div>
                          </td>
                          <td>
                            <span
                              class="code-badge copyable"
                              (click)="copyToClipboard(user.referralCode, langService.isArabic() ? 'تم نسخ كود الإحالة!' : 'Referral code copied!')"
                            >
                              {{ user.referralCode }}
                              <i class="fa-solid fa-copy copy-icon"></i>
                            </span>
                          </td>
                          <td>
                            @if (user.referral50DiscountRedeemed) {
                              <span class="gold-unlocked-badge">
                                <i class="fa-solid fa-circle-check"></i>
                                {{ langService.isArabic() ? 'تم استخدام 40%' : '40% Redeemed' }}
                              </span>
                            } @else if (user.earned50PercentGoldDiscount) {
                              <span class="gold-unlocked-badge animate-pulse">
                                <i class="fa-solid fa-crown"></i>
                                {{ langService.isArabic() ? 'مفتوح 40%' : '40% UNLOCKED' }}
                              </span>
                            } @else {
                              <span class="gold-locked-badge">
                                <i class="fa-solid fa-lock"></i>
                                {{ langService.isArabic() ? 'مقفل' : 'Locked' }}
                              </span>
                            }
                          </td>
                          <td class="date-cell">{{ user.createdAt }}</td>
                          <td>
                            <div class="actions-row">
                              <button
                                class="action-btn"
                                [class.ban-btn]="!user.isBanned"
                                [class.unban-btn]="user.isBanned"
                                [disabled]="isBanningUser(user.id)"
                                (click)="toggleBan(user)"
                                [attr.title]="user.isBanned ? (langService.isArabic() ? 'إلغاء حظر المستخدم' : 'Unban User') : (langService.isArabic() ? 'حظر المستخدم' : 'Ban User')"
                              >
                                <i
                                  [class]="
                                    isBanningUser(user.id)
                                      ? 'fa-solid fa-spinner fa-spin'
                                      : user.isBanned
                                        ? 'fa-solid fa-user-check'
                                        : 'fa-solid fa-user-slash'
                                  "
                                ></i>
                                <span>{{ user.isBanned ? (langService.isArabic() ? 'إلغاء الحظر' : 'Unban') : (langService.isArabic() ? 'حظر' : 'Ban') }}</span>
                              </button>
                            </div>
                          </td>
                        </tr>
                      } @empty {
                        <tr>
                          <td colspan="8" style="text-align:center; padding: 1.5rem; color: #94a3b8;">
                            {{ langService.isArabic() ? 'لا يوجد مستخدمون مطابقون للبحث أو التصفية.' : 'No users match the current search or filter.' }}
                          </td>
                        </tr>
                      }
                    </tbody>
                  </table>
                </div>
              </div>
            </section>
          }

          <!-- ================= TAB 3: SUBSCRIPTIONS ================= -->
          @if (activeTab() === 'subscriptions') {
            <section class="tab-pane animate-fade-in">
              <!-- Subscriptions Summary Row (Real MongoDB Totals) -->
              <div class="kpi-grid" style="grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); margin-bottom: 1.5rem;">
                <div class="kpi-card">
                  <div class="kpi-header">
                    <span class="kpi-label">{{ langService.isArabic() ? 'إجمالي الإيرادات المسجلة (EGP)' : 'Total Recorded Volume (EGP)' }}</span>
                    <div class="kpi-icon-wrap red"><i class="fa-solid fa-credit-card"></i></div>
                  </div>
                  <div class="kpi-value-row">
                    <span class="kpi-number">{{ dataService.overview().totalRevenueEgp | number }} <small>EGP</small></span>
                  </div>
                </div>

                <div class="kpi-card">
                  <div class="kpi-header">
                    <span class="kpi-label">{{ langService.isArabic() ? 'نسبة باقات Gold VIP' : 'Gold VIP Share' }}</span>
                    <div class="kpi-icon-wrap cyan"><i class="fa-solid fa-star"></i></div>
                  </div>
                  <div class="kpi-value-row">
                    <span class="kpi-number">{{ dataService.overview().goldSharePercent }}%</span>
                  </div>
                </div>
              </div>

              <!-- Subscriptions Filter & Table -->
              <div class="card glass-panel">
                <div class="panel-header">
                  <div>
                    <h3 class="panel-title">{{ langService.isArabic() ? 'سجل الاشتراكات المالي' : 'Subscriptions & Billing Log' }}</h3>
                    <p class="panel-sub">{{ langService.isArabic() ? 'جميع عمليات الدفع والاشتراك الحالية والمنتهية' : 'All transaction records with payment gateway identifiers' }}</p>
                  </div>

                  <div class="gateway-filters">
                    <button
                      class="filter-chip"
                      [class.active]="subGatewayFilter() === 'all'"
                      (click)="subGatewayFilter.set('all')"
                    >
                      {{ langService.isArabic() ? 'كل الاشتراكات' : 'All' }}
                    </button>
                    <button
                      class="filter-chip"
                      [class.active]="subGatewayFilter() === 'Kashier'"
                      (click)="subGatewayFilter.set('Kashier')"
                    >
                      Kashier
                    </button>
                    <button
                      class="filter-chip"
                      [class.active]="subGatewayFilter() === 'Promo'"
                      (click)="subGatewayFilter.set('Promo')"
                    >
                      {{ langService.isArabic() ? 'أكواد الترويج (Promo)' : 'Promo' }}
                    </button>
                  </div>
                </div>

                <div class="table-responsive">
                  <table class="dash-table">
                    <thead>
                      <tr>
                        <th>{{ langService.isArabic() ? 'رقم الطلب' : 'Order ID' }}</th>
                        <th>{{ langService.isArabic() ? 'العميل' : 'Customer' }}</th>
                        <th>{{ langService.isArabic() ? 'الباقة' : 'Plan' }}</th>
                        <th>{{ langService.isArabic() ? 'القيمة' : 'Amount' }}</th>
                        <th>{{ langService.isArabic() ? 'وسيلة الدفع' : 'Payment Method' }}</th>
                        <th>{{ langService.isArabic() ? 'البوابة' : 'Gateway' }}</th>
                        <th>{{ langService.isArabic() ? 'الحالة' : 'Status' }}</th>
                        <th>{{ langService.isArabic() ? 'تاريخ الانتهاء' : 'Expires On' }}</th>
                      </tr>
                    </thead>
                    <tbody>
                      @for (sub of filteredSubscriptions(); track sub.id) {
                        <tr>
                          <td><span class="code-badge">{{ sub.orderId }}</span></td>
                          <td>
                            <div class="user-cell">
                              @if (sub.userAvatar) {
                                <img [src]="sub.userAvatar" alt="User" class="avatar-sm" />
                              } @else {
                                <div class="avatar-sm" style="display:flex;align-items:center;justify-content:center;background:#14b8a6;color:#fff;font-weight:700;">
                                  {{ (sub.userName || '?').charAt(0).toUpperCase() }}
                                </div>
                              }
                              <div>
                                <div class="user-name">{{ sub.userName }}</div>
                                <div class="user-email">{{ sub.userEmail }}</div>
                              </div>
                            </div>
                          </td>
                          <td>
                            <span class="plan-badge" [class.gold]="sub.tier === 'Gold VIP'" [class.silver]="sub.tier === 'Silver'">
                              {{ sub.planName }}
                            </span>
                          </td>
                          <td>
                            <strong class="amount-val">
                              {{ sub.amountEgp + ' EGP' }}
                            </strong>
                          </td>
                          <td><span class="method-tag">{{ sub.paymentMethod }}</span></td>
                          <td>
                            <span
                              class="gateway-pill"
                              [class.kashier]="sub.gateway === 'Kashier'"
                              [class.promo]="sub.gateway === 'Promo'"
                            >
                              <i
                                class="fa-solid"
                                [class.fa-credit-card]="sub.gateway !== 'Promo'"
                                [class.fa-ticket]="sub.gateway === 'Promo'"
                              ></i>
                              {{ sub.gateway }}
                            </span>
                          </td>
                          <td>
                            <span class="status-badge" [class.active]="sub.status === 'active'" [class.expired]="sub.status === 'expired'">
                              {{ formatStatusLabel(sub.status) }}
                            </span>
                          </td>
                          <td class="date-cell">{{ sub.expiresAt }}</td>
                        </tr>
                      } @empty {
                        <tr>
                          <td colspan="8" style="text-align:center; padding: 1.5rem; color: #94a3b8;">
                            {{ langService.isArabic() ? 'لا توجد اشتراكات مسجلة بعد.' : 'No subscriptions found in database.' }}
                          </td>
                        </tr>
                      }
                    </tbody>
                  </table>
                </div>
              </div>
            </section>
          }

          <!-- ================= TAB 4: PRE-REGISTRATIONS ================= -->
          @if (activeTab() === 'preregister') {
            <section class="tab-pane animate-fade-in">
              <div class="card glass-panel">
                <div class="panel-header">
                  <div>
                    <h3 class="panel-title">
                      {{ langService.isArabic() ? 'قائمة المسجلين للوصول المبكر' : 'Early Access Pre-Registrations' }}
                      <span class="counter-badge">({{ dataService.preRegisters().length }}{{ dataService.overview().totalPreRegisters > dataService.preRegisters().length ? ' / ' + dataService.overview().totalPreRegisters : '' }})</span>
                    </h3>
                    <p class="panel-sub">
                      {{ langService.isArabic() ? 'قائمة العملاء المحتملين المسجلين عبر اللاندنج بيج' : 'Verified leads collected from landing page forms' }}
                    </p>
                    @if (dataService.overview().totalPreRegisters > dataService.preRegisters().length) {
                      <p class="promo-alert-error" style="margin-top: 0.5rem;">
                        <i class="fa-solid fa-triangle-exclamation"></i>
                        <span>{{ langService.isArabic()
                          ? 'تنبيه: يتم عرض آخر ' + dataService.preRegisters().length + ' من إجمالي ' + dataService.overview().totalPreRegisters + ' تسجيل فقط. سيتضمن ملف CSV الصفوف المحملة فقط.'
                          : 'Showing only the latest ' + dataService.preRegisters().length + ' of ' + dataService.overview().totalPreRegisters + ' pre-registrations. CSV export will include loaded rows only.' }}</span>
                      </p>
                    }
                  </div>

                  <div class="panel-actions">
                    <button class="btn-primary export-btn" (click)="exportPreRegs()">
                      <i class="fa-solid fa-file-csv"></i>
                      <span>{{ langService.isArabic() ? 'تصدير كملف CSV' : 'Export CSV' }}</span>
                    </button>
                  </div>
                </div>

                <div class="table-responsive">
                  <table class="dash-table">
                    <thead>
                      <tr>
                        <th>#</th>
                        <th>{{ langService.isArabic() ? 'البريد الإلكتروني' : 'Email Address' }}</th>
                        <th>{{ langService.isArabic() ? 'كود المرجع' : 'Reference ID' }}</th>
                        <th>{{ langService.isArabic() ? 'المصدر' : 'Acquisition Source' }}</th>
                        <th>{{ langService.isArabic() ? 'تاريخ التسجيل' : 'Registered Date' }}</th>
                        <th>{{ langService.isArabic() ? 'حالة الإشعار' : 'Notification Status' }}</th>
                      </tr>
                    </thead>
                    <tbody>
                      @for (item of filteredPreRegisters(); track item.id; let idx = $index) {
                        <tr>
                          <td><span class="index-num">{{ idx + 1 }}</span></td>
                          <td>
                            <div class="email-cell">
                              <i class="fa-solid fa-envelope mail-icon"></i>
                              <strong class="email-txt">{{ item.email }}</strong>
                            </div>
                          </td>
                          <td>
                            <span
                              class="code-badge copyable"
                              (click)="copyToClipboard(item.referenceId, langService.isArabic() ? 'تم نسخ كود المرجع!' : 'Reference ID copied!')"
                            >
                              {{ item.referenceId }}
                              <i class="fa-solid fa-copy copy-icon"></i>
                            </span>
                          </td>
                          <td>
                            <span class="source-tag" [class.tiktok]="item.source.includes('TikTok')" [class.ig]="item.source.includes('Instagram')" [class.ads]="item.source.includes('Google')">
                              {{ item.source }}
                            </span>
                          </td>
                          <td class="date-cell">{{ item.createdAt }}</td>
                          <td>
                            <span class="notify-status ready">
                              <i class="fa-solid fa-check"></i> {{ langService.isArabic() ? 'جاهز للإرسال' : 'Queued for Launch' }}
                            </span>
                          </td>
                        </tr>
                      } @empty {
                        <tr>
                          <td colspan="6" style="text-align:center; padding: 1.5rem; color: #94a3b8;">
                            {{ langService.isArabic() ? 'لا توجد تسجيلات مطابقة.' : 'No pre-registrations match the current search.' }}
                          </td>
                        </tr>
                      }
                    </tbody>
                  </table>
                </div>
              </div>
            </section>
          }

          <!-- ================= TAB 5: DISCOUNT / PROMO CODES ================= -->
          @if (activeTab() === 'discounts') {
            <section class="tab-pane animate-fade-in">
              <!-- Create Promo Code Box -->
              <div class="card glass-panel create-code-card">
                <div class="panel-header">
                  <div>
                    <h3 class="panel-title">{{ langService.isArabic() ? 'إنشاء كود اشتراك أو خصم جديد' : 'Create Subscription Promo Code' }}</h3>
                    <p class="panel-sub">{{ langService.isArabic() ? 'حدد الباقة والمدة ونوع المكافأة وحد الاستخدام وتاريخ الانتهاء' : 'Configure plan tier, duration, reward type, redemption cap, and expiration' }}</p>
                  </div>
                  <button type="button" class="topbar-action-btn" (click)="dataService.fetchPromoCodes()">
                    <i class="fa-solid fa-rotate" [class.fa-spin]="dataService.promoLoading()"></i>
                    <span>{{ langService.isArabic() ? 'تحديث' : 'Sync' }}</span>
                  </button>
                </div>

                @if (dataService.promoError()) {
                  <div class="promo-alert-error">
                    <i class="fa-solid fa-triangle-exclamation"></i>
                    <span>{{ dataService.promoError() }}</span>
                  </div>
                }

                <div class="create-code-form">
                  <!-- Row 1: Plan Tier & Reward Type -->
                  <div class="promo-grid-3">
                    <!-- Plan Selector -->
                    <div class="form-field">
                      <label class="form-label">{{ langService.isArabic() ? 'الباقة المستهدفة:' : 'Subscription Plan:' }}</label>
                      <select [(ngModel)]="newPromoPlanType" class="dash-select">
                        <option value="silver">{{ langService.isArabic() ? 'الباقة الفضية (Silver)' : 'Silver Plan' }}</option>
                        <option value="gold">{{ langService.isArabic() ? 'الباقة الذهبية (Gold)' : 'Gold Plan' }}</option>
                        <option value="both">{{ langService.isArabic() ? 'الباقتان (Silver & Gold)' : 'Both (Silver & Gold)' }}</option>
                      </select>
                    </div>

                    <!-- Duration Selector -->
                    <div class="form-field">
                      <label class="form-label">
                        {{ newPromoRewardType === 'free'
                          ? (langService.isArabic() ? 'مدة الاشتراك:' : 'Subscription Duration:')
                          : (langService.isArabic() ? 'دورة الاشتراك المؤهلة:' : 'Eligible Billing Cycle:') }}
                      </label>
                      <select [(ngModel)]="newPromoDurationType" class="dash-select">
                        @for (opt of promoDurationOptions(newPromoRewardType); track opt.value) {
                          <option [value]="opt.value">{{ langService.isArabic() ? opt.ar : opt.en }}</option>
                        }
                      </select>
                      @if (newPromoRewardType !== 'free') {
                        <small class="form-hint">{{ langService.isArabic() ? 'خصم النسبة/المبلغ الثابت: اختر "كل دورات الفوترة" أو اقصر الكود على دورة فوترة واحدة.' : 'Percentage/fixed discounts: choose "All billing cycles" or lock the code to one billing cycle.' }}</small>
                      }
                    </div>

                    <!-- Reward Type Selector -->
                    <div class="form-field">
                      <label class="form-label">{{ langService.isArabic() ? 'نوع الكود:' : 'Reward Type:' }}</label>
                      <select
                        [ngModel]="newPromoRewardType"
                        (ngModelChange)="onNewRewardTypeChange($event)"
                        class="dash-select"
                      >
                        <option value="free">{{ langService.isArabic() ? 'اشتراك مجاني بالكامل (100%)' : 'Free Subscription (100% Off)' }}</option>
                        <option value="percentage">{{ langService.isArabic() ? 'نسبة خصم (%)' : 'Percentage Discount (%)' }}</option>
                        <option value="fixed">{{ langService.isArabic() ? 'خصم مبلغ ثابت (EGP)' : 'Fixed Discount (EGP)' }}</option>
                      </select>
                    </div>
                  </div>

                  <!-- Row 2: Custom Duration / Discount Value / Code / Limits / Expiry -->
                  <div class="promo-grid-4" style="margin-top: 1rem;">
                    <!-- Code String -->
                    <div class="form-field">
                      <label class="form-label">{{ langService.isArabic() ? 'رمز الكوبون (Code):' : 'Promo Code String:' }}</label>
                      <div class="input-with-action">
                        <input
                          type="text"
                          [(ngModel)]="newDiscountCode"
                          placeholder="e.g. GOLDVIP30"
                          class="uppercase-input"
                        />
                        <button type="button" class="generate-btn" (click)="generateRandomCode()">
                          <i class="fa-solid fa-wand-magic-sparkles"></i>
                          <span>{{ langService.isArabic() ? 'توليد' : 'Auto' }}</span>
                        </button>
                      </div>
                    </div>

                    <!-- Discount Value (shown when percentage or fixed) -->
                    @if (newPromoRewardType !== 'free') {
                      <div class="form-field">
                        <label class="form-label">
                          {{ newPromoRewardType === 'percentage'
                            ? (langService.isArabic() ? 'نسبة الخصم (%):' : 'Discount Percent (%):')
                            : (langService.isArabic() ? 'قيمة الخصم (EGP):' : 'Discount Amount (EGP):') }}
                        </label>
                        <input
                          type="number"
                          [(ngModel)]="newPromoDiscountValue"
                          [min]="1"
                          [max]="newPromoRewardType === 'percentage' ? 100 : 50000"
                          placeholder="25"
                        />
                      </div>
                    }

                    <!-- Custom Days (shown when durationType === 'custom') -->
                    @if (newPromoDurationType === 'custom') {
                      <div class="form-field">
                        <label class="form-label">{{ langService.isArabic() ? 'عدد الأيام المخصص:' : 'Custom Days (1–730):' }}</label>
                        <input
                          type="number"
                          [(ngModel)]="newPromoCustomDays"
                          min="1"
                          max="730"
                          placeholder="45"
                        />
                      </div>
                    }

                    <!-- Max Uses -->
                    <div class="form-field">
                      <label class="form-label">{{ langService.isArabic() ? 'الحد الأقصى للاستخدام:' : 'Max Redemptions:' }}</label>
                      <input
                        type="number"
                        [(ngModel)]="newDiscountMaxUses"
                        min="1"
                        max="1000000"
                        placeholder="100"
                      />
                    </div>

                    <!-- Expiry Date -->
                    <div class="form-field">
                      <label class="form-label">{{ langService.isArabic() ? 'تاريخ الانتهاء:' : 'Expiration Date:' }}</label>
                      <input type="date" [(ngModel)]="newDiscountExpiry" [min]="todayIsoDate" />
                    </div>
                  </div>

                  <div class="promo-submit-row">
                    <button class="btn-primary submit-code-btn" [disabled]="promoSaving()" (click)="onCreateDiscountCode()">
                      <i class="fa-solid fa-plus"></i>
                      <span>{{ promoSaving() ? (langService.isArabic() ? 'جاري الحفظ...' : 'Saving...') : (langService.isArabic() ? 'إنشاء وتفعيل الكود' : 'Create & Activate Promo Code') }}</span>
                    </button>
                  </div>
                </div>
              </div>

              <!-- Promo Codes Table -->
              <div class="card glass-panel" style="margin-top: 1.5rem;">
                <div class="panel-header">
                  <h3 class="panel-title">
                    {{ langService.isArabic() ? 'جميع أكواد الاشتراك والخصم' : 'All Subscription Promo Codes' }}
                    <span class="counter-badge">({{ dataService.discountCodes().length }} / {{ dataService.promoPagination().total }})</span>
                  </h3>
                  <label class="promo-personal-toggle" style="display:flex;align-items:center;gap:0.4rem;font-size:0.85rem;cursor:pointer;">
                    <input
                      type="checkbox"
                      [checked]="dataService.promoIncludePersonal()"
                      (change)="onTogglePersonalPromos($any($event.target).checked)"
                    />
                    <span>{{ langService.isArabic() ? 'تضمين أكواد GOLD30 الشخصية' : 'Include personal GOLD30 codes' }}</span>
                  </label>
                </div>

                @if (dataService.discountCodes().length === 0 && !dataService.promoLoading()) {
                  <div class="empty-promo-state">
                    <i class="fa-solid fa-ticket"></i>
                    <p>{{ langService.isArabic() ? 'لا توجد أكواد خصم مسجلة بعد. أنشئ أول كود من النموذج أعلاه.' : 'No promo codes created yet. Create your first code above.' }}</p>
                  </div>
                } @else {
                  <div class="table-responsive">
                    <table class="dash-table">
                      <thead>
                        <tr>
                          <th>{{ langService.isArabic() ? 'الكود' : 'Code' }}</th>
                          <th>{{ langService.isArabic() ? 'الباقة' : 'Plan' }}</th>
                          <th>{{ langService.isArabic() ? 'المكافأة / المدة' : 'Reward & Duration' }}</th>
                          <th>{{ langService.isArabic() ? 'الاستخدام' : 'Redemptions' }}</th>
                          <th>{{ langService.isArabic() ? 'تاريخ الانتهاء' : 'Expires' }}</th>
                          <th>{{ langService.isArabic() ? 'الحالة' : 'Status' }}</th>
                          <th>{{ langService.isArabic() ? 'الإجراءات' : 'Actions' }}</th>
                        </tr>
                      </thead>
                      <tbody>
                        @for (code of filteredDiscountCodes(); track code.id) {
                          <tr [class.inactive-row]="!code.isActive">
                            <td>
                              <span
                                class="code-badge copyable lg"
                                (click)="copyToClipboard(code.code, langService.isArabic() ? 'تم نسخ كود الخصم!' : 'Promo code copied!')"
                              >
                                <i class="fa-solid fa-tag"></i>
                                <strong>{{ code.code }}</strong>
                                <i class="fa-solid fa-copy copy-icon"></i>
                              </span>
                            </td>
                            <td>
                              <span class="plan-badge" [class.gold]="code.planType === 'gold'" [class.silver]="code.planType === 'silver'">
                                {{ code.planType.toUpperCase() }}
                              </span>
                            </td>
                            <td>
                              <span class="discount-pill" [class.fifty]="code.rewardType === 'free'" [class.thirty]="code.rewardType === 'percentage'">
                                @if (code.rewardType === 'free') {
                                  {{ langService.isArabic() ? 'مجاني' : 'FREE' }} • {{ code.durationLabel }}
                                } @else if (code.rewardType === 'percentage') {
                                  {{ code.discountValue }}% {{ langService.isArabic() ? 'خصم' : 'OFF' }} • {{ promoScopeLabel(code) }}
                                } @else {
                                  {{ code.discountValue }} EGP {{ langService.isArabic() ? 'خصم' : 'OFF' }} • {{ promoScopeLabel(code) }}
                                }
                              </span>
                            </td>
                            <td>
                              <div class="usage-progress-wrap">
                                <div class="usage-text">
                                  <strong>{{ code.redemptionCount }}</strong> / {{ code.maxRedemptions }}
                                </div>
                                <div class="progress-track">
                                  <div
                                    class="progress-fill"
                                    [style.width.%]="getUsagePercent(code)"
                                    [class.full]="code.redemptionCount >= code.maxRedemptions"
                                  ></div>
                                </div>
                              </div>
                            </td>
                            <td class="date-cell">{{ code.expiresAt || (langService.isArabic() ? 'بدون انتهاء' : 'No expiry') }}</td>
                            <td>
                              <label class="toggle-switch">
                                <input
                                  type="checkbox"
                                  [checked]="code.isActive"
                                  [disabled]="isTogglingPromo(code.id)"
                                  (click)="$event.preventDefault(); toggleCode(code.id)"
                                />
                                <span class="slider"></span>
                              </label>
                              <span class="toggle-label">
                                {{ code.isActive ? (langService.isArabic() ? 'نشط' : 'Active') : (langService.isArabic() ? 'معطل' : 'Disabled') }}
                              </span>
                            </td>
                            <td>
                              <div class="promo-actions-group">
                                <button
                                  type="button"
                                  class="promo-icon-btn history"
                                  (click)="openRedemptionHistory(code)"
                                  [attr.title]="langService.isArabic() ? 'سجل الاستخدام' : 'Redemption History'"
                                >
                                  <i class="fa-solid fa-clock-rotate-left"></i>
                                </button>
                                <button
                                  type="button"
                                  class="promo-icon-btn edit"
                                  (click)="openEditPromo(code)"
                                  [attr.title]="langService.isArabic() ? 'تعديل الإعدادات' : 'Edit Settings'"
                                >
                                  <i class="fa-solid fa-pen-to-square"></i>
                                </button>
                                <button
                                  type="button"
                                  class="delete-icon-btn"
                                  [disabled]="isDeletingPromo(code.id)"
                                  (click)="deleteCode(code)"
                                  [attr.title]="langService.isArabic() ? 'حذف / تعطيل الكود' : 'Delete / Deactivate'"
                                >
                                  <i
                                    [class]="
                                      isDeletingPromo(code.id)
                                        ? 'fa-solid fa-spinner fa-spin'
                                        : 'fa-solid fa-trash-can'
                                    "
                                  ></i>
                                </button>
                              </div>
                            </td>
                          </tr>
                        } @empty {
                          <tr>
                            <td colspan="7" style="text-align:center; padding: 1.5rem; color: #94a3b8;">
                              {{ langService.isArabic() ? 'لا توجد أكواد خصم مطابقة للبحث.' : 'No promo codes match the current search.' }}
                            </td>
                          </tr>
                        }
                      </tbody>
                    </table>
                  </div>
                  @if (dataService.promoPagination().totalPages > 1) {
                    <div class="promo-pagination" style="display:flex;align-items:center;justify-content:center;gap:1rem;padding:1rem;">
                      <button
                        type="button"
                        class="topbar-action-btn"
                        [disabled]="dataService.promoPagination().page <= 1 || dataService.promoLoading()"
                        (click)="loadPromoPage(dataService.promoPagination().page - 1)"
                      >
                        {{ langService.isArabic() ? 'السابق' : 'Prev' }}
                      </button>
                      <span>{{ dataService.promoPagination().page }} / {{ dataService.promoPagination().totalPages }}</span>
                      <button
                        type="button"
                        class="topbar-action-btn"
                        [disabled]="dataService.promoPagination().page >= dataService.promoPagination().totalPages || dataService.promoLoading()"
                        (click)="loadPromoPage(dataService.promoPagination().page + 1)"
                      >
                        {{ langService.isArabic() ? 'التالي' : 'Next' }}
                      </button>
                    </div>
                  }
                }
              </div>

              <!-- Edit Promo Modal -->
              @if (editingPromo()) {
                <div class="promo-modal-backdrop" (click)="closeEditPromo()">
                  <div class="promo-modal-card" (click)="$event.stopPropagation()">
                    <div class="panel-header">
                      <h3 class="panel-title">
                        {{ langService.isArabic() ? 'تعديل الكود:' : 'Edit Promo Code:' }}
                        <span class="highlight">{{ editingPromo()?.code }}</span>
                      </h3>
                      <button type="button" class="promo-icon-btn" (click)="closeEditPromo()">
                        <i class="fa-solid fa-xmark"></i>
                      </button>
                    </div>

                    <div class="promo-grid-2">
                      <div class="form-field">
                        <label class="form-label">{{ langService.isArabic() ? 'الباقة:' : 'Plan:' }}</label>
                        <select [(ngModel)]="editPromoPlanType" class="dash-select">
                          <option value="silver">{{ langService.isArabic() ? 'الفضية (Silver)' : 'Silver' }}</option>
                          <option value="gold">{{ langService.isArabic() ? 'الذهبية (Gold)' : 'Gold' }}</option>
                          <option value="both">{{ langService.isArabic() ? 'الباقتان (Both)' : 'Both' }}</option>
                        </select>
                      </div>
                      <div class="form-field">
                        <label class="form-label">
                          {{ editPromoRewardType === 'free'
                            ? (langService.isArabic() ? 'مدة الاشتراك:' : 'Subscription Duration:')
                            : (langService.isArabic() ? 'دورة الاشتراك المؤهلة:' : 'Eligible Billing Cycle:') }}
                        </label>
                        <select [(ngModel)]="editPromoDurationType" class="dash-select">
                          @for (opt of promoDurationOptions(editPromoRewardType); track opt.value) {
                            <option [value]="opt.value">{{ langService.isArabic() ? opt.ar : opt.en }}</option>
                          }
                        </select>
                      </div>
                      @if (editPromoDurationType === 'custom') {
                        <div class="form-field">
                          <label class="form-label">{{ langService.isArabic() ? 'أيام مخصصة (1–730):' : 'Custom Days (1–730):' }}</label>
                          <input type="number" [(ngModel)]="editPromoCustomDays" min="1" max="730" />
                        </div>
                      }
                      <div class="form-field">
                        <label class="form-label">{{ langService.isArabic() ? 'نوع المكافأة:' : 'Reward Type:' }}</label>
                        <select
                          [ngModel]="editPromoRewardType"
                          (ngModelChange)="onEditRewardTypeChange($event)"
                          class="dash-select"
                        >
                          <option value="free">{{ langService.isArabic() ? 'اشتراك مجاني (100%)' : 'Free Subscription' }}</option>
                          <option value="percentage">{{ langService.isArabic() ? 'نسبة مئوية (%)' : 'Percentage (%)' }}</option>
                          <option value="fixed">{{ langService.isArabic() ? 'مبلغ ثابت (EGP)' : 'Fixed (EGP)' }}</option>
                        </select>
                      </div>
                      @if (editPromoRewardType !== 'free') {
                        <div class="form-field">
                          <label class="form-label">
                            {{ editPromoRewardType === 'percentage'
                              ? (langService.isArabic() ? 'نسبة الخصم (%):' : 'Discount Percent (%):')
                              : (langService.isArabic() ? 'قيمة الخصم (EGP):' : 'Discount Value (EGP):') }}
                          </label>
                          <input
                            type="number"
                            [(ngModel)]="editPromoDiscountValue"
                            [min]="1"
                            [max]="editPromoRewardType === 'percentage' ? 100 : 50000"
                          />
                        </div>
                      }
                      <div class="form-field">
                        <label class="form-label">{{ langService.isArabic() ? 'الحد الأقصى:' : 'Max Redemptions:' }}</label>
                        <input type="number" [(ngModel)]="editPromoMaxUses" [min]="Math.max(1, editingPromo()?.redemptionCount || 0)" max="1000000" />
                      </div>
                      <div class="form-field">
                        <label class="form-label">{{ langService.isArabic() ? 'تاريخ الانتهاء:' : 'Expires At:' }}</label>
                        <input type="date" [(ngModel)]="editPromoExpiry" [min]="todayIsoDate" />
                      </div>
                    </div>

                    <div class="promo-modal-footer">
                      <button type="button" class="topbar-action-btn" (click)="closeEditPromo()">
                        {{ langService.isArabic() ? 'إلغاء' : 'Cancel' }}
                      </button>
                      <button type="button" class="btn-primary" [disabled]="promoSaving()" (click)="saveEditedPromo()">
                        {{ langService.isArabic() ? 'حفظ التغييرات' : 'Save Changes' }}
                      </button>
                    </div>
                  </div>
                </div>
              }

              <!-- Redemption History Modal -->
              @if (historyPromo()) {
                <div class="promo-modal-backdrop" (click)="closeRedemptionHistory()">
                  <div class="promo-modal-card wide" (click)="$event.stopPropagation()">
                    <div class="panel-header">
                      <div>
                        <h3 class="panel-title">
                          {{ langService.isArabic() ? 'سجل استخدام الكود:' : 'Redemption History:' }}
                          <span class="highlight">{{ historyPromo()?.code }}</span>
                        </h3>
                        <p class="panel-sub">
                          {{ historyPromo()?.redemptionCount }} / {{ historyPromo()?.maxRedemptions }}
                          {{ langService.isArabic() ? 'مرات استخدام' : 'total redemptions' }}
                        </p>
                      </div>
                      <button type="button" class="promo-icon-btn" (click)="closeRedemptionHistory()">
                        <i class="fa-solid fa-xmark"></i>
                      </button>
                    </div>

                    @if (historyLoading()) {
                      <p class="panel-sub">{{ langService.isArabic() ? 'جاري التحميل...' : 'Loading redemption history...' }}</p>
                    } @else if (historyRedemptions().length === 0) {
                      <div class="empty-promo-state">
                        <i class="fa-solid fa-users-slash"></i>
                        <p>{{ langService.isArabic() ? 'لم يقم أي مستخدم باستخدام هذا الكود بعد.' : 'No users have redeemed this promo code yet.' }}</p>
                      </div>
                    } @else {
                      <div class="table-responsive">
                        <table class="dash-table">
                          <thead>
                            <tr>
                              <th>{{ langService.isArabic() ? 'المستخدم' : 'User' }}</th>
                              <th>{{ langService.isArabic() ? 'الباقة' : 'Plan' }}</th>
                              <th>{{ langService.isArabic() ? 'المدة' : 'Duration' }}</th>
                              <th>{{ langService.isArabic() ? 'الخصم' : 'Discount' }}</th>
                              <th>{{ langService.isArabic() ? 'التاريخ' : 'Redeemed At' }}</th>
                            </tr>
                          </thead>
                          <tbody>
                            @for (r of historyRedemptions(); track r.id) {
                              <tr>
                                <td>
                                  <div class="user-name">{{ r.userName }}</div>
                                  <div class="user-email">{{ r.userEmail }}</div>
                                </td>
                                <td><span class="code-badge">{{ r.planApplied }}</span></td>
                                <td>{{ r.durationDays }}{{ langService.isArabic() ? ' يوم' : 'd' }}</td>
                                <td>{{ r.discountAppliedEgp }} EGP</td>
                                <td class="date-cell">{{ r.redeemedAt ? r.redeemedAt.split('T')[0] : '—' }}</td>
                              </tr>
                            }
                          </tbody>
                        </table>
                      </div>
                    }

                    @if (!historyLoading() && historyAuditLog().length > 0) {
                      <div class="promo-audit-section">
                        <h4 class="promo-audit-title">
                          <i class="fa-solid fa-clipboard-list"></i>
                          {{ langService.isArabic() ? 'سجل التعديلات والمراجعة (Audit Log)' : 'Admin Audit Trail' }}
                        </h4>
                        <div class="promo-audit-list">
                          @for (entry of historyAuditLog(); track entry.timestamp + entry.action) {
                            <div class="promo-audit-item">
                              <div>
                                <span class="code-badge">{{ entry.action }}</span>
                                <span class="audit-actor">
                                  {{ entry.actorName || entry.actorEmail }}
                                </span>
                                @if (entry.details) {
                                  <span class="audit-details">— {{ entry.details }}</span>
                                }
                              </div>
                              <span class="date-cell">{{ entry.timestamp ? entry.timestamp.split('T')[0] : '—' }}</span>
                            </div>
                          }
                        </div>
                      </div>
                    }
                  </div>
                </div>
              }
            </section>
          }

          <!-- ================= TAB 6: REFERRALS ================= -->
          @if (activeTab() === 'referrals') {
            <section class="tab-pane animate-fade-in">
              <!-- Referral System Concept Card -->
              <div class="card glass-panel concept-card">
                <div class="concept-icon-box">
                  <i class="fa-solid fa-trophy gold-trophy"></i>
                </div>
                <div class="concept-body">
                  <h3>{{ langService.isArabic() ? 'نظام الإحالات ومكافأة خصم 40% Gold VIP' : 'Referral & 40% Gold VIP Milestone Program' }}</h3>
                  <p>
                    {{ langService.isArabic()
                      ? 'عندما يدعو المشترك أصدقاءه، يحصل على خصم 40% لمرة واحدة على باقة Gold VIP فور إتمام 5 أصدقاء مدعوين لـ 7 أيام نشاط متتالية داخل التطبيق.'
                      : 'Subscribers refer friends and earn a one-time 40% Gold VIP discount once 5 invited friends each complete 7 consecutive active days in the app.' }}
                  </p>
                </div>
              </div>

              <!-- Referrers Leaderboard -->
              <div class="card glass-panel" style="margin-top: 1.5rem;">
                <div class="panel-header">
                  <div>
                    <h3 class="panel-title">{{ langService.isArabic() ? 'أفضل المحيلين (Leaderboard)' : 'Top Referral Champions' }}</h3>
                    <p class="panel-sub">{{ langService.isArabic() ? 'المستخدمون الأكثر دعوة وتأهيلاً للأصدقاء (7 أيام نشاط)' : 'Users with highest invited & 7-day qualified referral counts' }}</p>
                  </div>
                </div>

                <div class="table-responsive">
                  <table class="dash-table">
                    <thead>
                      <tr>
                        <th>{{ langService.isArabic() ? 'الترتيب' : 'Rank' }}</th>
                        <th>{{ langService.isArabic() ? 'المستخدم' : 'Champion' }}</th>
                        <th>{{ langService.isArabic() ? 'كود الإحالة' : 'Referral Code' }}</th>
                        <th>{{ langService.isArabic() ? 'الإحالات (المؤهلة / الإجمالي)' : 'Referrals (Qualified / Total)' }}</th>
                        <th>{{ langService.isArabic() ? 'حالة خصم 40% Gold' : '40% Gold Status' }}</th>
                        <th>{{ langService.isArabic() ? 'الخصم المستحق' : 'Earned Discount' }}</th>
                      </tr>
                    </thead>
                    <tbody>
                      @for (leader of filteredReferrerLeaderboard(); track leader.userId; let idx = $index) {
                        <tr>
                          <td>
                            <span class="rank-badge" [class.rank-1]="idx === 0" [class.rank-2]="idx === 1" [class.rank-3]="idx === 2">
                              @if (idx === 0) { 🥇 }
                              @else if (idx === 1) { 🥈 }
                              @else if (idx === 2) { 🥉 }
                              @else { #{{ idx + 1 }} }
                            </span>
                          </td>
                          <td>
                            <div class="user-cell">
                              @if (leader.avatar) {
                                <img [src]="leader.avatar" alt="Avatar" class="avatar-sm" />
                              } @else {
                                <div class="avatar-sm" style="display:flex;align-items:center;justify-content:center;background:#14b8a6;color:#fff;font-weight:700;">
                                  {{ (leader.name || '?').charAt(0).toUpperCase() }}
                                </div>
                              }
                              <div>
                                <div class="user-name">{{ leader.name }}</div>
                                <div class="user-email">{{ leader.email }}</div>
                              </div>
                            </div>
                          </td>
                          <td><span class="code-badge">{{ leader.referralCode }}</span></td>
                          <td>
                            <div class="referral-progress-cell">
                              <strong class="referred-count">
                                <i class="fa-solid fa-user-check"></i>
                                {{ leader.qualifiedReferred ?? 0 }} / 5 {{ langService.isArabic() ? 'مؤهل (7 أيام)' : 'qualified (7d)' }}
                              </strong>
                              <small class="user-email">
                                {{ leader.totalReferred }} {{ langService.isArabic() ? 'إجمالي المدعوين' : 'total invited' }}
                              </small>
                            </div>
                          </td>
                          <td>
                            @if (leader.redeemed50Percent) {
                              <span class="status-badge active">
                                <i class="fa-solid fa-circle-check"></i>
                                {{ langService.isArabic() ? 'تم استخدام خصم 40%' : '40% REDEEMED' }}
                              </span>
                            } @else if (leader.unlocked50Percent) {
                              <span class="gold-unlocked-badge">
                                <i class="fa-solid fa-crown"></i>
                                {{ langService.isArabic() ? 'مفتوح 40% (مرة واحدة)' : '40% UNLOCKED (1x)' }}
                              </span>
                            } @else {
                              <span class="gold-locked-badge">
                                <i class="fa-solid fa-hourglass-half"></i>
                                {{ langService.isArabic()
                                  ? ('متبقي ' + getRemainingQualified(leader) + ' مؤهلين')
                                  : (getRemainingQualified(leader) + ' more qualified to 40%') }}
                              </span>
                            }
                          </td>
                          <td>
                            <span class="discount-pill fifty">
                              @if (leader.redeemed50Percent) {
                                {{ langService.isArabic() ? 'خصم 40% (تم الاستخدام)' : '40% OFF (Redeemed)' }}
                              } @else {
                                {{ getReferrerDiscountPercent(leader) }}% {{ langService.isArabic() ? 'خصم' : 'OFF' }}
                              }
                            </span>
                          </td>
                        </tr>
                      } @empty {
                        <tr>
                          <td colspan="6" style="text-align:center; padding: 1.5rem; color: #94a3b8;">
                            {{ langService.isArabic() ? 'لا توجد إحالات مسجلة بعد.' : 'No referrals recorded yet.' }}
                          </td>
                        </tr>
                      }
                    </tbody>
                  </table>
                </div>
              </div>
            </section>
          }

          <!-- ================= TAB 7: ANALYTICS (100% REAL MONGODB METRICS) ================= -->
          @if (activeTab() === 'analytics') {
            <section class="tab-pane animate-fade-in">
              <div class="kpi-grid">
                <div class="kpi-card">
                  <div class="kpi-header">
                    <span class="kpi-label">{{ langService.isArabic() ? 'المستخدمون النشطون اليوم (DAU)' : 'Daily Active Users (DAU)' }}</span>
                    <div class="kpi-icon-wrap red"><i class="fa-solid fa-person-running"></i></div>
                  </div>
                  <div class="kpi-value-row">
                    <span class="kpi-number">{{ dataService.analytics().dauToday | number }}</span>
                    <span class="kpi-trend positive">
                      <i class="fa-solid fa-arrow-trend-up"></i>
                      {{ dataService.analytics().retentionPercent }}%
                      {{ langService.isArabic() ? 'نشط (30 يوم)' : '30d active' }}
                    </span>
                  </div>
                </div>

                <div class="kpi-card">
                  <div class="kpi-header">
                    <span class="kpi-label">{{ langService.isArabic() ? 'إجمالي الخطوات المسجلة اليوم' : 'Total Steps Tracked Today' }}</span>
                    <div class="kpi-icon-wrap cyan"><i class="fa-solid fa-shoe-prints"></i></div>
                  </div>
                  <div class="kpi-value-row">
                    <span class="kpi-number">{{ dataService.analytics().totalStepsToday | number }}</span>
                    <span class="kpi-trend positive"><i class="fa-solid fa-fire"></i> {{ langService.isArabic() ? 'اليوم' : 'Today' }}</span>
                  </div>
                </div>

                <div class="kpi-card">
                  <div class="kpi-header">
                    <span class="kpi-label">{{ langService.isArabic() ? 'الوجبات والمنتجات المحلّلة' : 'AI Meals & Products Scanned' }}</span>
                    <div class="kpi-icon-wrap gold"><i class="fa-solid fa-brain"></i></div>
                  </div>
                  <div class="kpi-value-row">
                    <span class="kpi-number">{{ dataService.analytics().totalMealsAnalyzed | number }}</span>
                    <span class="kpi-trend positive"><i class="fa-solid fa-camera"></i> {{ dataService.analytics().totalTransformationPhotos }} {{ langService.isArabic() ? 'صورة تحول' : 'photos' }}</span>
                  </div>
                </div>

                <div class="kpi-card">
                  <div class="kpi-header">
                    <span class="kpi-label">{{ langService.isArabic() ? 'أكواب المياه المسجلة اليوم' : 'Water Glasses Logged Today' }}</span>
                    <div class="kpi-icon-wrap purple"><i class="fa-solid fa-glass-water"></i></div>
                  </div>
                  <div class="kpi-value-row">
                    <span class="kpi-number">{{ dataService.analytics().totalWaterGlassesToday | number }}</span>
                    <span class="kpi-trend positive">{{ dataService.analytics().totalWaterMlToday | number }} ml</span>
                  </div>
                </div>
              </div>

              <!-- Real Auth & Training Preferences Breakdown -->
              <div class="card glass-panel" style="margin-top: 1.5rem;">
                <div class="panel-header">
                  <div>
                    <h3 class="panel-title">{{ langService.isArabic() ? 'توزيع طرق تسجيل الدخول ومكان التمرين' : 'Sign-In Methods & Training Preferences' }}</h3>
                    <p class="panel-sub">{{ langService.isArabic() ? 'إحصائيات حقيقية من حسابات المستخدمين في MongoDB' : 'Real breakdown computed directly from registered MongoDB users' }}</p>
                  </div>
                </div>

                <div class="platform-grid">
                  <div class="platform-item">
                    <div class="platform-header">
                      <div class="platform-icon android">
                        <i class="fa-brands fa-google"></i>
                        {{ langService.isArabic() ? 'تسجيل دخول Google' : 'Google Sign-In' }} ({{ dataService.analytics().authProviders.googleCount }})
                      </div>
                      <strong>{{ dataService.analytics().authProviders.googlePercent }}%</strong>
                    </div>
                    <div class="progress-track"><div class="progress-fill cyan-fill" [style.width.%]="dataService.analytics().authProviders.googlePercent"></div></div>
                  </div>

                  <div class="platform-item">
                    <div class="platform-header">
                      <div class="platform-icon fb">
                        <i class="fa-brands fa-facebook"></i>
                        {{ langService.isArabic() ? 'تسجيل دخول Facebook' : 'Facebook Login' }} ({{ dataService.analytics().authProviders.facebookCount }})
                      </div>
                      <strong>{{ dataService.analytics().authProviders.facebookPercent }}%</strong>
                    </div>
                    <div class="progress-track"><div class="progress-fill blue-fill" [style.width.%]="dataService.analytics().authProviders.facebookPercent"></div></div>
                  </div>

                  <div class="platform-item">
                    <div class="platform-header">
                      <div class="platform-icon apple">
                        <i class="fa-solid fa-envelope"></i>
                        {{ langService.isArabic() ? 'البريد وكلمة المرور' : 'Email & Password' }} ({{ dataService.analytics().authProviders.emailCount }})
                      </div>
                      <strong>{{ dataService.analytics().authProviders.emailPercent }}%</strong>
                    </div>
                    <div class="progress-track"><div class="progress-fill" [style.width.%]="dataService.analytics().authProviders.emailPercent"></div></div>
                  </div>

                  <div class="platform-item">
                    <div class="platform-header">
                      <div class="platform-icon eg"><i class="fa-solid fa-dumbbell"></i> {{ langService.isArabic() ? 'تمرين الجيم' : 'Gym Training' }} ({{ dataService.analytics().workoutLocations.gymCount }})</div>
                      <strong>{{ dataService.analytics().workoutLocations.gymPercent }}%</strong>
                    </div>
                    <div class="progress-track"><div class="progress-fill gold-fill" [style.width.%]="dataService.analytics().workoutLocations.gymPercent"></div></div>
                  </div>

                  <div class="platform-item">
                    <div class="platform-header">
                      <div class="platform-icon global"><i class="fa-solid fa-house"></i> {{ langService.isArabic() ? 'تمرين منزلي' : 'Train at Home' }} ({{ dataService.analytics().workoutLocations.homeCount }})</div>
                      <strong>{{ dataService.analytics().workoutLocations.homePercent }}%</strong>
                    </div>
                    <div class="progress-track"><div class="progress-fill purple-fill" [style.width.%]="dataService.analytics().workoutLocations.homePercent"></div></div>
                  </div>
                </div>
              </div>
            </section>
          }

          <!-- ================= TAB 8: SETTINGS ================= -->
          @if (activeTab() === 'settings') {
            <section class="tab-pane animate-fade-in">
              <!-- Emergency AI Kill Switch Card -->
              <div class="card glass-panel" style="margin-bottom: 1.5rem; border: 1px solid rgba(239,68,68,0.4);">
                <div class="panel-header">
                  <div>
                    <h3 class="panel-title" style="display:flex;align-items:center;gap:0.5rem;">
                      <i class="fa-solid fa-power-off" [style.color]="dataService.aiKillSwitch().enabled ? '#14b8a6' : '#ef4444'"></i>
                      {{ langService.isArabic() ? 'زر إيقاف الطوارئ للذكاء الاصطناعي (AI Kill Switch)' : 'Emergency AI Kill Switch' }}
                    </h3>
                    <p class="panel-sub">
                      {{ langService.isArabic()
                        ? 'إيقاف فوري لجميع طلبات Gemini AI في حالات الطوارئ أو سحب الكوته الزائد بدون تحديث التطبيق. بحث الباركود والقاعدة المحلية يظلان يعملان.'
                        : 'Immediately disable all backend Gemini AI calls during quota spikes or incidents without an app release. Barcode lookup & local DB stay active.' }}
                    </p>
                  </div>
                  <span
                    class="status-badge"
                    [class.active]="dataService.aiKillSwitch().enabled"
                    [class.expired]="!dataService.aiKillSwitch().enabled"
                  >
                    {{ dataService.aiKillSwitch().enabled
                      ? (langService.isArabic() ? 'مُفعّل (AI ON)' : 'AI ENABLED')
                      : (langService.isArabic() ? 'متوقف (KILL SWITCH ON)' : 'AI DISABLED') }}
                  </span>
                </div>

                @if (dataService.aiKillSwitch().envHardKilled) {
                  <div class="env-hard-kill-banner" role="alert">
                    <i class="fa-solid fa-triangle-exclamation"></i>
                    <div>
                      <strong>
                        {{ langService.isArabic()
                          ? 'التعطيل الإجباري من بيئة الخادم نشط (AI_KILL_SWITCH=true)'
                          : 'Server Environment Hard Override Active (AI_KILL_SWITCH=true)' }}
                      </strong>
                      <p>
                        {{ langService.isArabic()
                          ? 'المتغير البيئي AI_KILL_SWITCH=true مفعّل حالياً في إعدادات Vercel، مما يقفل زر التحكم هنا. لإعادة تشغيل الذكاء الاصطناعي، يرجى إزالة المتغير AI_KILL_SWITCH أو ضبطه على false في لوحة Vercel ثم إعادة النشر.'
                          : 'AI_KILL_SWITCH=true is currently set in Vercel server environment variables, which locks this dashboard toggle. Unset AI_KILL_SWITCH (or set it to false) on Vercel and redeploy to re-enable AI.' }}
                      </p>
                    </div>
                  </div>
                }

                <div style="display:flex;flex-wrap:wrap;gap:0.75rem;align-items:center;margin-top:0.75rem;">
                  <input
                    type="text"
                    [(ngModel)]="aiKillSwitchReason"
                    [disabled]="dataService.aiKillSwitch().envHardKilled"
                    [placeholder]="langService.isArabic() ? 'سبب الإيقاف / التفعيل (اختياري)...' : 'Reason for toggle (optional, logged to audit trail)...'"
                    style="flex:1;min-width:220px;padding:0.65rem 0.9rem;border-radius:10px;background:#0b0e14;border:1px solid rgba(255,255,255,0.12);color:#fff;"
                  />
                  <button
                    class="btn-primary"
                    [disabled]="dataService.aiKillSwitchLoading() || dataService.aiKillSwitch().envHardKilled"
                    [style.background]="dataService.aiKillSwitch().enabled ? '#ef4444' : '#14b8a6'"
                    (click)="onToggleAiKillSwitch()"
                  >
                    <i class="fa-solid" [class.fa-ban]="dataService.aiKillSwitch().enabled" [class.fa-play]="!dataService.aiKillSwitch().enabled"></i>
                    <span>
                      {{ dataService.aiKillSwitch().enabled
                        ? (langService.isArabic() ? 'إيقاف الذكاء الاصطناعي فوراً' : 'Disable AI Immediately')
                        : (langService.isArabic() ? 'إعادة تشغيل الذكاء الاصطناعي' : 'Re-enable AI') }}
                    </span>
                  </button>
                </div>

                @if (dataService.aiKillSwitch().auditLog.length > 0) {
                  <div style="margin-top:1rem;padding-top:0.75rem;border-top:1px solid rgba(255,255,255,0.08);">
                    <div style="font-size:0.8rem;color:#94a3b8;margin-bottom:0.4rem;font-weight:600;">
                      {{ langService.isArabic() ? 'سجل تغييرات زر الطوارئ (Audit Log):' : 'Kill Switch Audit Log:' }}
                    </div>
                    @for (log of dataService.aiKillSwitch().auditLog.slice(0, 5); track log.timestamp) {
                      <div style="font-size:0.78rem;color:#cbd5e1;padding:0.25rem 0;display:flex;justify-content:space-between;gap:0.75rem;">
                        <span>
                          <strong>
                            {{ log.newValue
                              ? (langService.isArabic() ? 'تم التفعيل' : 'ENABLED')
                              : (langService.isArabic() ? 'تم الإيقاف' : 'DISABLED') }}
                          </strong>
                          {{ langService.isArabic() ? 'بواسطة' : 'by' }} {{ log.changedBy }}
                          @if (log.reason) { — "{{ log.reason }}" }
                        </span>
                        <span style="color:#64748b;">{{ log.timestamp.split('T')[0] }}</span>
                      </div>
                    }
                  </div>
                }
              </div>

              <div class="settings-grid">
                <!-- Admin Credentials & Session Revocation Box -->
                <div class="card glass-panel">
                  <div class="panel-header">
                    <div>
                      <h3 class="panel-title">
                        <i class="fa-solid fa-shield-halved" style="color: #14b8a6;"></i>
                        {{ langService.isArabic() ? 'أمان الإدارة وإلغاء الجلسات' : 'Admin Credentials & Session Security' }}
                      </h3>
                      <p class="panel-sub">
                        {{ langService.isArabic()
                          ? 'إدارة صلاحيات الدخول إلى /admin/login وإنهاء جميع جلسات الأدمن النشطة'
                          : 'Credential rotation policy for /admin/login and global session revocation' }}
                      </p>
                    </div>
                  </div>

                  <div class="security-notice-box">
                    <i class="fa-solid fa-key"></i>
                    <div>
                      <strong>
                        {{ langService.isArabic()
                          ? 'تدوير كلمة المرور يتم عبر الخادم فقط'
                          : 'Server-Managed Master Credentials' }}
                      </strong>
                      <p>
                        {{ langService.isArabic()
                          ? 'لأسباب أمنية، لا يمكن تغيير كلمة مرور الإدارة من المتصفح. لتحديث كلمة المرور، قم بتوليد bcrypt hash جديد وتحديث المتغير البيئي ADMIN_PASSWORD_HASH على لوحة Vercel ثم إعادة النشر.'
                          : 'For security, master admin credentials cannot be edited from the browser. Rotate credentials by updating the ADMIN_PASSWORD_HASH environment variable in Vercel and redeploying.' }}
                      </p>
                    </div>
                  </div>

                  <div class="session-revoke-box">
                    @if (revokeSessionsWarning()) {
                      <div class="promo-alert-error" role="alert" style="margin-bottom: 0.9rem;">
                        <i class="fa-solid fa-triangle-exclamation"></i>
                        <span>
                          {{ langService.isArabic()
                            ? 'تحذير: تعذر إلغاء جلسات الإدارة البعيدة على الخادم (خطأ خادم أو اتصال أو تجاوز حد الطلبات). ما زالت الجلسات الأخرى صالحة — يرجى المحاولة مرة أخرى.'
                            : 'Warning: Remote admin sessions were NOT revoked due to a server, rate-limit, or network error. Other active sessions remain valid — please retry.' }}
                        </span>
                      </div>
                    }
                    <p class="panel-sub" style="margin: 0 0 0.9rem;">
                      {{ langService.isArabic()
                        ? 'يؤدي الزر التالي إلى استدعاء POST /api/auth/admin-logout لرفع رقم إصدار توكن الإدارة وإبطال جميع جلسات لوحة التحكم النشطة فوراً على كل الأجهزة.'
                        : 'Calls POST /api/auth/admin-logout to increment the admin token version and immediately invalidate every active admin session across all devices.' }}
                    </p>
                    <button
                      type="button"
                      class="btn-primary revoke-sessions-btn"
                      [disabled]="revokingSessions()"
                      (click)="onRevokeAllSessions()"
                    >
                      <i
                        class="fa-solid"
                        [class.fa-spinner]="revokingSessions()"
                        [class.fa-spin]="revokingSessions()"
                        [class.fa-right-from-bracket]="!revokingSessions()"
                      ></i>
                      <span>
                        {{ langService.isArabic()
                          ? 'إلغاء جميع جلسات الإدارة (تسجيل الخروج من كل الأجهزة)'
                          : 'Revoke All Admin Sessions (Logout Everywhere)' }}
                      </span>
                    </button>
                  </div>
                </div>

                <!-- Live System Diagnostics -->
                <div class="card glass-panel">
                  <div class="panel-header">
                    <div>
                      <h3 class="panel-title">{{ langService.isArabic() ? 'حالة المنظومة والأنظمة المتصلة' : 'Live System Diagnostics' }}</h3>
                      <p class="panel-sub">{{ langService.isArabic() ? 'حالة الاتصال الحقيقية بالسيرفر وزر طوارئ الذكاء الاصطناعي' : 'Live backend reachability and AI feature flag state' }}</p>
                    </div>
                  </div>

                  <div class="diagnostics-list">
                    <div class="diag-item">
                      <div class="diag-left">
                        <span
                          class="diag-dot"
                          [class.online]="dataService.backendReachable() === true && !dataService.dashboardError()"
                          [class.offline]="dataService.backendReachable() === false || !!dataService.dashboardError()"
                          [class.pending]="dataService.backendReachable() === null"
                        ></span>
                        <div>
                          <strong>{{ langService.isArabic() ? 'خادم API وقاعدة بيانات MongoDB' : 'Backend API & MongoDB Cluster' }}</strong>
                          <small>
                            @if (dataService.backendReachable() === true && !dataService.dashboardError()) {
                              {{ langService.isArabic() ? 'متصل بواجهة Vercel API وقاعدة البيانات' : 'Connected to Vercel API & MongoDB' }}
                            } @else if (dataService.backendReachable() === false || dataService.dashboardError()) {
                              {{ dataService.dashboardError() || (langService.isArabic() ? 'تعذر الوصول إلى الخادم' : 'Unable to reach backend API') }}
                            } @else {
                              {{ langService.isArabic() ? 'جارِ التحقق من الاتصال...' : 'Checking API reachability...' }}
                            }
                          </small>
                        </div>
                      </div>
                      <span
                        class="status-badge"
                        [class.active]="dataService.backendReachable() === true && !dataService.dashboardError()"
                        [class.expired]="dataService.backendReachable() === false || !!dataService.dashboardError()"
                        [class.free]="dataService.backendReachable() === null"
                      >
                        @if (dataService.backendReachable() === true && !dataService.dashboardError()) {
                          {{ langService.isArabic() ? 'متصل' : 'CONNECTED' }}
                        } @else if (dataService.backendReachable() === false || dataService.dashboardError()) {
                          {{ langService.isArabic() ? 'غير متصل' : 'UNREACHABLE' }}
                        } @else {
                          {{ langService.isArabic() ? 'فحص...' : 'CHECKING' }}
                        }
                      </span>
                    </div>

                    <div class="diag-item">
                      <div class="diag-left">
                        <span
                          class="diag-dot"
                          [class.online]="dataService.aiKillSwitch().enabled"
                          [class.offline]="!dataService.aiKillSwitch().enabled"
                        ></span>
                        <div>
                          <strong>{{ langService.isArabic() ? 'محرك Gemini AI وتحليل الوجبات' : 'Gemini AI Vision & Plan Engine' }}</strong>
                          <small>
                            @if (dataService.aiKillSwitch().enabled) {
                              {{ langService.isArabic() ? 'توليد الخطط وتحليل الوجبات يعمل بشكل مباشر' : 'Live meal analysis & AI plan generation active' }}
                            } @else if (dataService.aiKillSwitch().envHardKilled) {
                              {{ langService.isArabic() ? 'موقوف إجبارياً عبر AI_KILL_SWITCH=true في بيئة Vercel' : 'Hard-disabled via AI_KILL_SWITCH=true on Vercel' }}
                            } @else {
                              {{ langService.isArabic() ? 'تم إيقاف طلبات الذكاء الاصطناعي عبر زر الطوارئ' : 'All AI endpoints paused via Emergency Kill Switch' }}
                            }
                          </small>
                        </div>
                      </div>
                      <span
                        class="status-badge"
                        [class.active]="dataService.aiKillSwitch().enabled"
                        [class.expired]="!dataService.aiKillSwitch().enabled"
                      >
                        {{ dataService.aiKillSwitch().enabled
                          ? (langService.isArabic() ? 'نشط' : 'ENABLED')
                          : (langService.isArabic() ? 'متوقف (زر الطوارئ)' : 'DISABLED (KILL SWITCH)') }}
                      </span>
                    </div>

                    <div class="diag-item">
                      <div class="diag-left">
                        <span
                          class="diag-dot"
                          [class.online]="dataService.backendReachable() === true"
                          [class.offline]="dataService.backendReachable() === false"
                          [class.pending]="dataService.backendReachable() === null"
                        ></span>
                        <div>
                          <strong>{{ langService.isArabic() ? 'بوابة الدفع Kashier' : 'Kashier Payment Gateway' }}</strong>
                          <small>{{ langService.isArabic() ? 'التحقق عبر توقيع HMAC SHA-256 للويب هوك' : 'HMAC SHA-256 Webhook Verification Configured' }}</small>
                        </div>
                      </div>
                      <span
                        class="status-badge"
                        [class.active]="dataService.backendReachable() === true"
                        [class.expired]="dataService.backendReachable() === false"
                        [class.free]="dataService.backendReachable() === null"
                      >
                        {{ dataService.backendReachable() === false
                          ? (langService.isArabic() ? 'غير متصل' : 'UNREACHABLE')
                          : (langService.isArabic() ? 'مُعدّ' : 'CONFIGURED') }}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          }

          <!-- ================= TAB: USERS & TRANSFORMATIONS ================= -->
          @if (activeTab() === 'transformations') {
            <section class="tab-pane animate-fade-in">
              <div class="card glass-panel">
                <div class="panel-header" style="flex-wrap: wrap; gap: 1rem;">
                  <div>
                    <h3 class="panel-title">
                      <i class="fa-solid fa-images text-mint"></i>
                      {{ langService.isArabic() ? 'المستخدمون وصور التحول (مراجعة يدوية)' : 'Users & Transformations (Manual Review)' }}
                    </h3>
                    <p class="panel-sub">
                      {{ langService.isArabic()
                          ? 'استعراض جميع المستخدمين المسجلين وصور التحول الخاصة بهم من قاعدة البيانات مباشرة.'
                          : 'Inspect registered users and their chronological Before / Progress / After photos directly from MongoDB.' }}
                    </p>
                  </div>
                  <div class="tr-toolbar">
                    <input
                      type="text"
                      class="tr-search-input"
                      [(ngModel)]="trSearchQuery"
                      (keyup.enter)="searchTransformationUsers()"
                      [placeholder]="langService.isArabic() ? 'ابحث بالاسم أو البريد الإلكتروني...' : 'Search by name or email...'"
                    />
                    <button class="btn-primary" style="padding: 0.6rem 1.1rem; font-size: 0.85rem;" (click)="searchTransformationUsers()">
                      <i class="fa-solid fa-magnifying-glass"></i>
                      {{ langService.isArabic() ? 'بحث' : 'Search' }}
                    </button>
                  </div>
                </div>

                @if (dataService.transformationUsersError()) {
                  <div class="tr-error-banner">
                    <i class="fa-solid fa-circle-exclamation"></i>
                    {{ dataService.transformationUsersError() }}
                  </div>
                }

                @if (dataService.transformationUsersLoading()) {
                  <div class="tr-empty-state">
                    <i class="fa-solid fa-spinner fa-spin" style="font-size: 1.6rem; color: #14b8a6;"></i>
                    <p>{{ langService.isArabic() ? 'جاري تحميل المستخدمين...' : 'Loading users...' }}</p>
                  </div>
                } @else if (dataService.transformationUsers().length === 0) {
                  <div class="tr-empty-state">
                    <i class="fa-regular fa-folder-open" style="font-size: 1.8rem; color: #64748b;"></i>
                    <p>{{ langService.isArabic() ? 'لا يوجد مستخدمون مطابقون للبحث.' : 'No users found matching your query.' }}</p>
                  </div>
                } @else {
                  <div class="table-responsive">
                    <table class="dash-table">
                      <thead>
                        <tr>
                          <th>{{ langService.isArabic() ? 'المستخدم' : 'User' }}</th>
                          <th>{{ langService.isArabic() ? 'الحساب والتسجيل' : 'Account & Registered' }}</th>
                          <th>{{ langService.isArabic() ? 'الاشتراك' : 'Subscription' }}</th>
                          <th>{{ langService.isArabic() ? 'خطة التمرين' : 'Workout Plan' }}</th>
                          <th>{{ langService.isArabic() ? 'صور التحول' : 'Transformation Photos' }}</th>
                          <th>{{ langService.isArabic() ? 'الإجراء' : 'Action' }}</th>
                        </tr>
                      </thead>
                      <tbody>
                        @for (u of dataService.transformationUsers(); track u.userId) {
                          <tr (click)="openUserTransformationDetail(u)" style="cursor: pointer;">
                            <td>
                              <div style="font-weight: 700; color: #fff;">{{ u.name || '—' }}</div>
                              <div style="font-size: 0.78rem; color: #94a3b8;">{{ u.email || '—' }}</div>
                              @if (u.phone) {
                                <div style="font-size: 0.74rem; color: #64748b;">{{ u.phone }}</div>
                              }
                              <div style="font-size: 0.7rem; color: #475569; font-family: monospace;">ID: {{ u.userId }}</div>
                            </td>
                            <td>
                              <span class="status-badge" [class.active]="u.accountStatus === 'active'" [class.banned]="u.accountStatus !== 'active'">
                                {{ formatStatusLabel(u.accountStatus) }}
                              </span>
                              <div style="font-size: 0.76rem; color: #94a3b8; margin-top: 4px;">
                                {{ u.registeredAt ? (u.registeredAt | date:'mediumDate') : '—' }}
                              </div>
                            </td>
                            <td>
                              <div style="font-weight: 600; color: #f8fafc;">{{ formatPlanLabel(u.subscription.plan) }}</div>
                              <div style="font-size: 0.75rem; color: #14b8a6;">{{ formatStatusLabel(u.subscription.status) }}</div>
                              @if (u.subscription.expiresAt) {
                                <div style="font-size: 0.72rem; color: #94a3b8;">
                                  {{ langService.isArabic() ? 'ينتهي:' : 'Exp:' }} {{ u.subscription.expiresAt | date:'mediumDate' }}
                                </div>
                              }
                            </td>
                            <td>
                              <span style="font-size: 0.82rem; color: #cbd5e1;">{{ u.currentWorkoutPlan || '—' }}</span>
                            </td>
                            <td>
                              <div style="font-weight: 700; color: #14b8a6;">{{ u.totalPhotos }} {{ langService.isArabic() ? 'صورة' : 'photos' }}</div>
                              @if (u.firstPhotoAt) {
                                <div style="font-size: 0.72rem; color: #94a3b8;">
                                  {{ langService.isArabic() ? 'الأولى:' : 'First:' }} {{ u.firstPhotoAt | date:'mediumDate' }}
                                </div>
                              }
                              @if (u.latestPhotoAt) {
                                <div style="font-size: 0.72rem; color: #94a3b8;">
                                  {{ langService.isArabic() ? 'الأحدث:' : 'Latest:' }} {{ u.latestPhotoAt | date:'mediumDate' }}
                                </div>
                              }
                            </td>
                            <td>
                              <button
                                class="btn-secondary"
                                style="padding: 0.45rem 0.9rem; font-size: 0.78rem; border-radius: 10px;"
                                (click)="$event.stopPropagation(); openUserTransformationDetail(u)"
                              >
                                <i class="fa-solid fa-eye"></i>
                                {{ langService.isArabic() ? 'معاينة' : 'Inspect' }}
                              </button>
                            </td>
                          </tr>
                        }
                      </tbody>
                    </table>
                  </div>

                  <!-- Pagination -->
                  <div class="tr-pagination">
                    <button
                      class="btn-secondary"
                      style="padding: 0.45rem 0.95rem; font-size: 0.82rem;"
                      [disabled]="dataService.transformationUsersPage() <= 1"
                      (click)="loadTransformationPage(dataService.transformationUsersPage() - 1)"
                    >
                      {{ langService.isArabic() ? 'السابق' : 'Previous' }}
                    </button>
                    <span style="font-size: 0.85rem; color: #94a3b8;">
                      {{ langService.isArabic() ? 'صفحة' : 'Page' }}
                      {{ dataService.transformationUsersPage() }} / {{ dataService.transformationUsersTotalPages() }}
                      ({{ dataService.transformationUsersMatchTotal() }})
                    </span>
                    <button
                      class="btn-secondary"
                      style="padding: 0.45rem 0.95rem; font-size: 0.82rem;"
                      [disabled]="dataService.transformationUsersPage() >= dataService.transformationUsersTotalPages()"
                      (click)="loadTransformationPage(dataService.transformationUsersPage() + 1)"
                    >
                      {{ langService.isArabic() ? 'التالي' : 'Next' }}
                    </button>
                  </div>
                }
              </div>

              <!-- User Details & All Photos Gallery Modal -->
              @if (selectedTrUser() || trDetailLoading()) {
                <div class="tr-modal-backdrop" (click)="closeUserTransformationDetail()">
                  <div class="tr-modal-card" (click)="$event.stopPropagation()">
                    <div class="tr-modal-header">
                      <div>
                        <h3 style="margin: 0; font-size: 1.25rem; color: #fff;">
                          {{ selectedTrUser()?.user?.name || (langService.isArabic() ? 'جاري التحميل...' : 'Loading user...') }}
                        </h3>
                        @if (selectedTrUser()?.user) {
                          <div style="font-size: 0.82rem; color: #94a3b8; margin-top: 2px;">
                            {{ selectedTrUser()!.user.email }}
                            @if (selectedTrUser()!.user.phone) { • {{ selectedTrUser()!.user.phone }} }
                            • ID: {{ selectedTrUser()!.user.userId }}
                          </div>
                        }
                      </div>
                      <button class="tr-close-btn" (click)="closeUserTransformationDetail()">&times;</button>
                    </div>

                    @if (trDetailLoading()) {
                      <div class="tr-empty-state">
                        <i class="fa-solid fa-spinner fa-spin" style="font-size: 1.6rem; color: #14b8a6;"></i>
                      </div>
                    } @else {
                      @if (selectedTrUser(); as detail) {
                      <div class="tr-modal-body">
                        <!-- Profile & Subscription Meta Summary -->
                        <div class="tr-meta-grid">
                          <div class="tr-meta-box">
                            <span class="tr-meta-lbl">{{ langService.isArabic() ? 'تاريخ التسجيل' : 'Registered' }}</span>
                            <strong>{{ detail.user.registeredAt ? (detail.user.registeredAt | date:'mediumDate') : '—' }}</strong>
                          </div>
                          <div class="tr-meta-box">
                            <span class="tr-meta-lbl">{{ langService.isArabic() ? 'الاشتراك' : 'Subscription' }}</span>
                            <strong>{{ detail.user.subscription.plan }} ({{ detail.user.subscription.status }})</strong>
                          </div>
                          <div class="tr-meta-box">
                            <span class="tr-meta-lbl">{{ langService.isArabic() ? 'خطة التمرين' : 'Workout Plan' }}</span>
                            <strong>{{ detail.user.lastWorkoutPlan?.planName || '—' }}</strong>
                          </div>
                          <div class="tr-meta-box">
                            <span class="tr-meta-lbl">{{ langService.isArabic() ? 'إجمالي الصور' : 'Total Photos' }}</span>
                            <strong style="color: #14b8a6;">{{ detail.totalPhotos }}</strong>
                          </div>
                        </div>

                        <!-- Gallery Filters -->
                        <div class="tr-filter-row">
                          <div class="tr-pill-group">
                            @for (t of ['all', 'before', 'progress', 'after']; track t) {
                              <button
                                class="tr-filter-pill"
                                [class.active]="trPhotoTypeFilter() === t"
                                (click)="trPhotoTypeFilter.set(t)"
                              >
                                {{ formatPhotoTypeLabel(t) }}
                              </button>
                            }
                          </div>
                          <div style="display: flex; gap: 0.5rem; flex-wrap: wrap;">
                            <select
                              class="tr-select"
                              [ngModel]="trPlanFilter()"
                              (ngModelChange)="trPlanFilter.set($event)"
                            >
                              <option value="">{{ langService.isArabic() ? 'كل خطط التمرين' : 'All Workout Plans' }}</option>
                              @for (plan of availableTrPlans(); track plan) {
                                <option [value]="plan">{{ plan }}</option>
                              }
                            </select>
                            <button
                              class="tr-filter-pill"
                              (click)="trSortNewestFirst.set(!trSortNewestFirst())"
                            >
                              <i class="fa-solid fa-arrow-down-short-wide"></i>
                              {{ trSortNewestFirst()
                                  ? (langService.isArabic() ? 'الأحدث أولاً' : 'Newest First')
                                  : (langService.isArabic() ? 'الأقدم أولاً' : 'Oldest First') }}
                            </button>
                          </div>
                        </div>

                        <!-- Photos Grid -->
                        @if (filteredTrPhotos().length === 0) {
                          <div class="tr-empty-state">
                            <p>{{ langService.isArabic() ? 'لا توجد صور تحول مطابقة لهذا الفلتر.' : 'No transformation photos match the selected filters.' }}</p>
                          </div>
                        } @else {
                          <div class="tr-photo-grid">
                            @for (photo of filteredTrPhotos(); track photo.photoId) {
                              <div class="tr-photo-card" (click)="lightboxPhoto.set(photo)">
                                <div class="tr-photo-img-wrap">
                                  <img [src]="photo.imageUrl" [alt]="photo.imageName" loading="lazy" />
                                  <span class="tr-type-badge" [class.before]="photo.photoType === 'before'" [class.after]="photo.photoType === 'after'">
                                    {{ formatPhotoTypeLabel(photo.photoType) }}
                                    @if (photo.isInitialBefore) { • {{ langService.isArabic() ? 'أولية' : 'INITIAL' }} }
                                  </span>
                                </div>
                                <div class="tr-photo-meta">
                                  <div class="tr-photo-name" [title]="photo.imageName">{{ photo.imageName }}</div>
                                  <div class="tr-photo-date">{{ photo.uploadedAt | date:'medium' }}</div>
                                  @if (photo.planName || photo.workoutPlanId) {
                                    <div class="tr-photo-plan">
                                      <i class="fa-solid fa-dumbbell"></i>
                                      {{ photo.planName || photo.workoutPlanId }}
                                    </div>
                                  }
                                </div>
                              </div>
                            }
                          </div>
                        }
                      </div>
                      }
                    }
                  </div>
                </div>
              }

              <!-- Full-Resolution Photo Lightbox -->
              @if (lightboxPhoto(); as fullPhoto) {
                <div class="tr-lightbox-backdrop" (click)="lightboxPhoto.set(null)">
                  <div class="tr-lightbox-inner" (click)="$event.stopPropagation()">
                    <button class="tr-close-btn" style="position: absolute; top: 12px; right: 16px;" (click)="lightboxPhoto.set(null)">&times;</button>
                    <img [src]="fullPhoto.imageUrl" [alt]="fullPhoto.imageName" class="tr-lightbox-img" />
                    <div class="tr-lightbox-caption">
                      <strong>{{ fullPhoto.imageName }}</strong>
                      <span>• {{ fullPhoto.photoType | uppercase }} • {{ fullPhoto.uploadedAt | date:'medium' }}</span>
                      @if (fullPhoto.planName) {
                        <span>• {{ fullPhoto.planName }}</span>
                      }
                    </div>
                  </div>
                </div>
              }
            </section>
          }

        </div>
      </main>
    </div>
  `,
  styles: [
    `
      :host {
        display: block;
        min-height: 100vh;
        background: #08090d;
        color: #ffffff;
        font-family: var(--font-body, 'Inter', sans-serif);
      }

      .dashboard-root {
        display: flex;
        min-height: 100vh;
        position: relative;
        background: #08090d;
        overflow-x: hidden;
      }

      .dashboard-root.rtl {
        direction: rtl;
      }

      .glow-orb { position: fixed; border-radius: 50%; filter: blur(150px); pointer-events: none; z-index: 0; opacity: .15; }
      .orb-red { width: 600px; height: 600px; background: var(--accent-red, #14b8a6); top: -150px; right: 10%; }
      .orb-purple { width: 500px; height: 500px; background: #8338ec; bottom: 5%; left: 20%; }

      /* Toast Notification */
      .dashboard-toast {
        position: fixed;
        top: 24px;
        right: 24px;
        z-index: 9999;
        display: flex;
        align-items: center;
        gap: 0.75rem;
        padding: 0.9rem 1.4rem;
        background: rgba(14, 18, 26, 0.95);
        border: 1px solid var(--accent-red, #14b8a6);
        border-radius: 14px;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.6), 0 0 20px rgba(20, 184, 166, 0.3);
        color: #ffffff;
        font-size: 0.95rem;
        font-weight: 600;
        backdrop-filter: blur(16px);
      }

      .dashboard-toast i {
        color: #4ade80;
        font-size: 1.15rem;
      }

      .dashboard-toast.toast-error { border-color: #ef4444; }
      .dashboard-toast.toast-error i { color: #f87171; }
      .dashboard-toast.toast-warning { border-color: #f59e0b; }
      .dashboard-toast.toast-warning i { color: #fbbf24; }

      /* ================= SIDEBAR STYLES ================= */
      .dashboard-sidebar {
        width: 270px;
        background: rgba(12, 14, 22, 0.92);
        backdrop-filter: blur(24px);
        border-right: 1px solid rgba(255, 255, 255, 0.08);
        display: flex;
        flex-direction: column;
        position: fixed;
        top: 0;
        bottom: 0;
        left: 0;
        z-index: 100;
        transition: transform 0.35s cubic-bezier(0.16, 1, 0.3, 1);
      }

      .dashboard-root.rtl .dashboard-sidebar {
        left: auto;
        right: 0;
        border-right: none;
        border-left: 1px solid rgba(255, 255, 255, 0.08);
      }

      .sidebar-brand {
        padding: 1.5rem 1.25rem 1rem;
        display: flex;
        align-items: center;
        justify-content: space-between;
      }

      .brand-link {
        display: flex;
        align-items: center;
        gap: 0.75rem;
        text-decoration: none;
      }

      .logo-box {
        width: 38px;
        height: 38px;
        background: linear-gradient(135deg, var(--accent-red, #14b8a6) 0%, #0d9488 100%);
        border-radius: 12px;
        display: flex;
        align-items: center;
        justify-content: center;
        box-shadow: 0 0 15px rgba(20, 184, 166, 0.4);
      }

      .brand-img {
        width: 26px;
        height: 26px;
        object-fit: contain;
      }

      .brand-meta {
        display: flex;
        flex-direction: column;
      }

      .brand-title {
        font-family: var(--font-heading, 'Outfit', sans-serif);
        font-size: 1.25rem;
        font-weight: 900;
        color: #ffffff;
        letter-spacing: 0.5px;
      }

      .brand-title .highlight {
        color: var(--accent-red, #14b8a6);
      }

      .brand-tag {
        font-size: 0.65rem;
        font-weight: 700;
        color: rgba(255, 255, 255, 0.4);
        letter-spacing: 1px;
      }

      .mobile-close-btn {
        display: none;
        background: none;
        border: none;
        color: rgba(255, 255, 255, 0.6);
        font-size: 1.2rem;
        cursor: pointer;
      }

      .system-status-chip {
        margin: 0.25rem 1.25rem 1.25rem;
        padding: 0.45rem 0.85rem;
        background: rgba(34, 197, 94, 0.1);
        border: 1px solid rgba(34, 197, 94, 0.25);
        border-radius: 10px;
        display: flex;
        align-items: center;
        gap: 0.5rem;
      }

      .system-status-chip.offline {
        background: rgba(239, 68, 68, 0.12);
        border-color: rgba(239, 68, 68, 0.35);
      }

      .system-status-chip.offline .status-txt {
        color: #fca5a5;
      }

      .status-pulse {
        width: 7px;
        height: 7px;
        background: #22c55e;
        border-radius: 50%;
        box-shadow: 0 0 8px #22c55e;
      }

      .status-pulse.offline {
        background: #ef4444;
        box-shadow: 0 0 8px #ef4444;
      }

      .status-txt {
        font-size: 0.75rem;
        font-weight: 600;
        color: #86efac;
        flex: 1;
      }

      .version-tag {
        font-size: 0.7rem;
        color: rgba(255, 255, 255, 0.35);
        font-weight: 700;
      }

      .sidebar-nav {
        flex: 1;
        overflow-y: auto;
        padding: 0 0.85rem;
        display: flex;
        flex-direction: column;
        gap: 0.25rem;
      }

      .nav-section-label {
        font-size: 0.68rem;
        font-weight: 800;
        color: rgba(255, 255, 255, 0.3);
        letter-spacing: 0.75px;
        padding: 0.5rem 0.65rem 0.25rem;
      }

      .nav-item {
        display: flex;
        align-items: center;
        gap: 0.75rem;
        padding: 0.75rem 0.85rem;
        background: transparent;
        border: none;
        border-radius: 12px;
        color: rgba(255, 255, 255, 0.65);
        font-size: 0.9rem;
        font-weight: 500;
        cursor: pointer;
        transition: all 0.25s ease;
        width: 100%;
        text-align: left;
      }

      .dashboard-root.rtl .nav-item {
        text-align: right;
      }

      .nav-item:hover {
        background: rgba(255, 255, 255, 0.05);
        color: #ffffff;
      }

      .nav-item.active {
        background: linear-gradient(135deg, rgba(20, 184, 166, 0.2) 0%, rgba(193, 18, 31, 0.1) 100%);
        border: 1px solid rgba(20, 184, 166, 0.4);
        color: #ffffff;
        font-weight: 600;
        box-shadow: 0 4px 15px rgba(20, 184, 166, 0.15);
      }

      .nav-icon {
        font-size: 1rem;
        width: 20px;
        text-align: center;
        color: rgba(255, 255, 255, 0.5);
        transition: color 0.2s ease;
      }

      .nav-item.active .nav-icon {
        color: var(--accent-red, #14b8a6);
      }

      .nav-label {
        flex: 1;
      }

      .nav-count {
        font-size: 0.72rem;
        font-weight: 700;
        padding: 0.15rem 0.5rem;
        border-radius: 20px;
        background: rgba(255, 255, 255, 0.08);
        color: rgba(255, 255, 255, 0.7);
      }

      .nav-count.active-sub {
        background: rgba(56, 189, 248, 0.15);
        color: #38bdf8;
      }

      .nav-count.highlight {
        background: rgba(20, 184, 166, 0.2);
        color: #ff99a1;
      }

      .nav-count.gold {
        background: rgba(234, 179, 8, 0.15);
        color: #facc15;
      }

      .badge-dot.red {
        width: 6px;
        height: 6px;
        border-radius: 50%;
        background: var(--accent-red, #14b8a6);
        box-shadow: 0 0 6px var(--accent-red, #14b8a6);
      }

      .sidebar-footer {
        padding: 1rem 0.85rem;
        border-top: 1px solid rgba(255, 255, 255, 0.08);
      }

      .admin-profile-card {
        display: flex;
        align-items: center;
        gap: 0.75rem;
        padding: 0.65rem 0.85rem;
        background: rgba(255, 255, 255, 0.03);
        border: 1px solid rgba(255, 255, 255, 0.06);
        border-radius: 14px;
      }

      .admin-thumb {
        width: 36px;
        height: 36px;
        border-radius: 10px;
        object-fit: cover;
        border: 2px solid var(--accent-red, #14b8a6);
      }

      .admin-info {
        flex: 1;
        display: flex;
        flex-direction: column;
        overflow: hidden;
      }

      .admin-name {
        font-size: 0.85rem;
        font-weight: 700;
        color: #ffffff;
        white-space: nowrap;
        text-overflow: ellipsis;
        overflow: hidden;
      }

      .admin-role {
        font-size: 0.7rem;
        color: var(--accent-red, #14b8a6);
        font-weight: 600;
      }

      .logout-icon-btn {
        background: none;
        border: none;
        color: rgba(255, 255, 255, 0.4);
        font-size: 1rem;
        cursor: pointer;
        padding: 0.4rem;
        transition: color 0.2s ease;
      }

      .logout-icon-btn:hover {
        color: var(--accent-red, #14b8a6);
      }

      /* ================= MAIN CONTENT LAYOUT ================= */
      .dashboard-main {
        flex: 1;
        margin-left: 270px;
        min-height: 100vh;
        display: flex;
        flex-direction: column;
        position: relative;
        z-index: 1;
      }

      .dashboard-root.rtl .dashboard-main {
        margin-left: 0;
        margin-right: 270px;
      }

      /* Topbar */
      .dashboard-topbar {
        height: 72px;
        background: rgba(12, 14, 22, 0.8);
        backdrop-filter: blur(18px);
        border-bottom: 1px solid rgba(255, 255, 255, 0.08);
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 0 2rem;
        position: sticky;
        top: 0;
        z-index: 90;
      }

      .topbar-left {
        display: flex;
        align-items: center;
        gap: 1rem;
      }

      .mobile-sidebar-toggle {
        display: none;
        background: rgba(255, 255, 255, 0.08);
        border: 1px solid rgba(255, 255, 255, 0.12);
        color: #ffffff;
        width: 40px;
        height: 40px;
        border-radius: 10px;
        align-items: center;
        justify-content: center;
        font-size: 1.1rem;
        cursor: pointer;
      }

      .page-title {
        font-size: 1.25rem;
        font-weight: 800;
        margin: 0;
        font-family: var(--font-heading, 'Outfit', sans-serif);
      }

      .page-breadcrumbs {
        font-size: 0.75rem;
        color: rgba(255, 255, 255, 0.4);
      }

      .topbar-right {
        display: flex;
        align-items: center;
        gap: 0.75rem;
      }

      .topbar-search {
        position: relative;
        display: flex;
        align-items: center;
      }

      .topbar-search .search-icon {
        position: absolute;
        left: 1rem;
        color: rgba(255, 255, 255, 0.4);
        font-size: 0.85rem;
      }

      .dashboard-root.rtl .topbar-search .search-icon {
        left: auto;
        right: 1rem;
      }

      .topbar-search input {
        background: rgba(255, 255, 255, 0.05);
        border: 1px solid rgba(255, 255, 255, 0.1);
        border-radius: 50px;
        padding: 0.55rem 1rem 0.55rem 2.4rem;
        color: #ffffff;
        font-size: 0.85rem;
        width: 200px;
        transition: all 0.3s ease;
      }

      .dashboard-root.rtl .topbar-search input {
        padding: 0.55rem 2.4rem 0.55rem 1rem;
      }

      .topbar-search input:focus {
        width: 260px;
        background: rgba(255, 255, 255, 0.08);
        border-color: var(--accent-red, #14b8a6);
        outline: none;
      }

      .topbar-action-btn {
        background: rgba(255, 255, 255, 0.06);
        border: 1px solid rgba(255, 255, 255, 0.12);
        color: #ffffff;
        padding: 0.55rem 0.95rem;
        border-radius: 12px;
        font-size: 0.85rem;
        font-weight: 600;
        cursor: pointer;
        display: flex;
        align-items: center;
        gap: 0.45rem;
        text-decoration: none;
        transition: all 0.25s ease;
      }

      .topbar-action-btn:hover {
        background: rgba(255, 255, 255, 0.12);
        border-color: rgba(255, 255, 255, 0.25);
      }

      .topbar-action-btn.visit-btn {
        background: rgba(20, 184, 166, 0.15);
        border-color: rgba(20, 184, 166, 0.35);
        color: #ff99a1;
      }

      .topbar-action-btn.visit-btn:hover {
        background: var(--accent-red, #14b8a6);
        color: #ffffff;
      }

      /* Dashboard Body */
      .dashboard-body {
        padding: 2rem;
        flex: 1;
      }

      /* ================= GENERIC CARD & PANEL STYLES ================= */
      .card {
        background: rgba(14, 18, 26, 0.7);
        border: 1px solid rgba(255, 255, 255, 0.08);
        border-radius: 18px;
        box-shadow: 0 12px 35px rgba(0, 0, 0, 0.4);
      }

      .glass-panel {
        backdrop-filter: blur(16px);
        padding: 1.5rem;
      }

      .panel-header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        margin-bottom: 1.25rem;
        gap: 1rem;
        flex-wrap: wrap;
      }

      .panel-title {
        font-size: 1.15rem;
        font-weight: 800;
        margin: 0;
        display: flex;
        align-items: center;
        gap: 0.5rem;
      }

      .panel-sub {
        font-size: 0.8rem;
        color: rgba(255, 255, 255, 0.5);
        margin: 0.25rem 0 0;
      }

      .counter-badge {
        font-size: 0.85rem;
        color: var(--accent-red, #14b8a6);
        font-weight: 700;
      }

      .tag-pill.live-pill {
        display: flex;
        align-items: center;
        gap: 0.4rem;
        padding: 0.35rem 0.75rem;
        background: rgba(34, 197, 94, 0.12);
        border: 1px solid rgba(34, 197, 94, 0.3);
        border-radius: 50px;
        font-size: 0.75rem;
        font-weight: 700;
        color: #86efac;
      }

      .pulse-dot {
        width: 6px;
        height: 6px;
        background: #22c55e;
        border-radius: 50%;
        box-shadow: 0 0 8px #22c55e;
      }

      /* ================= KPI CARDS ================= */
      .kpi-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
        gap: 1.25rem;
      }

      .kpi-card {
        background: rgba(14, 18, 26, 0.75);
        backdrop-filter: blur(16px);
        border: 1px solid rgba(255, 255, 255, 0.08);
        border-radius: 18px;
        padding: 1.25rem 1.4rem;
        display: flex;
        flex-direction: column;
        gap: 0.75rem;
        transition: transform 0.25s ease, border-color 0.25s ease;
      }

      .kpi-card:hover {
        transform: translateY(-2px);
        border-color: rgba(255, 255, 255, 0.18);
      }

      .kpi-header {
        display: flex;
        align-items: center;
        justify-content: space-between;
      }

      .kpi-label {
        font-size: 0.85rem;
        font-weight: 600;
        color: rgba(255, 255, 255, 0.6);
      }

      .kpi-icon-wrap {
        width: 38px;
        height: 38px;
        border-radius: 12px;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 1rem;
      }

      .kpi-icon-wrap.red {
        background: rgba(20, 184, 166, 0.15);
        color: #ff808b;
        border: 1px solid rgba(20, 184, 166, 0.3);
      }

      .kpi-icon-wrap.cyan {
        background: rgba(56, 189, 248, 0.15);
        color: #38bdf8;
        border: 1px solid rgba(56, 189, 248, 0.3);
      }

      .kpi-icon-wrap.gold {
        background: rgba(234, 179, 8, 0.15);
        color: #facc15;
        border: 1px solid rgba(234, 179, 8, 0.3);
      }

      .kpi-icon-wrap.purple {
        background: rgba(168, 85, 247, 0.15);
        color: #c084fc;
        border: 1px solid rgba(168, 85, 247, 0.3);
      }

      .kpi-value-row {
        display: flex;
        align-items: baseline;
        justify-content: space-between;
      }

      .kpi-number {
        font-size: 1.75rem;
        font-weight: 900;
        font-family: var(--font-heading, 'Outfit', sans-serif);
        color: #ffffff;
      }

      .kpi-number .currency {
        font-size: 0.95rem;
        color: rgba(255, 255, 255, 0.5);
      }

      .kpi-trend {
        font-size: 0.8rem;
        font-weight: 700;
        display: flex;
        align-items: center;
        gap: 0.25rem;
      }

      .kpi-trend.positive {
        color: #4ade80;
      }

      .kpi-footer {
        font-size: 0.75rem;
        color: rgba(255, 255, 255, 0.4);
      }

      /* ================= OVERVIEW LAYOUT ================= */
      .overview-grid-2 {
        display: grid;
        grid-template-columns: 2fr 1fr;
        gap: 1.5rem;
        margin-top: 1.5rem;
      }

      /* Chart Visual */
      .bars-chart {
        display: flex;
        align-items: flex-end;
        justify-content: space-between;
        height: 200px;
        padding-top: 2rem;
        gap: 1rem;
      }

      .bar-col {
        flex: 1;
        height: 100%;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: flex-end;
        gap: 0.65rem;
      }

      .bar-track {
        width: 100%;
        max-width: 36px;
        height: 100%;
        background: rgba(255, 255, 255, 0.04);
        border-radius: 8px;
        display: flex;
        flex-direction: column;
        justify-content: flex-end;
        overflow: visible;
        position: relative;
      }

      .bar-fill {
        background: linear-gradient(180deg, rgba(20, 184, 166, 0.8) 0%, rgba(193, 18, 31, 0.3) 100%);
        border-radius: 8px;
        transition: height 0.6s cubic-bezier(0.16, 1, 0.3, 1);
        position: relative;
      }

      .bar-fill.highlight {
        background: linear-gradient(180deg, var(--accent-red, #14b8a6) 0%, #0d9488 100%);
        box-shadow: 0 0 15px rgba(20, 184, 166, 0.5);
      }

      .bar-tooltip {
        position: absolute;
        top: -30px;
        left: 50%;
        transform: translateX(-50%);
        background: #000000;
        border: 1px solid rgba(255, 255, 255, 0.2);
        padding: 0.2rem 0.4rem;
        border-radius: 6px;
        font-size: 0.65rem;
        font-weight: 700;
        white-space: nowrap;
        opacity: 0;
        transition: opacity 0.2s ease;
        pointer-events: none;
      }

      .bar-col:hover .bar-tooltip {
        opacity: 1;
      }

      .bar-month {
        font-size: 0.75rem;
        color: rgba(255, 255, 255, 0.5);
        font-weight: 600;
      }

      /* Shortcuts List */
      .shortcuts-list {
        display: flex;
        flex-direction: column;
        gap: 0.75rem;
      }

      .shortcut-btn {
        display: flex;
        align-items: center;
        gap: 0.85rem;
        padding: 0.85rem 1rem;
        background: rgba(255, 255, 255, 0.03);
        border: 1px solid rgba(255, 255, 255, 0.06);
        border-radius: 14px;
        color: #ffffff;
        cursor: pointer;
        transition: all 0.25s ease;
        text-align: left;
        width: 100%;
      }

      .dashboard-root.rtl .shortcut-btn {
        text-align: right;
      }

      .shortcut-btn:hover {
        background: rgba(255, 255, 255, 0.08);
        border-color: rgba(255, 255, 255, 0.15);
        transform: translateX(3px);
      }

      .dashboard-root.rtl .shortcut-btn:hover {
        transform: translateX(-3px);
      }

      .shortcut-icon {
        width: 36px;
        height: 36px;
        border-radius: 10px;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 0.95rem;
        flex-shrink: 0;
      }

      .shortcut-icon.red {
        background: rgba(20, 184, 166, 0.15);
        color: #ff99a1;
      }

      .shortcut-icon.purple {
        background: rgba(168, 85, 247, 0.15);
        color: #c084fc;
      }

      .shortcut-icon.cyan {
        background: rgba(56, 189, 248, 0.15);
        color: #38bdf8;
      }

      .shortcut-icon.gold {
        background: rgba(234, 179, 8, 0.15);
        color: #facc15;
      }

      .shortcut-text {
        flex: 1;
        display: flex;
        flex-direction: column;
      }

      .shortcut-text strong {
        font-size: 0.85rem;
      }

      .shortcut-text small {
        font-size: 0.72rem;
        color: rgba(255, 255, 255, 0.45);
      }

      .arrow-icon {
        color: rgba(255, 255, 255, 0.3);
        font-size: 0.8rem;
      }

      /* ================= TABLES & DATA LISTS ================= */
      .table-responsive {
        overflow-x: auto;
      }

      .dash-table {
        width: 100%;
        border-collapse: collapse;
        text-align: left;
        font-size: 0.85rem;
      }

      .dashboard-root.rtl .dash-table {
        text-align: right;
      }

      .dash-table th {
        padding: 0.85rem 1rem;
        color: rgba(255, 255, 255, 0.45);
        font-weight: 700;
        font-size: 0.75rem;
        text-transform: uppercase;
        letter-spacing: 0.5px;
        border-bottom: 1px solid rgba(255, 255, 255, 0.08);
        white-space: nowrap;
      }

      .dash-table td {
        padding: 1rem;
        border-bottom: 1px solid rgba(255, 255, 255, 0.04);
        vertical-align: middle;
        white-space: nowrap;
      }

      .dash-table tr:hover td {
        background: rgba(255, 255, 255, 0.02);
      }

      .banned-row {
        opacity: 0.5;
        background: rgba(239, 68, 68, 0.05) !important;
      }

      .inactive-row {
        opacity: 0.45;
      }

      .user-cell {
        display: flex;
        align-items: center;
        gap: 0.75rem;
      }

      .avatar-sm {
        width: 34px;
        height: 34px;
        border-radius: 10px;
        object-fit: cover;
      }

      .user-name {
        font-weight: 700;
        color: #ffffff;
        display: flex;
        align-items: center;
        gap: 0.45rem;
      }

      .user-email {
        font-size: 0.75rem;
        color: rgba(255, 255, 255, 0.45);
      }

      .code-badge {
        font-family: monospace;
        font-size: 0.8rem;
        background: rgba(255, 255, 255, 0.06);
        border: 1px solid rgba(255, 255, 255, 0.12);
        padding: 0.25rem 0.55rem;
        border-radius: 8px;
        color: #e2e8f0;
      }

      .code-badge.copyable {
        cursor: pointer;
        display: inline-flex;
        align-items: center;
        gap: 0.4rem;
        transition: all 0.2s ease;
      }

      .code-badge.copyable:hover {
        background: rgba(20, 184, 166, 0.2);
        border-color: var(--accent-red, #14b8a6);
        color: #ffffff;
      }

      .code-badge.lg {
        padding: 0.4rem 0.8rem;
        font-size: 0.9rem;
      }

      .copy-icon {
        font-size: 0.75rem;
        opacity: 0.6;
      }

      .plan-badge {
        font-size: 0.75rem;
        font-weight: 700;
        padding: 0.3rem 0.65rem;
        border-radius: 8px;
        background: rgba(255, 255, 255, 0.08);
        color: #ffffff;
      }

      .plan-badge.gold {
        background: rgba(234, 179, 8, 0.15);
        border: 1px solid rgba(234, 179, 8, 0.4);
        color: #facc15;
      }

      .plan-badge.silver {
        background: rgba(203, 213, 225, 0.15);
        border: 1px solid rgba(203, 213, 225, 0.4);
        color: #cbd5e1;
      }

      .amount-val {
        font-family: var(--font-heading, 'Outfit', sans-serif);
        font-size: 0.95rem;
        color: #ffffff;
      }

      .gateway-pill {
        display: inline-flex;
        align-items: center;
        gap: 0.35rem;
        font-size: 0.75rem;
        font-weight: 600;
        padding: 0.25rem 0.6rem;
        border-radius: 50px;
      }

      .gateway-pill.kashier {
        background: rgba(45, 212, 191, 0.12);
        border: 1px solid rgba(45, 212, 191, 0.3);
        color: #06d6a0;
      }

      .gateway-pill.promo {
        background: rgba(212, 168, 67, 0.15);
        border: 1px solid rgba(212, 168, 67, 0.4);
        color: #facc15;
      }

      .status-badge {
        font-size: 0.72rem;
        font-weight: 700;
        padding: 0.25rem 0.6rem;
        border-radius: 50px;
        text-transform: capitalize;
        display: inline-block;
      }

      .status-badge.active {
        background: rgba(34, 197, 94, 0.15);
        border: 1px solid rgba(34, 197, 94, 0.3);
        color: #4ade80;
      }

      .status-badge.expired,
      .status-badge.banned {
        background: rgba(239, 68, 68, 0.15);
        border: 1px solid rgba(239, 68, 68, 0.35);
        color: #f87171;
      }

      .status-badge.free {
        background: rgba(148, 163, 184, 0.15);
        border: 1px solid rgba(148, 163, 184, 0.3);
        color: #94a3b8;
      }

      .streak-badge {
        display: inline-flex;
        align-items: center;
        gap: 0.35rem;
        font-size: 0.8rem;
        font-weight: 700;
        color: #fb923c;
      }

      .fire-icon {
        color: #f97316;
      }

      .gold-unlocked-badge {
        display: inline-flex;
        align-items: center;
        gap: 0.4rem;
        padding: 0.3rem 0.65rem;
        background: linear-gradient(135deg, rgba(234, 179, 8, 0.2) 0%, rgba(202, 138, 4, 0.3) 100%);
        border: 1px solid rgba(234, 179, 8, 0.6);
        border-radius: 8px;
        font-size: 0.75rem;
        font-weight: 800;
        color: #fef08a;
      }

      .gold-locked-badge {
        display: inline-flex;
        align-items: center;
        gap: 0.35rem;
        padding: 0.25rem 0.55rem;
        background: rgba(255, 255, 255, 0.05);
        border-radius: 8px;
        font-size: 0.72rem;
        color: rgba(255, 255, 255, 0.4);
      }

      .discount-pill {
        font-size: 0.75rem;
        font-weight: 800;
        padding: 0.25rem 0.6rem;
        border-radius: 50px;
        background: rgba(255, 255, 255, 0.08);
      }

      .discount-pill.fifty {
        background: rgba(234, 179, 8, 0.2);
        color: #facc15;
        border: 1px solid rgba(234, 179, 8, 0.5);
      }

      .discount-pill.thirty {
        background: rgba(56, 189, 248, 0.2);
        color: #38bdf8;
        border: 1px solid rgba(56, 189, 248, 0.5);
      }

      .date-cell {
        font-size: 0.78rem;
        color: rgba(255, 255, 255, 0.5);
      }

      .action-btn {
        padding: 0.35rem 0.75rem;
        border-radius: 8px;
        font-size: 0.75rem;
        font-weight: 700;
        cursor: pointer;
        display: inline-flex;
        align-items: center;
        gap: 0.35rem;
        border: none;
        transition: all 0.2s ease;
      }

      .action-btn.ban-btn {
        background: rgba(239, 68, 68, 0.15);
        border: 1px solid rgba(239, 68, 68, 0.35);
        color: #f87171;
      }

      .action-btn.ban-btn:hover {
        background: #ef4444;
        color: #ffffff;
      }

      .action-btn.unban-btn {
        background: rgba(34, 197, 94, 0.15);
        border: 1px solid rgba(34, 197, 94, 0.35);
        color: #4ade80;
      }

      .action-btn.unban-btn:hover {
        background: #22c55e;
        color: #ffffff;
      }

      .delete-icon-btn {
        background: rgba(239, 68, 68, 0.12);
        border: 1px solid rgba(239, 68, 68, 0.3);
        color: #f87171;
        width: 32px;
        height: 32px;
        border-radius: 8px;
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        transition: all 0.2s ease;
      }

      .delete-icon-btn:hover {
        background: #ef4444;
        color: #ffffff;
      }

      .view-all-link {
        background: none;
        border: none;
        color: var(--accent-red, #14b8a6);
        font-size: 0.85rem;
        font-weight: 600;
        cursor: pointer;
      }

      /* ================= FILTERS & CHIPS ================= */
      .filter-row {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 1rem;
        flex-wrap: wrap;
      }

      .filter-search {
        position: relative;
        display: flex;
        align-items: center;
        flex: 1;
        min-width: 260px;
      }

      .filter-search i {
        position: absolute;
        left: 1rem;
        color: rgba(255, 255, 255, 0.4);
      }

      .dashboard-root.rtl .filter-search i {
        left: auto;
        right: 1rem;
      }

      .filter-search input {
        width: 100%;
        background: rgba(255, 255, 255, 0.05);
        border: 1px solid rgba(255, 255, 255, 0.1);
        border-radius: 12px;
        padding: 0.65rem 1rem 0.65rem 2.5rem;
        color: #ffffff;
        font-size: 0.9rem;
      }

      .dashboard-root.rtl .filter-search input {
        padding: 0.65rem 2.5rem 0.65rem 1rem;
      }

      .filter-chips {
        display: flex;
        align-items: center;
        gap: 0.5rem;
        flex-wrap: wrap;
      }

      .filter-chip {
        padding: 0.5rem 0.95rem;
        background: rgba(255, 255, 255, 0.05);
        border: 1px solid rgba(255, 255, 255, 0.1);
        border-radius: 50px;
        color: rgba(255, 255, 255, 0.7);
        font-size: 0.82rem;
        font-weight: 600;
        cursor: pointer;
        transition: all 0.2s ease;
      }

      .filter-chip:hover {
        background: rgba(255, 255, 255, 0.1);
        color: #ffffff;
      }

      .filter-chip.active {
        background: var(--accent-red, #14b8a6);
        border-color: var(--accent-red, #14b8a6);
        color: #ffffff;
        box-shadow: 0 0 15px rgba(20, 184, 166, 0.4);
      }

      /* ================= DISCOUNT CODES CREATOR ================= */
      .create-code-card {
        border-color: rgba(20, 184, 166, 0.3);
        background: linear-gradient(135deg, rgba(20, 184, 166, 0.06) 0%, rgba(14, 18, 26, 0.9) 100%);
      }

      .percent-presets {
        display: flex;
        gap: 0.75rem;
        flex-wrap: wrap;
        margin-top: 0.5rem;
      }

      .percent-btn {
        flex: 1;
        min-width: 80px;
        padding: 0.75rem;
        background: rgba(255, 255, 255, 0.05);
        border: 1px solid rgba(255, 255, 255, 0.12);
        border-radius: 12px;
        cursor: pointer;
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 0.2rem;
        transition: all 0.25s ease;
      }

      .percent-btn:hover {
        background: rgba(255, 255, 255, 0.1);
        border-color: rgba(255, 255, 255, 0.25);
      }

      .percent-btn.selected {
        background: linear-gradient(135deg, var(--accent-red, #14b8a6) 0%, #0d9488 100%);
        border-color: var(--accent-red, #14b8a6);
        box-shadow: 0 0 20px rgba(20, 184, 166, 0.4);
      }

      .percent-num {
        font-family: var(--font-heading, 'Outfit', sans-serif);
        font-size: 1.25rem;
        font-weight: 900;
        color: #ffffff;
      }

      .percent-sub {
        font-size: 0.65rem;
        font-weight: 700;
        color: rgba(255, 255, 255, 0.6);
      }

      .form-row-inputs {
        display: grid;
        grid-template-columns: 2fr 1fr 1fr 1.5fr;
        gap: 1rem;
        margin-top: 1.25rem;
        align-items: flex-end;
      }

      .form-field {
        display: flex;
        flex-direction: column;
        gap: 0.4rem;
      }

      .form-label {
        font-size: 0.8rem;
        font-weight: 600;
        color: rgba(255, 255, 255, 0.7);
      }

      .form-field input {
        background: rgba(11, 14, 20, 0.8);
        border: 1px solid rgba(255, 255, 255, 0.12);
        border-radius: 12px;
        padding: 0.75rem 1rem;
        color: #ffffff;
        font-size: 0.9rem;
      }

      .form-field input.uppercase-input {
        text-transform: uppercase;
        font-weight: 800;
        letter-spacing: 1px;
      }

      .input-with-action {
        display: flex;
        gap: 0.5rem;
      }

      .input-with-action input {
        flex: 1;
      }

      .generate-btn {
        background: rgba(255, 255, 255, 0.08);
        border: 1px solid rgba(255, 255, 255, 0.15);
        color: #ffffff;
        padding: 0 0.85rem;
        border-radius: 12px;
        font-size: 0.8rem;
        font-weight: 600;
        cursor: pointer;
        display: flex;
        align-items: center;
        gap: 0.35rem;
      }

      .submit-code-btn {
        width: 100%;
        padding: 0.75rem 1rem;
        font-size: 0.9rem;
      }

      /* Toggle Switch */
      .toggle-switch {
        position: relative;
        display: inline-block;
        width: 42px;
        height: 22px;
      }

      .toggle-switch input {
        opacity: 0;
        width: 0;
        height: 0;
      }

      .slider {
        position: absolute;
        cursor: pointer;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background-color: rgba(255, 255, 255, 0.15);
        transition: 0.3s;
        border-radius: 34px;
      }

      .slider:before {
        position: absolute;
        content: '';
        height: 16px;
        width: 16px;
        left: 3px;
        bottom: 3px;
        background-color: white;
        transition: 0.3s;
        border-radius: 50%;
      }

      input:checked + .slider {
        background-color: #22c55e;
      }

      input:checked + .slider:before {
        transform: translateX(20px);
      }

      .toggle-label {
        font-size: 0.75rem;
        margin-left: 0.5rem;
        color: rgba(255, 255, 255, 0.6);
      }

      .dashboard-root.rtl .toggle-label {
        margin-left: 0;
        margin-right: 0.5rem;
      }

      .usage-progress-wrap {
        display: flex;
        flex-direction: column;
        gap: 0.3rem;
        min-width: 130px;
      }

      .usage-text {
        font-size: 0.75rem;
        color: rgba(255, 255, 255, 0.6);
      }

      .progress-track {
        height: 6px;
        background: rgba(255, 255, 255, 0.08);
        border-radius: 10px;
        overflow: hidden;
      }

      .progress-fill {
        height: 100%;
        background: var(--accent-red, #14b8a6);
        border-radius: 10px;
        transition: width 0.4s ease;
      }

      .progress-fill.full {
        background: #ef4444;
      }

      .progress-fill.cyan-fill {
        background: #38bdf8;
      }

      .progress-fill.gold-fill {
        background: #facc15;
      }

      .progress-fill.purple-fill {
        background: #a855f7;
      }

      .progress-fill.blue-fill {
        background: #3b82f6;
      }

      .referral-progress-cell {
        display: flex;
        flex-direction: column;
        gap: 0.15rem;
      }

      .promo-audit-section {
        margin-top: 1.5rem;
        padding-top: 1rem;
        border-top: 1px solid rgba(255, 255, 255, 0.08);
      }

      .promo-audit-title {
        font-size: 0.88rem;
        font-weight: 700;
        color: #e2e8f0;
        margin: 0 0 0.75rem;
        display: flex;
        align-items: center;
        gap: 0.5rem;
      }

      .promo-audit-list {
        display: flex;
        flex-direction: column;
        gap: 0.5rem;
      }

      .promo-audit-item {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 0.75rem;
        padding: 0.6rem 0.8rem;
        border-radius: 10px;
        background: rgba(255, 255, 255, 0.03);
        border: 1px solid rgba(255, 255, 255, 0.06);
        font-size: 0.8rem;
        flex-wrap: wrap;
      }

      .audit-actor {
        color: #ffffff;
        font-weight: 600;
        margin-inline-start: 0.45rem;
      }

      .audit-details {
        color: rgba(255, 255, 255, 0.65);
        margin-inline-start: 0.35rem;
      }

      .env-hard-kill-banner {
        margin-top: 0.75rem;
        padding: 0.9rem 1.1rem;
        border-radius: 12px;
        background: rgba(239, 68, 68, 0.14);
        border: 1px solid rgba(239, 68, 68, 0.45);
        color: #fecaca;
        display: flex;
        align-items: flex-start;
        gap: 0.75rem;
        font-size: 0.84rem;
        line-height: 1.55;
      }

      .env-hard-kill-banner i {
        color: #f87171;
        margin-top: 0.15rem;
        font-size: 1rem;
      }

      .env-hard-kill-banner strong {
        display: block;
        color: #ffffff;
        margin-bottom: 0.2rem;
      }

      .env-hard-kill-banner p {
        margin: 0;
        color: #fecaca;
      }

      .security-notice-box {
        display: flex;
        align-items: flex-start;
        gap: 0.8rem;
        padding: 1rem 1.1rem;
        border-radius: 12px;
        background: rgba(20, 184, 166, 0.08);
        border: 1px solid rgba(20, 184, 166, 0.28);
        margin-bottom: 1.25rem;
        font-size: 0.84rem;
        line-height: 1.6;
      }

      .security-notice-box i {
        color: #2dd4bf;
        margin-top: 0.2rem;
      }

      .security-notice-box strong {
        display: block;
        color: #ffffff;
        margin-bottom: 0.25rem;
      }

      .security-notice-box p {
        margin: 0;
        color: #cbd5e1;
      }

      .session-revoke-box {
        padding-top: 1rem;
        border-top: 1px solid rgba(255, 255, 255, 0.08);
      }

      .revoke-sessions-btn {
        background: linear-gradient(135deg, #ef4444 0%, #b91c1c 100%) !important;
        box-shadow: 0 4px 15px rgba(239, 68, 68, 0.35) !important;
        width: 100%;
      }

      .diag-dot.offline {
        background: #ef4444;
        box-shadow: 0 0 8px #ef4444;
      }

      .diag-dot.pending {
        background: #facc15;
        box-shadow: 0 0 8px #facc15;
      }

      /* ================= REFERRALS TAB ================= */
      .concept-card {
        display: flex;
        align-items: center;
        gap: 1.5rem;
        background: linear-gradient(135deg, rgba(234, 179, 8, 0.08) 0%, rgba(14, 18, 26, 0.9) 100%);
        border-color: rgba(234, 179, 8, 0.3);
      }

      .gold-trophy {
        font-size: 3rem;
        color: #facc15;
        filter: drop-shadow(0 0 15px rgba(234, 179, 8, 0.5));
      }

      .concept-body h3 {
        margin: 0 0 0.4rem;
        font-size: 1.15rem;
      }

      .concept-body p {
        margin: 0;
        font-size: 0.88rem;
        color: rgba(255, 255, 255, 0.65);
        line-height: 1.5;
      }

      .rank-badge {
        font-size: 1.1rem;
        font-weight: 800;
      }

      /* ================= PLATFORM GRID (ANALYTICS) ================= */
      .platform-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
        gap: 1.5rem;
      }

      .platform-item {
        display: flex;
        flex-direction: column;
        gap: 0.65rem;
        padding: 1rem;
        background: rgba(255, 255, 255, 0.03);
        border-radius: 12px;
      }

      .platform-header {
        display: flex;
        align-items: center;
        justify-content: space-between;
      }

      .platform-icon {
        font-size: 0.85rem;
        font-weight: 600;
        display: flex;
        align-items: center;
        gap: 0.45rem;
      }

      /* ================= SETTINGS & DIAGNOSTICS ================= */
      .settings-grid {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 1.5rem;
      }

      .settings-form {
        display: flex;
        flex-direction: column;
        gap: 1rem;
      }

      .diagnostics-list {
        display: flex;
        flex-direction: column;
        gap: 0.85rem;
      }

      .diag-item {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 0.85rem 1rem;
        background: rgba(255, 255, 255, 0.03);
        border: 1px solid rgba(255, 255, 255, 0.06);
        border-radius: 12px;
      }

      .diag-left {
        display: flex;
        align-items: center;
        gap: 0.75rem;
      }

      .diag-dot {
        width: 8px;
        height: 8px;
        border-radius: 50%;
      }

      .diag-dot.online {
        background: #22c55e;
        box-shadow: 0 0 8px #22c55e;
      }

      .diag-left strong {
        font-size: 0.85rem;
        display: block;
      }

      .diag-left small {
        font-size: 0.72rem;
        color: rgba(255, 255, 255, 0.45);
      }

      /* ================= BUTTONS & ANIMATIONS ================= */
      .btn-primary {
        background: linear-gradient(135deg, var(--accent-red, #14b8a6) 0%, #0d9488 100%);
        color: #ffffff;
        border: none;
        padding: 0.65rem 1.25rem;
        border-radius: 12px;
        font-size: 0.85rem;
        font-weight: 700;
        cursor: pointer;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 0.5rem;
        box-shadow: 0 4px 15px rgba(20, 184, 166, 0.35);
        transition: all 0.25s ease;
      }

      .btn-primary:hover {
        transform: translateY(-2px);
        box-shadow: 0 8px 25px rgba(20, 184, 166, 0.5);
      }

      .animate-fade-in {
        animation: fadeIn 0.35s ease forwards;
      }

      .animate-slide-down {
        animation: slideDown 0.3s cubic-bezier(0.16, 1, 0.3, 1) forwards;
      }

      .animate-pulse {
        animation: pulseGlow 2s infinite ease-in-out;
      }

      @keyframes fadeIn {
        from { opacity: 0; transform: translateY(8px); }
        to { opacity: 1; transform: translateY(0); }
      }

      @keyframes slideDown {
        from { opacity: 0; transform: translateY(-20px); }
        to { opacity: 1; transform: translateY(0); }
      }

      @keyframes pulseGlow {
        0%, 100% { opacity: 1; }
        50% { opacity: 0.75; }
      }

      /* ================= PROMO MANAGEMENT EXTENSIONS ================= */
      .promo-grid-3 {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: 1rem;
      }

      .promo-grid-4 {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(210px, 1fr));
        gap: 1rem;
      }

      .promo-grid-2 {
        display: grid;
        grid-template-columns: repeat(2, 1fr);
        gap: 1rem;
      }

      .dash-select {
        width: 100%;
        padding: 0.72rem 0.9rem;
        border-radius: 10px;
        border: 1px solid rgba(255, 255, 255, 0.12);
        background: rgba(11, 14, 20, 0.9);
        color: #fff;
        font-size: 0.9rem;
        outline: none;
      }

      .promo-submit-row {
        margin-top: 1.25rem;
        display: flex;
        justify-content: flex-end;
      }

      .promo-alert-error {
        display: flex;
        align-items: center;
        gap: 0.6rem;
        background: rgba(239, 68, 68, 0.14);
        border: 1px solid rgba(239, 68, 68, 0.4);
        color: #fca5a5;
        padding: 0.75rem 1rem;
        border-radius: 12px;
        margin-bottom: 1rem;
        font-size: 0.88rem;
      }

      .promo-actions-group {
        display: flex;
        align-items: center;
        gap: 0.45rem;
      }

      .promo-icon-btn {
        width: 34px;
        height: 34px;
        border-radius: 9px;
        border: 1px solid rgba(255, 255, 255, 0.12);
        background: rgba(255, 255, 255, 0.05);
        color: #e2e8f0;
        cursor: pointer;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        transition: all 0.2s ease;
      }

      .promo-icon-btn.history:hover {
        background: rgba(56, 189, 248, 0.2);
        color: #38bdf8;
        border-color: rgba(56, 189, 248, 0.45);
      }

      .promo-icon-btn.edit:hover {
        background: rgba(212, 168, 67, 0.2);
        color: #f3d474;
        border-color: rgba(212, 168, 67, 0.45);
      }

      .empty-promo-state {
        text-align: center;
        padding: 2.5rem 1rem;
        color: rgba(255, 255, 255, 0.55);
      }

      .empty-promo-state i {
        font-size: 2rem;
        margin-bottom: 0.75rem;
        opacity: 0.5;
      }

      .promo-modal-backdrop {
        position: fixed;
        inset: 0;
        background: rgba(0, 0, 0, 0.72);
        backdrop-filter: blur(6px);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 200;
        padding: 1rem;
      }

      .promo-modal-card {
        width: 100%;
        max-width: 560px;
        max-height: 85vh;
        overflow-y: auto;
        background: #141923;
        border: 1px solid rgba(255, 255, 255, 0.12);
        border-radius: 20px;
        padding: 1.5rem;
      }

      .promo-modal-card.wide {
        max-width: 780px;
      }

      .promo-modal-footer {
        margin-top: 1.4rem;
        display: flex;
        justify-content: flex-end;
        gap: 0.75rem;
      }

      /* ================= RESPONSIVE DESIGN ================= */
      @media (max-width: 1024px) {
        .overview-grid-2,
        .settings-grid,
        .promo-grid-3,
        .promo-grid-2 {
          grid-template-columns: 1fr;
        }
      }

      @media (max-width: 860px) {
        .dashboard-sidebar {
          transform: translateX(-100%);
        }

        .dashboard-root.rtl .dashboard-sidebar {
          transform: translateX(100%);
        }

        .dashboard-sidebar.open,
        .dashboard-root.rtl .dashboard-sidebar.open {
          transform: translateX(0);
        }

        .sidebar-backdrop.active {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(0, 0, 0, 0.7);
          backdrop-filter: blur(4px);
          z-index: 95;
        }

        .mobile-close-btn,
        .mobile-sidebar-toggle {
          display: flex;
        }

        .dashboard-main {
          margin-left: 0 !important;
          margin-right: 0 !important;
        }

        .dashboard-topbar {
          padding: 0 1rem;
        }

        .dashboard-body {
          padding: 1rem;
        }

        .topbar-search {
          display: none;
        }
      }

      /* Users & Transformations Admin Gallery */
      .tr-toolbar {
        display: flex;
        gap: 0.6rem;
        flex-wrap: wrap;
        align-items: center;
      }
      .tr-search-input {
        background: #0b0e14;
        border: 1px solid rgba(255, 255, 255, 0.14);
        color: #fff;
        padding: 0.6rem 0.9rem;
        border-radius: 10px;
        min-width: 240px;
        font-size: 0.86rem;
      }
      .tr-error-banner {
        margin: 1rem 0;
        padding: 0.8rem 1rem;
        border-radius: 10px;
        background: rgba(239, 68, 68, 0.14);
        border: 1px solid rgba(239, 68, 68, 0.4);
        color: #fca5a5;
        font-size: 0.85rem;
      }
      .tr-empty-state {
        text-align: center;
        padding: 2.5rem 1rem;
        color: #94a3b8;
      }
      .tr-pagination {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-top: 1rem;
        gap: 0.75rem;
        flex-wrap: wrap;
      }
      .tr-modal-backdrop {
        position: fixed;
        inset: 0;
        background: rgba(5, 7, 12, 0.85);
        backdrop-filter: blur(8px);
        z-index: 2500;
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 1rem;
      }
      .tr-modal-card {
        background: #141923;
        border: 1px solid rgba(20, 184, 166, 0.3);
        border-radius: 20px;
        width: 100%;
        max-width: 980px;
        max-height: 90vh;
        display: flex;
        flex-direction: column;
        overflow: hidden;
      }
      .tr-modal-header {
        display: flex;
        justify-content: space-between;
        align-items: flex-start;
        padding: 1.25rem 1.5rem;
        border-bottom: 1px solid rgba(255, 255, 255, 0.08);
      }
      .tr-close-btn {
        background: rgba(255, 255, 255, 0.08);
        border: 1px solid rgba(255, 255, 255, 0.16);
        color: #fff;
        width: 34px;
        height: 34px;
        border-radius: 10px;
        font-size: 1.3rem;
        cursor: pointer;
      }
      .tr-modal-body {
        padding: 1.25rem 1.5rem;
        overflow-y: auto;
      }
      .tr-meta-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(170px, 1fr));
        gap: 0.75rem;
        margin-bottom: 1rem;
      }
      .tr-meta-box {
        background: #0b0e14;
        border: 1px solid rgba(255, 255, 255, 0.08);
        border-radius: 12px;
        padding: 0.75rem 0.9rem;
        display: flex;
        flex-direction: column;
        gap: 0.25rem;
      }
      .tr-meta-lbl {
        font-size: 0.74rem;
        color: #94a3b8;
      }
      .tr-filter-row {
        display: flex;
        justify-content: space-between;
        align-items: center;
        flex-wrap: wrap;
        gap: 0.75rem;
        margin-bottom: 1rem;
      }
      .tr-pill-group {
        display: flex;
        gap: 0.45rem;
        flex-wrap: wrap;
      }
      .tr-filter-pill {
        background: #0b0e14;
        border: 1px solid rgba(255, 255, 255, 0.14);
        color: #cbd5e1;
        padding: 0.4rem 0.8rem;
        border-radius: 999px;
        font-size: 0.76rem;
        font-weight: 700;
        cursor: pointer;
      }
      .tr-filter-pill.active {
        background: rgba(20, 184, 166, 0.2);
        border-color: #14b8a6;
        color: #5eead4;
      }
      .tr-select {
        background: #0b0e14;
        border: 1px solid rgba(255, 255, 255, 0.14);
        color: #fff;
        padding: 0.4rem 0.75rem;
        border-radius: 10px;
        font-size: 0.8rem;
      }
      .tr-photo-grid {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(210px, 1fr));
        gap: 1rem;
      }
      .tr-photo-card {
        background: #0b0e14;
        border: 1px solid rgba(255, 255, 255, 0.09);
        border-radius: 14px;
        overflow: hidden;
        cursor: pointer;
        transition: border-color 0.2s ease, transform 0.2s ease;
      }
      .tr-photo-card:hover {
        border-color: #14b8a6;
        transform: translateY(-2px);
      }
      .tr-photo-img-wrap {
        position: relative;
        height: 220px;
        background: #111622;
      }
      .tr-photo-img-wrap img {
        width: 100%;
        height: 100%;
        object-fit: cover;
      }
      .tr-type-badge {
        position: absolute;
        top: 8px;
        left: 8px;
        background: rgba(11, 14, 20, 0.82);
        border: 1px solid rgba(255, 255, 255, 0.25);
        color: #fff;
        font-size: 0.68rem;
        font-weight: 800;
        padding: 0.2rem 0.55rem;
        border-radius: 8px;
      }
      .tr-type-badge.before {
        border-color: #d4a843;
        color: #f3d27a;
      }
      .tr-type-badge.after {
        border-color: #14b8a6;
        color: #5eead4;
      }
      .tr-photo-meta {
        padding: 0.75rem;
        display: flex;
        flex-direction: column;
        gap: 0.25rem;
      }
      .tr-photo-name {
        font-size: 0.82rem;
        font-weight: 700;
        color: #fff;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .tr-photo-date {
        font-size: 0.72rem;
        color: #94a3b8;
      }
      .tr-photo-plan {
        font-size: 0.74rem;
        color: #14b8a6;
        display: flex;
        align-items: center;
        gap: 0.35rem;
      }
      .tr-lightbox-backdrop {
        position: fixed;
        inset: 0;
        background: rgba(0, 0, 0, 0.92);
        z-index: 3000;
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 1.5rem;
      }
      .tr-lightbox-inner {
        position: relative;
        max-width: 92vw;
        max-height: 90vh;
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 0.75rem;
      }
      .tr-lightbox-img {
        max-width: 90vw;
        max-height: 78vh;
        border-radius: 14px;
        object-fit: contain;
        border: 1px solid rgba(20, 184, 166, 0.4);
      }
      .tr-lightbox-caption {
        color: #e2e8f0;
        font-size: 0.86rem;
        display: flex;
        gap: 0.5rem;
        flex-wrap: wrap;
        justify-content: center;
      }
    `,
  ],
})
export class DashboardComponent implements OnInit, OnDestroy {
  authService = inject(AdminAuthService);
  dataService = inject(AdminDataService);
  langService = inject(LanguageService);
  router = inject(Router);
  route = inject(ActivatedRoute);

  readonly Math = Math;
  activeTab = signal<DashboardTab>('overview');
  isMobileSidebarOpen = signal<boolean>(false);
  isRefreshing = signal<boolean>(false);
  toastMessage = signal<string | null>(null);
  toastType = signal<'success' | 'error' | 'warning'>('success');
  revokeSessionsWarning = signal<boolean>(false);

  // Filters & Search State (all reactive signals)
  globalSearch = signal<string>('');
  userSearch = signal<string>('');
  userFilterStatus = signal<'all' | 'active' | 'gold_streak' | 'banned'>('all');
  subGatewayFilter = signal<'all' | 'Kashier' | 'Promo'>('all');

  // Per-item in-flight guards to prevent double-click races
  banningUserIds = signal<Set<string>>(new Set());
  togglingPromoIds = signal<Set<string>>(new Set());
  deletingPromoIds = signal<Set<string>>(new Set());
  revokingSessions = signal<boolean>(false);

  // Dynamic date helpers (never hardcode stale expiry dates)
  readonly todayIsoDate = this.formatLocalDateIso(new Date());

  // Promo code creation & management state
  promoSaving = signal<boolean>(false);
  newDiscountCode = '';
  newPromoPlanType: PromoPlanType = 'gold';
  newPromoDurationType: PromoDurationType = '1_month';
  newPromoCustomDays = 30;
  newPromoRewardType: PromoRewardType = 'free';
  newPromoDiscountValue = 25;
  newDiscountMaxUses = 100;
  newDiscountExpiry = this.getDefaultExpiryDate(30);

  // Edit promo modal state
  editingPromo = signal<DiscountCodeItem | null>(null);
  editPromoPlanType: PromoPlanType = 'both';
  editPromoDurationType: PromoDurationType = '1_month';
  editPromoCustomDays = 30;
  editPromoRewardType: PromoRewardType = 'percentage';
  editPromoDiscountValue = 20;
  editPromoMaxUses = 100;
  editPromoExpiry = '';

  // Redemption history modal state
  historyPromo = signal<DiscountCodeItem | null>(null);
  historyLoading = signal<boolean>(false);
  historyRedemptions = signal<PromoRedemptionItem[]>([]);
  historyAuditLog = signal<PromoAuditLogItem[]>([]);

  // Emergency AI Kill Switch reason
  aiKillSwitchReason = '';

  // Users & Transformations Admin Review state
  trSearchQuery = '';
  trDetailLoading = signal<boolean>(false);
  selectedTrUser = signal<AdminUserTransformationDetail | null>(null);
  trPhotoTypeFilter = signal<string>('all');
  trPlanFilter = signal<string>('');
  trSortNewestFirst = signal<boolean>(false);
  lightboxPhoto = signal<AdminTransformationPhoto | null>(null);

  private trRequestSeq = 0;
  private redemptionHistoryReqSeq = 0;
  private toastTimer: ReturnType<typeof setTimeout> | null = null;

  private formatLocalDateIso(date: Date): string {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  }

  private getDefaultExpiryDate(daysFromNow: number): string {
    const d = new Date();
    d.setDate(d.getDate() + daysFromNow);
    return this.formatLocalDateIso(d);
  }

  @HostListener('document:keydown.escape')
  onEscapeKey(): void {
    if (this.lightboxPhoto()) {
      this.lightboxPhoto.set(null);
      return;
    }
    if (this.selectedTrUser() || this.trDetailLoading()) {
      this.closeUserTransformationDetail();
      return;
    }
    if (this.editingPromo()) {
      this.closeEditPromo();
      return;
    }
    if (this.historyPromo()) {
      this.closeRedemptionHistory();
    }
  }

  ngOnInit(): void {
    // Load 100% live MongoDB data immediately on dashboard open
    void Promise.all([
      this.dataService.fetchDashboardSummary(),
      this.dataService.fetchPromoCodes(),
      this.dataService.fetchUsersTransformations(1, this.trSearchQuery),
      this.dataService.fetchFeatureFlags(),
    ]);

    // Read :tab route param if specified
    this.route.params.subscribe((params) => {
      if (params['tab']) {
        const tab = params['tab'] as DashboardTab;
        if (
          [
            'overview',
            'users',
            'transformations',
            'subscriptions',
            'preregister',
            'discounts',
            'referrals',
            'analytics',
            'settings',
          ].includes(tab)
        ) {
          this.activeTab.set(tab);
        }
      }
    });
  }

  ngOnDestroy(): void {
    if (this.toastTimer) {
      clearTimeout(this.toastTimer);
      this.toastTimer = null;
    }
  }

  availableTrPlans = computed(() => {
    const photos = this.selectedTrUser()?.transformations || [];
    const set = new Set<string>();
    for (const p of photos) {
      const label = p.planName || p.workoutPlanId;
      if (label) set.add(label);
    }
    return Array.from(set);
  });

  filteredTrPhotos = computed(() => {
    const photos = [...(this.selectedTrUser()?.transformations || [])];
    const typeFilter = this.trPhotoTypeFilter();
    const planFilter = this.trPlanFilter();
    const filtered = photos.filter((p) => {
      if (typeFilter !== 'all' && p.photoType !== typeFilter) return false;
      if (planFilter) {
        const label = p.planName || p.workoutPlanId || '';
        if (label !== planFilter) return false;
      }
      return true;
    });
    filtered.sort((a, b) => {
      const da = new Date(a.uploadedAt).getTime();
      const db = new Date(b.uploadedAt).getTime();
      return this.trSortNewestFirst() ? db - da : da - db;
    });
    return filtered;
  });

  openTransformationsTab(): void {
    this.selectTab('transformations');
    void this.dataService.fetchUsersTransformations(1, this.trSearchQuery);
  }

  searchTransformationUsers(): void {
    void this.dataService.fetchUsersTransformations(1, this.trSearchQuery);
  }

  loadTransformationPage(page: number): void {
    void this.dataService.fetchUsersTransformations(page, this.trSearchQuery);
  }

  async openUserTransformationDetail(u: AdminTransformationUserRow): Promise<void> {
    const reqId = ++this.trRequestSeq;
    this.trDetailLoading.set(true);
    this.selectedTrUser.set(null);
    this.trPhotoTypeFilter.set('all');
    this.trPlanFilter.set('');
    this.trSortNewestFirst.set(false);
    const res = await this.dataService.fetchUserTransformationGallery(u.userId);
    // Ignore stale response if another user was opened or modal was closed
    if (reqId !== this.trRequestSeq) {
      return;
    }
    this.trDetailLoading.set(false);
    if (res.success && res.data) {
      this.selectedTrUser.set(res.data);
    } else {
      this.showToast(
        res.message ||
          (this.langService.isArabic()
            ? 'تعذر تحميل معرض صور التحول لهذا المستخدم.'
            : 'Could not load user transformation gallery.'),
        'error'
      );
    }
  }

  closeUserTransformationDetail(): void {
    ++this.trRequestSeq;
    this.trDetailLoading.set(false);
    this.selectedTrUser.set(null);
    this.lightboxPhoto.set(null);
  }

  selectTab(tab: DashboardTab, preserveSearch = false): void {
    const prevTab = this.activeTab();
    this.activeTab.set(tab);
    if (!preserveSearch && prevTab !== tab) {
      this.globalSearch.set('');
      this.userSearch.set('');
    }
    this.closeMobileSidebar();
    void this.router.navigate(['/admin/dashboard', tab], { replaceUrl: true });
  }

  onGlobalSearchChange(val: string): void {
    this.globalSearch.set(val);
    const tab = this.activeTab();
    if (tab === 'users') {
      this.userSearch.set(val);
    } else if (tab === 'transformations') {
      this.trSearchQuery = val;
    }
  }

  onGlobalSearchEnter(): void {
    const q = this.globalSearch().trim();
    const tab = this.activeTab();
    if (tab === 'transformations') {
      this.trSearchQuery = q;
      this.searchTransformationUsers();
      return;
    }
    if (q && (tab === 'overview' || tab === 'analytics' || tab === 'settings')) {
      this.userSearch.set(q);
      this.selectTab('users', true);
    }
  }

  getGlobalSearchPlaceholder(): string {
    const isAr = this.langService.isArabic();
    switch (this.activeTab()) {
      case 'users':
        return isAr ? 'تصفية المستخدمين...' : 'Filter users...';
      case 'transformations':
        return isAr ? 'بحث التحولات (Enter)...' : 'Search transformations (Enter)...';
      case 'subscriptions':
        return isAr ? 'تصفية الاشتراكات...' : 'Filter subscriptions...';
      case 'preregister':
        return isAr ? 'تصفية المسجلين...' : 'Filter pre-registers...';
      case 'discounts':
        return isAr ? 'تصفية أكواد الخصم...' : 'Filter promo codes...';
      case 'referrals':
        return isAr ? 'تصفية المحيلين...' : 'Filter referrers...';
      default:
        return isAr ? 'بحث المستخدمين (Enter)...' : 'Search users (Enter)...';
    }
  }

  toggleMobileSidebar(): void {
    this.isMobileSidebarOpen.update((v) => !v);
  }

  closeMobileSidebar(): void {
    this.isMobileSidebarOpen.set(false);
  }

  getTabTitle(): string {
    const titles: Record<DashboardTab, { en: string; ar: string }> = {
      overview: { en: 'Mission Control Overview', ar: 'نظرة عامة على المنظومة' },
      users: { en: 'Subscribers & User Management', ar: 'إدارة المستخدمين والمشتركين' },
      transformations: { en: 'Users & Transformations', ar: 'المستخدمون وصور التحول' },
      subscriptions: { en: 'Subscriptions & Revenue Gateways', ar: 'الاشتراكات وبوابات الدفع' },
      preregister: { en: 'Early Access Leads', ar: 'قائمة المسجلين للوصول المبكر' },
      discounts: { en: 'Discount Codes & Promo Coupons', ar: 'إدارة أكواد الخصم والكوبونات' },
      referrals: { en: 'Referrals Network & Gold VIP', ar: 'شبكة الإحالات ومكافآت الـ VIP' },
      analytics: { en: 'Live Platform Analytics', ar: 'تحليلات النشاط المباشرة' },
      settings: { en: 'Admin Security & Diagnostics', ar: 'إعدادات المنظومة والأمان' },
    };
    const current = titles[this.activeTab()];
    return this.langService.isArabic() ? current.ar : current.en;
  }

  formatStatusLabel(status: string): string {
    const s = String(status || '').toLowerCase();
    if (!this.langService.isArabic()) {
      return status || '—';
    }
    const map: Record<string, string> = {
      active: 'نشط',
      expired: 'منتهي',
      free: 'مجاني',
      banned: 'محظور',
      suspended: 'موقوف',
      refunded: 'مسترد',
      none: 'لا يوجد',
    };
    return map[s] || status;
  }

  formatPlanLabel(plan: string): string {
    const p = String(plan || '').trim().toLowerCase();
    const isAr = this.langService.isArabic();
    if (!p || p === 'none' || p === 'free') {
      return isAr ? 'مجاني' : 'Free';
    }
    return plan;
  }

  promoDurationOptions(
    rewardType: PromoRewardType
  ): Array<{ value: PromoDurationType; en: string; ar: string }> {
    if (rewardType === 'free') {
      return [
        { value: '7_days', en: '7 Days', ar: '7 أيام' },
        { value: '14_days', en: '14 Days', ar: '14 يوماً' },
        { value: '1_month', en: '1 Month (30 Days)', ar: 'شهر واحد (30 يوماً)' },
        { value: '3_months', en: '3 Months (90 Days)', ar: '3 شهور (90 يوماً)' },
        { value: '6_months', en: '6 Months (180 Days)', ar: '6 شهور (180 يوماً)' },
        { value: '12_months', en: '12 Months (365 Days)', ar: 'سنة كاملة (365 يوماً)' },
        { value: 'custom', en: 'Custom Days', ar: 'مدة مخصصة بالأيام' },
      ];
    }
    return [
      { value: 'all_cycles', en: 'All Billing Cycles', ar: 'كل دورات الفوترة' },
      { value: '1_month', en: '1 Month Cycle Only', ar: 'دورة شهر واحد فقط' },
      { value: '3_months', en: '3 Months Cycle Only', ar: 'دورة 3 شهور فقط' },
      { value: '6_months', en: '6 Months Cycle Only', ar: 'دورة 6 شهور فقط' },
      { value: '12_months', en: '12 Months Cycle Only', ar: 'دورة 12 شهراً فقط' },
      { value: '6_or_12_months', en: '6 or 12 Months', ar: '6 أو 12 شهر' },
    ];
  }

  promoScopeLabel(code: DiscountCodeItem): string {
    const isAr = this.langService.isArabic();
    switch (code.durationType) {
      case 'all_cycles':
        return isAr ? 'كل الدورات' : 'All Cycles';
      case '1_month':
        return isAr ? 'شهري' : '1 Month';
      case '3_months':
        return isAr ? '3 شهور' : '3 Months';
      case '6_months':
        return isAr ? '6 شهور' : '6 Months';
      case '12_months':
        return isAr ? 'سنوي' : '12 Months';
      case '6_or_12_months':
        return isAr ? '6 أو 12 شهر' : '6 or 12 Months';
      default:
        return code.durationLabel;
    }
  }

  onTogglePersonalPromos(include: boolean): void {
    void this.dataService.fetchPromoCodes({ page: 1, includePersonal: include });
  }

  loadPromoPage(page: number): void {
    void this.dataService.fetchPromoCodes({ page });
  }

  formatPhotoTypeLabel(type: string): string {
    const t = String(type || '').toLowerCase();
    if (!this.langService.isArabic()) {
      return t.toUpperCase();
    }
    const map: Record<string, string> = {
      all: 'الكل',
      before: 'قبل',
      progress: 'تقدم',
      after: 'بعد',
    };
    return map[t] || type;
  }

  getUsagePercent(code: DiscountCodeItem): number {
    if (!code.maxRedemptions || code.maxRedemptions <= 0) return 0;
    return Math.min(
      100,
      Math.max(0, Math.round((code.redemptionCount / code.maxRedemptions) * 100))
    );
  }

  getRemainingQualified(leader: ReferrerLeaderboardItem): number {
    return Math.max(0, 5 - Number(leader.qualifiedReferred ?? 0));
  }

  getReferrerDiscountPercent(r: ReferrerLeaderboardItem): number {
    const unlocked = Boolean(r.unlocked50Percent);
    const redeemed = Boolean(r.redeemed50Percent);
    return unlocked || redeemed ? 40 : Number(r.referralDiscountPercent || 0);
  }

  isBanningUser(id: string): boolean {
    return this.banningUserIds().has(id);
  }

  isTogglingPromo(id: string): boolean {
    return this.togglingPromoIds().has(id);
  }

  isDeletingPromo(id: string): boolean {
    return this.deletingPromoIds().has(id);
  }

  activeSubscriptionsCount = computed(() => {
    return this.dataService.subscriptions().filter((s) => s.status === 'active').length;
  });

  recentSubscriptions = computed(() => {
    return this.dataService.subscriptions().slice(0, 5);
  });

  filteredUsers = computed(() => {
    let list = this.dataService.users();
    const q = this.userSearch().trim().toLowerCase();
    if (q) {
      list = list.filter(
        (u) =>
          u.name.toLowerCase().includes(q) ||
          u.email.toLowerCase().includes(q) ||
          u.referralCode.toLowerCase().includes(q)
      );
    }
    const filter = this.userFilterStatus();
    if (filter === 'active') {
      list = list.filter((u) => u.subscription.status === 'active');
    } else if (filter === 'gold_streak') {
      list = list.filter(
        (u) => u.earned50PercentGoldDiscount || Boolean(u.referral50DiscountRedeemed)
      );
    } else if (filter === 'banned') {
      list = list.filter((u) => u.isBanned);
    }
    return list;
  });

  filteredSubscriptions = computed(() => {
    let list = this.dataService.subscriptions();
    const g = this.subGatewayFilter();
    if (g !== 'all') {
      list = list.filter((s) => s.gateway === g);
    }
    const q = this.activeTab() === 'subscriptions' ? this.globalSearch().trim().toLowerCase() : '';
    if (q) {
      list = list.filter(
        (s) =>
          s.orderId.toLowerCase().includes(q) ||
          s.userName.toLowerCase().includes(q) ||
          s.userEmail.toLowerCase().includes(q) ||
          s.planName.toLowerCase().includes(q)
      );
    }
    return list;
  });

  filteredPreRegisters = computed(() => {
    let list = this.dataService.preRegisters();
    const q = this.activeTab() === 'preregister' ? this.globalSearch().trim().toLowerCase() : '';
    if (q) {
      list = list.filter(
        (item) =>
          item.email.toLowerCase().includes(q) ||
          item.referenceId.toLowerCase().includes(q)
      );
    }
    return list;
  });

  filteredDiscountCodes = computed(() => {
    let list = this.dataService.discountCodes();
    const q = this.activeTab() === 'discounts' ? this.globalSearch().trim().toLowerCase() : '';
    if (q) {
      list = list.filter(
        (c) =>
          c.code.toLowerCase().includes(q) ||
          c.planType.toLowerCase().includes(q)
      );
    }
    return list;
  });

  filteredReferrerLeaderboard = computed(() => {
    let list = this.dataService.referrerLeaderboard();
    const q = this.activeTab() === 'referrals' ? this.globalSearch().trim().toLowerCase() : '';
    if (q) {
      list = list.filter(
        (r) =>
          r.name.toLowerCase().includes(q) ||
          r.email.toLowerCase().includes(q) ||
          r.referralCode.toLowerCase().includes(q)
      );
    }
    return list;
  });

  private addToIdSet(sig: typeof this.banningUserIds, id: string): void {
    sig.update((curr) => {
      const next = new Set(curr);
      next.add(id);
      return next;
    });
  }

  private removeFromIdSet(sig: typeof this.banningUserIds, id: string): void {
    sig.update((curr) => {
      const next = new Set(curr);
      next.delete(id);
      return next;
    });
  }

  // Actions
  async toggleBan(user: UserItem): Promise<void> {
    if (this.isBanningUser(user.id)) return;
    const isAr = this.langService.isArabic();
    const targetBanned = !user.isBanned;
    const confirmMsg = targetBanned
      ? isAr
        ? `هل أنت متأكد من حظر المستخدم "${user.name}" (${user.email})؟ سيتم إبطال جلساته النشطة فوراً.`
        : `Are you sure you want to BAN "${user.name}" (${user.email})? Their active sessions will be revoked immediately.`
      : isAr
        ? `هل أنت متأكد من إلغاء حظر المستخدم "${user.name}" (${user.email})؟`
        : `Are you sure you want to UNBAN "${user.name}" (${user.email})?`;

    if (!window.confirm(confirmMsg)) {
      return;
    }

    this.addToIdSet(this.banningUserIds, user.id);
    try {
      const res = await this.dataService.toggleBanUser(user.id, targetBanned);
      if (!res.success) {
        this.showToast(
          res.message ||
            (isAr ? 'فشل تحديث حالة الحظر.' : 'Failed to update ban status.'),
          'error'
        );
        return;
      }
      const msg = res.isBanned
        ? isAr
          ? `تم حظر ${user.name}`
          : `Banned ${user.name}`
        : isAr
          ? `تم إلغاء حظر ${user.name}`
          : `Unbanned ${user.name}`;
      this.showToast(msg);
    } finally {
      this.removeFromIdSet(this.banningUserIds, user.id);
    }
  }

  generateRandomCode(): void {
    const prefix =
      this.newPromoPlanType === 'silver'
        ? 'SILVER'
        : this.newPromoPlanType === 'gold'
          ? 'GOLD'
          : 'GETFIT';
    const rand = Math.random().toString(36).substring(2, 7).toUpperCase();
    this.newDiscountCode = `${prefix}-${rand}`;
  }

  onNewRewardTypeChange(nextType: PromoRewardType): void {
    const prevType = this.newPromoRewardType;
    this.newPromoRewardType = nextType;
    if (nextType === 'free') {
      this.newPromoDiscountValue = 100;
      if (
        this.newPromoDurationType === 'all_cycles' ||
        this.newPromoDurationType === '6_or_12_months'
      ) {
        this.newPromoDurationType = '1_month';
      }
    } else {
      if (
        prevType === 'free' ||
        this.newPromoDurationType === '7_days' ||
        this.newPromoDurationType === '14_days' ||
        this.newPromoDurationType === 'custom'
      ) {
        this.newPromoDurationType = 'all_cycles';
      }
      if (nextType === 'percentage') {
        const curr = Number(this.newPromoDiscountValue);
        this.newPromoDiscountValue =
          Number.isFinite(curr) && curr >= 1 && curr <= 100 ? curr : 25;
      } else if (nextType === 'fixed') {
        const curr = Number(this.newPromoDiscountValue);
        this.newPromoDiscountValue =
          Number.isFinite(curr) && curr >= 1 && curr <= 50000 ? curr : 100;
      }
    }
  }

  onEditRewardTypeChange(nextType: PromoRewardType): void {
    const prevType = this.editPromoRewardType;
    this.editPromoRewardType = nextType;
    if (nextType === 'free') {
      this.editPromoDiscountValue = 100;
      if (
        this.editPromoDurationType === 'all_cycles' ||
        this.editPromoDurationType === '6_or_12_months'
      ) {
        this.editPromoDurationType = '1_month';
      }
    } else {
      if (
        prevType === 'free' ||
        this.editPromoDurationType === '7_days' ||
        this.editPromoDurationType === '14_days' ||
        this.editPromoDurationType === 'custom'
      ) {
        this.editPromoDurationType = 'all_cycles';
      }
      if (nextType === 'percentage') {
        const curr = Number(this.editPromoDiscountValue);
        this.editPromoDiscountValue =
          Number.isFinite(curr) && curr >= 1 && curr <= 100 ? curr : 20;
      } else if (nextType === 'fixed') {
        const curr = Number(this.editPromoDiscountValue);
        this.editPromoDiscountValue =
          Number.isFinite(curr) && curr >= 1 && curr <= 50000 ? curr : 100;
      }
    }
  }

  private validatePromoForm(input: {
    durationType: PromoDurationType;
    customDurationDays: unknown;
    rewardType: PromoRewardType;
    discountValue: unknown;
    maxRedemptions: unknown;
    minRedemptions?: number;
    expiresAt: string;
  }): string | null {
    const isAr = this.langService.isArabic();
    const minRedemptions = Math.max(1, input.minRedemptions ?? 1);
    const maxRedemptions = Number(input.maxRedemptions);
    if (
      !Number.isInteger(maxRedemptions) ||
      maxRedemptions < 1 ||
      maxRedemptions > 1000000
    ) {
      return isAr
        ? 'الحد الأقصى للاستخدام يجب أن يكون رقماً صحيحاً بين 1 و 1,000,000.'
        : 'Max redemptions must be a whole number between 1 and 1,000,000.';
    }

    if (maxRedemptions < minRedemptions) {
      return isAr
        ? `الحد الأقصى للاستخدام لا يمكن أن يقل عن عدد الاستخدامات الحالية (${minRedemptions}).`
        : `Max redemptions cannot be less than current redemption count (${minRedemptions}).`;
    }

    if (
      input.rewardType !== 'free' &&
      (input.durationType === '7_days' ||
        input.durationType === '14_days' ||
        input.durationType === 'custom')
    ) {
      return isAr
        ? 'خصومات النسبة والمبلغ الثابت تدعم دورات الفوترة فقط أو كل الدورات.'
        : 'Percentage and fixed discounts only support billing cycles or All Cycles.';
    }

    if (input.durationType === 'custom') {
      const customDays = Number(input.customDurationDays);
      if (!Number.isInteger(customDays) || customDays < 1 || customDays > 730) {
        return isAr
          ? 'عدد الأيام المخصص يجب أن يكون رقماً صحيحاً بين 1 و 730.'
          : 'Custom duration days must be a whole number between 1 and 730.';
      }
    }

    if (input.rewardType === 'percentage') {
      const pct = Number(input.discountValue);
      if (!Number.isFinite(pct) || pct < 1 || pct > 100) {
        return isAr
          ? 'نسبة الخصم يجب أن تكون بين 1% و 100%.'
          : 'Percentage discount must be between 1% and 100%.';
      }
      if (pct === 100 && input.durationType === 'all_cycles') {
        return isAr
          ? 'لا يمكن استخدام خصم 100% مع خيار "كل الدورات". اختر دورة فوترة محددة أو استخدم نوع المكافأة "مجاني".'
          : '100% percentage discount cannot be combined with All Cycles. Choose a specific billing cycle or use a Free reward.';
      }
    } else if (input.rewardType === 'fixed') {
      const fixedVal = Number(input.discountValue);
      if (!Number.isFinite(fixedVal) || fixedVal < 1 || fixedVal > 50000) {
        return isAr
          ? 'قيمة الخصم الثابت يجب أن تكون بين 1 و 50,000 جنيه.'
          : 'Fixed discount value must be between 1 and 50,000 EGP.';
      }
      if (fixedVal >= 400 && input.durationType === 'all_cycles') {
        return isAr
          ? 'الخصم الثابت بقيمة 400 جنيه أو أكثر لا يمكن دمجه مع خيار "كل الدورات" لتجنب تصفير سعر الباقات.'
          : 'Fixed discount of 400 EGP or more cannot be combined with All Cycles to prevent zeroing out subscription plans.';
      }
    }

    if (input.expiresAt && input.expiresAt < this.todayIsoDate) {
      return isAr
        ? 'تاريخ الانتهاء لا يمكن أن يكون في الماضي.'
        : 'Expiration date cannot be in the past.';
    }

    return null;
  }

  async onCreateDiscountCode(): Promise<void> {
    if (this.promoSaving()) return;

    const validationError = this.validatePromoForm({
      durationType: this.newPromoDurationType,
      customDurationDays: this.newPromoCustomDays,
      rewardType: this.newPromoRewardType,
      discountValue: this.newPromoDiscountValue,
      maxRedemptions: this.newDiscountMaxUses,
      expiresAt: this.newDiscountExpiry,
    });
    if (validationError) {
      this.showToast(validationError, 'error');
      return;
    }

    this.promoSaving.set(true);
    try {
      const res = await this.dataService.createPromoCode({
        code: this.newDiscountCode.trim() || undefined,
        autoGenerate: !this.newDiscountCode.trim(),
        planType: this.newPromoPlanType,
        durationType: this.newPromoDurationType,
        customDurationDays:
          this.newPromoDurationType === 'custom'
            ? Number(this.newPromoCustomDays)
            : undefined,
        rewardType: this.newPromoRewardType,
        discountValue:
          this.newPromoRewardType === 'free'
            ? 100
            : Number(this.newPromoDiscountValue),
        maxRedemptions: Number(this.newDiscountMaxUses),
        expiresAt: this.newDiscountExpiry || null,
        isActive: true,
      });

      this.showToast(res.message, res.success ? 'success' : 'error');
      if (res.success) {
        this.newDiscountCode = '';
        this.newDiscountExpiry = this.getDefaultExpiryDate(30);
      }
    } finally {
      this.promoSaving.set(false);
    }
  }

  async toggleCode(id: string): Promise<void> {
    if (this.isTogglingPromo(id)) return;
    this.addToIdSet(this.togglingPromoIds, id);
    try {
      const res = await this.dataService.toggleDiscountCode(id);
      if (res.success) {
        this.showToast(
          this.langService.isArabic()
            ? 'تم تحديث حالة الكود بنجاح'
            : 'Promo code status updated'
        );
      } else {
        this.showToast(
          res.message ||
            (this.langService.isArabic()
              ? 'فشل تحديث حالة الكود.'
              : 'Failed to update promo code status.'),
          'error'
        );
      }
    } finally {
      this.removeFromIdSet(this.togglingPromoIds, id);
    }
  }

  async deleteCode(code: DiscountCodeItem): Promise<void> {
    if (this.isDeletingPromo(code.id)) return;
    const isAr = this.langService.isArabic();
    const confirmMsg = isAr
      ? `هل أنت متأكد من حذف / تعطيل كود الخصم "${code.code}"؟`
      : `Are you sure you want to delete / deactivate promo code "${code.code}"?`;

    if (!window.confirm(confirmMsg)) {
      return;
    }

    this.addToIdSet(this.deletingPromoIds, code.id);
    try {
      const res = await this.dataService.deleteDiscountCode(code.id);
      this.showToast(res.message, res.success ? 'success' : 'error');
    } finally {
      this.removeFromIdSet(this.deletingPromoIds, code.id);
    }
  }

  openEditPromo(code: DiscountCodeItem): void {
    this.editingPromo.set(code);
    this.editPromoPlanType = code.planType;
    this.editPromoDurationType = code.durationType;
    this.editPromoCustomDays = code.durationDays;
    this.editPromoRewardType = code.rewardType;
    this.editPromoDiscountValue = code.discountValue;
    this.editPromoMaxUses = code.maxRedemptions;
    this.editPromoExpiry = code.expiresAt || '';
  }

  closeEditPromo(): void {
    this.editingPromo.set(null);
  }

  async saveEditedPromo(): Promise<void> {
    const target = this.editingPromo();
    if (!target || this.promoSaving()) return;

    const validationError = this.validatePromoForm({
      durationType: this.editPromoDurationType,
      customDurationDays: this.editPromoCustomDays,
      rewardType: this.editPromoRewardType,
      discountValue: this.editPromoDiscountValue,
      maxRedemptions: this.editPromoMaxUses,
      minRedemptions: Math.max(1, target.redemptionCount),
      expiresAt: this.editPromoExpiry,
    });
    if (validationError) {
      this.showToast(validationError, 'error');
      return;
    }

    this.promoSaving.set(true);
    try {
      const res = await this.dataService.updatePromoCode(target.id, {
        planType: this.editPromoPlanType,
        durationType: this.editPromoDurationType,
        customDurationDays:
          this.editPromoDurationType === 'custom'
            ? Number(this.editPromoCustomDays)
            : undefined,
        rewardType: this.editPromoRewardType,
        discountValue:
          this.editPromoRewardType === 'free'
            ? 100
            : Number(this.editPromoDiscountValue),
        maxRedemptions: Number(this.editPromoMaxUses),
        expiresAt: this.editPromoExpiry || null,
      });
      this.showToast(res.message, res.success ? 'success' : 'error');
      if (res.success) {
        this.closeEditPromo();
      }
    } finally {
      this.promoSaving.set(false);
    }
  }

  async openRedemptionHistory(code: DiscountCodeItem): Promise<void> {
    const reqId = ++this.redemptionHistoryReqSeq;
    this.historyPromo.set(code);
    this.historyLoading.set(true);
    this.historyRedemptions.set([]);
    this.historyAuditLog.set([]);
    try {
      const res = await this.dataService.fetchPromoRedemptions(code.id);
      if (reqId !== this.redemptionHistoryReqSeq) {
        return;
      }
      if (res.success) {
        this.historyRedemptions.set(res.redemptions);
        this.historyAuditLog.set(res.auditLog);
      } else {
        this.showToast(
          res.message ||
            (this.langService.isArabic()
              ? 'تعذر تحميل سجل استخدام الكود.'
              : 'Could not load redemption history.'),
          'error'
        );
      }
    } finally {
      if (reqId === this.redemptionHistoryReqSeq) {
        this.historyLoading.set(false);
      }
    }
  }

  closeRedemptionHistory(): void {
    ++this.redemptionHistoryReqSeq;
    this.historyLoading.set(false);
    this.historyPromo.set(null);
    this.historyRedemptions.set([]);
    this.historyAuditLog.set([]);
  }

  exportPreRegs(): void {
    const result = this.dataService.exportPreRegistersCsv();
    if (result.truncated) {
      this.showToast(
        this.langService.isArabic()
          ? `تم تصدير آخر ${result.exported} من إجمالي ${result.total} تسجيل فقط (القائمة مقصوصة عند ${result.exported}).`
          : `Exported latest ${result.exported} of ${result.total} pre-registrations (truncated to loaded rows).`,
        'warning'
      );
      return;
    }
    this.showToast(
      this.langService.isArabic()
        ? 'تم تصدير ملف CSV بنجاح'
        : 'CSV file exported successfully'
    );
  }

  async copyToClipboard(text: string, label?: string): Promise<void> {
    const isAr = this.langService.isArabic();
    const successMsg =
      label || (isAr ? 'تم النسخ إلى الحافظة' : 'Copied to clipboard');
    try {
      if (!navigator.clipboard?.writeText) {
        throw new Error('Clipboard unavailable');
      }
      await navigator.clipboard.writeText(text);
      this.showToast(successMsg);
    } catch {
      this.showToast(
        isAr
          ? 'تعذر النسخ تلقائياً. يرجى النسخ يدوياً.'
          : 'Could not copy to clipboard. Please copy manually.',
        'error'
      );
    }
  }

  async onRevokeAllSessions(): Promise<void> {
    if (this.revokingSessions()) return;
    const isAr = this.langService.isArabic();
    const confirmMsg = isAr
      ? 'سيؤدي هذا إلى إلغاء جميع جلسات لوحة الإدارة النشطة على كافة الأجهزة وتسجيل خروجك فوراً. هل تريد المتابعة؟'
      : 'This will revoke ALL active admin sessions across every device and sign you out immediately. Continue?';
    if (!window.confirm(confirmMsg)) {
      return;
    }

    this.revokingSessions.set(true);
    this.revokeSessionsWarning.set(false);
    try {
      const result = await this.authService.logout('/admin/login', {
        keepSessionOnRemoteFailure: true,
      });
      if (!result.revokedRemote) {
        this.revokeSessionsWarning.set(true);
        this.showToast(
          isAr
            ? 'تعذر إلغاء جلسات الإدارة البعيدة على الخادم. يرجى المحاولة مرة أخرى.'
            : 'Remote admin sessions were NOT revoked. Please retry.',
          'error'
        );
      }
    } finally {
      this.revokingSessions.set(false);
    }
  }

  async onToggleAiKillSwitch(): Promise<void> {
    if (
      this.dataService.aiKillSwitchLoading() ||
      this.dataService.aiKillSwitch().envHardKilled
    ) {
      return;
    }

    const isAr = this.langService.isArabic();
    const currentlyEnabled = this.dataService.aiKillSwitch().enabled;
    const confirmMsg = currentlyEnabled
      ? isAr
        ? 'تحذير: سيؤدي هذا إلى إيقاف جميع طلبات Gemini AI فوراً لكل المستخدمين في التطبيق. هل تريد المتابعة؟'
        : 'WARNING: This will immediately disable ALL Gemini AI requests for every app user. Continue?'
      : isAr
        ? 'هل تريد إعادة تشغيل ميزات الذكاء الاصطناعي لجميع المستخدمين؟'
        : 'Re-enable AI features for all app users?';

    if (!window.confirm(confirmMsg)) {
      return;
    }

    const res = await this.dataService.toggleAiKillSwitch(
      !currentlyEnabled,
      this.aiKillSwitchReason
    );
    this.aiKillSwitchReason = '';
    this.showToast(res.message, res.success ? 'success' : 'error');
  }

  refreshData(): void {
    if (this.isRefreshing()) return;
    this.isRefreshing.set(true);
    const currentTrPage = this.dataService.transformationUsersPage();
    void Promise.all([
      this.dataService.fetchDashboardSummary(),
      this.dataService.fetchPromoCodes(),
      this.dataService.fetchUsersTransformations(currentTrPage, this.trSearchQuery),
      this.dataService.fetchFeatureFlags(),
    ]).finally(() => {
      this.isRefreshing.set(false);
      if (
        this.dataService.backendReachable() === false ||
        this.dataService.dashboardError()
      ) {
        this.showToast(
          this.langService.isArabic()
            ? 'فشل تحديث البيانات: تعذر الاتصال بالخادم.'
            : 'Sync failed: unable to reach backend API.',
          'error'
        );
      } else {
        this.showToast(
          this.langService.isArabic()
            ? 'تمت مزامنة وتحديث البيانات الحقيقية'
            : 'All live MongoDB feeds synced'
        );
      }
    });
  }

  showToast(msg: string, type: 'success' | 'error' | 'warning' = 'success'): void {
    if (this.toastTimer) {
      clearTimeout(this.toastTimer);
    }
    this.toastType.set(type);
    this.toastMessage.set(msg);
    this.toastTimer = setTimeout(() => {
      this.toastMessage.set(null);
      this.toastTimer = null;
    }, type === 'success' ? 3000 : 5000);
  }

  onLogout(): void {
    void this.authService.logout('/');
  }
}
