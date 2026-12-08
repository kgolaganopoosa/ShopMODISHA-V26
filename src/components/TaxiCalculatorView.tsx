import React, { useMemo, useState } from 'react';
import { Calculator, Download, Plus } from 'lucide-react';
import { LATEST_TAXI_FARES } from '../data/directories';
import { usePlatform } from '../context/PlatformContext';

export const TaxiCalculatorView: React.FC = () => {
  const { state, addTaxiTrip } = usePlatform();

  // Driver Fare Calculator state
  const [passengers, setPassengers] = useState('4');
  const [fare, setFare] = useState('22');
  const [cashTendered, setCashTendered] = useState('100');

  // Trip Earnings Logger
  const [routeName, setRouteName] = useState('Bree Rank ↔ Soweto');
  const [tripPassengers, setTripPassengers] = useState('15');
  const [tripFare, setTripFare] = useState('22');
  const [tripExpenses, setTripExpenses] = useState('50');
  const [tripDate, setTripDate] = useState(() => new Date().toISOString().slice(0, 10));

  const paxNum = Math.max(0, Number(passengers) || 0);
  const fareNum = Math.max(0, Number(fare) || 0);
  const cashNum = Math.max(0, Number(cashTendered) || 0);
  const totalDue = paxNum * fareNum;
  const changeDue = cashNum - totalDue;

  const todayStr = new Date().toISOString().slice(0, 10);

  const dailyTotals = useMemo(() => {
    const todays = state.taxiTrips.filter((t) => t.date === todayStr);
    const gross = todays.reduce((sum, t) => sum + t.totalEarned, 0);
    const expenses = todays.reduce((sum, t) => sum + t.expenses, 0);
    return {
      tripsCount: todays.length,
      gross,
      expenses,
      net: gross - expenses,
    };
  }, [state.taxiTrips, todayStr]);

  const handleLogTrip = (e: React.FormEvent) => {
    e.preventDefault();
    const p = Math.max(1, Number(tripPassengers) || 0);
    const f = Math.max(1, Number(tripFare) || 0);
    const exp = Math.max(0, Number(tripExpenses) || 0);
    addTaxiTrip({
      routeName: routeName.trim() || 'Local Route',
      passengers: p,
      farePerPassenger: f,
      totalEarned: p * f,
      expenses: exp,
      date: tripDate,
    });
  };

  const downloadReport = (period: 'daily' | 'weekly' | 'monthly') => {
    const now = new Date();
    const cutoffDays = period === 'daily' ? 1 : period === 'weekly' ? 7 : 30;
    const filtered = state.taxiTrips.filter((t) => {
      const diffMs = now.getTime() - new Date(t.date).getTime();
      const diffDays = diffMs / (1000 * 60 * 60 * 24);
      return diffDays <= cutoffDays;
    });

    const rows = [
      ['Date', 'Route', 'Passengers', 'Fare (ZAR)', 'Gross Earned (ZAR)', 'Expenses (ZAR)', 'Net (ZAR)'].join(','),
      ...filtered.map((t) =>
        [
          t.date,
          `"${t.routeName.replace(/"/g, '""')}"`,
          t.passengers,
          t.farePerPassenger.toFixed(2),
          t.totalEarned.toFixed(2),
          t.expenses.toFixed(2),
          (t.totalEarned - t.expenses).toFixed(2),
        ].join(',')
      ),
    ];

    const totalGross = filtered.reduce((s, t) => s + t.totalEarned, 0);
    const totalExp = filtered.reduce((s, t) => s + t.expenses, 0);
    rows.push('');
    rows.push(`Total Trips,${filtered.length}`);
    rows.push(`Total Gross (ZAR),${totalGross.toFixed(2)}`);
    rows.push(`Total Expenses (ZAR),${totalExp.toFixed(2)}`);
    rows.push(`Total Net (ZAR),${(totalGross - totalExp).toFixed(2)}`);

    const blob = new Blob([rows.join('\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `modisha-taxi-${period}-report-${todayStr}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-8 pb-8">
      <div className="border-b border-neutral-200 pb-5">
        <p className="text-xs font-semibold uppercase tracking-wider text-lime-700">
          Mobility Tools
        </p>
        <h1 className="mt-1 font-display text-3xl font-extrabold text-neutral-950">
          Taxi Fare Calculator &amp; Driver Earnings
        </h1>
        <p className="mt-1 text-sm text-neutral-600">
          Latest South African minibus taxi fares, rapid passenger change calculator, trip logger, and downloadable daily, weekly, and monthly reports.
        </p>
      </div>

      {/* Calculator + Daily Earnings Summary */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-neutral-800 bg-neutral-950 p-6 text-white">
          <div className="flex items-center gap-2">
            <Calculator className="h-5 w-5 text-lime-400" />
            <h2 className="font-display text-lg font-bold">Driver Fare &amp; Change Calculator</h2>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div>
              <label className="block text-xs text-neutral-400">Passengers</label>
              <input
                type="number"
                min="1"
                value={passengers}
                onChange={(e) => setPassengers(e.target.value)}
                className="mt-1 w-full rounded-xl border border-neutral-700 bg-neutral-900 px-3 py-2.5 font-mono text-base text-white focus:border-lime-400 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs text-neutral-400">Fare / Person (R)</label>
              <input
                type="number"
                min="1"
                value={fare}
                onChange={(e) => setFare(e.target.value)}
                className="mt-1 w-full rounded-xl border border-neutral-700 bg-neutral-900 px-3 py-2.5 font-mono text-base text-white focus:border-lime-400 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs text-neutral-400">Cash Handed (R)</label>
              <input
                type="number"
                min="0"
                value={cashTendered}
                onChange={(e) => setCashTendered(e.target.value)}
                className="mt-1 w-full rounded-xl border border-neutral-700 bg-neutral-900 px-3 py-2.5 font-mono text-base text-white focus:border-lime-400 focus:outline-none"
              />
            </div>
          </div>

          <div className="mt-5 grid grid-cols-2 gap-4 rounded-xl border border-neutral-800 bg-neutral-900 p-4">
            <div>
              <p className="text-xs text-neutral-400">Total Fare Due</p>
              <p className="mt-1 font-mono text-2xl font-extrabold text-white tabular-nums">
                R{totalDue.toFixed(2)}
              </p>
            </div>
            <div>
              <p className="text-xs text-neutral-400">
                {changeDue >= 0 ? 'Change to Give' : 'Shortfall'}
              </p>
              <p
                className={`mt-1 font-mono text-2xl font-extrabold tabular-nums ${
                  changeDue >= 0 ? 'text-lime-400' : 'text-amber-400'
                }`}
              >
                R{Math.abs(changeDue).toFixed(2)}
              </p>
            </div>
          </div>
        </div>

        {/* Daily Earnings & Reports */}
        <div className="rounded-2xl border border-neutral-200 bg-white p-6 flex flex-col justify-between">
          <div>
            <h2 className="font-display text-lg font-bold text-neutral-950">
              Today&apos;s Earnings Summary ({todayStr})
            </h2>
            <div className="mt-4 grid grid-cols-3 gap-3">
              <div className="rounded-xl border border-neutral-200 bg-neutral-50 p-3.5">
                <p className="text-xs text-neutral-500">Gross Trips</p>
                <p className="mt-1 font-mono text-xl font-extrabold text-neutral-950 tabular-nums">
                  R{dailyTotals.gross.toFixed(2)}
                </p>
              </div>
              <div className="rounded-xl border border-neutral-200 bg-neutral-50 p-3.5">
                <p className="text-xs text-neutral-500">Fuel / Rank</p>
                <p className="mt-1 font-mono text-xl font-extrabold text-neutral-950 tabular-nums">
                  R{dailyTotals.expenses.toFixed(2)}
                </p>
              </div>
              <div className="rounded-xl border border-neutral-950 bg-neutral-950 p-3.5 text-white">
                <p className="text-xs text-neutral-400">Net Daily</p>
                <p className="mt-1 font-mono text-xl font-extrabold text-lime-400 tabular-nums">
                  R{dailyTotals.net.toFixed(2)}
                </p>
              </div>
            </div>
          </div>

          <div className="mt-6 border-t border-neutral-100 pt-4">
            <p className="text-xs font-semibold text-neutral-700 mb-2.5">
              Download Earnings Reports (CSV)
            </p>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => downloadReport('daily')}
                className="inline-flex items-center gap-1.5 rounded-xl bg-neutral-950 px-3.5 py-2 text-xs font-semibold text-lime-400 hover:bg-neutral-800 cursor-pointer"
              >
                <Download className="h-3.5 w-3.5" />
                <span>Daily Report</span>
              </button>
              <button
                type="button"
                onClick={() => downloadReport('weekly')}
                className="inline-flex items-center gap-1.5 rounded-xl border border-neutral-950 px-3.5 py-2 text-xs font-semibold text-neutral-950 hover:bg-neutral-100 cursor-pointer"
              >
                <Download className="h-3.5 w-3.5" />
                <span>Weekly Report</span>
              </button>
              <button
                type="button"
                onClick={() => downloadReport('monthly')}
                className="inline-flex items-center gap-1.5 rounded-xl border border-neutral-950 px-3.5 py-2 text-xs font-semibold text-neutral-950 hover:bg-neutral-100 cursor-pointer"
              >
                <Download className="h-3.5 w-3.5" />
                <span>Monthly Report</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Log Earnings Per Trip */}
      <form
        onSubmit={handleLogTrip}
        className="rounded-2xl border border-neutral-200 bg-neutral-50 p-6 space-y-4"
      >
        <h2 className="font-display text-lg font-bold text-neutral-950">
          Log Earnings Per Trip
        </h2>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-5">
          <input
            type="text"
            required
            value={routeName}
            onChange={(e) => setRouteName(e.target.value)}
            placeholder="Route"
            className="sm:col-span-2 rounded-xl border border-neutral-300 bg-white px-3.5 py-2.5 text-sm"
          />
          <input
            type="number"
            min="1"
            required
            value={tripPassengers}
            onChange={(e) => setTripPassengers(e.target.value)}
            placeholder="Passengers"
            className="rounded-xl border border-neutral-300 bg-white px-3.5 py-2.5 font-mono text-sm"
          />
          <input
            type="number"
            min="1"
            required
            value={tripFare}
            onChange={(e) => setTripFare(e.target.value)}
            placeholder="Fare (R)"
            className="rounded-xl border border-neutral-300 bg-white px-3.5 py-2.5 font-mono text-sm"
          />
          <input
            type="number"
            min="0"
            value={tripExpenses}
            onChange={(e) => setTripExpenses(e.target.value)}
            placeholder="Expenses (R)"
            className="rounded-xl border border-neutral-300 bg-white px-3.5 py-2.5 font-mono text-sm"
          />
        </div>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xs">
            <label className="font-semibold text-neutral-700">Trip Date:</label>
            <input
              type="date"
              value={tripDate}
              onChange={(e) => setTripDate(e.target.value)}
              className="rounded-xl border border-neutral-300 bg-white px-3 py-1.5 text-xs"
            />
          </div>
          <button
            type="submit"
            className="inline-flex items-center gap-2 rounded-xl bg-lime-400 px-5 py-2.5 text-xs font-bold text-neutral-950 hover:bg-lime-300 cursor-pointer"
          >
            <Plus className="h-4 w-4" />
            <span>Add Trip Earnings</span>
          </button>
        </div>
      </form>

      {/* Latest Taxi Fares Table */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-neutral-200 bg-white p-6">
          <h2 className="font-display text-lg font-bold text-neutral-950">
            Latest South African Taxi Fares
          </h2>
          <div className="mt-4 divide-y divide-neutral-100">
            {LATEST_TAXI_FARES.map((item) => (
              <div key={item.id} className="flex items-center justify-between gap-4 py-3">
                <div>
                  <p className="text-sm font-semibold text-neutral-950">{item.route}</p>
                  <p className="text-xs text-neutral-500">
                    {item.region} · {item.distanceNote}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setFare(String(item.fare))}
                  className="shrink-0 rounded-lg bg-neutral-950 px-3 py-1.5 font-mono text-xs font-bold text-lime-400 hover:bg-neutral-800 cursor-pointer tabular-nums"
                  title="Load fare into calculator"
                >
                  R{item.fare.toFixed(2)}
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-neutral-200 bg-white p-6">
          <h2 className="font-display text-lg font-bold text-neutral-950">
            Logged Trip History ({state.taxiTrips.length})
          </h2>
          <div className="mt-4 divide-y divide-neutral-100">
            {state.taxiTrips.slice(0, 8).map((t) => (
              <div key={t.id} className="flex items-center justify-between gap-4 py-3 text-xs">
                <div>
                  <p className="font-bold text-neutral-950">{t.routeName}</p>
                  <p className="text-neutral-500">
                    {t.date} · {t.passengers} pax × R{t.farePerPassenger} · Exp R{t.expenses}
                  </p>
                </div>
                <span className="font-mono text-sm font-bold text-neutral-950 tabular-nums">
                  +R{(t.totalEarned - t.expenses).toFixed(2)}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
