import React, { useState } from 'react';
import { HandCoins, MessageCircle, ShieldCheck } from 'lucide-react';
import { usePlatform } from '../context/PlatformContext';

export const LendView: React.FC = () => {
  const { state, postLendRequest, addLendComment } = usePlatform();

  const [amount, setAmount] = useState('1000');
  const [purpose, setPurpose] = useState('');
  const [repaymentTerms, setRepaymentTerms] = useState('');
  const [community, setCommunity] = useState('Soweto');
  const [postedNotice, setPostedNotice] = useState(false);

  const [commentForm, setCommentForm] = useState<
    Record<string, { lenderName: string; contactDetails: string; note: string }>
  >({});

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!purpose.trim() || !repaymentTerms.trim()) return;
    postLendRequest({
      amount: Math.max(50, Number(amount) || 0),
      purpose: purpose.trim(),
      repaymentTerms: repaymentTerms.trim(),
      community: community.trim() || 'South Africa',
    });
    setPurpose('');
    setRepaymentTerms('');
    setPostedNotice(true);
    setTimeout(() => setPostedNotice(false), 3000);
  };

  const handleAddComment = (e: React.FormEvent, requestId: string) => {
    e.preventDefault();
    const form = commentForm[requestId];
    if (!form?.contactDetails?.trim() || !form?.note?.trim()) return;
    addLendComment(requestId, form.lenderName || 'Community Lender', form.contactDetails, form.note);
    setCommentForm((prev) => ({
      ...prev,
      [requestId]: { lenderName: '', contactDetails: '', note: '' },
    }));
  };

  return (
    <div className="space-y-8 pb-8">
      <div className="border-b border-neutral-200 pb-5">
        <p className="text-xs font-semibold uppercase tracking-wider text-lime-700">
          Community Mutual Finance
        </p>
        <h1 className="mt-1 font-display text-3xl font-extrabold text-neutral-950">
          Lend — Anonymous Loan &amp; Fund Requests
        </h1>
        <p className="mt-1 text-sm text-neutral-600">
          Members can anonymously request loans or funds from the community. Willing lenders leave their contact details directly in the comments.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Anonymous Request Form */}
        <form
          onSubmit={handleSubmit}
          className="lg:col-span-5 rounded-2xl border border-neutral-800 bg-neutral-950 p-6 text-white space-y-4 h-fit"
        >
          <div className="flex items-center gap-2">
            <ShieldCheck className="h-5 w-5 text-lime-400" />
            <h2 className="font-display text-lg font-bold">Post Anonymous Request</h2>
          </div>
          <p className="text-xs text-neutral-400">
            Your identity and account name are never shown publicly on your request.
          </p>

          <div>
            <label className="block text-xs font-semibold text-neutral-300">
              Amount Needed (ZAR)
            </label>
            <input
              type="number"
              min="50"
              required
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="mt-1 w-full rounded-xl border border-neutral-700 bg-neutral-900 px-3.5 py-2.5 font-mono text-sm text-white"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-neutral-300">Community / Area</label>
            <input
              type="text"
              required
              value={community}
              onChange={(e) => setCommunity(e.target.value)}
              className="mt-1 w-full rounded-xl border border-neutral-700 bg-neutral-900 px-3.5 py-2.5 text-xs text-white"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-neutral-300">
              Purpose of Loan / Funds
            </label>
            <textarea
              required
              rows={3}
              value={purpose}
              onChange={(e) => setPurpose(e.target.value)}
              placeholder="Explain what the funds will be used for..."
              className="mt-1 w-full rounded-xl border border-neutral-700 bg-neutral-900 px-3.5 py-2.5 text-xs text-white"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-neutral-300">
              Proposed Repayment Plan
            </label>
            <input
              type="text"
              required
              value={repaymentTerms}
              onChange={(e) => setRepaymentTerms(e.target.value)}
              placeholder="e.g., Full repayment on 25th of the month"
              className="mt-1 w-full rounded-xl border border-neutral-700 bg-neutral-900 px-3.5 py-2.5 text-xs text-white"
            />
          </div>

          {postedNotice && (
            <p className="rounded-lg bg-lime-400/20 px-3 py-2 text-xs font-semibold text-lime-300">
              Anonymous request published to the community feed.
            </p>
          )}

          <button
            type="submit"
            className="w-full rounded-xl bg-lime-400 py-2.5 text-xs font-bold text-neutral-950 hover:bg-lime-300 cursor-pointer"
          >
            Submit Anonymous Request
          </button>
        </form>

        {/* Public Requests Feed */}
        <div className="lg:col-span-7 space-y-5">
          {state.lendRequests.map((req) => {
            const draft = commentForm[req.id] || {
              lenderName: '',
              contactDetails: '',
              note: '',
            };
            return (
              <div key={req.id} className="rounded-2xl border border-neutral-200 bg-white p-6">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-xs font-medium text-neutral-500">
                      Anonymous · {req.anonymousCode} · {req.community}
                    </p>
                    <h3 className="mt-1 font-display text-lg font-bold text-neutral-950">
                      {req.purpose}
                    </h3>
                  </div>
                  <span className="inline-flex shrink-0 items-center gap-1 rounded-xl bg-lime-400 px-3 py-1.5 font-mono text-sm font-bold text-neutral-950 tabular-nums">
                    <HandCoins className="h-4 w-4" />
                    R{req.amount.toFixed(2)}
                  </span>
                </div>

                <p className="mt-2 text-xs text-neutral-600">
                  <strong>Repayment Plan:</strong> {req.repaymentTerms}
                </p>

                {/* Lender Comments */}
                <div className="mt-5 border-t border-neutral-100 pt-4 space-y-3">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-neutral-900">
                    <MessageCircle className="h-4 w-4" />
                    <span>Lender Offers &amp; Contact Details ({req.comments.length})</span>
                  </div>

                  {req.comments.map((c) => (
                    <div key={c.id} className="rounded-xl bg-neutral-50 p-3 text-xs">
                      <p className="font-bold text-neutral-950">
                        {c.lenderName} · <span className="font-mono text-lime-700">{c.contactDetails}</span>
                      </p>
                      <p className="mt-1 text-neutral-700">{c.note}</p>
                    </div>
                  ))}

                  <form
                    onSubmit={(e) => handleAddComment(e, req.id)}
                    className="grid grid-cols-1 gap-2 sm:grid-cols-3 pt-2"
                  >
                    <input
                      type="text"
                      value={draft.lenderName}
                      onChange={(e) =>
                        setCommentForm((prev) => ({
                          ...prev,
                          [req.id]: { ...draft, lenderName: e.target.value },
                        }))
                      }
                      placeholder="Your name (optional)"
                      className="rounded-xl border border-neutral-300 px-3 py-2 text-xs"
                    />
                    <input
                      type="text"
                      required
                      value={draft.contactDetails}
                      onChange={(e) =>
                        setCommentForm((prev) => ({
                          ...prev,
                          [req.id]: { ...draft, contactDetails: e.target.value },
                        }))
                      }
                      placeholder="Your WhatsApp / Phone / Email *"
                      className="rounded-xl border border-neutral-300 px-3 py-2 text-xs"
                    />
                    <div className="flex gap-2">
                      <input
                        type="text"
                        required
                        value={draft.note}
                        onChange={(e) =>
                          setCommentForm((prev) => ({
                            ...prev,
                            [req.id]: { ...draft, note: e.target.value },
                          }))
                        }
                        placeholder="Offer message *"
                        className="flex-1 rounded-xl border border-neutral-300 px-3 py-2 text-xs"
                      />
                      <button
                        type="submit"
                        className="rounded-xl bg-neutral-950 px-3.5 py-2 text-xs font-semibold text-lime-400 hover:bg-neutral-800 cursor-pointer"
                      >
                        Offer
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
