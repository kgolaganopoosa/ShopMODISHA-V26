import React, { useMemo, useState } from 'react';
import { ExternalLink, Search } from 'lucide-react';
import {
  LAPTOP_GADGET_STORES,
  ONLINE_COURSES,
  PRIVATE_COLLEGES,
  PUBLIC_UNIVERSITIES,
  SA_BURSARIES,
  STUDENT_ACCOMMODATION,
  TEXTBOOK_STORES,
  TVET_COLLEGES,
} from '../data/directories';
import { usePlatform } from '../context/PlatformContext';

const TABS = [
  { id: 'universities', label: `Public Universities (${PUBLIC_UNIVERSITIES.length})` },
  { id: 'tvet', label: `TVET Colleges (${TVET_COLLEGES.length})` },
  { id: 'private', label: `Private Colleges (${PRIVATE_COLLEGES.length})` },
  { id: 'courses', label: 'Online Courses' },
  { id: 'bursaries', label: 'Bursaries' },
  { id: 'accommodation', label: 'Student Accommodation' },
  { id: 'textbooks', label: 'Textbook Stores' },
  { id: 'laptops', label: 'Laptop & Gadget Stores' },
];

export const EducationView: React.FC = () => {
  const { educationSubTab, setEducationSubTab } = usePlatform();
  const [search, setSearch] = useState('');
  const [provinceFilter, setProvinceFilter] = useState('All');

  const q = search.trim().toLowerCase();

  const filteredInstitutions = useMemo(() => {
    const source =
      educationSubTab === 'universities'
        ? PUBLIC_UNIVERSITIES
        : educationSubTab === 'tvet'
        ? TVET_COLLEGES
        : PRIVATE_COLLEGES;

    return source.filter((item) => {
      const matchProvince = provinceFilter === 'All' || item.province === provinceFilter;
      const matchSearch =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.city.toLowerCase().includes(q) ||
        item.province.toLowerCase().includes(q) ||
        item.type.toLowerCase().includes(q);
      return matchProvince && matchSearch;
    });
  }, [educationSubTab, provinceFilter, q]);

  const filteredResources = useMemo(() => {
    const map: Record<string, typeof ONLINE_COURSES> = {
      courses: ONLINE_COURSES,
      bursaries: SA_BURSARIES,
      accommodation: STUDENT_ACCOMMODATION,
      textbooks: TEXTBOOK_STORES,
      laptops: LAPTOP_GADGET_STORES,
    };
    const list = map[educationSubTab] || [];
    return list.filter(
      (r) =>
        !q ||
        r.name.toLowerCase().includes(q) ||
        r.category.toLowerCase().includes(q) ||
        r.description.toLowerCase().includes(q)
    );
  }, [educationSubTab, q]);

  const isInstitutionTab =
    educationSubTab === 'universities' ||
    educationSubTab === 'tvet' ||
    educationSubTab === 'private';

  const provinces = [
    'All',
    'Gauteng',
    'Western Cape',
    'KwaZulu-Natal',
    'Eastern Cape',
    'Free State',
    'Limpopo',
    'Mpumalanga',
    'North West',
    'Northern Cape',
    'National',
  ];

  return (
    <div className="space-y-6 pb-8">
      <div className="border-b border-neutral-200 pb-5">
        <p className="text-xs font-semibold uppercase tracking-wider text-lime-700">
          Higher Education Finder
        </p>
        <h1 className="mt-1 font-display text-3xl font-extrabold text-neutral-950">
          South African Higher Education &amp; Student Hub
        </h1>
        <p className="mt-1 text-sm text-neutral-600">
          Complete directory of all 26 public universities, all 50 TVET colleges, 63 private colleges, online courses, bursaries, accommodation, textbooks, and laptop stores.
        </p>
      </div>

      {/* Sub-navigation tabs */}
      <div className="flex flex-wrap gap-2">
        {TABS.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => {
              setEducationSubTab(tab.id);
              setProvinceFilter('All');
            }}
            className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
              educationSubTab === tab.id
                ? 'bg-neutral-950 text-lime-400'
                : 'border border-neutral-200 bg-white text-neutral-700 hover:border-neutral-950'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Filter Bar */}
      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <Search className="absolute left-3.5 top-3 h-4 w-4 text-neutral-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Filter by institution name, city, course, or keyword..."
            className="w-full rounded-xl border border-neutral-300 bg-white py-2.5 pl-10 pr-4 text-sm focus:border-neutral-950 focus:outline-none"
          />
        </div>
        {isInstitutionTab && (
          <select
            value={provinceFilter}
            onChange={(e) => setProvinceFilter(e.target.value)}
            aria-label="Filter by province"
            className="rounded-xl border border-neutral-300 bg-white px-4 py-2.5 text-sm text-neutral-900 focus:border-neutral-950 focus:outline-none"
          >
            {provinces.map((p) => (
              <option key={p} value={p}>
                {p === 'All' ? 'All Provinces' : p}
              </option>
            ))}
          </select>
        )}
      </div>

      {/* Results Grid */}
      {isInstitutionTab ? (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filteredInstitutions.map((inst, index) => (
            <div
              key={`${inst.name}-${index}`}
              className="flex flex-col justify-between rounded-2xl border border-neutral-200 bg-white p-5"
            >
              <div>
                <p className="text-xs font-medium text-neutral-500">
                  {inst.province} · {inst.city} · {inst.type}
                </p>
                <h3 className="mt-1.5 font-display text-base font-bold text-neutral-950">
                  {inst.name}
                </h3>
              </div>
              <a
                href={inst.url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-neutral-950 underline decoration-lime-500 decoration-2 underline-offset-4 hover:text-lime-700"
              >
                <span>Visit Official Portal</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filteredResources.map((res) => (
            <div
              key={res.name}
              className="flex flex-col justify-between rounded-2xl border border-neutral-200 bg-white p-5"
            >
              <div>
                <p className="text-xs font-medium text-neutral-500">{res.category}</p>
                <h3 className="mt-1 font-display text-base font-bold text-neutral-950">{res.name}</h3>
                <p className="mt-2 text-xs leading-relaxed text-neutral-600">{res.description}</p>
              </div>
              <a
                href={res.url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-neutral-950 underline decoration-lime-500 decoration-2 underline-offset-4 hover:text-lime-700"
              >
                <span>Open Website</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
