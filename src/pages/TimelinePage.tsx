import React, { useState } from 'react';
import { TIMELINE_EVENTS } from '../data/timeline';
import type { TimelineEvent } from '../types';
import { SafeImage } from '../components/SafeImage';
import { Clock, Star, X, Sparkles } from 'lucide-react';

export const TimelinePage: React.FC = () => {
  const [filter, setFilter] = useState<'all' | TimelineEvent['topic']>('all');
  const [selectedEvent, setSelectedEvent] = useState<TimelineEvent | null>(null);

  const filtered =
    filter === 'all' ? TIMELINE_EVENTS : TIMELINE_EVENTS.filter((e) => e.topic === filter);

  const topicBadge = (topic: TimelineEvent['topic']) => {
    switch (topic) {
      case 'tay-nam':
        return { label: 'Biên giới Tây Nam', cls: 'bg-red-100 text-[#991B1B]' };
      case 'phia-bac':
        return { label: 'Biên giới phía Bắc', cls: 'bg-slate-200 text-[#14213D]' };
      case 'bien-dao':
        return { label: 'Biển, đảo Tổ quốc', cls: 'bg-sky-100 text-sky-900' };
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-10 animate-fade-up">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#991B1B]">
            <Clock className="w-4 h-4" /> Dòng thời gian lịch sử (1975 – nay)
          </span>
          <h1 className="font-display font-bold text-2xl sm:text-4xl text-[#14213D] mt-1">
            Những mốc son bảo vệ Tổ quốc
          </h1>
          <p className="text-sm text-stone-600 mt-2">
            Nhấn vào từng dấu mốc để xem chi tiết diễn biến, hình ảnh và ý nghĩa lịch sử.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {[
            { id: 'all', label: `Tất cả (${TIMELINE_EVENTS.length})` },
            { id: 'tay-nam', label: 'Biên giới Tây Nam' },
            { id: 'phia-bac', label: 'Biên giới phía Bắc' },
            { id: 'bien-dao', label: 'Biển, đảo' }
          ].map((f) => (
            <button
              key={f.id}
              onClick={() => setFilter(f.id as typeof filter)}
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

      {/* Vertical Interactive Timeline */}
      <div className="relative pl-6 sm:pl-10 border-l-2 border-[#B48A3E]/50 space-y-6">
        {filtered.map((ev) => {
          const badge = topicBadge(ev.topic);
          return (
            <div key={ev.id} className="relative group">
              {/* Timeline dot */}
              <div
                className={`absolute -left-[33px] sm:-left-[49px] top-5 w-4 h-4 rounded-full border-2 border-[#F7F3EB] shadow ${
                  ev.isMajor ? 'bg-[#B91C1C] ring-4 ring-[#B91C1C]/20' : 'bg-[#14213D]'
                }`}
              />

              <div
                onClick={() => setSelectedEvent(ev)}
                className={`bg-white rounded-2xl border p-5 sm:p-6 shadow-sm hover:shadow-lg transition-all cursor-pointer ${
                  ev.isMajor
                    ? 'border-[#B48A3E] ring-1 ring-[#B48A3E]/20'
                    : 'border-[#E5DEC9] hover:border-[#B48A3E]'
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono-code font-bold text-xs sm:text-sm px-3 py-1 rounded-lg bg-[#14213D] text-[#FBBF24]">
                      {ev.dateLabel}
                    </span>
                    <span className={`px-2.5 py-1 rounded-full text-[11px] font-semibold ${badge.cls}`}>
                      {badge.label}
                    </span>
                  </div>
                  {ev.isMajor && (
                    <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#991B1B] bg-red-50 px-2.5 py-1 rounded-full">
                      <Star className="w-3 h-3 fill-[#991B1B]" /> Dấu mốc trọng đại
                    </span>
                  )}
                </div>

                <h3 className="font-display font-bold text-lg sm:text-xl text-[#14213D] group-hover:text-[#991B1B] transition-colors">
                  {ev.title}
                </h3>
                <p className="text-sm text-stone-700 mt-2 leading-relaxed">{ev.shortDesc}</p>

                <div className="mt-3 text-xs font-semibold text-[#B48A3E] flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5" /> Nhấn để xem chi tiết &amp; ý nghĩa lịch sử
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Event Detail Modal */}
      {selectedEvent && (
        <div
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelectedEvent(null)}
        >
          <div
            className="max-w-2xl w-full bg-[#F7F3EB] rounded-2xl border border-[#B48A3E] shadow-2xl overflow-hidden max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-[#14213D] text-white px-6 py-4 flex items-center justify-between">
              <span className="font-mono-code font-bold text-sm text-[#FBBF24]">
                {selectedEvent.dateLabel}
              </span>
              <button
                onClick={() => setSelectedEvent(null)}
                className="p-1 rounded-lg hover:bg-white/10 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {selectedEvent.imageUrl && (
              <div className="bg-black">
                <SafeImage
                  src={selectedEvent.imageUrl}
                  alt={selectedEvent.title}
                  className="w-full max-h-64 object-cover"
                />
                {selectedEvent.imageCaption && (
                  <p className="px-6 py-2 text-xs text-[#E5DEC9] bg-[#0F1419]">
                    {selectedEvent.imageCaption}
                  </p>
                )}
              </div>
            )}

            <div className="p-6 space-y-4">
              <h2 className="font-display font-bold text-2xl text-[#14213D]">
                {selectedEvent.title}
              </h2>
              <p className="text-sm sm:text-base text-stone-800 leading-relaxed">
                {selectedEvent.detailDesc}
              </p>
              <div className="bg-white p-4 rounded-xl border border-[#E5DEC9]">
                <span className="text-xs font-bold uppercase tracking-wider text-[#991B1B] block mb-1">
                  Ý nghĩa lịch sử
                </span>
                <p className="text-sm text-stone-800">{selectedEvent.significance}</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
