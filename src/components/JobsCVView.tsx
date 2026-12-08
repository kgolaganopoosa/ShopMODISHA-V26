import React, { useState } from 'react';
import { Briefcase, Download, ExternalLink, FileText, Plus } from 'lucide-react';
import { FREE_CV_BUILDERS, SA_JOB_PORTALS } from '../data/directories';
import { usePlatform } from '../context/PlatformContext';
import type { ContractType } from '../types';

export const JobsCVView: React.FC = () => {
  const { state, currentUser, postJob, setActiveSection } = usePlatform();
  const [showPostJob, setShowPostJob] = useState(false);

  // Job posting form
  const [title, setTitle] = useState('');
  const [companyAbout, setCompanyAbout] = useState('');
  const [contractType, setContractType] = useState<ContractType>('Permanent');
  const [description, setDescription] = useState('');
  const [salary, setSalary] = useState('');
  const [location, setLocation] = useState('');

  // Quick Interactive CV Builder
  const [cvName, setCvName] = useState(currentUser?.fullName || '');
  const [cvEmail, setCvEmail] = useState(currentUser?.email || '');
  const [cvPhone, setCvPhone] = useState(currentUser?.phone || '');
  const [cvSummary, setCvSummary] = useState('');
  const [cvExperience, setCvExperience] = useState('');
  const [cvSkills, setCvSkills] = useState('');

  const handlePostJob = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !companyAbout.trim() || !description.trim() || !salary.trim()) return;
    postJob({
      title: title.trim(),
      companyAbout: companyAbout.trim(),
      contractType,
      description: description.trim(),
      salary: salary.trim(),
      location: location.trim() || 'South Africa',
    });
    setTitle('');
    setCompanyAbout('');
    setDescription('');
    setSalary('');
    setLocation('');
    setShowPostJob(false);
  };

  const handleDownloadCV = () => {
    const content = [
      `CURRICULUM VITAE — ${(cvName || 'Candidate').toUpperCase()}`,
      `Email: ${cvEmail}`,
      `Phone: ${cvPhone}`,
      '',
      'PROFESSIONAL SUMMARY',
      cvSummary || 'Dedicated professional seeking growth opportunities.',
      '',
      'EXPERIENCE & EDUCATION',
      cvExperience || 'Add work history and qualifications.',
      '',
      'KEY SKILLS',
      cvSkills || 'Communication, teamwork, customer service.',
    ].join('\n');

    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${(cvName || 'my-cv').toLowerCase().replace(/\s+/g, '-')}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-8 pb-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between border-b border-neutral-200 pb-5">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-lime-700">
            Careers &amp; Opportunity
          </p>
          <h1 className="mt-1 font-display text-3xl font-extrabold text-neutral-950">
            Local Job Portal &amp; Online CV Builder
          </h1>
          <p className="mt-1 text-sm text-neutral-600">
            Post local jobs (permanent, part-time, temporary, freelance), browse South African career portals, and build a CV.
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            if (!currentUser) {
              setActiveSection('profile');
              return;
            }
            setShowPostJob((v) => !v);
          }}
          className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-neutral-950 px-5 py-2.5 text-sm font-semibold text-white hover:bg-neutral-800 whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Plus className="h-4 w-4 text-lime-400" />
          <span>{showPostJob ? 'Close Form' : 'Post a Job'}</span>
        </button>
      </div>

      {/* Post Job Form */}
      {showPostJob && (
        <form
          onSubmit={handlePostJob}
          className="rounded-2xl border border-neutral-200 bg-neutral-50 p-6 space-y-4"
        >
          <h2 className="font-display text-lg font-bold text-neutral-950">Post Local Vacancy</h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div>
              <label className="block text-xs font-semibold text-neutral-700">Job Title</label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g., Junior Accountant"
                className="mt-1.5 w-full rounded-xl border border-neutral-300 bg-white px-3.5 py-2.5 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-neutral-700">Contract Type</label>
              <select
                value={contractType}
                onChange={(e) => setContractType(e.target.value as ContractType)}
                className="mt-1.5 w-full rounded-xl border border-neutral-300 bg-white px-3.5 py-2.5 text-sm"
              >
                <option value="Permanent">Permanent</option>
                <option value="Part-time">Part-time</option>
                <option value="Temporary">Temporary</option>
                <option value="Freelance">Freelance</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-neutral-700">Salary</label>
              <input
                type="text"
                required
                value={salary}
                onChange={(e) => setSalary(e.target.value)}
                placeholder="e.g., R12,000 / month"
                className="mt-1.5 w-full rounded-xl border border-neutral-300 bg-white px-3.5 py-2.5 text-sm"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-semibold text-neutral-700">About the Company</label>
              <textarea
                required
                rows={2}
                value={companyAbout}
                onChange={(e) => setCompanyAbout(e.target.value)}
                placeholder="Brief overview of your company or team..."
                className="mt-1.5 w-full rounded-xl border border-neutral-300 bg-white px-3.5 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-neutral-700">Location</label>
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="e.g., Sandton / Remote"
                className="mt-1.5 w-full rounded-xl border border-neutral-300 bg-white px-3.5 py-2.5 text-sm"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-neutral-700">Job Description</label>
            <textarea
              required
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Responsibilities, requirements, and how to apply..."
              className="mt-1.5 w-full rounded-xl border border-neutral-300 bg-white px-3.5 py-2 text-sm"
            />
          </div>

          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setShowPostJob(false)}
              className="rounded-xl border border-neutral-300 bg-white px-4 py-2 text-xs font-semibold text-neutral-700 cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-xl bg-lime-400 px-5 py-2 text-xs font-bold text-neutral-950 hover:bg-lime-300 cursor-pointer"
            >
              Publish Job
            </button>
          </div>
        </form>
      )}

      {/* Local Jobs Feed */}
      <div>
        <h2 className="font-display text-lg font-bold text-neutral-950">
          Local Job Listings ({state.jobs.length})
        </h2>
        <div className="mt-4 grid grid-cols-1 gap-5 lg:grid-cols-2">
          {state.jobs.map((job) => (
            <div key={job.id} className="rounded-2xl border border-neutral-200 bg-white p-6">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-xs font-medium text-neutral-500">
                    {job.posterName} · {job.contractType} · {job.location}
                  </p>
                  <h3 className="mt-1 font-display text-lg font-bold text-neutral-950">{job.title}</h3>
                </div>
                <span className="shrink-0 rounded-xl bg-lime-400 px-3 py-1 font-mono text-xs font-bold text-neutral-950">
                  {job.salary}
                </span>
              </div>
              <p className="mt-3 text-xs font-semibold text-neutral-800">About the Company</p>
              <p className="mt-0.5 text-xs leading-relaxed text-neutral-600">{job.companyAbout}</p>
              <p className="mt-3 text-xs font-semibold text-neutral-800">Role Description</p>
              <p className="mt-0.5 text-xs leading-relaxed text-neutral-600">{job.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* South African Job Portals & Free CV Builders */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-neutral-200 bg-white p-6">
          <div className="flex items-center gap-2">
            <Briefcase className="h-5 w-5 text-neutral-950" />
            <h2 className="font-display text-lg font-bold text-neutral-950">
              South African Job Portals
            </h2>
          </div>
          <div className="mt-4 divide-y divide-neutral-100">
            {SA_JOB_PORTALS.map((portal) => (
              <div key={portal.name} className="flex items-center justify-between gap-4 py-3">
                <div>
                  <p className="text-sm font-bold text-neutral-950">{portal.name}</p>
                  <p className="text-xs text-neutral-600">{portal.description}</p>
                </div>
                <a
                  href={portal.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-neutral-300 px-3 py-1.5 text-xs font-semibold text-neutral-900 hover:border-neutral-950"
                >
                  <span>Visit</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-neutral-200 bg-white p-6">
          <div className="flex items-center gap-2">
            <FileText className="h-5 w-5 text-neutral-950" />
            <h2 className="font-display text-lg font-bold text-neutral-950">Free Online CV Builders</h2>
          </div>
          <div className="mt-4 divide-y divide-neutral-100">
            {FREE_CV_BUILDERS.map((cv) => (
              <div key={cv.name} className="flex items-center justify-between gap-4 py-3">
                <div>
                  <p className="text-sm font-bold text-neutral-950">{cv.name}</p>
                  <p className="text-xs text-neutral-600">{cv.description}</p>
                </div>
                <a
                  href={cv.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-neutral-300 px-3 py-1.5 text-xs font-semibold text-neutral-900 hover:border-neutral-950"
                >
                  <span>Open</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Built-in Quick CV Generator */}
      <div className="rounded-2xl border border-neutral-800 bg-neutral-950 p-6 text-white space-y-4">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-display text-lg font-bold">Quick MODISHA CV Draft Builder</h2>
            <p className="text-xs text-neutral-400">
              Fill in your details below and download an instant formatted CV file.
            </p>
          </div>
          <button
            type="button"
            onClick={handleDownloadCV}
            className="inline-flex items-center gap-2 rounded-xl bg-lime-400 px-4 py-2 text-xs font-bold text-neutral-950 hover:bg-lime-300 cursor-pointer"
          >
            <Download className="h-4 w-4" />
            <span>Download CV</span>
          </button>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <input
            type="text"
            value={cvName}
            onChange={(e) => setCvName(e.target.value)}
            placeholder="Full Name"
            className="rounded-xl border border-neutral-700 bg-neutral-900 px-3.5 py-2.5 text-xs text-white"
          />
          <input
            type="email"
            value={cvEmail}
            onChange={(e) => setCvEmail(e.target.value)}
            placeholder="Email Address"
            className="rounded-xl border border-neutral-700 bg-neutral-900 px-3.5 py-2.5 text-xs text-white"
          />
          <input
            type="text"
            value={cvPhone}
            onChange={(e) => setCvPhone(e.target.value)}
            placeholder="Phone / WhatsApp"
            className="rounded-xl border border-neutral-700 bg-neutral-900 px-3.5 py-2.5 text-xs text-white"
          />
        </div>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <textarea
            rows={3}
            value={cvSummary}
            onChange={(e) => setCvSummary(e.target.value)}
            placeholder="Career summary..."
            className="rounded-xl border border-neutral-700 bg-neutral-900 px-3.5 py-2.5 text-xs text-white"
          />
          <textarea
            rows={3}
            value={cvExperience}
            onChange={(e) => setCvExperience(e.target.value)}
            placeholder="Work experience & education..."
            className="rounded-xl border border-neutral-700 bg-neutral-900 px-3.5 py-2.5 text-xs text-white"
          />
          <textarea
            rows={3}
            value={cvSkills}
            onChange={(e) => setCvSkills(e.target.value)}
            placeholder="Key skills (comma separated)..."
            className="rounded-xl border border-neutral-700 bg-neutral-900 px-3.5 py-2.5 text-xs text-white"
          />
        </div>
      </div>
    </div>
  );
};
