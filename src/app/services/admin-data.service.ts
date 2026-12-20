import { Injectable, inject, signal } from '@angular/core';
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
  gateway: 'Kashier';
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

export type PromoPlanType = 'silver' | 'gold' | 'both';
export type PromoDurationType =
  | '7_days'
  | '14_days'
  | '1_month'
  | '3_months'
  | '6_months'
  | '12_months'
  | 'custom';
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

export interface ReferrerLeaderboardItem {
  userId: string;
  name: string;
  email: string;
  avatar: string;
  referralCode: string;
  totalReferred: number;
  unlocked50Percent: boolean;
  totalEarningsDiscount: number;
}

@Injectable({
  providedIn: 'root',
})
export class AdminDataService {
  private readonly adminAuth = inject(AdminAuthService);
  private readonly PROMO_API_BASE =
    'https://get-fit-green.vercel.app/api/subscription/admin/promo-codes';
  private readonly TRANSFORMATIONS_API_BASE =
    'https://get-fit-green.vercel.app/api/progress/admin';
  readonly promoLoading = signal<boolean>(false);
  readonly promoError = signal<string | null>(null);
  readonly transformationUsers = signal<AdminTransformationUserRow[]>([]);
  readonly transformationUsersPage = signal<number>(1);
  readonly transformationUsersTotalPages = signal<number>(1);
  readonly transformationUsersTotal = signal<number>(0);
  readonly transformationUsersLoading = signal<boolean>(false);
  readonly transformationUsersError = signal<string | null>(null);

