import React, { useState } from 'react';
import { Bell, ShoppingBag } from 'lucide-react';

export const ArcknowledgeStoreView: React.FC = () => {
  const [email, setEmail] = useState('');
  const [joined, setJoined] = useState(false);

  const handleNotify = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setJoined(true);
    setEmail('');
  };

  return (
    <div className="pb-8">
      <div className="overflow-hidden rounded-3xl border border-neutral-800 bg-neutral-950 p-8 sm:p-14 text-center text-white">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-lime-400 text-neutral-950">
          <ShoppingBag className="h-8 w-8" />
        </div>
        <p className="mt-6 text-xs font-bold uppercase tracking-widest text-lime-400">
          Coming Soon
        </p>
        <h1 className="mt-2 font-display text-4xl font-extrabold tracking-tight sm:text-5xl">
          Arcknowledge Store
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-neutral-300">
          The official Arcknowledge flagship store is preparing to launch — featuring exclusive MODISHA essentials, limited-edition apparel, and curated local gear.
        </p>

        {joined ? (
          <div className="mx-auto mt-8 max-w-md rounded-xl border border-lime-400/50 bg-neutral-900 px-4 py-3 text-xs font-semibold text-lime-400">
            You are on the early-access list. We will notify you on launch day.
          </div>
        ) : (
          <form
            onSubmit={handleNotify}
            className="mx-auto mt-8 flex max-w-md flex-col gap-2.5 sm:flex-row"
          >
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email for launch alert..."
              className="flex-1 rounded-xl border border-neutral-700 bg-neutral-900 px-4 py-2.5 text-sm text-white placeholder:text-neutral-400 focus:border-lime-400 focus:outline-none"
            />
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-lime-400 px-5 py-2.5 text-xs font-bold text-neutral-950 hover:bg-lime-300 cursor-pointer"
            >
              <Bell className="h-4 w-4" />
              <span>Notify Me</span>
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
