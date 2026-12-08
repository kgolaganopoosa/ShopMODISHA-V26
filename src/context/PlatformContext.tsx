import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import type {
  AccountRole,
  AccountStatus,
  AdRequest,
  AppSection,
  BusinessProduct,
  CommunityAnnouncement,
  ContractType,
  ErrandTask,
  InboxMessage,
  JobPosting,
  LendRequest,
  NotificationItem,
  PlatformEvent,
  PlatformOrder,
  SupabaseConfig,
  TaxiTrip,
  TicketPurchase,
  UserAccount,
} from '../types';
import sneakersImg from '../assets/images/product_streetwear_sneakers_1796691523727.jpg';
import skincareImg from '../assets/images/product_botanical_skincare_1796691524016.jpg';
import eventRooftopImg from '../assets/images/event_rooftop_showcase_1796691523471.jpg';
import adBannerImg from '../assets/images/ad_banner_showcase_1796691523642.jpg';

const STORAGE_KEY = 'arcknowledge_shop_modisha_v1';

interface PlatformState {
  accounts: UserAccount[];
  currentUserId: string | null;
  errands: ErrandTask[];
  products: BusinessProduct[];
  orders: PlatformOrder[];
  events: PlatformEvent[];
  tickets: TicketPurchase[];
  jobs: JobPosting[];
  announcements: CommunityAnnouncement[];
  lendRequests: LendRequest[];
  adRequests: AdRequest[];
  taxiTrips: TaxiTrip[];
  notifications: NotificationItem[];
  inbox: InboxMessage[];
  supabaseConfig: SupabaseConfig;
}

const INITIAL_ACCOUNTS: UserAccount[] = [
  {
    id: 'acc-user-1',
    role: 'user',
    status: 'approved',
    createdAt: '2026-11-12T08:00:00Z',
    title: 'Ms',
    fullName: 'Thandiwe Ndlovu',
    address: '42 Vilakazi Street, Orlando West, Soweto',
    email: 'thandiwe@modisha.co.za',
    phone: '+27 82 419 8821',
    community: 'Soweto (Orlando / Dobsonville)',
    password: 'password123',
    walletBalance: 14.0,
    modishaCoins: 14,
  },
  {
    id: 'acc-runner-1',
    role: 'runner',
    status: 'approved',
    createdAt: '2026-11-15T09:30:00Z',
    title: 'Mr',
    fullName: 'Kabelo Mokoena',
    address: '18 Rivonia Road, Sandton',
    email: 'kabelo.runner@modisha.co.za',
    phone: '+27 71 390 4412',
    community: 'Soweto (Orlando / Dobsonville)',
    password: 'password123',
    walletBalance: 5.0,
    modishaCoins: 5,
  },
  {
    id: 'acc-biz-1',
    role: 'business',
    status: 'approved',
    createdAt: '2026-11-18T10:00:00Z',
    fullName: 'Lebohang Molefe',
    address: 'Shop 14, Maponya Mall Precinct, Soweto',
    email: 'studio@kicksza.co.za',
    phone: '+27 83 552 1900',
    community: 'Soweto (Orlando / Dobsonville)',
    password: 'password123',
    walletBalance: 0,
    modishaCoins: 0,
    businessName: 'Kicks & Threads Collective',
    regNumber: '2023/481920/07',
    openingHours: 'Mon–Sat 08:30–18:00',
    industry: 'Apparel & Streetwear',
    foundersManagers: 'Lebohang Molefe, Zanele Khumalo',
    startYear: '2023',
    businessAddress: 'Shop 14, Maponya Mall Precinct, Soweto',
  },
  {
    id: 'acc-biz-2',
    role: 'business',
    status: 'approved',
    createdAt: '2026-11-20T12:00:00Z',
    fullName: 'Amahle Dlamini',
    address: '78 Bree Street, Cape Town CBD',
    email: 'care@molutibotanicals.co.za',
    phone: '+27 79 811 2304',
    community: 'Khayelitsha',
    password: 'password123',
    walletBalance: 0,
    modishaCoins: 0,
    businessName: 'Moluti Botanicals',
    regNumber: '2022/109482/07',
    openingHours: 'Mon–Fri 09:00–17:00',
    industry: 'Skincare & Wellness',
    foundersManagers: 'Amahle Dlamini',
    startYear: '2022',
    businessAddress: '78 Bree Street, Cape Town CBD',
  },
];

const INITIAL_PRODUCTS: BusinessProduct[] = [
  {
    id: 'prod-1',
    businessId: 'acc-biz-1',
    businessName: 'Kicks & Threads Collective',
    name: 'MODISHA Volt Technical Runner Sneakers',
    price: 1290,
    image: sneakersImg,
    deliveryAvailable: true,
    deliveryFee: 65,
    createdAt: '2026-11-22T09:00:00Z',
  },
  {
    id: 'prod-2',
    businessId: 'acc-biz-2',
    businessName: 'Moluti Botanicals',
    name: 'Marula & Rooibos Hydration Set (4-Piece)',
    price: 680,
    image: skincareImg,
    deliveryAvailable: true,
    deliveryFee: 50,
    createdAt: '2026-11-23T11:00:00Z',
  },
];

