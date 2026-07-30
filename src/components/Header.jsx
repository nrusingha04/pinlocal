import React from 'react';
import { Key, Bookmark, Download, Sparkles, Radar } from 'lucide-react';

export default function Header({ 
  apiKey, 
  onOpenApiKeyModal, 
  bookmarkCount, 
  onOpenBookmarks, 
  onOpenExportModal,
  totalCompanies 
}) {
  return (
    <header className="sticky top-0 z-40 bg-[#07090e]/85 backdrop-blur-2xl border-b border-slate-800/80 transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        
        {/* Brand Logo */}
        <div className="flex items-center space-x-3 cursor-pointer group">
          <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 flex items-center justify-center shadow-glow transition-transform group-hover:scale-105">
            <Radar className="w-6 h-6 text-white animate-pulse" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <span className="font-heading text-xl sm:text-2xl font-black bg-gradient-to-r from-white via-slate-100 to-indigo-300 bg-clip-text text-transparent tracking-tight">
                PinLocal <span className="text-indigo-400 font-bold">AI</span>
              </span>
              <span className="px-2.5 py-0.5 text-[10px] font-extrabold tracking-wider uppercase bg-gradient-to-r from-indigo-500/20 to-purple-500/20 text-indigo-300 border border-indigo-500/30 rounded-full flex items-center gap-1 shadow-sm">
                <Sparkles className="w-3 h-3 text-indigo-400" />
                Radar Engine
              </span>
            </div>
            <p className="text-xs text-slate-400 font-medium hidden sm:block">
              Geographic Business Intelligence & Lead Radar
            </p>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex items-center space-x-2 sm:space-x-3">
          
          {/* API Key Status / Button */}
          <button
            onClick={onOpenApiKeyModal}
            className={`flex items-center space-x-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition-all border ${
              apiKey 
                ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30 hover:bg-emerald-500/20 shadow-glow-emerald' 
                : 'bg-slate-900/90 text-slate-300 border-slate-800 hover:border-slate-700 hover:bg-slate-800'
            }`}
            title={apiKey ? "Google API Key Active" : "Configure Custom Google Maps API Key"}
          >
            <Key className={`w-3.5 h-3.5 ${apiKey ? 'text-emerald-400' : 'text-slate-400'}`} />
            <span className="hidden md:inline">{apiKey ? 'Google API Active' : 'Configure API Key'}</span>
          </button>

          {/* Bookmarks Counter Button */}
          <button
            onClick={onOpenBookmarks}
            className="relative flex items-center space-x-1.5 px-3.5 py-2 rounded-xl text-xs font-bold bg-slate-900/90 text-slate-300 border border-slate-800 hover:border-indigo-500/40 hover:bg-slate-800 transition-all"
          >
            <Bookmark className="w-3.5 h-3.5 text-indigo-400" />
            <span className="hidden sm:inline">Saved Leads</span>
            {bookmarkCount > 0 && (
              <span className="ml-1 px-2 py-0.5 text-[10px] font-black bg-indigo-600 text-white rounded-full shadow-glow">
                {bookmarkCount}
              </span>
            )}
          </button>

          {/* Export Data Modal */}
          {totalCompanies > 0 && (
            <button
              onClick={onOpenExportModal}
              className="flex items-center space-x-1.5 px-4 py-2 rounded-xl text-xs font-bold bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white shadow-glow transition-all active:scale-95"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Export Leads</span>
            </button>
          )}

        </div>

      </div>
    </header>
  );
}
