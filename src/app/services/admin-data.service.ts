import { Injectable, inject, signal } from '@angular/core';
import { API_BASE_URL } from '../config/api.config';
import { AdminAuthService } from './admin-auth.service';

export interface UserItem {
  id: string;
  name: string;
  email: string;
  avatar: string;
  phone?: string;
  country: string;
  subscription: {
    status: 'active' | 'expired' | 'free';
    plan: string;
    planName: string;
    expiresAt: string | null;
    gateway?: 'kashier';
    orderId?: string;
  };
  referralCode: string;
  referredBy?: string | null;
  consecutiveActiveDays: number;
  lastActiveDate: string;
  earned50PercentGoldDiscount: boolean;
  referral50DiscountRedeemed?: boolean;
  createdAt: string;
  isBanned: boolean;
}

export interface SubscriptionItem {
  id: string;
  orderId: string;
  userName: string;
  userEmail: string;
  userAvatar: string;
  planKey: string;
  planName: string;
  tier: 'Gold VIP' | 'Silver' | 'Standard';
  amountEgp: number;
  amountUsd: number;
  gateway: 'Kashier' | 'Promo';
  status: 'active' | 'expired' | 'refunded';
  startDate: string;
  expiresAt: string;
  paymentMethod: string;
}

export interface PreRegisterItem {
  id: string;
  email: string;
  referenceId: string;
  createdAt: string;
  source: string;
  notified: boolean;
}

export interface DashboardOverviewStats {
  totalUsers: number;
  activeThisMonth: number;
  activeSubscriptions: number;
  goldSharePercent: number;
  monthlyRevenueEgp: number;
  totalRevenueEgp: number;
  totalPreRegisters: number;
  preRegistersThisWeek: number;
}

export interface MonthlyGrowthPoint {
  month: string;
  amount: string;
  amountEgp: number;
  percent: number;
  isCurrent: boolean;
}

export interface DashboardAnalyticsStats {
  dauToday: number;
  retentionPercent: number;
  totalStepsToday: number;
  totalMealsAnalyzed: number;
  totalWaterGlassesToday: number;
  totalWaterMlToday: number;
  totalTransformationPhotos: number;
  authProviders: {
    googleCount: number;
    facebookCount: number;
    emailCount: number;
    googlePercent: number;
    facebookPercent: number;
    emailPercent: number;
  };
  workoutLocations: {
    gymCount: number;
    homeCount: number;
    gymPercent: number;
    homePercent: number;
  };
}

export type PromoPlanType = 'silver' | 'gold' | 'both';
export type PromoDurationType =
  | '7_days'
  | '14_days'
  | '1_month'
  | '3_months'
  | '6_months'
  | '12_months'
  | '6_or_12_months'
  | 'custom'
  | 'all_cycles';
export type PromoRewardType = 'free' | 'percentage' | 'fixed';

export interface PromoRedemptionItem {
  id: string;
  userId: string;
  userName: string;
  userEmail: string;
  planApplied: string;
  durationDays: number;
  rewardType: PromoRewardType;
  discountAppliedEgp: number;
  orderId: string | null;
  redeemedAt: string | null;
}

export interface PromoAuditLogItem {
  action: string;
  actorEmail: string;
  actorName: string;
  details: string;
  timestamp: string;
}

export interface DiscountCodeItem {
  id: string;
  code: string;
  planType: PromoPlanType;
  durationType: PromoDurationType;
  durationDays: number;
  durationLabel: string;
  rewardType: PromoRewardType;
  discountValue: number;
  maxRedemptions: number;
  redemptionCount: number;
  remainingRedemptions: number;
  expiresAt: string | null;
  isActive: boolean;
  createdAt: string;
  createdByName: string;
}