const INITIAL_ERRANDS: ErrandTask[] = [
  {
    id: 'err-1',
    name: 'Collect CIPC & Tax Clearance Printouts from Braamfontein',
    dueDate: '2026-12-10',
    description: 'Pick up sealed envelope at Jorissen Street Copy Centre and deliver to Orlando West.',
    fee: 120,
    posterId: 'acc-user-1',
    posterName: 'Thandiwe Ndlovu',
    posterLocation: '42 Vilakazi Street, Orlando West, Soweto',
    posterPhone: '+27 82 419 8821',
    status: 'open',
    updates: [],
    rewardCredited: false,
    createdAt: '2026-12-05T10:00:00Z',
  },
  {
    id: 'err-2',
    name: 'Drop off University Transcripts at Wits Admissions',
    dueDate: '2026-12-09',
    description: 'Deliver certified matric and transcript pack to Solomon Mahlangu House.',
    fee: 95,
    posterId: 'acc-user-1',
    posterName: 'Thandiwe Ndlovu',
    posterLocation: '42 Vilakazi Street, Orlando West, Soweto',
    posterPhone: '+27 82 419 8821',
    runnerId: 'acc-runner-1',
    runnerName: 'Kabelo Mokoena',
    status: 'completed',
    updates: [
      {
        id: 'upd-1',
        senderName: 'Kabelo Mokoena',
        message: 'Picked up documents and arrived at Braamfontein campus gate.',
        createdAt: '2026-12-06T11:15:00Z',
      },
      {
        id: 'upd-2',
        senderName: 'Kabelo Mokoena',
        message: 'Handed over to Admissions Desk and obtained receipt stamp.',
        createdAt: '2026-12-06T12:10:00Z',
      },
    ],
    rewardCredited: false,
    createdAt: '2026-12-04T14:00:00Z',
  },
];

const INITIAL_EVENTS: PlatformEvent[] = [
  {
    id: 'evt-1',
    hostId: 'acc-biz-1',
    hostName: 'Kicks & Threads Collective',
    name: 'Jozi Rooftop Makers Market & Live Acoustic',
    description: 'An evening showcase of local South African streetwear labels, botanical skincare, and live acoustic sets overlooking the Johannesburg skyline.',
    date: '2026-12-19',
    venue: 'Maboneng Rooftop Precinct, Johannesburg',
    image: eventRooftopImg,
    isFree: false,
    ticketPrices: {
      standard: 150,
      vip: 350,
      vvip: 650,
    },
    bankDetails: {
      bankName: 'FNB South Africa',
      accountHolder: 'Kicks & Threads Collective (Pty) Ltd',
      accountNumber: '62849102741',
      branchCode: '250655',
    },
    status: 'approved',
    createdAt: '2026-12-01T12:00:00Z',
  },
  {
    id: 'evt-2',
    hostId: 'acc-user-1',
    hostName: 'Thandiwe Ndlovu',
    name: 'Soweto Youth Coding & Bursary Clinic',
    description: 'Free hands-on workshop helping matriculants apply for NSFAS, corporate bursaries, and online software courses.',
    date: '2026-12-22',
    venue: 'Soweto Empowerment Centre, Diepkloof',
    image: '',
    isFree: true,
    ticketPrices: { standard: 0, vip: null, vvip: null },
    bankDetails: {
      bankName: 'Capitec Bank',
      accountHolder: 'Thandiwe Ndlovu',
      accountNumber: '1492038172',
      branchCode: '470010',
    },
    status: 'approved',
    createdAt: '2026-12-02T09:00:00Z',
  },
];

const INITIAL_JOBS: JobPosting[] = [
  {
    id: 'job-1',
    posterId: 'acc-biz-1',
    posterName: 'Kicks & Threads Collective',
    title: 'Retail Store Supervisor & Social Media Coordinator',
    companyAbout: 'Fast-growing Soweto apparel and footwear boutique blending South African design with daily e-commerce fulfillment.',
    contractType: 'Permanent',
    description: 'Manage daily storefront operations, dispatch local orders via Shop MODISHA errand runners, and photograph new drops.',
    salary: 'R11,500 / month',
    location: 'Soweto, Gauteng',
    createdAt: '2026-12-03T10:00:00Z',
  },
  {
    id: 'job-2',
    posterId: 'acc-biz-2',
    posterName: 'Moluti Botanicals',
    title: 'Packaging & Order Dispatch Assistant',
    companyAbout: 'Natural South African skincare brand formulating marula and rooibos products in Cape Town.',
    contractType: 'Part-time',
    description: 'Assist with batch labelling, courier box preparation, and weekend pop-up market sales.',
    salary: 'R6,800 / month',
    location: 'Cape Town CBD',
    createdAt: '2026-12-04T15:30:00Z',
  },
];

