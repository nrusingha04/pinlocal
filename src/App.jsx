import React, { useState, useEffect, useMemo } from 'react';
import Header from './components/Header';
import PincodeSearch from './components/PincodeSearch';
import AreaOverview from './components/AreaOverview';
import CategoryFilter from './components/CategoryFilter';
import CompanyCard from './components/CompanyCard';
import CompanyModal from './components/CompanyModal';
import MapView from './components/MapView';
import ApiKeyModal from './components/ApiKeyModal';
import ExportModal from './components/ExportModal';
import { fetchAreaDetails, fetchCompaniesByPincode } from './services/mapService';
import { Building2, SearchX, Sparkles, Heart, AlertCircle } from 'lucide-react';

export default function App() {
  const [pincode, setPincode] = useState('560001');
  const [apiKey, setApiKey] = useState(() => localStorage.getItem('pinlocal_google_api_key') || import.meta.env.VITE_GOOGLE_MAPS_API_KEY || '');
  const [areaInfo, setAreaInfo] = useState(null);
  const [companies, setCompanies] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  // Filters & Views
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [websiteFilter, setWebsiteFilter] = useState('all'); // 'all' | 'has_website' | 'no_website'
  const [sortBy, setSortBy] = useState('rating');
  const [viewMode, setViewMode] = useState('grid'); // 'grid' | 'map'
  const [showBookmarksOnly, setShowBookmarksOnly] = useState(false);

  // Modals & Selections
  const [selectedCompany, setSelectedCompany] = useState(null);
  const [isApiKeyModalOpen, setIsApiKeyModalOpen] = useState(false);
  const [isExportModalOpen, setIsExportModalOpen] = useState(false);

  // Bookmarks state (persisted in localStorage)
  const [bookmarks, setBookmarks] = useState(() => {
    try {
      const saved = localStorage.getItem('pinlocal_bookmarks');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem('pinlocal_bookmarks', JSON.stringify(bookmarks));
  }, [bookmarks]);

  // Initial load
  useEffect(() => {
    handleSearch('560001');
  }, []);

  const handleSaveApiKey = (key) => {
    setApiKey(key);
    if (key) {
      localStorage.setItem('pinlocal_google_api_key', key);
    } else {
      localStorage.removeItem('pinlocal_google_api_key');
    }
    // Refresh search with new API Key setting
    if (pincode) {
      handleSearch(pincode, key);
    }
  };

  const handleSearch = async (targetPin, overrideKey = apiKey) => {
    const cleanPin = targetPin.trim();
    if (!cleanPin) return;

    setIsLoading(true);
    setError('');
    setPincode(cleanPin);
    setShowBookmarksOnly(false);

    try {
      // 1. Fetch geographic area details
      const area = await fetchAreaDetails(cleanPin, overrideKey);
      setAreaInfo(area);

      // 2. Fetch business & company list
      const list = await fetchCompaniesByPincode(cleanPin, area, overrideKey);
      setCompanies(list);
    } catch (err) {
      console.error('Error fetching details:', err);
      setError('Unable to fetch location details. Please verify pincode and try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleToggleBookmark = (company) => {
    setBookmarks((prev) => {
      const exists = prev.some((c) => c.id === company.id);
      if (exists) {
        return prev.filter((c) => c.id !== company.id);
      } else {
        return [...prev, company];
      }
    });
  };

  // Count by category
  const countsByCategory = useMemo(() => {
    const sourceList = showBookmarksOnly ? bookmarks : companies;
    const counts = { total: sourceList.length };
    sourceList.forEach((c) => {
      counts[c.category] = (counts[c.category] || 0) + 1;
    });
    return counts;
  }, [companies, bookmarks, showBookmarksOnly]);

  // Count by website availability
  const websiteCounts = useMemo(() => {
    const sourceList = showBookmarksOnly ? bookmarks : companies;
    const hasWeb = sourceList.filter((c) => Boolean(c.website)).length;
    const noWeb = sourceList.filter((c) => !c.website).length;
    return { total: sourceList.length, hasWeb, noWeb };
  }, [companies, bookmarks, showBookmarksOnly]);

  // Filtered & Sorted company list
  const processedCompanies = useMemo(() => {
    let list = showBookmarksOnly ? bookmarks : companies;

    // Category filter
    if (selectedCategory !== 'All') {
      list = list.filter((c) => c.category === selectedCategory);
    }

    // Website Availability filter
    if (websiteFilter === 'has_website') {
      list = list.filter((c) => Boolean(c.website));
    } else if (websiteFilter === 'no_website') {
      list = list.filter((c) => !c.website);
    }

    // Keyword Search filter
    if (searchTerm.trim()) {
      const query = searchTerm.toLowerCase();
      list = list.filter(
        (c) =>
          c.name.toLowerCase().includes(query) ||
          c.address.toLowerCase().includes(query) ||
          (c.website && c.website.toLowerCase().includes(query)) ||
          c.phone.includes(query)
      );
    }

    // Sorting
    return [...list].sort((a, b) => {
      if (sortBy === 'rating') return b.rating - a.rating;
      if (sortBy === 'reviews') return b.reviewCount - a.reviewCount;
      if (sortBy === 'name') return a.name.localeCompare(b.name);
      return 0;
    });
  }, [companies, bookmarks, showBookmarksOnly, selectedCategory, websiteFilter, searchTerm, sortBy]);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col justify-between selection:bg-indigo-500 selection:text-white">
      
      {/* Header Bar */}
      <Header
        apiKey={apiKey}
        onOpenApiKeyModal={() => setIsApiKeyModalOpen(true)}
        bookmarkCount={bookmarks.length}
        onOpenBookmarks={() => setShowBookmarksOnly(!showBookmarksOnly)}
        onOpenExportModal={() => setIsExportModalOpen(true)}
        totalCompanies={companies.length}
      />

      {/* Main Content Body */}
      <main className="flex-1 pb-16">
        
        {/* Pincode Search Header */}
        <PincodeSearch
          onSearch={handleSearch}
          isLoading={isLoading}
          currentPincode={pincode}
        />

        {/* Error Alert */}
        {error && (
          <div className="max-w-4xl mx-auto px-4 mb-6">
            <div className="p-4 rounded-2xl bg-rose-500/10 border border-rose-500/20 text-rose-300 text-xs sm:text-sm flex items-center space-x-3">
              <AlertCircle className="w-5 h-5 text-rose-400 flex-shrink-0" />
              <span>{error}</span>
            </div>
          </div>
        )}

        {/* Bookmarks Header indicator */}
        {showBookmarksOnly && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-6">
            <div className="bg-indigo-950/60 border border-indigo-500/30 rounded-2xl p-4 flex items-center justify-between">
              <div className="flex items-center space-x-2 text-indigo-300">
                <Heart className="w-5 h-5 fill-rose-500 text-rose-500" />
                <span className="font-semibold text-sm">Showing Saved / Bookmarked Companies ({bookmarks.length})</span>
              </div>
              <button
                onClick={() => setShowBookmarksOnly(false)}
                className="text-xs font-semibold text-indigo-400 hover:underline"
              >
                Back to All Companies
              </button>
            </div>
          </div>
        )}

        {/* Area Overview Banner */}
        {!showBookmarksOnly && (
          <AreaOverview
            areaInfo={areaInfo}
            totalCompanies={companies.length}
            companies={companies}
            viewMode={viewMode}
            setViewMode={setViewMode}
          />
        )}

        {/* Category & Search Filter Bar */}
        {(companies.length > 0 || showBookmarksOnly) && (
          <CategoryFilter
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
            searchTerm={searchTerm}
            onSearchTermChange={setSearchTerm}
            websiteFilter={websiteFilter}
            onWebsiteFilterChange={setWebsiteFilter}
            websiteCounts={websiteCounts}
            sortBy={sortBy}
            onSortByChange={setSortBy}
            countsByCategory={countsByCategory}
          />
        )}

        {/* Content Display: Loading Shimmer vs Map vs Cards Grid */}
        {isLoading ? (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <div key={i} className="glass-card rounded-2xl p-6 h-64 animate-shimmer"></div>
              ))}
            </div>
          </div>
        ) : viewMode === 'map' && !showBookmarksOnly ? (
          <MapView
            areaInfo={areaInfo}
            companies={processedCompanies}
            onSelectCompany={setSelectedCompany}
          />
        ) : (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {processedCompanies.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {processedCompanies.map((company) => (
                  <CompanyCard
                    key={company.id}
                    company={company}
                    onSelectCompany={setSelectedCompany}
                    isBookmarked={bookmarks.some((b) => b.id === company.id)}
                    onToggleBookmark={handleToggleBookmark}
                  />
                ))}
              </div>
            ) : (
              /* Empty State */
              <div className="glass-panel rounded-3xl p-12 text-center max-w-xl mx-auto my-12 space-y-4">
                <div className="w-16 h-16 rounded-2xl bg-slate-900 border border-slate-800 flex items-center justify-center mx-auto text-slate-500">
                  <SearchX className="w-8 h-8" />
                </div>
                <h3 className="font-heading text-xl font-bold text-white">No Companies Found</h3>
                <p className="text-slate-400 text-xs sm:text-sm">
                  {showBookmarksOnly
                    ? "You haven't saved any companies yet. Click the heart icon on any company card to save it."
                    : `No results match your selected filters (Category: ${selectedCategory}, Website: ${websiteFilter}) for pincode ${pincode}.`}
                </p>
                <button
                  onClick={() => { setSelectedCategory('All'); setWebsiteFilter('all'); setSearchTerm(''); }}
                  className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold rounded-xl shadow-glow transition-all"
                >
                  Reset All Filters
                </button>
              </div>
            )}
          </div>
        )}

      </main>

      {/* Expanded Company Details Modal */}
      <CompanyModal
        company={selectedCompany}
        onClose={() => setSelectedCompany(null)}
        isBookmarked={selectedCompany ? bookmarks.some((b) => b.id === selectedCompany.id) : false}
        onToggleBookmark={handleToggleBookmark}
      />

      {/* Google API Key Modal */}
      <ApiKeyModal
        isOpen={isApiKeyModalOpen}
        onClose={() => setIsApiKeyModalOpen(false)}
        apiKey={apiKey}
        onSaveApiKey={handleSaveApiKey}
      />

      {/* Export Data Modal */}
      <ExportModal
        isOpen={isExportModalOpen}
        onClose={() => setIsExportModalOpen(false)}
        companies={processedCompanies}
        allCompanies={showBookmarksOnly ? bookmarks : companies}
        pincode={pincode}
        activeFilters={{
          category: selectedCategory,
          websiteFilter: websiteFilter,
          searchTerm: searchTerm,
          showBookmarksOnly: showBookmarksOnly
        }}
      />

      {/* Footer */}
      <footer className="border-t border-slate-900 bg-slate-950 py-8 text-center text-xs text-slate-500">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center space-x-2">
            <Building2 className="w-4 h-4 text-indigo-400" />
            <span className="font-bold text-slate-400">PinLocal Google Maps Company Finder</span>
          </div>
          <div>
            Built with React, Vite, Google Maps API & Tailwind CSS
          </div>
        </div>
      </footer>

    </div>
  );
}