export interface PromoPagination {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface CreatePromoPayload {
  code?: string;
  autoGenerate?: boolean;
  planType: PromoPlanType;
  durationType: PromoDurationType;
  customDurationDays?: number;
  rewardType: PromoRewardType;
  discountValue: number;
  maxRedemptions: number;
  expiresAt?: string | null;
  isActive?: boolean;
}

export interface UpdatePromoPayload {
  planType?: PromoPlanType;
  durationType?: PromoDurationType;
  customDurationDays?: number;
  rewardType?: PromoRewardType;
  discountValue?: number;
  maxRedemptions?: number;
  expiresAt?: string | null;
  isActive?: boolean;
}

export interface AdminTransformationUserRow {
  userId: string;
  name: string;
  email: string;
  phone: string | null;
  registeredAt: string | null;
  accountStatus: string;
  subscription: {
    status: string;
    plan: string;
    expiresAt: string | null;
  };
  currentWorkoutPlan: string | null;
  fitnessProfile: Record<string, any> | null;
  totalPhotos: number;
  firstPhotoAt: string | null;
  latestPhotoAt: string | null;
}

export interface AdminTransformationPhoto {
  photoId: string;
  imageUrl: string;
  imageName: string;
  photoType: 'before' | 'progress' | 'after';
  isInitialBefore: boolean;
  uploadedAt: string;
  workoutPlanId: string | null;
  planName: string | null;
  weightKg: number | null;
  bodyFatPercent: number | null;
  notes: string;
}

export interface AdminUserTransformationDetail {
  user: {
    userId: string;
    name: string;
    email: string;
    phone: string | null;
    registeredAt: string | null;
    accountStatus: string;
    subscription: {
      status: string;
      plan: string;
      expiresAt: string | null;
    };
    fitnessProfile: Record<string, any> | null;
    lastWorkoutPlan: {
      planName: string | null;
      daysCount: number | null;
      isGymMode: boolean | null;
    } | null;
  };
  totalPhotos: number;
  transformations: AdminTransformationPhoto[];
}

export interface AiKillSwitchFlag {
  key: string;
  enabled: boolean;
  dbEnabled: boolean;
  envHardKilled: boolean;
  updatedBy: string;
  updatedAt: string | null;
  auditLog: Array<{
    previousValue: boolean;
    newValue: boolean;
    changedBy: string;
    reason: string;
    timestamp: string;
  }>;
}

export interface ReferrerLeaderboardItem {
  userId: string;
  name: string;
  email: string;
  avatar: string;
  referralCode: string;
  totalReferred: number;
  qualifiedReferred?: number;
  unlocked50Percent: boolean;
  redeemed50Percent?: boolean;
  referralDiscountPercent?: number;
  totalEarningsDiscount: number;
}

@Injectable({
  providedIn: 'root',
})
export class AdminDataService {
  private readonly adminAuth = inject(AdminAuthService);
  private readonly ADMIN_API_BASE = `${API_BASE_URL}/api/admin`;
  private readonly PROMO_API_BASE = `${API_BASE_URL}/api/subscription/admin/promo-codes`;
  private readonly TRANSFORMATIONS_API_BASE = `${API_BASE_URL}/api/progress/admin`;

  readonly dashboardLoading = signal<boolean>(false);
  readonly dashboardError = signal<string | null>(null);
  readonly backendReachable = signal<boolean | null>(null);
  readonly aiKillSwitch = signal<AiKillSwitchFlag>({
    key: 'ai_enabled',
    enabled: true,
    dbEnabled: true,
    envHardKilled: false,
    updatedBy: 'system',
    updatedAt: null,
    auditLog: [],
  });
  readonly aiKillSwitchLoading = signal<boolean>(false);

  readonly promoLoading = signal<boolean>(false);
  readonly promoError = signal<string | null>(null);
  readonly promoPagination = signal<PromoPagination>({
    page: 1,
    limit: 50,
    total: 0,
    totalPages: 1,
  });
  readonly promoIncludePersonal = signal<boolean>(false);

  readonly transformationUsers = signal<AdminTransformationUserRow[]>([]);
  readonly transformationUsersPage = signal<number>(1);
  readonly transformationUsersTotalPages = signal<number>(1);
  /** Overall transformation-user total (unfiltered); never overwritten by a search. */
  readonly transformationUsersTotal = signal<number>(0);
  /** Total rows matching the current search filter. */
  readonly transformationUsersMatchTotal = signal<number>(0);
  readonly transformationUsersLoading = signal<boolean>(false);
  readonly transformationUsersError = signal<string | null>(null);

