import React, { useState, useRef } from 'react';
import { Maximize2, Download, X } from 'lucide-react';

interface InfographicItem {
  id: 'info-1' | 'info-2';
  title: string;
  subtitle: string;
}

const INFOGRAPHICS: InfographicItem[] = [
  {
    id: 'info-1',
    title: 'Infographic 1: Tổng quan quá trình đấu tranh bảo vệ Tổ quốc (1975 – nay)',
    subtitle: 'Hệ thống hóa Nguyên nhân – Diễn biến – Kết quả trên 3 mặt trận chiến lược'
  },
  {
    id: 'info-2',
    title: 'Infographic 2: Ý nghĩa lịch sử & Bài học kinh nghiệm bảo vệ Tổ quốc',
    subtitle: 'Sơ đồ tư duy đúc kết giá trị lịch sử và trách nhiệm thế hệ trẻ'
  }
];

const InfographicSVG1: React.FC = () => (
  <svg
    viewBox="0 0 1100 680"
    className="w-full h-auto rounded-xl bg-[#F7F3EB]"
    xmlns="http://www.w3.org/2000/svg"
  >
    {/* Background & Border */}
    <rect width="1100" height="680" fill="#F7F3EB" rx="16" />
    <rect x="14" y="14" width="1072" height="652" fill="none" stroke="#B48A3E" strokeWidth="2" rx="12" />

    {/* Header Banner */}
    <rect x="30" y="28" width="1040" height="86" fill="#14213D" rx="10" />
    <rect x="30" y="28" width="10" height="86" fill="#B91C1C" rx="3" />
    <text x="60" y="65" fill="#FBBF24" fontSize="22" fontWeight="bold" fontFamily="serif">
      TỔNG QUAN QUÁ TRÌNH ĐẤU TRANH BẢO VỆ TỔ QUỐC TỪ SAU THÁNG 4/1975 ĐẾN NAY
    </text>
    <text x="60" y="94" fill="#E5DEC9" fontSize="14" fontFamily="sans-serif">
      Chuỗi quan hệ: Nguyên nhân – Diễn biến tiêu biểu – Kết quả &amp; Ý nghĩa trên 3 mặt trận trọng tâm
    </text>

    {/* Column 1: Biên giới Tây Nam */}
    <g transform="translate(30, 134)">
      <rect width="332" height="460" fill="#FFFFFF" stroke="#E5DEC9" strokeWidth="2" rx="12" />
      <rect width="332" height="54" fill="#B91C1C" rx="12" />
      <rect y="36" width="332" height="18" fill="#B91C1C" />
      <text x="166" y="34" textAnchor="middle" fill="#FFFFFF" fontSize="16" fontWeight="bold">
        1. BIÊN GIỚI TÂY NAM (1975–1979)
      </text>

      {/* Nguyên nhân */}
      <rect x="16" y="72" width="300" height="96" fill="#FEF2F2" stroke="#FECACA" rx="8" />
      <text x="28" y="94" fill="#991B1B" fontSize="12" fontWeight="bold">NGUYÊN NHÂN</text>
      <text x="28" y="114" fill="#1F2937" fontSize="12">• Tập đoàn Pol Pot thi hành diệt chủng,</text>
      <text x="28" y="132" fill="#1F2937" fontSize="12">  xâm chiếm Phú Quốc, Thổ Chu (5/1975).</text>
      <text x="28" y="150" fill="#1F2937" fontSize="12">• Khước từ đàm phán, thảm sát dân thường.</text>

      {/* Arrow */}
      <polygon points="166,184 158,172 174,172" fill="#B48A3E" />

      {/* Diễn biến */}
      <rect x="16" y="190" width="300" height="130" fill="#FFFBEB" stroke="#FDE68A" rx="8" />
      <text x="28" y="212" fill="#92400E" fontSize="12" fontWeight="bold">DIỄN BIẾN TIÊU BIỂU</text>
      <text x="28" y="232" fill="#1F2937" fontSize="12">• 02/12/1978: Thành lập Mặt trận Đoàn kết</text>
      <text x="28" y="250" fill="#1F2937" fontSize="12">  Dân tộc Cứu nước Campuchia.</text>
      <text x="28" y="270" fill="#1F2937" fontSize="12">• 22/12/1978: Pol Pot tổng tiến công Tây Ninh;</text>
      <text x="28" y="288" fill="#1F2937" fontSize="12">  Việt Nam tổng phản công tự vệ chính đáng.</text>
      <text x="28" y="308" fill="#991B1B" fontSize="12" fontWeight="bold">• 07/01/1979: Giải phóng Phnôm Pênh.</text>

      <polygon points="166,336 158,324 174,324" fill="#B48A3E" />

      {/* Kết quả */}
      <rect x="16" y="342" width="300" height="100" fill="#ECFDF5" stroke="#A7F3D0" rx="8" />
      <text x="28" y="364" fill="#065F46" fontSize="12" fontWeight="bold">KẾT QUẢ &amp; Ý NGHĨA</text>
      <text x="28" y="384" fill="#1F2937" fontSize="12">• Bảo vệ vững chắc biên giới Tây Nam.</text>
      <text x="28" y="402" fill="#1F2937" fontSize="12">• Cứu nhân dân Campuchia khỏi diệt chủng.</text>
      <text x="28" y="420" fill="#1F2937" fontSize="12">• Tháng 9/1989: Rút hết quân tình nguyện.</text>
    </g>

    {/* Column 2: Biên giới phía Bắc */}
    <g transform="translate(384, 134)">
      <rect width="332" height="460" fill="#FFFFFF" stroke="#E5DEC9" strokeWidth="2" rx="12" />
      <rect width="332" height="54" fill="#14213D" rx="12" />
      <rect y="36" width="332" height="18" fill="#14213D" />
      <text x="166" y="34" textAnchor="middle" fill="#FBBF24" fontSize="16" fontWeight="bold">
        2. BIÊN GIỚI PHÍA BẮC (1979–1989)
      </text>

      <rect x="16" y="72" width="300" height="96" fill="#F1F5F9" stroke="#CBD5E1" rx="8" />
      <text x="28" y="94" fill="#14213D" fontSize="12" fontWeight="bold">NGUYÊN NHÂN</text>
      <text x="28" y="114" fill="#1F2937" fontSize="12">• Quan hệ Việt – Trung nảy sinh bất đồng</text>
      <text x="28" y="132" fill="#1F2937" fontSize="12">  sâu sắc sau 1975, căng thẳng leo thang.</text>
      <text x="28" y="150" fill="#1F2937" fontSize="12">• Xung đột cục bộ vùng biên giới gia tăng.</text>

      <polygon points="166,184 158,172 174,172" fill="#B48A3E" />

      <rect x="16" y="190" width="300" height="130" fill="#FFFBEB" stroke="#FDE68A" rx="8" />
      <text x="28" y="212" fill="#92400E" fontSize="12" fontWeight="bold">DIỄN BIẾN TIÊU BIỂU</text>
      <text x="28" y="232" fill="#1F2937" fontSize="12">• 17/02/1979: Chiến sự bùng nổ đồng loạt</text>
      <text x="28" y="250" fill="#1F2937" fontSize="12">  trên 6 tỉnh biên giới phía Bắc.</text>
      <text x="28" y="270" fill="#991B1B" fontSize="12" fontWeight="bold">• 05/03/1979: Lệnh Tổng động viên toàn quốc.</text>
      <text x="28" y="288" fill="#1F2937" fontSize="12">• 18/03/1979: Đối phương cơ bản rút quân.</text>
      <text x="28" y="308" fill="#1F2937" fontSize="12">• 1984–1989: Giữ vững mặt trận Vị Xuyên.</text>

      <polygon points="166,336 158,324 174,324" fill="#B48A3E" />

      <rect x="16" y="342" width="300" height="100" fill="#ECFDF5" stroke="#A7F3D0" rx="8" />
      <text x="28" y="364" fill="#065F46" fontSize="12" fontWeight="bold">KẾT QUẢ &amp; Ý NGHĨA</text>
      <text x="28" y="384" fill="#1F2937" fontSize="12">• Giữ vững độc lập, chủ quyền biên cương.</text>
      <text x="28" y="402" fill="#1F2937" fontSize="12">• Khẳng định thế trận chiến tranh nhân dân.</text>
      <text x="28" y="420" fill="#1F2937" fontSize="12">• Tiền đề bình thường hóa quan hệ (1991).</text>
    </g>

    {/* Column 3: Biển, đảo */}
    <g transform="translate(738, 134)">
      <rect width="332" height="460" fill="#FFFFFF" stroke="#E5DEC9" strokeWidth="2" rx="12" />
      <rect width="332" height="54" fill="#0369A1" rx="12" />
      <rect y="36" width="332" height="18" fill="#0369A1" />
      <text x="166" y="34" textAnchor="middle" fill="#FFFFFF" fontSize="16" fontWeight="bold">
        3. CHỦ QUYỀN BIỂN, ĐẢO (1975–NAY)
      </text>

      <rect x="16" y="72" width="300" height="96" fill="#F0F9FF" stroke="#BAE6FD" rx="8" />
      <text x="28" y="94" fill="#075985" fontSize="12" fontWeight="bold">VỊ TRÍ &amp; BỐI CẢNH</text>
      <text x="28" y="114" fill="#1F2937" fontSize="12">• Biển Đông, Hoàng Sa, Trường Sa có vị trí</text>
      <text x="28" y="132" fill="#1F2937" fontSize="12">  chiến lược về kinh tế &amp; quốc phòng.</text>
      <text x="28" y="150" fill="#1F2937" fontSize="12">• Xuất hiện các hành động xâm phạm chủ quyền.</text>

      <polygon points="166,184 158,172 174,172" fill="#B48A3E" />

      <rect x="16" y="190" width="300" height="130" fill="#FFFBEB" stroke="#FDE68A" rx="8" />
      <text x="28" y="212" fill="#92400E" fontSize="12" fontWeight="bold">DẤU MỐC TIÊU BIỂU</text>
      <text x="28" y="232" fill="#1F2937" fontSize="12">• 12/1982: Lập huyện đảo Hoàng Sa, Trường Sa.</text>
      <text x="28" y="250" fill="#991B1B" fontSize="12" fontWeight="bold">• 14/03/1988: 64 chiến sĩ hy sinh tại Gạc Ma.</text>
      <text x="28" y="270" fill="#1F2937" fontSize="12">• Từ 07/1989: Xây dựng Nhà giàn DK1.</text>
      <text x="28" y="288" fill="#1F2937" fontSize="12">• 21/06/2012: Thông qua Luật Biển Việt Nam,</text>
      <text x="28" y="308" fill="#1F2937" fontSize="12">  kiên trì đấu tranh hòa bình theo UNCLOS 1982.</text>

      <polygon points="166,336 158,324 174,324" fill="#B48A3E" />

      <rect x="16" y="342" width="300" height="100" fill="#ECFDF5" stroke="#A7F3D0" rx="8" />
      <text x="28" y="364" fill="#065F46" fontSize="12" fontWeight="bold">KẾT QUẢ &amp; Ý NGHĨA</text>
      <text x="28" y="384" fill="#1F2937" fontSize="12">• Giữ vững chủ quyền trên các đảo, nhà giàn.</text>
      <text x="28" y="402" fill="#1F2937" fontSize="12">• Kết hợp Hải quân, Cảnh sát biển &amp; ngư dân.</text>
      <text x="28" y="420" fill="#1F2937" fontSize="12">• Tranh thủ sự ủng hộ của luật pháp quốc tế.</text>
    </g>

    {/* Footer Synthesis Bar */}
    <rect x="30" y="608" width="1040" height="44" fill="#14213D" rx="8" />
    <text x="550" y="635" textAnchor="middle" fill="#FDE68A" fontSize="14" fontWeight="bold">
      THÀNH QUẢ CHUNG: Giữ vững độc lập, chủ quyền, toàn vẹn lãnh thổ — Tạo môi trường hòa bình cho công cuộc Đổi mới (1986)
    </text>
  </svg>
);

