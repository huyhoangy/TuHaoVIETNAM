import React from 'react';

export default function DongSonDrum({ size = 420, className = "" }) {
  return (
    <div 
      className={`dongson-drum-container ${className}`}
      style={{ width: size, height: size }}
    >
      <svg 
        viewBox="0 0 400 400" 
        width="100%" 
        height="100%"
        className="dongson-svg animate-spin-slow"
      >
        <defs>
          <radialGradient id="goldGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#fef3c7" stopOpacity="0.9" />
            <stop offset="30%" stopColor="#f59e0b" stopOpacity="0.6" />
            <stop offset="70%" stopColor="#b45309" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#450a0a" stopOpacity="0" />
          </radialGradient>
          <filter id="drumBlur" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        {/* Outer Rim */}
        <circle cx="200" cy="200" r="195" fill="none" stroke="#b45309" strokeWidth="2.5" strokeOpacity="0.4" />
        <circle cx="200" cy="200" r="185" fill="none" stroke="#f59e0b" strokeWidth="1.5" strokeDasharray="3 3" strokeOpacity="0.6" />
        <circle cx="200" cy="200" r="172" fill="none" stroke="#d97706" strokeWidth="3" strokeOpacity="0.7" />

        {/* Flying Lac Birds Ring (Chim Lạc bay ngược chiều kim đồng hồ) */}
        <g stroke="#f59e0b" fill="none" strokeWidth="1.2" opacity="0.85">
          {[0, 36, 72, 108, 144, 180, 216, 252, 288, 324].map((deg) => (
            <g key={deg} transform={`rotate(${deg} 200 200)`}>
              {/* Stylized Chim Lạc bird */}
              <path d="M 200 35 Q 215 40 225 35 Q 215 50 195 48 Q 185 45 175 32 Q 190 35 200 35 Z" fill="rgba(245, 158, 11, 0.25)" />
              <path d="M 195 48 Q 205 60 215 65" />
            </g>
          ))}
        </g>

        {/* Concentric Geometric Motifs (Họa tiết hình học răng cưa, vòng tròn đồng tâm) */}
        <circle cx="200" cy="200" r="150" fill="none" stroke="#f59e0b" strokeWidth="1" strokeDasharray="4 2" strokeOpacity="0.5" />
        <circle cx="200" cy="200" r="135" fill="none" stroke="#d97706" strokeWidth="2" strokeOpacity="0.8" />
        
        {/* Human dancing / ritual figures ring */}
        <g stroke="#fcd34d" fill="none" strokeWidth="1.2" opacity="0.75">
          {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
            <g key={deg} transform={`rotate(${deg} 200 200)`}>
              {/* Figure with feather headdress */}
              <path d="M 200 80 L 200 95 M 194 85 L 206 85 M 196 95 L 192 110 M 204 95 L 208 110 M 200 75 Q 192 70 188 65" />
              <circle cx="200" cy="77" r="3" fill="#fcd34d" />
            </g>
          ))}
        </g>

        <circle cx="200" cy="200" r="110" fill="none" stroke="#f59e0b" strokeWidth="1.5" strokeDasharray="2 3" strokeOpacity="0.6" />
        <circle cx="200" cy="200" r="95" fill="none" stroke="#b45309" strokeWidth="2.5" strokeOpacity="0.7" />
        <circle cx="200" cy="200" r="75" fill="none" stroke="#fcd34d" strokeWidth="1" strokeOpacity="0.9" />

        {/* Central 14-pointed Star (Ngôi sao 14 cánh biểu tượng mặt trời trung tâm) */}
        <g transform="translate(200, 200)">
          {/* Radial Sun Glow */}
          <circle cx="0" cy="0" r="60" fill="url(#goldGlow)" />

          {[...Array(14)].map((_, i) => {
            const angle = (i * 360) / 14;
            return (
              <polygon
                key={i}
                points="0,-70 8,-20 0,0 -8,-20"
                transform={`rotate(${angle})`}
                fill="#fbbf24"
                stroke="#b45309"
                strokeWidth="0.8"
                opacity="0.95"
              />
            );
          })}
          
          {/* Inner Central Sun Disc */}
          <circle cx="0" cy="0" r="14" fill="#fef3c7" stroke="#d97706" strokeWidth="2" />
          <circle cx="0" cy="0" r="6" fill="#991b1b" />
        </g>
      </svg>
    </div>
  );
}