  // State Signals
  readonly users = signal<UserItem[]>([
    {
      id: 'usr_001',
      name: 'Ahmed Amr',
      email: 'ahmed.amr@gmail.com',
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80',
      phone: '+20 100 123 4567',
      country: 'Egypt 🇪🇬',
      subscription: {
        status: 'active',
        plan: 'gold_annual',
        planName: 'Gold VIP 1 Year',
        expiresAt: '2027-02-15',
        gateway: 'kashier',
        orderId: 'KASH-948102',
      },
      referralCode: 'GF-AHMED1',
      referredBy: null,
      consecutiveActiveDays: 45,
      lastActiveDate: '2026-08-15',
      earned50PercentGoldDiscount: true,
      createdAt: '2026-01-01',
      isBanned: false,
    },
    {
      id: 'usr_002',
      name: 'Omar Khaled',
      email: 'omar.khaled@outlook.com',
      avatar: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=150&auto=format&fit=crop&q=80',
      phone: '+20 111 987 6543',
      country: 'Egypt 🇪🇬',
      subscription: {
        status: 'active',
        plan: 'gold_6months',
        planName: 'Gold VIP 6 Months',
        expiresAt: '2026-11-20',
        gateway: 'kashier',
        orderId: 'KASH-882314',
      },
      referralCode: 'GF-OMAR99',
      referredBy: 'GF-AHMED1',
      consecutiveActiveDays: 28,
      lastActiveDate: '2026-08-15',
      earned50PercentGoldDiscount: true,
      createdAt: '2026-02-10',
      isBanned: false,
    },
    {
      id: 'usr_003',
      name: 'Sarah Mohamed',
      email: 'sarah.m@yahoo.com',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80',
      phone: '+20 122 456 7890',
      country: 'Egypt 🇪🇬',
      subscription: {
        status: 'active',
        plan: 'silver_annual',
        planName: 'Silver 1 Year',
        expiresAt: '2027-01-15',
        gateway: 'kashier',
        orderId: 'KASH-773912',
      },
      referralCode: 'GF-SARAH7',
      referredBy: 'GF-AHMED1',
      consecutiveActiveDays: 19,
      lastActiveDate: '2026-08-14',
      earned50PercentGoldDiscount: false,
      createdAt: '2026-03-05',
      isBanned: false,
    },
    {
      id: 'usr_004',
      name: 'Marcus Vance',
      email: 'marcus.vance@techcorp.io',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
      phone: '+1 415 555 0192',
      country: 'USA 🇺🇸',
      subscription: {
        status: 'active',
        plan: '12_months',
        planName: 'Gold Annual Global',
        expiresAt: '2027-04-10',
        gateway: 'kashier',
        orderId: 'KASH-84920',
      },
      referralCode: 'GF-MARCUS',
      referredBy: null,
      consecutiveActiveDays: 34,
      lastActiveDate: '2026-08-15',
      earned50PercentGoldDiscount: false,
      createdAt: '2026-04-10',
      isBanned: false,
    },
    {
      id: 'usr_005',
      name: 'Youssef Hassan',
      email: 'youssef.h@gmail.com',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
      phone: '+20 102 333 4455',
      country: 'Egypt 🇪🇬',
      subscription: {
        status: 'expired',
        plan: 'gold_monthly',
        planName: 'Gold Monthly',
        expiresAt: '2026-07-28',
        gateway: 'kashier',
        orderId: 'KASH-662910',
      },
      referralCode: 'GF-YOUSSEF',
      referredBy: 'GF-OMAR99',
      consecutiveActiveDays: 3,
      lastActiveDate: '2026-08-01',
      earned50PercentGoldDiscount: false,
      createdAt: '2026-05-12',
      isBanned: false,
    },
    {
      id: 'usr_006',
      name: 'Layla Nour',
      email: 'layla.nour@gmail.com',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
      phone: '+20 115 889 0011',
      country: 'Egypt 🇪🇬',
      subscription: {
        status: 'active',
        plan: 'gold_3months',
        planName: 'Gold VIP 3 Months',
        expiresAt: '2026-09-30',
        gateway: 'kashier',
        orderId: 'KASH-993012',
      },
      referralCode: 'GF-LAYLA',
      referredBy: 'GF-AHMED1',
      consecutiveActiveDays: 14,
      lastActiveDate: '2026-08-15',
      earned50PercentGoldDiscount: false,
      createdAt: '2026-06-01',
      isBanned: false,
    },
    {
      id: 'usr_007',
      name: 'Tarek Ibrahim',
      email: 'tarek.ibrahim@yahoo.com',
      avatar: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=150&auto=format&fit=crop&q=80',
      phone: '+20 109 222 3344',
      country: 'Egypt 🇪🇬',
      subscription: {
        status: 'free',
        plan: 'none',
        planName: 'Free Tier',
        expiresAt: null,
      },
      referralCode: 'GF-TAREK',
      referredBy: 'GF-OMAR99',
      consecutiveActiveDays: 5,
      lastActiveDate: '2026-08-13',
      earned50PercentGoldDiscount: false,
      createdAt: '2026-07-15',
      isBanned: false,
    },
    {
      id: 'usr_008',
      name: 'Elena Rostova',
      email: 'elena.rostova@cloudmail.eu',
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80',
      phone: '+44 7700 900077',
      country: 'UK 🇬🇧',
      subscription: {
        status: 'active',
        plan: '6_months',
        planName: 'Gold 6 Months Global',
        expiresAt: '2026-12-15',
        gateway: 'kashier',
        orderId: 'KASH-99104',
      },
      referralCode: 'GF-ELENA',
      referredBy: null,
      consecutiveActiveDays: 22,
      lastActiveDate: '2026-08-15',
      earned50PercentGoldDiscount: false,
      createdAt: '2026-06-15',
      isBanned: false,
    },
    {
      id: 'usr_009',
      name: 'Kareem Mostafa',
      email: 'kareem.mostafa@gmail.com',
      avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&auto=format&fit=crop&q=80',
      phone: '+20 101 777 8899',
      country: 'Egypt 🇪🇬',
      subscription: {
        status: 'active',
        plan: 'silver_monthly',
        planName: 'Silver Monthly',
        expiresAt: '2026-09-08',
        gateway: 'kashier',
        orderId: 'KASH-445892',
      },
      referralCode: 'GF-KAREEM',
      referredBy: 'GF-AHMED1',
      consecutiveActiveDays: 11,
      lastActiveDate: '2026-08-14',
      earned50PercentGoldDiscount: false,
      createdAt: '2026-08-08',
      isBanned: false,
    },
    {
      id: 'usr_010',
      name: 'Nourhan Adel',
      email: 'nourhan.adel@hotmail.com',
      avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&auto=format&fit=crop&q=80',
      phone: '+20 120 444 5566',
      country: 'Egypt 🇪🇬',
      subscription: {
        status: 'free',
        plan: 'none',
        planName: 'Free Tier',
        expiresAt: null,
      },
      referralCode: 'GF-NOURHAN',
      referredBy: null,
      consecutiveActiveDays: 1,
      lastActiveDate: '2026-08-12',
      earned50PercentGoldDiscount: false,
      createdAt: '2026-08-12',
      isBanned: false,
    },
  ]);

