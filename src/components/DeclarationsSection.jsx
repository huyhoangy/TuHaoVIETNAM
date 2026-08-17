import React, { useState } from 'react';
import { Scroll, Feather, Award, BookOpen, Quote } from 'lucide-react';
import { DECLARATIONS_DATA } from '../data/historyData';

export default function DeclarationsSection() {
  const [activeDeclId, setActiveDeclId] = useState(DECLARATIONS_DATA[0].id);

  const activeDecl = DECLARATIONS_DATA.find(d => d.id === activeDeclId) || DECLARATIONS_DATA[0];

  return (
    <section id="declarations" className="declarations-section section-padding">
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <span className="section-subtitle">KHẲNG ĐỊNH CHỦ QUYỀN THIÊNG LIÊNG</span>
          <h2 className="section-title">
            <span className="text-gold-gradient">Ba Bản Tuyên Ngôn</span> Độc Lập
          </h2>
          <p className="section-desc">
            Những áng hùng văn thiên cổ, tiếng nói đanh thép của tiền nhân trước giang sơn xã tắc 
            và toàn thể thế giới về quyền độc lập tự chủ bất khả xâm phạm của nước Việt.
          </p>
          <div className="dongson-divider">
            <span className="dongson-divider-icon">❖</span>
          </div>
        </div>

        {/* Declarations Tabs */}
        <div className="decl-tabs-container">
          {DECLARATIONS_DATA.map((decl) => (
            <button
              key={decl.id}
              className={`decl-tab-btn ${decl.id === activeDeclId ? 'active' : ''}`}
              onClick={() => setActiveDeclId(decl.id)}
            >
              <span className="decl-tab-badge">{decl.badge}</span>
              <span className="decl-tab-title">{decl.title}</span>
              <span className="decl-tab-author">{decl.author} ({decl.year})</span>
            </button>
          ))}
        </div>

        {/* Active Declaration Parchment Display */}
        <div className="decl-parchment-wrapper glass-panel">
          <div className="parchment-border-top"></div>
          
          <div className="parchment-header">
            <div className="parchment-badge-row">
              <span className="badge-imperial">{activeDecl.badge}</span>
              <span className="parchment-year">{activeDecl.year}</span>
            </div>
            <h3 className="parchment-title text-gold-gradient">{activeDecl.title}</h3>
            <div className="parchment-author">
              Tác giả: <strong>{activeDecl.author}</strong>
            </div>
          </div>

          <div className="parchment-body">
            {/* Original Text / Excerpt */}
            <div className="parchment-box original-text-box">
              <div className="box-title">
                <Scroll size={18} className="text-gold" />
                <span>Nguyên Văn / Trích Đoạn Hào Khí:</span>
              </div>
              <pre className="text-content-pre">{activeDecl.excerpt}</pre>
            </div>

            {/* Translation / Interpretation */}
            <div className="parchment-box translation-box">
              <div className="box-title">
                <Feather size={18} className="text-crimson" />
                <span>Ý Nghĩa & Lời Dịch:</span>
              </div>
              <p className="translation-text">{activeDecl.translation}</p>

              <div className="historical-context-block">
                <div className="context-title">
                  <BookOpen size={16} /> Bối Cảnh Lịch Sử:
                </div>
                <p className="context-desc">{activeDecl.context}</p>
              </div>
            </div>
          </div>

          <div className="parchment-border-bottom"></div>
        </div>
      </div>
    </section>
  );
}