const INITIAL_ANNOUNCEMENTS: CommunityAnnouncement[] = [
  {
    id: 'ann-1',
    community: 'Soweto (Orlando / Dobsonville)',
    leaderName: 'Thabo Mokoena',
    title: 'Ward 39 Small Business & Youth Artisan Fair Registration Open',
    body: 'Local informal traders, tailors, and food vendors can register for free stall allocation at the Saturday Community Hub market.',
    status: 'approved',
    createdAt: '2026-12-04T08:00:00Z',
  },
  {
    id: 'ann-2',
    community: 'Khayelitsha',
    leaderName: 'Zukiswa Ndlovu',
    title: 'Weekend Career & TVET Application Drive at Site B Hall',
    body: 'Bring certified ID copies and latest academic results for assistance with False Bay TVET and NSFAS portals.',
    status: 'pending',
    createdAt: '2026-12-06T11:00:00Z',
  },
];

const INITIAL_LEND: LendRequest[] = [
  {
    id: 'lend-1',
    anonymousCode: 'Member #408',
    amount: 1200,
    purpose: 'Need short-term stock replenishment for weekend Kota & Beverage stall.',
    repaymentTerms: 'Full repayment plus R150 thank-you within 14 days.',
    community: 'Soweto',
    comments: [
      {
        id: 'lc-1',
        lenderName: 'Bongani S.',
        contactDetails: 'WhatsApp: 082 555 0192',
        note: 'Can assist with R1,200 via eWallet once we confirm stall location.',
        createdAt: '2026-12-06T09:15:00Z',
      },
    ],
    createdAt: '2026-12-05T16:00:00Z',
  },
];

const INITIAL_ADS: AdRequest[] = [
  {
    id: 'ad-1',
    businessName: 'Origin Audio & Coffee Collective',
    contactEmail: 'ads@origincape.co.za',
    contactPhone: '+27 82 900 1234',
    mode: 'upload',
    bannerImage: adBannerImg,
    weeks: 2,
    totalCost: 100,
    status: 'active',
    createdAt: '2026-12-01T08:00:00Z',
  },
];

const INITIAL_ORDERS: PlatformOrder[] = [
  {
    id: 'ord-1',
    productId: 'prod-1',
    productName: 'MODISHA Volt Technical Runner Sneakers',
    businessId: 'acc-biz-1',
    businessName: 'Kicks & Threads Collective',
    buyerId: 'acc-user-1',
    buyerName: 'Thandiwe Ndlovu',
    quantity: 1,
    totalAmount: 1355,
    deliverySelected: true,
    status: 'placed',
    createdAt: '2026-12-06T10:30:00Z',
  },
];

const INITIAL_TAXI_TRIPS: TaxiTrip[] = [
  {
    id: 'trip-1',
    routeName: 'Bree Rank ↔ Soweto',
    passengers: 15,
    farePerPassenger: 22,
    totalEarned: 330,
    expenses: 80,
    date: '2026-12-07',
    createdAt: '2026-12-07T07:30:00Z',
  },
  {
    id: 'trip-2',
    routeName: 'Noord ↔ Sandton City',
    passengers: 14,
    farePerPassenger: 20,
    totalEarned: 280,
    expenses: 60,
    date: '2026-12-07',
    createdAt: '2026-12-07T11:15:00Z',
  },
];

const INITIAL_STATE: PlatformState = {
  accounts: INITIAL_ACCOUNTS,
  currentUserId: 'acc-user-1',
  errands: INITIAL_ERRANDS,
  products: INITIAL_PRODUCTS,
  orders: INITIAL_ORDERS,
  events: INITIAL_EVENTS,
  tickets: [],
  jobs: INITIAL_JOBS,
  announcements: INITIAL_ANNOUNCEMENTS,
  lendRequests: INITIAL_LEND,
  adRequests: INITIAL_ADS,
  taxiTrips: INITIAL_TAXI_TRIPS,
  notifications: [
    {
      id: 'notif-1',
      userId: 'acc-user-1',
      title: 'Errand Update from Kabelo Mokoena',
      body: 'Handed over to Admissions Desk and obtained receipt stamp. Task marked complete and awaiting admin approval for your R1.00 MODISHA wallet reward.',
      read: false,
      createdAt: '2026-12-06T12:10:00Z',
    },
  ],
  inbox: [
    {
      id: 'inb-1',
      userId: 'acc-user-1',
      subject: 'Welcome to Arcknowledge - Shop MODISHA',
      body: 'Your account is active. Purchased event tickets and verified 5-digit entry codes will arrive directly in this inbox.',
      createdAt: '2026-11-12T08:05:00Z',
    },
  ],
  supabaseConfig: {
    url: '',
    anonKey: '',
    connected: false,
  },
};

function normalizeAssetUrl(url: string | undefined): string {
  if (!url) return '';
  if (url.includes('product_streetwear_sneakers_')) return sneakersImg;
  if (url.includes('product_botanical_skincare_')) return skincareImg;
  if (url.includes('event_rooftop_showcase_')) return eventRooftopImg;
  if (url.includes('ad_banner_showcase_')) return adBannerImg;
  return url;
}

