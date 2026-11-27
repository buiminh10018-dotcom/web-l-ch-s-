import React from 'react';
import type { PageId } from '../types';
import { CHAPTERS } from '../data/chapters';
import { TIMELINE_EVENTS } from '../data/timeline';
import { HISTORICAL_PHOTOS, DOCUMENTARY_VIDEOS } from '../data/media';
import { HISTORICAL_DOCUMENTS } from '../data/documents';
import { QUIZ_QUESTIONS } from '../data/quiz';
import { SafeImage } from '../components/SafeImage';
import {
  ArrowRight,
  Shield,
  Anchor,
  Compass,
  Clock,
  Image,
  Film,
  FileText,
  HelpCircle,
  Quote
} from 'lucide-react';

interface HomePageProps {
  onNavigate: (page: PageId, subId?: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
  const majorMilestones = TIMELINE_EVENTS.filter((e) => e.isMajor).slice(0, 4);

  const stats = [
    { label: 'Dấu mốc lịch sử', value: TIMELINE_EVENTS.length, icon: Clock, page: 'timeline' as PageId },
    { label: 'Hình ảnh tư liệu', value: HISTORICAL_PHOTOS.length, icon: Image, page: 'gallery' as PageId },
    { label: 'Phim tài liệu', value: DOCUMENTARY_VIDEOS.length, icon: Film, page: 'cinema' as PageId },
    { label: 'Đoạn trích tư liệu', value: HISTORICAL_DOCUMENTS.length, icon: FileText, page: 'documents' as PageId },
    { label: 'Câu hỏi ôn tập', value: QUIZ_QUESTIONS.length, icon: HelpCircle, page: 'quiz' as PageId }
  ];

  return (
    <div className="animate-fade-up">
      {/* Hero Banner */}
      <section className="relative overflow-hidden bg-[#0F1419] text-[#F7F3EB]">
        <div className="absolute inset-0 opacity-25">
          <SafeImage
            src={HISTORICAL_PHOTOS[6].imageUrl}
            alt="Chiến sĩ Hải quân nhân dân Việt Nam tại Trường Sa"
            className="w-full h-full object-cover object-center scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0F1419]/80 via-[#14213D]/85 to-[#0F1419]" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-16 sm:py-24 lg:py-28">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#991B1B]/90 border border-[#D4AF37]/60 text-[#FDE68A] text-xs font-medium tracking-wider uppercase mb-6">
              <Compass className="w-3.5 h-3.5" />
              Bảo tàng lịch sử trực tuyến · Lịch sử 12 – Chủ đề 4
            </div>

            <h1 className="font-display font-extrabold text-3xl sm:text-5xl lg:text-6xl leading-tight tracking-tight text-white">
              ĐẤU TRANH BẢO VỆ TỔ QUỐC TỪ SAU THÁNG 4/1975 ĐẾN NAY
            </h1>

            <p className="mt-5 text-base sm:text-lg text-[#E5DEC9] leading-relaxed max-w-2xl">
              Hành trình giữ gìn độc lập, chủ quyền và toàn vẹn lãnh thổ thiêng liêng của dân tộc Việt Nam trên tuyến biên giới Tây Nam, biên giới phía Bắc và giữa trùng khơi Biển Đông.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button
                onClick={() => onNavigate('knowledge', 'chuong-1')}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#B91C1C] hover:bg-[#991B1B] text-white font-semibold text-sm sm:text-base shadow-lg shadow-[#991B1B]/30 border border-[#D4AF37]/50 transition-all cursor-pointer"
              >
                BẮT ĐẦU KHÁM PHÁ
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={() => onNavigate('activities')}
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-white/10 hover:bg-white/15 text-[#F7F3EB] font-medium text-sm sm:text-base border border-white/20 transition-all cursor-pointer"
              >
                Trải nghiệm tương tác
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Statistics Strip */}
      <section className="bg-[#14213D] border-y border-[#B48A3E]/30 text-[#F7F3EB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {stats.map((st) => {
              const Icon = st.icon;
              return (
                <button
                  key={st.label}
                  onClick={() => onNavigate(st.page)}
                  className="flex items-center gap-3 p-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 transition-colors text-left cursor-pointer"
                >
                  <div className="p-2.5 rounded-lg bg-[#991B1B]/80 text-[#FBBF24] shrink-0">
                    <Icon className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="font-mono-code font-bold text-xl text-white">{st.value}</div>
                    <div className="text-xs text-[#E5DEC9]/80">{st.label}</div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3 Core Focus Cards */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-14">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <span className="text-xs font-semibold uppercase tracking-widest text-[#991B1B]">
              Nội dung trọng tâm
            </span>
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#14213D] mt-1">
              Ba mặt trận bảo vệ chủ quyền Tổ quốc
            </h2>
          </div>
          <button
            onClick={() => onNavigate('knowledge')}
            className="text-sm font-semibold text-[#991B1B] hover:text-[#B91C1C] inline-flex items-center gap-1 cursor-pointer"
          >
            Xem toàn bộ 4 chương kiến thức <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              chapter: CHAPTERS[0],
              icon: Shield,
              accent: 'border-t-[#B91C1C]',
              badge: 'Biên giới Tây Nam · 1975–1979'
            },
            {
              chapter: CHAPTERS[1],
              icon: Shield,
              accent: 'border-t-[#14213D]',
              badge: 'Biên giới phía Bắc · 1979–1989'
            },
            {
              chapter: CHAPTERS[2],
              icon: Anchor,
              accent: 'border-t-[#0369A1]',
              badge: 'Chủ quyền biển, đảo · 1975–nay'
            }
          ].map(({ chapter, icon: Icon, accent, badge }) => (
            <div
              key={chapter.id}
              onClick={() => onNavigate('knowledge', chapter.id)}
              className={`group bg-white rounded-2xl border border-[#E5DEC9] border-t-4 ${accent} shadow-sm hover:shadow-xl transition-all overflow-hidden cursor-pointer flex flex-col`}
            >
              <div className="h-44 overflow-hidden relative">
                <SafeImage
                  src={chapter.imageUrl}
                  alt={chapter.title}
                  fallbackSource={chapter.imageSource}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-[#0F1419]/85 text-[#FDE68A] text-[11px] font-medium">
                  {badge}
                </span>
              </div>
              <div className="p-5 flex-1 flex flex-col">
                <div className="flex items-center gap-2 text-[#991B1B] text-xs font-bold uppercase tracking-wider mb-1.5">
                  <Icon className="w-4 h-4" />
                  Chương {chapter.number}
                </div>
                <h3 className="font-display font-bold text-lg text-[#14213D] group-hover:text-[#991B1B] transition-colors">
                  {chapter.title}
                </h3>
                <p className="text-sm text-stone-600 mt-2 line-clamp-3 flex-1">{chapter.summary}</p>
                <div className="mt-4 pt-3 border-t border-[#E5DEC9] flex items-center justify-between text-xs font-semibold text-[#14213D]">
                  <span>Đọc chi tiết</span>
                  <ArrowRight className="w-4 h-4 text-[#B48A3E] group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Highlighted Milestones */}
      <section className="bg-[#EFE9DC]/60 border-y border-[#E5DEC9] py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <span className="text-xs font-semibold uppercase tracking-widest text-[#991B1B]">
                Ký ức lịch sử
              </span>
              <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#14213D] mt-1">
                Những dấu mốc lịch sử nổi bật
              </h2>
            </div>
            <button
              onClick={() => onNavigate('timeline')}
              className="text-sm font-semibold text-[#991B1B] hover:text-[#B91C1C] inline-flex items-center gap-1 cursor-pointer"
            >
              Mở Dòng thời gian đầy đủ <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {majorMilestones.map((m) => (
              <div
                key={m.id}
                onClick={() => onNavigate('timeline')}
                className="bg-white p-5 rounded-2xl border border-[#E5DEC9] hover:border-[#B48A3E] shadow-sm transition-all cursor-pointer"
              >
                <span className="inline-block font-mono-code text-xs font-bold px-2.5 py-1 rounded bg-[#14213D] text-[#FBBF24] mb-3">
                  {m.dateLabel}
                </span>
                <h3 className="font-display font-bold text-base text-[#14213D] leading-snug">
                  {m.title}
                </h3>
                <p className="text-xs text-stone-600 mt-2 leading-relaxed">{m.shortDesc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Verified Historical Quote */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 py-14">
        <div className="relative bg-[#14213D] text-[#F7F3EB] rounded-3xl p-8 sm:p-12 border border-[#B48A3E]/50 shadow-xl text-center">
          <Quote className="w-10 h-10 text-[#D4AF37]/50 mx-auto mb-4" />
          <blockquote className="font-display italic text-xl sm:text-2xl leading-relaxed text-[#FDE68A]">
            "Các vua Hùng đã có công dựng nước, Bác cháu ta phải cùng nhau giữ lấy nước."
          </blockquote>
          <p className="mt-4 text-sm text-[#E5DEC9]">
            — Lời căn dặn của Chủ tịch Hồ Chí Minh tại Đền Hùng (ngày 19/9/1954), trích từ tư liệu Bảo tàng Lịch sử Quốc gia &amp; SGK Lịch sử 12.
          </p>
        </div>
      </section>
    </div>
  );
};
