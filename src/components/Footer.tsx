import React, { useState } from 'react';
import { usePlatform } from '../context/PlatformContext';
import { LegalModal, type LegalDocType } from './LegalModals';

export const Footer: React.FC = () => {
  const { setActiveSection } = usePlatform();
  const [legalDoc, setLegalDoc] = useState<LegalDocType | null>(null);

  return (
    <>
      <footer className="mt-12 border-t border-neutral-800 bg-neutral-950 text-white pb-24">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
            {/* Brand Lockup: Shop MODISHA directly under Arcknowledge */}
            <div>
              <div className="flex flex-col items-start">
                <span className="font-display text-xl font-extrabold tracking-tight text-white leading-none">
                  Arcknowledge
                </span>
                <span className="mt-1 text-xs font-bold tracking-wide text-lime-400 leading-none">
                  Shop MODISHA
                </span>
              </div>
              <p className="mt-3 text-xs leading-relaxed text-neutral-400">
                South African community commerce, errand running, verified events, education finder, automotive hub, and mobility tools.
              </p>
            </div>

            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-neutral-400">
                Platform
              </p>
              <ul className="mt-3 space-y-2 text-xs text-neutral-300">
                <li>
                  <button type="button" onClick={() => setActiveSection('errands')} className="hover:text-lime-400 cursor-pointer">
                    Errand Running
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => setActiveSection('businesses')} className="hover:text-lime-400 cursor-pointer">
                    Businesses &amp; Marketplace
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => setActiveSection('events')} className="hover:text-lime-400 cursor-pointer">
                    Event Hosting
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => setActiveSection('arcknowledge-store')} className="hover:text-lime-400 cursor-pointer">
                    Arcknowledge Store (Coming Soon)
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-neutral-400">
                Directories &amp; Utilities
              </p>
              <ul className="mt-3 space-y-2 text-xs text-neutral-300">
                <li>
                  <button type="button" onClick={() => setActiveSection('education')} className="hover:text-lime-400 cursor-pointer">
                    Higher Education Finder
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => setActiveSection('cars')} className="hover:text-lime-400 cursor-pointer">
                    Everything Cars
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => setActiveSection('taxi')} className="hover:text-lime-400 cursor-pointer">
                    Taxi Fare Calculator
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => setActiveSection('jobs')} className="hover:text-lime-400 cursor-pointer">
                    Jobs &amp; CV Builder
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-neutral-400">
                Legal &amp; Governance
              </p>
              <ul className="mt-3 space-y-2 text-xs text-neutral-300">
                <li>
                  <button
                    type="button"
                    onClick={() => setLegalDoc('privacy')}
                    className="hover:text-lime-400 cursor-pointer"
                  >
                    Privacy Policy
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setLegalDoc('terms_use')}
                    className="hover:text-lime-400 cursor-pointer"
                  >
                    Terms of Use
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setLegalDoc('terms_conditions')}
                    className="hover:text-lime-400 cursor-pointer"
                  >
                    Terms and Conditions
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setActiveSection('advertising')}
                    className="hover:text-lime-400 cursor-pointer"
                  >
                    Advertise (R50/week)
                  </button>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-8 flex flex-col items-start justify-between gap-2 border-t border-neutral-800 pt-6 text-xs text-neutral-500 sm:flex-row sm:items-center">
            <p>© {new Date().getFullYear()} Arcknowledge — Shop MODISHA. All rights reserved.</p>
            <p>South Africa · ZAR Currency</p>
          </div>
        </div>
      </footer>

      {legalDoc && <LegalModal docType={legalDoc} onClose={() => setLegalDoc(null)} />}
    </>
  );
};
