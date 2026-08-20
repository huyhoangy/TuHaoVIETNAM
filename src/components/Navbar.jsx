import React, { useState, useEffect } from 'react';
import { Volume2, VolumeX, SkipForward, Menu, X, Search, Music, Disc } from 'lucide-react';
import { audioEngine, PLAYLIST } from '../utils/audio';

export default function Navbar({ onSearchClick, searchQuery, setSearchQuery }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [currentTrack, setCurrentTrack] = useState(PLAYLIST[0]);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [showSearchInput, setShowSearchInput] = useState(false);
  const [showPlaylistDropdown, setShowPlaylistDropdown] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const unsubscribe = audioEngine.subscribe((state) => {
      setIsPlayingAudio(state.isPlaying);
      setCurrentTrack(state.currentTrack);
    });
    return unsubscribe;
  }, []);

  const handleToggleAudio = () => {
    audioEngine.toggle();
  };

  const handleNextTrack = (e) => {
    e.stopPropagation();
    audioEngine.nextTrack();
  };

  const handleSelectTrack = (index) => {
    audioEngine.selectTrack(index);
    setShowPlaylistDropdown(false);
  };

  const navLinks = [
    { name: "Dòng Lịch Sử", href: "#timeline" },
    { name: "Anh Hùng Dân Tộc Tiêu Biểu", href: "#heroes" },
    { name: "Chiến Công Hiển Hách", href: "#battles" },
    { name: "Tuyên Ngôn Độc Lập", href: "#declarations" },
    { name: "Di Sản Quốc Gia", href: "#treasures" },
  ];

  return (
    <header className={`navbar-header ${isScrolled ? 'navbar-scrolled' : ''}`}>
      <div className="container navbar-container">
        {/* Brand Logo */}
        <a href="#" className="navbar-brand">
          <div className="brand-icon-wrapper">
            <svg viewBox="0 0 40 40" width="36" height="36" className="brand-drum-icon">
              <circle cx="20" cy="20" r="18" fill="#7f1d1d" stroke="#f59e0b" strokeWidth="2" />
              <polygon points="20,4 23,16 20,20 17,16" fill="#fcd34d" />
              <polygon points="20,36 23,24 20,20 17,24" fill="#fcd34d" />
              <polygon points="4,20 16,17 20,20 16,23" fill="#fcd34d" />
              <polygon points="36,20 24,17 20,20 24,23" fill="#fcd34d" />
              <circle cx="20" cy="20" r="4" fill="#f59e0b" />
            </svg>
          </div>
          <div className="brand-text">
            <span className="brand-title">HÀO KHÍ NGÀN NĂM</span>
            <span className="brand-subtitle">Sử Việt 4000 Năm Văn Hiến</span>
          </div>
        </a>

        {/* Desktop Nav Links */}
        <nav className="navbar-nav desktop-only">
          {navLinks.map((link) => (
            <a key={link.name} href={link.href} className="nav-link">
              {link.name}
            </a>
          ))}
        </nav>

        {/* Actions (Search, Audio Toggle, CTA) */}
        <div className="navbar-actions">
          {/* Quick Search */}
          <div className={`nav-search-box ${showSearchInput ? 'active' : ''}`}>
            <input
              type="text"
              placeholder="Tìm vua, tướng, triều đại, sự kiện..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="nav-search-input"
            />
            <button 
              onClick={() => setShowSearchInput(!showSearchInput)}
              className="nav-action-btn"
              title="Tìm kiếm sự kiện, danh nhân"
              aria-label="Tìm kiếm"
            >
              <Search size={18} />
            </button>
          </div>

          {/* Audio Player Controls */}
          <div className="audio-control-group">
            <button
              onClick={handleToggleAudio}
              className={`nav-action-btn audio-btn ${isPlayingAudio ? 'playing' : ''}`}
              title={isPlayingAudio ? `Đang phát: ${currentTrack.title}` : "Bật nhạc nền hào khí"}
              aria-label="Bật tắt âm thanh"
            >
              {isPlayingAudio ? <Volume2 size={18} /> : <VolumeX size={18} />}
              <span className="audio-label desktop-only">
                {isPlayingAudio ? "Âm Thanh: Bật" : "Âm Thanh"}
              </span>
              {isPlayingAudio && (
                <span className="sound-wave-bars">
                  <span className="bar bar-1"></span>
                  <span className="bar bar-2"></span>
                  <span className="bar bar-3"></span>
                </span>
              )}
            </button>

            {/* Next Track Switcher */}
            {isPlayingAudio && (
              <button
                onClick={handleNextTrack}
                className="nav-action-btn audio-next-btn desktop-only"
                title="Chuyển bài hát tiếp theo"
                aria-label="Bài tiếp theo"
              >
                <SkipForward size={15} />
              </button>
            )}
          </div>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="nav-action-btn mobile-toggle"
            aria-label="Mở menu"
          >
            {isMobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {isMobileMenuOpen && (
        <div className="mobile-drawer glass-panel">
          <div className="mobile-search-wrapper">
            <Search size={18} className="mobile-search-icon" />
            <input
              type="text"
              placeholder="Tìm triều đại, anh hùng, sự kiện..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="mobile-search-input"
            />
          </div>

          <div className="mobile-nav-links">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="mobile-nav-link"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <span>{link.name}</span>
                <span className="arrow">→</span>
              </a>
            ))}
          </div>

          {/* Mobile Audio & Playlist Selector */}
          <div className="mobile-audio-section">
            <div className="mobile-audio-title">
              <Music size={16} className="text-gold" />
              <span>Âm Thanh Hào Khí:</span>
            </div>

            <button
              onClick={handleToggleAudio}
              className={`btn-imperial-primary full-width ${isPlayingAudio ? 'active' : ''}`}
            >
              {isPlayingAudio ? <Volume2 size={18} /> : <VolumeX size={18} />}
              {isPlayingAudio ? `Đang Phát: ${currentTrack.title}` : "Bật Âm Thanh Hào Khí"}
            </button>

            {/* Playlist options */}
            <div className="mobile-playlist-list">
              {PLAYLIST.map((track, idx) => (
                <button
                  key={track.id}
                  className={`mobile-playlist-item ${currentTrack.id === track.id && isPlayingAudio ? 'active' : ''}`}
                  onClick={() => handleSelectTrack(idx)}
                >
                  <Disc size={15} />
                  <span>{track.title}</span>
                  {currentTrack.id === track.id && isPlayingAudio && <span className="playing-dot">●</span>}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
