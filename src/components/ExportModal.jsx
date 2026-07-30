import React, { useState, useEffect } from 'react';
import { X, Download, FileSpreadsheet, FileText, FileJson, CheckCircle2, Filter, Globe, Store, Bookmark } from 'lucide-react';
import * as XLSX from 'xlsx';

export default function ExportModal({ 
  isOpen, 
  onClose, 
  companies = [], 
  allCompanies = [], 
  pincode = '',
  activeFilters = { category: 'All', websiteFilter: 'all', searchTerm: '', showBookmarksOnly: false }
}) {
  const [exportScope, setExportScope] = useState('filtered'); // 'filtered' | 'all'

  // Reset scope to 'filtered' whenever modal opens
  useEffect(() => {
    if (isOpen) {
      setExportScope('filtered');
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const hasActiveFilters = 
    activeFilters.category !== 'All' || 
    activeFilters.websiteFilter !== 'all' || 
    Boolean(activeFilters.searchTerm.trim()) || 
    activeFilters.showBookmarksOnly;

  const targetCompanies = exportScope === 'filtered' ? companies : allCompanies;

  // File suffix helper for dynamic filenames
  const getFileSuffix = () => {
    if (exportScope === 'all') return 'All';
    const parts = [];
    if (activeFilters.websiteFilter === 'no_website') parts.push('NoWebsite');
    else if (activeFilters.websiteFilter === 'has_website') parts.push('HasWebsite');
    
    if (activeFilters.category !== 'All') parts.push(activeFilters.category.replace(/[^a-zA-Z0-9]/g, ''));
    if (activeFilters.showBookmarksOnly) parts.push('Bookmarks');
    
    return parts.length ? parts.join('_') : 'Filtered';
  };

  const prepareData = (dataList) => {
    return dataList.map(c => ({
      'Company ID': c.id,
      'Company Name': c.name,
      'Category': c.category,
      'Phone Number': c.phone,
      'Website Status': c.website ? 'Has Website' : 'No Website Listed (Local)',
      'Website URL': c.website || 'N/A',
      'Email Address': c.email || 'N/A',
      'Rating (Stars)': c.rating,
      'Total Reviews': c.reviewCount,
      'Opening Status': c.status,
      'Operating Hours': c.openingHours,
      'Full Address': c.address,
      'Google Maps Link': c.googleMapsUrl
    }));
  };

  const exportXLSX = () => {
    if (!targetCompanies.length) return;
    const data = prepareData(targetCompanies);
    const worksheet = XLSX.utils.json_to_sheet(data);
    
    // Auto-fit column widths
    const colWidths = Object.keys(data[0] || {}).map(key => ({
      wch: Math.max(key.length, 20)
    }));
    worksheet['!cols'] = colWidths;

    const suffix = getFileSuffix();
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, `Pincode_${pincode}`);
    XLSX.writeFile(workbook, `Companies_Pincode_${pincode}_${suffix}.xlsx`);
    onClose();
  };

  const exportCSV = () => {
    if (!targetCompanies.length) return;
    const data = prepareData(targetCompanies);
    const headers = Object.keys(data[0] || {});
    const rows = data.map(item => 
      headers.map(header => `"${String(item[header] || '').replace(/"/g, '""')}"`).join(',')
    );

    const suffix = getFileSuffix();
    const csvContent = "\uFEFF" + [headers.join(','), ...rows].join('\n'); // Add UTF-8 BOM for Excel opening support
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", `Companies_Pincode_${pincode}_${suffix}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    onClose();
  };

  const exportJSON = () => {
    if (!targetCompanies.length) return;
    const suffix = getFileSuffix();
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(targetCompanies, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `Companies_Pincode_${pincode}_${suffix}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-lg bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-2xl">
        
        {/* Modal Header */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-2.5">
            <div className="p-2.5 bg-indigo-600/20 text-indigo-400 rounded-xl">
              <Download className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-heading text-lg font-bold text-white">Export Company Data</h3>
              <p className="text-xs text-slate-400">Download Excel, CSV & JSON for Pincode {pincode}</p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="p-1.5 rounded-full text-slate-400 hover:text-white bg-slate-800/60 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Export Scope Selector (Filtered vs All) */}
        <div className="mb-5 bg-slate-950/60 p-3.5 rounded-2xl border border-slate-800 space-y-3">
          <div className="text-xs font-semibold text-slate-300 flex items-center justify-between">
            <span className="flex items-center gap-1.5">
              <Filter className="w-3.5 h-3.5 text-indigo-400" />
              Export Selection Scope:
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2">
            {/* Option 1: Filtered Data */}
            <button
              type="button"
              onClick={() => setExportScope('filtered')}
              className={`px-3 py-2.5 rounded-xl text-xs font-semibold transition-all border text-left flex flex-col justify-between ${
                exportScope === 'filtered'
                  ? 'bg-indigo-600/20 text-indigo-300 border-indigo-500/50 shadow-glow'
                  : 'bg-slate-900/80 text-slate-400 border-slate-800 hover:bg-slate-800/80'
              }`}
            >
              <div className="flex items-center justify-between w-full">
                <span>Filtered Data</span>
                <span className="font-mono text-[11px] font-bold px-1.5 py-0.5 rounded bg-indigo-500/20 text-indigo-300">
                  {companies.length}
                </span>
              </div>
              <span className="text-[10px] text-slate-400 font-normal mt-1">
                {hasActiveFilters ? 'Selected filter items only' : 'Currently visible list'}
              </span>
            </button>

            {/* Option 2: All Data */}
            <button
              type="button"
              onClick={() => setExportScope('all')}
              className={`px-3 py-2.5 rounded-xl text-xs font-semibold transition-all border text-left flex flex-col justify-between ${
                exportScope === 'all'
                  ? 'bg-indigo-600/20 text-indigo-300 border-indigo-500/50 shadow-glow'
                  : 'bg-slate-900/80 text-slate-400 border-slate-800 hover:bg-slate-800/80'
              }`}
            >
              <div className="flex items-center justify-between w-full">
                <span>All Data</span>
                <span className="font-mono text-[11px] font-bold px-1.5 py-0.5 rounded bg-slate-800 text-slate-300">
                  {allCompanies.length}
                </span>
              </div>
              <span className="text-[10px] text-slate-400 font-normal mt-1">
                Entire un-filtered list
              </span>
            </button>
          </div>

          {/* Active Filter Badges */}
          {hasActiveFilters && exportScope === 'filtered' && (
            <div className="pt-2 border-t border-slate-800/80">
              <div className="text-[10px] text-slate-400 mb-1.5 font-medium">Applied Filters for Export:</div>
              <div className="flex flex-wrap gap-1.5">
                {activeFilters.websiteFilter === 'no_website' && (
                  <span className="px-2 py-0.5 text-[11px] font-semibold bg-amber-500/20 text-amber-300 border border-amber-500/30 rounded-lg flex items-center gap-1">
                    <Store className="w-3 h-3 text-amber-300" />
                    No Website (Local Stores)
                  </span>
                )}
                {activeFilters.websiteFilter === 'has_website' && (
                  <span className="px-2 py-0.5 text-[11px] font-semibold bg-purple-500/20 text-purple-300 border border-purple-500/30 rounded-lg flex items-center gap-1">
                    <Globe className="w-3 h-3 text-purple-300" />
                    Has Website
                  </span>
                )}
                {activeFilters.category !== 'All' && (
                  <span className="px-2 py-0.5 text-[11px] font-semibold bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 rounded-lg">
                    Category: {activeFilters.category}
                  </span>
                )}
                {activeFilters.searchTerm && (
                  <span className="px-2 py-0.5 text-[11px] font-semibold bg-slate-800 text-slate-300 border border-slate-700 rounded-lg">
                    Search: "{activeFilters.searchTerm}"
                  </span>
                )}
                {activeFilters.showBookmarksOnly && (
                  <span className="px-2 py-0.5 text-[11px] font-semibold bg-rose-500/20 text-rose-300 border border-rose-500/30 rounded-lg flex items-center gap-1">
                    <Bookmark className="w-3 h-3 text-rose-400" />
                    Saved Bookmarks Only
                  </span>
                )}
              </div>
            </div>
          )}
        </div>

        <p className="text-xs text-slate-400 mb-5 leading-relaxed">
          Exporting <strong className="text-slate-200">{targetCompanies.length} companies</strong> ({exportScope === 'filtered' && hasActiveFilters ? 'Matching selected filter' : 'Full dataset'}). Includes phone numbers, ratings, addresses, and direction links.
        </p>

        {/* Empty State check */}
        {targetCompanies.length === 0 ? (
          <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-amber-300 text-xs text-center space-y-2 mb-6">
            <p className="font-semibold">No companies found for the selected filter.</p>
            <button
              onClick={() => setExportScope('all')}
              className="px-3 py-1.5 bg-amber-600 hover:bg-amber-500 text-white rounded-lg font-semibold text-xs transition-colors"
            >
              Switch to Export All ({allCompanies.length})
            </button>
          </div>
        ) : (
          /* Export Formats Grid */
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6">
            
            {/* Excel .xlsx */}
            <button
              onClick={exportXLSX}
              className="flex flex-col items-center justify-center p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 hover:bg-emerald-500/20 text-emerald-300 transition-all group"
            >
              <FileSpreadsheet className="w-7 h-7 mb-2 text-emerald-400 group-hover:scale-110 transition-transform" />
              <span className="font-bold text-xs">Excel (.xlsx)</span>
              <span className="text-[10px] text-slate-400 mt-1">MS Excel Format</span>
            </button>

            {/* CSV .csv */}
            <button
              onClick={exportCSV}
              className="flex flex-col items-center justify-center p-4 rounded-2xl bg-blue-500/10 border border-blue-500/30 hover:bg-blue-500/20 text-blue-300 transition-all group"
            >
              <FileText className="w-7 h-7 mb-2 text-blue-400 group-hover:scale-110 transition-transform" />
              <span className="font-bold text-xs">CSV (.csv)</span>
              <span className="text-[10px] text-slate-400 mt-1">Comma Separated</span>
            </button>

            {/* JSON .json */}
            <button
              onClick={exportJSON}
              className="flex flex-col items-center justify-center p-4 rounded-2xl bg-indigo-500/10 border border-indigo-500/30 hover:bg-indigo-500/20 text-indigo-300 transition-all group"
            >
              <FileJson className="w-7 h-7 mb-2 text-indigo-400 group-hover:scale-110 transition-transform" />
              <span className="font-bold text-xs">JSON (.json)</span>
              <span className="text-[10px] text-slate-400 mt-1">Raw API Object</span>
            </button>

          </div>
        )}

        <div className="pt-3 border-t border-slate-800 text-[11px] text-slate-500 text-center flex items-center justify-center space-x-1">
          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
          <span>Includes Phone Numbers, Website Status, Addresses & Google Maps URLs</span>
        </div>

      </div>
    </div>
  );
}

