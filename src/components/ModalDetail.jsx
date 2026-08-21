import React, { useEffect } from 'react';
import { X, Calendar, MapPin, Award, BookOpen, Quote, Shield, Swords, Sparkles, Target } from 'lucide-react';

export default function ModalDetail({ item, onClose }) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    // Prevent body scrolling when modal is open
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'auto';
    };
  }, [onClose]);

  if (!item) return null;

  const isHero = !!item.feats;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-container glass-panel" onClick={(e) => e.stopPropagation()}>
        {/* Close Button */}
        <button className="modal-close-btn" onClick={onClose} aria-label="Đóng">
          <X size={24} />
        </button>

        <div className="modal-header">
          <div className="modal-badge-row">
            <span className="badge-imperial">
              {item.badge || item.category || item.eraName || "Tư Liệu Lịch Sử"}
            </span>
            {item.eraPeriod && (
              <span className="modal-period-text">
                <Calendar size={14} /> {item.eraPeriod}
              </span>
            )}
            {item.years && (
              <span className="modal-period-text">
                <Calendar size={14} /> {item.years}
              </span>
            )}
            {item.period && (
              <span className="modal-period-text">
                <Calendar size={14} /> {item.period}
              </span>
            )}
          </div>

          <h2 className="modal-title text-gold-gradient">
            {isHero ? item.name : (item.title || item.name)}
          </h2>

          {item.title && isHero && item.title !== item.name && (
            <div className="modal-subtitle">{item.title}</div>
          )}

          {item.author && (
            <div className="modal-subtitle">Tác giả: <strong>{item.author}</strong></div>
          )}

          {item.commander && (
            <div className="modal-subtitle">Thống Lĩnh: <strong>{item.commander}</strong></div>
          )}

          {item.location && (
            <div className="modal-meta-row">
              <span className="modal-meta-item">
                <MapPin size={15} /> Địa danh: <strong>{item.location}</strong>
              </span>
              {item.year && (
                <span className="modal-meta-item">
                  <Calendar size={15} /> Thời gian: <strong>{item.year}</strong>
                </span>
              )}
            </div>
          )}
        </div>

        <div className="modal-body">
          {/* Animated Historical Visual Image */}
          {item.image && (
            <div className="modal-image-wrapper">
              <img
                src={item.image}
                alt={item.imageCaption || item.title || item.name}
                className="modal-hero-image"
              />
              <div className="modal-image-overlay">
                <span className="modal-image-caption">
                  <Sparkles size={14} className="text-gold" />
                  {item.imageCaption || "Tư Liệu Trực Quan Lịch Sử"}
                </span>
              </div>
            </div>
          )}

          {/* Main Description */}
          <div className="modal-section-card">
            <div className="modal-section-title">
              <BookOpen size={18} className="text-gold" />
              <span>Nội Dung & Diễn Biến Sự Kiện:</span>
            </div>
            <div className="modal-text-content">
              {(item.longDesc || item.desc || item.description || item.feats || '')
                .split('\n\n')
                .map((block, bIdx) => {
                  const lines = block.split('\n');
                  return (
                    <div key={bIdx} className="modal-content-block">
                      {lines.map((line, lIdx) => {
                        const trimmed = line.trim();
                        if (!trimmed) return null;
                        if (trimmed.startsWith('•') || trimmed.startsWith('-') || trimmed.startsWith('–')) {
                          const isSub = trimmed.startsWith('-') || trimmed.startsWith('–');
                          const contentText = trimmed.replace(/^[•\-–]\s*/, '');
                          const parts = contentText.split(':');
                          return (
                            <div key={lIdx} className={isSub ? "modal-bullet-item modal-sub-bullet-item" : "modal-bullet-item"}>
                              <span className={isSub ? "bullet-diamond sub-diamond" : "bullet-diamond"}>{isSub ? "▸" : "❖"}</span>
                              <div className="bullet-content">
                                {parts.length > 1 ? (
                                  <>
                                    <strong className="text-gold-300">{parts[0]}:</strong>
                                    <span>{parts.slice(1).join(':')}</span>
                                  </>
                                ) : (
                                  <span>{contentText}</span>
                                )}
                              </div>
                            </div>
                          );
                        } else if ((trimmed.endsWith(':') && trimmed.length < 80) || (lIdx === 0 && lines.length > 1 && !trimmed.startsWith('•') && !trimmed.startsWith('-') && !trimmed.startsWith('–'))) {
                          return (
                            <h4 key={lIdx} className="modal-subheading text-gold-gradient">
                              {trimmed}
                            </h4>
                          );
                        } else {
                          return (
                            <p key={lIdx} className="modal-paragraph">
                              {trimmed}
                            </p>
                          );
                        }
                      })}
                    </div>
                  );
                })}
            </div>
          </div>

          {/* Battle Tactic if battle */}
          {item.tactic && (
            <div className="modal-section-card">
              <div className="modal-section-title">
                <Target size={18} className="text-gold" />
                <span>Chiến Thuật Quân Sự Đột Phá:</span>
              </div>
              <p className="modal-paragraph">{item.tactic}</p>
            </div>
          )}

          {/* Quote if hero or milestone */}
          {item.quote && (
            <div className="modal-quote-box">
              <Quote size={20} className="modal-quote-icon" />
              <blockquote className="modal-quote-text">"{item.quote}"</blockquote>
              {item.quoteAuthor && (
                <cite className="modal-quote-author">— {item.quoteAuthor}</cite>
              )}
            </div>
          )}

          {/* Significance or Result */}
          {(item.significance || item.result) && (
            <div className="modal-significance-box">
              <div className="significance-title">
                <Award size={18} className="text-crimson" />
                <span>{item.result ? "Kết Quả & Ý Nghĩa Lịch Sử:" : "Ý Nghĩa Đối Với Lịch Sử Dân Tộc:"}</span>
              </div>
              <p className="significance-desc">{item.significance || item.result}</p>
            </div>
          )}

          {/* Hero specifics: weapons, feats */}
          {isHero && (
            <div className="modal-hero-details-grid">
              <div className="modal-stat-card">
                <div className="stat-header">
                  <Shield size={16} /> Triều Đại & Thời Kỳ
                </div>
                <div className="stat-body">{item.era}</div>
              </div>

              <div className="modal-stat-card">
                <div className="stat-header">
                  <Swords size={16} /> Vũ Khí & Phong Cách Tác Chiến
                </div>
                <div className="stat-body">{item.weapon}</div>
              </div>
            </div>
          )}
        </div>

        <div className="modal-footer">
          <button className="btn-imperial-primary" onClick={onClose}>
            Đóng Cửa Sổ Chi Tiết
          </button>
        </div>
      </div>
    </div>
  );
}
