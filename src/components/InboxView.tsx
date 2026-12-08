import React from 'react';
import { CheckCircle2, Clock, Mail, Ticket } from 'lucide-react';
import { usePlatform } from '../context/PlatformContext';

export const InboxView: React.FC = () => {
  const { state, currentUser, setActiveSection } = usePlatform();

  if (!currentUser) {
    return (
      <div className="rounded-2xl border border-neutral-200 bg-white p-8 text-center">
        <Mail className="mx-auto h-8 w-8 text-neutral-400" />
        <h2 className="mt-3 font-display text-xl font-bold text-neutral-950">Sign In Required</h2>
        <p className="mt-1 text-sm text-neutral-600">
          Sign in to access your Inbox and 5-digit event ticket codes.
        </p>
        <button
          type="button"
          onClick={() => setActiveSection('profile')}
          className="mt-4 rounded-xl bg-neutral-950 px-5 py-2.5 text-xs font-bold text-lime-400 cursor-pointer"
        >
          Go to Profile
        </button>
      </div>
    );
  }

  const messages = state.inbox.filter((m) => m.userId === currentUser.id);

  return (
    <div className="space-y-6 pb-8">
      <div className="border-b border-neutral-200 pb-5">
        <p className="text-xs font-semibold uppercase tracking-wider text-lime-700">
          Direct Messages &amp; Passes
        </p>
        <h1 className="mt-1 font-display text-3xl font-extrabold text-neutral-950">Inbox</h1>
        <p className="mt-1 text-sm text-neutral-600">
          Event tickets with your unique 5-digit entry codes and official account notices arrive here.
        </p>
      </div>

      {messages.length === 0 ? (
        <div className="rounded-2xl border border-neutral-200 bg-neutral-50 p-10 text-center text-sm text-neutral-500">
          Your inbox is empty.
        </div>
      ) : (
        <div className="space-y-4">
          {messages.map((msg) => (
            <div key={msg.id} className="rounded-2xl border border-neutral-200 bg-white p-6">
              <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                <h3 className="font-display text-lg font-bold text-neutral-950">{msg.subject}</h3>
                <span className="text-xs text-neutral-500">
                  {new Date(msg.createdAt).toLocaleDateString()}
                </span>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-neutral-700">{msg.body}</p>

              {msg.ticketCode && (
                <div className="mt-4 flex flex-col gap-3 rounded-xl border border-neutral-900 bg-neutral-950 p-4 text-white sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-center gap-3">
                    <Ticket className="h-6 w-6 text-lime-400 shrink-0" />
                    <div>
                      <p className="text-xs text-neutral-400">
                        {msg.eventName} · {msg.ticketType} Pass
                      </p>
                      <p className="font-mono text-2xl font-extrabold tracking-widest text-lime-400">
                        {msg.ticketCode}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5 text-xs font-semibold">
                    {msg.verified ? (
                      <>
                        <CheckCircle2 className="h-4 w-4 text-lime-400" />
                        <span className="text-lime-400">Host Verified</span>
                      </>
                    ) : (
                      <>
                        <Clock className="h-4 w-4 text-amber-400" />
                        <span className="text-amber-300">Pending Host Verification</span>
                      </>
                    )}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