  readonly subscriptions = signal<SubscriptionItem[]>([
    {
      id: 'sub_001',
      orderId: 'PM-948102',
      userName: 'Ahmed Amr',
      userEmail: 'ahmed.amr@gmail.com',
      userAvatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80',
      planKey: 'gold_annual',
      planName: 'Gold VIP - 1 Year Pass',
      tier: 'Gold VIP',
      amountEgp: 3600,
      amountUsd: 72,
      gateway: 'Kashier',
      status: 'active',
      startDate: '2026-02-15',
      expiresAt: '2027-02-15',
      paymentMethod: 'Credit Card (Visa)',
    },
    {
      id: 'sub_002',
      orderId: 'PM-882314',
      userName: 'Omar Khaled',
      userEmail: 'omar.khaled@outlook.com',
      userAvatar: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=150&auto=format&fit=crop&q=80',
      planKey: 'gold_6months',
      planName: 'Gold VIP - 6 Months',
      tier: 'Gold VIP',
      amountEgp: 2250,
      amountUsd: 45,
      gateway: 'Kashier',
      status: 'active',
      startDate: '2026-05-20',
      expiresAt: '2026-11-20',
      paymentMethod: 'Credit Card (Visa)',
    },
    {
      id: 'sub_003',
      orderId: 'PM-773912',
      userName: 'Sarah Mohamed',
      userEmail: 'sarah.m@yahoo.com',
      userAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80',
      planKey: 'silver_annual',
      planName: 'Silver Tier - 1 Year',
      tier: 'Silver',
      amountEgp: 2880,
      amountUsd: 58,
      gateway: 'Kashier',
      status: 'active',
      startDate: '2026-01-15',
      expiresAt: '2027-01-15',
      paymentMethod: 'Mastercard',
    },
    {
      id: 'sub_004',
      orderId: 'LS-84920',
      userName: 'Marcus Vance',
      userEmail: 'marcus.vance@techcorp.io',
      userAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
      planKey: '12_months',
      planName: 'Gold VIP Annual Global',
      tier: 'Gold VIP',
      amountEgp: 3950,
      amountUsd: 80,
      gateway: 'Kashier',
      status: 'active',
      startDate: '2026-04-10',
      expiresAt: '2027-04-10',
      paymentMethod: 'Credit Card (Visa)',
    },
    {
      id: 'sub_005',
      orderId: 'PM-993012',
      userName: 'Layla Nour',
      userEmail: 'layla.nour@gmail.com',
      userAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
      planKey: 'gold_3months',
      planName: 'Gold VIP - 3 Months',
      tier: 'Gold VIP',
      amountEgp: 1275,
      amountUsd: 25,
      gateway: 'Kashier',
      status: 'active',
      startDate: '2026-06-30',
      expiresAt: '2026-09-30',
      paymentMethod: 'Credit Card (Mastercard)',
    },
    {
      id: 'sub_006',
      orderId: 'LS-99104',
      userName: 'Elena Rostova',
      userEmail: 'elena.rostova@cloudmail.eu',
      userAvatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80',
      planKey: '6_months',
      planName: 'Gold Tier - 6 Months',
      tier: 'Gold VIP',
      amountEgp: 2200,
      amountUsd: 45,
      gateway: 'Kashier',
      status: 'active',
      startDate: '2026-06-15',
      expiresAt: '2026-12-15',
      paymentMethod: 'Credit Card',
    },
    {
      id: 'sub_007',
      orderId: 'PM-445892',
      userName: 'Kareem Mostafa',
      userEmail: 'kareem.mostafa@gmail.com',
      userAvatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&auto=format&fit=crop&q=80',
      planKey: 'silver_monthly',
      planName: 'Silver Tier - Monthly',
      tier: 'Silver',
      amountEgp: 400,
      amountUsd: 8,
      gateway: 'Kashier',
      status: 'active',
      startDate: '2026-08-08',
      expiresAt: '2026-09-08',
      paymentMethod: 'Credit Card (Meeza)',
    },
    {
      id: 'sub_008',
      orderId: 'PM-662910',
      userName: 'Youssef Hassan',
      userEmail: 'youssef.h@gmail.com',
      userAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
      planKey: 'gold_monthly',
      planName: 'Gold VIP - Monthly',
      tier: 'Gold VIP',
      amountEgp: 500,
      amountUsd: 10,
      gateway: 'Kashier',
      status: 'expired',
      startDate: '2026-06-28',
      expiresAt: '2026-07-28',
      paymentMethod: 'Credit Card',
    },
  ]);

