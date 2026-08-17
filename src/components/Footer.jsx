import React from 'react';
import { ChevronUp, Shield, Sparkles, Heart, ArrowRight } from 'lucide-react';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="footer-section">
      <div className="footer-top-border"></div>
      
      <div className="container footer-container">
        {/* Main Footer Column */}
        <div className="footer-grid">
          <div className="footer-col brand-col">
            <div className="footer-brand">
              <svg viewBox="0 0 40 40" width="34" height="34" className="footer-drum-icon">
                <circle cx="20" cy="20" r="18" fill="#7f1d1d" stroke="#f59e0b" strokeWidth="2" />
                <polygon points="20,4 23,16 20,20 17,16" fill="#fcd34d" />
                <polygon points="20,36 23,24 20,20 17,24" fill="#fcd34d" />
                <polygon points="4,20 16,17 20,20 16,23" fill="#fcd34d" />
                <polygon points="36,20 24,17 20,20 24,23" fill="#fcd34d" />
                <circle cx="20" cy="20" r="4" fill="#f59e0b" />
              </svg>
              <span className="footer-brand-title">HÀO KHÍ NGÀN NĂM</span>
            </div>

            <p className="footer-brand-desc">
              Trang thông tin tổng hợp và tôn vinh 4.000 năm lịch sử văn hiến, dựng nước và giữ nước 
              hào hùng của dân tộc Việt Nam. Khơi dậy niềm tự hào và ý chí tự cường dân tộc.
            </p>

            <div className="footer-quote-box">
              <p className="footer-quote-text">
                "Dân ta phải biết sử ta,<br />
                Cho tường gốc tích nước nhà Việt Nam."
              </p>
              <span className="footer-quote-author">— Hồ Chí Minh (1942)</span>
            </div>
          </div>

          {/* Quick Navigation Links */}
          <div className="footer-col">
            <h4 className="footer-heading">Khám Phá Sử Việt</h4>
            <ul className="footer-links-list">
              <li><a href="#timeline">Dòng Thời Gian 4.000 Năm</a></li>
              <li><a href="#heroes">Bách Gia Danh Nhân & Vĩ Nhân</a></li>
              <li><a href="#battles">Chiến Công Hiển Hách</a></li>
              <li><a href="#declarations">Tứ Đại Tuyên Ngôn Độc Lập</a></li>
              <li><a href="#treasures">Di Sản & Bảo Vật Quốc Gia</a></li>
            </ul>
          </div>

          {/* Golden Eras */}
          <div className="footer-col">
            <h4 className="footer-heading">Các Thời Kỳ Trọng Đại</h4>
            <ul className="footer-links-list">
              <li><a href="#timeline">Kỷ Hồng Bàng & Nước Văn Lang</a></li>
              <li><a href="#timeline">Nghìn Năm Bắc Thuộc Quật Khởi</a></li>
              <li><a href="#timeline">Hoàng Kim Đại Việt (Lý, Trần, Lê)</a></li>
              <li><a href="#timeline">Đấu Tranh Giải Phóng Dân Tộc (1945 - 1975)</a></li>
              <li><a href="#timeline">Đổi Mới & Khát Vọng Hùng Cường</a></li>
            </ul>
          </div>

          {/* Sacred Message */}
          <div className="footer-col tribute-col">
            <h4 className="footer-heading">Lời Tri Ân Tiền Nhân</h4>
            <p className="tribute-text">
              Đời đời ghi nhớ công ơn trời biển của các bậc tiền nhân, các anh hùng liệt sĩ 
              đã ngã xuống để non sông gấm vóc Việt Nam mãi mãi trường tồn, rạng rỡ và độc lập.
            </p>
            <div className="tribute-badge">
              <Shield size={16} />
              <span>Nam Quốc Sơn Hà Vững Bền</span>
            </div>
          </div>
        </div>

        {/* Footer Bottom Bar */}
        <div className="footer-bottom">
          <div className="footer-copyright">
            © {new Date().getFullYear()} <strong>Hào Khí Ngàn Năm</strong>. Tự hào dòng máu Lạc Hồng.
          </div>

          <button className="back-to-top-btn" onClick={scrollToTop} aria-label="Lên đầu trang">
            <span>Về Đầu Trang</span>
            <ChevronUp size={18} />
          </button>
        </div>
      </div>
    </footer>
  );
}