  // 100% Real MongoDB-backed signals (zero placeholder / mock records)
  readonly users = signal<UserItem[]>([]);
  readonly subscriptions = signal<SubscriptionItem[]>([]);
  readonly preRegisters = signal<PreRegisterItem[]>([]);
  readonly discountCodes = signal<DiscountCodeItem[]>([]);
  readonly referrerLeaderboard = signal<ReferrerLeaderboardItem[]>([]);
  readonly monthlyGrowth = signal<MonthlyGrowthPoint[]>([]);

  readonly overview = signal<DashboardOverviewStats>({
    totalUsers: 0,
    activeThisMonth: 0,
    activeSubscriptions: 0,
    goldSharePercent: 0,
    monthlyRevenueEgp: 0,
    totalRevenueEgp: 0,
    totalPreRegisters: 0,
    preRegistersThisWeek: 0,
  });

  readonly analytics = signal<DashboardAnalyticsStats>({
    dauToday: 0,
    retentionPercent: 0,
    totalStepsToday: 0,
    totalMealsAnalyzed: 0,
    totalWaterGlassesToday: 0,
    totalWaterMlToday: 0,
    totalTransformationPhotos: 0,
    authProviders: {
      googleCount: 0,
      facebookCount: 0,
      emailCount: 0,
      googlePercent: 0,
      facebookPercent: 0,
      emailPercent: 0,
    },
    workoutLocations: {
      gymCount: 0,
      homeCount: 0,
      gymPercent: 0,
      homePercent: 0,
    },
  });

  private getAdminHeaders(): Record<string, string> | null {
    const token = this.adminAuth.getAuthToken();
    if (!token) {
      this.adminAuth.forceExpireSession();
      return null;
    }
    return {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    };
  }

  private handleUnauthorized(res: Response): boolean {
    if (res.status === 401 || res.status === 403) {
      this.adminAuth.forceExpireSession();
      return true;
    }
    return false;
  }

  private async safeJson(res: Response): Promise<any> {
    const contentType = (res.headers.get('content-type') || '').toLowerCase();
    if (!contentType.includes('application/json')) {
      return null;
    }
    try {
      return await res.json();
    } catch {
      return null;
    }
  }

  /**
   * Loads all real MongoDB metrics, users, subscriptions, pre-registrations,
   * referral leaderboard, and live analytics from GET /api/admin/dashboard-summary.
   */
  async fetchDashboardSummary(): Promise<void> {
    const headers = this.getAdminHeaders();
    if (!headers) {
      return;
    }
    this.dashboardLoading.set(true);
    this.dashboardError.set(null);
    try {
      const res = await fetch(`${this.ADMIN_API_BASE}/dashboard-summary`, {
        headers,
      });
      if (this.handleUnauthorized(res)) return;
      const data = await this.safeJson(res);
      if (!res.ok || !data?.success) {
        this.backendReachable.set(false);
        this.dashboardError.set(
          data?.message || 'Failed to load live dashboard data from server.'
        );
        return;
      }

      this.backendReachable.set(true);

      if (data.overview) {
        this.overview.set(data.overview);
      }
      if (Array.isArray(data.monthlyGrowth)) {
        this.monthlyGrowth.set(data.monthlyGrowth);
      }
      if (Array.isArray(data.users)) {
        this.users.set(data.users);
      }
      if (Array.isArray(data.subscriptions)) {
        this.subscriptions.set(data.subscriptions);
      }
      if (Array.isArray(data.preRegisters)) {
        this.preRegisters.set(data.preRegisters);
      }
      if (Array.isArray(data.referrerLeaderboard)) {
        this.referrerLeaderboard.set(data.referrerLeaderboard);
      }
      if (data.analytics) {
        this.analytics.set(data.analytics);
      }
    } catch {
      this.backendReachable.set(false);
      this.dashboardError.set(
        'Could not connect to backend dashboard API. Please try refreshing.'
      );
    } finally {
      this.dashboardLoading.set(false);
    }
  }

