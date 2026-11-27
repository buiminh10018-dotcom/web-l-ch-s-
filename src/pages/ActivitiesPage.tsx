import React, { useState, useMemo } from 'react';
import {
  PHOTO_IDENTIFY_TASKS,
  DOCUMENT_DECODE_TASKS,
  TIMELINE_CHALLENGE_INITIAL,
  MAP_MISSIONS,
  MATCHING_SETS
} from '../data/activities';
import type { TimelineChallengeCard } from '../data/activities';
import { MAP_LOCATIONS } from '../data/mapPoints';
import { SafeImage } from '../components/SafeImage';
import { InteractiveMap } from '../components/InteractiveMap';
import {
  Gamepad2,
  Image as ImageIcon,
  FileSearch,
  ListOrdered,
  Map as MapIcon,
  Link2,
  CheckCircle2,
  XCircle,
  RotateCcw,
  ArrowUp,
  ArrowDown,
  Lightbulb,
  GripVertical
} from 'lucide-react';

type ActivityTab = 'photo' | 'decode' | 'timeline' | 'map' | 'match';

export const ActivitiesPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<ActivityTab>('photo');

  // --- Activity 1: Photo Identify ---
  const [photoIdx, setPhotoIdx] = useState(0);
  const [photoAnswers, setPhotoAnswers] = useState<Record<string, number>>({});

  // --- Activity 2: Document Decode ---
  const [docIdx, setDocIdx] = useState(0);
  const [selectedDocWords, setSelectedDocWords] = useState<Record<string, string[]>>({});
  const [docQuizAns, setDocQuizAns] = useState<Record<string, number>>({});
  const [docHintOpen, setDocHintOpen] = useState<Record<string, boolean>>({});
  const [docChecked, setDocChecked] = useState<Record<string, boolean>>({});

  // --- Activity 3: Timeline Drag & Drop / Reorder ---
  const [cards, setCards] = useState<TimelineChallengeCard[]>(TIMELINE_CHALLENGE_INITIAL);
  const [draggedIdx, setDraggedIdx] = useState<number | null>(null);
  const [timelineChecked, setTimelineChecked] = useState(false);

  // --- Activity 4: Map Mission ---
  const [missionIdx, setMissionIdx] = useState(0);
  const [mapFoundTarget, setMapFoundTarget] = useState(false);
  const [mapWrongMsg, setMapWrongMsg] = useState<string | null>(null);
  const [mapFollowUpAns, setMapFollowUpAns] = useState<number | null>(null);
  const [mapScore, setMapScore] = useState(0);

  // --- Activity 5: Knowledge Matching ---
  const [matchSetIdx, setMatchSetIdx] = useState(0);
  const [selectedLeftId, setSelectedLeftId] = useState<string | null>(null);
  const [userPairs, setUserPairs] = useState<Record<string, string>>({}); // leftId -> rightId
  const [matchChecked, setMatchChecked] = useState(false);

  const tabs: { id: ActivityTab; label: string; icon: React.ElementType }[] = [
    { id: 'photo', label: '1. Nhận diện lịch sử', icon: ImageIcon },
    { id: 'decode', label: '2. Giải mã tư liệu', icon: FileSearch },
    { id: 'timeline', label: '3. Dòng thời gian', icon: ListOrdered },
    { id: 'map', label: '4. Bản đồ lịch sử', icon: MapIcon },
    { id: 'match', label: '5. Kết nối kiến thức', icon: Link2 }
  ];

  // Activity 1 helpers
  const curPhoto = PHOTO_IDENTIFY_TASKS[photoIdx];
  const photoSelected = photoAnswers[curPhoto.id];
  const photoCorrectCount = PHOTO_IDENTIFY_TASKS.filter(
    (t) => photoAnswers[t.id] === t.correctIndex
  ).length;

  // Activity 2 helpers
  const curDocTask = DOCUMENT_DECODE_TASKS[docIdx];
  const allChipWords = useMemo(() => {
    const combined = [...curDocTask.targetKeywords, ...curDocTask.distractorWords];
    return combined.sort((a, b) => a.localeCompare(b, 'vi'));
  }, [curDocTask]);

  const toggleDocWord = (word: string) => {
    if (docChecked[curDocTask.id]) return;
    setSelectedDocWords((prev) => {
      const current = prev[curDocTask.id] || [];
      const next = current.includes(word)
        ? current.filter((w) => w !== word)
        : [...current, word];
      return { ...prev, [curDocTask.id]: next };
    });
  };

  // Activity 3 helpers
  const moveCard = (from: number, to: number) => {
    if (to < 0 || to >= cards.length) return;
    const copy = [...cards];
    const [moved] = copy.splice(from, 1);
    copy.splice(to, 0, moved);
    setCards(copy);
    setTimelineChecked(false);
  };

  const timelineCorrectCount = cards.filter((c, i) => c.correctOrder === i + 1).length;

  // Activity 4 helpers
  const curMission = MAP_MISSIONS[missionIdx];

  // Activity 5 helpers
  const curMatchSet = MATCHING_SETS[matchSetIdx];
  const shuffledRight = useMemo(() => {
    return [...curMatchSet.pairs].sort((a, b) => b.right.localeCompare(a.right, 'vi'));
  }, [curMatchSet]);

  const handlePickRight = (rightPairId: string) => {
    if (!selectedLeftId || matchChecked) return;
    setUserPairs((prev) => ({ ...prev, [selectedLeftId]: rightPairId }));
    setSelectedLeftId(null);
  };

  const matchCorrectCount = curMatchSet.pairs.filter(
    (p) => userPairs[p.id] === p.id
  ).length;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-10 animate-fade-up">
      <div className="mb-6">
        <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#991B1B]">
          <Gamepad2 className="w-4 h-4" /> Trung tâm trải nghiệm tương tác
        </span>
        <h1 className="font-display font-bold text-2xl sm:text-4xl text-[#14213D] mt-1">
          5 Hoạt động khám phá &amp; thực hành lịch sử
        </h1>
        <p className="text-sm text-stone-600 mt-1">
          Chủ động tương tác với hình ảnh, tư liệu, dòng thời gian, bản đồ và thẻ ghép cặp để củng cố kiến thức Chủ đề 4.
        </p>
      </div>

      {/* Activity Switcher Tabs */}
      <div className="flex flex-wrap gap-2 mb-6">
        {tabs.map((t) => {
          const Icon = t.icon;
          const active = activeTab === t.id;
          return (
            <button
              key={t.id}
              onClick={() => setActiveTab(t.id)}
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                active
                  ? 'bg-[#991B1B] text-white shadow-md border border-[#D4AF37]/60'
                  : 'bg-white text-[#14213D] border border-[#E5DEC9] hover:border-[#B48A3E]'
              }`}
            >
              <Icon className="w-4 h-4" />
              {t.label}
            </button>
          );
        })}
      </div>

      {/* ACTIVITY 1: PHOTO IDENTIFY */}
      {activeTab === 'photo' && (
        <div className="bg-white rounded-3xl border border-[#E5DEC9] p-5 sm:p-8 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#E5DEC9] mb-6">
            <div>
              <h2 className="font-display font-bold text-xl text-[#14213D]">
                Hoạt động 1: Thử tài nhận diện lịch sử
              </h2>
              <p className="text-xs text-stone-600 mt-0.5">
                Quan sát ảnh tư liệu/di tích thực tế và chọn đáp án đúng ({photoIdx + 1}/
                {PHOTO_IDENTIFY_TASKS.length}).
              </p>
            </div>
            <div className="flex items-center gap-3">
              <span className="font-mono-code text-xs font-bold px-3 py-1.5 rounded-lg bg-[#EFE9DC] text-[#14213D]">
                Đúng: {photoCorrectCount}/{PHOTO_IDENTIFY_TASKS.length}
              </span>
              <button
                onClick={() => {
                  setPhotoAnswers({});
                  setPhotoIdx(0);
                }}
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#991B1B] hover:underline cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" /> Chơi lại
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-5 rounded-2xl overflow-hidden bg-[#0F1419] border border-[#E5DEC9]">
              <SafeImage
                src={curPhoto.imageUrl}
                alt="Ảnh nhận diện lịch sử"
                className="w-full h-64 sm:h-72 object-cover"
              />
            </div>

            <div className="lg:col-span-7 space-y-4">
              <p className="font-semibold text-base sm:text-lg text-[#14213D]">
                Câu {photoIdx + 1}: {curPhoto.question}
              </p>

              <div className="space-y-2.5">
                {curPhoto.options.map((opt, idx) => {
                  const answered = photoSelected !== undefined;
                  let cls = 'bg-[#F7F3EB] hover:bg-[#EFE9DC] border-[#E5DEC9] text-stone-800';
                  if (answered) {
                    if (idx === curPhoto.correctIndex) {
                      cls = 'bg-emerald-50 border-emerald-500 text-emerald-900 font-semibold';
                    } else if (idx === photoSelected) {
                      cls = 'bg-red-50 border-red-400 text-red-900';
                    }
                  }
                  return (
                    <button
                      key={idx}
                      onClick={() =>
                        setPhotoAnswers((prev) => ({ ...prev, [curPhoto.id]: idx }))
                      }
                      className={`w-full text-left p-3.5 rounded-xl border text-sm transition-colors cursor-pointer flex items-center justify-between gap-2 ${cls}`}
                    >
                      <span>
                        <strong className="mr-2">{String.fromCharCode(65 + idx)}.</strong>
                        {opt}
                      </span>
                      {answered && idx === curPhoto.correctIndex && (
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                      )}
                      {answered && idx === photoSelected && idx !== curPhoto.correctIndex && (
                        <XCircle className="w-4 h-4 text-red-600 shrink-0" />
                      )}
                    </button>
                  );
                })}
              </div>

              {photoSelected !== undefined && (
                <div className="p-4 rounded-xl bg-[#EFE9DC] border-l-4 border-[#B48A3E] text-sm text-[#14213D]">
                  <strong className="text-[#991B1B]">Giải thích: </strong>
                  {curPhoto.explanation}
                </div>
              )}

              <div className="flex items-center justify-between pt-2">
                <button
                  disabled={photoIdx === 0}
                  onClick={() => setPhotoIdx((i) => i - 1)}
                  className="px-4 py-2 rounded-xl border border-[#E5DEC9] text-xs font-semibold disabled:opacity-40 cursor-pointer"
                >
                  Câu trước
                </button>
                <button
                  disabled={photoIdx >= PHOTO_IDENTIFY_TASKS.length - 1}
                  onClick={() => setPhotoIdx((i) => i + 1)}
                  className="px-4 py-2 rounded-xl bg-[#14213D] text-white text-xs font-semibold disabled:opacity-40 cursor-pointer"
                >
                  Câu tiếp theo
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ACTIVITY 2: DOCUMENT DECODE */}
      {activeTab === 'decode' && (
        <div className="bg-white rounded-3xl border border-[#E5DEC9] p-5 sm:p-8 shadow-sm space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#E5DEC9]">
            <div>
              <h2 className="font-display font-bold text-xl text-[#14213D]">
                Hoạt động 2: Giải mã tư liệu
              </h2>
              <p className="text-xs text-stone-600 mt-0.5">
                Bước 1: Chọn các từ khóa chính xác xuất hiện trong đoạn trích. Bước 2: Trả lời câu hỏi bối cảnh &amp; giá trị.
              </p>
            </div>
            <div className="flex gap-2">
              {DOCUMENT_DECODE_TASKS.map((t, idx) => (
                <button
                  key={t.id}
                  onClick={() => setDocIdx(idx)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
                    idx === docIdx
                      ? 'bg-[#14213D] text-[#FBBF24]'
                      : 'bg-[#F7F3EB] text-stone-700 border border-[#E5DEC9]'
                  }`}
                >
                  Nhiệm vụ {idx + 1}
                </button>
              ))}
            </div>
          </div>

          <div className="bg-[#F7F3EB] p-5 rounded-2xl border-l-4 border-[#B48A3E]">
            <div className="text-xs font-bold uppercase tracking-wider text-[#991B1B] mb-2">
              {curDocTask.title}
            </div>
            <p className="font-serif text-sm sm:text-base text-[#1A1A1A] leading-relaxed">
              {curDocTask.excerpt}
            </p>
          </div>

          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <span className="text-sm font-bold text-[#14213D]">
                Chọn {curDocTask.targetKeywords.length} từ khóa có trong đoạn trích trên:
              </span>
              <button
                onClick={() =>
                  setDocHintOpen((prev) => ({ ...prev, [curDocTask.id]: !prev[curDocTask.id] }))
                }
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#B48A3E] hover:underline cursor-pointer"
              >
                <Lightbulb className="w-3.5 h-3.5" />
                {docHintOpen[curDocTask.id] ? 'Ẩn gợi ý' : 'Xem gợi ý'}
              </button>
            </div>

            {docHintOpen[curDocTask.id] && (
              <div className="mb-3 p-3 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900">
                <strong>Gợi ý:</strong> {curDocTask.hint}
              </div>
            )}

            <div className="flex flex-wrap gap-2">
              {allChipWords.map((word) => {
                const picked = (selectedDocWords[curDocTask.id] || []).includes(word);
                const checked = !!docChecked[curDocTask.id];
                const isTarget = curDocTask.targetKeywords.includes(word);

                let chipStyle = picked
                  ? 'bg-[#14213D] text-[#FBBF24] border-[#14213D]'
                  : 'bg-white text-stone-700 border-[#E5DEC9] hover:border-[#B48A3E]';

                if (checked) {
                  if (isTarget) {
                    chipStyle = 'bg-emerald-100 text-emerald-900 border-emerald-500 font-semibold';
                  } else if (picked && !isTarget) {
                    chipStyle = 'bg-red-100 text-red-900 border-red-400 line-through';
                  }
                }

                return (
                  <button
                    key={word}
                    onClick={() => toggleDocWord(word)}
                    className={`px-3 py-1.5 rounded-full border text-xs sm:text-sm transition-all cursor-pointer ${chipStyle}`}
                  >
                    {word}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="space-y-3 pt-2 border-t border-[#E5DEC9]">
            <p className="font-semibold text-sm sm:text-base text-[#14213D]">
              Câu hỏi giải mã: {curDocTask.question}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {curDocTask.options.map((opt, oIdx) => {
                const chosen = docQuizAns[curDocTask.id] === oIdx;
                const checked = !!docChecked[curDocTask.id];
                let optStyle = chosen
                  ? 'bg-[#14213D] text-white border-[#14213D]'
                  : 'bg-[#F7F3EB] text-stone-800 border-[#E5DEC9]';
                if (checked) {
                  if (oIdx === curDocTask.correctIndex) {
                    optStyle = 'bg-emerald-50 border-emerald-500 text-emerald-900 font-semibold';
                  } else if (chosen) {
                    optStyle = 'bg-red-50 border-red-400 text-red-900';
                  }
                }
                return (
                  <button
                    key={oIdx}
                    disabled={checked}
                    onClick={() =>
                      setDocQuizAns((prev) => ({ ...prev, [curDocTask.id]: oIdx }))
                    }
                    className={`text-left p-3 rounded-xl border text-xs sm:text-sm transition-colors cursor-pointer ${optStyle}`}
                  >
                    <strong>{String.fromCharCode(65 + oIdx)}.</strong> {opt}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={() => setDocChecked((prev) => ({ ...prev, [curDocTask.id]: true }))}
              className="px-5 py-2.5 rounded-xl bg-[#991B1B] hover:bg-[#B91C1C] text-white text-sm font-semibold cursor-pointer"
            >
              Kiểm tra kết quả
            </button>
            <button
              onClick={() => {
                setDocChecked((prev) => ({ ...prev, [curDocTask.id]: false }));
                setSelectedDocWords((prev) => ({ ...prev, [curDocTask.id]: [] }));
                setDocQuizAns((prev) => {
                  const copy = { ...prev };
                  delete copy[curDocTask.id];
                  return copy;
                });
              }}
              className="px-4 py-2.5 rounded-xl border border-[#E5DEC9] text-sm font-medium text-stone-700 cursor-pointer"
            >
              Làm lại
            </button>
          </div>

          {docChecked[curDocTask.id] && (
            <div className="p-4 rounded-xl bg-[#EFE9DC] border border-[#B48A3E] text-sm text-[#14213D]">
              <strong className="text-[#991B1B]">Phản hồi: </strong>
              {curDocTask.explanation}
            </div>
          )}
        </div>
      )}

      {/* ACTIVITY 3: TIMELINE CHALLENGE */}
      {activeTab === 'timeline' && (
        <div className="bg-white rounded-3xl border border-[#E5DEC9] p-5 sm:p-8 shadow-sm space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#E5DEC9]">
            <div>
              <h2 className="font-display font-bold text-xl text-[#14213D]">
                Hoạt động 3: Thử thách dòng thời gian
              </h2>
              <p className="text-xs text-stone-600 mt-0.5">
                Kéo thả các thẻ sự kiện (hoặc dùng nút mũi tên lên/xuống) để sắp xếp theo đúng trình tự thời gian từ sớm nhất (1) đến muộn nhất (6).
              </p>
            </div>
            {timelineChecked && (
              <span className="font-mono-code text-xs font-bold px-3 py-1.5 rounded-lg bg-[#14213D] text-[#FBBF24]">
                Chính xác: {timelineCorrectCount}/{cards.length} vị trí
              </span>
            )}
          </div>

          <div className="space-y-3">
            {cards.map((card, idx) => {
              const isCorrect = timelineChecked && card.correctOrder === idx + 1;
              const isWrong = timelineChecked && card.correctOrder !== idx + 1;

              return (
                <div
                  key={card.id}
                  draggable
                  onDragStart={() => setDraggedIdx(idx)}
                  onDragOver={(e) => e.preventDefault()}
                  onDrop={() => {
                    if (draggedIdx !== null && draggedIdx !== idx) {
                      moveCard(draggedIdx, idx);
                    }
                    setDraggedIdx(null);
                  }}
                  className={`flex items-center justify-between gap-3 p-4 rounded-2xl border transition-all cursor-grab active:cursor-grabbing ${
                    isCorrect
                      ? 'bg-emerald-50 border-emerald-500'
                      : isWrong
                        ? 'bg-red-50 border-red-400'
                        : 'bg-[#F7F3EB] border-[#E5DEC9] hover:border-[#B48A3E]'
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <GripVertical className="w-4 h-4 text-stone-400 shrink-0" />
                    <span className="w-7 h-7 rounded-lg bg-[#14213D] text-[#FBBF24] font-mono-code text-xs font-bold flex items-center justify-center shrink-0">
                      {idx + 1}
                    </span>
                    <div className="min-w-0">
                      <p className="font-semibold text-sm sm:text-base text-[#14213D]">
                        {card.title}
                      </p>
                      {timelineChecked && (
                        <p className="text-xs text-stone-700 mt-1">
                          <span className="font-mono-code font-bold text-[#991B1B] mr-1.5">
                            [{card.dateLabel}]
                          </span>
                          {card.explanation}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center gap-1 shrink-0">
                    <button
                      disabled={idx === 0}
                      onClick={() => moveCard(idx, idx - 1)}
                      title="Đưa lên"
                      className="p-1.5 rounded-lg bg-white border border-[#E5DEC9] disabled:opacity-30 cursor-pointer"
                    >
                      <ArrowUp className="w-4 h-4 text-[#14213D]" />
                    </button>
                    <button
                      disabled={idx === cards.length - 1}
                      onClick={() => moveCard(idx, idx + 1)}
                      title="Đưa xuống"
                      className="p-1.5 rounded-lg bg-white border border-[#E5DEC9] disabled:opacity-30 cursor-pointer"
                    >
                      <ArrowDown className="w-4 h-4 text-[#14213D]" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={() => setTimelineChecked(true)}
              className="px-5 py-2.5 rounded-xl bg-[#991B1B] hover:bg-[#B91C1C] text-white text-sm font-semibold cursor-pointer"
            >
              Kiểm tra thứ tự
            </button>
            <button
              onClick={() => {
                setCards(TIMELINE_CHALLENGE_INITIAL);
                setTimelineChecked(false);
              }}
              className="px-4 py-2.5 rounded-xl border border-[#E5DEC9] text-sm font-medium text-stone-700 cursor-pointer inline-flex items-center gap-1.5"
            >
              <RotateCcw className="w-4 h-4" /> Xáo trộn lại
            </button>
          </div>
        </div>
      )}

      {/* ACTIVITY 4: MAP EXPLORATION */}
      {activeTab === 'map' && (
        <div className="bg-white rounded-3xl border border-[#E5DEC9] p-5 sm:p-8 shadow-sm space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#E5DEC9]">
            <div>
              <h2 className="font-display font-bold text-xl text-[#14213D]">
                Hoạt động 4: Khám phá bản đồ lịch sử
              </h2>
              <p className="text-xs text-stone-600 mt-0.5">
                Tìm đúng địa danh trên bản đồ theo nhiệm vụ, sau đó trả lời câu hỏi về sự kiện tại địa điểm đó.
              </p>
            </div>
            <span className="font-mono-code text-xs font-bold px-3 py-1.5 rounded-lg bg-[#14213D] text-[#FBBF24]">
              Nhiệm vụ {missionIdx + 1}/{MAP_MISSIONS.length} · Điểm: {mapScore}
            </span>
          </div>

          <div className="p-4 rounded-2xl bg-[#14213D] text-[#F7F3EB] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <p className="font-semibold text-sm sm:text-base text-[#FDE68A]">
              {curMission.prompt}
            </p>
            {mapFoundTarget && (
              <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-emerald-600 text-white text-xs font-bold shrink-0">
                <CheckCircle2 className="w-3.5 h-3.5" /> Đã định vị đúng!
              </span>
            )}
          </div>

          {mapWrongMsg && !mapFoundTarget && (
            <div className="p-3 rounded-xl bg-red-50 border border-red-300 text-xs sm:text-sm text-red-800">
              {mapWrongMsg}
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-7">
              <InteractiveMap
                locations={MAP_LOCATIONS}
                selectedId={mapFoundTarget ? curMission.targetLocationId : null}
                heightClass="h-[400px] sm:h-[440px]"
                onSelectLocation={(loc) => {
                  if (mapFoundTarget) return;
                  if (loc.id === curMission.targetLocationId) {
                    setMapFoundTarget(true);
                    setMapWrongMsg(null);
                  } else {
                    setMapWrongMsg(
                      `Bạn vừa chọn "${loc.name}". Hãy tìm lại đúng vị trí "${curMission.targetName}" nhé!`
                    );
                  }
                }}
              />
            </div>

            <div className="lg:col-span-5 flex flex-col justify-between bg-[#F7F3EB] rounded-2xl border border-[#E5DEC9] p-5">
              {!mapFoundTarget ? (
                <div className="text-center py-12 space-y-2">
                  <MapIcon className="w-10 h-10 text-[#B48A3E] mx-auto" />
                  <p className="font-semibold text-sm text-[#14213D]">
                    Hãy nhấn vào điểm đánh dấu trên bản đồ bên trái
                  </p>
                  <p className="text-xs text-stone-600">
                    Mẹo: Di chuột lên các điểm tròn để xem tên địa danh trước khi nhấn.
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="text-xs font-bold uppercase tracking-wider text-emerald-700">
                    Địa danh: {curMission.targetName}
                  </div>
                  <p className="font-semibold text-sm sm:text-base text-[#14213D]">
                    {curMission.followUpQuestion}
                  </p>
                  <div className="space-y-2">
                    {curMission.options.map((opt, idx) => {
                      const answered = mapFollowUpAns !== null;
                      let cls = 'bg-white border-[#E5DEC9] text-stone-800 hover:border-[#B48A3E]';
                      if (answered) {
                        if (idx === curMission.correctIndex) {
                          cls = 'bg-emerald-50 border-emerald-500 text-emerald-900 font-semibold';
                        } else if (idx === mapFollowUpAns) {
                          cls = 'bg-red-50 border-red-400 text-red-900';
                        }
                      }
                      return (
                        <button
                          key={idx}
                          disabled={answered}
                          onClick={() => {
                            setMapFollowUpAns(idx);
                            if (idx === curMission.correctIndex) {
                              setMapScore((s) => s + 1);
                            }
                          }}
                          className={`w-full text-left p-3 rounded-xl border text-xs sm:text-sm transition-colors cursor-pointer ${cls}`}
                        >
                          <strong>{String.fromCharCode(65 + idx)}.</strong> {opt}
                        </button>
                      );
                    })}
                  </div>

                  {mapFollowUpAns !== null && (
                    <div className="p-3 rounded-xl bg-white border border-[#B48A3E] text-xs text-stone-800">
                      <strong className="text-[#991B1B]">Giải thích: </strong>
                      {curMission.explanation}
                    </div>
                  )}
                </div>
              )}

              <div className="pt-4 mt-4 border-t border-[#E5DEC9] flex justify-between">
                <button
                  onClick={() => {
                    setMissionIdx(0);
                    setMapFoundTarget(false);
                    setMapWrongMsg(null);
                    setMapFollowUpAns(null);
                    setMapScore(0);
                  }}
                  className="text-xs font-semibold text-stone-600 hover:text-[#991B1B] cursor-pointer"
                >
                  Chơi lại từ đầu
                </button>
                {missionIdx < MAP_MISSIONS.length - 1 && mapFollowUpAns !== null && (
                  <button
                    onClick={() => {
                      setMissionIdx((i) => i + 1);
                      setMapFoundTarget(false);
                      setMapWrongMsg(null);
                      setMapFollowUpAns(null);
                    }}
                    className="px-4 py-2 rounded-xl bg-[#991B1B] text-white text-xs font-semibold cursor-pointer"
                  >
                    Nhiệm vụ tiếp theo
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ACTIVITY 5: KNOWLEDGE MATCHING */}
      {activeTab === 'match' && (
        <div className="bg-white rounded-3xl border border-[#E5DEC9] p-5 sm:p-8 shadow-sm space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#E5DEC9]">
            <div>
              <h2 className="font-display font-bold text-xl text-[#14213D]">
                Hoạt động 5: Kết nối kiến thức (Ghép thẻ)
              </h2>
              <p className="text-xs text-stone-600 mt-0.5">{curMatchSet.description}</p>
            </div>
            <div className="flex gap-2">
              {MATCHING_SETS.map((ms, idx) => (
                <button
                  key={ms.id}
                  onClick={() => {
                    setMatchSetIdx(idx);
                    setSelectedLeftId(null);
                    setUserPairs({});
                    setMatchChecked(false);
                  }}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
                    idx === matchSetIdx
                      ? 'bg-[#14213D] text-[#FBBF24]'
                      : 'bg-[#F7F3EB] text-stone-700 border border-[#E5DEC9]'
                  }`}
                >
                  Bộ {idx + 1}
                </button>
              ))}
            </div>
          </div>

          <p className="text-xs sm:text-sm text-[#991B1B] font-medium">
            Hướng dẫn: Nhấn chọn một thẻ ở Cột trái, sau đó nhấn thẻ tương ứng ở Cột phải để ghép cặp.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Left Column */}
            <div className="space-y-3">
              <div className="text-xs font-bold uppercase tracking-wider text-stone-500">
                Cột A – Sự kiện / Nhân vật / Địa danh
              </div>
              {curMatchSet.pairs.map((p, idx) => {
                const isSelected = selectedLeftId === p.id;
                const pairedRightId = userPairs[p.id];
                const pairedRight = curMatchSet.pairs.find((x) => x.id === pairedRightId);
                const isCorrect = matchChecked && pairedRightId === p.id;
                const isWrong = matchChecked && pairedRightId !== p.id;

                return (
                  <button
                    key={p.id}
                    onClick={() => !matchChecked && setSelectedLeftId(p.id)}
                    className={`w-full text-left p-4 rounded-2xl border transition-all cursor-pointer ${
                      isCorrect
                        ? 'bg-emerald-50 border-emerald-500'
                        : isWrong
                          ? 'bg-red-50 border-red-400'
                          : isSelected
                            ? 'bg-[#14213D] text-white border-[#D4AF37] shadow-md'
                            : 'bg-[#F7F3EB] border-[#E5DEC9] hover:border-[#B48A3E]'
                    }`}
                  >
                    <div className="font-semibold text-sm">
                      {idx + 1}. {p.left}
                    </div>
                    {pairedRight && (
                      <div
                        className={`mt-2 text-xs px-2.5 py-1 rounded-lg inline-block ${
                          isSelected
                            ? 'bg-white/15 text-[#FDE68A]'
                            : 'bg-white text-[#991B1B] border border-[#E5DEC9]'
                        }`}
                      >
                        Đã ghép: {pairedRight.right}
                      </div>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Right Column */}
            <div className="space-y-3">
              <div className="text-xs font-bold uppercase tracking-wider text-stone-500">
                Cột B – Thời gian / Vai trò / Ý nghĩa
              </div>
              {shuffledRight.map((p) => {
                const isUsed = Object.values(userPairs).includes(p.id);
                return (
                  <button
                    key={p.id}
                    onClick={() => handlePickRight(p.id)}
                    disabled={!selectedLeftId || matchChecked}
                    className={`w-full text-left p-4 rounded-2xl border text-sm transition-all cursor-pointer disabled:cursor-default ${
                      isUsed
                        ? 'bg-[#EFE9DC] border-[#B48A3E] text-[#14213D] font-medium'
                        : selectedLeftId
                          ? 'bg-white border-[#B48A3E] hover:bg-[#FFFBEB] text-[#14213D]'
                          : 'bg-white border-[#E5DEC9] text-stone-700'
                    }`}
                  >
                    {p.right}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            <div className="flex gap-3">
              <button
                onClick={() => setMatchChecked(true)}
                className="px-5 py-2.5 rounded-xl bg-[#991B1B] hover:bg-[#B91C1C] text-white text-sm font-semibold cursor-pointer"
              >
                Kiểm tra đáp án
              </button>
              <button
                onClick={() => {
                  setUserPairs({});
                  setSelectedLeftId(null);
                  setMatchChecked(false);
                }}
                className="px-4 py-2.5 rounded-xl border border-[#E5DEC9] text-sm font-medium text-stone-700 cursor-pointer inline-flex items-center gap-1.5"
              >
                <RotateCcw className="w-4 h-4" /> Làm lại
              </button>
            </div>

            {matchChecked && (
              <span className="font-mono-code text-sm font-bold text-[#14213D]">
                Kết quả: {matchCorrectCount}/{curMatchSet.pairs.length} cặp đúng
              </span>
            )}
          </div>

          {matchChecked && (
            <div className="p-4 rounded-2xl bg-[#F7F3EB] border border-[#E5DEC9] space-y-2">
              <div className="text-xs font-bold uppercase tracking-wider text-[#991B1B]">
                Giải thích các cặp kiến thức đúng
              </div>
              {curMatchSet.pairs.map((p) => (
                <p key={p.id} className="text-xs sm:text-sm text-stone-800">
                  • <strong>{p.left}</strong> → <strong>{p.right}</strong>: {p.explanation}
                </p>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
