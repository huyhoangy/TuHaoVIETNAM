import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import SearchDropdown from './components/SearchDropdown';
import TimelineSection from './components/TimelineSection';
import HeroesSection from './components/HeroesSection';
import BattlesSection from './components/BattlesSection';
import DeclarationsSection from './components/DeclarationsSection';
import TreasuresSection from './components/TreasuresSection';
import QuizSection from './components/QuizSection';
import ModalDetail from './components/ModalDetail';
import HistoryAiChat from './components/HistoryAiChat';
import Footer from './components/Footer';
import './App.css';

export default function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [selectedModalItem, setSelectedModalItem] = useState(null);

  const handleOpenModal = (item) => {
    setSelectedModalItem(item);
  };

  const handleCloseModal = () => {
    setSelectedModalItem(null);
  };

  return (
    <div className="app-root">
      {/* Navigation Header */}
      <Navbar />

      {/* Hero Section */}
      <Hero
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        onOpenSearch={() => setIsSearchOpen(true)}
        onSelectItem={handleOpenModal}
      />

      {/* Top-Level Global Search Dropdown Overlay */}
      {isSearchOpen && (
        <SearchDropdown
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          isOpen={isSearchOpen}
          onClose={() => setIsSearchOpen(false)}
          onSelectItem={handleOpenModal}
        />
      )}

      {/* Active Search Banner Indicator if searching and modal/dropdown is closed */}
      {searchQuery && !isSearchOpen && (
        <div className="active-search-banner container">
          <div className="active-search-badge glass-panel">
            <span className="search-banner-text">
              🔍 Đang lọc dữ liệu theo từ khóa: "<strong>{searchQuery}</strong>"
            </span>
            <button 
              className="btn-clear-search" 
              onClick={() => setSearchQuery('')}
            >
              ✕ Xóa bộ lọc
            </button>
          </div>
        </div>
      )}

      {/* 4000-Year Interactive Timeline */}
      <TimelineSection
        searchQuery={searchQuery}
        onSelectMilestone={handleOpenModal}
      />

      {/* Hall of Legendary Heroes */}
      <HeroesSection
        searchQuery={searchQuery}
        onSelectHero={handleOpenModal}
      />

      {/* Historic Battles & Tactical Art */}
      <BattlesSection
        onSelectBattle={handleOpenModal}
      />

      {/* Sacred Declarations of Independence */}
      <DeclarationsSection />

      {/* National Cultural Treasures */}
      <TreasuresSection />

      {/* Đấu Trường Trắc Nghiệm Sử Việt */}
      <QuizSection />

      {/* Comprehensive Historical Modal */}
      {selectedModalItem && (
        <ModalDetail
          item={selectedModalItem}
          onClose={handleCloseModal}
        />
      )}

      {/* Interactive History AI Chatbot Widget */}
      <HistoryAiChat />

      {/* Footer & Sacred Tribute */}
      <Footer />
    </div>
  );
}