  private mapApiPromo(raw: any): DiscountCodeItem {
    return {
      id: String(raw?.id || raw?._id || ''),
      code: String(raw?.code || ''),
      planType: (raw?.planType || 'both') as PromoPlanType,
      durationType: (raw?.durationType || '1_month') as PromoDurationType,
      durationDays: Number(raw?.durationDays || 30),
      durationLabel: String(raw?.durationLabel || `${raw?.durationDays || 30} Days`),
      rewardType: (raw?.rewardType || 'percentage') as PromoRewardType,
      discountValue: Number(raw?.discountValue ?? 0),
      maxRedemptions: Number(raw?.maxRedemptions ?? 100),
      redemptionCount: Number(raw?.redemptionCount ?? 0),
      remainingRedemptions: Number(
        raw?.remainingRedemptions ??
          Math.max(0, Number(raw?.maxRedemptions ?? 0) - Number(raw?.redemptionCount ?? 0))
      ),
      expiresAt: raw?.expiresAt ? String(raw.expiresAt).split('T')[0] : null,
      isActive: Boolean(raw?.isActive),
      createdAt: raw?.createdAt ? String(raw.createdAt).split('T')[0] : '',
      createdByName: String(raw?.createdBy?.name || raw?.createdBy?.email || 'Admin'),
    };
  }

  async fetchPromoCodes(
    opts: { page?: number; includePersonal?: boolean } = {}
  ): Promise<void> {
    const headers = this.getAdminHeaders();
    if (!headers) {
      return;
    }
    const page = Math.max(1, Math.floor(opts.page ?? this.promoPagination().page));
    const includePersonal = opts.includePersonal ?? this.promoIncludePersonal();
    this.promoIncludePersonal.set(includePersonal);
    this.promoLoading.set(true);
    this.promoError.set(null);
    try {
      const qs = new URLSearchParams({
        page: String(page),
        limit: String(this.promoPagination().limit),
      });
      if (includePersonal) qs.set('includePersonal', 'true');
      const res = await fetch(`${this.PROMO_API_BASE}?${qs.toString()}`, { headers });
      if (this.handleUnauthorized(res)) return;
      const data = await this.safeJson(res);
      if (res.ok && data?.success && Array.isArray(data.promoCodes)) {
        this.discountCodes.set(data.promoCodes.map((p: any) => this.mapApiPromo(p)));
        const pg = data.pagination || {};
        this.promoPagination.set({
          page: Number(pg.page || page),
          limit: Number(pg.limit || this.promoPagination().limit),
          total: Number(pg.total ?? data.promoCodes.length),
          totalPages: Math.max(1, Number(pg.totalPages || 1)),
        });
      } else {
        this.promoError.set(data?.message || 'Failed to load promo codes from server.');
      }
    } catch {
      this.promoError.set('Unable to reach backend promo codes API.');
    } finally {
      this.promoLoading.set(false);
    }
  }

  async createPromoCode(
    payload: CreatePromoPayload
  ): Promise<{ success: boolean; message: string }> {
    const headers = this.getAdminHeaders();
    if (!headers) {
      return { success: false, message: 'Admin session expired. Please sign in again.' };
    }
    try {
      const res = await fetch(this.PROMO_API_BASE, {
        method: 'POST',
        headers,
        body: JSON.stringify(payload),
      });
      if (this.handleUnauthorized(res)) {
        return { success: false, message: 'Admin session expired. Please sign in again.' };
      }
      const data = await this.safeJson(res);
      if (res.ok && data?.success && data?.promoCode) {
        const mapped = this.mapApiPromo(data.promoCode);
        this.discountCodes.update((list) => [mapped, ...list]);
        this.promoPagination.update((pg) => {
          const total = pg.total + 1;
          const limit = Math.max(1, pg.limit);
          return {
            ...pg,
            total,
            totalPages: Math.max(1, Math.ceil(total / limit)),
          };
        });
        return { success: true, message: data.message || `Promo code "${mapped.code}" created!` };
      }
      return { success: false, message: data?.message || 'Could not create promo code.' };
    } catch {
      return { success: false, message: 'Network error while creating promo code.' };
    }
  }

