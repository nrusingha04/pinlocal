import React from 'react';
import { MapPin, Globe, Compass, Building, CheckCircle2, Navigation } from 'lucide-react';

export default function AreaOverview({ areaInfo, totalCompanies, viewMode, setViewMode }) {
  if (!areaInfo) return null;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-6">
      <div className="glass-panel rounded-2xl p-6 relative overflow-hidden">
        
        {/* Background Decorative Gradient */}
        <div className="absolute top-0 right-0 -mt-8 -mr-8 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none"></div>

        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 relative z-10">
          
          {/* Area & Location Information */}
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-3 py-1 bg-indigo-500/20 text-indigo-300 font-mono font-bold text-sm rounded-lg border border-indigo-500/30 flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-indigo-400" />
                Pincode: {areaInfo.postalCode}
              </span>

              <span className="px-2.5 py-1 bg-slate-800/80 text-slate-300 text-xs font-medium rounded-lg border border-slate-700/60 flex items-center gap-1">
                <Globe className="w-3.5 h-3.5 text-slate-400" />
                {areaInfo.country || 'Global'}
              </span>

              <span className="px-2.5 py-1 bg-emerald-500/10 text-emerald-400 text-xs font-medium rounded-lg border border-emerald-500/20 flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" />
                Source: {areaInfo.source === 'google' ? 'Google Maps API' : areaInfo.source === 'nominatim' ? 'OpenStreetMap' : 'Local Intelligence Engine'}
              </span>
            </div>

            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-white tracking-tight">
              {areaInfo.area || areaInfo.city}, <span className="text-slate-400">{areaInfo.city}</span>
            </h2>

            <p className="text-slate-400 text-xs sm:text-sm flex flex-wrap items-center gap-4">
              <span>State: <strong className="text-slate-200 font-semibold">{areaInfo.state}</strong></span>
              <span className="text-slate-600">•</span>
              <span className="flex items-center gap-1">
                <Compass className="w-3.5 h-3.5 text-indigo-400" />
                Coordinates: <strong className="text-slate-200 font-mono">{areaInfo.lat?.toFixed(4)}, {areaInfo.lng?.toFixed(4)}</strong>
              </span>
            </p>
          </div>

          {/* Stats & View Switcher */}
          <div className="flex flex-wrap items-center justify-between sm:justify-end gap-4 border-t lg:border-t-0 border-slate-800 pt-4 lg:pt-0">
            
            {/* Total Companies Count */}
            <div className="flex items-center space-x-3 bg-slate-900/80 px-4 py-3 rounded-xl border border-slate-800">
              <div className="p-2 bg-indigo-600/20 rounded-lg text-indigo-400">
                <Building className="w-5 h-5" />
              </div>
              <div>
                <div className="text-2xl font-bold text-white leading-none">{totalCompanies}</div>
                <div className="text-[11px] text-slate-400 font-medium">Companies Found</div>
              </div>
            </div>

            {/* View Mode Selector (Grid vs Map) */}
            <div className="flex items-center bg-slate-900/90 p-1.5 rounded-xl border border-slate-800">
              <button
                onClick={() => setViewMode('grid')}
                className={`px-3 py-2 rounded-lg text-xs font-semibold transition-all ${
                  viewMode === 'grid'
                    ? 'bg-indigo-600 text-white shadow-md'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                Cards View
              </button>
              <button
                onClick={() => setViewMode('map')}
                className={`px-3 py-2 rounded-lg text-xs font-semibold transition-all flex items-center space-x-1 ${
                  viewMode === 'map'
                    ? 'bg-indigo-600 text-white shadow-md'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <Navigation className="w-3.5 h-3.5" />
                <span>Map View</span>
              </button>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
