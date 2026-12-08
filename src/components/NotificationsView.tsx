import React from 'react';
import { Bell, CheckCheck } from 'lucide-react';
import { usePlatform } from '../context/PlatformContext';

export const NotificationsView: React.FC = () => {
  const { state, currentUser, markAllNotificationsRead, setActiveSection } = usePlatform();

  if (!currentUser) {
    return (
      <div className="rounded-2xl border border-neutral-200 bg-white p-8 text-center">
        <Bell className="mx-auto h-8 w-8 text-neutral-400" />
        <h2 className="mt-3 font-display text-xl font-bold text-neutral-950">Sign In Required</h2>
        <p className="mt-1 text-sm text-neutral-600">
          Sign in or register an account to view errand runner updates and wallet notifications.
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

  const userNotifs = state.notifications.filter((n) => n.userId === currentUser.id);

  return (
    <div className="space-y-6 pb-8">
      <div className="flex items-end justify-between gap-4 border-b border-neutral-200 pb-5">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-lime-700">
            Activity Feed
          </p>
          <h1 className="mt-1 font-display text-3xl font-extrabold text-neutral-950">
            Notifications
          </h1>
          <p className="mt-1 text-sm text-neutral-600">
            Errand runner progress updates, ticket confirmations, and R1.00 wallet reward alerts.
          </p>
        </div>
        {userNotifs.length > 0 && (
          <button
            type="button"
            onClick={markAllNotificationsRead}
            className="inline-flex items-center gap-1.5 rounded-xl border border-neutral-300 bg-white px-4 py-2 text-xs font-semibold text-neutral-900 hover:border-neutral-950 cursor-pointer"
          >
            <CheckCheck className="h-4 w-4" />
            <span>Mark All Read</span>
          </button>
        )}
      </div>

      {userNotifs.length === 0 ? (
        <div className="rounded-2xl border border-neutral-200 bg-neutral-50 p-10 text-center text-sm text-neutral-500">
          No notifications yet.
        </div>
      ) : (
        <div className="space-y-3">
          {userNotifs.map((n) => (
            <div
              key={n.id}
              className={`rounded-2xl border p-5 ${
                n.read
                  ? 'border-neutral-200 bg-white'
                  : 'border-neutral-950 bg-neutral-950 text-white'
              }`}
            >
              <div className="flex items-start justify-between gap-4">
                <h3 className="font-display text-base font-bold">{n.title}</h3>
                <span
                  className={`text-[11px] shrink-0 ${
                    n.read ? 'text-neutral-500' : 'text-lime-400 font-semibold'
                  }`}
                >
                  {n.read ? 'Read' : 'New'} · {new Date(n.createdAt).toLocaleDateString()}
                </span>
              </div>
              <p className={`mt-1.5 text-sm ${n.read ? 'text-neutral-600' : 'text-neutral-300'}`}>
                {n.body}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
