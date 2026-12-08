import React from 'react';
import {
  ArrowRight,
  Bot,
  Briefcase,
  Building2,
  Calendar,
  Car,
  GraduationCap,
  HandCoins,
  Megaphone,
  Package,
  ShoppingBag,
  Sparkles,
  Users,
  Calculator,
} from 'lucide-react';
import { usePlatform } from '../context/PlatformContext';
import type { AppSection } from '../types';
import { MainSearchBar } from './MainSearchBar';
import heroMarketplaceImg from '../assets/images/hero_modisha_marketplace_1796691523890.jpg';

const DIRECTORY_TILES: {
  section: AppSection;
  title: string;
  description: string;
  icon: React.ReactNode;
}[] = [
  {
    section: 'errands',
    title: 'Errand Running',
    description: 'Post tasks, track runner updates, and earn R1.00 on admin-approved completion.',
    icon: <Package className="h-5 w-5 text-lime-400" />,
  },
  {
    section: 'businesses',
    title: 'Businesses & Marketplace',
    description: 'Register your business, list up to 30 products, and link BizPortal / CIPC.',
    icon: <Building2 className="h-5 w-5 text-lime-400" />,
  },
  {
    section: 'events',
    title: 'Event Hosting',
    description: 'Create paid or free events, verify 5-digit ticket codes, and issue inbox passes.',
    icon: <Calendar className="h-5 w-5 text-lime-400" />,
  },
  {
    section: 'education',
    title: 'Higher Education Finder',
    description: 'All 26 public universities, 50 TVETs, 63 private colleges, bursaries, and gear.',
    icon: <GraduationCap className="h-5 w-5 text-lime-400" />,
  },
  {
    section: 'ai-store',
    title: 'AI Store',
    description: 'Curated directory of AI assistants with direct launch access.',
    icon: <Bot className="h-5 w-5 text-lime-400" />,
  },
  {
    section: 'cars',
    title: 'Everything Cars',
    description: '9 departments: dealerships, auctions, insurance, trackers, Uber & Bolt.',
    icon: <Car className="h-5 w-5 text-lime-400" />,
  },
  {
    section: 'taxi',
    title: 'Taxi Fare Calculator',
    description: 'Latest taxi fares, trip calculator, daily earnings & downloadable CSV reports.',
    icon: <Calculator className="h-5 w-5 text-lime-400" />,
  },
  {
    section: 'jobs',
    title: 'Jobs & Online CV Builder',
    description: 'Post local vacancies, browse SA job portals, and build a downloadable CV.',
    icon: <Briefcase className="h-5 w-5 text-lime-400" />,
  },
  {
    section: 'community',
    title: 'Community Centre',
    description: 'Community leaders directory and admin-verified ward announcements.',
    icon: <Users className="h-5 w-5 text-lime-400" />,
  },
  {
    section: 'lend',
    title: 'Lend',
    description: 'Anonymous community loan & fund requests with direct lender contact replies.',
    icon: <HandCoins className="h-5 w-5 text-lime-400" />,
  },
  {
    section: 'advertising',
    title: 'Advertising (R50/wk)',
    description: 'Reserve the 1500 x 500 featured banner or request an admin-designed ad.',
    icon: <Megaphone className="h-5 w-5 text-lime-400" />,
  },
  {
    section: 'arcknowledge-store',
    title: 'Arcknowledge Store',
    description: 'Official flagship collection launching soon.',
    icon: <ShoppingBag className="h-5 w-5 text-lime-400" />,
  },
];

