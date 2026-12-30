export interface KrKeyword {
  keyword: string;
  monthlyVolume: number;
  competition: string;
  cpcKrw: number;
}

export interface ChecklistTask {
  id: string;
  week: 1 | 2;
  category: string;
  title: string;
  detail: string;
}

export interface Opportunity {
  id: string;
  slug: string;
  name: string;
  globalReference: string;
  globalUrl: string;
  category: string;
  oneLiner: string;
  globalMrrUsd: number;
  globalMrrLabel: string;
  opportunityScore: number;
  trendVelocity: number;
  painClarity: number;
  soloFeasibility: number;
  krFitScore: number;
  difficulty: string;
  buildTime: string;
  competitionLevel: string;
  monetizationModel: string;
  estKrMrrMinKrw: number;
  estKrMrrMaxKrw: number;
  krMonthlySearchVolume: number;
  isFeaturedFree: boolean;
  sourceChannel: string;
  publishedAt: string;
  tags: string[];
  defaultPriceKrw: number;
  defaultTargetUsers: number;
  locked?: boolean;
  // Pro / Featured deep-dive fields
  whyNow?: string;
  globalProof?: string;
  targetIcp?: string;
  krKeywords?: KrKeyword[];
  krCompetitionGap?: {
    existingPlayers: string[];
    gapSummary: string;
    unfairAdvantage: string;
  };
  krPaymentStrategy?: {
    recommendedPg: string;
    pricingTiers: string[];
    billingNotes: string;
  };
  krRegulationCheck?: {
    riskLevel: string;
    laws: string[];
    actionItems: string[];
  };
  checklist14d?: ChecklistTask[];
  launchChannels?: string[];
}

export interface Report {
  id: string;
  issueNumber: number;
  slug: string;
  title: string;
  subtitle: string;
  publishedDate: string;
  readTimeMinutes: number;
  isFreePublic: boolean;
  featuredOpportunityIds: string[];
  locked?: boolean;
  editorNote?: string;
  marketSignals?: Array<{
    channel: string;
    title: string;
    takeaway: string;
  }>;
  keyTakeaways?: string[];
  launchPlaybook?: Array<{
    step: string;
    title: string;
    detail: string;
  }>;
  shareSummary?: string;
}

export interface UserProfile {
  uid: string;
  email: string;
  displayName: string;
  photoURL?: string;
  plan: 'free' | 'pro';
  proSource?: string;
  proActivatedAt?: string;
  isAdmin?: boolean;
  isPro?: boolean;
}

export interface UserPlan {
  id: string;
  ownerId: string;
  opportunityId: string;
  opportunityTitle: string;
  bookmarked: boolean;
  completedTaskIds: string[];
  notes: string;
  updatedAt: string;
}

export interface FeedItem {
  externalId: string;
  source: string;
  title: string;
  url: string;
  discussionUrl: string;
  score: number;
  comments: number;
  author: string;
  publishedAt: string;
  summary: string;
}

export interface BillingStatus {
  priceKrw: number;
  currency: string;
  interval: string;
  providers: {
    tossPayments: { mode: 'live' | 'sandbox_adapter'; clientKeyConfigured: boolean };
    lemonSqueezy: { mode: 'live' | 'sandbox_adapter'; checkoutUrl: string | null };
  };
  demoPromoHint: string;
}

export interface AdminOverview {
  stats: {
    opportunitiesCount: number;
    subscribersCount: number;
    proUsersCount: number;
    totalUsersCount: number;
    sponsorInquiriesCount: number;
    dispatchesCount: number;
  };
  subscribers: Array<{
    id: string;
    email: string;
    role: string;
    status: string;
    source: string;
    createdAt: string;
  }>;
  sponsorInquiries: Array<{
    id: string;
    companyName: string;
    contactName: string;
    contactEmail: string;
    slotType: string;
    budgetRange: string;
    message: string;
    status: 'new' | 'reviewing' | 'booked';
    createdAt: string;
  }>;
  dispatches: Array<{
    id: string;
    subject: string;
    opportunityIds: string[];
    recipientCount: number;
    sentCount?: number;
    deliveryMode: string;
    note?: string;
    triggeredBy: string;
    createdAt: string;
  }>;
  billingEvents: Array<{
    id: string;
    email: string;
    provider: string;
    eventType: string;
    amountKrw: number;
    status: string;
    createdAt: string;
  }>;
  adapters: {
    resend: boolean;
    tossPayments: boolean;
    lemonSqueezy: boolean;
    geminiLlm: boolean;
    cronSecret: boolean;
  };
}
