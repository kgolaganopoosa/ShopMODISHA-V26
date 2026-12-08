import React, { useState } from 'react';
import { Car, ExternalLink } from 'lucide-react';
import { CAR_DEPARTMENTS } from '../data/directories';

export const CarsView: React.FC = () => {
  const [selectedDept, setSelectedDept] = useState<string>('all');

  const visible = CAR_DEPARTMENTS.filter(
    (d) => selectedDept === 'all' || d.id === selectedDept
  );

  return (
    <div className="space-y-6 pb-8">
      <div className="border-b border-neutral-200 pb-5">
        <p className="text-xs font-semibold uppercase tracking-wider text-lime-700">
          Everything Cars · 9 Departments
        </p>
        <h1 className="mt-1 font-display text-3xl font-extrabold text-neutral-950">
          South African Automotive &amp; Mobility Hub
        </h1>
        <p className="mt-1 text-sm text-neutral-600">
          Dealerships, car auctions, insurance, trackers, service outlets, fuel stations, mechanic courses, rentals, and Uber &amp; Bolt.
        </p>
      </div>

      {/* Department Filter Buttons */}
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setSelectedDept('all')}
          className={`rounded-xl px-3.5 py-2 text-xs font-semibold cursor-pointer ${
            selectedDept === 'all'
              ? 'bg-neutral-950 text-lime-400'
              : 'border border-neutral-200 bg-white text-neutral-700 hover:border-neutral-950'
          }`}
        >
          All 9 Departments
        </button>
        {CAR_DEPARTMENTS.map((dept) => (
          <button
            key={dept.id}
            type="button"
            onClick={() => setSelectedDept(dept.id)}
            className={`rounded-xl px-3.5 py-2 text-xs font-semibold cursor-pointer ${
              selectedDept === dept.id
                ? 'bg-neutral-950 text-lime-400'
                : 'border border-neutral-200 bg-white text-neutral-700 hover:border-neutral-950'
            }`}
          >
            {dept.name}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {visible.map((dept) => (
          <div
            key={dept.id}
            className="rounded-2xl border border-neutral-200 bg-white p-6"
          >
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-neutral-950">
                <Car className="h-5 w-5 text-lime-400" />
              </div>
              <div>
                <h2 className="font-display text-lg font-bold text-neutral-950">{dept.name}</h2>
                <p className="text-xs text-neutral-600">{dept.summary}</p>
              </div>
            </div>

            <div className="mt-4 divide-y divide-neutral-100">
              {dept.providers.map((prov) => (
                <div
                  key={prov.name}
                  className="flex items-center justify-between gap-4 py-3 first:pt-1 last:pb-0"
                >
                  <div className="min-w-0">
                    <p className="text-sm font-bold text-neutral-950">{prov.name}</p>
                    <p className="text-xs text-neutral-600">{prov.detail}</p>
                  </div>
                  <a
                    href={prov.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-neutral-300 px-3 py-1.5 text-xs font-semibold text-neutral-900 hover:border-neutral-950 hover:bg-neutral-50"
                  >
                    <span>Visit</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
