import React, { useState } from 'react';
import { Calendar, Check, CheckCircle2, Copy, MapPin, Plus, Search, Ticket, Upload, X } from 'lucide-react';
import { usePlatform } from '../context/PlatformContext';
import type { PlatformEvent, TicketPurchase } from '../types';

export const EventsView: React.FC = () => {
  const { state, currentUser, createEvent, purchaseTicket, verifyTicketByCode, setActiveSection } =
    usePlatform();

  const [showCreate, setShowCreate] = useState(false);
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [date, setDate] = useState('');
  const [venue, setVenue] = useState('');
  const [isFree, setIsFree] = useState(false);
  const [stdPrice, setStdPrice] = useState('150');
  const [vipPrice, setVipPrice] = useState('350');
  const [vvipPrice, setVvipPrice] = useState('650');
  const [bankName, setBankName] = useState('');
  const [accountHolder, setAccountHolder] = useState('');
  const [accountNumber, setAccountNumber] = useState('');
  const [branchCode, setBranchCode] = useState('');

  // Buy Ticket Modal
  const [buyEvent, setBuyEvent] = useState<PlatformEvent | null>(null);
  const [selectedTier, setSelectedTier] = useState<'Standard' | 'VIP' | 'VVIP' | 'Free'>('Standard');
  const [proofFileName, setProofFileName] = useState('');
  const [proofNote, setProofNote] = useState('');
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [issuedTicket, setIssuedTicket] = useState<TicketPurchase | null>(null);

  // Host 5-digit code lookup & verify
  const [lookupCode, setLookupCode] = useState('');
  const [lookupResult, setLookupResult] = useState<TicketPurchase | 'not_found' | null>(null);

  const handleCopy = async (label: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(label);
      setTimeout(() => setCopiedField(null), 1800);
    } catch {
      // Clipboard fallback ignored
    }
  };

  const handleCreateEvent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !description.trim() || !date || !venue.trim()) return;
    createEvent({
      name: name.trim(),
      description: description.trim(),
      date,
      venue: venue.trim(),
      image: '',
      isFree,
      ticketPrices: isFree
        ? { standard: 0, vip: null, vvip: null }
        : {
            standard: stdPrice ? Number(stdPrice) : null,
            vip: vipPrice ? Number(vipPrice) : null,
            vvip: vvipPrice ? Number(vvipPrice) : null,
          },
      bankDetails: {
        bankName: bankName.trim() || 'FNB South Africa',
        accountHolder: accountHolder.trim() || currentUser?.fullName || 'Event Host',
        accountNumber: accountNumber.trim() || '62000000000',
        branchCode: branchCode.trim() || '250655',
      },
    });
    setName('');
    setDescription('');
    setDate('');
    setVenue('');
    setShowCreate(false);
  };

  const handleProofFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setProofFileName(file.name);
    }
  };

  const handlePurchase = (e: React.FormEvent) => {
    e.preventDefault();
    if (!buyEvent) return;
    const pricePaid = buyEvent.isFree
      ? 0
      : selectedTier === 'Standard'
      ? buyEvent.ticketPrices.standard || 0
      : selectedTier === 'VIP'
      ? buyEvent.ticketPrices.vip || 0
      : buyEvent.ticketPrices.vvip || 0;

    if (!buyEvent.isFree && !proofFileName && !proofNote.trim()) {
      return;
    }

    const ticket = purchaseTicket({
      eventId: buyEvent.id,
      ticketType: buyEvent.isFree ? 'Free' : selectedTier,
      pricePaid,
      proofFileName: proofFileName || 'EFT-Confirmation',
      proofNote: proofNote.trim(),
    });
    if (ticket) {
      setIssuedTicket(ticket);
      setProofFileName('');
      setProofNote('');
    }
  };

  const handleLookup = (e: React.FormEvent) => {
    e.preventDefault();
    const match = state.tickets.find((t) => t.code5Digit === lookupCode.trim());
    setLookupResult(match || 'not_found');
  };

  const approvedEvents = state.events.filter((e) => e.status === 'approved');

  return (
    <div className="space-y-8 pb-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between border-b border-neutral-200 pb-5">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-lime-700">
            Event Hosting &amp; Ticketing
          </p>
          <h1 className="mt-1 font-display text-3xl font-extrabold text-neutral-950">
            Events, Passes &amp; Code Verification
          </h1>
          <p className="mt-1 text-sm text-neutral-600">
            Host free or tiered events (Standard, VIP, VVIP), collect EFT proof of payment, and verify 5-digit inbox tickets.
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            if (!currentUser) {
              setActiveSection('profile');
              return;
            }
            setShowCreate((v) => !v);
          }}
          className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-neutral-950 px-5 py-2.5 text-sm font-semibold text-white hover:bg-neutral-800 whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Plus className="h-4 w-4 text-lime-400" />
          <span>{showCreate ? 'Close Form' : 'Create Event'}</span>
        </button>
      </div>

      {/* Create Event Form */}
      {showCreate && (
        <form
          onSubmit={handleCreateEvent}
          className="rounded-2xl border border-neutral-200 bg-neutral-50 p-6 space-y-5"
        >
          <h2 className="font-display text-lg font-bold text-neutral-950">Host a New Event</h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div>
              <label className="block text-xs font-semibold text-neutral-700">Event Name</label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g., Pretoria Summer Tech Night"
                className="mt-1.5 w-full rounded-xl border border-neutral-300 bg-white px-3.5 py-2.5 text-sm focus:border-neutral-950 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-neutral-700">Event Date</label>
              <input
                type="date"
                required
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-neutral-300 bg-white px-3.5 py-2.5 text-sm focus:border-neutral-950 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-neutral-700">Venue / Location</label>
              <input
                type="text"
                required
                value={venue}
                onChange={(e) => setVenue(e.target.value)}
                placeholder="City / Venue name"
                className="mt-1.5 w-full rounded-xl border border-neutral-300 bg-white px-3.5 py-2.5 text-sm focus:border-neutral-950 focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-neutral-700">Description</label>
            <textarea
              required
              rows={2}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-neutral-300 bg-white px-3.5 py-2.5 text-sm focus:border-neutral-950 focus:outline-none"
            />
          </div>

          {/* Pricing Toggle */}
          <div className="space-y-3">
            <label className="inline-flex items-center gap-2 text-xs font-semibold text-neutral-900 cursor-pointer">
              <input
                type="checkbox"
                checked={isFree}
                onChange={(e) => setIsFree(e.target.checked)}
                className="h-4 w-4 accent-neutral-950"
              />
              <span>Free Event (No ticket fee)</span>
            </label>

            {!isFree && (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div>
                  <label className="block text-xs font-semibold text-neutral-700">Standard Ticket (ZAR)</label>
                  <input
                    type="number"
                    min="0"
                    value={stdPrice}
                    onChange={(e) => setStdPrice(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-neutral-300 bg-white px-3.5 py-2 font-mono text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-neutral-700">VIP Ticket (ZAR)</label>
                  <input
                    type="number"
                    min="0"
                    value={vipPrice}
                    onChange={(e) => setVipPrice(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-neutral-300 bg-white px-3.5 py-2 font-mono text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-neutral-700">VVIP Ticket (ZAR)</label>
                  <input
                    type="number"
                    min="0"
                    value={vvipPrice}
                    onChange={(e) => setVvipPrice(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-neutral-300 bg-white px-3.5 py-2 font-mono text-sm"
                  />
                </div>
              </div>
            )}
          </div>

          {/* Host Banking Details */}
          {!isFree && (
            <div className="rounded-xl border border-neutral-200 bg-white p-4 space-y-3">
              <p className="text-xs font-bold text-neutral-950">
                Host Banking Details (Shown to Buyers for Payment)
              </p>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-4">
                <input
                  type="text"
                  required
                  value={bankName}
                  onChange={(e) => setBankName(e.target.value)}
                  placeholder="Bank Name (e.g., FNB)"
                  className="rounded-xl border border-neutral-300 px-3 py-2 text-xs"
                />
                <input
                  type="text"
                  required
                  value={accountHolder}
                  onChange={(e) => setAccountHolder(e.target.value)}
                  placeholder="Account Holder Name"
                  className="rounded-xl border border-neutral-300 px-3 py-2 text-xs"
                />
                <input
                  type="text"
                  required
                  value={accountNumber}
                  onChange={(e) => setAccountNumber(e.target.value)}
                  placeholder="Account Number"
                  className="rounded-xl border border-neutral-300 px-3 py-2 font-mono text-xs"
                />
                <input
                  type="text"
                  required
                  value={branchCode}
                  onChange={(e) => setBranchCode(e.target.value)}
                  placeholder="Branch Code"
                  className="rounded-xl border border-neutral-300 px-3 py-2 font-mono text-xs"
                />
              </div>
            </div>
          )}

          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setShowCreate(false)}
              className="rounded-xl border border-neutral-300 bg-white px-4 py-2 text-xs font-semibold text-neutral-700 cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-xl bg-lime-400 px-5 py-2 text-xs font-bold text-neutral-950 hover:bg-lime-300 cursor-pointer"
            >
              Publish Event
            </button>
          </div>
        </form>
      )}

      {/* Host Ticket Code Lookup & Verification */}
      <div className="rounded-2xl border border-neutral-800 bg-neutral-950 p-6 text-white">
        <h2 className="font-display text-lg font-bold">
          Host Ticket Verification · 5-Digit Code Lookup
        </h2>
        <p className="mt-1 text-xs text-neutral-400">
          Enter a buyer&apos;s 5-digit ticket code to look up their proof of payment and verify/confirm their ticket.
        </p>
        <form onSubmit={handleLookup} className="mt-4 flex flex-col gap-3 sm:flex-row">
          <div className="relative flex-1">
            <Search className="absolute left-3.5 top-3 h-4 w-4 text-neutral-400" />
            <input
              type="text"
              maxLength={5}
              value={lookupCode}
              onChange={(e) => setLookupCode(e.target.value)}
              placeholder="Enter 5-digit code (e.g., 48291)"
              className="w-full rounded-xl border border-neutral-700 bg-neutral-900 py-2.5 pl-10 pr-4 font-mono text-sm text-white focus:border-lime-400 focus:outline-none"
            />
          </div>
          <button
            type="submit"
            className="rounded-xl bg-lime-400 px-5 py-2.5 text-xs font-bold text-neutral-950 hover:bg-lime-300 cursor-pointer"
          >
            Lookup Code
          </button>
        </form>

        {lookupResult === 'not_found' && (
          <p className="mt-3 text-xs text-amber-400">No ticket found matching that 5-digit code.</p>
        )}
        {lookupResult && lookupResult !== 'not_found' && (
          <div className="mt-4 flex flex-col justify-between gap-3 rounded-xl border border-neutral-800 bg-neutral-900 p-4 sm:flex-row sm:items-center">
            <div className="text-xs space-y-1">
              <p className="font-bold text-white">
                {lookupResult.buyerName} · {lookupResult.eventName} ({lookupResult.ticketType})
              </p>
              <p className="text-neutral-400">
                Code: <span className="font-mono text-lime-400">{lookupResult.code5Digit}</span> · Proof:{' '}
                {lookupResult.proofFileName || 'Free Pass'} · Status:{' '}
                {lookupResult.verified ? 'Verified & Confirmed' : 'Pending Verification'}
              </p>
            </div>
            {!lookupResult.verified && (
              <button
                type="button"
                onClick={() => {
                  const updated = verifyTicketByCode(lookupResult.code5Digit);
                  if (updated) setLookupResult(updated);
                }}
                className="inline-flex items-center gap-1.5 rounded-xl bg-lime-400 px-4 py-2 text-xs font-bold text-neutral-950 hover:bg-lime-300 cursor-pointer"
              >
                <CheckCircle2 className="h-4 w-4" />
                <span>Verify &amp; Confirm Ticket</span>
              </button>
            )}
          </div>
        )}
      </div>

      {/* Events List */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {approvedEvents.map((ev) => (
          <div
            key={ev.id}
            className="flex flex-col justify-between overflow-hidden rounded-2xl border border-neutral-200 bg-white"
          >
            <div>
              {ev.image ? (
                <div className="aspect-[16/9] bg-neutral-900">
                  <img
                    src={ev.image}
                    alt={ev.name}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                  />
                </div>
              ) : (
                <div className="flex aspect-[16/9] items-center justify-center bg-neutral-950 text-lime-400">
                  <Ticket className="h-10 w-10" />
                </div>
              )}

              <div className="p-6">
                <p className="text-xs font-medium text-neutral-500">
                  Hosted by {ev.hostName} · {ev.isFree ? 'Free Admission' : 'Paid Tickets'}
                </p>
                <h3 className="mt-1 font-display text-xl font-bold text-neutral-950">{ev.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-neutral-600">{ev.description}</p>

                <div className="mt-4 space-y-1 text-xs text-neutral-600">
                  <div className="flex items-center gap-2">
                    <Calendar className="h-3.5 w-3.5 text-neutral-400" />
                    <span>{ev.date}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="h-3.5 w-3.5 text-neutral-400" />
                    <span>{ev.venue}</span>
                  </div>
                </div>

                {!ev.isFree && (
                  <div className="mt-4 grid grid-cols-3 gap-2 text-center text-xs">
                    {ev.ticketPrices.standard !== null && (
                      <div className="rounded-xl border border-neutral-200 bg-neutral-50 p-2">
                        <p className="text-neutral-500">Standard</p>
                        <p className="font-mono font-bold text-neutral-950">R{ev.ticketPrices.standard}</p>
                      </div>
                    )}
                    {ev.ticketPrices.vip !== null && (
                      <div className="rounded-xl border border-neutral-200 bg-neutral-50 p-2">
                        <p className="text-neutral-500">VIP</p>
                        <p className="font-mono font-bold text-neutral-950">R{ev.ticketPrices.vip}</p>
                      </div>
                    )}
                    {ev.ticketPrices.vvip !== null && (
                      <div className="rounded-xl border border-neutral-200 bg-neutral-50 p-2">
                        <p className="text-neutral-500">VVIP</p>
                        <p className="font-mono font-bold text-neutral-950">R{ev.ticketPrices.vvip}</p>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>

            <div className="border-t border-neutral-100 p-4">
              <button
                type="button"
                onClick={() => {
                  if (!currentUser) {
                    setActiveSection('profile');
                    return;
                  }
                  setIssuedTicket(null);
                  setSelectedTier(ev.isFree ? 'Free' : 'Standard');
                  setBuyEvent(ev);
                }}
                className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-neutral-950 px-4 py-2.5 text-xs font-semibold text-lime-400 hover:bg-neutral-800 cursor-pointer"
              >
                <Ticket className="h-4 w-4" />
                <span>{ev.isFree ? 'Claim Free Ticket' : 'Buy Ticket & Submit Proof'}</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Ticket Purchase Modal */}
      {buyEvent && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm">
          <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-neutral-800 bg-neutral-950 p-6 text-white shadow-2xl">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-xl font-bold">{buyEvent.name}</h3>
              <button
                type="button"
                onClick={() => setBuyEvent(null)}
                className="flex h-9 w-9 items-center justify-center rounded-lg text-neutral-400 hover:bg-neutral-800 hover:text-white cursor-pointer"
                aria-label="Close ticket modal"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {issuedTicket ? (
              <div className="mt-5 space-y-4 rounded-xl border border-lime-400/50 bg-neutral-900 p-5 text-center">
                <CheckCircle2 className="mx-auto h-10 w-10 text-lime-400" />
                <h4 className="font-display text-lg font-bold">Ticket Sent to Your Inbox</h4>
                <p className="text-xs text-neutral-300">
                  Your unique 5-digit entry &amp; verification code:
                </p>
                <p className="font-mono text-3xl font-extrabold tracking-widest text-lime-400">
                  {issuedTicket.code5Digit}
                </p>
                <p className="text-xs text-neutral-400">
                  Tier: {issuedTicket.ticketType} · Status:{' '}
                  {issuedTicket.verified ? 'Confirmed' : 'Awaiting Host Verification'}
                </p>
                <div className="flex gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      setBuyEvent(null);
                      setActiveSection('inbox');
                    }}
                    className="flex-1 rounded-xl bg-lime-400 py-2.5 text-xs font-bold text-neutral-950 cursor-pointer"
                  >
                    Open Inbox
                  </button>
                  <button
                    type="button"
                    onClick={() => setBuyEvent(null)}
                    className="rounded-xl border border-neutral-700 px-4 py-2.5 text-xs font-semibold text-white cursor-pointer"
                  >
                    Done
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handlePurchase} className="mt-4 space-y-4">
                {!buyEvent.isFree && (
                  <>
                    <div>
                      <label className="block text-xs font-semibold text-neutral-300">
                        Select Ticket Type
                      </label>
                      <div className="mt-2 grid grid-cols-3 gap-2">
                        {(['Standard', 'VIP', 'VVIP'] as const).map((tier) => {
                          const price =
                            tier === 'Standard'
                              ? buyEvent.ticketPrices.standard
                              : tier === 'VIP'
                              ? buyEvent.ticketPrices.vip
                              : buyEvent.ticketPrices.vvip;
                          if (price === null) return null;
                          return (
                            <button
                              key={tier}
                              type="button"
                              onClick={() => setSelectedTier(tier)}
                              className={`rounded-xl border p-2.5 text-xs font-semibold cursor-pointer ${
                                selectedTier === tier
                                  ? 'border-lime-400 bg-lime-400 text-neutral-950'
                                  : 'border-neutral-700 bg-neutral-900 text-white'
                              }`}
                            >
                              {tier} · R{price}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Host Banking Details with Copy Buttons */}
                    <div className="rounded-xl border border-neutral-800 bg-neutral-900 p-4 space-y-2.5 text-xs">
                      <p className="font-bold text-lime-400">
                        Host Banking Details (EFT / Deposit)
                      </p>
                      <p className="text-neutral-300">Bank: {buyEvent.bankDetails.bankName}</p>

                      <div className="flex items-center justify-between gap-2 rounded-lg bg-neutral-950 px-3 py-2">
                        <div>
                          <span className="text-neutral-400">Account Holder: </span>
                          <span className="font-semibold text-white">
                            {buyEvent.bankDetails.accountHolder}
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={() =>
                            handleCopy('holder', buyEvent.bankDetails.accountHolder)
                          }
                          className="inline-flex items-center gap-1 rounded-md bg-neutral-800 px-2.5 py-1 text-[11px] font-semibold text-lime-400 hover:bg-neutral-700 cursor-pointer"
                        >
                          {copiedField === 'holder' ? (
                            <>
                              <Check className="h-3 w-3" />
                              <span>Copied</span>
                            </>
                          ) : (
                            <>
                              <Copy className="h-3 w-3" />
                              <span>Copy Name</span>
                            </>
                          )}
                        </button>
                      </div>

                      <div className="flex items-center justify-between gap-2 rounded-lg bg-neutral-950 px-3 py-2">
                        <div>
                          <span className="text-neutral-400">Account Number: </span>
                          <span className="font-mono font-semibold text-white">
                            {buyEvent.bankDetails.accountNumber}
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={() =>
                            handleCopy('number', buyEvent.bankDetails.accountNumber)
                          }
                          className="inline-flex items-center gap-1 rounded-md bg-neutral-800 px-2.5 py-1 text-[11px] font-semibold text-lime-400 hover:bg-neutral-700 cursor-pointer"
                        >
                          {copiedField === 'number' ? (
                            <>
                              <Check className="h-3 w-3" />
                              <span>Copied</span>
                            </>
                          ) : (
                            <>
                              <Copy className="h-3 w-3" />
                              <span>Copy Acc #</span>
                            </>
                          )}
                        </button>
                      </div>

                      <p className="text-neutral-400">
                        Branch Code: <span className="font-mono">{buyEvent.bankDetails.branchCode}</span>
                      </p>
                    </div>

                    {/* Proof of Payment */}
                    <div className="space-y-2">
                      <label className="block text-xs font-semibold text-neutral-300">
                        Submit Proof of Payment (Required Before Receiving Ticket)
                      </label>
                      <label className="flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-dashed border-neutral-700 bg-neutral-900 py-3 text-xs font-semibold text-neutral-200 hover:border-lime-400">
                        <Upload className="h-4 w-4 text-lime-400" />
                        <span>
                          {proofFileName ? `Selected: ${proofFileName}` : 'Upload Proof of Payment PDF/Image'}
                        </span>
                        <input type="file" onChange={handleProofFile} className="hidden" />
                      </label>
                      <input
                        type="text"
                        value={proofNote}
                        onChange={(e) => setProofNote(e.target.value)}
                        placeholder="Or enter EFT payment reference number..."
                        className="w-full rounded-xl border border-neutral-700 bg-neutral-900 px-3.5 py-2 text-xs text-white focus:border-lime-400 focus:outline-none"
                      />
                    </div>
                  </>
                )}

                <button
                  type="submit"
                  className="w-full rounded-xl bg-lime-400 py-3 text-xs font-bold text-neutral-950 hover:bg-lime-300 cursor-pointer"
                >
                  {buyEvent.isFree
                    ? 'Confirm Free Ticket & Receive 5-Digit Code'
                    : 'Submit Proof & Generate 5-Digit Ticket'}
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
