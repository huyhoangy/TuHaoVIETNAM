import React, { useState, useRef, useEffect } from 'react';
import { Shield, Sparkles, Scroll, ArrowRight, Award, Compass, Search, X } from 'lucide-react';
import DongSonDrum from './DongSonDrum';
import SearchDropdown from './SearchDropdown';
import { STATS_SUMMARY } from '../data/historyData';

export default function Hero({ onExploreClick, searchQuery, setSearchQuery, onOpenSearch, onSelectItem }) {
  const heroTags = [
    { label: "Vua Hùng", query: "Vua Hùng" },
    { label: "Hai Bà Trưng", query: "Hai Bà Trưng" },
    { label: "Bạch Đằng", query: "Bạch Đằng" },
    { label: "Lý Thường Kiệt", query: "Lý Thường Kiệt" },
    { label: "Trần Hưng Đạo", query: "Trần Hưng Đạo" },
    { label: "Lê Lợi", query: "Lê Lợi" },
    { label: "Quang Trung", query: "Quang Trung" },
    { label: "Bác Hồ", query: "Hồ Chí Minh" },
    { label: "Điện Biên Phủ", query: "Điện Biên Phủ" },
    { label: "Tràng An", query: "Tràng An" }
  ];

  const handleFocus = () => {
    if (onOpenSearch) onOpenSearch();
  };

  const handleTagClick = (tagQuery) => {
    setSearchQuery(tagQuery);
    if (onOpenSearch) onOpenSearch();
  };

  const handleClear = (e) => {
    e.stopPropagation();
    setSearchQuery('');
  };

  return (
    <section className="hero-section">
      {/* Background Ambient Glows */}
      <div className="hero-glow-crimson"></div>
      <div className="hero-glow-gold"></div>

      {/* Floating Cultural Embers */}
      <div className="ember-particle ember-1"></div>
      <div className="ember-particle ember-2"></div>
      <div className="ember-particle ember-3"></div>
      <div className="ember-particle ember-4"></div>

      <div className="container hero-container">
        <div className="hero-content">
          {/* Imperial Top Badge */}
          <div className="hero-badge-wrap">
            <span className="badge-imperial">
              <Sparkles size={14} className="badge-icon-sparkle" />
              Bản Hùng Ca Dân Tộc Bất Diệt
            </span>
          </div>

          {/* Main Title */}
          <h1 className="hero-title">
            <span className="text-crimson-gradient">HÀO KHÍ</span>{" "}
            <span className="text-gold-gradient">NGÀN NĂM</span>
            <span className="hero-sub-title-main">DÒNG CHẢY LỊCH SỬ VIỆT NAM</span>
          </h1>

          {/* Description */}
          <p className="hero-description">
            Từ thuở <strong>Hùng Vương dựng nước</strong>, trải qua nghìn năm quật khởi phá xiềng xích, 
            những chiến tích lẫy lừng <strong>Bạch Đằng, Như Nguyệt, Đống Đa</strong> đến đại thắng 
            thống nhất non sông. Cùng bước vào hành trình 4.000 năm văn hiến thiêng liêng và rạng rỡ.
          </p>

          {/* Hero CTAs */}
          <div className="hero-cta-group">
            <a href="#timeline" className="btn-imperial-primary">
              <span>Khám Phá Dòng Lịch Sử</span>
              <ArrowRight size={18} />
            </a>
            <a href="#heroes" className="btn-imperial-outline">
              <Shield size={18} />
              <span>Anh Hùng Dân Tộc Tiêu Biểu</span>
            </a>
          </div>

          {/* Quick Search in Hero with Live Interactive Results */}
          <div className="hero-search-wrapper">
            <div className="hero-search-inner" onClick={handleFocus}>
              <Search size={20} className="hero-search-icon" />
              <input
                type="text"
                placeholder="Tìm kiếm: Vua Hùng, Hai Bà Trưng, Trần Hưng Đạo, Quang Trung, 1945..."
                value={searchQuery}
                onFocus={handleFocus}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  if (onOpenSearch) onOpenSearch();
                }}
                className="hero-search-input"
              />
              {searchQuery && (
                <button 
                  className="hero-search-clear" 
                  onClick={handleClear}
                  aria-label="Xóa từ khóa"
                >
                  <X size={14} /> Xóa
                </button>
              )}
            </div>

            {/* Quick Keyword Pills without icon */}
            <div className="hero-quick-tags">
              <span className="quick-tags-title">Gợi ý:</span>
              <div className="quick-tags-container">
                {heroTags.map(tag => (
                  <button
                    key={tag.label}
                    type="button"
                    className="hero-tag-btn"
                    onClick={() => handleTagClick(tag.query)}
                  >
                    {tag.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Hero Visual: Majestic Animated Dong Son Drum Image */}
        <div className="hero-visual">
          <div className="drum-backdrop-glow"></div>
          <div className="hero-drum-wrapper">
            <img
              src="/hoa-van-trong-dong-dong-son-vector.jpg"
              alt="Hoa văn Trống đồng Đông Sơn"
              className="hero-drum-image animate-spin-slow"
            />
          </div>
          <div className="hero-floating-quote glass-panel animate-float">
            <div className="quote-avatar-wrap">
              <img
                src="/bacho.png"
                alt="Chủ tịch Hồ Chí Minh"
                className="quote-avatar-img"
              />
            </div>
            <div className="quote-body">
              <div className="quote-symbol">❝</div>
              <p className="quote-text">
                <span className="quote-line">Dân ta phải biết sử ta,</span>
                <span className="quote-line">Cho tường gốc tích nước nhà Việt Nam.</span>
              </p>
              <div className="quote-author">— Chủ tịch Hồ Chí Minh</div>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Bar */}
      <div className="container hero-stats-container">
        <div className="stats-grid glass-panel">
          {STATS_SUMMARY.map((stat, idx) => (
            <div key={idx} className="stat-card">
              <div className="stat-value text-gold-gradient">{stat.value}</div>
              <div className="stat-label">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