const InfographicSVG2: React.FC = () => (
  <svg
    viewBox="0 0 1100 680"
    className="w-full h-auto rounded-xl bg-[#F7F3EB]"
    xmlns="http://www.w3.org/2000/svg"
  >
    <rect width="1100" height="680" fill="#F7F3EB" rx="16" />
    <rect x="14" y="14" width="1072" height="652" fill="none" stroke="#B48A3E" strokeWidth="2" rx="12" />

    <rect x="30" y="28" width="1040" height="82" fill="#991B1B" rx="10" />
    <text x="550" y="64" textAnchor="middle" fill="#FBBF24" fontSize="22" fontWeight="bold" fontFamily="serif">
      Ý NGHĨA LỊCH SỬ &amp; BÀI HỌC KINH NGHIỆM BẢO VỆ TỔ QUỐC
    </text>
    <text x="550" y="92" textAnchor="middle" fill="#F7F3EB" fontSize="14">
      Sơ đồ tư duy: Giá trị cốt lõi – 4 Bài học chiến lược – Trách nhiệm của thế hệ trẻ hôm nay
    </text>

    {/* Central Hub */}
    <circle cx="550" cy="360" r="118" fill="#14213D" stroke="#D4AF37" strokeWidth="5" />
    <text x="550" y="340" textAnchor="middle" fill="#FBBF24" fontSize="17" fontWeight="bold">BẢO VỆ TỔ QUỐC</text>
    <text x="550" y="365" textAnchor="middle" fill="#FFFFFF" fontSize="15" fontWeight="bold">SAU THÁNG 4/1975</text>
    <text x="550" y="392" textAnchor="middle" fill="#E5DEC9" fontSize="12">Độc lập · Chủ quyền</text>
    <text x="550" y="410" textAnchor="middle" fill="#E5DEC9" fontSize="12">Toàn vẹn lãnh thổ</text>

    {/* Connector lines */}
    <line x1="440" y1="310" x2="335" y2="235" stroke="#B48A3E" strokeWidth="3" strokeDasharray="6 4" />
    <line x1="660" y1="310" x2="765" y2="235" stroke="#B48A3E" strokeWidth="3" strokeDasharray="6 4" />
    <line x1="440" y1="415" x2="335" y2="495" stroke="#B48A3E" strokeWidth="3" strokeDasharray="6 4" />
    <line x1="660" y1="415" x2="765" y2="495" stroke="#B48A3E" strokeWidth="3" strokeDasharray="6 4" />

    {/* Node 1: Top Left */}
    <g transform="translate(36, 134)">
      <rect width="340" height="150" fill="#FFFFFF" stroke="#B91C1C" strokeWidth="2" rx="12" />
      <rect width="340" height="38" fill="#B91C1C" rx="10" />
      <text x="18" y="25" fill="#FFFFFF" fontSize="14" fontWeight="bold">1. Ý NGHĨA LỊCH SỬ TO LỚN</text>
      <text x="18" y="62" fill="#1F2937" fontSize="12.5">• Bảo vệ vững chắc biên giới, biển đảo thiêng liêng.</text>
      <text x="18" y="84" fill="#1F2937" fontSize="12.5">• Khẳng định ý chí độc lập, tự chủ của dân tộc.</text>
      <text x="18" y="106" fill="#1F2937" fontSize="12.5">• Giữ môi trường hòa bình để Đổi mới (1986).</text>
      <text x="18" y="128" fill="#1F2937" fontSize="12.5">• Hoàn thành nghĩa vụ quốc tế với Campuchia.</text>
    </g>

    {/* Node 2: Top Right */}
    <g transform="translate(724, 134)">
      <rect width="340" height="150" fill="#FFFFFF" stroke="#14213D" strokeWidth="2" rx="12" />
      <rect width="340" height="38" fill="#14213D" rx="10" />
      <text x="18" y="25" fill="#FBBF24" fontSize="14" fontWeight="bold">2. ĐẠI ĐOÀN KẾT &amp; QUỐC PHÒNG</text>
      <text x="18" y="62" fill="#1F2937" fontSize="12.5">• Phát huy sức mạnh khối đại đoàn kết toàn dân.</text>
      <text x="18" y="84" fill="#1F2937" fontSize="12.5">• Xây dựng nền quốc phòng toàn dân vững mạnh.</text>
      <text x="18" y="106" fill="#1F2937" fontSize="12.5">• Kết hợp phát triển kinh tế với an ninh quốc phòng.</text>
      <text x="18" y="128" fill="#1F2937" fontSize="12.5">• Nêu cao cảnh giác, không để bị động, bất ngờ.</text>
    </g>

    {/* Node 3: Bottom Left */}
    <g transform="translate(36, 440)">
      <rect width="340" height="150" fill="#FFFFFF" stroke="#B48A3E" strokeWidth="2" rx="12" />
      <rect width="340" height="38" fill="#B48A3E" rx="10" />
      <text x="18" y="25" fill="#FFFFFF" fontSize="14" fontWeight="bold">3. SỨC MẠNH DÂN TỘC &amp; THỜI ĐẠI</text>
      <text x="18" y="62" fill="#1F2937" fontSize="12.5">• Nội lực dân tộc là nhân tố quyết định thắng lợi.</text>
      <text x="18" y="84" fill="#1F2937" fontSize="12.5">• Đối ngoại độc lập, tự chủ, đa phương hóa.</text>
      <text x="18" y="106" fill="#1F2937" fontSize="12.5">• Kiên trì giải quyết tranh chấp bằng hòa bình.</text>
      <text x="18" y="128" fill="#1F2937" fontSize="12.5">• Thượng tôn luật pháp quốc tế (UNCLOS 1982).</text>
    </g>

    {/* Node 4: Bottom Right */}
    <g transform="translate(724, 440)">
      <rect width="340" height="150" fill="#FFFFFF" stroke="#0369A1" strokeWidth="2" rx="12" />
      <rect width="340" height="38" fill="#0369A1" rx="10" />
      <text x="18" y="25" fill="#FFFFFF" fontSize="14" fontWeight="bold">4. TRÁCH NHIỆM THẾ HỆ TRẺ</text>
      <text x="18" y="62" fill="#1F2937" fontSize="12.5">• Học tập tốt, làm chủ tri thức &amp; công nghệ số.</text>
      <text x="18" y="84" fill="#1F2937" fontSize="12.5">• Ghi nhớ công lao thế hệ cha anh đã hy sinh.</text>
      <text x="18" y="106" fill="#1F2937" fontSize="12.5">• Tỉnh táo trước tin giả, bảo vệ an ninh mạng.</text>
      <text x="18" y="128" fill="#1F2937" fontSize="12.5">• Lan tỏa tình yêu quê hương, biển đảo Tổ quốc.</text>
    </g>

    <rect x="36" y="610" width="1028" height="40" fill="#EFE9DC" stroke="#B48A3E" rx="8" />
    <text x="550" y="635" textAnchor="middle" fill="#14213D" fontSize="13.5" fontWeight="bold">
      "Các vua Hùng đã có công dựng nước, Bác cháu ta phải cùng nhau giữ lấy nước." — Chủ tịch Hồ Chí Minh
    </text>
  </svg>
);

