import React, { useState } from 'react';
import { Swords, ShieldAlert, Target, Award, Users, Clock, Compass, ChevronRight } from 'lucide-react';
import { BATTLES_DATA } from '../data/historyData';

export default function BattlesSection({ onSelectBattle }) {
  const [activeBattleId, setActiveBattleId] = useState(BATTLES_DATA[0].id);

  const activeBattle = BATTLES_DATA.find(b => b.id === activeBattleId) || BATTLES_DATA[0];

  return (
    <section id="battles" className="battles-section section-padding">
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <span className="section-subtitle">NGHỆ THUẬT QUÂN SỰ ĐỈNH CAO</span>
          <h2 className="section-title">
            <span className="text-crimson-gradient">Chiến Công</span> <span className="text-gold-gradient">Hiển Hách</span>
          </h2>
          <p className="section-desc">
            Những trận đánh tiêu biểu định đoạt vận mệnh dân tộc, minh chứng cho tài thao lược, 
            trí tuệ quân sự phi thường 'lấy ít địch nhiều, lấy yếu thắng mạnh' của cha ông.
          </p>
          <div className="dongson-divider">
            <span className="dongson-divider-icon">❖</span>
          </div>
        </div>

        <div className="battles-interactive-layout">
          {/* Battle Selector Sidebar / List */}
          <div className="battle-selector-list">
            {BATTLES_DATA.map((battle) => {
              const isActive = battle.id === activeBattleId;
              return (
                <div
                  key={battle.id}
                  className={`battle-nav-item glass-card ${isActive ? 'active' : ''}`}
                  onClick={() => setActiveBattleId(battle.id)}
                >
                  <div className="battle-nav-icon">
                    <Swords size={20} className={isActive ? 'text-gold' : ''} />
                  </div>
                  <div className="battle-nav-info">
                    <h4 className="battle-nav-name">{battle.name}</h4>
                    <span className="battle-nav-period">{battle.period} • {battle.commander}</span>
                  </div>
                  <ChevronRight size={18} className="battle-nav-arrow" />
                </div>
              );
            })}
          </div>

          {/* Battle Detailed Visualizer Display */}
          <div className="battle-display-panel glass-panel">
            <div className="battle-display-header">
              <div className="battle-badge-row">
                <span className="badge-imperial">{activeBattle.period}</span>
                <span className="commander-badge">
                  Tướng Lĩnh: <strong>{activeBattle.commander}</strong>
                </span>
              </div>
              <h3 className="active-battle-title text-gold-gradient">{activeBattle.name}</h3>
            </div>

            {/* Tactical Stats Comparison */}
            <div className="battle-stats-grid">
              <div className="battle-stat-box">
                <div className="stat-box-label">
                  <Users size={16} /> Lực Lượng Ta
                </div>
                <div className="stat-box-val text-gold-300">{activeBattle.stats.forceViệt}</div>
              </div>
              <div className="battle-stat-box">
                <div className="stat-box-label">
                  <ShieldAlert size={16} /> Đối Phương
                </div>
                <div className="stat-box-val enemy-text">{activeBattle.stats.forceEnemy}</div>
              </div>
              <div className="battle-stat-box">
                <div className="stat-box-label">
                  <Clock size={16} /> Thời Gian Tác Chiến
                </div>
                <div className="stat-box-val">{activeBattle.stats.duration}</div>
              </div>
            </div>

            {/* Battle Breakdown & Tactics */}
            <div className="battle-breakdown">
              <div className="breakdown-card">
                <div className="breakdown-title">
                  <Target size={18} className="text-gold" />
                  <span>Chiến Thuật Quân Sự Đột Phá:</span>
                </div>
                <p className="breakdown-desc">{activeBattle.tactic}</p>
              </div>

              <div className="breakdown-card">
                <div className="breakdown-title">
                  <Award size={18} className="text-crimson" />
                  <span>Kết Quả & Ý Nghĩa Lịch Sử:</span>
                </div>
                <p className="breakdown-desc">{activeBattle.result}</p>
              </div>
            </div>

            {/* Detailed Tactical Narrative */}
            <div className="battle-narrative-box">
              <div className="narrative-heading">
                <Compass size={18} /> Diễn Biến & Đỉnh Cao Chiến Thuật:
              </div>
              <p className="narrative-content">{activeBattle.description}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
