import React, { useState } from 'react';
import { 
  Phone, Globe, MapPin, Star, Clock, ExternalLink, 
  Copy, Check, Heart, Building2, ShieldCheck, Navigation, Mail
} from 'lucide-react';

export default function CompanyCard({ 
  company, 
  onSelectCompany, 
  isBookmarked, 
  onToggleBookmark 
}) {
  const [copiedPhone, setCopiedPhone] = useState(false);

  const handleCopyPhone = (e) => {
    e.stopPropagation();
    navigator.clipboard.writeText(company.phone);
    setCopiedPhone(true);
    setTimeout(() => setCopiedPhone(false), 2000);
  };

  const getCategoryColor = (cat) => {
    switch (cat) {
      case 'IT & Tech': return 'bg-blue-500/10 text-blue-400 border-blue-500/20';
      case 'Healthcare': return 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20';
      case 'Finance & Banking': return 'bg-amber-500/10 text-amber-400 border-amber-500/20';
      case 'Restaurants & Food': return 'bg-rose-500/10 text-rose-400 border-rose-500/20';
      case 'Retail & Shopping': return 'bg-purple-500/10 text-purple-400 border-purple-500/20';
      case 'Manufacturing': return 'bg-cyan-500/10 text-cyan-400 border-cyan-500/20';
      default: return 'bg-slate-800 text-slate-300 border-slate-700';
    }
  };

  return (
    <div 
      onClick={() => onSelectCompany(company)}
      className="glass-card rounded-2xl p-5 flex flex-col justify-between transition-all duration-300 cursor-pointer group relative overflow-hidden"
    >
      {/* Top Header Row */}
      <div>
        <div className="flex items-start justify-between gap-3 mb-3">
          
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-slate-800 border border-slate-700/80 flex items-center justify-center text-indigo-400 group-hover:border-indigo-500/50 group-hover:bg-indigo-600/10 transition-colors">
              <Building2 className="w-5 h-5" />
            </div>
            <div>
              <span className={`inline-block px-2.5 py-0.5 text-[10px] font-bold tracking-wider uppercase rounded-md border ${getCategoryColor(company.category)} mb-1`}>
                {company.category}
              </span>
              <h3 className="font-heading font-bold text-lg text-white group-hover:text-indigo-300 transition-colors line-clamp-1">
                {company.name}
              </h3>
            </div>
          </div>

          {/* Bookmark Button */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              onToggleBookmark(company);
            }}
            className={`p-2 rounded-xl transition-all border ${
              isBookmarked
                ? 'bg-rose-500/20 text-rose-400 border-rose-500/30'
                : 'bg-slate-900/60 text-slate-500 border-slate-800 hover:text-rose-400 hover:border-slate-700'
            }`}
            title={isBookmarked ? "Remove from bookmarks" : "Bookmark company"}
          >
            <Heart className={`w-4 h-4 ${isBookmarked ? 'fill-rose-500 text-rose-500' : ''}`} />
          </button>

        </div>

        {/* Description summary */}
        <p className="text-xs text-slate-400 line-clamp-2 mb-4 leading-relaxed font-normal">
          {company.description}
        </p>

        {/* Ratings & Status */}
        <div className="flex items-center space-x-3 mb-4 pb-3 border-b border-slate-800/80 text-xs">
          <div className="flex items-center space-x-1 bg-amber-500/10 text-amber-300 px-2 py-0.5 rounded-md border border-amber-500/20 font-bold">
            <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
            <span>{company.rating}</span>
          </div>
          <span className="text-slate-500 font-medium">({company.reviewCount} reviews)</span>
          <span className="text-slate-700">•</span>
          <span className={`font-semibold ${company.status === 'Open Now' ? 'text-emerald-400' : 'text-rose-400'}`}>
            {company.status}
          </span>
        </div>

        {/* Contact Details List */}
        <div className="space-y-2.5 text-xs text-slate-300 mb-5">
          
          {/* Phone Number */}
          <div className="flex items-center justify-between group/phone bg-slate-900/50 p-2 rounded-xl border border-slate-800/60">
            <div className="flex items-center space-x-2 truncate">
              <Phone className="w-3.5 h-3.5 text-indigo-400 flex-shrink-0" />
              <a 
                href={`tel:${company.phone}`} 
                onClick={(e) => e.stopPropagation()}
                className="font-mono font-semibold text-slate-200 hover:text-indigo-300 transition-colors truncate"
              >
                {company.phone}
              </a>
            </div>
            <button
              onClick={handleCopyPhone}
              className="p-1 text-slate-400 hover:text-white rounded transition-colors"
              title="Copy Phone Number"
            >
              {copiedPhone ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
            </button>
          </div>

          {/* Website Link / Badge */}
          <div className="flex items-center justify-between bg-slate-900/50 p-2 rounded-xl border border-slate-800/60">
            {company.website ? (
              <>
                <div className="flex items-center space-x-2 truncate">
                  <Globe className="w-3.5 h-3.5 text-indigo-400 flex-shrink-0" />
                  <a 
                    href={company.website} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="font-medium text-indigo-400 hover:underline truncate"
                  >
                    {company.website.replace('https://www.', '').replace('http://www.', '')}
                  </a>
                </div>
                <a 
                  href={company.website} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="p-1 text-slate-400 hover:text-indigo-300"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </>
            ) : (
              <div className="flex items-center justify-between w-full">
                <div className="flex items-center space-x-2 text-slate-500">
                  <Globe className="w-3.5 h-3.5 text-slate-600 flex-shrink-0" />
                  <span className="text-slate-400 font-medium text-[11px]">No Website Listed</span>
                </div>
                <span className="px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wider bg-slate-800 text-slate-400 rounded-md">
                  Local / Offline
                </span>
              </div>
            )}
          </div>

          {/* Address */}
          <div className="flex items-start space-x-2 text-slate-400 text-[11px] pt-1">
            <MapPin className="w-3.5 h-3.5 text-slate-500 flex-shrink-0 mt-0.5" />
            <span className="line-clamp-2">{company.address}</span>
          </div>

        </div>
      </div>

      {/* Card Footer Actions */}
      <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between">
        <span className="text-[10px] font-mono text-slate-500">ID: {company.id}</span>

        <a
          href={company.googleMapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={(e) => e.stopPropagation()}
          className="flex items-center space-x-1 text-xs font-semibold text-indigo-400 hover:text-indigo-300 transition-colors group-hover:translate-x-0.5 transition-transform"
        >
          <Navigation className="w-3.5 h-3.5" />
          <span>Google Maps</span>
          <ExternalLink className="w-3 h-3 ml-0.5" />
        </a>
      </div>

    </div>
  );
}
