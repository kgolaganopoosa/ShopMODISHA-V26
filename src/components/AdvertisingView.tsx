import React, { useState } from 'react';
import { CheckCircle2, Megaphone, Upload } from 'lucide-react';
import { usePlatform } from '../context/PlatformContext';

export const AdvertisingView: React.FC = () => {
  const { currentUser, submitAdRequest } = usePlatform();

  const [businessName, setBusinessName] = useState(currentUser?.businessName || '');
  const [contactEmail, setContactEmail] = useState(currentUser?.email || '');
  const [contactPhone, setContactPhone] = useState(currentUser?.phone || '');
  const [mode, setMode] = useState<'upload' | 'design_request'>('upload');
  const [bannerImage, setBannerImage] = useState('');
  const [designBrief, setDesignBrief] = useState('');
  const [weeks, setWeeks] = useState(1);
  const [submitted, setSubmitted] = useState(false);

  const handleUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') setBannerImage(reader.result);
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!businessName.trim() || !contactEmail.trim()) return;
    submitAdRequest({
      businessName: businessName.trim(),
      contactEmail: contactEmail.trim(),
      contactPhone: contactPhone.trim(),
      mode,
      bannerImage: mode === 'upload' ? bannerImage : undefined,
      designBrief: mode === 'design_request' ? designBrief.trim() : undefined,
      weeks: Math.max(1, weeks),
    });
    setSubmitted(true);
  };

  return (
    <div className="space-y-8 pb-8">
      <div className="border-b border-neutral-200 pb-5">
        <p className="text-xs font-semibold uppercase tracking-wider text-lime-700">
          1500 × 500 Hero Banner Advertising
        </p>
        <h1 className="mt-1 font-display text-3xl font-extrabold text-neutral-950">
          Advertise on Shop MODISHA — R50 per Week
        </h1>
        <p className="mt-1 text-sm text-neutral-600">
          Feature your brand directly below the main hero section in our 1500 × 500 showcase banner. Upload your finished artwork or ask the admin to design one for you.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <form
          onSubmit={handleSubmit}
          className="lg:col-span-7 rounded-2xl border border-neutral-200 bg-white p-6 space-y-5"
        >
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div>
              <label className="block text-xs font-semibold text-neutral-700">Business Name</label>
              <input
                type="text"
                required
                value={businessName}
                onChange={(e) => setBusinessName(e.target.value)}
                placeholder="Your Business / Brand"
                className="mt-1.5 w-full rounded-xl border border-neutral-300 px-3.5 py-2.5 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-neutral-700">Contact Email</label>
              <input
                type="email"
                required
                value={contactEmail}
                onChange={(e) => setContactEmail(e.target.value)}
                placeholder="email@business.co.za"
                className="mt-1.5 w-full rounded-xl border border-neutral-300 px-3.5 py-2.5 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-neutral-700">WhatsApp / Phone</label>
              <input
                type="text"
                required
                value={contactPhone}
                onChange={(e) => setContactPhone(e.target.value)}
                placeholder="+27 82..."
                className="mt-1.5 w-full rounded-xl border border-neutral-300 px-3.5 py-2.5 text-sm"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-neutral-700 mb-2">
              Banner Option (1500 × 500 pixels)
            </label>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <button
                type="button"
                onClick={() => setMode('upload')}
                className={`rounded-xl border p-3.5 text-left text-xs font-semibold cursor-pointer ${
                  mode === 'upload'
                    ? 'border-neutral-950 bg-neutral-950 text-lime-400'
                    : 'border-neutral-300 bg-neutral-50 text-neutral-700'
                }`}
              >
                Submit Your Own 1500 × 500 Banner
              </button>
              <button
                type="button"
                onClick={() => setMode('design_request')}
                className={`rounded-xl border p-3.5 text-left text-xs font-semibold cursor-pointer ${
                  mode === 'design_request'
                    ? 'border-neutral-950 bg-neutral-950 text-lime-400'
                    : 'border-neutral-300 bg-neutral-50 text-neutral-700'
                }`}
              >
                Ask Admin to Design Your Banner
              </button>
            </div>
          </div>

          {mode === 'upload' ? (
            <div className="space-y-3">
              <label className="flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-dashed border-neutral-400 bg-neutral-50 py-4 text-xs font-semibold text-neutral-800 hover:border-neutral-950">
                <Upload className="h-4 w-4" />
                <span>Upload 1500 × 500 Banner Image (PNG / JPG)</span>
                <input type="file" accept="image/*" onChange={handleUpload} className="hidden" />
              </label>
              {bannerImage && (
                <div className="aspect-[3/1] overflow-hidden rounded-xl border border-neutral-200">
                  <img src={bannerImage} alt="Banner Preview" className="h-full w-full object-cover" />
                </div>
              )}
            </div>
          ) : (
            <div>
              <label className="block text-xs font-semibold text-neutral-700">
                Design Brief for Admin Team
              </label>
              <textarea
                required
                rows={4}
                value={designBrief}
                onChange={(e) => setDesignBrief(e.target.value)}
                placeholder="Describe your headline, brand colours, offer, contact number, and slogan..."
                className="mt-1.5 w-full rounded-xl border border-neutral-300 px-3.5 py-2.5 text-sm"
              />
            </div>
          )}

          <div className="flex flex-col gap-4 rounded-xl bg-neutral-50 p-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <label className="block text-xs font-semibold text-neutral-700">
                Duration (Weeks @ R50/week)
              </label>
              <input
                type="number"
                min="1"
                max="52"
                value={weeks}
                onChange={(e) => setWeeks(Math.max(1, Number(e.target.value) || 1))}
                className="mt-1 w-28 rounded-xl border border-neutral-300 bg-white px-3 py-2 font-mono text-sm"
              />
            </div>
            <div className="text-right">
              <p className="text-xs text-neutral-500">Total Advertising Fee</p>
              <p className="font-mono text-2xl font-extrabold text-neutral-950 tabular-nums">
                R{(weeks * 50).toFixed(2)}
              </p>
            </div>
          </div>

          {submitted ? (
            <div className="flex items-center gap-2 rounded-xl bg-lime-100 p-4 text-xs font-bold text-neutral-950">
              <CheckCircle2 className="h-5 w-5 text-lime-700" />
              <span>
                Your advertising request has been sent to the Admin Dashboard for activation.
              </span>
            </div>
          ) : (
            <button
              type="submit"
              className="w-full rounded-xl bg-neutral-950 py-3 text-xs font-bold text-lime-400 hover:bg-neutral-800 cursor-pointer"
            >
              Submit Advertising Request (R{(weeks * 50).toFixed(2)})
            </button>
          )}
        </form>

        <div className="lg:col-span-5 rounded-2xl border border-neutral-800 bg-neutral-950 p-6 text-white space-y-4 h-fit">
          <div className="flex items-center gap-2">
            <Megaphone className="h-5 w-5 text-lime-400" />
            <h2 className="font-display text-lg font-bold">Placement Specifications</h2>
          </div>
          <ul className="space-y-2.5 text-xs leading-relaxed text-neutral-300">
            <li>• Exact dimensions: 1500 × 500 px (3:1 widescreen ratio).</li>
            <li>• Positioned directly below the main Hero section for maximum visibility.</li>
            <li>• Flat rate of R50.00 per week.</li>
            <li>• Bring your own artwork or request custom design from the Admin desk.</li>
          </ul>
        </div>
      </div>
    </div>
  );
};
