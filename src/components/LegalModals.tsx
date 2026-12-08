import React from 'react';
import { Lock, X } from 'lucide-react';
import { usePlatform } from '../context/PlatformContext';

export type LegalDocType = 'privacy' | 'terms_use' | 'terms_conditions';

export const LegalModal: React.FC<{ docType: LegalDocType; onClose: () => void }> = ({
  docType,
  onClose,
}) => {
  const { setIsAdminModalOpen } = usePlatform();

  const title =
    docType === 'privacy'
      ? 'Privacy Policy'
      : docType === 'terms_use'
      ? 'Terms of Use'
      : 'Terms and Conditions';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm">
      <div className="max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-neutral-800 bg-neutral-950 p-6 sm:p-8 text-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-neutral-800 pb-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-lime-400">
              Arcknowledge · Shop MODISHA
            </p>
            <h2 className="mt-1 font-display text-2xl font-bold">{title}</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="flex h-9 w-9 items-center justify-center rounded-lg text-neutral-400 hover:bg-neutral-800 hover:text-white cursor-pointer"
            aria-label="Close legal modal"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-5 space-y-4 text-xs sm:text-sm leading-relaxed text-neutral-300">
          {docType === 'privacy' && (
            <>
              <p>
                <strong>1. Information We Collect:</strong> Arcknowledge - Shop MODISHA collects only the information voluntarily submitted during User, Errand Runner, and Business registration (including full name, title, address or location link, email address, WhatsApp/cell number, community residence, and business registration details) strictly to operate local errands, marketplaces, event ticketing, and community directories in accordance with South Africa&apos;s Protection of Personal Information Act (POPIA).
              </p>
              <p>
                <strong>2. Anonymity in Lend Requests:</strong> Community loan or funding requests submitted in the Lend section conceal the requester&apos;s identity behind an anonymous member identifier. Willing lenders voluntarily disclose contact details in comments.
              </p>
              <p>
                <strong>3. Proof of Payment &amp; Event Ticketing:</strong> Proof of payment documents uploaded for event tickets are shared solely with the relevant event host and platform administrator for verification against your unique 5-digit ticket code.
              </p>
              <p>
                <strong>4. Platform Fees &amp; Customer Rewards:</strong> Every job, task, or order processed through the platform is subject to a R2.00 per-transaction admin fee for infrastructure and moderation. After an errand runner completes a task and the administrator approves completion, the posting customer receives a R1.00 reward (and 1 MODISHA Coin) in their platform wallet.
              </p>
              <p>
                <strong>5. Data Security &amp; Retention:</strong> Account data is stored locally in your browser session and may be synchronised with an administrator-configured database. You may request account modification or deletion at any time.
              </p>

              {/* Discreet Admin Access inside Privacy Policy Modal */}
              <div className="mt-6 border-t border-neutral-800 pt-4 flex items-center justify-between text-[11px] text-neutral-500">
                <span>Governance &amp; Platform Compliance · POPIA Desk</span>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    setIsAdminModalOpen(true);
                  }}
                  className="inline-flex items-center gap-1 text-neutral-400 hover:text-lime-400 transition-colors cursor-pointer"
                >
                  <Lock className="h-3 w-3" />
                  <span>Admin Console</span>
                </button>
              </div>
            </>
          )}

          {docType === 'terms_use' && (
            <>
              <p>
                <strong>1. Acceptable Platform Use:</strong> By accessing Arcknowledge - Shop MODISHA, Users, Errand Runners, and Businesses agree to provide accurate contact, address, and business registration information. Fraudulent listings, counterfeit goods, or harassment result in immediate account suspension or deletion.
              </p>
              <p>
                <strong>2. Errand Running &amp; Moderation:</strong> Errand runners operate independently and must communicate truthful progress updates through the platform. Customer wallet rewards of R1.00 per completed errand are subject to administrator verification and approval.
              </p>
              <p>
                <strong>3. Platform Transaction Fee:</strong> A standard R2.00 per-transaction admin fee applies to every job, task, and marketplace order recorded on the platform to support hosting, safety verification, and dispute administration.
              </p>
              <p>
                <strong>4. Community Announcements &amp; Advertising:</strong> Community Centre announcements are moderated by the platform administrator before public release. Featured 1500 × 500 banner advertising placements are billed at R50.00 per week.
              </p>
            </>
          )}

          {docType === 'terms_conditions' && (
            <>
              <p>
                <strong>1. Marketplace &amp; Business Listings:</strong> Registered businesses, organisations, and side hustles may list up to 30 products. Each product listing must accurately display an image, name, price in South African Rand (ZAR), and delivery availability/fee.
              </p>
              <p>
                <strong>2. Event Ticketing &amp; Banking Details:</strong> Event hosts are solely responsible for providing accurate EFT banking details. Buyers must upload valid proof of payment prior to ticket issuance in their Inbox and retain their 5-digit custom verification code for entry.
              </p>
              <p>
                <strong>3. Wallet &amp; MODISHA Coin Policy:</strong> Customer wallet balances increment by R1.00 (subject to admin approval) upon verified errand task completion. A R2.00 per-transaction admin fee applies across platform jobs, tasks, and orders.
              </p>
              <p>
                <strong>4. External Directories &amp; Calculators:</strong> Links to the 26 public universities, 50 TVET colleges, 63 private colleges, BizPortal/CIPC, AI assistants, automotive providers, job portals, and taxi fare estimates are provided for convenience. Users should verify official fees and deadlines directly with third-party providers.
              </p>
            </>
          )}
        </div>

        <div className="mt-6 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl bg-lime-400 px-5 py-2.5 text-xs font-bold text-neutral-950 hover:bg-lime-300 cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
