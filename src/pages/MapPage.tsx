import React, { useState } from 'react';
import { MAP_LOCATIONS } from '../data/mapPoints';
import type { MapLocation } from '../types';
import { InteractiveMap } from '../components/InteractiveMap';
import { MapPin, Compass, ShieldCheck } from 'lucide-react';

export const MapPage: React.FC = () => {
  const [filter, setFilter] = useState<'all' | MapLocation['topic']>('all');
  const [selectedLoc, setSelectedLoc] = useState<MapLocation>(MAP_LOCATIONS[11]); // Gạc Ma default

  const filtered =
    filter === 'all' ? MAP_LOCATIONS : MAP_LOCATIONS.filter((l) => l.topic === filter);

  const handleFilterChange = (nextFilter: 'all' | MapLocation['topic']) => {
    setFilter(nextFilter);
    const nextList =
      nextFilter === 'all'
        ? MAP_LOCATIONS
        : MAP_LOCATIONS.filter((l) => l.topic === nextFilter);
    if (nextList.length > 0 && !nextList.some((l) => l.id === selectedLoc.id)) {
      setSelectedLoc(nextList[0]);
    }
  };

  const topicLabel = (topic: MapLocation['topic']) => {
    switch (topic) {
      case 'tay-nam':
        return 'Biên giới Tây Nam';
      case 'phia-bac':
        return 'Biên giới phía Bắc';
      case 'bien-dao':
        return 'Biển, đảo Tổ quốc';
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-10 animate-fade-up">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#991B1B]">
            <Compass className="w-4 h-4" /> Bản đồ &amp; Lược đồ lịch sử
          </span>
          <h1 className="font-display font-bold text-2xl sm:text-4xl text-[#14213D] mt-1">
            Không gian địa lý bảo vệ Tổ quốc
          </h1>
          <p className="text-sm text-stone-600 mt-1 max-w-2xl">
            Nhấn vào từng điểm đánh dấu trên bản đồ hoặc chọn trong danh sách để khám phá vị trí địa lý, diễn biến và ý nghĩa chiến lược.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {[
            { id: 'all', label: `Tất cả (${MAP_LOCATIONS.length})` },
            { id: 'tay-nam', label: 'Biên giới Tây Nam' },
            { id: 'phia-bac', label: 'Biên giới phía Bắc' },
            { id: 'bien-dao', label: 'Biển, đảo' }
          ].map((f) => (
            <button
              key={f.id}
              onClick={() => handleFilterChange(f.id as typeof filter)}
              className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                filter === f.id
                  ? 'bg-[#14213D] text-[#FBBF24]'
                  : 'bg-white text-stone-700 border border-[#E5DEC9] hover:border-[#B48A3E]'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {/* Legend */}
      <div className="flex flex-wrap items-center gap-4 text-xs font-medium text-stone-700 mb-4 bg-white px-4 py-2.5 rounded-xl border border-[#E5DEC9]">
        <span className="font-bold text-[#14213D]">Chú giải:</span>
        <span className="inline-flex items-center gap-1.5">
          <span className="w-3 h-3 rounded-full bg-[#B91C1C]" /> Biên giới Tây Nam
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="w-3 h-3 rounded-full bg-[#14213D]" /> Biên giới phía Bắc
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="w-3 h-3 rounded-full bg-[#0369A1]" /> Biển, đảo Việt Nam
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Map */}
        <div className="lg:col-span-8">
          <InteractiveMap
            locations={filtered}
            selectedId={selectedLoc.id}
            onSelectLocation={(loc) => setSelectedLoc(loc)}
          />
        </div>

        {/* Detail Panel + Location Picker */}
        <div className="lg:col-span-4 space-y-4">
          <div className="bg-white rounded-2xl border border-[#B48A3E] p-5 shadow-sm">
            <div className="flex items-center justify-between gap-2 mb-2">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#991B1B]">
                {topicLabel(selectedLoc.topic)}
              </span>
              <span className="font-mono-code text-xs font-semibold px-2 py-0.5 rounded bg-[#14213D] text-[#FBBF24]">
                {selectedLoc.period}
              </span>
            </div>

            <h2 className="font-display font-bold text-xl text-[#14213D] flex items-start gap-2">
              <MapPin className="w-5 h-5 text-[#B91C1C] shrink-0 mt-1" />
              <span>{selectedLoc.name}</span>
            </h2>

            <div className="mt-4 space-y-3 text-sm text-stone-700">
              <div>
                <span className="font-bold text-[#14213D] block text-xs uppercase tracking-wider mb-0.5">
                  Sự kiện tiêu biểu
                </span>
                <p>{selectedLoc.shortEvent}</p>
              </div>
              <div className="p-3 rounded-xl bg-[#F7F3EB] border border-[#E5DEC9]">
                <span className="font-bold text-[#14213D] block text-xs uppercase tracking-wider mb-0.5">
                  Vị trí địa lý
                </span>
                <p className="text-xs sm:text-sm">{selectedLoc.geographyDetail}</p>
              </div>
              <div className="p-3 rounded-xl bg-[#14213D] text-[#F7F3EB]">
                <span className="font-bold text-[#FBBF24] flex items-center gap-1 text-xs uppercase tracking-wider mb-1">
                  <ShieldCheck className="w-3.5 h-3.5" /> Ý nghĩa chiến lược
                </span>
                <p className="text-xs sm:text-sm text-[#E5DEC9]">{selectedLoc.strategicSignificance}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-[#E5DEC9] p-4 max-h-60 overflow-y-auto space-y-1.5">
            <div className="text-xs font-bold uppercase tracking-wider text-stone-500 px-1 mb-2">
              Danh sách địa danh ({filtered.length})
            </div>
            {filtered.map((loc) => (
              <button
                key={loc.id}
                onClick={() => setSelectedLoc(loc)}
                className={`w-full text-left px-3 py-2 rounded-lg text-xs font-medium transition-colors cursor-pointer flex items-center justify-between ${
                  loc.id === selectedLoc.id
                    ? 'bg-[#991B1B] text-white'
                    : 'hover:bg-[#F7F3EB] text-[#14213D]'
                }`}
              >
                <span className="truncate">{loc.name}</span>
                <span className="font-mono-code text-[10px] opacity-80 ml-2 shrink-0">
                  {loc.period}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
