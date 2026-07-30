import React, { useMemo } from 'react';
import { MapPin, Globe, Compass, Building, CheckCircle2, Navigation, Star, Percent, BarChart3 } from 'lucide-react';

export default function AreaOverview({ areaInfo, companies = [], viewMode, setViewMode }) {
  if (!areaInfo) return null;

  // Calculate intelligent stats for area summary
  const stats = useMemo(() => {
    if (!companies.length) return { websitePct: 0, avgRating: '0.0', topCategory: 'N/A' };

    const withWebsite = companies.filter(c => c.website && c.website !== '#').length;
    const websitePct = Math.round((withWebsite / companies.length) * 100);

    const ratingsSum = companies.reduce((acc, c) => acc + (parseFloat(c.rating) || 0), 0);
    const avgRating = (ratingsSum / companies.length).toFixed(1);

    // Calculate category distribution
    const catCounts = {};
    companies.forEach(c => {
      catCounts[c.category] = (catCounts[c.category] || 0) + 1;
    });
    const sortedCats = Object.entries(catCounts).sort((a, b) => b[1] - a[1]);
    const topCategory = sortedCats[0] ? sortedCats[0][0] : 'N/A';

    return { websitePct, avgRating, topCategory };
  }, [companies]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-6">
      <div className="glass-panel rounded-3xl p-6 relative overflow-hidden">
        
        {/* Background Decorative Mesh Blur */}
        <div className="absolute top-0 right-0 -mt-8 -mr-8 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none"></div>

        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 relative z-10">
          
          {/* Area & Location Information */}
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-3 py-1 bg-indigo-500/20 text-indigo-300 font-mono font-bold text-xs sm:text-sm rounded-xl border border-indigo-500/30 flex items-center gap-1.5 shadow-sm">
                <MapPin className="w-4 h-4 text-indigo-400" />
                PIN: {areaInfo.postalCode}
              </span>

              <span className="px-2.5 py-1 bg-slate-900/80 text-slate-300 text-xs font-medium rounded-xl border border-slate-800 flex items-center gap-1">
                <Globe className="w-3.5 h-3.5 text-slate-400" />
                {areaInfo.country || 'Global'}
              </span>

              <span className="px-2.5 py-1 bg-emerald-500/10 text-emerald-400 text-xs font-medium rounded-xl border border-emerald-500/20 flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                Source: {areaInfo.source === 'google' ? 'Google Maps API' : 'Geographic Engine'}
              </span>
            </div>

            <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              {areaInfo.area || areaInfo.city}, <span className="text-slate-400 font-medium">{areaInfo.city}</span>
            </h2>

            <p className="text-slate-400 text-xs sm:text-sm flex flex-wrap items-center gap-4">
              <span>State: <strong className="text-slate-200 font-semibold">{areaInfo.state}</strong></span>
              <span className="text-slate-700">•</span>
              <span className="flex items-center gap-1">
                <Compass className="w-3.5 h-3.5 text-indigo-400" />
                GPS: <strong className="text-slate-200 font-mono">{areaInfo.lat?.toFixed(4)}, {areaInfo.lng?.toFixed(4)}</strong>
              </span>
            </p>
          </div>

          {/* Quick Metrics & View Switcher */}
          <div className="flex flex-wrap items-center justify-between sm:justify-end gap-3 border-t lg:border-t-0 border-slate-800/80 pt-4 lg:pt-0">
            
            {/* Total Companies Count */}
            <div className="flex items-center space-x-3 bg-slate-900/90 px-4 py-3 rounded-2xl border border-slate-800/80">
              <div className="p-2 bg-indigo-600/20 rounded-xl text-indigo-400">
                <Building className="w-5 h-5" />
              </div>
              <div>
                <div className="text-xl sm:text-2xl font-black text-white leading-none">{companies.length}</div>
                <div className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider">Leads Scanned</div>
              </div>
            </div>

            {/* Website Ratio Metric */}
            <div className="hidden sm:flex items-center space-x-3 bg-slate-900/90 px-4 py-3 rounded-2xl border border-slate-800/80">
              <div className="p-2 bg-purple-600/20 rounded-xl text-purple-400">
                <Globe className="w-5 h-5" />
              </div>
              <div>
                <div className="text-xl font-black text-white leading-none">{stats.websitePct}%</div>
                <div className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider">Has Website</div>
              </div>
            </div>

            {/* Avg Rating Metric */}
            <div className="hidden md:flex items-center space-x-3 bg-slate-900/90 px-4 py-3 rounded-2xl border border-slate-800/80">
              <div className="p-2 bg-amber-600/20 rounded-xl text-amber-400">
                <Star className="w-5 h-5 fill-amber-400" />
              </div>
              <div>
                <div className="text-xl font-black text-white leading-none">{stats.avgRating}</div>
                <div className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider">Avg Rating</div>
              </div>
            </div>

            {/* View Mode Selector (Grid vs Map) */}
            <div className="flex items-center bg-slate-900/90 p-1.5 rounded-2xl border border-slate-800">
              <button
                onClick={() => setViewMode('grid')}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
                  viewMode === 'grid'
                    ? 'bg-indigo-600 text-white shadow-glow'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                Cards View
              </button>
              <button
                onClick={() => setViewMode('map')}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all flex items-center space-x-1.5 ${
                  viewMode === 'map'
                    ? 'bg-indigo-600 text-white shadow-glow'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <Navigation className="w-3.5 h-3.5" />
                <span>Map Radar</span>
              </button>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