  readonly preRegisters = signal<PreRegisterItem[]>([
    {
      id: 'pr_001',
      email: 'karim.tarek@gmail.com',
      referenceId: 'REF-GF-2026-891234',
      createdAt: '2026-08-15 11:42',
      source: 'Landing Page Early Access Banner',
      notified: true,
    },
    {
      id: 'pr_002',
      email: 'fatma.elzahraa@yahoo.com',
      referenceId: 'REF-GF-2026-554109',
      createdAt: '2026-08-15 09:15',
      source: 'Hero CTA Pre-Register',
      notified: true,
    },
    {
      id: 'pr_003',
      email: 'hassan.elshamy@outlook.com',
      referenceId: 'REF-GF-2026-119842',
      createdAt: '2026-08-14 22:30',
      source: 'Pricing Section Early Access',
      notified: true,
    },
    {
      id: 'pr_004',
      email: 'mona.zaki.fitness@gmail.com',
      referenceId: 'REF-GF-2026-782390',
      createdAt: '2026-08-14 18:05',
      source: 'Landing Page Early Access Banner',
      notified: true,
    },
    {
      id: 'pr_005',
      email: 'alex.morgan.fit@gmail.com',
      referenceId: 'REF-GF-2026-339014',
      createdAt: '2026-08-14 14:20',
      source: 'Hero CTA Pre-Register',
      notified: true,
    },
    {
      id: 'pr_006',
      email: 'samir.lotfy@gmail.com',
      referenceId: 'REF-GF-2026-904128',
      createdAt: '2026-08-13 16:55',
      source: 'Landing Page Early Access Banner',
      notified: true,
    },
    {
      id: 'pr_007',
      email: 'mariam.sherif@hotmail.com',
      referenceId: 'REF-GF-2026-442190',
      createdAt: '2026-08-13 12:10',
      source: 'Features Showcase Pre-Register',
      notified: true,
    },
    {
      id: 'pr_008',
      email: 'david.beckett@london.co.uk',
      referenceId: 'REF-GF-2026-663812',
      createdAt: '2026-08-12 20:45',
      source: 'Pricing Section Early Access',
      notified: true,
    },
  ]);

  readonly discountCodes = signal<DiscountCodeItem[]>([]);

  constructor() {
    void this.fetchPromoCodes();
  }

