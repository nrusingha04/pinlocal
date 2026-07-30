import React from 'react';
import { Search, SlidersHorizontal, ArrowUpDown, Globe, Store, Layers } from 'lucide-react';

const CATEGORIES = [
  'All',
  'IT & Tech',
  'Healthcare',
  'Finance & Banking',
  'Restaurants & Food',
  'Retail & Shopping',
  'Manufacturing',
  'Services',
  'Education'
];

export default function CategoryFilter({
  selectedCategory,
  onSelectCategory,
  searchTerm,
  onSearchTermChange,
  websiteFilter,
  onWebsiteFilterChange,
  websiteCounts,
  sortBy,
  onSortByChange,
  countsByCategory
}) {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8 space-y-4">
      
      {/* Website Filter Feature Bar (Prominent Dedicated Controls) */}
      <div className="glass-panel p-4 rounded-2xl border border-slate-800 flex flex-col lg:flex-row items-center justify-between gap-4">
        
        <div className="flex items-center space-x-2 text-slate-300">
          <Layers className="w-5 h-5 text-indigo-400" />
          <div>
            <span className="font-heading font-bold text-sm text-white block leading-none">
              Filter by Website Status
            </span>
            <span className="text-[11px] text-slate-400">
              Quickly find companies with or without websites
            </span>
          </div>
        </div>

        {/* Website Status Pills */}
        <div className="flex flex-wrap items-center gap-2 w-full lg:w-auto">
          
          {/* All */}
          <button
            onClick={() => onWebsiteFilterChange('all')}
            className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all flex items-center space-x-2 border ${
              websiteFilter === 'all'
                ? 'bg-indigo-600 text-white border-indigo-500 shadow-glow'
                : 'bg-slate-900/80 text-slate-400 border-slate-800 hover:text-white'
            }`}
          >
            <span>All Businesses</span>
            <span className={`px-2 py-0.5 text-[10px] rounded-md font-mono ${
              websiteFilter === 'all' ? 'bg-indigo-700 text-white' : 'bg-slate-800 text-slate-400'
            }`}>
              {websiteCounts?.total || 0}
            </span>
          </button>

          {/* Has Website */}
          <button
            onClick={() => onWebsiteFilterChange('has_website')}
            className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all flex items-center space-x-2 border ${
              websiteFilter === 'has_website'
                ? 'bg-purple-600 text-white border-purple-500 shadow-glow'
                : 'bg-slate-900/80 text-slate-400 border-slate-800 hover:text-white'
            }`}
          >
            <Globe className="w-3.5 h-3.5 text-purple-300" />
            <span>Has Website</span>
            <span className={`px-2 py-0.5 text-[10px] rounded-md font-mono ${
              websiteFilter === 'has_website' ? 'bg-purple-700 text-white' : 'bg-slate-800 text-slate-400'
            }`}>
              {websiteCounts?.hasWeb || 0}
            </span>
          </button>

          {/* NO WEBSITE Filter (Highlighted & Dedicated) */}
          <button
            onClick={() => onWebsiteFilterChange('no_website')}
            className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all flex items-center space-x-2 border ${
              websiteFilter === 'no_website'
                ? 'bg-gradient-to-r from-amber-600 to-rose-600 text-white border-amber-500 shadow-glow ring-2 ring-amber-500/30'
                : 'bg-slate-900/90 text-amber-300 border-amber-500/30 hover:border-amber-500/60 hover:bg-amber-500/10'
            }`}
          >
            <Store className="w-3.5 h-3.5 text-amber-300" />
            <span>No Website (Local Stores)</span>
            <span className={`px-2 py-0.5 text-[10px] font-bold rounded-md font-mono ${
              websiteFilter === 'no_website' ? 'bg-amber-800 text-white' : 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
            }`}>
              {websiteCounts?.noWeb || 0}
            </span>
          </button>

        </div>

      </div>

      {/* Top Filter Bar: Search Input & Sort Dropdown */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-4">
        
        {/* Local Keyword Filter Input */}
        <div className="relative w-full md:w-96">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => onSearchTermChange(e.target.value)}
            placeholder="Filter companies by name, address, phone..."
            className="w-full pl-10 pr-4 py-2.5 bg-slate-900/80 border border-slate-800 rounded-xl text-slate-200 placeholder-slate-500 text-xs sm:text-sm focus:outline-none focus:border-indigo-500 transition-all"
          />
        </div>

        {/* Sort Selector */}
        <div className="flex items-center space-x-2 w-full md:w-auto justify-end">
          <ArrowUpDown className="w-4 h-4 text-slate-400" />
          <span className="text-xs text-slate-400 font-medium">Sort by:</span>
          <select
            value={sortBy}
            onChange={(e) => onSortByChange(e.target.value)}
            className="bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-slate-200 text-xs font-semibold focus:outline-none focus:border-indigo-500 cursor-pointer"
          >
            <option value="rating">Highest Rating</option>
            <option value="reviews">Most Reviews</option>
            <option value="name">Company Name (A-Z)</option>
          </select>
        </div>

      </div>

      {/* Category Pills */}
      <div className="flex items-center space-x-2 overflow-x-auto pb-2 scrollbar-none">
        <SlidersHorizontal className="w-4 h-4 text-slate-500 flex-shrink-0 mr-1" />
        {CATEGORIES.map((cat) => {
          const count = countsByCategory[cat] || (cat === 'All' ? countsByCategory['total'] : 0);
          const isActive = selectedCategory === cat;
          return (
            <button
              key={cat}
              onClick={() => onSelectCategory(cat)}
              className={`px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all flex items-center space-x-1.5 border ${
                isActive
                  ? 'bg-indigo-600 text-white border-indigo-500 shadow-glow'
                  : 'bg-slate-900/60 text-slate-400 border-slate-800/80 hover:bg-slate-800/80 hover:text-slate-200'
              }`}
            >
              <span>{cat}</span>
              <span className={`px-1.5 py-0.5 text-[10px] rounded-md ${
                isActive ? 'bg-indigo-700 text-white' : 'bg-slate-800 text-slate-400'
              }`}>
                {count || 0}
              </span>
            </button>
          );
        })}
      </div>

    </div>
  );
}