export const HomeView: React.FC = () => {
  const { state, setActiveSection } = usePlatform();

  const activeAd =
    state.adRequests.find((a) => a.status === 'active' && a.bannerImage) ||
    state.adRequests.find((a) => a.status === 'active');

  const navigate = (sec: AppSection) => {
    setActiveSection(sec);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="space-y-10 pb-8">
      {/* 1. HERO SECTION */}
      <section className="overflow-hidden rounded-3xl border border-neutral-800 bg-neutral-950 text-white">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="flex flex-col justify-between p-6 sm:p-10 lg:col-span-7">
            <div>
              <p className="text-sm font-semibold text-lime-400">
                Built for MODISHA Community (Shakung, Moiletswane, Shakunyaneng and Dipompong)
              </p>
              <h1 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-white sm:text-5xl text-balance">
                Local Commerce, Errands, Mobility &amp; Opportunity in One PWA
              </h1>
              <p className="mt-4 max-w-2xl text-sm leading-relaxed text-neutral-300 sm:text-base">
                Serving the MODISHA Community across Shakung, Moiletswane, Shakunyaneng and Dipompong — connect with trusted errand runners, shop local businesses, host verified events, explore higher education, and manage daily taxi earnings.
              </p>
            </div>

            <div className="mt-6">
              <MainSearchBar />
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => navigate('errands')}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-lime-400 px-5 py-2.5 text-sm font-bold text-neutral-950 transition-colors hover:bg-lime-300 whitespace-nowrap cursor-pointer"
              >
                <span>Post an Errand</span>
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => navigate('businesses')}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-neutral-700 bg-neutral-900 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:border-lime-400 whitespace-nowrap cursor-pointer"
              >
                <span>Browse Shop MODISHA</span>
              </button>
            </div>
          </div>

          <div className="relative min-h-[260px] lg:col-span-5 bg-neutral-900">
            <img
              src={heroMarketplaceImg}
              alt="Arcknowledge Shop MODISHA modern urban marketplace"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-neutral-950/75 via-transparent to-transparent lg:bg-gradient-to-r lg:from-neutral-950/60 lg:via-transparent lg:to-transparent" />
          </div>
        </div>
      </section>

      {/* 2. 1500 x 500 ADVERTISING BANNER SECTION (Directly after Hero) */}
      <section aria-label="Featured Advertising Banner">
        <div className="mb-2 flex items-center justify-between text-xs text-neutral-600">
          <span className="font-semibold text-neutral-900">
            Featured Partner Banner · 1500 × 500 Advertising Slot
          </span>
          <button
            type="button"
            onClick={() => navigate('advertising')}
            className="font-semibold text-neutral-900 underline decoration-lime-500 decoration-2 underline-offset-4 hover:text-lime-700 cursor-pointer"
          >
            Advertise here for R50/week
          </button>
        </div>

        <div className="relative w-full aspect-[3/1] min-h-[150px] overflow-hidden rounded-2xl border border-neutral-200 bg-neutral-950">
          {activeAd?.bannerImage ? (
            <img
              src={activeAd.bannerImage}
              alt={`${activeAd.businessName} featured 1500x500 banner`}
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center bg-neutral-950 p-6 text-center text-white">
              <Sparkles className="h-6 w-6 text-lime-400" />
              <p className="mt-2 font-display text-lg font-bold">1500 × 500 Advertising Space</p>
              <p className="text-xs text-neutral-400">Book this spot for R50/week</p>
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/30 to-transparent flex items-end sm:items-center justify-between p-4 sm:p-8">
            <div className="max-w-md text-white">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-lime-400">
                Sponsored Business · R50 / Week
              </p>
              <h2 className="mt-1 font-display text-lg font-bold sm:text-2xl">
                {activeAd?.businessName || 'Your Business Here'}
              </h2>
              <p className="mt-1 hidden sm:block text-xs text-neutral-200">
                Upload your 1500 × 500 banner or request our admin design team to craft one for your brand.
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigate('advertising')}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-lime-400 px-4 py-2 text-xs font-bold text-neutral-950 hover:bg-lime-300 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Book Banner</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </section>

      {/* 3. ALL PLATFORM DEPARTMENTS GRID */}
      <section>
        <div className="flex items-end justify-between gap-4 border-b border-neutral-200 pb-3">
          <div>
            <h2 className="font-display text-2xl font-bold tracking-tight text-neutral-950">
              Platform Departments
            </h2>
            <p className="mt-1 text-sm text-neutral-600">
              Every service, directory, and community utility across Arcknowledge - Shop MODISHA.
            </p>
          </div>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {DIRECTORY_TILES.map((tile) => (
            <button
              key={tile.section}
              type="button"
              onClick={() => navigate(tile.section)}
              className="group flex flex-col justify-between rounded-2xl border border-neutral-200 bg-white p-5 text-left transition-all hover:border-neutral-950 hover:shadow-sm cursor-pointer"
            >
              <div>
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-neutral-950">
                  {tile.icon}
                </div>
                <h3 className="mt-4 font-display text-base font-bold text-neutral-950 group-hover:underline decoration-lime-500 decoration-2 underline-offset-4">
                  {tile.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-neutral-600">
                  {tile.description}
                </p>
              </div>
              <div className="mt-4 flex items-center gap-1 text-xs font-semibold text-neutral-950">
                <span>Open</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* 4. LIVE SNAPSHOT: FEATURED SHOP MODISHA PRODUCTS & RECENT ERRANDS */}
      <section className="grid grid-cols-1 gap-8 lg:grid-cols-2">
        <div className="rounded-2xl border border-neutral-200 bg-neutral-50 p-6">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-xl font-bold text-neutral-950">Featured Local Products</h2>
            <button
              type="button"
              onClick={() => navigate('businesses')}
              className="text-xs font-semibold text-neutral-950 underline decoration-lime-500 decoration-2 underline-offset-4 cursor-pointer"
            >
              View Storefront
            </button>
          </div>
          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {state.products.slice(0, 2).map((prod) => (
              <div
                key={prod.id}
                onClick={() => navigate('businesses')}
                className="overflow-hidden rounded-xl border border-neutral-200 bg-white cursor-pointer hover:border-neutral-950 transition-colors"
              >
                <div className="aspect-[4/3] bg-neutral-100">
                  <img
                    src={prod.image}
                    alt={prod.name}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="p-3.5">
                  <p className="text-[11px] font-medium text-neutral-500">{prod.businessName}</p>
                  <p className="mt-0.5 truncate text-sm font-bold text-neutral-950">{prod.name}</p>
                  <p className="mt-1 font-mono text-sm font-bold text-neutral-950 tabular-nums">
                    R{prod.price.toFixed(2)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-neutral-200 bg-neutral-50 p-6">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-xl font-bold text-neutral-950">Latest Errand Tasks</h2>
            <button
              type="button"
              onClick={() => navigate('errands')}
              className="text-xs font-semibold text-neutral-950 underline decoration-lime-500 decoration-2 underline-offset-4 cursor-pointer"
            >
              All Errands
            </button>
          </div>
          <div className="mt-4 space-y-3">
            {state.errands.slice(0, 3).map((err) => (
              <div
                key={err.id}
                onClick={() => navigate('errands')}
                className="flex items-center justify-between gap-4 rounded-xl border border-neutral-200 bg-white p-4 cursor-pointer hover:border-neutral-950 transition-colors"
              >
                <div className="min-w-0">
                  <p className="truncate text-sm font-bold text-neutral-950">{err.name}</p>
                  <p className="mt-0.5 text-xs text-neutral-500">
                    {err.posterName} · Due {err.dueDate} · {err.status.replace('_', ' ')}
                  </p>
                </div>
                <span className="shrink-0 rounded-lg bg-lime-400 px-2.5 py-1 font-mono text-xs font-bold text-neutral-950 tabular-nums">
                  R{err.fee.toFixed(2)}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
