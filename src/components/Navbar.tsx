import React, { useState, useEffect } from 'react';
import type { PageId } from '../types';
import { Search, Menu, X, Compass } from 'lucide-react';

interface NavbarProps {
  currentPage: PageId;
  onNavigate: (page: PageId) => void;
  onOpenSearch: () => void;
}

const NAV_ITEMS: { id: PageId; label: string }[] = [
  { id: 'home', label: 'Trang chủ' },
  { id: 'knowledge', label: 'Kiến thức' },
  { id: 'gallery', label: 'Thư viện' },
  { id: 'cinema', label: 'Phòng chiếu' },
  { id: 'timeline', label: 'Dòng thời gian' },
  { id: 'map', label: 'Bản đồ' },
  { id: 'documents', label: 'Giải mã tư liệu' },
  { id: 'activities', label: 'Trải nghiệm' },
  { id: 'quiz', label: 'Tự đánh giá' },
  { id: 'team', label: 'Thành viên' }
];

export const Navbar: React.FC<NavbarProps> = ({ currentPage, onNavigate, onOpenSearch }) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        setScrollProgress(0);
        return;
      }
      setScrollProgress(Math.min(100, Math.round((window.scrollY / docHeight) * 100)));
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [currentPage]);

  const handleSelect = (page: PageId) => {
    onNavigate(page);
    setMobileOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-40 bg-[#0F1419]/95 backdrop-blur-md text-[#F7F3EB] border-b border-[#B48A3E]/30 shadow-lg">
      <div className="max-w-7xl mx-auto px-3 sm:px-6">
        <div className="flex items-center justify-between h-16 gap-2">
          {/* Logo */}
          <button
            onClick={() => handleSelect('home')}
            className="flex items-center gap-2.5 text-left group shrink-0 cursor-pointer"
          >
            <div className="w-9 h-9 rounded-lg bg-[#991B1B] border border-[#D4AF37] flex items-center justify-center shadow-inner group-hover:scale-105 transition-transform">
              <Compass className="w-5 h-5 text-[#FBBF24]" />
            </div>
            <div>
              <span className="font-display font-bold text-sm sm:text-base tracking-wide text-[#F7F3EB] block leading-none">
                DẤU ẤN NON SÔNG
              </span>
              <span className="text-[10px] uppercase tracking-widest text-[#D4AF37] font-mono-code">
                Lịch sử 12 · Chủ đề 4
              </span>
            </div>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden xl:flex items-center gap-0.5">
            {NAV_ITEMS.map((item) => {
              const active = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleSelect(item.id)}
                  className={`px-2.5 py-1.5 rounded-md text-xs font-medium transition-all cursor-pointer whitespace-nowrap ${
                    active
                      ? 'bg-[#B91C1C] text-white shadow-sm border border-[#D4AF37]/50'
                      : 'text-[#E5DEC9] hover:text-white hover:bg-white/10'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Right actions */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={onOpenSearch}
              title="Tìm kiếm học liệu (Ctrl+K)"
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-white/10 hover:bg-white/15 border border-white/15 text-xs text-[#E5DEC9] transition-colors cursor-pointer"
            >
              <Search className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span className="hidden sm:inline">Tìm kiếm</span>
            </button>

            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Mở menu điều hướng"
              className="xl:hidden p-2 rounded-lg bg-white/10 hover:bg-white/15 text-[#F7F3EB] cursor-pointer"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile / Tablet Navigation Drawer */}
      {mobileOpen && (
        <div className="xl:hidden bg-[#14213D] border-t border-[#B48A3E]/30 px-4 py-3">
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {NAV_ITEMS.map((item) => {
              const active = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleSelect(item.id)}
                  className={`px-3 py-2 rounded-lg text-xs font-medium text-left transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#B91C1C] text-white border border-[#D4AF37]/60'
                      : 'bg-white/5 text-[#E5DEC9] hover:bg-white/10'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Reading progress bar */}
      <div className="h-[3px] w-full bg-[#14213D]">
        <div
          className="h-full bg-gradient-to-r from-[#B91C1C] via-[#D4AF37] to-[#FBBF24] transition-all duration-150"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>
    </header>
  );
};
