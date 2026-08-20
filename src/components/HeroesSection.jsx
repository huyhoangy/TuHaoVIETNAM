import React, { useState } from 'react';
import { Shield, Sparkles, Swords, Quote, Award, BookOpen, ChevronRight } from 'lucide-react';
import { HEROES_DATA } from '../data/historyData';

export default function HeroesSection({ onSelectHero, searchQuery }) {
  const [selectedHeroEra, setSelectedHeroEra] = useState('all');

  const filteredHeroes = HEROES_DATA.filter(hero => {
    const matchesSearch = !searchQuery || 
      hero.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      hero.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      hero.feats.toLowerCase().includes(searchQuery.toLowerCase()) ||
      hero.quote.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesSearch;
  });

  return (
    <section id="heroes" className="heroes-section section-padding">
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <span className="section-subtitle">DANH TƯỚNG & ANH HÙNG HÀO KIỆT</span>
          <h2 className="section-title">
            <span className="text-gold-gradient">Anh Hùng Dân Tộc</span> Tiêu Biểu
          </h2>
          <p className="section-desc">
            Những bậc anh hùng hào kiệt, danh tướng lẫy lừng đã khắc tên mình vào non sông 
            bằng đức độ, tài năng và lòng yêu nước nồng nàn.
          </p>
          <div className="dongson-divider">
            <span className="dongson-divider-icon">❖</span>
          </div>
        </div>

        {/* Heroes Grid */}
        <div className="heroes-grid">
          {filteredHeroes.map((hero) => (
            <div 
              key={hero.id} 
              className="hero-card glass-card"
              onClick={() => onSelectHero(hero)}
            >
              <div className="hero-card-header">
                <div className="hero-badge-tag">{hero.badge}</div>
                <div className="hero-years">{hero.years}</div>
              </div>

              <div className="hero-name-group">
                <h3 className="hero-name">{hero.name}</h3>
                <span className="hero-title-text">{hero.title}</span>
                <span className="hero-era-tag">
                  <Shield size={13} /> {hero.era}
                </span>
              </div>

              {/* Quote Block */}
              <div className="hero-quote-box">
                <Quote size={18} className="quote-icon" />
                <p className="hero-quote-text">"{hero.quote}"</p>
                {hero.quoteAuthor && (
                  <span className="hero-quote-src">— {hero.quoteAuthor}</span>
                )}
              </div>

              {/* Feats & Weapon */}
              <div className="hero-feats">
                <div className="hero-feat-row">
                  <Award size={16} className="feat-icon" />
                  <span className="feat-text"><strong>Chiến tích:</strong> {hero.feats}</span>
                </div>
                <div className="hero-feat-row">
                  <Swords size={16} className="feat-icon" />
                  <span className="feat-text"><strong>Vũ khí / Khí tài:</strong> {hero.weapon}</span>
                </div>
              </div>

              <div className="hero-card-footer">
                <span className="view-bio-btn">
                  <BookOpen size={15} /> Xem Tiểu Sử Toàn Cảnh
                </span>
                <ChevronRight size={16} className="arrow-icon" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