  private getAdminHeaders(): Record<string, string> | null {
    const token = this.adminAuth.getAuthToken();
    if (!token) return null;
    return {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    };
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

  async fetchPromoCodes(): Promise<void> {
    const headers = this.getAdminHeaders();
    if (!headers) {
      return;
    }
    this.promoLoading.set(true);
    this.promoError.set(null);
    try {
      const res = await fetch(this.PROMO_API_BASE, { headers });
      const data = await res.json();
      if (res.ok && data?.success && Array.isArray(data.promoCodes)) {
        this.discountCodes.set(data.promoCodes.map((p: any) => this.mapApiPromo(p)));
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
      const data = await res.json();
      if (res.ok && data?.success && data?.promoCode) {
        const mapped = this.mapApiPromo(data.promoCode);
        this.discountCodes.update((list) => [mapped, ...list]);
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
      const data = await res.json();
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
      const data = await res.json();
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
      const data = await res.json();
      if (res.ok && data?.success) {
        if (data.deactivatedOnly && data.promoCode) {
          const mapped = this.mapApiPromo(data.promoCode);
          this.discountCodes.update((list) => list.map((c) => (c.id === id ? mapped : c)));
        } else {
          this.discountCodes.update((list) => list.filter((c) => c.id !== id));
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
      const data = await res.json();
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
      const data = await res.json();
      if (!res.ok || !data?.success) {
        this.transformationUsersError.set(
          data?.message || 'Failed to load users and transformations.'
        );
        return;
      }
      this.transformationUsers.set(Array.isArray(data.users) ? data.users : []);
      this.transformationUsersPage.set(Number(data.page || page));
      this.transformationUsersTotalPages.set(Number(data.totalPages || 1));
      this.transformationUsersTotal.set(Number(data.totalUsers || 0));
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
      const data = await res.json();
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

  // User Actions
  toggleBanUser(userId: string): void {
    this.users.update((list) =>
      list.map((u) => (u.id === userId ? { ...u, isBanned: !u.isBanned } : u))
    );
  }

  // Pre-Register export
  exportPreRegistersCsv(): void {
    const data = this.preRegisters();
    let csv = 'ID,Email,Reference ID,Registration Date,Source\n';
    data.forEach((item) => {
      csv += `"${item.id}","${item.email}","${item.referenceId}","${item.createdAt}","${item.source}"\n`;
    });

    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', `getfit_preregister_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }

  // Referrer Leaderboard
  getReferrerLeaderboard(): ReferrerLeaderboardItem[] {
    return [
      {
        userId: 'usr_001',
        name: 'Ahmed Amr',
        email: 'ahmed.amr@gmail.com',
        avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80',
        referralCode: 'GF-AHMED1',
        totalReferred: 14,
        unlocked50Percent: true,
        totalEarningsDiscount: 50,
      },
      {
        userId: 'usr_002',
        name: 'Omar Khaled',
        email: 'omar.khaled@outlook.com',
        avatar: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=150&auto=format&fit=crop&q=80',
        referralCode: 'GF-OMAR99',
        totalReferred: 8,
        unlocked50Percent: true,
        totalEarningsDiscount: 50,
      },
      {
        userId: 'usr_003',
        name: 'Sarah Mohamed',
        email: 'sarah.m@yahoo.com',
        avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80',
        referralCode: 'GF-SARAH7',
        totalReferred: 4,
        unlocked50Percent: false,
        totalEarningsDiscount: 20,
      },
      {
        userId: 'usr_006',
        name: 'Layla Nour',
        email: 'layla.nour@gmail.com',
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
        referralCode: 'GF-LAYLA',
        totalReferred: 3,
        unlocked50Percent: false,
        totalEarningsDiscount: 20,
      },
      {
        userId: 'usr_005',
        name: 'Youssef Hassan',
        email: 'youssef.h@gmail.com',
        avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
        referralCode: 'GF-YOUSSEF',
        totalReferred: 1,
        unlocked50Percent: false,
        totalEarningsDiscount: 20,
      },
    ];
  }
}
