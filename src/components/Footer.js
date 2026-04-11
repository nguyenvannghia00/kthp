import React from "react";

const Footer = () => (
  <footer className="site-footer">
    <div className="newsletter-section">
      <div className="container">
        <h3 className="font-heading fs-3 text-white fw-semibold mb-2">Đăng Ký Nhận Tin</h3>
        <p className="small" style={{ color: "rgba(255,255,255,0.5)" }}>
          Nhận thông tin ưu đãi và bộ sưu tập mới nhất từ ICON DENIM
        </p>
        <div className="d-flex mx-auto" style={{ maxWidth: 450 }}>
          <input type="email" placeholder="Email của bạn" className="newsletter-input" />
          <button className="newsletter-btn">Đăng ký</button>
        </div>
      </div>
    </div>

    <div className="container py-5">
      <div className="row g-4">
        <div className="col-6 col-md-3">
          <h4 className="font-heading fs-5 text-white fw-semibold mb-3">ICON DENIM</h4>
          <p style={{ fontSize: 12, color: "rgba(255,255,255,0.4)", lineHeight: 1.8 }}>
            Thương hiệu thời trang công sở nam cao cấp, mang đến phong cách lịch lãm và hiện đại.
          </p>
        </div>
        <div className="col-6 col-md-3">
          <h4 className="footer-heading">Sản phẩm</h4>
          <ul className="list-unstyled d-flex flex-column gap-2">
            <li><a href="#" className="footer-link">Áo sơ mi</a></li>
            <li><a href="#" className="footer-link">Quần tây</a></li>
            <li><a href="#" className="footer-link">Vest nam</a></li>
            <li><a href="#" className="footer-link">Phụ kiện</a></li>
          </ul>
        </div>
        <div className="col-6 col-md-3">
          <h4 className="footer-heading">Hỗ trợ</h4>
          <ul className="list-unstyled d-flex flex-column gap-2">
            <li><a href="#" className="footer-link">Hướng dẫn mua hàng</a></li>
            <li><a href="#" className="footer-link">Chính sách đổi trả</a></li>
            <li><a href="#" className="footer-link">Bảng size</a></li>
            <li><a href="#" className="footer-link">Liên hệ</a></li>
          </ul>
        </div>
        <div className="col-6 col-md-3">
          <h4 className="footer-heading">Liên hệ</h4>
          <ul className="list-unstyled d-flex flex-column gap-2" style={{ fontSize: 12, color: "rgba(255,255,255,0.5)" }}>
            <li>📍 123 Nguyễn Huệ, Q.1, TP.HCM</li>
            <li>📞 1900 xxxx</li>
            <li>✉️ info@icondenim.com</li>
          </ul>
        </div>
      </div>
    </div>

    <div className="footer-bottom">
      <div className="container d-flex flex-column flex-sm-row align-items-center justify-content-between">
        <span>© 2026 ICON DENIM. All rights reserved.</span>
        <div className="d-flex gap-3">
          <a href="#" className="footer-link">Điều khoản</a>
          <a href="#" className="footer-link">Bảo mật</a>
        </div>
      </div>
    </div>
  </footer>
);

export default Footer;