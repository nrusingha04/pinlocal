import React, { useState } from 'react';
import { 
  X, Phone, Globe, MapPin, Star, Clock, Navigation, 
  Copy, Check, Heart, Mail, Share2, Building2, ExternalLink, Sparkles, Send, MessageSquare
} from 'lucide-react';

export default function CompanyModal({ 
  company, 
  onClose, 
  isBookmarked, 
  onToggleBookmark 
}) {
  const [copiedField, setCopiedField] = useState('');
  const [activeTab, setActiveTab] = useState('overview'); // 'overview' | 'ai_pitch'
  const [pitchType, setPitchType] = useState('sales'); // 'sales' | 'web_dev' | 'partnership'
  const [copiedPitch, setCopiedPitch] = useState(false);

  if (!company) return null;

  const copyToClipboard = (text, fieldName) => {
    navigator.clipboard.writeText(text);
    setCopiedField(fieldName);
    setTimeout(() => setCopiedField(''), 2000);
  };

  const shareCompanyInfo = () => {
    const text = `${company.name}\nCategory: ${company.category}\nPhone: ${company.phone}\nWebsite: ${company.website}\nAddress: ${company.address}\nGoogle Maps: ${company.googleMapsUrl}`;
    copyToClipboard(text, 'share');
  };

  // Generate tailored AI Outreach Email Template
  const generatePitchText = () => {
    const name = company.name;
    const cat = company.category;
    const addr = company.address;
    const website = company.website && company.website !== '#' ? company.website : 'your online listing';

    if (pitchType === 'web_dev') {
      return `Subject: Upgrading ${name}'s digital presence & customer conversions

Hi ${name} Team,

I came across ${name} located at ${addr}. Your business in ${cat} has great local presence!

I noticed ${company.website && company.website !== '#' ? `your website (${company.website}) could benefit from modern mobile optimization & speed enhancements` : `your business currently lacks an official custom website, which could be costing you valuable local customer leads`}.

We specialize in building ultra-fast, modern web applications for ${cat} companies. Would you be open to a 5-minute chat this week to explore how we can help double your online inquiries?

Best regards,
[Your Name]`;
    }

    if (pitchType === 'partnership') {
      return `Subject: Strategic partnership proposal for ${name}

Hi ${name} Leadership,

We are actively connecting with top ${cat} providers in the area and noticed your strong rating (${company.rating}⭐ based on ${company.reviewCount} reviews).

Given your reputation at ${addr}, we see strong potential for mutual cross-referrals and local business collaboration.

Are you available for a brief introductory call next Tuesday?

Best regards,
[Your Name]`;
    }

    // Default: Sales Pitch
    return `Subject: Quick question regarding ${name}'s local operations

Hi ${name} Team,

I recently discovered ${name} while analyzing ${cat} businesses around your area.

We help companies like yours optimize customer acquisition, streamline operations, and increase sales velocity.

Would you be open to reviewing a short 2-minute overview of how we can support ${name}?

Best regards,
[Your Name]`;
  };

  const handleCopyPitch = () => {
    navigator.clipboard.writeText(generatePitchText());
    setCopiedPitch(true);
    setTimeout(() => setCopiedPitch(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-slate-950/80 backdrop-blur-md animate-fadeIn">
      
      {/* Modal Container */}
      <div 
        className="relative w-full max-w-2xl bg-slate-900 border border-slate-800 rounded-3xl shadow-2xl overflow-hidden my-8"
        onClick={(e) => e.stopPropagation()}
      >
        
        {/* Cover Header Bar */}
        <div className="h-32 bg-gradient-to-r from-indigo-900 via-slate-900 to-purple-950 relative p-6 flex items-start justify-between">
          <div className="flex items-center space-x-2">
            <span className="px-3 py-1 bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 rounded-full text-xs font-bold uppercase tracking-wider">
              {company.category}
            </span>
          </div>

          <div className="flex items-center space-x-2">
            <button
              onClick={() => onToggleBookmark(company)}
              className={`p-2 rounded-full border transition-all ${
                isBookmarked 
                  ? 'bg-rose-500/20 text-rose-400 border-rose-500/40' 
                  : 'bg-slate-900/60 text-slate-400 border-slate-700 hover:text-white'
              }`}
            >
              <Heart className={`w-4 h-4 ${isBookmarked ? 'fill-rose-500 text-rose-500' : ''}`} />
            </button>

            <button
              onClick={onClose}
              className="p-2 rounded-full bg-slate-900/60 text-slate-400 border border-slate-700 hover:text-white transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Company Title Avatar & Main Info */}
        <div className="px-6 pb-6 relative -mt-12">
          
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
            <div className="flex items-end space-x-4">
              <div className="w-20 h-20 rounded-2xl bg-slate-800 border-2 border-slate-700 flex items-center justify-center text-indigo-400 shadow-glow">
                <Building2 className="w-10 h-10" />
              </div>
              <div className="pb-1">
                <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-white">
                  {company.name}
                </h2>
                <div className="flex items-center space-x-2 text-xs text-slate-400 mt-1">
                  <div className="flex items-center space-x-1 text-amber-400 font-bold">
                    <Star className="w-4 h-4 fill-amber-400" />
                    <span>{company.rating}</span>
                  </div>
                  <span>({company.reviewCount} reviews)</span>
                  <span>•</span>
                  <span className={company.status === 'Open Now' ? 'text-emerald-400 font-semibold' : 'text-rose-400'}>
                    {company.status}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Modal Sub-Navigation Tabs */}
          <div className="flex items-center space-x-2 border-b border-slate-800 mb-6 pb-2">
            <button
              onClick={() => setActiveTab('overview')}
              className={`px-4 py-2 text-xs font-bold rounded-xl transition-all ${
                activeTab === 'overview'
                  ? 'bg-indigo-600 text-white shadow-glow'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
              }`}
            >
              Company Overview
            </button>

            <button
              onClick={() => setActiveTab('ai_pitch')}
              className={`px-4 py-2 text-xs font-bold rounded-xl transition-all flex items-center gap-1.5 ${
                activeTab === 'ai_pitch'
                  ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-glow'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5 text-purple-300 animate-pulse" />
              <span>AI Outreach Pitch</span>
            </button>
          </div>

          {/* Tab 1: Overview Content */}
          {activeTab === 'overview' && (
            <>
              <p className="text-slate-300 text-sm mb-6 leading-relaxed bg-slate-950/50 p-4 rounded-2xl border border-slate-800/80">
                {company.description}
              </p>

              {/* Contact Actions Row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
                
                {/* Phone */}
                <a
                  href={`tel:${company.phone}`}
                  className="flex items-center justify-between p-3 rounded-2xl bg-indigo-600/10 border border-indigo-500/30 hover:bg-indigo-600/20 text-indigo-300 font-semibold text-sm transition-all"
                >
                  <div className="flex items-center space-x-3">
                    <Phone className="w-5 h-5 text-indigo-400" />
                    <div className="text-left">
                      <div className="text-[10px] text-slate-400 font-semibold uppercase">Call Phone</div>
                      <div className="font-mono text-xs">{company.phone}</div>
                    </div>
                  </div>
                  <button 
                    onClick={(e) => { e.preventDefault(); copyToClipboard(company.phone, 'phone'); }}
                    className="p-1 text-indigo-400 hover:text-white"
                  >
                    {copiedField === 'phone' ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                  </button>
                </a>

                {/* Website */}
                {company.website && company.website !== '#' ? (
                  <a
                    href={company.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between p-3 rounded-2xl bg-purple-600/10 border border-purple-500/30 hover:bg-purple-600/20 text-purple-300 font-semibold text-sm transition-all"
                  >
                    <div className="flex items-center space-x-3">
                      <Globe className="w-5 h-5 text-purple-400" />
                      <div className="text-left">
                        <div className="text-[10px] text-slate-400 font-semibold uppercase">Official Website</div>
                        <div className="truncate max-w-[140px] font-mono text-xs">{company.website.replace('https://', '')}</div>
                      </div>
                    </div>
                    <ExternalLink className="w-4 h-4 text-purple-400" />
                  </a>
                ) : (
                  <a
                    href={`https://www.google.com/search?q=${encodeURIComponent(company.name + ' ' + company.address)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between p-3 rounded-2xl bg-amber-500/10 border border-amber-500/20 hover:bg-amber-500/20 text-amber-300 font-semibold text-sm transition-all"
                  >
                    <div className="flex items-center space-x-3">
                      <Globe className="w-5 h-5 text-amber-400" />
                      <div className="text-left">
                        <div className="text-[10px] text-slate-400 font-semibold uppercase">Website Status</div>
                        <div className="text-xs font-medium text-amber-300">No Listed Website (Search Google)</div>
                      </div>
                    </div>
                    <ExternalLink className="w-4 h-4 text-amber-400" />
                  </a>
                )}

              </div>

              {/* Details Table */}
              <div className="space-y-3 text-xs sm:text-sm text-slate-300 mb-6">
                <div className="flex items-start space-x-3 p-3 bg-slate-950/60 rounded-xl border border-slate-800">
                  <MapPin className="w-5 h-5 text-indigo-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <div className="text-slate-400 text-xs font-semibold uppercase mb-0.5">Physical Address</div>
                    <div>{company.address}</div>
                  </div>
                </div>

                <div className="flex items-start space-x-3 p-3 bg-slate-950/60 rounded-xl border border-slate-800">
                  <Clock className="w-5 h-5 text-amber-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <div className="text-slate-400 text-xs font-semibold uppercase mb-0.5">Operating Hours</div>
                    <div>{company.openingHours}</div>
                  </div>
                </div>

                <div className="flex items-start space-x-3 p-3 bg-slate-950/60 rounded-xl border border-slate-800">
                  <Mail className="w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5" />
                  <div className="flex items-center justify-between w-full">
                    <div>
                      <div className="text-slate-400 text-xs font-semibold uppercase mb-0.5">Contact Email</div>
                      <div className="font-mono">{company.email}</div>
                    </div>
                    <button 
                      onClick={() => copyToClipboard(company.email, 'email')}
                      className="p-1 text-slate-400 hover:text-white"
                    >
                      {copiedField === 'email' ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                    </button>
                  </div>
                </div>
              </div>
            </>
          )}

          {/* Tab 2: AI Outreach Pitch Generator */}
          {activeTab === 'ai_pitch' && (
            <div className="space-y-4 mb-6 animate-fadeIn">
              
              <div className="flex items-center justify-between">
                <span className="text-xs text-slate-400 font-bold uppercase tracking-wider">Select Outreach Template:</span>
                <div className="flex space-x-1.5">
                  <button
                    onClick={() => setPitchType('sales')}
                    className={`px-2.5 py-1 text-[11px] font-bold rounded-lg transition-all ${
                      pitchType === 'sales' ? 'bg-indigo-600 text-white' : 'bg-slate-800 text-slate-400'
                    }`}
                  >
                    B2B Sales
                  </button>
                  <button
                    onClick={() => setPitchType('web_dev')}
                    className={`px-2.5 py-1 text-[11px] font-bold rounded-lg transition-all ${
                      pitchType === 'web_dev' ? 'bg-purple-600 text-white' : 'bg-slate-800 text-slate-400'
                    }`}
                  >
                    Web/Tech Offer
                  </button>
                  <button
                    onClick={() => setPitchType('partnership')}
                    className={`px-2.5 py-1 text-[11px] font-bold rounded-lg transition-all ${
                      pitchType === 'partnership' ? 'bg-emerald-600 text-white' : 'bg-slate-800 text-slate-400'
                    }`}
                  >
                    Partnership
                  </button>
                </div>
              </div>

              {/* Pitch Box */}
              <div className="relative bg-slate-950 p-4 rounded-2xl border border-slate-800 font-mono text-xs text-slate-300 leading-relaxed whitespace-pre-wrap">
                {generatePitchText()}
              </div>

              <button
                onClick={handleCopyPitch}
                className="w-full py-3 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-bold text-xs rounded-xl transition-all shadow-glow flex items-center justify-center space-x-2"
              >
                {copiedPitch ? (
                  <>
                    <Check className="w-4 h-4 text-emerald-300" />
                    <span>Pitch Copied to Clipboard!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" />
                    <span>Copy AI Pitch Template</span>
                  </>
                )}
              </button>

            </div>
          )}

          {/* Action Footer Bar */}
          <div className="flex items-center justify-between gap-3 pt-4 border-t border-slate-800">
            <button
              onClick={shareCompanyInfo}
              className="flex items-center space-x-2 px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold transition-all"
            >
              {copiedField === 'share' ? <Check className="w-4 h-4 text-emerald-400" /> : <Share2 className="w-4 h-4" />}
              <span>{copiedField === 'share' ? 'Copied Details!' : 'Share Details'}</span>
            </button>

            <a
              href={company.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center space-x-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold shadow-glow transition-all"
            >
              <Navigation className="w-4 h-4" />
              <span>Open in Google Maps</span>
            </a>
          </div>

        </div>

      </div>

    </div>
  );
}
