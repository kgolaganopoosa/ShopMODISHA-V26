import React, { useMemo, useState } from 'react';
import { ArrowRight, Search, X } from 'lucide-react';
import {
  AI_ASSISTANTS,
  ALL_PLATFORM_TAGS,
  CAR_DEPARTMENTS,
  PRIVATE_COLLEGES,
  PUBLIC_UNIVERSITIES,
  TVET_COLLEGES,
} from '../data/directories';
import { usePlatform } from '../context/PlatformContext';
import type { AppSection } from '../types';

interface SearchResult {
  title: string;
  subtitle: string;
  section: AppSection;
  subTab?: string;
}

export const MainSearchBar: React.FC = () => {
  const { state, setActiveSection, setEducationSubTab } = usePlatform();
  const [query, setQuery] = useState('');
  const [focused, setFocused] = useState(false);

  const results = useMemo<SearchResult[]>(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];

    const out: SearchResult[] = [];

    // 1. Platform Tags & Features
    ALL_PLATFORM_TAGS.forEach((tag) => {
      if (
        tag.label.toLowerCase().includes(q) ||
        tag.keywords.some((k) => k.toLowerCase().includes(q))
      ) {
        out.push({
          title: tag.label,
          subtitle: 'Platform Feature & Tag',
          section: tag.section,
          subTab: tag.subTab,
        });
      }
    });

    // 2. Businesses & Products
    state.products.forEach((p) => {
      if (p.name.toLowerCase().includes(q) || p.businessName.toLowerCase().includes(q)) {
        out.push({
          title: p.name,
          subtitle: `Product · ${p.businessName} · R${p.price}`,
          section: 'businesses',
        });
      }
    });

    // 3. Errands
    state.errands.forEach((e) => {
      if (e.name.toLowerCase().includes(q) || e.description.toLowerCase().includes(q)) {
        out.push({
          title: e.name,
          subtitle: `Errand Task · R${e.fee} fee`,
          section: 'errands',
        });
      }
    });

    // 4. Events
    state.events
      .filter((ev) => ev.status === 'approved')
      .forEach((ev) => {
        if (ev.name.toLowerCase().includes(q) || ev.venue.toLowerCase().includes(q)) {
          out.push({
            title: ev.name,
            subtitle: `Event · ${ev.date} · ${ev.venue}`,
            section: 'events',
          });
        }
      });

    // 5. Jobs
    state.jobs.forEach((j) => {
      if (j.title.toLowerCase().includes(q) || j.location.toLowerCase().includes(q)) {
        out.push({
          title: j.title,
          subtitle: `Job (${j.contractType}) · ${j.salary}`,
          section: 'jobs',
        });
      }
    });

    // 6. Education (26 Universities, 50 TVETs, 63 Private)
    PUBLIC_UNIVERSITIES.forEach((u) => {
      if (u.name.toLowerCase().includes(q) || u.province.toLowerCase().includes(q)) {
        out.push({ title: u.name, subtitle: `Public University · ${u.province}`, section: 'education', subTab: 'universities' });
      }
    });
    TVET_COLLEGES.forEach((c) => {
      if (c.name.toLowerCase().includes(q) || c.province.toLowerCase().includes(q)) {
        out.push({ title: c.name, subtitle: `TVET College · ${c.province}`, section: 'education', subTab: 'tvet' });
      }
    });
    PRIVATE_COLLEGES.forEach((c) => {
      if (c.name.toLowerCase().includes(q) || c.province.toLowerCase().includes(q)) {
        out.push({ title: c.name, subtitle: `Private College · ${c.city}`, section: 'education', subTab: 'private' });
      }
    });

    // 7. AI Store
    AI_ASSISTANTS.forEach((ai) => {
      if (ai.name.toLowerCase().includes(q) || ai.category.toLowerCase().includes(q)) {
        out.push({ title: ai.name, subtitle: `AI Assistant · ${ai.category}`, section: 'ai-store' });
      }
    });

    // 8. Car Departments
    CAR_DEPARTMENTS.forEach((dept) => {
      if (dept.name.toLowerCase().includes(q) || dept.summary.toLowerCase().includes(q)) {
        out.push({ title: dept.name, subtitle: 'Everything Cars Department', section: 'cars' });
      }
    });

    return out.slice(0, 12);
  }, [query, state.products, state.errands, state.events, state.jobs]);

  const handleSelect = (item: SearchResult | { section: AppSection; subTab?: string }) => {
    if (item.subTab) {
      setEducationSubTab(item.subTab);
    }
    setActiveSection(item.section);
    setFocused(false);
    setQuery('');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="relative w-full">
      <div className="flex items-center rounded-2xl border border-neutral-700 bg-neutral-900/95 px-4 py-2.5 focus-within:border-lime-400 transition-colors">
        <Search className="h-5 w-5 text-lime-400 shrink-0" />
        <input
          type="text"
          value={query}
          onFocus={() => setFocused(true)}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search everything: errands, 26 universities, 50 TVETs, cars, AI tools, jobs, events, taxi fares..."
          className="ml-3 w-full bg-transparent text-sm text-white placeholder:text-neutral-400 focus:outline-none"
          aria-label="Search entire platform"
        />
        {query && (
          <button
            type="button"
            onClick={() => setQuery('')}
            className="ml-2 flex h-7 w-7 items-center justify-center rounded-lg text-neutral-400 hover:bg-neutral-800 hover:text-white cursor-pointer"
            aria-label="Clear search"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>

      {/* Interactive Platform Tag Buttons (all platform tags accessible) */}
      <div className="mt-3 flex flex-wrap gap-1.5">
        {ALL_PLATFORM_TAGS.map((tag) => (
          <button
            key={tag.label}
            type="button"
            onClick={() => handleSelect({ section: tag.section, subTab: tag.subTab })}
            className="rounded-lg border border-neutral-800 bg-neutral-900/90 px-2.5 py-1 text-[11px] font-medium text-neutral-300 transition-colors hover:border-lime-400 hover:bg-lime-400 hover:text-neutral-950 whitespace-nowrap cursor-pointer"
          >
            {tag.label}
          </button>
        ))}
      </div>

      {/* Live Dropdown Results */}
      {focused && query.trim().length > 0 && (
        <div className="absolute left-0 right-0 top-14 z-30 max-h-96 overflow-y-auto rounded-2xl border border-neutral-700 bg-neutral-950 p-2 shadow-2xl">
          {results.length === 0 ? (
            <div className="px-4 py-6 text-center text-xs text-neutral-400">
              No matching entries found for &ldquo;{query}&rdquo;. Try searching a feature tag above.
            </div>
          ) : (
            results.map((res, idx) => (
              <button
                key={`${res.title}-${idx}`}
                type="button"
                onClick={() => handleSelect(res)}
                className="flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-left transition-colors hover:bg-neutral-900 cursor-pointer"
              >
                <div className="min-w-0 pr-3">
                  <p className="truncate text-sm font-semibold text-white">{res.title}</p>
                  <p className="truncate text-xs text-neutral-400">{res.subtitle}</p>
                </div>
                <ArrowRight className="h-4 w-4 shrink-0 text-lime-400" />
              </button>
            ))
          )}
        </div>
      )}
    </div>
  );
};
