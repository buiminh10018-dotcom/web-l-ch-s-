import React, { useState, useEffect } from 'react';
import { DEFAULT_TEAM_MEMBERS, REFERENCES_LIST } from '../data/teamAndRefs';
import type { TeamMember } from '../types';
import { Users, BookMarked, ExternalLink, RotateCcw, Edit3 } from 'lucide-react';

const TEAM_STORAGE_KEY = 'dans_team_members_v1';

export const TeamRefsPage: React.FC = () => {
  const [members, setMembers] = useState<TeamMember[]>(() => {
    try {
      const saved = localStorage.getItem(TEAM_STORAGE_KEY);
      return saved ? JSON.parse(saved) : DEFAULT_TEAM_MEMBERS;
    } catch {
      return DEFAULT_TEAM_MEMBERS;
    }
  });
  const [editing, setEditing] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(TEAM_STORAGE_KEY, JSON.stringify(members));
    } catch {
      // ignore storage errors
    }
  }, [members]);

  const updateMember = (id: number, field: keyof TeamMember, value: string | number) => {
    setMembers((prev) =>
      prev.map((m) => (m.id === id ? { ...m, [field]: value } : m))
    );
  };

  const categories = ['SGK', 'Văn kiện & Tài liệu', 'Hình ảnh', 'Video', 'Bản đồ'] as const;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-12 animate-fade-up">
      {/* Team Members Table */}
      <section className="bg-white rounded-3xl border border-[#E5DEC9] p-5 sm:p-8 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#991B1B]">
              <Users className="w-4 h-4" /> Nhóm thực hiện dự án
            </span>
            <h1 className="font-display font-bold text-2xl sm:text-3xl text-[#14213D] mt-1">
              Bảng phân công thành viên
            </h1>
            <p className="text-xs sm:text-sm text-stone-600 mt-1">
              Nhấn "Chỉnh sửa thông tin" để điền tên thành viên thật của lớp/nhóm và cập nhật tiến độ (tự động lưu trên trình duyệt).
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setEditing(!editing)}
              className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold cursor-pointer transition-colors ${
                editing
                  ? 'bg-emerald-600 text-white'
                  : 'bg-[#14213D] text-[#FBBF24]'
              }`}
            >
              <Edit3 className="w-3.5 h-3.5" />
              {editing ? 'Lưu chỉnh sửa' : 'Chỉnh sửa thông tin'}
            </button>
            <button
              onClick={() => setMembers(DEFAULT_TEAM_MEMBERS)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-[#E5DEC9] text-xs font-semibold text-stone-700 hover:border-[#B48A3E] cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" /> Khôi phục mẫu
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[720px]">
            <thead>
              <tr className="bg-[#14213D] text-[#FBBF24] text-xs uppercase tracking-wider">
                <th className="py-3.5 px-4 rounded-tl-xl w-14">STT</th>
                <th className="py-3.5 px-4">Họ và tên</th>
                <th className="py-3.5 px-4">Nhiệm vụ được giao</th>
                <th className="py-3.5 px-4">Sản phẩm phụ trách</th>
                <th className="py-3.5 px-4 rounded-tr-xl w-36">Hoàn thành (%)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E5DEC9] text-sm">
              {members.map((m, idx) => (
                <tr key={m.id} className="hover:bg-[#F7F3EB]/70">
                  <td className="py-3.5 px-4 font-mono-code font-bold text-[#991B1B]">
                    {idx + 1}
                  </td>
                  <td className="py-3.5 px-4 font-semibold text-[#14213D]">
                    {editing ? (
                      <input
                        value={m.name}
                        onChange={(e) => updateMember(m.id, 'name', e.target.value)}
                        className="w-full px-2.5 py-1.5 rounded-lg border border-[#B48A3E] bg-white text-sm"
                      />
                    ) : (
                      m.name
                    )}
                  </td>
                  <td className="py-3.5 px-4 text-stone-700">
                    {editing ? (
                      <input
                        value={m.role}
                        onChange={(e) => updateMember(m.id, 'role', e.target.value)}
                        className="w-full px-2.5 py-1.5 rounded-lg border border-[#E5DEC9] bg-white text-sm"
                      />
                    ) : (
                      m.role
                    )}
                  </td>
                  <td className="py-3.5 px-4 text-stone-600 text-xs sm:text-sm">
                    {editing ? (
                      <input
                        value={m.deliverables}
                        onChange={(e) => updateMember(m.id, 'deliverables', e.target.value)}
                        className="w-full px-2.5 py-1.5 rounded-lg border border-[#E5DEC9] bg-white text-sm"
                      />
                    ) : (
                      m.deliverables
                    )}
                  </td>
                  <td className="py-3.5 px-4">
                    {editing ? (
                      <input
                        type="number"
                        min={0}
                        max={100}
                        value={m.progress}
                        onChange={(e) =>
                          updateMember(
                            m.id,
                            'progress',
                            Math.max(0, Math.min(100, Number(e.target.value) || 0))
                          )
                        }
                        className="w-20 px-2.5 py-1.5 rounded-lg border border-[#E5DEC9] bg-white font-mono-code text-sm"
                      />
                    ) : (
                      <div className="flex items-center gap-2">
                        <div className="flex-1 h-2 rounded-full bg-[#EFE9DC] overflow-hidden">
                          <div
                            className="h-full bg-emerald-600"
                            style={{ width: `${m.progress}%` }}
                          />
                        </div>
                        <span className="font-mono-code text-xs font-bold text-emerald-700">
                          {m.progress}%
                        </span>
                      </div>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* References Section */}
      <section className="bg-white rounded-3xl border border-[#E5DEC9] p-5 sm:p-8 shadow-sm">
        <div className="mb-6">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#991B1B]">
            <BookMarked className="w-4 h-4" /> Thẩm định học thuật &amp; Bản quyền
          </span>
          <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#14213D] mt-1">
            Nguồn tư liệu và tài liệu tham khảo
          </h2>
          <p className="text-sm text-stone-600 mt-1">
            Mọi sự kiện, mốc thời gian, hình ảnh, video và trích dẫn văn kiện trên website đều được đối chiếu từ SGK Lịch sử 12 và các nguồn chính thống.
          </p>
        </div>

        <div className="space-y-6">
          {categories.map((cat) => {
            const list = REFERENCES_LIST.filter((r) => r.category === cat);
            return (
              <div key={cat} className="space-y-2.5">
                <h3 className="font-display font-bold text-base text-[#991B1B] border-b border-[#E5DEC9] pb-1.5">
                  {cat}
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {list.map((ref, idx) => (
                    <div
                      key={idx}
                      className="p-4 rounded-2xl bg-[#F7F3EB] border border-[#E5DEC9] flex flex-col justify-between gap-2"
                    >
                      <div>
                        <p className="font-semibold text-sm text-[#14213D]">{ref.title}</p>
                        <p className="text-xs text-stone-600 mt-1 leading-relaxed">{ref.detail}</p>
                      </div>
                      {ref.url && (
                        <a
                          href={ref.url}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-semibold text-[#991B1B] hover:underline w-fit"
                        >
                          Truy cập nguồn <ExternalLink className="w-3 h-3" />
                        </a>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
