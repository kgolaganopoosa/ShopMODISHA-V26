import React, { useState } from 'react';
import {
  CheckCircle2,
  Database,
  Edit3,
  Lock,
  LogOut,
  Search,
  ShieldAlert,
  Trash2,
  X,
} from 'lucide-react';
import { usePlatform } from '../context/PlatformContext';
import type { PlatformEvent, UserAccount } from '../types';

export const AdminDashboardModal: React.FC = () => {
  const {
    state,
    isAdminLoggedIn,
    isAdminModalOpen,
    setIsAdminModalOpen,
    loginAdmin,
    logoutAdmin,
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
  } = usePlatform();

  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState(false);
  const [activeTab, setActiveTab] = useState<
    'accounts' | 'events' | 'transactions' | 'community' | 'supabase'
  >('accounts');

  // Separate search bars as required
  const [accountSearch, setAccountSearch] = useState('');
  const [eventSearch, setEventSearch] = useState('');

  // Editing states
  const [editingAccount, setEditingAccount] = useState<UserAccount | null>(null);
  const [editingEvent, setEditingEvent] = useState<PlatformEvent | null>(null);

  // Supabase connection form (admin only after login)
  const [sbUrl, setSbUrl] = useState(state.supabaseConfig.url);
  const [sbKey, setSbKey] = useState(state.supabaseConfig.anonKey);
  const [sbStatus, setSbStatus] = useState<string | null>(null);
  const [sbBusy, setSbBusy] = useState(false);

  if (!isAdminModalOpen) return null;

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const ok = loginAdmin(password);
    if (!ok) {
      setLoginError(true);
    } else {
      setLoginError(false);
      setPassword('');
    }
  };

  const filteredAccounts = state.accounts.filter((acc) => {
    const q = accountSearch.trim().toLowerCase();
    if (!q) return true;
    return (
      acc.fullName.toLowerCase().includes(q) ||
      (acc.businessName || '').toLowerCase().includes(q) ||
      acc.email.toLowerCase().includes(q) ||
      acc.phone.toLowerCase().includes(q) ||
      acc.status.toLowerCase().includes(q) ||
      acc.role.toLowerCase().includes(q)
    );
  });

  const filteredEvents = state.events.filter((ev) => {
    const q = eventSearch.trim().toLowerCase();
    if (!q) return true;
    return (
      ev.name.toLowerCase().includes(q) ||
      ev.hostName.toLowerCase().includes(q) ||
      ev.status.toLowerCase().includes(q) ||
      ev.venue.toLowerCase().includes(q)
    );
  });

  const handleSupabaseConnect = async (e: React.FormEvent) => {
    e.preventDefault();
    setSbBusy(true);
    setSbStatus(null);
    const res = await adminConnectSupabase(sbUrl, sbKey);
    setSbStatus(res.message);
    setSbBusy(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-3 sm:p-6 backdrop-blur-sm">
      <div className="flex max-h-[92vh] w-full max-w-6xl flex-col overflow-hidden rounded-3xl border border-neutral-800 bg-neutral-950 text-white shadow-2xl">
        {/* Top Bar */}
        <div className="flex items-center justify-between border-b border-neutral-800 px-6 py-4">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-wider text-lime-400">
              Arcknowledge · Shop MODISHA
            </p>
            <h2 className="font-display text-xl font-bold">Administrator Control Dashboard</h2>
          </div>
          <div className="flex items-center gap-2">
            {isAdminLoggedIn && (
              <button
                type="button"
                onClick={logoutAdmin}
                className="inline-flex items-center gap-1.5 rounded-xl border border-neutral-700 px-3 py-1.5 text-xs font-semibold text-neutral-300 hover:text-white cursor-pointer"
              >
                <LogOut className="h-3.5 w-3.5" />
                <span>Lock Admin</span>
              </button>
            )}
            <button
              type="button"
              onClick={() => setIsAdminModalOpen(false)}
              className="flex h-9 w-9 items-center justify-center rounded-lg text-neutral-400 hover:bg-neutral-800 hover:text-white cursor-pointer"
              aria-label="Close Admin Dashboard"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Body */}
        {!isAdminLoggedIn ? (
          <div className="flex flex-1 items-center justify-center p-8">
            <form
              onSubmit={handleLogin}
              className="w-full max-w-sm rounded-2xl border border-neutral-800 bg-neutral-900 p-6 space-y-4"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-lime-400 text-neutral-950">
                <Lock className="h-5 w-5" />
              </div>
              <h3 className="font-display text-lg font-bold">Administrator Authentication</h3>
              <p className="text-xs text-neutral-400">
                Enter the administrator access password to manage accounts, events, transaction fees, and database configuration.
              </p>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter admin password"
                className="w-full rounded-xl border border-neutral-700 bg-neutral-950 px-4 py-2.5 font-mono text-sm text-white focus:border-lime-400 focus:outline-none"
              />
              {loginError && (
                <p className="text-xs font-semibold text-amber-400">
                  Incorrect administrator password.
                </p>
              )}
              <button
                type="submit"
                className="w-full rounded-xl bg-lime-400 py-2.5 text-xs font-bold text-neutral-950 hover:bg-lime-300 cursor-pointer"
              >
                Unlock Dashboard
              </button>
            </form>
          </div>
        ) : (
          <div className="flex flex-1 flex-col overflow-hidden">
            {/* KPI Strip + Tabs */}
            <div className="border-b border-neutral-800 bg-neutral-900/50 px-6 py-4 space-y-4">
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                <div className="rounded-xl border border-neutral-800 bg-neutral-950 p-3">
                  <p className="text-[11px] text-neutral-400">Registered Accounts</p>
                  <p className="mt-0.5 font-mono text-xl font-extrabold text-white tabular-nums">
                    {state.accounts.length}
                  </p>
                </div>
                <div className="rounded-xl border border-neutral-800 bg-neutral-950 p-3">
                  <p className="text-[11px] text-neutral-400">Platform Transactions</p>
                  <p className="mt-0.5 font-mono text-xl font-extrabold text-white tabular-nums">
                    {totalTransactionsCount}
                  </p>
                </div>
                <div className="rounded-xl border border-lime-400/40 bg-neutral-950 p-3">
                  <p className="text-[11px] text-lime-400">Transaction Fees (R2.00 / tx)</p>
                  <p className="mt-0.5 font-mono text-xl font-extrabold text-lime-400 tabular-nums">
                    R{totalAdminTransactionFees.toFixed(2)}
                  </p>
                </div>
                <div className="rounded-xl border border-neutral-800 bg-neutral-950 p-3">
                  <p className="text-[11px] text-neutral-400">Hosted Events</p>
                  <p className="mt-0.5 font-mono text-xl font-extrabold text-white tabular-nums">
                    {state.events.length}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                {(
                  [
                    { id: 'accounts', label: 'Accounts (Users, Runners, Businesses)' },
                    { id: 'events', label: 'Events' },
                    { id: 'transactions', label: 'Jobs, Tasks, Orders & Fees' },
                    { id: 'community', label: 'Community Posts & Ads' },
                    { id: 'supabase', label: 'Supabase Config' },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`rounded-xl px-3.5 py-2 text-xs font-semibold cursor-pointer ${
                      activeTab === tab.id
                        ? 'bg-lime-400 text-neutral-950 font-bold'
                        : 'border border-neutral-800 bg-neutral-950 text-neutral-300 hover:text-white'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Scrollable Panel Content */}
            <div className="flex-1 overflow-y-auto p-6 space-y-5">
              {/* TAB 1: ACCOUNTS */}
              {activeTab === 'accounts' && (
                <>
                  <div className="relative">
                    <Search className="absolute left-3.5 top-3 h-4 w-4 text-neutral-400" />
                    <input
                      type="text"
                      value={accountSearch}
                      onChange={(e) => setAccountSearch(e.target.value)}
                      placeholder="Search users, errand runners & businesses by name, email, number, or status..."
                      className="w-full rounded-xl border border-neutral-700 bg-neutral-900 py-2.5 pl-10 pr-4 text-xs text-white focus:border-lime-400 focus:outline-none"
                    />
                  </div>

                  {editingAccount && (
                    <div className="rounded-2xl border border-lime-400/50 bg-neutral-900 p-4 space-y-3">
                      <p className="text-xs font-bold text-lime-400">
                        Edit Account: {editingAccount.fullName}
                      </p>
                      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                        <input
                          type="text"
                          value={editingAccount.fullName}
                          onChange={(e) =>
                            setEditingAccount({ ...editingAccount, fullName: e.target.value })
                          }
                          placeholder="Full Name"
                          className="rounded-lg border border-neutral-700 bg-neutral-950 px-3 py-2 text-xs text-white"
                        />
                        <input
                          type="email"
                          value={editingAccount.email}
                          onChange={(e) =>
                            setEditingAccount({ ...editingAccount, email: e.target.value })
                          }
                          placeholder="Email"
                          className="rounded-lg border border-neutral-700 bg-neutral-950 px-3 py-2 text-xs text-white"
                        />
                        <input
                          type="text"
                          value={editingAccount.phone}
                          onChange={(e) =>
                            setEditingAccount({ ...editingAccount, phone: e.target.value })
                          }
                          placeholder="Phone"
                          className="rounded-lg border border-neutral-700 bg-neutral-950 px-3 py-2 text-xs text-white"
                        />
                      </div>
                      <div className="flex gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            adminEditAccount(editingAccount.id, editingAccount);
                            setEditingAccount(null);
                          }}
                          className="rounded-lg bg-lime-400 px-4 py-1.5 text-xs font-bold text-neutral-950 cursor-pointer"
                        >
                          Save Changes
                        </button>
                        <button
                          type="button"
                          onClick={() => setEditingAccount(null)}
                          className="rounded-lg border border-neutral-700 px-4 py-1.5 text-xs text-neutral-300 cursor-pointer"
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  )}

                  <div className="space-y-3">
                    {filteredAccounts.map((acc) => (
                      <div
                        key={acc.id}
                        className="flex flex-col justify-between gap-4 rounded-xl border border-neutral-800 bg-neutral-900 p-4 sm:flex-row sm:items-center"
                      >
                        <div className="text-xs space-y-1">
                          <p className="font-bold text-white">
                            {acc.role === 'business' ? `${acc.businessName} (${acc.fullName})` : acc.fullName}{' '}
                            · <span className="uppercase text-lime-400">{acc.role}</span> ·{' '}
                            <span className="capitalize text-neutral-300">{acc.status}</span>
                          </p>
                          <p className="text-neutral-400">
                            {acc.email} · {acc.phone} · {acc.community}
                          </p>
                        </div>

                        <div className="flex flex-wrap gap-2 shrink-0">
                          {acc.status !== 'approved' && (
                            <button
                              type="button"
                              onClick={() => adminUpdateAccountStatus(acc.id, 'approved')}
                              className="inline-flex items-center gap-1 rounded-lg bg-lime-400 px-2.5 py-1.5 text-[11px] font-bold text-neutral-950 cursor-pointer"
                            >
                              <CheckCircle2 className="h-3.5 w-3.5" />
                              <span>Approve</span>
                            </button>
                          )}
                          <button
                            type="button"
                            onClick={() =>
                              adminUpdateAccountStatus(
                                acc.id,
                                acc.status === 'suspended' ? 'approved' : 'suspended'
                              )
                            }
                            className="inline-flex items-center gap-1 rounded-lg border border-neutral-700 px-2.5 py-1.5 text-[11px] font-semibold text-amber-300 hover:bg-neutral-800 cursor-pointer"
                          >
                            <ShieldAlert className="h-3.5 w-3.5" />
                            <span>{acc.status === 'suspended' ? 'Unsuspend' : 'Suspend'}</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => setEditingAccount(acc)}
                            className="inline-flex items-center gap-1 rounded-lg border border-neutral-700 px-2.5 py-1.5 text-[11px] font-semibold text-neutral-200 hover:bg-neutral-800 cursor-pointer"
                          >
                            <Edit3 className="h-3.5 w-3.5" />
                            <span>Edit</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => adminDeleteAccount(acc.id)}
                            className="inline-flex items-center gap-1 rounded-lg border border-red-900/60 px-2.5 py-1.5 text-[11px] font-semibold text-red-400 hover:bg-red-950/50 cursor-pointer"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                            <span>Delete</span>
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </>
              )}

              {/* TAB 2: EVENTS */}
              {activeTab === 'events' && (
                <>
                  <div className="relative">
                    <Search className="absolute left-3.5 top-3 h-4 w-4 text-neutral-400" />
                    <input
                      type="text"
                      value={eventSearch}
                      onChange={(e) => setEventSearch(e.target.value)}
                      placeholder="Search events by event name, host, venue, or status..."
                      className="w-full rounded-xl border border-neutral-700 bg-neutral-900 py-2.5 pl-10 pr-4 text-xs text-white focus:border-lime-400 focus:outline-none"
                    />
                  </div>

                  {editingEvent && (
                    <div className="rounded-2xl border border-lime-400/50 bg-neutral-900 p-4 space-y-3">
                      <p className="text-xs font-bold text-lime-400">Edit Event: {editingEvent.name}</p>
                      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                        <input
                          type="text"
                          value={editingEvent.name}
                          onChange={(e) =>
                            setEditingEvent({ ...editingEvent, name: e.target.value })
                          }
                          className="rounded-lg border border-neutral-700 bg-neutral-950 px-3 py-2 text-xs text-white"
                        />
                        <input
                          type="text"
                          value={editingEvent.venue}
                          onChange={(e) =>
                            setEditingEvent({ ...editingEvent, venue: e.target.value })
                          }
                          className="rounded-lg border border-neutral-700 bg-neutral-950 px-3 py-2 text-xs text-white"
                        />
                        <input
                          type="date"
                          value={editingEvent.date}
                          onChange={(e) =>
                            setEditingEvent({ ...editingEvent, date: e.target.value })
                          }
                          className="rounded-lg border border-neutral-700 bg-neutral-950 px-3 py-2 text-xs text-white"
                        />
                      </div>
                      <div className="flex gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            adminEditEvent(editingEvent.id, editingEvent);
                            setEditingEvent(null);
                          }}
                          className="rounded-lg bg-lime-400 px-4 py-1.5 text-xs font-bold text-neutral-950 cursor-pointer"
                        >
                          Save Event
                        </button>
                        <button
                          type="button"
                          onClick={() => setEditingEvent(null)}
                          className="rounded-lg border border-neutral-700 px-4 py-1.5 text-xs text-neutral-300 cursor-pointer"
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  )}

                  <div className="space-y-3">
                    {filteredEvents.map((ev) => (
                      <div
                        key={ev.id}
                        className="flex flex-col justify-between gap-4 rounded-xl border border-neutral-800 bg-neutral-900 p-4 sm:flex-row sm:items-center"
                      >
                        <div className="text-xs space-y-1">
                          <p className="font-bold text-white">
                            {ev.name} · <span className="capitalize text-lime-400">{ev.status}</span>
                          </p>
                          <p className="text-neutral-400">
                            Host: {ev.hostName} · {ev.date} · {ev.venue}
                          </p>
                        </div>

                        <div className="flex gap-2 shrink-0">
                          {ev.status !== 'approved' && (
                            <button
                              type="button"
                              onClick={() => adminApproveEvent(ev.id)}
                              className="rounded-lg bg-lime-400 px-3 py-1.5 text-[11px] font-bold text-neutral-950 cursor-pointer"
                            >
                              Approve
                            </button>
                          )}
                          <button
                            type="button"
                            onClick={() => setEditingEvent(ev)}
                            className="rounded-lg border border-neutral-700 px-3 py-1.5 text-[11px] font-semibold text-neutral-200 cursor-pointer"
                          >
                            Edit
                          </button>
                          <button
                            type="button"
                            onClick={() => adminDeleteEvent(ev.id)}
                            className="rounded-lg border border-red-900/60 px-3 py-1.5 text-[11px] font-semibold text-red-400 cursor-pointer"
                          >
                            Delete
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </>
              )}

              {/* TAB 3: JOBS, TASKS, ORDERS & R2.00 TRANSACTION FEE */}
              {activeTab === 'transactions' && (
                <div className="space-y-6">
                  <div className="rounded-2xl border border-lime-400/40 bg-neutral-900 p-5">
                    <p className="text-xs font-semibold uppercase tracking-wider text-lime-400">
                      Platform Transaction Fee Ledger
                    </p>
                    <p className="mt-1 text-sm text-neutral-300">
                      The platform charges a standard <strong>R2.00 per transaction</strong> across jobs ({state.jobs.length}), errand tasks ({state.errands.length}), and marketplace orders ({state.orders.length}).
                    </p>
                    <p className="mt-2 font-mono text-2xl font-extrabold text-lime-400 tabular-nums">
                      Running Total: R{totalAdminTransactionFees.toFixed(2)} ({totalTransactionsCount} transactions × R2.00)
                    </p>
                  </div>

                  {/* Errand Tasks Approval (triggers R1.00 customer reward) */}
                  <div>
                    <h3 className="font-display text-base font-bold text-white mb-3">
                      Errand Tasks ({state.errands.length})
                    </h3>
                    <div className="space-y-2.5">
                      {state.errands.map((err) => (
                        <div
                          key={err.id}
                          className="flex flex-col justify-between gap-3 rounded-xl border border-neutral-800 bg-neutral-900 p-4 sm:flex-row sm:items-center text-xs"
                        >
                          <div>
                            <p className="font-bold text-white">
                              {err.name} · <span className="text-lime-400">Fee R{err.fee}</span> ·{' '}
                              <span className="text-neutral-400">Tx Charge: R2.00</span>
                            </p>
                            <p className="text-neutral-400">
                              Customer: {err.posterName} · Status: {err.status}
                            </p>
                          </div>
                          {err.status === 'completed' && !err.rewardCredited && (
                            <button
                              type="button"
                              onClick={() => adminApproveCompletedErrand(err.id)}
                              className="rounded-lg bg-lime-400 px-3.5 py-2 text-xs font-bold text-neutral-950 hover:bg-lime-300 cursor-pointer"
                            >
                              Approve &amp; Credit Customer R1.00
                            </button>
                          )}
                          {err.rewardCredited && (
                            <span className="text-lime-400 font-semibold">
                              Customer Reward Credited (R1.00)
                            </span>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Orders */}
                  <div>
                    <h3 className="font-display text-base font-bold text-white mb-3">
                      Marketplace Orders ({state.orders.length})
                    </h3>
                    <div className="space-y-2">
                      {state.orders.map((ord) => (
                        <div
                          key={ord.id}
                          className="flex items-center justify-between rounded-xl border border-neutral-800 bg-neutral-900 p-4 text-xs"
                        >
                          <div>
                            <p className="font-bold text-white">{ord.productName}</p>
                            <p className="text-neutral-400">
                              Buyer: {ord.buyerName} · Seller: {ord.businessName} · Tx Fee: R2.00
                            </p>
                          </div>
                          <span className="font-mono font-bold text-lime-400 tabular-nums">
                            R{ord.totalAmount.toFixed(2)}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Jobs */}
                  <div>
                    <h3 className="font-display text-base font-bold text-white mb-3">
                      Posted Jobs ({state.jobs.length})
                    </h3>
                    <div className="space-y-2">
                      {state.jobs.map((job) => (
                        <div
                          key={job.id}
                          className="flex items-center justify-between rounded-xl border border-neutral-800 bg-neutral-900 p-4 text-xs"
                        >
                          <div>
                            <p className="font-bold text-white">
                              {job.title} ({job.contractType})
                            </p>
                            <p className="text-neutral-400">
                              Posted by {job.posterName} · Salary {job.salary} · Tx Fee: R2.00
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 4: COMMUNITY ANNOUNCEMENTS & ADVERTISING */}
              {activeTab === 'community' && (
                <div className="space-y-6">
                  <div>
                    <h3 className="font-display text-base font-bold text-white mb-3">
                      Community Announcements Moderation ({state.announcements.length})
                    </h3>
                    <div className="space-y-2.5">
                      {state.announcements.map((ann) => (
                        <div
                          key={ann.id}
                          className="flex flex-col justify-between gap-3 rounded-xl border border-neutral-800 bg-neutral-900 p-4 sm:flex-row sm:items-center text-xs"
                        >
                          <div>
                            <p className="font-bold text-white">
                              {ann.title} · <span className="text-lime-400">{ann.status}</span>
                            </p>
                            <p className="text-neutral-400">
                              {ann.community} · Leader: {ann.leaderName}
                            </p>
                          </div>
                          <div className="flex gap-2">
                            {ann.status === 'pending' && (
                              <button
                                type="button"
                                onClick={() => adminApproveAnnouncement(ann.id)}
                                className="rounded-lg bg-lime-400 px-3 py-1.5 font-bold text-neutral-950 cursor-pointer"
                              >
                                Approve &amp; Publish
                              </button>
                            )}
                            <button
                              type="button"
                              onClick={() => adminDeleteAnnouncement(ann.id)}
                              className="rounded-lg border border-red-900/60 px-3 py-1.5 text-red-400 cursor-pointer"
                            >
                              Delete
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h3 className="font-display text-base font-bold text-white mb-3">
                      1500 × 500 Banner Advertising Requests (R50/wk)
                    </h3>
                    <div className="space-y-2.5">
                      {state.adRequests.map((ad) => (
                        <div
                          key={ad.id}
                          className="flex flex-col justify-between gap-3 rounded-xl border border-neutral-800 bg-neutral-900 p-4 sm:flex-row sm:items-center text-xs"
                        >
                          <div>
                            <p className="font-bold text-white">
                              {ad.businessName} · R{ad.totalCost} ({ad.weeks} wk) ·{' '}
                              <span className="text-lime-400">{ad.status}</span>
                            </p>
                            <p className="text-neutral-400">
                              {ad.mode === 'upload' ? 'Uploaded 1500x500 Banner' : `Design Brief: ${ad.designBrief}`}
                            </p>
                          </div>
                          {ad.status !== 'active' && (
                            <button
                              type="button"
                              onClick={() => adminActivateAd(ad.id)}
                              className="rounded-lg bg-lime-400 px-3 py-1.5 font-bold text-neutral-950 cursor-pointer"
                            >
                              Activate on Hero Banner
                            </button>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 5: SUPABASE CONFIGURATION (ADMIN ONLY) */}
              {activeTab === 'supabase' && (
                <form
                  onSubmit={handleSupabaseConnect}
                  className="max-w-xl rounded-2xl border border-neutral-800 bg-neutral-900 p-6 space-y-4"
                >
                  <div className="flex items-center gap-2">
                    <Database className="h-5 w-5 text-lime-400" />
                    <h3 className="font-display text-lg font-bold">
                      Supabase Configuration (Admin Only)
                    </h3>
                  </div>
                  <p className="text-xs text-neutral-400">
                    Connect your Supabase project URL and public anon key. Only the authenticated administrator can configure or test this connection.
                  </p>

                  <div>
                    <label className="block text-xs font-semibold text-neutral-300">
                      Supabase Project URL
                    </label>
                    <input
                      type="url"
                      required
                      value={sbUrl}
                      onChange={(e) => setSbUrl(e.target.value)}
                      placeholder="https://your-project-ref.supabase.co"
                      className="mt-1 w-full rounded-xl border border-neutral-700 bg-neutral-950 px-3.5 py-2.5 font-mono text-xs text-white"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-neutral-300">
                      Supabase Anon Key
                    </label>
                    <input
                      type="password"
                      required
                      value={sbKey}
                      onChange={(e) => setSbKey(e.target.value)}
                      placeholder="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
                      className="mt-1 w-full rounded-xl border border-neutral-700 bg-neutral-950 px-3.5 py-2.5 font-mono text-xs text-white"
                    />
                  </div>

                  {state.supabaseConfig.connected && (
                    <p className="text-xs font-semibold text-lime-400">
                      Status: Connected to {state.supabaseConfig.url}
                    </p>
                  )}

                  {sbStatus && (
                    <p className="rounded-lg bg-neutral-950 px-3 py-2 text-xs text-neutral-200">
                      {sbStatus}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={sbBusy}
                    className="rounded-xl bg-lime-400 px-5 py-2.5 text-xs font-bold text-neutral-950 hover:bg-lime-300 disabled:opacity-60 cursor-pointer"
                  >
                    {sbBusy ? 'Testing Connection...' : 'Save & Connect Supabase'}
                  </button>
                </form>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
