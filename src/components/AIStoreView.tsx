import React, { useState } from 'react';
import { ExternalLink, Search } from 'lucide-react';
import { AI_ASSISTANTS } from '../data/directories';

export const AIStoreView: React.FC = () => {
  const [search, setSearch] = useState('');

  const filtered = AI_ASSISTANTS.filter((ai) => {
    const q = search.trim().toLowerCase();
    return (
      !q ||
      ai.name.toLowerCase().includes(q) ||
      ai.developer.toLowerCase().includes(q) ||
      ai.category.toLowerCase().includes(q)
    );
  });

  return (
    <div className="space-y-6 pb-8">
      <div className="border-b border-neutral-200 pb-5">
        <p className="text-xs font-semibold uppercase tracking-wider text-lime-700">
          AI Store
        </p>
        <h1 className="mt-1 font-display text-3xl font-extrabold text-neutral-950">
          AI Assistants Directory
        </h1>
        <p className="mt-1 text-sm text-neutral-600">
          Explore leading AI assistants, coding copilots, voice engines, and creative studios with official logos and direct launch links.
        </p>
      </div>

      <div className="relative max-w-xl">
        <Search className="absolute left-3.5 top-3 h-4 w-4 text-neutral-400" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search AI assistants (e.g., Gemini, ChatGPT, Claude, Coding, Video)..."
          className="w-full rounded-xl border border-neutral-300 bg-white py-2.5 pl-10 pr-4 text-sm focus:border-neutral-950 focus:outline-none"
        />
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {filtered.map((ai) => (
          <div
            key={ai.id}
            className="flex flex-col justify-between rounded-2xl border border-neutral-200 bg-white p-5 transition-colors hover:border-neutral-950"
          >
            <div>
              <div className="flex items-center gap-3">
                {/* Crisp custom SVG brand logo */}
                <svg
                  viewBox="0 0 48 48"
                  className="h-12 w-12 shrink-0 rounded-xl"
                  role="img"
                  aria-label={`${ai.name} logo`}
                >
                  <rect width="48" height="48" rx="12" fill={ai.accent} />
                  <circle cx="38" cy="10" r="4" fill="#A3E635" />
                  <text
                    x="24"
                    y="29"
                    textAnchor="middle"
                    fill="#FFFFFF"
                    fontSize="16"
                    fontWeight="800"
                    fontFamily="Outfit, sans-serif"
                  >
                    {ai.monogram}
                  </text>
                </svg>

                <div className="min-w-0">
                  <h3 className="truncate font-display text-base font-bold text-neutral-950">
                    {ai.name}
                  </h3>
                  <p className="truncate text-xs text-neutral-500">
                    {ai.developer} · {ai.pricing}
                  </p>
                </div>
              </div>

              <p className="mt-3 text-xs font-semibold text-neutral-700">{ai.category}</p>
              <p className="mt-1 text-xs leading-relaxed text-neutral-600">{ai.description}</p>
            </div>

            <a
              href={ai.url}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-xl bg-neutral-950 px-4 py-2 text-xs font-semibold text-lime-400 hover:bg-neutral-800"
            >
              <span>Launch {ai.name}</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        ))}
      </div>
    </div>
  );
};
