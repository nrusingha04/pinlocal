import React, { useEffect, useRef } from 'react';
import L from 'leaflet';
import { Radar } from 'lucide-react';

export default function MapView({ areaInfo, companies, onSelectCompany }) {
  const mapRef = useRef(null);
  const leafletInstance = useRef(null);

  useEffect(() => {
    if (!mapRef.current || !areaInfo) return;

    const lat = areaInfo.lat || 12.9716;
    const lng = areaInfo.lng || 77.5946;

    // Initialize or reset map view
    if (!leafletInstance.current) {
      const map = L.map(mapRef.current).setView([lat, lng], 14);

      // CartoDB Dark Matter tiles for ultra-modern dark theme
      L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/attributions">CARTO</a>',
        subdomains: 'abcd',
        maxZoom: 19
      }).addTo(map);

      leafletInstance.current = map;
    } else {
      leafletInstance.current.setView([lat, lng], 14);
    }

    const map = leafletInstance.current;

    // Clear previous markers
    map.eachLayer((layer) => {
      if (layer instanceof L.Marker) {
        map.removeLayer(layer);
      }
    });

    // Custom marker icon HTML generator with glowing neon pins
    const createCustomIcon = (category) => {
      let bg = '#6366f1';
      let shadow = 'rgba(99, 102, 241, 0.6)';

      if (category === 'Healthcare') { bg = '#10b981'; shadow = 'rgba(16, 185, 129, 0.6)'; }
      if (category === 'Finance & Banking') { bg = '#f59e0b'; shadow = 'rgba(245, 158, 11, 0.6)'; }
      if (category === 'Restaurants & Food') { bg = '#f43f5e'; shadow = 'rgba(244, 63, 94, 0.6)'; }
      if (category === 'Retail & Shopping') { bg = '#a855f7'; shadow = 'rgba(168, 85, 247, 0.6)'; }
      if (category === 'Manufacturing') { bg = '#06b6d4'; shadow = 'rgba(6, 182, 212, 0.6)'; }

      return L.divIcon({
        className: 'custom-map-pin',
        html: `
          <div style="background-color: ${bg}; width: 34px; height: 34px; border-radius: 50%; display: flex; align-items: center; justify-content: center; border: 2.5px solid #ffffff; box-shadow: 0 0 15px ${shadow}, 0 6px 16px rgba(0,0,0,0.6); cursor: pointer; transform: hover:scale(1.15); transition: transform 0.2s;">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
              <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"></path>
              <circle cx="12" cy="10" r="3"></circle>
            </svg>
          </div>
        `,
        iconSize: [34, 34],
        iconAnchor: [17, 34],
        popupAnchor: [0, -34]
      });
    };

    // Add company markers
    companies.forEach((company) => {
      if (!company.lat || !company.lng) return;

      const marker = L.marker([company.lat, company.lng], {
        icon: createCustomIcon(company.category)
      }).addTo(map);

      const popupContent = document.createElement('div');
      popupContent.className = 'p-2 font-sans text-xs space-y-2';
      popupContent.innerHTML = `
        <div class="font-bold text-sm text-slate-100">${company.name}</div>
        <div class="text-indigo-400 font-semibold flex items-center gap-1">${company.category}</div>
        <div class="text-slate-300">📞 ${company.phone}</div>
        <div class="text-amber-400 font-bold">⭐ ${company.rating} (${company.reviewCount} reviews)</div>
        <div class="text-slate-400 text-[11px] leading-tight">${company.address}</div>
        <button id="btn-${company.id}" class="w-full mt-2 py-1.5 bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded-xl transition-all shadow-glow">
          View Lead Intelligence
        </button>
      `;

      marker.bindPopup(popupContent);

      marker.on('popupopen', () => {
        const btn = document.getElementById(`btn-${company.id}`);
        if (btn) {
          btn.onclick = () => onSelectCompany(company);
        }
      });
    });

  }, [areaInfo, companies]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8">
      <div className="glass-panel rounded-3xl p-3 h-[520px] relative overflow-hidden border border-slate-800 shadow-2xl">
        <div ref={mapRef} className="w-full h-full rounded-2xl"></div>
      </div>
    </div>
  );
}
