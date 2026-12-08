import React, { useState } from 'react';
import { ChevronDown, Coins, Wallet, X } from 'lucide-react';
import { usePlatform } from '../context/PlatformContext';
import type { AppSection } from '../types';
import { PWAInstallButton } from './PWAInstallButton';

const MORE_LINKS: { label: string; section: AppSection }[] = [
  { label: 'Higher Education Finder', section: 'education' },
  { label: 'AI Store', section: 'ai-store' },
  { label: 'Everything Cars', section: 'cars' },
  { label: 'Taxi Fare Calculator', section: 'taxi' },
  { label: 'Jobs & CV Builder', section: 'jobs' },
  { label: 'Community Centre', section: 'community' },
  { label: 'Lend (Anonymous)', section: 'lend' },
  { label: 'Arcknowledge Store', section: 'arcknowledge-store' },
  { label: 'Advertising (R50/wk)', section: 'advertising' },
];

export const Header: React.FC = () => {
  const { currentUser, activeSection, setActiveSection } = usePlatform();
  const [moreOpen, setMoreOpen] = useState(false);
  const [walletModalOpen, setWalletModalOpen] = useState(false);

  const navigate = (sec: AppSection) => {
    setActiveSection(sec);
    setMoreOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-neutral-800 bg-neutral-950/95 text-white backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:gap-8">
          {/* Zone 1: Brand Lockup (Shop MODISHA directly under Arcknowledge) */}
          <button
            type="button"
            onClick={() => navigate('home')}
            className="flex flex-col items-start text-left whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-lime-400 rounded-md"
          >
            <span className="font-display text-lg font-extrabold tracking-tight text-white leading-none">
              Arcknowledge
            </span>
            <span className="mt-0.5 text-[11px] font-bold tracking-wide text-lime-400 leading-none">
              Shop MODISHA
            </span>
          </button>

          {/* Zone 2: Primary Desktop Links (4-5 concise single-line links) */}
          <nav className="hidden lg:flex items-center gap-6 text-sm font-medium text-neutral-300">
            <button
              type="button"
              onClick={() => navigate('home')}
              className={`whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                activeSection === 'home' ? 'text-lime-400 font-semibold' : 'hover:text-white'
              }`}
            >
              Home
            </button>
            <button
              type="button"
              onClick={() => navigate('errands')}
              className={`whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                activeSection === 'errands' ? 'text-lime-400 font-semibold' : 'hover:text-white'
              }`}
            >
              Errands
            </button>
            <button
              type="button"
              onClick={() => navigate('businesses')}
              className={`whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                activeSection === 'businesses' ? 'text-lime-400 font-semibold' : 'hover:text-white'
              }`}
            >
              Businesses
            </button>
            <button
              type="button"
              onClick={() => navigate('events')}
              className={`whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                activeSection === 'events' ? 'text-lime-400 font-semibold' : 'hover:text-white'
              }`}
            >
              Events
            </button>

            <div className="relative">
              <button
                type="button"
                onClick={() => setMoreOpen((v) => !v)}
                className="inline-flex items-center gap-1 whitespace-nowrap shrink-0 text-neutral-300 hover:text-white transition-colors cursor-pointer"
              >
                <span>Explore All</span>
                <ChevronDown className={`h-4 w-4 transition-transform ${moreOpen ? 'rotate-180' : ''}`} />
              </button>

              {moreOpen && (
                <div
                  onMouseLeave={() => setMoreOpen(false)}
                  className="absolute left-0 top-10 w-60 rounded-2xl border border-neutral-800 bg-neutral-950 p-2 shadow-2xl"
                >
                  {MORE_LINKS.map((item) => (
                    <button
                      key={item.section}
                      type="button"
                      onClick={() => navigate(item.section)}
                      className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-xs font-medium transition-colors cursor-pointer ${
                        activeSection === item.section
                          ? 'bg-lime-400 text-neutral-950 font-semibold'
                          : 'text-neutral-200 hover:bg-neutral-900 hover:text-white'
                      }`}
                    >
                      <span>{item.label}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </nav>

          {/* Zone 3: Wallet + PWA Install (No Admin link anywhere in nav) */}
          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => setWalletModalOpen(true)}
              className="inline-flex min-h-[40px] items-center gap-2 rounded-xl border border-neutral-700 bg-neutral-900 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:border-lime-400 whitespace-nowrap shrink-0 cursor-pointer"
              title="View Wallet & MODISHA Coin"
            >
              <Wallet className="h-4 w-4 text-lime-400" />
              <span className="font-mono tabular-nums">
                R{(currentUser?.walletBalance ?? 0).toFixed(2)}
              </span>
              <span className="hidden sm:inline text-neutral-500">·</span>
              <span className="hidden sm:inline-flex items-center gap-1 text-lime-400 font-mono tabular-nums">
                <Coins className="h-3.5 w-3.5" />
                {currentUser?.modishaCoins ?? 0} MC
              </span>
            </button>

            <PWAInstallButton />
          </div>
        </div>
      </header>

      {/* Wallet & MODISHA Coin Modal */}
      {walletModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-2xl border border-neutral-800 bg-neutral-950 p-6 text-white shadow-2xl">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-display text-xl font-bold">Wallet & MODISHA Coin</h3>
                <p className="text-xs text-neutral-400 mt-0.5">
                  {currentUser ? currentUser.fullName : 'Guest session — sign in to accumulate rewards'}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setWalletModalOpen(false)}
                className="flex h-9 w-9 items-center justify-center rounded-lg text-neutral-400 hover:bg-neutral-800 hover:text-white cursor-pointer"
                aria-label="Close wallet dialog"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-5 grid grid-cols-2 gap-3">
              <div className="rounded-xl border border-neutral-800 bg-neutral-900 p-4">
                <p className="text-xs text-neutral-400">Wallet Balance</p>
                <p className="mt-1 font-display text-2xl font-extrabold text-lime-400 tabular-nums">
                  R{(currentUser?.walletBalance ?? 0).toFixed(2)}
                </p>
              </div>
              <div className="rounded-xl border border-neutral-800 bg-neutral-900 p-4">
                <p className="text-xs text-neutral-400">MODISHA Coin</p>
                <p className="mt-1 font-display text-2xl font-extrabold text-white tabular-nums">
                  {currentUser?.modishaCoins ?? 0} MC
                </p>
              </div>
            </div>

            <div className="mt-4 rounded-xl border border-neutral-800 bg-neutral-900/60 p-4 text-xs leading-relaxed text-neutral-300">
              <p className="font-semibold text-white">How Customer Rewards Work</p>
              <p className="mt-1">
                Every time you post an errand task, an errand runner completes it, and the platform administrator approves the completion, <strong className="text-lime-400">R1.00</strong> (plus 1 MODISHA Coin) is credited directly to your wallet.
              </p>
            </div>

            <div className="mt-5 flex gap-3">
              <button
                type="button"
                onClick={() => {
                  setWalletModalOpen(false);
                  navigate('errands');
                }}
                className="flex-1 rounded-xl bg-lime-400 py-2.5 text-xs font-bold text-neutral-950 hover:bg-lime-300 cursor-pointer"
              >
                Post an Errand
              </button>
              <button
                type="button"
                onClick={() => setWalletModalOpen(false)}
                className="rounded-xl border border-neutral-700 px-4 py-2.5 text-xs font-semibold text-neutral-200 hover:bg-neutral-900 cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
