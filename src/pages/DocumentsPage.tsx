import React, { useState } from 'react';
import { HISTORICAL_DOCUMENTS } from '../data/documents';
import { FileText, ExternalLink, HelpCircle, ChevronDown, ChevronUp, Tag } from 'lucide-react';

export const DocumentsPage: React.FC = () => {
  const [openAnswers, setOpenAnswers] = useState<Record<string, boolean>>({});

  const highlightKeywords = (text: string, keywords: string[]) => {
    const escaped = keywords.map((k) => k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
    const regex = new RegExp(`(${escaped.join('|')})`, 'gi');
    return text.split(regex).map((part, idx) => {
      const matched = keywords.some((k) => k.toLowerCase() === part.toLowerCase());
      if (matched) {
        return (
          <mark
            key={idx}
            className="bg-[#FEF3C7] text-[#991B1B] font-semibold px-1 rounded"
          >
            {part}
          </mark>
        );
      }
      return <React.Fragment key={idx}>{part}</React.Fragment>;
    });
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-8 animate-fade-up">
      <div>
        <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#991B1B]">
          <FileText className="w-4 h-4" /> Hồ sơ lưu trữ &amp; Văn kiện chính thống
        </span>
        <h1 className="font-display font-bold text-2xl sm:text-4xl text-[#14213D] mt-1">
          Giải mã tư liệu lịch sử
        </h1>
        <p className="text-sm text-stone-600 mt-2 max-w-2xl">
          Đọc kỹ các đoạn trích tư liệu gốc, chú ý các từ khóa được làm nổi bật, tìm hiểu hoàn cảnh ra đời và trả lời câu hỏi phân tích.
        </p>
      </div>

      <div className="space-y-8">
        {HISTORICAL_DOCUMENTS.map((doc, dIdx) => (
          <article
            key={doc.id}
            className="bg-white rounded-3xl border border-[#E5DEC9] shadow-sm overflow-hidden"
          >
            {/* Header */}
            <div className="bg-[#14213D] text-[#F7F3EB] p-5 sm:p-7 border-b border-[#B48A3E]/40">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                <span className="px-2.5 py-1 rounded bg-[#991B1B] text-white text-xs font-semibold">
                  Tư liệu {dIdx + 1} · {doc.codeOrType}
                </span>
                <span className="font-mono-code text-xs text-[#FBBF24]">{doc.date}</span>
              </div>
              <h2 className="font-display font-bold text-xl sm:text-2xl text-white">
                {doc.title}
              </h2>
              <p className="text-xs sm:text-sm text-[#E5DEC9] mt-1">
                Cơ quan / Tác giả: <strong>{doc.authorOrIssuer}</strong>
              </p>
            </div>

            <div className="p-5 sm:p-8 space-y-6">
              {/* Excerpt in archival ivory box */}
              <div className="bg-[#F7F3EB] border-l-4 border-[#B48A3E] rounded-r-2xl p-5 sm:p-6 shadow-inner">
                <div className="text-xs font-bold uppercase tracking-wider text-[#991B1B] mb-2">
                  Đoạn trích tư liệu
                </div>
                <div className="whitespace-pre-line font-serif text-sm sm:text-base text-[#1A1A1A] leading-relaxed">
                  {highlightKeywords(doc.excerpt, doc.keywords)}
                </div>
                <div className="mt-4 pt-3 border-t border-[#E5DEC9] flex flex-wrap items-center justify-between gap-2 text-xs text-stone-600">
                  <span>Nguồn: {doc.sourceCitation}</span>
                  {doc.sourceUrl && (
                    <a
                      href={doc.sourceUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-[#991B1B] font-semibold hover:underline"
                    >
                      Tra cứu nguồn <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              </div>

              {/* Keywords */}
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1 text-xs font-bold text-[#14213D] mr-1">
                  <Tag className="w-3.5 h-3.5 text-[#B48A3E]" /> Từ khóa trọng tâm:
                </span>
                {doc.keywords.map((kw) => (
                  <span
                    key={kw}
                    className="px-2.5 py-1 rounded-full bg-[#FEF3C7] text-[#92400E] text-xs font-medium"
                  >
                    {kw}
                  </span>
                ))}
              </div>

              {/* Context & Value */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-[#F7F3EB]/70 border border-[#E5DEC9]">
                  <h3 className="font-bold text-xs uppercase tracking-wider text-[#14213D] mb-1.5">
                    Hoàn cảnh ra đời
                  </h3>
                  <p className="text-sm text-stone-700 leading-relaxed">{doc.context}</p>
                </div>
                <div className="p-4 rounded-xl bg-[#F7F3EB]/70 border border-[#E5DEC9]">
                  <h3 className="font-bold text-xs uppercase tracking-wider text-[#991B1B] mb-1.5">
                    Giá trị lịch sử &amp; pháp lý
                  </h3>
                  <p className="text-sm text-stone-700 leading-relaxed">{doc.historicalValue}</p>
                </div>
              </div>

              {/* Analysis Questions */}
              <div className="border-t border-[#E5DEC9] pt-5 space-y-3">
                <div className="flex items-center gap-2 font-display font-bold text-base text-[#14213D]">
                  <HelpCircle className="w-4 h-4 text-[#B91C1C]" />
                  Câu hỏi phân tích và nhận xét tư liệu
                </div>
                {doc.analysisQuestions.map((q, qIdx) => {
                  const key = `${doc.id}-${qIdx}`;
                  const isOpen = !!openAnswers[key];
                  return (
                    <div key={key} className="bg-[#F7F3EB] rounded-xl p-4 border border-[#E5DEC9]">
                      <p className="text-sm font-semibold text-[#14213D]">
                        Câu {qIdx + 1}: {q.question}
                      </p>
                      <button
                        onClick={() =>
                          setOpenAnswers((prev) => ({ ...prev, [key]: !prev[key] }))
                        }
                        className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-[#991B1B] cursor-pointer"
                      >
                        {isOpen ? (
                          <>
                            Thu gọn gợi ý <ChevronUp className="w-3.5 h-3.5" />
                          </>
                        ) : (
                          <>
                            Xem phân tích gợi ý <ChevronDown className="w-3.5 h-3.5" />
                          </>
                        )}
                      </button>
                      {isOpen && (
                        <p className="mt-2 text-sm text-stone-800 bg-white p-3 rounded-lg border border-[#E5DEC9]">
                          {q.suggestedAnswer}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
};