  async updatePromoCode(
    id: string,
    payload: UpdatePromoPayload
  ): Promise<{ success: boolean; message: string }> {
    const headers = this.getAdminHeaders();
    if (!headers) {
      return { success: false, message: 'Admin session expired. Please sign in again.' };
    }
    try {
      const res = await fetch(`${this.PROMO_API_BASE}/${encodeURIComponent(id)}`, {
        method: 'PUT',
        headers,
        body: JSON.stringify(payload),
      });
      if (this.handleUnauthorized(res)) {
        return { success: false, message: 'Admin session expired. Please sign in again.' };
      }
      const data = await this.safeJson(res);
      if (res.ok && data?.success && data?.promoCode) {
        const mapped = this.mapApiPromo(data.promoCode);
        this.discountCodes.update((list) => list.map((c) => (c.id === id ? mapped : c)));
        return { success: true, message: data.message || 'Promo code updated.' };
      }
      return { success: false, message: data?.message || 'Could not update promo code.' };
    } catch {
      return { success: false, message: 'Network error while updating promo code.' };
    }
  }

  async toggleDiscountCode(id: string): Promise<{ success: boolean; message?: string }> {
    const headers = this.getAdminHeaders();
    if (!headers) {
      return { success: false, message: 'Admin session expired.' };
    }
    try {
      const res = await fetch(`${this.PROMO_API_BASE}/${encodeURIComponent(id)}/toggle`, {
        method: 'PATCH',
        headers,
      });
      if (this.handleUnauthorized(res)) {
        return { success: false, message: 'Admin session expired.' };
      }
      const data = await this.safeJson(res);
      if (res.ok && data?.success && data?.promoCode) {
        const mapped = this.mapApiPromo(data.promoCode);
        this.discountCodes.update((list) => list.map((c) => (c.id === id ? mapped : c)));
        return { success: true };
      }
      return { success: false, message: data?.message || 'Failed to toggle promo code.' };
    } catch {
      return { success: false, message: 'Network error while toggling promo code.' };
    }
  }

  async deleteDiscountCode(id: string): Promise<{ success: boolean; message: string }> {
    const headers = this.getAdminHeaders();
    if (!headers) {
      return { success: false, message: 'Admin session expired.' };
    }
    try {
      const res = await fetch(`${this.PROMO_API_BASE}/${encodeURIComponent(id)}`, {
        method: 'DELETE',
        headers,
      });
      if (this.handleUnauthorized(res)) {
        return { success: false, message: 'Admin session expired.' };
      }
      const data = await this.safeJson(res);
      if (res.ok && data?.success) {
        if (data.deactivatedOnly && data.promoCode) {
          const mapped = this.mapApiPromo(data.promoCode);
          this.discountCodes.update((list) => list.map((c) => (c.id === id ? mapped : c)));
        } else {
          this.discountCodes.update((list) => list.filter((c) => c.id !== id));
          this.promoPagination.update((pg) => {
            const total = Math.max(0, pg.total - 1);
            const limit = Math.max(1, pg.limit);
            return {
              ...pg,
              total,
              totalPages: Math.max(1, Math.ceil(total / limit)),
            };
          });
        }
        return { success: true, message: data.message || 'Promo code removed.' };
      }
      return { success: false, message: data?.message || 'Failed to delete promo code.' };
    } catch {
      return { success: false, message: 'Network error while deleting promo code.' };
    }
  }

  async fetchPromoRedemptions(id: string): Promise<{
    success: boolean;
    promoCode?: DiscountCodeItem;
    redemptions: PromoRedemptionItem[];
    auditLog: PromoAuditLogItem[];
    message?: string;
  }> {
    const headers = this.getAdminHeaders();
    if (!headers) {
      return { success: false, redemptions: [], auditLog: [], message: 'Admin session expired.' };
    }
    try {
      const res = await fetch(`${this.PROMO_API_BASE}/${encodeURIComponent(id)}/redemptions`, {
        headers,
      });
      if (this.handleUnauthorized(res)) {
        return { success: false, redemptions: [], auditLog: [], message: 'Admin session expired.' };
      }
      const data = await this.safeJson(res);
      if (res.ok && data?.success) {
        return {
          success: true,
          promoCode: data.promoCode ? this.mapApiPromo(data.promoCode) : undefined,
          redemptions: Array.isArray(data.redemptions) ? data.redemptions : [],
          auditLog: Array.isArray(data.auditLog) ? data.auditLog : [],
        };
      }
      return {
        success: false,
        redemptions: [],
        auditLog: [],
        message: data?.message || 'Failed to fetch redemption history.',
      };
    } catch {
      return {
        success: false,
        redemptions: [],
        auditLog: [],
        message: 'Network error loading redemption history.',
      };
    }
  }

