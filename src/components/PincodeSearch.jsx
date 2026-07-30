import React, { useState } from 'react';
import { Search, MapPin, Sparkles, X, ArrowRight, Radar } from 'lucide-react';

const QUICK_PINCODES = [
  { label: 'Bangalore Central', pin: '560001' },
  { label: 'Delhi CP', pin: '110001' },
  { label: 'Mumbai Fort', pin: '400001' },
  { label: 'Chennai Central', pin: '600001' },
  { label: 'Hyderabad HITEC', pin: '500081' },
  { label: 'New York', pin: '10001' }
];

export default function PincodeSearch({ onSearch, isLoading, currentPincode }) {
  const [inputVal, setInputVal] = useState(currentPincode || '');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (inputVal.trim()) {
      onSearch(inputVal.trim());
    }
  };

  const handleChipClick = (pin) => {
    setInputVal(pin);
    onSearch(pin);
  };

  return (
    <div className="relative z-20 max-w-4xl mx-auto text-center pt-8 pb-4 px-4">
      
      {/* Hero Badge */}
      <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/25 text-indigo-300 text-xs font-bold mb-4 shadow-sm">
        <Radar className="w-4 h-4 text-indigo-400 animate-pulse" />
        <span>Instant Local Business & Lead Discovery Engine</span>
      </div>

      <h1 className="font-heading text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight mb-3">
        Radar Companies & Leads by <br className="hidden sm:inline" />
        <span className="bg-gradient-to-r from-indigo-400 via-purple-300 to-pink-400 bg-clip-text text-transparent">
          Pincode / Postal Code
        </span>
      </h1>
      
      <p className="text-slate-400 text-sm sm:text-base max-w-2xl mx-auto mb-8 font-normal leading-relaxed">
        Search any area pincode to instantly uncover verified local companies, phone contacts, official websites, ratings, physical addresses, and map coordinates.
      </p>

      {/* Search Input Box */}
      <form onSubmit={handleSubmit} className="relative max-w-2xl mx-auto mb-6">
        <div className="relative flex items-center rounded-2xl bg-slate-900/90 border border-slate-700/80 p-2 shadow-2xl transition-all focus-within:border-indigo-500 focus-within:ring-4 focus-within:ring-indigo-500/20">
          <div className="pl-3 pr-2 text-indigo-400">
            <MapPin className="w-6 h-6 animate-bounce" />
          </div>

          <input
            type="text"
            value={inputVal}
            onChange={(e) => setInputVal(e.target.value)}
            placeholder="Enter Pincode (e.g. 560001, 110001, 400001...)"
            className="w-full bg-transparent text-white placeholder-slate-500 text-base sm:text-lg font-medium focus:outline-none px-2 py-2"
          />

          {inputVal && (
            <button
              type="button"
              onClick={() => setInputVal('')}
              className="p-2 text-slate-500 hover:text-slate-300 rounded-lg"
            >
              <X className="w-4 h-4" />
            </button>
          )}

          <button
            type="submit"
            disabled={isLoading || !inputVal.trim()}
            className="flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-indigo-600 via-indigo-500 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-bold text-sm rounded-xl transition-all shadow-glow active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLoading ? (
              <>
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                <span>Scanning...</span>
              </>
            ) : (
              <>
                <span>Scan Area</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </div>
      </form>

      {/* Quick Pincode Chips */}
      <div className="flex flex-wrap items-center justify-center gap-2 max-w-2xl mx-auto">
        <span className="text-xs text-slate-500 font-semibold mr-1">Top Hubs:</span>
        {QUICK_PINCODES.map((item) => (
          <button
            key={item.pin}
            onClick={() => handleChipClick(item.pin)}
            className={`px-3 py-1 rounded-full text-xs font-semibold border transition-all ${
              currentPincode === item.pin
                ? 'bg-indigo-600/30 text-indigo-300 border-indigo-500/80 shadow-glow'
                : 'bg-slate-900/80 text-slate-400 border-slate-800 hover:border-slate-700 hover:text-slate-200'
            }`}
          >
            {item.label} ({item.pin})
          </button>
        ))}
      </div>

    </div>
  );
}
