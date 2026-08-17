import React, { useState, useMemo } from 'react';
import { 
  Crown, Flame, Shield, Swords, Sparkles, Flag, Anchor, Building, 
  Scroll, Feather, Landmark, Compass, Award, Star, TrendingUp, Globe, 
  ShieldCheck, Calendar, MapPin, ChevronRight, Info, BookOpen
} from 'lucide-react';
import { HISTORICAL_ERAS } from '../data/historyData';

const ICON_MAP = {
  Crown, Flame, Shield, Swords, Sparkles, Flag, Anchor, Building,
  Scroll, Feather, Landmark, Compass, Award, Star, TrendingUp, Globe,
  ShieldCheck
};

export default function TimelineSection({ onSelectMilestone, searchQuery }) {
  const [activeEraId, setActiveEraId] = useState('all');

  // Filter based on active era and search query
  const filteredEras = useMemo(() => {
    return HISTORICAL_ERAS.map(era => {
      // Filter details inside era if search query exists
      const matchesEra = activeEraId === 'all' || era.id === activeEraId;
      if (!matchesEra) return null;

      if (!searchQuery) return era;

      const q = searchQuery.toLowerCase();
      const eraMatchesText = era.name.toLowerCase().includes(q) || 
                            era.summary.toLowerCase().includes(q) ||
                            era.tagline.toLowerCase().includes(q);

      const matchingDetails = era.details.filter(d => 
        d.title.toLowerCase().includes(q) ||
        d.desc.toLowerCase().includes(q) ||
        d.year.toLowerCase().includes(q) ||
        d.location.toLowerCase().includes(q) ||
        d.significance.toLowerCase().includes(q)
      );

      if (eraMatchesText || matchingDetails.length > 0) {
        return {
          ...era,
          details: matchingDetails.length > 0 ? matchingDetails : era.details
        };
      }
      return null;
    }).filter(Boolean);
  }, [activeEraId, searchQuery]);

  return (
    <section id="timeline" className="timeline-section section-padding">
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <span className="section-subtitle">DÒNG CHẢY 4.000 NĂM</span>
          <h2 className="section-title">
            <span className="text-gold-gradient">Niên Biểu Lịch Sử</span> Việt Nam
          </h2>
          <p className="section-desc">
            Theo dõi từng bước chân của tiền nhân qua các cột mốc thăng trầm, 
            những triều đại rực rỡ và những thời khắc định hình vận mệnh dân tộc.
          </p>
          <div className="dongson-divider">
            <span className="dongson-divider-icon">❖</span>
          </div>
        </div>

        {/* Era Filter Navigation Tabs */}
        <div className="era-tabs-wrapper">
          <div className="era-tabs">
            <button
              className={`era-tab-btn ${activeEraId === 'all' ? 'active' : ''}`}
              onClick={() => setActiveEraId('all')}
            >
              Toàn Bộ Dòng Thời Gian
            </button>
            {HISTORICAL_ERAS.map((era, index) => (
              <button
                key={era.id}
                className={`era-tab-btn ${activeEraId === era.id ? 'active' : ''}`}
                onClick={() => setActiveEraId(era.id)}
              >
                <span className="tab-index">0{index + 1}</span>
                <span className="tab-name">{era.name}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Timeline Content */}
        {filteredEras.length === 0 ? (
          <div className="empty-search-state glass-panel">
            <Info size={36} className="text-gold-gradient" />
            <p>Không tìm thấy sự kiện nào khớp với từ khóa "<strong>{searchQuery}</strong>".</p>
          </div>
        ) : (
          <div className="eras-flow-container">
            {filteredEras.map((era) => (
              <div key={era.id} className="era-block">
                {/* Era Banner Card */}
                <div className="era-banner glass-panel">
                  <div className="era-banner-left">
                    <div className="era-badge-row">
                      <span className="badge-imperial">{era.badge}</span>
                      <span className="era-period-text">
                        <Calendar size={14} /> {era.period}
                      </span>
                    </div>
                    <h3 className="era-name">{era.name}</h3>
                    <p className="era-tagline">"{era.tagline}"</p>
                    <p className="era-summary">{era.summary}</p>
                  </div>
                  <div className="era-banner-right">
                    <div className="era-highlights-title">Trọng Tâm Lịch Sử:</div>
                    <ul className="era-highlights-list">
                      {era.highlights.map((item, idx) => (
                        <li key={idx}>
                          <span className="bullet">✦</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Timeline Milestones Track */}
                <div className="timeline-track">
                  <div className="timeline-central-line"></div>
                  
                  <div className="milestones-list">
                    {era.details.map((milestone, idx) => {
                      const IconComponent = ICON_MAP[milestone.icon] || Flame;
                      const isEven = idx % 2 === 0;

                      return (
                        <div 
                          key={idx} 
                          className={`milestone-item ${isEven ? 'item-left' : 'item-right'}`}
                        >
                          {/* Node Icon on central line */}
                          <div className="milestone-node">
                            <div className="node-glow"></div>
                            <div className="node-icon-inner">
                              <IconComponent size={18} />
                            </div>
                          </div>

                          {/* Milestone Card */}
                          <div 
                            className="milestone-card glass-card"
                            onClick={() => onSelectMilestone({ ...milestone, eraName: era.name, eraPeriod: era.period })}
                          >
                            <div className="milestone-card-top">
                              <span className="milestone-year-pill">
                                <Calendar size={13} /> {milestone.year}
                              </span>
                              <span className="milestone-location-tag">
                                <MapPin size={12} /> {milestone.location}
                              </span>
                            </div>

                            <h4 className="milestone-title">{milestone.title}</h4>
                            <p className="milestone-desc">{milestone.desc}</p>

                            <div className="milestone-significance">
                              <strong>Ý nghĩa:</strong> {milestone.significance}
                            </div>

                            <div className="milestone-card-footer">
                              <span className="read-more-text">
                                <BookOpen size={14} /> Chi tiết sự kiện
                              </span>
                              <ChevronRight size={16} className="arrow-icon" />
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
