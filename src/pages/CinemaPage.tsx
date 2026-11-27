import React, { useState } from 'react';
import { DOCUMENTARY_VIDEOS } from '../data/media';
import { Film, ExternalLink, HelpCircle, ChevronDown, ChevronUp, PlayCircle } from 'lucide-react';

export const CinemaPage: React.FC = () => {
  const [selectedId, setSelectedId] = useState(DOCUMENTARY_VIDEOS[0].id);
  const [openHints, setOpenHints] = useState<Record<string, boolean>>({});

  const activeVideo =
    DOCUMENTARY_VIDEOS.find((v) => v.id === selectedId) || DOCUMENTARY_VIDEOS[0];

  const toggleHint = (key: string) => {
    setOpenHints((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="bg-[#0F1419] text-[#F7F3EB] min-h-[calc(100vh-4rem)] py-8 sm:py-12 animate-fade-up">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="mb-8">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#FBBF24]">
            <Film className="w-4 h-4" /> Phòng chiếu phim tài liệu
          </span>
          <h1 className="font-display font-bold text-2xl sm:text-4xl text-white mt-1">
            Thước phim ký ức bảo vệ Tổ quốc
          </h1>
          <p className="text-sm text-[#E5DEC9]/80 mt-2 max-w-2xl">
            Tuyển chọn các phim tài liệu chính thống từ VTV, VTC và Điện ảnh Quân đội nhân dân. Sau khi xem, hãy trả lời các câu hỏi khai thác kiến thức bên dưới.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Main Video Player */}
          <div className="lg:col-span-8 space-y-6">
            <div className="rounded-2xl overflow-hidden border border-[#B48A3E]/40 bg-black shadow-2xl">
              <div className="aspect-video w-full">
                <iframe
                  key={activeVideo.youtubeId}
                  src={`https://www.youtube.com/embed/${activeVideo.youtubeId}?rel=0`}
                  title={activeVideo.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="w-full h-full border-0"
                />
              </div>
              <div className="p-5 sm:p-6 bg-[#14213D]">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <span className="px-2.5 py-1 rounded bg-[#991B1B] text-white text-xs font-semibold">
                    {activeVideo.channel}
                  </span>
                  <a
                    href={activeVideo.youtubeUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-xs text-[#FBBF24] hover:underline"
                  >
                    Mở trên YouTube <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
                <h2 className="font-display font-bold text-xl sm:text-2xl text-white">
                  {activeVideo.title}
                </h2>
                <p className="text-sm text-[#E5DEC9] mt-2 leading-relaxed">{activeVideo.summary}</p>
              </div>
            </div>

            {/* Knowledge Mining Questions */}
            <div className="bg-[#14213D] rounded-2xl border border-[#B48A3E]/30 p-5 sm:p-6 space-y-4">
              <div className="flex items-center gap-2 text-[#FBBF24] font-display font-bold text-lg">
                <HelpCircle className="w-5 h-5" />
                Câu hỏi khai thác kiến thức sau khi xem phim
              </div>

              {activeVideo.questions.map((q, idx) => {
                const key = `${activeVideo.id}-${idx}`;
                const open = !!openHints[key];
                return (
                  <div
                    key={key}
                    className="bg-[#0F1419]/80 rounded-xl p-4 border border-white/10"
                  >
                    <p className="text-sm sm:text-base font-medium text-white">
                      Câu {idx + 1}: {q.question}
                    </p>
                    <button
                      onClick={() => toggleHint(key)}
                      className="mt-2.5 inline-flex items-center gap-1 text-xs font-semibold text-[#FBBF24] hover:text-[#FDE68A] cursor-pointer"
                    >
                      {open ? (
                        <>
                          Ẩn gợi ý trả lời <ChevronUp className="w-3.5 h-3.5" />
                        </>
                      ) : (
                        <>
                          Xem gợi ý trả lời <ChevronDown className="w-3.5 h-3.5" />
                        </>
                      )}
                    </button>
                    {open && (
                      <p className="mt-2.5 text-xs sm:text-sm text-[#E5DEC9] bg-white/5 p-3 rounded-lg border-l-2 border-[#D4AF37]">
                        {q.suggestedAnswer}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Playlist Sidebar */}
          <div className="lg:col-span-4 space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-widest text-[#D4AF37] px-1">
              Danh sách phim tài liệu ({DOCUMENTARY_VIDEOS.length})
            </h3>
            {DOCUMENTARY_VIDEOS.map((vid, idx) => {
              const active = vid.id === activeVideo.id;
              return (
                <button
                  key={vid.id}
                  onClick={() => setSelectedId(vid.id)}
                  className={`w-full text-left p-4 rounded-2xl border transition-all cursor-pointer flex items-start gap-3 ${
                    active
                      ? 'bg-[#991B1B] border-[#D4AF37] text-white shadow-lg'
                      : 'bg-[#14213D]/80 border-white/10 text-[#E5DEC9] hover:border-[#B48A3E]/60'
                  }`}
                >
                  <PlayCircle
                    className={`w-5 h-5 mt-0.5 shrink-0 ${
                      active ? 'text-[#FBBF24]' : 'text-[#D4AF37]/70'
                    }`}
                  />
                  <div>
                    <div className="text-[11px] uppercase tracking-wider opacity-80">
                      Phim {idx + 1} · {vid.channel}
                    </div>
                    <div className="font-semibold text-sm mt-1 leading-snug">{vid.title}</div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
