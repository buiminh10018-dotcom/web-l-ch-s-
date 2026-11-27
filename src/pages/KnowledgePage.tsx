import React, { useState, useEffect } from 'react';
import { CHAPTERS } from '../data/chapters';
import { SafeImage } from '../components/SafeImage';
import {
  BookOpen,
  CheckCircle2,
  Bookmark,
  Lightbulb,
  HelpCircle,
  ChevronLeft,
  ChevronRight,
  Clock
} from 'lucide-react';

interface KnowledgePageProps {
  initialChapterId?: string;
}

const STORAGE_KEY = 'dans_completed_chapters_v1';

export const KnowledgePage: React.FC<KnowledgePageProps> = ({ initialChapterId }) => {
  const [activeId, setActiveId] = useState<string>(initialChapterId || CHAPTERS[0].id);
  const [completedIds, setCompletedIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [quickAnswers, setQuickAnswers] = useState<Record<string, number>>({});

  useEffect(() => {
    if (initialChapterId && CHAPTERS.some((c) => c.id === initialChapterId)) {
      setActiveId(initialChapterId);
    }
  }, [initialChapterId]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(completedIds));
    } catch {
      // ignore storage errors
    }
  }, [completedIds]);

  const currentIndex = CHAPTERS.findIndex((c) => c.id === activeId);
  const chapter = CHAPTERS[currentIndex >= 0 ? currentIndex : 0];
  const isCompleted = completedIds.includes(chapter.id);

  const toggleComplete = (id: string) => {
    setCompletedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const highlightKeywords = (text: string, keywords: string[]) => {
    if (!keywords.length) return text;
    const escaped = keywords.map((k) => k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
    const regex = new RegExp(`(${escaped.join('|')})`, 'gi');
    const parts = text.split(regex);
    return parts.map((part, idx) => {
      const isMatch = keywords.some((k) => k.toLowerCase() === part.toLowerCase());
      if (isMatch) {
        return (
          <mark
            key={idx}
            className="bg-[#FEF3C7] text-[#991B1B] font-semibold px-1 py-0.5 rounded"
          >
            {part}
          </mark>
        );
      }
      return <React.Fragment key={idx}>{part}</React.Fragment>;
    });
  };

  const completionPercent = Math.round((completedIds.length / CHAPTERS.length) * 100);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-10 animate-fade-up">
      {/* Header + Chapter Progress */}
      <div className="bg-white rounded-2xl border border-[#E5DEC9] p-5 sm:p-6 shadow-sm mb-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-[#991B1B]">
              Kiến thức trọng tâm · Lịch sử 12
            </span>
            <h1 className="font-display font-bold text-2xl sm:text-3xl text-[#14213D] mt-1">
              Hệ thống kiến thức 4 chương
            </h1>
          </div>

          <div className="w-full md:w-72">
            <div className="flex items-center justify-between text-xs font-semibold text-[#14213D] mb-1.5">
              <span>Tiến độ hoàn thành</span>
              <span className="font-mono-code text-[#991B1B]">
                {completedIds.length}/{CHAPTERS.length} chương ({completionPercent}%)
              </span>
            </div>
            <div className="h-2.5 w-full rounded-full bg-[#EFE9DC] overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-[#991B1B] to-[#D4AF37] transition-all duration-300"
                style={{ width: `${completionPercent}%` }}
              />
            </div>
          </div>
        </div>

        {/* Chapter tabs */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 mt-6">
          {CHAPTERS.map((c) => {
            const active = c.id === chapter.id;
            const done = completedIds.includes(c.id);
            return (
              <button
                key={c.id}
                onClick={() => {
                  setActiveId(c.id);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className={`p-3 rounded-xl border text-left transition-all cursor-pointer flex items-start justify-between gap-2 ${
                  active
                    ? 'bg-[#14213D] text-white border-[#D4AF37] shadow-md'
                    : 'bg-[#F7F3EB] text-[#14213D] border-[#E5DEC9] hover:border-[#B48A3E]'
                }`}
              >
                <div>
                  <div
                    className={`text-[11px] font-bold uppercase tracking-wider ${
                      active ? 'text-[#FBBF24]' : 'text-[#991B1B]'
                    }`}
                  >
                    Chương {c.number} · {c.period}
                  </div>
                  <div className="text-xs sm:text-sm font-semibold mt-0.5 line-clamp-2">
                    {c.title}
                  </div>
                </div>
                {done && (
                  <CheckCircle2
                    className={`w-4 h-4 shrink-0 mt-0.5 ${
                      active ? 'text-emerald-400' : 'text-emerald-600'
                    }`}
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Article */}
      <article className="bg-white rounded-3xl border border-[#E5DEC9] shadow-sm overflow-hidden">
        {/* Chapter Hero */}
        <div className="grid grid-cols-1 lg:grid-cols-12 border-b border-[#E5DEC9]">
          <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-center">
            <div className="flex flex-wrap items-center gap-2 mb-3">
              <span className="px-3 py-1 rounded-full bg-[#991B1B] text-white text-xs font-semibold">
                Chương {chapter.number}
              </span>
              <span className="px-3 py-1 rounded-full bg-[#EFE9DC] text-[#14213D] font-mono-code text-xs font-semibold">
                {chapter.period}
              </span>
              <span className="inline-flex items-center gap-1 text-xs text-stone-500">
                <Clock className="w-3.5 h-3.5" /> ~{chapter.readTimeMinutes} phút đọc
              </span>
            </div>

            <h2 className="font-display font-bold text-2xl sm:text-4xl text-[#14213D] leading-tight">
              {chapter.title}
            </h2>
            <p className="mt-4 text-sm sm:text-base text-stone-700 leading-relaxed">
              {chapter.summary}
            </p>
          </div>

          <div className="lg:col-span-5 bg-[#0F1419] flex flex-col">
            <div className="h-56 sm:h-64 lg:flex-1 overflow-hidden">
              <SafeImage
                src={chapter.imageUrl}
                alt={chapter.imageCaption}
                fallbackSource={chapter.imageSource}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="px-4 py-2.5 bg-[#14213D] text-[#E5DEC9] text-xs">
              <p className="font-medium">{chapter.imageCaption}</p>
              <p className="text-[11px] text-[#D4AF37] mt-0.5">Nguồn: {chapter.imageSource}</p>
            </div>
          </div>
        </div>

        {/* Sections */}
        <div className="p-6 sm:p-10 max-w-4xl mx-auto space-y-8">
          {chapter.sections.map((sec) => (
            <section key={sec.id} className="space-y-3">
              <h3 className="font-display font-bold text-xl sm:text-2xl text-[#14213D] border-l-4 border-[#B91C1C] pl-3">
                {sec.heading}
              </h3>

              {sec.paragraphs.map((p, idx) => (
                <p key={idx} className="text-[15px] sm:text-base text-stone-800 leading-relaxed">
                  {highlightKeywords(p, sec.keywords)}
                </p>
              ))}

              {sec.bulletPoints && (
                <ul className="mt-3 space-y-2 bg-[#F7F3EB] p-4 rounded-xl border border-[#E5DEC9]">
                  {sec.bulletPoints.map((bp, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-sm sm:text-[15px] text-stone-800">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#B91C1C] mt-2 shrink-0" />
                      <span>{highlightKeywords(bp, sec.keywords)}</span>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}

          {/* Em cần ghi nhớ */}
          <div className="bg-[#FFFBEB] border border-[#F59E0B]/40 rounded-2xl p-5 sm:p-6">
            <div className="flex items-center gap-2 text-[#92400E] font-display font-bold text-lg mb-3">
              <Bookmark className="w-5 h-5 text-[#B48A3E]" />
              Em cần ghi nhớ
            </div>
            <ul className="space-y-2">
              {chapter.rememberPoints.map((pt, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-sm sm:text-[15px] text-stone-800">
                  <CheckCircle2 className="w-4 h-4 text-[#B48A3E] mt-1 shrink-0" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Mở rộng kiến thức */}
          <div className="bg-[#14213D] text-[#F7F3EB] rounded-2xl p-5 sm:p-6 border border-[#D4AF37]/40">
            <div className="flex items-center gap-2 text-[#FBBF24] font-display font-bold text-lg mb-2">
              <Lightbulb className="w-5 h-5" />
              {chapter.expandedTitle}
            </div>
            <p className="text-sm sm:text-[15px] text-[#E5DEC9] leading-relaxed">
              {chapter.expandedContent}
            </p>
          </div>

          {/* Quick Check Questions */}
          <div className="bg-[#F7F3EB] border border-[#E5DEC9] rounded-2xl p-5 sm:p-6 space-y-5">
            <div className="flex items-center gap-2 text-[#14213D] font-display font-bold text-lg">
              <HelpCircle className="w-5 h-5 text-[#B91C1C]" />
              Kiểm tra nhanh cuối Chương {chapter.number}
            </div>

            {chapter.quickCheck.map((q, qIdx) => {
              const selected = quickAnswers[q.id];
              const answered = selected !== undefined;
              return (
                <div key={q.id} className="bg-white rounded-xl p-4 border border-[#E5DEC9]">
                  <p className="font-semibold text-sm sm:text-base text-[#14213D] mb-3">
                    Câu {qIdx + 1}: {q.question}
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {q.options.map((opt, oIdx) => {
                      let btnStyle =
                        'bg-[#F7F3EB] hover:bg-[#EFE9DC] border-[#E5DEC9] text-stone-800';
                      if (answered) {
                        if (oIdx === q.correctIndex) {
                          btnStyle = 'bg-emerald-50 border-emerald-500 text-emerald-900 font-medium';
                        } else if (oIdx === selected) {
                          btnStyle = 'bg-red-50 border-red-400 text-red-900';
                        }
                      }
                      return (
                        <button
                          key={oIdx}
                          onClick={() => setQuickAnswers((prev) => ({ ...prev, [q.id]: oIdx }))}
                          className={`text-left text-xs sm:text-sm p-3 rounded-lg border transition-colors cursor-pointer ${btnStyle}`}
                        >
                          <span className="font-bold mr-1.5">{String.fromCharCode(65 + oIdx)}.</span>
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                  {answered && (
                    <div className="mt-3 text-xs sm:text-sm p-3 rounded-lg bg-[#EFE9DC] text-[#14213D]">
                      <strong className="text-[#991B1B]">Giải thích: </strong>
                      {q.explanation}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Chapter Completion & Navigation */}
          <div className="pt-4 border-t border-[#E5DEC9] flex flex-col sm:flex-row items-center justify-between gap-4">
            <button
              onClick={() => toggleComplete(chapter.id)}
              className={`w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl font-semibold text-sm transition-all cursor-pointer ${
                isCompleted
                  ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                  : 'bg-[#991B1B] text-white hover:bg-[#B91C1C]'
              }`}
            >
              <BookOpen className="w-4 h-4" />
              {isCompleted ? 'Đã hoàn thành chương này ✓' : 'Đánh dấu đã hoàn thành chương'}
            </button>

            <div className="flex items-center gap-2 w-full sm:w-auto justify-between sm:justify-end">
              <button
                disabled={currentIndex <= 0}
                onClick={() => {
                  setActiveId(CHAPTERS[currentIndex - 1].id);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="inline-flex items-center gap-1 px-4 py-2.5 rounded-xl border border-[#E5DEC9] bg-white text-sm font-medium text-[#14213D] disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
              >
                <ChevronLeft className="w-4 h-4" /> Chương trước
              </button>
              <button
                disabled={currentIndex >= CHAPTERS.length - 1}
                onClick={() => {
                  setActiveId(CHAPTERS[currentIndex + 1].id);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="inline-flex items-center gap-1 px-4 py-2.5 rounded-xl border border-[#E5DEC9] bg-white text-sm font-medium text-[#14213D] disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
              >
                Chương sau <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </article>
    </div>
  );
};
