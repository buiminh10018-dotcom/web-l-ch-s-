import React, { useState } from 'react';
import { HISTORICAL_PHOTOS } from '../data/media';
import type { HistoricalPhoto } from '../types';
import { SafeImage } from '../components/SafeImage';
import { InfographicViewer } from '../components/InfographicViewer';
import { ZoomIn, X, MapPin, Calendar, ExternalLink, Layers, Image as ImageIcon } from 'lucide-react';

export const GalleryPage: React.FC = () => {
  const [filter, setFilter] = useState<'all' | HistoricalPhoto['topic']>('all');
  const [lightboxPhoto, setLightboxPhoto] = useState<HistoricalPhoto | null>(null);

  const filtered =
    filter === 'all' ? HISTORICAL_PHOTOS : HISTORICAL_PHOTOS.filter((p) => p.topic === filter);

  const filters: { id: 'all' | HistoricalPhoto['topic']; label: string }[] = [
    { id: 'all', label: `Tất cả (${HISTORICAL_PHOTOS.length})` },
    { id: 'tay-nam', label: 'Biên giới Tây Nam' },
    { id: 'phia-bac', label: 'Biên giới phía Bắc' },
    { id: 'bien-dao', label: 'Biển, đảo Tổ quốc' }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-14 animate-fade-up">
      {/* Photo Archive Section */}
      <section>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#991B1B]">
              <ImageIcon className="w-3.5 h-3.5" /> Thư viện hình ảnh lịch sử
            </span>
            <h1 className="font-display font-bold text-2xl sm:text-4xl text-[#14213D] mt-1">
              Ký ức qua ảnh tư liệu &amp; di tích thực tế
            </h1>
            <p className="text-sm text-stone-600 mt-2 max-w-2xl">
              Toàn bộ hình ảnh dưới đây là ảnh tư liệu, di tích và hoạt động thực tế có nguồn xác thực từ Wikimedia Commons (không sử dụng ảnh AI giả lập). Nhấn vào từng ảnh để xem phóng to.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {filters.map((f) => (
              <button
                key={f.id}
                onClick={() => setFilter(f.id)}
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

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((photo) => (
            <div
              key={photo.id}
              onClick={() => setLightboxPhoto(photo)}
              className="group bg-white rounded-2xl border border-[#E5DEC9] overflow-hidden shadow-sm hover:shadow-xl transition-all cursor-pointer flex flex-col"
            >
              <div className="relative h-56 overflow-hidden bg-[#0F1419]">
                <SafeImage
                  src={photo.imageUrl}
                  alt={photo.title}
                  fallbackSource={`${photo.sourceName} (${photo.author})`}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors flex items-center justify-center">
                  <span className="opacity-0 group-hover:opacity-100 transition-opacity inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/90 text-[#14213D] text-xs font-semibold shadow">
                    <ZoomIn className="w-3.5 h-3.5" /> Xem phóng to
                  </span>
                </div>
                <span className="absolute top-3 left-3 px-2.5 py-1 rounded bg-[#0F1419]/80 text-[#FDE68A] text-[10px] font-semibold uppercase tracking-wider">
                  {photo.categoryLabel}
                </span>
              </div>

              <div className="p-5 flex-1 flex flex-col">
                <h3 className="font-display font-bold text-base text-[#14213D] leading-snug">
                  {photo.title}
                </h3>
                <p className="text-xs text-stone-600 mt-2 line-clamp-3 flex-1">{photo.caption}</p>
                <div className="mt-4 pt-3 border-t border-[#E5DEC9] space-y-1 text-[11px] text-stone-500">
                  <div className="flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-[#B48A3E]" />
                    <span>{photo.dateOrPeriod}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-[#991B1B]" />
                    <span>{photo.location}</span>
                  </div>
                  <div className="text-[#14213D] font-medium pt-1">
                    Nguồn: {photo.sourceName} · {photo.author} ({photo.license})
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Infographic & Mindmap Section */}
      <section className="pt-8 border-t border-[#E5DEC9]">
        <div className="mb-6">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#991B1B]">
            <Layers className="w-3.5 h-3.5" /> Sơ đồ tư duy &amp; Infographic
          </span>
          <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#14213D] mt-1">
            Học liệu trực quan hệ thống hóa kiến thức
          </h2>
          <p className="text-sm text-stone-600 mt-1">
            Nhấn vào từng Infographic để phóng to toàn màn hình hoặc tải xuống phục vụ thuyết trình trên lớp.
          </p>
        </div>

        <InfographicViewer />
      </section>

      {/* Lightbox Modal */}
      {lightboxPhoto && (
        <div
          className="fixed inset-0 z-50 bg-black/88 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setLightboxPhoto(null)}
        >
          <div
            className="max-w-4xl w-full bg-[#0F1419] text-[#F7F3EB] rounded-2xl border border-[#B48A3E]/50 overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-3 border-b border-white/10">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#FBBF24]">
                {lightboxPhoto.categoryLabel}
              </span>
              <button
                onClick={() => setLightboxPhoto(null)}
                className="p-1.5 rounded-lg hover:bg-white/10 text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="max-h-[62vh] bg-black flex items-center justify-center overflow-hidden">
              <SafeImage
                src={lightboxPhoto.imageUrl}
                alt={lightboxPhoto.title}
                fallbackSource={lightboxPhoto.sourceName}
                className="max-h-[62vh] w-auto object-contain"
              />
            </div>
            <div className="p-5 sm:p-6 space-y-2">
              <h3 className="font-display font-bold text-lg sm:text-xl text-white">
                {lightboxPhoto.title}
              </h3>
              <p className="text-sm text-[#E5DEC9] leading-relaxed">{lightboxPhoto.caption}</p>
              <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-white/10 text-xs text-[#D4AF37]">
                <span>
                  {lightboxPhoto.dateOrPeriod} · {lightboxPhoto.location}
                </span>
                <a
                  href={lightboxPhoto.sourceUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 hover:underline text-[#FDE68A]"
                >
                  Nguồn gốc ({lightboxPhoto.sourceName}) <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
