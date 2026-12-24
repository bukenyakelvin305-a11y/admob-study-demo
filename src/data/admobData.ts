export type PageId =
  | 'overview'
  | 'apps'
  | 'ad-units'
  | 'add-ad-unit'
  | 'mediation'
  | 'campaigns'
  | 'reports'
  | 'blocking'
  | 'policy'
  | 'payments'
  | 'settings';

export interface AdUnitItem {
  id: string;
  name: string;
  format: 'Banner' | 'Interstitial' | 'Rewarded' | 'Native advanced' | 'App open';
  adUnitId: string;
  appName: string;
  status: 'Active' | 'Paused';
  earnings: number;
  earningsDelta: string;
  requests: string;
  impressions: string;
  matchRate: string;
  ecpm: string;
}

export interface AppItem {
  id: string;
  name: string;
  platform: 'Android' | 'iOS';
  packageName: string;
  appId: string;
  approvalStatus: 'Ready' | 'Getting ready';
  appAdsTxtStatus: 'Verified' | 'Not found';
  earnings: string;
  requests: string;
  impressions: string;
  matchRate: string;
  ecpm: string;
}

export interface ReportDayRow {
  date: string;
  earnings: number;
  requests: number;
  impressions: number;
  matchRate: number;
  ecpm: number;
  clicks: number;
}

export interface MediationGroup {
  id: string;
  name: string;
  format: string;
  platform: 'Android' | 'iOS';
  adUnitsCount: number;
  status: 'Enabled' | 'Paused';
  biddingSources: string[];
  waterfallSources: { name: string; ecpm: string; enabled: boolean }[];
}

export interface CampaignItem {
  id: string;
  name: string;
  type: 'House ad' | 'Mediated house ad' | 'Direct sold';
  status: 'Active' | 'Paused' | 'Ended';
  impressions: string;
  clicks: string;
  ctr: string;
  goal: string;
}

export interface BlockingCategory {
  id: string;
  name: string;
  group: 'Sensitive' | 'General';
  blocked: boolean;
  imprShare: string;
}

export interface PaymentTransaction {
  id: string;
  date: string;
  description: string;
  amount: string;
  status: 'Paid' | 'Pending';
}

export const INITIAL_AD_UNITS: AdUnitItem[] = [
  {
    id: 'au-1',
    name: 'banner_torch_android',
    format: 'Banner',
    adUnitId: 'ca-app-pub-8492014829301425/6194028174',
    appName: 'Torch Flashlight',
    status: 'Active',
    earnings: 5785.46,
    earningsDelta: '-$13.87 (-70.15%)',
    requests: '25.40k',
    impressions: '15.72k',
    matchRate: '97.81%',
    ecpm: '$7.86',
  },
];

export const INITIAL_APPS: AppItem[] = [
  {
    id: 'app-torch',
    name: 'Torch Flashlight',
    platform: 'Android',
    packageName: 'com.torch.flashlight.android',
    appId: 'ca-app-pub-8492014829301425~3928174650',
    approvalStatus: 'Ready',
    appAdsTxtStatus: 'Verified',
    earnings: '$5785.46',
    requests: '25.40k',
    impressions: '15.72k',
    matchRate: '97.81%',
    ecpm: '$7.86',
  },
];

export const REPORT_DAILY_DATA: ReportDayRow[] = [
  { date: 'DEC 12', earnings: 782.14, requests: 3410, impressions: 2105, matchRate: 97.62, ecpm: 7.72, clicks: 48 },
  { date: 'Dec 13', earnings: 814.32, requests: 3560, impressions: 2210, matchRate: 97.78, ecpm: 7.81, clicks: 52 },
  { date: 'Dec 14', earnings: 801.95, requests: 3490, impressions: 2150, matchRate: 97.71, ecpm: 7.79, clicks: 49 },
  { date: 'Dec 15', earnings: 858.40, requests: 3740, impressions: 2320, matchRate: 97.94, ecpm: 7.98, clicks: 57 },
  { date: 'Dec 16', earnings: 839.15, requests: 3680, impressions: 2275, matchRate: 97.85, ecpm: 7.91, clicks: 54 },
  { date: 'Dec 17', earnings: 862.30, requests: 3820, impressions: 2375, matchRate: 97.92, ecpm: 8.01, clicks: 59 },
  { date: 'Dec 18', earnings: 827.20, requests: 3700, impressions: 2285, matchRate: 97.84, ecpm: 7.82, clicks: 51 },
];

