export type AccountRole = 'user' | 'runner' | 'business';
export type AccountStatus = 'pending' | 'approved' | 'suspended';

export interface UserAccount {
  id: string;
  role: AccountRole;
  status: AccountStatus;
  createdAt: string;
  // User & Errand Runner fields
  title?: string;
  fullName: string;
  address: string;
  email: string;
  phone: string;
  community: string;
  password: string;
  // Wallet & MODISHA Coin
  walletBalance: number;
  modishaCoins: number;
  // Business fields
  businessName?: string;
  regNumber?: string;
  openingHours?: string;
  industry?: string;
  foundersManagers?: string;
  startYear?: string;
  businessAddress?: string;
}

export interface ErrandUpdate {
  id: string;
  senderName: string;
  message: string;
  createdAt: string;
}

export type ErrandStatus = 'open' | 'accepted' | 'completed' | 'admin_approved';

export interface ErrandTask {
  id: string;
  name: string;
  dueDate: string;
  description: string;
  fee: number;
  posterId: string;
  posterName: string;
  posterLocation: string;
  posterPhone: string;
  runnerId?: string;
  runnerName?: string;
  status: ErrandStatus;
  updates: ErrandUpdate[];
  rewardCredited: boolean;
  createdAt: string;
}

export interface BusinessProduct {
  id: string;
  businessId: string;
  businessName: string;
  name: string;
  price: number;
  image: string;
  deliveryAvailable: boolean;
  deliveryFee: number;
  createdAt: string;
}

export interface PlatformOrder {
  id: string;
  productId: string;
  productName: string;
  businessId: string;
  businessName: string;
  buyerId: string;
  buyerName: string;
  quantity: number;
  totalAmount: number;
  deliverySelected: boolean;
  status: 'placed' | 'processing' | 'delivered';
  createdAt: string;
}

export interface EventBankDetails {
  bankName: string;
  accountHolder: string;
  accountNumber: string;
  branchCode: string;
}

export interface PlatformEvent {
  id: string;
  hostId: string;
  hostName: string;
  name: string;
  description: string;
  date: string;
  venue: string;
  image: string;
  isFree: boolean;
  ticketPrices: {
    standard: number | null;
    vip: number | null;
    vvip: number | null;
  };
  bankDetails: EventBankDetails;
  status: 'pending' | 'approved';
  createdAt: string;
}

export interface TicketPurchase {
  id: string;
  eventId: string;
  eventName: string;
  buyerId: string;
  buyerName: string;
  buyerEmail: string;
  ticketType: 'Standard' | 'VIP' | 'VVIP' | 'Free';
  pricePaid: number;
  code5Digit: string;
  proofFileName?: string;
  proofNote?: string;
  verified: boolean;
  createdAt: string;
}

export type ContractType = 'Permanent' | 'Part-time' | 'Temporary' | 'Freelance';

export interface JobPosting {
  id: string;
  posterId: string;
  posterName: string;
  title: string;
  companyAbout: string;
  contractType: ContractType;
  description: string;
  salary: string;
  location: string;
  createdAt: string;
}

export interface CommunityAnnouncement {
  id: string;
  community: string;
  leaderName: string;
  title: string;
  body: string;
  image?: string;
  status: 'pending' | 'approved';
  createdAt: string;
}

export interface LendComment {
  id: string;
  lenderName: string;
  contactDetails: string;
  note: string;
  createdAt: string;
}

export interface LendRequest {
  id: string;
  anonymousCode: string;
  amount: number;
  purpose: string;
  repaymentTerms: string;
  community: string;
  comments: LendComment[];
  createdAt: string;
}

export interface AdRequest {
  id: string;
  businessName: string;
  contactEmail: string;
  contactPhone: string;
  mode: 'upload' | 'design_request';
  bannerImage?: string;
  designBrief?: string;
  weeks: number;
  totalCost: number;
  status: 'pending' | 'approved' | 'active';
  createdAt: string;
}

export interface TaxiTrip {
  id: string;
  routeName: string;
  passengers: number;
  farePerPassenger: number;
  totalEarned: number;
  expenses: number;
  date: string;
  createdAt: string;
}

export interface NotificationItem {
  id: string;
  userId: string;
  title: string;
  body: string;
  read: boolean;
  createdAt: string;
}

export interface InboxMessage {
  id: string;
  userId: string;
  subject: string;
  body: string;
  eventName?: string;
  ticketType?: string;
  ticketCode?: string;
  verified?: boolean;
  createdAt: string;
}

export interface SupabaseConfig {
  url: string;
  anonKey: string;
  connected: boolean;
  lastChecked?: string;
}

export type AppSection =
  | 'home'
  | 'errands'
  | 'businesses'
  | 'events'
  | 'education'
  | 'ai-store'
  | 'cars'
  | 'taxi'
  | 'jobs'
  | 'community'
  | 'arcknowledge-store'
  | 'lend'
  | 'advertising'
  | 'notifications'
  | 'inbox'
  | 'profile';