  // Live Admin Users & Transformations API (MongoDB-backed, no fake data)
  async fetchUsersTransformations(
    page = 1,
    search = '',
    limit = 20
  ): Promise<void> {
    const headers = this.getAdminHeaders();
    if (!headers) {
      this.transformationUsersError.set('Admin authentication required.');
      return;
    }
    this.transformationUsersLoading.set(true);
    this.transformationUsersError.set(null);
    try {
      const qs = new URLSearchParams({
        page: String(page),
        limit: String(limit),
      });
      if (search.trim()) qs.set('search', search.trim());

      const res = await fetch(
        `${this.TRANSFORMATIONS_API_BASE}/users-transformations?${qs.toString()}`,
        { headers }
      );
      if (this.handleUnauthorized(res)) return;
      const data = await this.safeJson(res);
      if (!res.ok || !data?.success) {
        this.transformationUsersError.set(
          data?.message || 'Failed to load users and transformations.'
        );
        return;
      }
      this.transformationUsers.set(Array.isArray(data.users) ? data.users : []);
      this.transformationUsersPage.set(Number(data.page || page));
      this.transformationUsersTotalPages.set(Number(data.totalPages || 1));
      const matchTotal = Number(data.totalUsers || 0);
      this.transformationUsersMatchTotal.set(matchTotal);
      if (!search.trim()) {
        this.transformationUsersTotal.set(matchTotal);
      }
    } catch {
      this.transformationUsersError.set(
        'Network error loading users & transformations.'
      );
    } finally {
      this.transformationUsersLoading.set(false);
    }
  }

  async fetchUserTransformationGallery(
    userId: string,
    opts?: { photoType?: string; workoutPlanId?: string }
  ): Promise<{
    success: boolean;
    data?: AdminUserTransformationDetail;
    message?: string;
  }> {
    const headers = this.getAdminHeaders();
    if (!headers) {
      return { success: false, message: 'Admin authentication required.' };
    }
    try {
      const qs = new URLSearchParams();
      if (opts?.photoType && opts.photoType !== 'all') {
        qs.set('photoType', opts.photoType);
      }
      if (opts?.workoutPlanId) {
        qs.set('workoutPlanId', opts.workoutPlanId);
      }
      const query = qs.toString() ? `?${qs.toString()}` : '';
      const res = await fetch(
        `${this.TRANSFORMATIONS_API_BASE}/users/${encodeURIComponent(userId)}/transformations${query}`,
        { headers }
      );
      if (this.handleUnauthorized(res)) {
        return { success: false, message: 'Admin session expired.' };
      }
      const data = await this.safeJson(res);
      if (!res.ok || !data?.success) {
        return {
          success: false,
          message: data?.message || 'Could not load user transformation gallery.',
        };
      }
      return {
        success: true,
        data: {
          user: data.user,
          totalPhotos: Number(data.totalPhotos || 0),
          transformations: Array.isArray(data.transformations)
            ? data.transformations
            : [],
        },
      };
    } catch {
      return {
        success: false,
        message: 'Network error loading user transformation gallery.',
      };
    }
  }

