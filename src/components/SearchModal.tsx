import React, { useState, useMemo, useEffect, useRef } from 'react';
import type { PageId } from '../types';
import { CHAPTERS } from '../data/chapters';
import { TIMELINE_EVENTS } from '../data/timeline';
import { MAP_LOCATIONS } from '../data/mapPoints';
import { HISTORICAL_PHOTOS, DOCUMENTARY_VIDEOS } from '../data/media';
import { HISTORICAL_DOCUMENTS } from '../data/documents';
import { Search, X, ArrowRight, BookOpen, Clock, MapPin, Image, Film, FileText } from 'lucide-react';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (page: PageId, subId?: string) => void;
}

interface SearchHit {
  id: string;
  type: 'Kiến thức' | 'Dòng thời gian' | 'Bản đồ' | 'Hình ảnh' | 'Video' | 'Tư liệu';
  title: string;
  subtitle: string;
  page: PageId;
  subId?: string;
}

export const SearchModal: React.FC<SearchModalProps> = ({ isOpen, onClose, onNavigate }) => {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 60);
    } else {
      setQuery('');
    }
  }, [isOpen]);

  const allItems = useMemo<SearchHit[]>(() => {
    const items: SearchHit[] = [];
    CHAPTERS.forEach((c) =>
      items.push({
        id: c.id,
        type: 'Kiến thức',
        title: `Chương ${c.number}: ${c.title}`,
        subtitle: c.summary,
        page: 'knowledge',
        subId: c.id
      })
    );
    TIMELINE_EVENTS.forEach((t) =>
      items.push({
        id: t.id,
        type: 'Dòng thời gian',
        title: `${t.dateLabel} – ${t.title}`,
        subtitle: t.shortDesc,
        page: 'timeline'
      })
    );
    MAP_LOCATIONS.forEach((m) =>
      items.push({
        id: m.id,
        type: 'Bản đồ',
        title: m.name,
        subtitle: `${m.period} – ${m.shortEvent}`,
        page: 'map'
      })
    );
    HISTORICAL_PHOTOS.forEach((p) =>
      items.push({
        id: p.id,
        type: 'Hình ảnh',
        title: p.title,
        subtitle: p.caption,
        page: 'gallery'
      })
    );
    DOCUMENTARY_VIDEOS.forEach((v) =>
      items.push({
        id: v.id,
        type: 'Video',
        title: v.title,
        subtitle: v.channel,
        page: 'cinema'
      })
    );
    HISTORICAL_DOCUMENTS.forEach((d) =>
      items.push({
        id: d.id,
        type: 'Tư liệu',
        title: d.title,
        subtitle: `${d.date} · ${d.authorOrIssuer}`,
        page: 'documents'
      })
    );
    return items;
  }, []);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return allItems.slice(0, 8);
    return allItems
      .filter(
        (item) =>
          item.title.toLowerCase().includes(q) ||
          item.subtitle.toLowerCase().includes(q) ||
          item.type.toLowerCase().includes(q)
      )
      .slice(0, 12);
  }, [query, allItems]);

  if (!isOpen) return null;

  const getIcon = (type: SearchHit['type']) => {
    switch (type) {
      case 'Kiến thức':
        return <BookOpen className="w-4 h-4 text-[#B91C1C]" />;
      case 'Dòng thời gian':
        return <Clock className="w-4 h-4 text-[#B48A3E]" />;
      case 'Bản đồ':
        return <MapPin className="w-4 h-4 text-emerald-700" />;
      case 'Hình ảnh':
        return <Image className="w-4 h-4 text-sky-700" />;
      case 'Video':
        return <Film className="w-4 h-4 text-purple-700" />;
      case 'Tư liệu':
        return <FileText className="w-4 h-4 text-amber-700" />;
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-start justify-center pt-16 px-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl bg-[#F7F3EB] rounded-2xl border border-[#B48A3E]/50 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-4 py-3.5 bg-white border-b border-[#E5DEC9]">
          <Search className="w-5 h-5 text-[#B48A3E]" />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Tìm sự kiện, địa danh (Gạc Ma, Vị Xuyên, Tây Ninh...), tư liệu..."
            className="w-full bg-transparent text-sm sm:text-base text-[#1A1A1A] placeholder:text-stone-400 focus:outline-none"
          />
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg hover:bg-stone-100 text-stone-500 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto divide-y divide-[#E5DEC9]">
          {results.length === 0 ? (
            <div className="p-8 text-center text-stone-500 text-sm">
              Không tìm thấy học liệu phù hợp với từ khóa "{query}".
            </div>
          ) : (
            results.map((hit) => (
              <button
                key={`${hit.type}-${hit.id}`}
                onClick={() => {
                  onNavigate(hit.page, hit.subId);
                  onClose();
                }}
                className="w-full text-left px-4 py-3 hover:bg-[#EFE9DC] transition-colors flex items-start gap-3 cursor-pointer"
              >
                <div className="mt-0.5 p-2 rounded-lg bg-white border border-[#E5DEC9] shrink-0">
                  {getIcon(hit.type)}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-0.5">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-[#991B1B]">
                      {hit.type}
                    </span>
                  </div>
                  <p className="font-semibold text-sm text-[#14213D] truncate">{hit.title}</p>
                  <p className="text-xs text-stone-600 line-clamp-1 mt-0.5">{hit.subtitle}</p>
                </div>
                <ArrowRight className="w-4 h-4 text-stone-400 self-center shrink-0" />
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
