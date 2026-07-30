import React, { useState } from 'react';
import { Search, MapPin, Sparkles, X, ArrowRight } from 'lucide-react';

const QUICK_PINCODES = [
  { label: 'Bangalore', pin: '560001' },
  { label: 'Delhi CP', pin: '110001' },
  { label: 'Mumbai Fort', pin: '400001' },
  { label: 'Chennai', pin: '600001' },
  { label: 'Beverly Hills', pin: '90210' },
  { label: 'New York', pin: '10001' },
  { label: 'London', pin: 'SW1A 1AA' }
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
      
      {/* Hero Headline */}
      <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-xs font-semibold mb-4">
        <Sparkles className="w-3.5 h-3.5" />
        <span>Instant Google Maps Company Intelligence</span>
      </div>

      <h1 className="font-heading text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight mb-3">
        Find Companies & Details by <br className="hidden sm:inline" />
        <span className="bg-gradient-to-r from-indigo-400 via-purple-300 to-pink-400 bg-clip-text text-transparent">
          Pincode / Postcode
        </span>
      </h1>
      
      <p className="text-slate-400 text-sm sm:text-base max-w-2xl mx-auto mb-8 font-normal">
        Enter any pincode to fetch area geolocations, business phone numbers, websites, full addresses, opening hours, and direct Google Maps locations.
      </p>

      {/* Main Search Input Form */}
      <form onSubmit={handleSubmit} className="relative max-w-2xl mx-auto mb-6">
        <div className="relative flex items-center rounded-2xl bg-slate-900/90 border border-slate-800 p-2 shadow-glow-lg transition-all focus-within:border-indigo-500 focus-within:ring-2 focus-within:ring-indigo-500/20">
          <div className="pl-3 pr-2 text-indigo-400">
            <MapPin className="w-6 h-6 animate-pulse" />
          </div>

          <input
            type="text"
            value={inputVal}
            onChange={(e) => setInputVal(e.target.value)}
            placeholder="Enter Pincode or Postcode (e.g. 560001, 110001, 90210...)"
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
            className="flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-semibold text-sm rounded-xl transition-all shadow-md active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLoading ? (
              <>
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                <span>Fetching...</span>
              </>
            ) : (
              <>
                <span>Search</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </div>
      </form>

      {/* Quick Preset Chips */}
      <div className="flex flex-wrap items-center justify-center gap-2 max-w-2xl mx-auto">
        <span className="text-xs text-slate-500 font-medium mr-1">Popular Pincodes:</span>
        {QUICK_PINCODES.map((item) => (
          <button
            key={item.pin}
            onClick={() => handleChipClick(item.pin)}
            className={`px-3 py-1 rounded-full text-xs font-medium border transition-all ${
              currentPincode === item.pin
                ? 'bg-indigo-600/30 text-indigo-300 border-indigo-500'
                : 'bg-slate-900/60 text-slate-400 border-slate-800 hover:border-slate-700 hover:text-slate-200'
            }`}
          >
            {item.label} ({item.pin})
          </button>
        ))}
      </div>

    </div>
  );
}
