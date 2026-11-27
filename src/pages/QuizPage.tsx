import React, { useState } from 'react';
import { QUIZ_QUESTIONS } from '../data/quiz';
import type { QuizQuestion } from '../types';
import {
  ClipboardCheck,
  ChevronLeft,
  ChevronRight,
  RotateCcw,
  Shuffle,
  CheckCircle2,
  XCircle,
  Award
} from 'lucide-react';

export const QuizPage: React.FC = () => {
  const [mode, setMode] = useState<'all' | 'mcq' | 'tf'>('all');
  const [questions, setQuestions] = useState<QuizQuestion[]>(QUIZ_QUESTIONS);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState(false);

  const mcqCount = QUIZ_QUESTIONS.filter((q) => q.type === 'mcq').length;
  const tfCount = QUIZ_QUESTIONS.filter((q) => q.type === 'tf').length;

  const curQ = questions[currentIdx];
  const answeredCount = questions.filter((q) => answers[q.id] !== undefined).length;
  const progressPct = Math.round((answeredCount / questions.length) * 100);

  const correctCount = questions.filter((q) => answers[q.id] === q.correctIndex).length;
  const score10 = ((correctCount / questions.length) * 10).toFixed(1);
  const scorePct = Math.round((correctCount / questions.length) * 100);

  const applyFilterAndReset = (nextMode: 'all' | 'mcq' | 'tf', shuffle: boolean) => {
    const base =
      nextMode === 'all'
        ? QUIZ_QUESTIONS
        : QUIZ_QUESTIONS.filter((q) => q.type === nextMode);
    const nextList = shuffle ? [...base].sort(() => Math.random() - 0.5) : base;
    setMode(nextMode);
    setQuestions(nextList);
    setAnswers({});
    setCurrentIdx(0);
    setSubmitted(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleReset = (shuffle: boolean) => {
    applyFilterAndReset(mode, shuffle);
  };

  const getFeedbackMessage = (pct: number) => {
    if (pct >= 85) {
      return 'Xuất sắc! Bạn nắm rất vững kiến thức lịch sử, mốc thời gian và ý nghĩa công cuộc bảo vệ Tổ quốc sau tháng 4/1975.';
    }
    if (pct >= 65) {
      return 'Khá tốt! Bạn đã hiểu các nội dung trọng tâm, hãy xem lại phần giải thích các câu sai để củng cố thêm.';
    }
    return 'Bạn cần ôn tập kỹ hơn 4 chương kiến thức trọng tâm và thử sức lại với đề thi sau nhé!';
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-10 animate-fade-up">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#991B1B]">
            <ClipboardCheck className="w-4 h-4" /> Ngân hàng {QUIZ_QUESTIONS.length} câu hỏi ôn tập
          </span>
          <h1 className="font-display font-bold text-2xl sm:text-4xl text-[#14213D] mt-1">
            Tự đánh giá năng lực Lịch sử 12
          </h1>
          <p className="text-sm text-stone-600 mt-1">
            Gồm {mcqCount} câu trắc nghiệm nhiều lựa chọn và {tfCount} câu trắc nghiệm Đúng/Sai bao quát toàn bộ Chủ đề 4.
          </p>
          <div className="flex flex-wrap gap-2 mt-3">
            {[
              { id: 'all' as const, label: `Tất cả (${QUIZ_QUESTIONS.length})` },
              { id: 'mcq' as const, label: `Nhiều lựa chọn (${mcqCount})` },
              { id: 'tf' as const, label: `Đúng / Sai (${tfCount})` }
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => applyFilterAndReset(item.id, false)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                  mode === item.id
                    ? 'bg-[#991B1B] text-white'
                    : 'bg-white text-stone-700 border border-[#E5DEC9] hover:border-[#B48A3E]'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => handleReset(false)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border border-[#E5DEC9] hover:border-[#B48A3E] text-xs font-semibold text-[#14213D] cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" /> Làm lại
          </button>
          <button
            onClick={() => handleReset(true)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#14213D] text-[#FBBF24] text-xs font-semibold cursor-pointer"
          >
            <Shuffle className="w-3.5 h-3.5" /> Xáo trộn câu hỏi
          </button>
        </div>
      </div>

      {/* Result Summary Banner after submit */}
      {submitted && (
        <div className="mb-8 bg-[#14213D] text-[#F7F3EB] rounded-3xl p-6 sm:p-8 border border-[#D4AF37] shadow-xl">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <div className="inline-flex items-center gap-2 text-[#FBBF24] text-xs font-bold uppercase tracking-wider">
                <Award className="w-4 h-4" /> Kết quả tự đánh giá
              </div>
              <h2 className="font-display font-bold text-2xl sm:text-3xl text-white">
                Điểm số: {score10} / 10 ({scorePct}%)
              </h2>
              <p className="text-sm text-[#E5DEC9] leading-relaxed">
                {getFeedbackMessage(scorePct)}
              </p>
            </div>

            <div className="grid grid-cols-3 gap-3 shrink-0 text-center">
              <div className="bg-white/10 rounded-2xl p-3 sm:p-4">
                <div className="font-mono-code font-bold text-xl text-emerald-400">
                  {correctCount}
                </div>
                <div className="text-[11px] text-[#E5DEC9]">Câu đúng</div>
              </div>
              <div className="bg-white/10 rounded-2xl p-3 sm:p-4">
                <div className="font-mono-code font-bold text-xl text-red-400">
                  {questions.length - correctCount}
                </div>
                <div className="text-[11px] text-[#E5DEC9]">Câu sai</div>
              </div>
              <div className="bg-white/10 rounded-2xl p-3 sm:p-4">
                <div className="font-mono-code font-bold text-xl text-[#FBBF24]">
                  {scorePct}%
                </div>
                <div className="text-[11px] text-[#E5DEC9]">Hoàn thành</div>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Main Question Card */}
        <div className="lg:col-span-8 bg-white rounded-3xl border border-[#E5DEC9] p-5 sm:p-8 shadow-sm flex flex-col justify-between">
          <div>
            {/* Progress bar */}
            <div className="mb-6">
              <div className="flex items-center justify-between text-xs font-semibold text-stone-600 mb-1.5">
                <span>
                  Đã trả lời: {answeredCount}/{questions.length} câu
                </span>
                <span className="font-mono-code text-[#991B1B]">{progressPct}%</span>
              </div>
              <div className="h-2 w-full rounded-full bg-[#EFE9DC] overflow-hidden">
                <div
                  className="h-full bg-[#991B1B] transition-all duration-300"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
            </div>

            {/* Meta badges */}
            <div className="flex flex-wrap items-center gap-2 mb-4">
              <span className="px-3 py-1 rounded-full bg-[#14213D] text-[#FBBF24] font-mono-code text-xs font-bold">
                Câu {currentIdx + 1} / {questions.length}
              </span>
              <span className="px-2.5 py-1 rounded-full bg-[#EFE9DC] text-[#14213D] text-xs font-semibold">
                {curQ.type === 'mcq' ? 'Trắc nghiệm 4 lựa chọn' : 'Trắc nghiệm Đúng / Sai'}
              </span>
              <span className="px-2.5 py-1 rounded-full bg-amber-50 text-amber-900 text-xs font-medium border border-amber-200">
                Mức độ: {curQ.level}
              </span>
            </div>

            <h2 className="font-display font-bold text-lg sm:text-xl text-[#14213D] leading-snug mb-6">
              {curQ.question}
            </h2>

            {/* Options */}
            <div className="space-y-3">
              {curQ.options.map((opt, oIdx) => {
                const chosen = answers[curQ.id] === oIdx;
                let style =
                  'bg-[#F7F3EB] hover:bg-[#EFE9DC] border-[#E5DEC9] text-stone-800';

                if (!submitted && chosen) {
                  style = 'bg-[#14213D] text-white border-[#D4AF37] shadow-sm';
                } else if (submitted) {
                  if (oIdx === curQ.correctIndex) {
                    style = 'bg-emerald-50 border-emerald-500 text-emerald-900 font-semibold';
                  } else if (chosen) {
                    style = 'bg-red-50 border-red-400 text-red-900';
                  }
                }

                return (
                  <button
                    key={oIdx}
                    disabled={submitted}
                    onClick={() =>
                      setAnswers((prev) => ({ ...prev, [curQ.id]: oIdx }))
                    }
                    className={`w-full text-left p-4 rounded-2xl border text-sm sm:text-base transition-all cursor-pointer flex items-center justify-between gap-3 ${style}`}
                  >
                    <span>
                      {curQ.type === 'mcq' && (
                        <strong className="mr-2">{String.fromCharCode(65 + oIdx)}.</strong>
                      )}
                      {opt}
                    </span>
                    {submitted && oIdx === curQ.correctIndex && (
                      <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                    )}
                    {submitted && chosen && oIdx !== curQ.correctIndex && (
                      <XCircle className="w-5 h-5 text-red-600 shrink-0" />
                    )}
                  </button>
                );
              })}
            </div>

            {submitted && (
              <div className="mt-6 p-4 rounded-2xl bg-[#EFE9DC] border-l-4 border-[#B48A3E] text-sm text-[#14213D]">
                <strong className="text-[#991B1B]">Giải thích đáp án: </strong>
                {curQ.explanation}
              </div>
            )}
          </div>

          {/* Prev / Next / Submit */}
          <div className="mt-8 pt-5 border-t border-[#E5DEC9] flex flex-wrap items-center justify-between gap-3">
            <button
              disabled={currentIdx === 0}
              onClick={() => setCurrentIdx((i) => i - 1)}
              className="inline-flex items-center gap-1 px-4 py-2.5 rounded-xl border border-[#E5DEC9] text-sm font-medium text-[#14213D] disabled:opacity-40 cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" /> Câu trước
            </button>

            <div className="flex items-center gap-2">
              {!submitted && (
                <button
                  onClick={() => setSubmitted(true)}
                  className="px-5 py-2.5 rounded-xl bg-[#991B1B] hover:bg-[#B91C1C] text-white text-sm font-semibold shadow-sm cursor-pointer"
                >
                  Nộp bài &amp; Chấm điểm
                </button>
              )}
              <button
                disabled={currentIdx >= questions.length - 1}
                onClick={() => setCurrentIdx((i) => i + 1)}
                className="inline-flex items-center gap-1 px-4 py-2.5 rounded-xl bg-[#14213D] text-white text-sm font-medium disabled:opacity-40 cursor-pointer"
              >
                Câu tiếp theo <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Question Navigator Grid */}
        <div className="lg:col-span-4 bg-white rounded-3xl border border-[#E5DEC9] p-5 shadow-sm h-fit">
          <h3 className="font-display font-bold text-base text-[#14213D] mb-3">
            Danh sách câu hỏi
          </h3>
          <div className="grid grid-cols-5 gap-2">
            {questions.map((q, idx) => {
              const isCurrent = idx === currentIdx;
              const isAnswered = answers[q.id] !== undefined;
              const isCorrect = submitted && answers[q.id] === q.correctIndex;
              const isWrong = submitted && answers[q.id] !== q.correctIndex;

              let btnCls = 'bg-[#F7F3EB] text-stone-700 border-[#E5DEC9]';
              if (submitted) {
                btnCls = isCorrect
                  ? 'bg-emerald-100 text-emerald-900 border-emerald-500 font-bold'
                  : isWrong
                    ? 'bg-red-100 text-red-900 border-red-400 font-bold'
                    : btnCls;
              } else if (isAnswered) {
                btnCls = 'bg-[#14213D] text-[#FBBF24] border-[#14213D] font-bold';
              }

              return (
                <button
                  key={q.id}
                  onClick={() => setCurrentIdx(idx)}
                  className={`h-10 rounded-xl border font-mono-code text-xs transition-all cursor-pointer ${btnCls} ${
                    isCurrent ? 'ring-2 ring-[#B91C1C] ring-offset-1' : ''
                  }`}
                >
                  {idx + 1}
                </button>
              );
            })}
          </div>

          <div className="mt-5 pt-4 border-t border-[#E5DEC9] text-xs text-stone-600 space-y-1.5">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded bg-[#14213D] inline-block" /> Đã chọn đáp án
            </div>
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded bg-[#F7F3EB] border border-[#E5DEC9] inline-block" /> Chưa trả lời
            </div>
            {submitted && (
              <>
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded bg-emerald-200 inline-block" /> Trả lời đúng
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded bg-red-200 inline-block" /> Trả lời sai / Bỏ trống
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