function loadInitialState(): PlatformState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return INITIAL_STATE;
    const parsed = JSON.parse(raw) as Partial<PlatformState>;
    const merged: PlatformState = {
      ...INITIAL_STATE,
      ...parsed,
    };
    merged.products = merged.products.map((p) => ({ ...p, image: normalizeAssetUrl(p.image) }));
    merged.events = merged.events.map((e) => ({ ...e, image: normalizeAssetUrl(e.image) }));
    merged.adRequests = merged.adRequests.map((a) => ({
      ...a,
      bannerImage: a.bannerImage ? normalizeAssetUrl(a.bannerImage) : a.bannerImage,
    }));
    return merged;
  } catch {
    return INITIAL_STATE;
  }
}

interface PlatformContextValue {
  state: PlatformState;
  currentUser: UserAccount | null;
  activeSection: AppSection;
  setActiveSection: (section: AppSection) => void;
  educationSubTab: string;
  setEducationSubTab: (tab: string) => void;
  isAdminLoggedIn: boolean;
  isAdminModalOpen: boolean;
  setIsAdminModalOpen: (open: boolean) => void;
  loginAdmin: (password: string) => boolean;
  logoutAdmin: () => void;
  // Auth & Accounts
  signIn: (email: string, password: string) => { ok: boolean; error?: string };
  switchAccount: (accountId: string) => void;
  signOut: () => void;
  registerAccount: (payload: Omit<UserAccount, 'id' | 'status' | 'createdAt' | 'walletBalance' | 'modishaCoins'>) => { ok: boolean; message: string };
  // Errands
  postErrand: (payload: { name: string; dueDate: string; description: string; fee: number }) => void;
  acceptErrand: (errandId: string) => void;
  sendErrandUpdate: (errandId: string, message: string) => void;
  completeErrand: (errandId: string) => void;
  // Businesses & Products
  addProduct: (payload: Omit<BusinessProduct, 'id' | 'businessId' | 'businessName' | 'createdAt'>) => { ok: boolean; message: string };
  placeOrder: (productId: string, quantity: number, deliverySelected: boolean) => void;
  // Events & Tickets
  createEvent: (payload: Omit<PlatformEvent, 'id' | 'hostId' | 'hostName' | 'status' | 'createdAt'>) => void;
  purchaseTicket: (payload: {
    eventId: string;
    ticketType: 'Standard' | 'VIP' | 'VVIP' | 'Free';
    pricePaid: number;
    proofFileName?: string;
    proofNote?: string;
  }) => TicketPurchase | null;
  verifyTicketByCode: (code5Digit: string) => TicketPurchase | null;
  // Jobs
  postJob: (payload: {
    title: string;
    companyAbout: string;
    contractType: ContractType;
    description: string;
    salary: string;
    location: string;
  }) => void;
  // Community
  postAnnouncement: (payload: { community: string; leaderName: string; title: string; body: string; image?: string }) => void;
  // Lend
  postLendRequest: (payload: { amount: number; purpose: string; repaymentTerms: string; community: string }) => void;
  addLendComment: (requestId: string, lenderName: string, contactDetails: string, note: string) => void;
  // Advertising
  submitAdRequest: (payload: Omit<AdRequest, 'id' | 'status' | 'createdAt' | 'totalCost'>) => void;
  // Taxi
  addTaxiTrip: (payload: Omit<TaxiTrip, 'id' | 'createdAt'>) => void;
  // Notifications
  markAllNotificationsRead: () => void;
  // Admin Operations
  adminUpdateAccountStatus: (accountId: string, status: AccountStatus) => void;
  adminEditAccount: (accountId: string, updates: Partial<UserAccount>) => void;
  adminDeleteAccount: (accountId: string) => void;
  adminApproveEvent: (eventId: string) => void;
  adminEditEvent: (eventId: string, updates: Partial<PlatformEvent>) => void;
  adminDeleteEvent: (eventId: string) => void;
  adminApproveCompletedErrand: (errandId: string) => void;
  adminApproveAnnouncement: (announcementId: string) => void;
  adminDeleteAnnouncement: (announcementId: string) => void;
  adminActivateAd: (adId: string) => void;
  adminConnectSupabase: (url: string, anonKey: string) => Promise<{ ok: boolean; message: string }>;
  // Transaction Fee Calculation (R2.00 per job, task, or order)
  totalTransactionsCount: number;
  totalAdminTransactionFees: number;
}

const PlatformContext = createContext<PlatformContextValue | null>(null);

