import { useState, useEffect } from 'react';
import type { PageId } from './types';
import { Navbar } from './components/Navbar';
import { SearchModal } from './components/SearchModal';
import { HomePage } from './pages/HomePage';
import { KnowledgePage } from './pages/KnowledgePage';
import { GalleryPage } from './pages/GalleryPage';
import { CinemaPage } from './pages/CinemaPage';
import { TimelinePage } from './pages/TimelinePage';
import { MapPage } from './pages/MapPage';
import { DocumentsPage } from './pages/DocumentsPage';
import { ActivitiesPage } from './pages/ActivitiesPage';
import { QuizPage } from './pages/QuizPage';
import { TeamRefsPage } from './pages/TeamRefsPage';
import { ArrowUp, Compass } from 'lucide-react';

export function App() {
  const [currentPage, setCurrentPage] = useState<PageId>('home');
  const [chapterSubId, setChapterSubId] = useState<string | undefined>(undefined);
  const [searchOpen, setSearchOpen] = useState(false);
  const [showTopBtn, setShowTopBtn] = useState(false);

  const handleNavigate = (page: PageId, subId?: string) => {
    setCurrentPage(page);
    if (page === 'knowledge' && subId) {
      setChapterSubId(subId);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    const onScroll = () => {
      setShowTopBtn(window.scrollY > 360);
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage onNavigate={handleNavigate} />;
      case 'knowledge':
        return <KnowledgePage initialChapterId={chapterSubId} />;
      case 'gallery':
        return <GalleryPage />;
      case 'cinema':
        return <CinemaPage />;
      case 'timeline':
        return <TimelinePage />;
      case 'map':
        return <MapPage />;
      case 'documents':
        return <DocumentsPage />;
      case 'activities':
        return <ActivitiesPage />;
      case 'quiz':
        return <QuizPage />;
      case 'team':
        return <TeamRefsPage />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F3EB] text-[#1A1A1A]">
      <Navbar
        currentPage={currentPage}
        onNavigate={(p) => handleNavigate(p)}
        onOpenSearch={() => setSearchOpen(true)}
      />

      <main className="flex-1">{renderPage()}</main>

      <footer className="bg-[#0F1419] text-[#E5DEC9] border-t border-[#B48A3E]/30 py-10 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#991B1B] border border-[#D4AF37] flex items-center justify-center">
              <Compass className="w-5 h-5 text-[#FBBF24]" />
            </div>
            <div>
              <div className="font-display font-bold text-base text-white">DẤU ẤN NON SÔNG</div>
              <div className="text-xs text-[#D4AF37]">
                Học liệu số Lịch sử 12 – Chủ đề 4: Đấu tranh bảo vệ Tổ quốc từ sau tháng 4/1975 đến nay
              </div>
            </div>
          </div>

          <div className="flex flex-wrap gap-4 text-xs">
            <button onClick={() => handleNavigate('knowledge')} className="hover:text-[#FBBF24] cursor-pointer">
              Kiến thức
            </button>
            <button onClick={() => handleNavigate('timeline')} className="hover:text-[#FBBF24] cursor-pointer">
              Dòng thời gian
            </button>
            <button onClick={() => handleNavigate('map')} className="hover:text-[#FBBF24] cursor-pointer">
              Bản đồ
            </button>
            <button onClick={() => handleNavigate('activities')} className="hover:text-[#FBBF24] cursor-pointer">
              Trải nghiệm
            </button>
            <button onClick={() => handleNavigate('quiz')} className="hover:text-[#FBBF24] cursor-pointer">
              Tự đánh giá
            </button>
            <button onClick={() => handleNavigate('team')} className="hover:text-[#FBBF24] cursor-pointer">
              Thành viên &amp; Nguồn
            </button>
          </div>
        </div>
      </footer>

      <SearchModal
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
        onNavigate={handleNavigate}
      />

      {showTopBtn && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Quay lại đầu trang"
          className="fixed bottom-6 right-6 z-40 p-3 rounded-full bg-[#991B1B] hover:bg-[#B91C1C] text-white border border-[#D4AF37] shadow-xl transition-transform hover:scale-105 cursor-pointer"
        >
          <ArrowUp className="w-5 h-5" />
        </button>
      )}
    </div>
  );
}

export default App;