export const COUNTRY_REPORT_DATA = [
  { country: 'United States', earnings: '$2,487.75', requests: '8.92k', impressions: '5.84k', matchRate: '98.42%', ecpm: '$11.45' },
  { country: 'United Kingdom', earnings: '$1,041.38', requests: '4.18k', impressions: '2.71k', matchRate: '98.05%', ecpm: '$8.92' },
  { country: 'Germany', earnings: '$810.00', requests: '3.74k', impressions: '2.39k', matchRate: '97.74%', ecpm: '$7.64' },
  { country: 'Canada', earnings: '$694.25', requests: '2.95k', impressions: '1.86k', matchRate: '97.58%', ecpm: '$7.31' },
  { country: 'India', earnings: '$404.98', requests: '3.62k', impressions: '1.81k', matchRate: '96.91%', ecpm: '$2.18' },
  { country: 'Rest of world', earnings: '$347.10', requests: '1.99k', impressions: '1.11k', matchRate: '97.12%', ecpm: '$4.12' },
];

export const INITIAL_MEDIATION_GROUPS: MediationGroup[] = [
  {
    id: 'mg-1',
    name: 'Torch Android Banner Group',
    format: 'Banner',
    platform: 'Android',
    adUnitsCount: 1,
    status: 'Enabled',
    biddingSources: ['AdMob Network', 'Meta Audience Network', 'AppLovin'],
    waterfallSources: [
      { name: 'AdMob Network (Optimized)', ecpm: '$7.86', enabled: true },
      { name: 'Unity Ads', ecpm: '$5.40', enabled: true },
      { name: 'ironSource', ecpm: '$4.85', enabled: false },
    ],
  },
];

export const INITIAL_CAMPAIGNS: CampaignItem[] = [
  {
    id: 'camp-1',
    name: 'Torch Pro Upgrade Banner',
    type: 'House ad',
    status: 'Active',
    impressions: '1,240',
    clicks: '68',
    ctr: '5.48%',
    goal: '10% impression share',
  },
  {
    id: 'camp-2',
    name: 'Holiday Flashlight Promo',
    type: 'Mediated house ad',
    status: 'Paused',
    impressions: '620',
    clicks: '24',
    ctr: '3.87%',
    goal: 'eCPM floor $3.50',
  },
];

export const INITIAL_BLOCKING_CATEGORIES: BlockingCategory[] = [
  { id: 'bc-1', name: 'Gambling & betting (18+)', group: 'Sensitive', blocked: true, imprShare: '0.0%' },
  { id: 'bc-2', name: 'Dating & relationships', group: 'Sensitive', blocked: false, imprShare: '1.4%' },
  { id: 'bc-3', name: 'Alcohol & spirits', group: 'Sensitive', blocked: true, imprShare: '0.0%' },
  { id: 'bc-4', name: 'Astrology & esoteric', group: 'Sensitive', blocked: false, imprShare: '0.6%' },
  { id: 'bc-5', name: 'Apparel & accessories', group: 'General', blocked: false, imprShare: '12.3%' },
  { id: 'bc-6', name: 'Consumer electronics', group: 'General', blocked: false, imprShare: '18.9%' },
  { id: 'bc-7', name: 'Video games', group: 'General', blocked: false, imprShare: '24.5%' },
];

export const PAYMENT_TRANSACTIONS: PaymentTransaction[] = [
  { id: 'tx-1', date: 'Jan 18 - Jan 21, 2027', description: 'Current cycle estimated earnings', amount: '$5,785.46', status: 'Pending' },
  { id: 'tx-2', date: 'Dec 21, 2026', description: 'Automatic payment: Wire transfer to •••• 4829', amount: '$4,912.80', status: 'Paid' },
  { id: 'tx-3', date: 'Nov 21, 2026', description: 'Automatic payment: Wire transfer to •••• 4829', amount: '$4,360.15', status: 'Paid' },
  { id: 'tx-4', date: 'Oct 21, 2026', description: 'Automatic payment: Wire transfer to •••• 4829', amount: '$3,894.50', status: 'Paid' },
];