export const PlatformProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<PlatformState>(loadInitialState);
  const [activeSection, setActiveSection] = useState<AppSection>('home');
  const [educationSubTab, setEducationSubTab] = useState<string>('universities');
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(false);
  const [isAdminModalOpen, setIsAdminModalOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore quota exceeded on large base64 uploads
    }
  }, [state]);

  const currentUser = useMemo(
    () => state.accounts.find((a) => a.id === state.currentUserId) || null,
    [state.accounts, state.currentUserId]
  );

  // R2.00 per transaction (job, task, or order)
  const totalTransactionsCount = useMemo(
    () => state.errands.length + state.orders.length + state.jobs.length,
    [state.errands.length, state.orders.length, state.jobs.length]
  );
  const totalAdminTransactionFees = totalTransactionsCount * 2;

  const loginAdmin = (password: string) => {
    if (password.trim() === '546524266980614') {
      setIsAdminLoggedIn(true);
      return true;
    }
    return false;
  };

  const logoutAdmin = () => {
    setIsAdminLoggedIn(false);
  };

  const signIn = (email: string, password: string) => {
    const match = state.accounts.find(
      (a) => a.email.toLowerCase() === email.trim().toLowerCase() && a.password === password
    );
    if (!match) {
      return { ok: false, error: 'Invalid email or password.' };
    }
    if (match.status === 'suspended') {
      return { ok: false, error: 'This account is currently suspended by the administrator.' };
    }
    setState((prev) => ({ ...prev, currentUserId: match.id }));
    return { ok: true };
  };

  const switchAccount = (accountId: string) => {
    setState((prev) => ({ ...prev, currentUserId: accountId }));
  };

  const signOut = () => {
    setState((prev) => ({ ...prev, currentUserId: null }));
  };

  const registerAccount = (
    payload: Omit<UserAccount, 'id' | 'status' | 'createdAt' | 'walletBalance' | 'modishaCoins'>
  ) => {
    const exists = state.accounts.some(
      (a) => a.email.toLowerCase() === payload.email.trim().toLowerCase()
    );
    if (exists) {
      return { ok: false, message: 'An account with this email address already exists.' };
    }
    const newAcc: UserAccount = {
      ...payload,
      id: `acc-${Date.now()}`,
      status: 'approved',
      createdAt: new Date().toISOString(),
      walletBalance: 0,
      modishaCoins: 0,
    };
    setState((prev) => ({
      ...prev,
      accounts: [newAcc, ...prev.accounts],
      currentUserId: newAcc.id,
      inbox: [
        {
          id: `inb-${Date.now()}`,
          userId: newAcc.id,
          subject: 'Welcome to Arcknowledge - Shop MODISHA',
          body: `Your ${payload.role} account has been registered. You can now use all platform features.`,
          createdAt: new Date().toISOString(),
        },
        ...prev.inbox,
      ],
    }));
    return { ok: true, message: 'Account created and signed in.' };
  };

  const postErrand = (payload: { name: string; dueDate: string; description: string; fee: number }) => {
    if (!currentUser) return;
    const newTask: ErrandTask = {
      id: `err-${Date.now()}`,
      name: payload.name,
      dueDate: payload.dueDate,
      description: payload.description,
      fee: payload.fee,
      posterId: currentUser.id,
      posterName: currentUser.role === 'business' ? currentUser.businessName || currentUser.fullName : currentUser.fullName,
      posterLocation: currentUser.address,
      posterPhone: currentUser.phone,
      status: 'open',
      updates: [],
      rewardCredited: false,
      createdAt: new Date().toISOString(),
    };
    setState((prev) => ({
      ...prev,
      errands: [newTask, ...prev.errands],
    }));
  };

  const acceptErrand = (errandId: string) => {
    if (!currentUser) return;
    setState((prev) => {
      const target = prev.errands.find((e) => e.id === errandId);
      if (!target) return prev;
      const runnerName = currentUser.fullName;
      const notif: NotificationItem = {
        id: `notif-${Date.now()}`,
        userId: target.posterId,
        title: `Errand Accepted: ${target.name}`,
        body: `${runnerName} accepted your errand task and will send progress updates here.`,
        read: false,
        createdAt: new Date().toISOString(),
      };
      return {
        ...prev,
        errands: prev.errands.map((e) =>
          e.id === errandId
            ? { ...e, status: 'accepted', runnerId: currentUser.id, runnerName }
            : e
        ),
        notifications: [notif, ...prev.notifications],
      };
    });
  };

  const sendErrandUpdate = (errandId: string, message: string) => {
    if (!currentUser || !message.trim()) return;
    setState((prev) => {
      const target = prev.errands.find((e) => e.id === errandId);
      if (!target) return prev;
      const update = {
        id: `upd-${Date.now()}`,
        senderName: currentUser.fullName,
        message: message.trim(),
        createdAt: new Date().toISOString(),
      };
      const notif: NotificationItem = {
        id: `notif-${Date.now()}`,
        userId: target.posterId,
        title: `Update on "${target.name}"`,
        body: `${currentUser.fullName}: ${message.trim()}`,
        read: false,
        createdAt: new Date().toISOString(),
      };
      return {
        ...prev,
        errands: prev.errands.map((e) =>
          e.id === errandId ? { ...e, updates: [...e.updates, update] } : e
        ),
        notifications: [notif, ...prev.notifications],
      };
    });
  };

  const completeErrand = (errandId: string) => {
    if (!currentUser) return;
    setState((prev) => {
      const target = prev.errands.find((e) => e.id === errandId);
      if (!target) return prev;
      const notif: NotificationItem = {
        id: `notif-${Date.now()}`,
        userId: target.posterId,
        title: `Errand Marked Complete: ${target.name}`,
        body: `${currentUser.fullName} marked this task as complete. Once the admin verifies completion, R1.00 will be added to your wallet.`,
        read: false,
        createdAt: new Date().toISOString(),
      };
      return {
        ...prev,
        errands: prev.errands.map((e) =>
          e.id === errandId ? { ...e, status: 'completed' } : e
        ),
        notifications: [notif, ...prev.notifications],
      };
    });
  };

  const addProduct = (
    payload: Omit<BusinessProduct, 'id' | 'businessId' | 'businessName' | 'createdAt'>
  ) => {
    if (!currentUser || currentUser.role !== 'business') {
      return { ok: false, message: 'Switch to or register a Business account to add products.' };
    }
    const existingCount = state.products.filter((p) => p.businessId === currentUser.id).length;
    if (existingCount >= 30) {
      return { ok: false, message: 'Maximum limit of 30 products per business reached.' };
    }
    const newProduct: BusinessProduct = {
      ...payload,
      id: `prod-${Date.now()}`,
      businessId: currentUser.id,
      businessName: currentUser.businessName || currentUser.fullName,
      createdAt: new Date().toISOString(),
    };
    setState((prev) => ({
      ...prev,
      products: [newProduct, ...prev.products],
    }));
    return { ok: true, message: 'Product added to your storefront.' };
  };

  const placeOrder = (productId: string, quantity: number, deliverySelected: boolean) => {
    if (!currentUser) return;
    const prod = state.products.find((p) => p.id === productId);
    if (!prod) return;
    const deliveryCost = deliverySelected && prod.deliveryAvailable ? prod.deliveryFee : 0;
    const totalAmount = prod.price * quantity + deliveryCost;
    const newOrder: PlatformOrder = {
      id: `ord-${Date.now()}`,
      productId: prod.id,
      productName: prod.name,
      businessId: prod.businessId,
      businessName: prod.businessName,
      buyerId: currentUser.id,
      buyerName: currentUser.fullName,
      quantity,
      totalAmount,
      deliverySelected,
      status: 'placed',
      createdAt: new Date().toISOString(),
    };
    const notifBuyer: NotificationItem = {
      id: `notif-${Date.now()}`,
      userId: currentUser.id,
      title: `Order Placed: ${prod.name}`,
      body: `Order total R${totalAmount.toFixed(2)} sent to ${prod.businessName}.`,
      read: false,
      createdAt: new Date().toISOString(),
    };
    setState((prev) => ({
      ...prev,
      orders: [newOrder, ...prev.orders],
      notifications: [notifBuyer, ...prev.notifications],
    }));
  };

  const createEvent = (
    payload: Omit<PlatformEvent, 'id' | 'hostId' | 'hostName' | 'status' | 'createdAt'>
  ) => {
    if (!currentUser) return;
    const newEvent: PlatformEvent = {
      ...payload,
      id: `evt-${Date.now()}`,
      hostId: currentUser.id,
      hostName: currentUser.role === 'business' ? currentUser.businessName || currentUser.fullName : currentUser.fullName,
      status: 'approved',
      createdAt: new Date().toISOString(),
    };
    setState((prev) => ({
      ...prev,
      events: [newEvent, ...prev.events],
    }));
  };

  const purchaseTicket = (payload: {
    eventId: string;
    ticketType: 'Standard' | 'VIP' | 'VVIP' | 'Free';
    pricePaid: number;
    proofFileName?: string;
    proofNote?: string;
  }) => {
    if (!currentUser) return null;
    const ev = state.events.find((e) => e.id === payload.eventId);
    if (!ev) return null;

    // Generate unique 5-digit code
    const existingCodes = new Set(state.tickets.map((t) => t.code5Digit));
    let code = String(Math.floor(10000 + Math.random() * 90000));
    while (existingCodes.has(code)) {
      code = String(Math.floor(10000 + Math.random() * 90000));
    }

    const ticket: TicketPurchase = {
      id: `tkt-${Date.now()}`,
      eventId: ev.id,
      eventName: ev.name,
      buyerId: currentUser.id,
      buyerName: currentUser.fullName,
      buyerEmail: currentUser.email,
      ticketType: payload.ticketType,
      pricePaid: payload.pricePaid,
      code5Digit: code,
      proofFileName: payload.proofFileName,
      proofNote: payload.proofNote,
      verified: ev.isFree,
      createdAt: new Date().toISOString(),
    };

    const inboxMsg: InboxMessage = {
      id: `inb-${Date.now()}`,
      userId: currentUser.id,
      subject: `Ticket Issued: ${ev.name} (${payload.ticketType})`,
      body: ev.isFree
        ? `Your free pass for ${ev.name} is confirmed. Present your 5-digit code at the venue.`
        : `Proof of payment (${payload.proofFileName || 'Submitted'}) received. Your 5-digit ticket code is ${code}. The event host will verify your payment using this code.`,
      eventName: ev.name,
      ticketType: payload.ticketType,
      ticketCode: code,
      verified: ev.isFree,
      createdAt: new Date().toISOString(),
    };

    setState((prev) => ({
      ...prev,
      tickets: [ticket, ...prev.tickets],
      inbox: [inboxMsg, ...prev.inbox],
    }));

    return ticket;
  };

  const verifyTicketByCode = (code5Digit: string) => {
    const clean = code5Digit.trim();
    const found = state.tickets.find((t) => t.code5Digit === clean);
    if (!found) return null;
    setState((prev) => ({
      ...prev,
      tickets: prev.tickets.map((t) =>
        t.code5Digit === clean ? { ...t, verified: true } : t
      ),
      inbox: prev.inbox.map((m) =>
        m.ticketCode === clean ? { ...m, verified: true } : m
      ),
      notifications: [
        {
          id: `notif-${Date.now()}`,
          userId: found.buyerId,
          title: `Ticket Confirmed: ${found.eventName}`,
          body: `Your 5-digit ticket code (${found.code5Digit}) has been verified and confirmed by the host.`,
          read: false,
          createdAt: new Date().toISOString(),
        },
        ...prev.notifications,
      ],
    }));
    return { ...found, verified: true };
  };

  const postJob = (payload: {
    title: string;
    companyAbout: string;
    contractType: ContractType;
    description: string;
    salary: string;
    location: string;
  }) => {
    if (!currentUser) return;
    const newJob: JobPosting = {
      id: `job-${Date.now()}`,
      posterId: currentUser.id,
      posterName: currentUser.role === 'business' ? currentUser.businessName || currentUser.fullName : currentUser.fullName,
      ...payload,
      createdAt: new Date().toISOString(),
    };
    setState((prev) => ({
      ...prev,
      jobs: [newJob, ...prev.jobs],
    }));
  };

  const postAnnouncement = (payload: {
    community: string;
    leaderName: string;
    title: string;
    body: string;
    image?: string;
  }) => {
    const newAnn: CommunityAnnouncement = {
      id: `ann-${Date.now()}`,
      ...payload,
      status: 'pending',
      createdAt: new Date().toISOString(),
    };
    setState((prev) => ({
      ...prev,
      announcements: [newAnn, ...prev.announcements],
    }));
  };

  const postLendRequest = (payload: {
    amount: number;
    purpose: string;
    repaymentTerms: string;
    community: string;
  }) => {
    const anonNum = Math.floor(100 + Math.random() * 899);
    const newReq: LendRequest = {
      id: `lend-${Date.now()}`,
      anonymousCode: `Member #${anonNum}`,
      ...payload,
      comments: [],
      createdAt: new Date().toISOString(),
    };
    setState((prev) => ({
      ...prev,
      lendRequests: [newReq, ...prev.lendRequests],
    }));
  };

  const addLendComment = (
    requestId: string,
    lenderName: string,
    contactDetails: string,
    note: string
  ) => {
    setState((prev) => ({
      ...prev,
      lendRequests: prev.lendRequests.map((req) =>
        req.id === requestId
          ? {
              ...req,
              comments: [
                ...req.comments,
                {
                  id: `lc-${Date.now()}`,
                  lenderName: lenderName.trim() || 'Community Lender',
                  contactDetails: contactDetails.trim(),
                  note: note.trim(),
                  createdAt: new Date().toISOString(),
                },
              ],
            }
          : req
      ),
    }));
  };

  const submitAdRequest = (
    payload: Omit<AdRequest, 'id' | 'status' | 'createdAt' | 'totalCost'>
  ) => {
    const newAd: AdRequest = {
      ...payload,
      id: `ad-${Date.now()}`,
      totalCost: payload.weeks * 50,
      status: 'pending',
      createdAt: new Date().toISOString(),
    };
    setState((prev) => ({
      ...prev,
      adRequests: [newAd, ...prev.adRequests],
    }));
  };

  const addTaxiTrip = (payload: Omit<TaxiTrip, 'id' | 'createdAt'>) => {
    const trip: TaxiTrip = {
      ...payload,
      id: `trip-${Date.now()}`,
      createdAt: new Date().toISOString(),
    };
    setState((prev) => ({
      ...prev,
      taxiTrips: [trip, ...prev.taxiTrips],
    }));
  };

  const markAllNotificationsRead = () => {
    if (!currentUser) return;
    setState((prev) => ({
      ...prev,
      notifications: prev.notifications.map((n) =>
        n.userId === currentUser.id ? { ...n, read: true } : n
      ),
    }));
  };

  // ADMIN OPERATIONS
  const adminUpdateAccountStatus = (accountId: string, status: AccountStatus) => {
    setState((prev) => ({
      ...prev,
      accounts: prev.accounts.map((a) => (a.id === accountId ? { ...a, status } : a)),
    }));
  };

  const adminEditAccount = (accountId: string, updates: Partial<UserAccount>) => {
    setState((prev) => ({
      ...prev,
      accounts: prev.accounts.map((a) => (a.id === accountId ? { ...a, ...updates } : a)),
    }));
  };

  const adminDeleteAccount = (accountId: string) => {
    setState((prev) => ({
      ...prev,
      accounts: prev.accounts.filter((a) => a.id !== accountId),
      currentUserId: prev.currentUserId === accountId ? null : prev.currentUserId,
    }));
  };

  const adminApproveEvent = (eventId: string) => {
    setState((prev) => ({
      ...prev,
      events: prev.events.map((ev) => (ev.id === eventId ? { ...ev, status: 'approved' } : ev)),
    }));
  };

  const adminEditEvent = (eventId: string, updates: Partial<PlatformEvent>) => {
    setState((prev) => ({
      ...prev,
      events: prev.events.map((ev) => (ev.id === eventId ? { ...ev, ...updates } : ev)),
    }));
  };

  const adminDeleteEvent = (eventId: string) => {
    setState((prev) => ({
      ...prev,
      events: prev.events.filter((ev) => ev.id !== eventId),
    }));
  };

  const adminApproveCompletedErrand = (errandId: string) => {
    setState((prev) => {
      const target = prev.errands.find((e) => e.id === errandId);
      if (!target || target.rewardCredited) return prev;
      const notif: NotificationItem = {
        id: `notif-${Date.now()}`,
        userId: target.posterId,
        title: 'R1.00 MODISHA Wallet Reward Credited',
        body: `Your completed errand "${target.name}" was approved. R1.00 and 1 MODISHA Coin have been added to your wallet.`,
        read: false,
        createdAt: new Date().toISOString(),
      };
      return {
        ...prev,
        errands: prev.errands.map((e) =>
          e.id === errandId ? { ...e, status: 'admin_approved', rewardCredited: true } : e
        ),
        accounts: prev.accounts.map((acc) =>
          acc.id === target.posterId
            ? {
                ...acc,
                walletBalance: Number((acc.walletBalance + 1).toFixed(2)),
                modishaCoins: acc.modishaCoins + 1,
              }
            : acc
        ),
        notifications: [notif, ...prev.notifications],
      };
    });
  };

  const adminApproveAnnouncement = (announcementId: string) => {
    setState((prev) => ({
      ...prev,
      announcements: prev.announcements.map((a) =>
        a.id === announcementId ? { ...a, status: 'approved' } : a
      ),
    }));
  };

  const adminDeleteAnnouncement = (announcementId: string) => {
    setState((prev) => ({
      ...prev,
      announcements: prev.announcements.filter((a) => a.id !== announcementId),
    }));
  };

  const adminActivateAd = (adId: string) => {
    setState((prev) => ({
      ...prev,
      adRequests: prev.adRequests.map((ad) =>
        ad.id === adId ? { ...ad, status: 'active' } : ad
      ),
    }));
  };

  const adminConnectSupabase = async (url: string, anonKey: string) => {
    if (!isAdminLoggedIn) {
      return { ok: false, message: 'Admin authentication required.' };
    }
    const cleanUrl = url.trim();
    const cleanKey = anonKey.trim();
    if (!cleanUrl.startsWith('https://') || cleanKey.length < 20) {
      return { ok: false, message: 'Enter a valid Supabase Project URL (https://...) and Anon Key.' };
    }
    try {
      const { createClient } = await import('@supabase/supabase-js');
      const client = createClient(cleanUrl, cleanKey);
      const { error } = await client.auth.getSession();
      if (error) {
        return { ok: false, message: `Connection check failed: ${error.message}` };
      }
      setState((prev) => ({
        ...prev,
        supabaseConfig: {
          url: cleanUrl,
          anonKey: cleanKey,
          connected: true,
          lastChecked: new Date().toISOString(),
        },
      }));
      return { ok: true, message: 'Supabase configuration verified and connected.' };
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Unable to reach Supabase endpoint.';
      return { ok: false, message: msg };
    }
  };

  const value: PlatformContextValue = {
    state,
    currentUser,
    activeSection,
    setActiveSection,
    educationSubTab,
    setEducationSubTab,
    isAdminLoggedIn,
    isAdminModalOpen,
    setIsAdminModalOpen,
    loginAdmin,
    logoutAdmin,
    signIn,
    switchAccount,
    signOut,
    registerAccount,
    postErrand,
    acceptErrand,
    sendErrandUpdate,
    completeErrand,
    addProduct,
    placeOrder,
    createEvent,
    purchaseTicket,
    verifyTicketByCode,
    postJob,
    postAnnouncement,
    postLendRequest,
    addLendComment,
    submitAdRequest,
    addTaxiTrip,
    markAllNotificationsRead,
    adminUpdateAccountStatus,
    adminEditAccount,
    adminDeleteAccount,
    adminApproveEvent,
    adminEditEvent,
    adminDeleteEvent,
    adminApproveCompletedErrand,
    adminApproveAnnouncement,
    adminDeleteAnnouncement,
    adminActivateAd,
    adminConnectSupabase,
    totalTransactionsCount,
    totalAdminTransactionFees,
  };

  return <PlatformContext.Provider value={value}>{children}</PlatformContext.Provider>;
};

export function usePlatform() {
  const ctx = useContext(PlatformContext);
  if (!ctx) throw new Error('usePlatform must be used within PlatformProvider');
  return ctx;
}