export const InfographicViewer: React.FC = () => {
  const [fullscreenId, setFullscreenId] = useState<'info-1' | 'info-2' | null>(null);
  const svgContainerRefs = {
    'info-1': useRef<HTMLDivElement>(null),
    'info-2': useRef<HTMLDivElement>(null)
  };

  const handleDownloadSvg = (id: 'info-1' | 'info-2') => {
    const container = svgContainerRefs[id].current;
    if (!container) return;
    const svgEl = container.querySelector('svg');
    if (!svgEl) return;
    const serializer = new XMLSerializer();
    const source = serializer.serializeToString(svgEl);
    const blob = new Blob([source], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${id}-dau-an-non-song.svg`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {INFOGRAPHICS.map((item) => (
          <div
            key={item.id}
            className="bg-white rounded-2xl border border-[#E5DEC9] shadow-sm overflow-hidden flex flex-col"
          >
            <div className="p-4 sm:p-5 border-b border-[#E5DEC9] flex items-start justify-between gap-3 bg-[#EFE9DC]/50">
              <div>
                <h3 className="font-display font-bold text-base sm:text-lg text-[#14213D]">
                  {item.title}
                </h3>
                <p className="text-xs text-stone-600 mt-1">{item.subtitle}</p>
              </div>
              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  onClick={() => setFullscreenId(item.id)}
                  title="Xem toàn màn hình"
                  className="p-2 rounded-lg bg-white border border-[#E5DEC9] hover:border-[#B48A3E] text-[#14213D] transition-colors cursor-pointer"
                >
                  <Maximize2 className="w-4 h-4" />
                </button>
                <button
                  onClick={() => handleDownloadSvg(item.id)}
                  title="Tải xuống Infographic (SVG)"
                  className="p-2 rounded-lg bg-[#991B1B] hover:bg-[#B91C1C] text-white transition-colors cursor-pointer"
                >
                  <Download className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div
              ref={svgContainerRefs[item.id]}
              className="p-3 sm:p-4 bg-[#F7F3EB] cursor-pointer"
              onClick={() => setFullscreenId(item.id)}
            >
              {item.id === 'info-1' ? <InfographicSVG1 /> : <InfographicSVG2 />}
            </div>
          </div>
        ))}
      </div>

      {/* Fullscreen Modal */}
      {fullscreenId && (
        <div
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setFullscreenId(null)}
        >
          <div
            className="relative w-full max-w-6xl bg-[#F7F3EB] rounded-2xl p-3 sm:p-5 shadow-2xl max-h-[92vh] overflow-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-3">
              <span className="font-display font-bold text-[#14213D] text-sm sm:text-base">
                {INFOGRAPHICS.find((i) => i.id === fullscreenId)?.title}
              </span>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => handleDownloadSvg(fullscreenId)}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#991B1B] text-white text-xs font-medium cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  Tải xuống SVG
                </button>
                <button
                  onClick={() => setFullscreenId(null)}
                  className="p-1.5 rounded-lg bg-stone-200 hover:bg-stone-300 text-stone-800 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>
            {fullscreenId === 'info-1' ? <InfographicSVG1 /> : <InfographicSVG2 />}
          </div>
        </div>
      )}
    </div>
  );
};
