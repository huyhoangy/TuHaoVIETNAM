import React from 'react';
import { Landmark, MapPin, Calendar, Award, Sparkles } from 'lucide-react';
import { TREASURES_DATA } from '../data/historyData';

export default function TreasuresSection() {
  return (
    <section id="treasures" className="treasures-section section-padding">
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <span className="section-subtitle">TINH HOA BẤT DIỆT</span>
          <h2 className="section-title">
            <span className="text-gold-gradient">Di Sản & Bảo Vật</span> Quốc Gia
          </h2>
          <p className="section-desc">
            Những bảo vật vô giá và quần thể di tích được UNESCO vinh danh, 
            kết tinh từ trí tuệ, bàn tay tài hoa và linh hồn ngàn năm của dân tộc Việt Nam.
          </p>
          <div className="dongson-divider">
            <span className="dongson-divider-icon">❖</span>
          </div>
        </div>

        {/* Treasures Grid */}
        <div className="treasures-grid">
          {TREASURES_DATA.map((item) => (
            <div key={item.id} className="treasure-card glass-card">
              <div className="treasure-category-badge">
                <Sparkles size={13} /> {item.category}
              </div>

              <div className="treasure-body">
                <h3 className="treasure-name">{item.name}</h3>
                
                <div className="treasure-meta">
                  <span className="meta-item">
                    <Calendar size={14} /> {item.period}
                  </span>
                  <span className="meta-item">
                    <MapPin size={14} /> {item.location}
                  </span>
                </div>

                <p className="treasure-desc">{item.desc}</p>
              </div>

              <div className="treasure-footer">
                <span className="treasure-highlight">
                  <Landmark size={15} /> {item.badge || "Di Sản Dân Tộc Trường Tồn"}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