  // Persisted MongoDB User Ban Toggle (explicit target state prevents toggle races)
  async toggleBanUser(
    userId: string,
    banned: boolean
  ): Promise<{ success: boolean; isBanned?: boolean; message?: string }> {
    const headers = this.getAdminHeaders();
    if (!headers) {
      return { success: false, message: 'Admin session expired.' };
    }
    try {
      const res = await fetch(
        `${this.ADMIN_API_BASE}/users/${encodeURIComponent(userId)}/ban`,
        {
          method: 'PATCH',
          headers,
          body: JSON.stringify({ banned }),
        }
      );
      if (this.handleUnauthorized(res)) {
        return { success: false, message: 'Admin session expired.' };
      }
      const data = await this.safeJson(res);
      if (res.ok && data?.success) {
        const nextBanned = Boolean(data.isBanned);
        this.users.update((list) =>
          list.map((u) => (u.id === userId ? { ...u, isBanned: nextBanned } : u))
        );
        return { success: true, isBanned: nextBanned, message: data.message };
      }
      return { success: false, message: data?.message || 'Could not update ban status.' };
    } catch {
      return { success: false, message: 'Network error updating ban status.' };
    }
  }

  private sanitizeCsvCell(value: unknown): string {
    let text = String(value ?? '');
    // Prevent CSV / spreadsheet formula injection
    if (/^[=+\-@\t\r]/.test(text)) {
      text = `'${text}`;
    }
    text = text.replace(/"/g, '""');
    return `"${text}"`;
  }

  // Pre-Register CSV export from live MongoDB list (formula-safe + cleans up Blob URL)
  exportPreRegistersCsv(): { exported: number; total: number; truncated: boolean } {
    const data = this.preRegisters();
    const total = Math.max(
      data.length,
      Number(this.overview().totalPreRegisters || 0)
    );
    const rows = ['ID,Email,Reference ID,Registration Date,Source'];
    data.forEach((item) => {
      rows.push(
        [
          this.sanitizeCsvCell(item.id),
          this.sanitizeCsvCell(item.email),
          this.sanitizeCsvCell(item.referenceId),
          this.sanitizeCsvCell(item.createdAt),
          this.sanitizeCsvCell(item.source),
        ].join(',')
      );
    });

    const csv = rows.join('\n') + '\n';
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute(
      'download',
      `getfit_preregister_${new Date().toISOString().split('T')[0]}.csv`
    );
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    return { exported: data.length, total, truncated: total > data.length };
  }

  // Live Referrer Leaderboard from MongoDB
  getReferrerLeaderboard(): ReferrerLeaderboardItem[] {
    return this.referrerLeaderboard();
  }

  // Emergency AI Kill Switch (Backend Feature Flag + Audit Log)
  async fetchFeatureFlags(): Promise<void> {
    const headers = this.getAdminHeaders();
    if (!headers) return;
    try {
      const res = await fetch(`${this.ADMIN_API_BASE}/feature-flags`, { headers });
      if (this.handleUnauthorized(res)) return;
      const data = await this.safeJson(res);
      if (res.ok && data?.success && data?.flags?.ai_enabled) {
        this.aiKillSwitch.set(data.flags.ai_enabled);
      }
    } catch {
      // Non-fatal
    }
  }

  async toggleAiKillSwitch(
    enabled: boolean,
    reason = ''
  ): Promise<{ success: boolean; message: string }> {
    const headers = this.getAdminHeaders();
    if (!headers) {
      return { success: false, message: 'Admin session expired.' };
    }
    this.aiKillSwitchLoading.set(true);
    try {
      const res = await fetch(
        `${this.ADMIN_API_BASE}/feature-flags/ai-kill-switch`,
        {
          method: 'PATCH',
          headers,
          body: JSON.stringify({ enabled, reason }),
        }
      );
      if (this.handleUnauthorized(res)) {
        return { success: false, message: 'Admin session expired.' };
      }
      const data = await this.safeJson(res);
      if (res.ok && data?.success && data?.flag) {
        this.aiKillSwitch.set(data.flag);
        return {
          success: true,
          message:
            data.message ||
            (enabled ? 'AI features enabled.' : 'Emergency AI Kill Switch activated.'),
        };
      }
      return {
        success: false,
        message: data?.message || 'Failed to update AI kill switch.',
      };
    } catch {
      return {
        success: false,
        message: 'Network error updating AI kill switch.',
      };
    } finally {
      this.aiKillSwitchLoading.set(false);
    }
  }
}
