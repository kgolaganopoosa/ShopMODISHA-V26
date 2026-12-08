import React, { useState } from 'react';
import { Calendar, CheckCircle2, MapPin, MessageSquarePlus, Phone, Plus, User, X } from 'lucide-react';
import { usePlatform } from '../context/PlatformContext';
import type { UserAccount } from '../types';

export const ErrandsView: React.FC = () => {
  const {
    state,
    currentUser,
    postErrand,
    acceptErrand,
    sendErrandUpdate,
    completeErrand,
    setActiveSection,
  } = usePlatform();

  const [showForm, setShowForm] = useState(false);
  const [name, setName] = useState('');
  const [dueDate, setDueDate] = useState('');
  const [description, setDescription] = useState('');
  const [fee, setFee] = useState('100');
  const [filterStatus, setFilterStatus] = useState<'all' | 'open' | 'accepted' | 'completed'>('all');
  const [updateTextById, setUpdateTextById] = useState<Record<string, string>>({});
  const [profileModalUser, setProfileModalUser] = useState<UserAccount | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !dueDate || !description.trim()) return;
    postErrand({
      name: name.trim(),
      dueDate,
      description: description.trim(),
      fee: Math.max(10, Number(fee) || 0),
    });
    setName('');
    setDueDate('');
    setDescription('');
    setFee('100');
    setShowForm(false);
  };

  const openProfile = (posterId: string) => {
    const found = state.accounts.find((a) => a.id === posterId);
    if (found) setProfileModalUser(found);
  };

  const filteredErrands = state.errands.filter((err) => {
    if (filterStatus === 'all') return true;
    if (filterStatus === 'completed') {
      return err.status === 'completed' || err.status === 'admin_approved';
    }
    return err.status === filterStatus;
  });

  return (
    <div className="space-y-8 pb-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between border-b border-neutral-200 pb-5">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-lime-700">
            Errand Running
          </p>
          <h1 className="mt-1 font-display text-3xl font-extrabold text-neutral-950">
            Community Errands &amp; Tasks
          </h1>
          <p className="mt-1 text-sm text-neutral-600">
            Post tasks for verified errand runners. Once completed and approved by admin, customers earn R1.00 in their MODISHA Wallet.
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            if (!currentUser) {
              setActiveSection('profile');
              return;
            }
            setShowForm((v) => !v);
          }}
          className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-neutral-950 px-5 py-2.5 text-sm font-semibold text-white hover:bg-neutral-800 whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Plus className="h-4 w-4 text-lime-400" />
          <span>{showForm ? 'Close Form' : 'Post Errand Task'}</span>
        </button>
      </div>

      {/* Post Task Form */}
      {showForm && (
        <form
          onSubmit={handleSubmit}
          className="rounded-2xl border border-neutral-200 bg-neutral-50 p-6 space-y-4"
        >
          <h2 className="font-display text-lg font-bold text-neutral-950">New Errand Task</h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-neutral-700">Job / Task Name</label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g., Collect parcel from PostNet Rosebank"
                className="mt-1.5 w-full rounded-xl border border-neutral-300 bg-white px-3.5 py-2.5 text-sm text-neutral-950 focus:border-neutral-950 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-neutral-700">Due Date</label>
              <input
                type="date"
                required
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-neutral-300 bg-white px-3.5 py-2.5 text-sm text-neutral-950 focus:border-neutral-950 focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-neutral-700">Description</label>
              <textarea
                required
                rows={3}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Clear instructions, pickup details, and drop-off notes..."
                className="mt-1.5 w-full rounded-xl border border-neutral-300 bg-white px-3.5 py-2.5 text-sm text-neutral-950 focus:border-neutral-950 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-neutral-700">
                Fee for Errand Runner (ZAR)
              </label>
              <input
                type="number"
                min="10"
                step="5"
                required
                value={fee}
                onChange={(e) => setFee(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-neutral-300 bg-white px-3.5 py-2.5 font-mono text-sm text-neutral-950 focus:border-neutral-950 focus:outline-none"
              />
              {currentUser && (
                <p className="mt-2 text-[11px] text-neutral-500">
                  Posting as {currentUser.fullName} · {currentUser.phone}
                </p>
              )}
            </div>
          </div>

          <div className="flex justify-end gap-3">
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="rounded-xl border border-neutral-300 bg-white px-4 py-2 text-xs font-semibold text-neutral-700 hover:bg-neutral-100 cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-xl bg-lime-400 px-5 py-2 text-xs font-bold text-neutral-950 hover:bg-lime-300 cursor-pointer"
            >
              Publish Errand Task
            </button>
          </div>
        </form>
      )}

      {/* Filter Tabs */}
      <div className="flex flex-wrap items-center gap-2">
        {(['all', 'open', 'accepted', 'completed'] as const).map((tab) => (
          <button
            key={tab}
            type="button"
            onClick={() => setFilterStatus(tab)}
            className={`rounded-xl px-4 py-2 text-xs font-semibold capitalize transition-colors cursor-pointer ${
              filterStatus === tab
                ? 'bg-neutral-950 text-lime-400'
                : 'border border-neutral-200 bg-white text-neutral-700 hover:border-neutral-950'
            }`}
          >
            {tab === 'all' ? 'All Tasks' : tab}
          </button>
        ))}
      </div>

      {/* Errand Cards */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        {filteredErrands.map((err) => {
          const isRunner = currentUser?.role === 'runner';
          const isAssignedRunner = currentUser && err.runnerId === currentUser.id;
          const statusLabel =
            err.status === 'admin_approved'
              ? 'Admin Approved · R1.00 Rewarded'
              : err.status === 'completed'
              ? 'Completed (Awaiting Admin Approval)'
              : err.status === 'accepted'
              ? `In Progress · ${err.runnerName}`
              : 'Open for Runners';

          return (
            <div
              key={err.id}
              className="flex flex-col justify-between rounded-2xl border border-neutral-200 bg-white p-6"
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-xs font-medium text-neutral-500">
                      {statusLabel}
                    </p>
                    <h3 className="mt-1 font-display text-lg font-bold text-neutral-950">
                      {err.name}
                    </h3>
                  </div>
                  <span className="shrink-0 rounded-xl bg-lime-400 px-3 py-1.5 font-mono text-sm font-bold text-neutral-950 tabular-nums">
                    R{err.fee.toFixed(2)}
                  </span>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-neutral-700">{err.description}</p>

                <div className="mt-4 space-y-1.5 border-t border-neutral-100 pt-4 text-xs text-neutral-600">
                  <div className="flex items-center gap-2">
                    <Calendar className="h-3.5 w-3.5 text-neutral-400" />
                    <span>Due: {err.dueDate}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <User className="h-3.5 w-3.5 text-neutral-400" />
                    <span>Posted by {err.posterName}</span>
                    <button
                      type="button"
                      onClick={() => openProfile(err.posterId)}
                      className="ml-1 font-semibold text-neutral-950 underline decoration-lime-500 decoration-2 underline-offset-2 hover:text-lime-700 cursor-pointer"
                    >
                      View Profile
                    </button>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="h-3.5 w-3.5 text-neutral-400" />
                    <span>{err.posterLocation}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Phone className="h-3.5 w-3.5 text-neutral-400" />
                    <span className="font-mono">{err.posterPhone}</span>
                  </div>
                </div>

                {/* Progress Updates Log */}
                {err.updates.length > 0 && (
                  <div className="mt-4 rounded-xl bg-neutral-50 p-3.5 space-y-2">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-neutral-500">
                      Runner Updates
                    </p>
                    {err.updates.map((u) => (
                      <div key={u.id} className="text-xs text-neutral-700">
                        <span className="font-semibold text-neutral-950">{u.senderName}:</span>{' '}
                        {u.message}
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Actions for Errand Runners (or signed-in users testing runner flow) */}
              <div className="mt-5 border-t border-neutral-100 pt-4">
                {err.status === 'open' && (
                  <div className="flex items-center justify-between gap-3">
                    {!currentUser ? (
                      <button
                        type="button"
                        onClick={() => setActiveSection('profile')}
                        className="w-full rounded-xl bg-neutral-950 py-2.5 text-xs font-semibold text-white hover:bg-neutral-800 cursor-pointer"
                      >
                        Sign In as Errand Runner to Accept
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => acceptErrand(err.id)}
                        className="w-full rounded-xl bg-neutral-950 py-2.5 text-xs font-semibold text-lime-400 hover:bg-neutral-800 cursor-pointer"
                      >
                        {isRunner ? 'Accept Errand Task' : 'Accept Task (Runner Action)'}
                      </button>
                    )}
                  </div>
                )}

                {err.status === 'accepted' && (isAssignedRunner || isRunner || currentUser) && (
                  <div className="space-y-3">
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={updateTextById[err.id] || ''}
                        onChange={(e) =>
                          setUpdateTextById((prev) => ({ ...prev, [err.id]: e.target.value }))
                        }
                        placeholder="Send progress update to customer notifications..."
                        className="flex-1 rounded-xl border border-neutral-300 px-3 py-2 text-xs text-neutral-950 focus:border-neutral-950 focus:outline-none"
                      />
                      <button
                        type="button"
                        onClick={() => {
                          const msg = updateTextById[err.id];
                          if (msg?.trim()) {
                            sendErrandUpdate(err.id, msg);
                            setUpdateTextById((prev) => ({ ...prev, [err.id]: '' }));
                          }
                        }}
                        className="inline-flex items-center gap-1.5 rounded-xl border border-neutral-950 px-3 py-2 text-xs font-semibold text-neutral-950 hover:bg-neutral-100 cursor-pointer"
                      >
                        <MessageSquarePlus className="h-3.5 w-3.5" />
                        <span>Send Update</span>
                      </button>
                    </div>
                    <button
                      type="button"
                      onClick={() => completeErrand(err.id)}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-lime-400 py-2.5 text-xs font-bold text-neutral-950 hover:bg-lime-300 cursor-pointer"
                    >
                      <CheckCircle2 className="h-4 w-4" />
                      <span>Mark Task as Complete</span>
                    </button>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Poster Profile Modal */}
      {profileModalUser && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-2xl border border-neutral-800 bg-neutral-950 p-6 text-white shadow-2xl">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-xl font-bold">Member Profile</h3>
              <button
                type="button"
                onClick={() => setProfileModalUser(null)}
                className="flex h-9 w-9 items-center justify-center rounded-lg text-neutral-400 hover:bg-neutral-800 hover:text-white cursor-pointer"
                aria-label="Close profile"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="mt-4 space-y-2.5 text-sm">
              <p>
                <span className="text-neutral-400">Name:</span>{' '}
                <strong>
                  {profileModalUser.title ? `${profileModalUser.title} ` : ''}
                  {profileModalUser.fullName}
                </strong>
              </p>
              <p>
                <span className="text-neutral-400">Account Type:</span>{' '}
                <span className="capitalize text-lime-400">{profileModalUser.role}</span>
              </p>
              <p>
                <span className="text-neutral-400">Community:</span> {profileModalUser.community}
              </p>
              <p>
                <span className="text-neutral-400">Location:</span> {profileModalUser.address}
              </p>
              <p>
                <span className="text-neutral-400">WhatsApp / Cell:</span>{' '}
                <span className="font-mono">{profileModalUser.phone}</span>
              </p>
              <p>
                <span className="text-neutral-400">Email:</span> {profileModalUser.email}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setProfileModalUser(null)}
              className="mt-6 w-full rounded-xl bg-lime-400 py-2.5 text-xs font-bold text-neutral-950 hover:bg-lime-300 cursor-pointer"
            >
              Done
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
