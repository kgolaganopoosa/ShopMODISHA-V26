import React, { useState } from 'react';
import { Building2, Coins, LogOut, ShieldCheck, UserCheck, UserPlus, Wallet } from 'lucide-react';
import { usePlatform } from '../context/PlatformContext';
import type { AccountRole } from '../types';

export const ProfileView: React.FC = () => {
  const { state, currentUser, signIn, switchAccount, signOut, registerAccount, setActiveSection } =
    usePlatform();

  const [authTab, setAuthTab] = useState<'register' | 'signin'>('register');
  const [role, setRole] = useState<AccountRole>('user');

  // Sign-in state
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [authMessage, setAuthMessage] = useState<string | null>(null);

  // User & Runner fields
  const [title, setTitle] = useState('Ms');
  const [fullName, setFullName] = useState('');
  const [address, setAddress] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [community, setCommunity] = useState('');
  const [password, setPassword] = useState('');

  // Business fields
  const [businessName, setBusinessName] = useState('');
  const [regNumber, setRegNumber] = useState('');
  const [openingHours, setOpeningHours] = useState('');
  const [industry, setIndustry] = useState('');
  const [foundersManagers, setFoundersManagers] = useState('');
  const [startYear, setStartYear] = useState('');
  const [businessAddress, setBusinessAddress] = useState('');

  const handleSignIn = (e: React.FormEvent) => {
    e.preventDefault();
    const res = signIn(loginEmail, loginPassword);
    if (!res.ok) {
      setAuthMessage(res.error || 'Sign in failed.');
    } else {
      setAuthMessage(null);
      setLoginEmail('');
      setLoginPassword('');
    }
  };

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    if (role === 'business') {
      if (
        !businessName.trim() ||
        !regNumber.trim() ||
        !openingHours.trim() ||
        !industry.trim() ||
        !foundersManagers.trim() ||
        !startYear.trim() ||
        !businessAddress.trim() ||
        !email.trim() ||
        !password.trim()
      ) {
        setAuthMessage('Please complete all required business registration fields.');
        return;
      }
      const res = registerAccount({
        role: 'business',
        fullName: foundersManagers.trim(),
        address: businessAddress.trim(),
        email: email.trim(),
        phone: phone.trim() || '+27 00 000 0000',
        community: community.trim() || 'South Africa',
        password,
        businessName: businessName.trim(),
        regNumber: regNumber.trim(),
        openingHours: openingHours.trim(),
        industry: industry.trim(),
        foundersManagers: foundersManagers.trim(),
        startYear: startYear.trim(),
        businessAddress: businessAddress.trim(),
      });
      setAuthMessage(res.message);
      return;
    }

    if (
      !fullName.trim() ||
      !address.trim() ||
      !email.trim() ||
      !phone.trim() ||
      !community.trim() ||
      !title.trim() ||
      !password.trim()
    ) {
      setAuthMessage('Please fill in every required field.');
      return;
    }

    const res = registerAccount({
      role,
      title: title.trim(),
      fullName: fullName.trim(),
      address: address.trim(),
      email: email.trim(),
      phone: phone.trim(),
      community: community.trim(),
      password,
    });
    setAuthMessage(res.message);
  };

  return (
    <div className="space-y-8 pb-8">
      <div className="border-b border-neutral-200 pb-5">
        <p className="text-xs font-semibold uppercase tracking-wider text-lime-700">
          Account &amp; Wallet
        </p>
        <h1 className="mt-1 font-display text-3xl font-extrabold text-neutral-950">
          Profile &amp; Account Registration
        </h1>
        <p className="mt-1 text-sm text-neutral-600">
          Manage your Shop MODISHA profile, register as a User, Errand Runner, or Business, and track your MODISHA Coin wallet.
        </p>
      </div>

      {/* Quick Role Switcher for immediate exploration */}
      <div className="rounded-2xl border border-neutral-200 bg-neutral-50 p-5">
        <p className="text-xs font-bold uppercase tracking-wider text-neutral-600">
          Active Member Session Switcher
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          {state.accounts.map((acc) => (
            <button
              key={acc.id}
              type="button"
              onClick={() => switchAccount(acc.id)}
              className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                currentUser?.id === acc.id
                  ? 'bg-neutral-950 text-lime-400'
                  : 'border border-neutral-300 bg-white text-neutral-800 hover:border-neutral-950'
              }`}
            >
              {acc.role === 'business' ? acc.businessName : acc.fullName} ({acc.role})
            </button>
          ))}
        </div>
      </div>

      {/* Logged In Profile Overview */}
      {currentUser && (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7 rounded-2xl border border-neutral-200 bg-white p-6 space-y-4">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-lime-700">
                  Signed In · {currentUser.role} · {currentUser.status}
                </p>
                <h2 className="mt-1 font-display text-2xl font-bold text-neutral-950">
                  {currentUser.role === 'business'
                    ? currentUser.businessName
                    : `${currentUser.title ? `${currentUser.title} ` : ''}${currentUser.fullName}`}
                </h2>
              </div>
              <button
                type="button"
                onClick={signOut}
                className="inline-flex items-center gap-1.5 rounded-xl border border-neutral-300 px-3.5 py-2 text-xs font-semibold text-neutral-800 hover:bg-neutral-100 cursor-pointer"
              >
                <LogOut className="h-3.5 w-3.5" />
                <span>Sign Out</span>
              </button>
            </div>

            {currentUser.role === 'business' ? (
              <div className="grid grid-cols-1 gap-3 border-t border-neutral-100 pt-4 text-sm sm:grid-cols-2">
                <p><span className="text-neutral-500">Registration #:</span> {currentUser.regNumber}</p>
                <p><span className="text-neutral-500">Industry:</span> {currentUser.industry}</p>
                <p><span className="text-neutral-500">Opening Hours:</span> {currentUser.openingHours}</p>
                <p><span className="text-neutral-500">Start Year:</span> {currentUser.startYear}</p>
                <p className="sm:col-span-2"><span className="text-neutral-500">Founders &amp; Managers:</span> {currentUser.foundersManagers}</p>
                <p className="sm:col-span-2"><span className="text-neutral-500">Business Address:</span> {currentUser.businessAddress}</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-3 border-t border-neutral-100 pt-4 text-sm sm:grid-cols-2">
                <p><span className="text-neutral-500">Email:</span> {currentUser.email}</p>
                <p><span className="text-neutral-500">WhatsApp / Cell:</span> {currentUser.phone}</p>
                <p><span className="text-neutral-500">Community:</span> {currentUser.community}</p>
                <p><span className="text-neutral-500">Address:</span> {currentUser.address}</p>
              </div>
            )}
          </div>

          {/* Wallet & MODISHA Coin Card */}
          <div className="lg:col-span-5 rounded-2xl border border-neutral-800 bg-neutral-950 p-6 text-white flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-wider text-lime-400">
                  Wallet &amp; MODISHA Coin
                </span>
                <Wallet className="h-5 w-5 text-lime-400" />
              </div>
              <div className="mt-4 grid grid-cols-2 gap-3">
                <div className="rounded-xl border border-neutral-800 bg-neutral-900 p-4">
                  <p className="text-xs text-neutral-400">Balance</p>
                  <p className="mt-1 font-mono text-2xl font-extrabold text-lime-400 tabular-nums">
                    R{currentUser.walletBalance.toFixed(2)}
                  </p>
                </div>
                <div className="rounded-xl border border-neutral-800 bg-neutral-900 p-4">
                  <p className="text-xs text-neutral-400">MODISHA Coin</p>
                  <p className="mt-1 flex items-center gap-1.5 font-mono text-2xl font-extrabold text-white tabular-nums">
                    <Coins className="h-5 w-5 text-lime-400" />
                    {currentUser.modishaCoins}
                  </p>
                </div>
              </div>
              <p className="mt-4 text-xs leading-relaxed text-neutral-300">
                Earn R1.00 and 1 MODISHA Coin in your wallet every time an errand task you posted is completed by a runner and approved by the administrator.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setActiveSection('errands')}
              className="mt-5 w-full rounded-xl bg-lime-400 py-2.5 text-xs font-bold text-neutral-950 hover:bg-lime-300 cursor-pointer"
            >
              Go to Errand Running
            </button>
          </div>
        </div>
      )}

      {/* Registration / Sign In Tabs */}
      <div className="rounded-2xl border border-neutral-200 bg-white p-6">
        <div className="flex flex-wrap items-center gap-2 border-b border-neutral-200 pb-4">
          <button
            type="button"
            onClick={() => {
              setAuthTab('register');
              setAuthMessage(null);
            }}
            className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-bold cursor-pointer ${
              authTab === 'register'
                ? 'bg-neutral-950 text-lime-400'
                : 'border border-neutral-300 bg-white text-neutral-700'
            }`}
          >
            <UserPlus className="h-4 w-4" />
            <span>Register New Account</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setAuthTab('signin');
              setAuthMessage(null);
            }}
            className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-bold cursor-pointer ${
              authTab === 'signin'
                ? 'bg-neutral-950 text-lime-400'
                : 'border border-neutral-300 bg-white text-neutral-700'
            }`}
          >
            <UserCheck className="h-4 w-4" />
            <span>Sign In</span>
          </button>
        </div>

        {authMessage && (
          <div className="mt-4 rounded-xl border border-lime-500 bg-lime-50 px-4 py-3 text-xs font-semibold text-neutral-950">
            {authMessage}
          </div>
        )}

        {authTab === 'signin' ? (
          <form onSubmit={handleSignIn} className="mt-5 max-w-md space-y-4">
            <div>
              <label className="block text-xs font-semibold text-neutral-700">Email Address</label>
              <input
                type="email"
                required
                value={loginEmail}
                onChange={(e) => setLoginEmail(e.target.value)}
                placeholder="you@example.co.za"
                className="mt-1.5 w-full rounded-xl border border-neutral-300 px-3.5 py-2.5 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-neutral-700">Password</label>
              <input
                type="password"
                required
                value={loginPassword}
                onChange={(e) => setLoginPassword(e.target.value)}
                placeholder="••••••••"
                className="mt-1.5 w-full rounded-xl border border-neutral-300 px-3.5 py-2.5 text-sm"
              />
            </div>
            <button
              type="submit"
              className="rounded-xl bg-neutral-950 px-6 py-2.5 text-xs font-bold text-lime-400 hover:bg-neutral-800 cursor-pointer"
            >
              Sign In
            </button>
          </form>
        ) : (
          <form onSubmit={handleRegister} className="mt-5 space-y-5">
            <div>
              <label className="block text-xs font-semibold text-neutral-700 mb-2">
                Select Account Type
              </label>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                {(
                  [
                    { id: 'user', label: 'User (Customer)', icon: <UserCheck className="h-4 w-4" /> },
                    { id: 'runner', label: 'Errand Runner', icon: <ShieldCheck className="h-4 w-4" /> },
                    { id: 'business', label: 'Business', icon: <Building2 className="h-4 w-4" /> },
                  ] as const
                ).map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setRole(item.id)}
                    className={`flex items-center justify-center gap-2 rounded-xl border p-3 text-xs font-bold cursor-pointer ${
                      role === item.id
                        ? 'border-neutral-950 bg-neutral-950 text-lime-400'
                        : 'border-neutral-300 bg-neutral-50 text-neutral-800'
                    }`}
                  >
                    {item.icon}
                    <span>{item.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {role === 'business' ? (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                <div>
                  <label className="block text-xs font-semibold text-neutral-700">Business Name *</label>
                  <input
                    type="text"
                    required
                    value={businessName}
                    onChange={(e) => setBusinessName(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-neutral-300 px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-neutral-700">Registration Number *</label>
                  <input
                    type="text"
                    required
                    value={regNumber}
                    onChange={(e) => setRegNumber(e.target.value)}
                    placeholder="e.g., 2024/123456/07"
                    className="mt-1 w-full rounded-xl border border-neutral-300 px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-neutral-700">Business Opening Hours *</label>
                  <input
                    type="text"
                    required
                    value={openingHours}
                    onChange={(e) => setOpeningHours(e.target.value)}
                    placeholder="e.g., Mon–Sat 08:00–17:00"
                    className="mt-1 w-full rounded-xl border border-neutral-300 px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-neutral-700">Business Industry *</label>
                  <input
                    type="text"
                    required
                    value={industry}
                    onChange={(e) => setIndustry(e.target.value)}
                    placeholder="e.g., Retail, Food, Tech"
                    className="mt-1 w-full rounded-xl border border-neutral-300 px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-neutral-700">Founders&apos; &amp; Managers&apos; Names *</label>
                  <input
                    type="text"
                    required
                    value={foundersManagers}
                    onChange={(e) => setFoundersManagers(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-neutral-300 px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-neutral-700">Business Start Year *</label>
                  <input
                    type="text"
                    required
                    value={startYear}
                    onChange={(e) => setStartYear(e.target.value)}
                    placeholder="e.g., 2023"
                    className="mt-1 w-full rounded-xl border border-neutral-300 px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-neutral-700">Business Address or Location Link *</label>
                  <input
                    type="text"
                    required
                    value={businessAddress}
                    onChange={(e) => setBusinessAddress(e.target.value)}
                    placeholder="Street address or Google Maps link"
                    className="mt-1 w-full rounded-xl border border-neutral-300 px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-neutral-700">Business Email *</label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-neutral-300 px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-neutral-700">WhatsApp / Cell Number</label>
                  <input
                    type="text"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+27 82..."
                    className="mt-1 w-full rounded-xl border border-neutral-300 px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-neutral-700">Account Password *</label>
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-neutral-300 px-3.5 py-2.5 text-sm"
                  />
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                <div>
                  <label className="block text-xs font-semibold text-neutral-700">Title *</label>
                  <select
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-neutral-300 bg-white px-3.5 py-2.5 text-sm"
                  >
                    <option value="Mr">Mr</option>
                    <option value="Ms">Ms</option>
                    <option value="Mrs">Mrs</option>
                    <option value="Dr">Dr</option>
                    <option value="Prof">Prof</option>
                    <option value="Mx">Mx</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-neutral-700">Full Names *</label>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-neutral-300 px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-neutral-700">Email Address *</label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-neutral-300 px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-neutral-700">WhatsApp / Cell Number *</label>
                  <input
                    type="text"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+27 82..."
                    className="mt-1 w-full rounded-xl border border-neutral-300 px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-neutral-700">Community Residence *</label>
                  <input
                    type="text"
                    required
                    value={community}
                    onChange={(e) => setCommunity(e.target.value)}
                    placeholder="e.g., Soweto, Khayelitsha, Umlazi"
                    className="mt-1 w-full rounded-xl border border-neutral-300 px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-neutral-700">Password *</label>
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-neutral-300 px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div className="sm:col-span-2 lg:col-span-3">
                  <label className="block text-xs font-semibold text-neutral-700">
                    Physical Address and/or Location Link *
                  </label>
                  <input
                    type="text"
                    required
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="Street address or Google Maps link"
                    className="mt-1 w-full rounded-xl border border-neutral-300 px-3.5 py-2.5 text-sm"
                  />
                </div>
              </div>
            )}

            <button
              type="submit"
              className="rounded-xl bg-lime-400 px-6 py-3 text-xs font-bold text-neutral-950 hover:bg-lime-300 cursor-pointer"
            >
              Create {role === 'business' ? 'Business' : role === 'runner' ? 'Errand Runner' : 'User'} Account
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
