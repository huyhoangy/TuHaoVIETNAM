import React, { useMemo } from 'react';
import { 
  Search, Shield, Crown, Swords, Landmark, Scroll, 
  Calendar, MapPin, Sparkles, ChevronRight, X, BookOpen, AlertCircle
} from 'lucide-react';
import { searchAllHistory } from '../utils/searchEngine';

export default function SearchDropdown({ 
  searchQuery, 
  setSearchQuery, 
  isOpen, 
  onClose, 
  onSelectItem 
}) {
  const searchResults = useMemo(() => {
    return searchAllHistory(searchQuery);
  }, [searchQuery]);

  if (!isOpen && !searchQuery) return null;

  const popularTags = [
    { label: "Vua Hùng", query: "Vua Hùng" },
    { label: "Hai Bà Trưng", query: "Hai Bà Trưng" },
    { label: "Bạch Đằng", query: "Bạch Đằng" },
    { label: "Lý Thường Kiệt", query: "Lý Thường Kiệt" },
    { label: "Trần Hưng Đạo", query: "Trần Hưng Đạo" },
    { label: "Lê Lợi", query: "Lê Lợi" },
    { label: "Quang Trung", query: "Quang Trung" },
    { label: "Bác Hồ", query: "Hồ Chí Minh" },
    { label: "Điện Biên Phủ", query: "Điện Biên Phủ" },
    { label: "Tràng An", query: "Tràng An" },
    { label: "Chiếu Dời Đô", query: "Chiếu Dời Đô" }
  ];

  const handleSelect = (item) => {
    if (onSelectItem) {
      onSelectItem(item);
    }
    if (onClose) {
      onClose();
    }
  };

  const handleTagClick = (tagQuery) => {
    setSearchQuery(tagQuery);
  };

  return (
    <div className="search-dropdown-overlay" onClick={onClose}>
      <div className="search-dropdown-container glass-panel" onClick={(e) => e.stopPropagation()}>
        {/* Dropdown Header */}
        <div className="search-dropdown-header">
          <div className="search-header-left">
            <Search size={18} className="text-gold" />
            <span className="search-header-title">
              {searchQuery ? (
                <>Kết quả tìm kiếm cho "<strong>{searchQuery}</strong>"</>
              ) : (
                "Tra Cứu Lịch Sử Toàn Diện"
              )}
            </span>
          </div>

          <div className="search-header-right">
            {searchQuery && (
              <span className="search-count-badge">
                {searchResults.totalCount} kết quả
              </span>
            )}
            <button className="search-close-btn" onClick={onClose} aria-label="Đóng">
              <X size={18} />
            </button>
          </div>
        </div>

        {/* Quick Suggestion Pills */}
        <div className="search-tags-row">
          <span className="search-tags-label">Gợi ý tìm nhanh:</span>
          <div className="search-tags-list">
            {popularTags.map((tag) => (
              <button
                key={tag.label}
                type="button"
                className={`search-tag-pill ${searchQuery.toLowerCase() === tag.query.toLowerCase() ? 'active' : ''}`}
                onClick={() => handleTagClick(tag.query)}
              >
                {tag.label}
              </button>
            ))}
          </div>
        </div>

        {/* Search Results Body */}
        <div className="search-dropdown-body">
          {searchQuery && searchResults.totalCount === 0 ? (
            <div className="search-empty-state">
              <AlertCircle size={32} className="text-gold" />
              <p className="empty-title">Không tìm thấy tư liệu phù hợp</p>
              <p className="empty-desc">
                Thử tìm theo tên danh nhân (<em>Vua Hùng, Quang Trung, Bác Hồ</em>), 
                trận đánh (<em>Bạch Đằng, Chi Lăng</em>) hoặc năm diễn ra (<em>938, 1288, 1945</em>).
              </p>
            </div>
          ) : (
            <div className="search-results-list">
              {/* 1. Legendary Heroes */}
              {searchResults.heroes.length > 0 && (
                <div className="search-category-group">
                  <div className="search-group-header">
                    <Crown size={16} className="text-gold" />
                    <span>Anh Hùng Dân Tộc Tiêu Biểu ({searchResults.heroes.length})</span>
                  </div>
                  <div className="search-items-grid">
                    {searchResults.heroes.map((hero) => (
                      <div 
                        key={hero.id} 
                        className="search-item-card hero-item glass-card"
                        onClick={() => handleSelect(hero)}
                      >
                        {hero.image && (
                          <div className="search-item-thumb">
                            <img src={hero.image} alt={hero.name} />
                          </div>
                        )}
                        <div className="search-item-info">
                          <div className="search-item-top">
                            <h4 className="search-item-title">{hero.name}</h4>
                            <span className="search-item-badge badge-gold">{hero.badge}</span>
                          </div>
                          <p className="search-item-subtitle">{hero.title}</p>
                          <div className="search-item-meta">
                            <span><Shield size={12} /> {hero.era}</span>
                            <span><Calendar size={12} /> {hero.years}</span>
                          </div>
                        </div>
                        <ChevronRight size={16} className="search-item-arrow" />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* 2. Timeline Milestones */}
              {searchResults.milestones.length > 0 && (
                <div className="search-category-group">
                  <div className="search-group-header">
                    <Scroll size={16} className="text-gold" />
                    <span>Cột Mốc Lịch Sử & Sự Kiện ({searchResults.milestones.length})</span>
                  </div>
                  <div className="search-items-grid">
                    {searchResults.milestones.map((m, idx) => (
                      <div 
                        key={idx} 
                        className="search-item-card milestone-item glass-card"
                        onClick={() => handleSelect(m)}
                      >
                        <div className="search-item-info full-width">
                          <div className="search-item-top">
                            <span className="search-item-year"><Calendar size={13} /> {m.year}</span>
                            <span className="search-item-badge badge-crimson">{m.eraName}</span>
                          </div>
                          <h4 className="search-item-title">{m.title}</h4>
                          <p className="search-item-desc">{m.desc}</p>
                          {m.location && (
                            <div className="search-item-meta">
                              <span><MapPin size={12} /> {m.location}</span>
                            </div>
                          )}
                        </div>
                        <ChevronRight size={16} className="search-item-arrow" />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* 3. Historic Battles */}
              {searchResults.battles.length > 0 && (
                <div className="search-category-group">
                  <div className="search-group-header">
                    <Swords size={16} className="text-crimson" />
                    <span>Chiến Công Hiển Hách ({searchResults.battles.length})</span>
                  </div>
                  <div className="search-items-grid">
                    {searchResults.battles.map((b) => (
                      <div 
                        key={b.id} 
                        className="search-item-card battle-item glass-card"
                        onClick={() => handleSelect(b)}
                      >
                        <div className="search-item-info full-width">
                          <div className="search-item-top">
                            <span className="search-item-year"><Calendar size={13} /> {b.period}</span>
                            <span className="search-item-badge badge-crimson">Chỉ huy: {b.commander}</span>
                          </div>
                          <h4 className="search-item-title">{b.name}</h4>
                          <p className="search-item-desc">{b.tactic}</p>
                        </div>
                        <ChevronRight size={16} className="search-item-arrow" />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* 4. UNESCO Heritages & Treasures */}
              {searchResults.treasures.length > 0 && (
                <div className="search-category-group">
                  <div className="search-group-header">
                    <Landmark size={16} className="text-emerald" />
                    <span>Di Sản Thế Giới & Bảo Vật Quốc Gia ({searchResults.treasures.length})</span>
                  </div>
                  <div className="search-items-grid">
                    {searchResults.treasures.map((t) => (
                      <div 
                        key={t.id} 
                        className="search-item-card treasure-item glass-card"
                        onClick={() => handleSelect(t)}
                      >
                        <div className="search-item-info full-width">
                          <div className="search-item-top">
                            <span className="search-item-badge badge-emerald">{t.category}</span>
                            <span className="search-item-year">{t.period}</span>
                          </div>
                          <h4 className="search-item-title">{t.name}</h4>
                          <p className="search-item-desc">{t.desc}</p>
                          <div className="search-item-meta">
                            <span><MapPin size={12} /> {t.location}</span>
                          </div>
                        </div>
                        <ChevronRight size={16} className="search-item-arrow" />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* 5. Declarations of Independence */}
              {searchResults.declarations.length > 0 && (
                <div className="search-category-group">
                  <div className="search-group-header">
                    <Scroll size={16} className="text-gold" />
                    <span>Bản Tuyên Ngôn Độc Lập ({searchResults.declarations.length})</span>
                  </div>
                  <div className="search-items-grid">
                    {searchResults.declarations.map((d) => (
                      <div 
                        key={d.id} 
                        className="search-item-card decl-item glass-card"
                        onClick={() => handleSelect(d)}
                      >
                        <div className="search-item-info full-width">
                          <div className="search-item-top">
                            <span className="search-item-badge badge-gold">{d.badge}</span>
                            <span className="search-item-year"><Calendar size={13} /> {d.year}</span>
                          </div>
                          <h4 className="search-item-title">{d.title}</h4>
                          <p className="search-item-subtitle">Tác giả: <strong>{d.author}</strong></p>
                          <p className="search-item-desc italic">"{d.excerpt?.substring(0, 100)}..."</p>
                        </div>
                        <ChevronRight size={16} className="search-item-arrow" />
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Dropdown Footer */}
        <div className="search-dropdown-footer">
          <span className="footer-tip">
            💡 <em>Nhấn vào mục bất kỳ để xem chi tiết đầy đủ</em>
          </span>
          <a href="#timeline" className="btn-imperial-outline btn-sm" onClick={onClose}>
            Xem toàn bộ dòng thời gian ↓
          </a>
        </div>
      </div>
    </div>
  );
}
