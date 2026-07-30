import React from 'react';
import { MapPin, Key, Bookmark, Download, Sparkles, Building2 } from 'lucide-react';

export default function Header({ 
  apiKey, 
  onOpenApiKeyModal, 
  bookmarkCount, 
  onOpenBookmarks, 
  onOpenExportModal,
  totalCompanies 
}) {
  return (
    <header className="sticky top-0 z-40 bg-slate-950/80 backdrop-blur-xl border-b border-slate-800/80 transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        
        {/* Brand Logo */}
        <div className="flex items-center space-x-3 cursor-pointer group">
          <div className="w-11 h-11 rounded-xl bg-gradient-to-tr from-indigo-600 via-indigo-500 to-purple-500 flex items-center justify-center shadow-glow transition-transform group-hover:scale-105">
            <Building2 className="w-6 h-6 text-white" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <span className="font-heading text-xl font-bold bg-gradient-to-r from-white via-slate-100 to-slate-400 bg-clip-text text-transparent">
                PinLocal
              </span>
              <span className="px-2 py-0.5 text-[10px] font-semibold tracking-wide uppercase bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 rounded-full flex items-center gap-1">
                <Sparkles className="w-3 h-3 text-indigo-400" />
                Maps Engine
              </span>
            </div>
            <p className="text-xs text-slate-400 font-medium hidden sm:block">
              Fetch Google Maps Companies & Area Info by Pincode
            </p>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex items-center space-x-2 sm:space-x-3">
          
          {/* API Key Status / Button */}
          <button
            onClick={onOpenApiKeyModal}
            className={`flex items-center space-x-1.5 px-3 py-2 rounded-xl text-xs font-semibold transition-all border ${
              apiKey 
                ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30 hover:bg-emerald-500/20' 
                : 'bg-slate-900 text-slate-300 border-slate-800 hover:border-slate-700 hover:bg-slate-800/80'
            }`}
            title={apiKey ? "Google API Key Configured" : "Add Google Maps API Key"}
          >
            <Key className={`w-3.5 h-3.5 ${apiKey ? 'text-emerald-400' : 'text-slate-400'}`} />
            <span className="hidden md:inline">{apiKey ? 'Google API Active' : 'Configure API Key'}</span>
          </button>

          {/* Bookmarks Counter Button */}
          <button
            onClick={onOpenBookmarks}
            className="relative flex items-center space-x-1.5 px-3 py-2 rounded-xl text-xs font-semibold bg-slate-900 text-slate-300 border border-slate-800 hover:border-indigo-500/40 hover:bg-slate-800/80 transition-all"
          >
            <Bookmark className="w-3.5 h-3.5 text-indigo-400" />
            <span className="hidden sm:inline">Saved</span>
            {bookmarkCount > 0 && (
              <span className="ml-1 px-1.5 py-0.5 text-[10px] font-bold bg-indigo-600 text-white rounded-full">
                {bookmarkCount}
              </span>
            )}
          </button>

          {/* Export Data Modal */}
          {totalCompanies > 0 && (
            <button
              onClick={onOpenExportModal}
              className="flex items-center space-x-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-indigo-600 text-white hover:bg-indigo-500 shadow-glow transition-all active:scale-95"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Export</span>
            </button>
          )}

        </div>

      </div>
    </header>
  );
}
