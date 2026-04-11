import React, { useState } from "react";

const navLinks = [
  { label: "Trang chủ", href: "#" },
  { label: "Nam", href: "#" },
  { label: "Nữ", href: "#" },
  { label: "Công sở", href: "#" },
  { label: "Sale", href: "#" },
];

const Header = ({ 
  cartCount, onSearchClick, onCartClick, 
  user, onLogin, onLogout,
  showAuthModal, setShowAuthModal,
  activePage, onPageChange,
  onAdminClick 
}) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [authMode, setAuthMode] = useState("login"); 

  const handleMenuClick = (label) => {
    // Ép kiểu về KHÔNG DẤU (VIẾT HOA) để khớp với logic lọc ở Home.js
    const formattedLabel = label.toUpperCase().replace(/Ă|Â|À|Á|Ạ|Ả|Ã/g, "A").replace(/È|É|Ẹ|Ẻ|Ẽ|Ê|Ề|Ế|Ệ|Ể|Ễ/g, "E").replace(/Ì|Í|Ị|Ỉ|Ĩ/g, "I").replace(/Ò|Ó|Ọ|Ỏ|Õ|Ô|Ồ|Ố|Ộ|Ổ|Ỗ|Ơ|Ờ|Ớ|Ợ|Ở|Ỡ/g, "O").replace(/Ù|Ú|Ụ|Ủ|Ũ|Ư|Ừ|Ứ|Ự|Ử|Ữ/g, "U").replace(/Ỳ|Ý|Ỵ|Ỷ|Ỹ/g, "Y").replace(/Đ/g, "D").replace(/\u0300|\u0301|\u0303|\u0309|\u0323/g, "");
    
    if (onPageChange) onPageChange(formattedLabel);
    setMenuOpen(false);
  };

  const openAuthModal = () => {
    setAuthMode("login");
    setShowAuthModal(true);
  };

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    const email = e.target.elements.email.value;
    if (onLogin) onLogin(email); 
    setShowAuthModal(false);
  };

  const handleRegisterSubmit = (e) => {
    e.preventDefault();
    const email = e.target.elements.email.value;
    alert("Sếp đăng ký thành công rồi nhé!");
    if (onLogin) onLogin(email);
    setShowAuthModal(false);
  };

  const isAdmin = user && user.role === "admin";

  return (
    <>
      <header className="main-header" style={{ position: "sticky", top: 0, zIndex: 11000, backgroundColor: "#fff", borderBottom: "1px solid #eee" }}>
        
        {/* TOP BAR CHẠY CHỮ */}
        <div style={{ backgroundColor: "#000", color: "#fff", fontSize: "11px", textAlign: "center", padding: "8px 0", fontWeight: "bold", letterSpacing: "1px" }}>
          MIỄN PHÍ VẬN CHUYỂN CHO ĐƠN HÀNG TỪ 1.000.000Đ
        </div>
        
        <div className="container">
          <div className="d-flex align-items-center justify-content-between py-3">
            
            {/* NÚT MENU ĐIỆN THOẠI */}
            <button className="d-lg-none" onClick={() => setMenuOpen(!menuOpen)} style={{ background: "none", border: "none", fontSize: "24px" }}>
              {menuOpen ? "✕" : "☰"}
            </button>

            {/* LOGO */}
            <a href="/" style={{ fontSize: "24px", fontWeight: "900", letterSpacing: "2px", textDecoration: "none", color: "#000", fontFamily: "serif" }} onClick={(e) => { e.preventDefault(); handleMenuClick("Trang chu"); }}>
              ICON DENIM
            </a>

            {/* MENU MÁY TÍNH */}
            <nav className="d-none d-lg-flex gap-4">
              {navLinks.map((link) => {
                const formattedLabel = link.label.toUpperCase().replace(/Ă|Â|À|Á|Ạ|Ả|Ã/g, "A").replace(/È|É|Ẹ|Ẻ|Ẽ|Ê|Ề|Ế|Ệ|Ể|Ễ/g, "E").replace(/Ì|Í|Ị|Ỉ|Ĩ/g, "I").replace(/Ò|Ó|Ọ|Ỏ|Õ|Ô|Ồ|Ố|Ộ|Ổ|Ỗ|Ơ|Ờ|Ớ|Ợ|Ở|Ỡ/g, "O").replace(/Ù|Ú|Ụ|Ủ|Ũ|Ư|Ừ|Ứ|Ự|Ử|Ữ/g, "U").replace(/Ỳ|Ý|Ỵ|Ỷ|Ỹ/g, "Y").replace(/Đ/g, "D").replace(/\u0300|\u0301|\u0303|\u0309|\u0323/g, "");
                return (
                  <a
                    key={link.label}
                    href={link.href}
                    style={{
                      fontSize: "13px", fontWeight: "bold", textDecoration: "none", color: "#000", textTransform: "uppercase", letterSpacing: "1px",
                      borderBottom: activePage === formattedLabel ? "2px solid #000" : "none"
                    }}
                    onClick={(e) => { e.preventDefault(); handleMenuClick(link.label); }}
                  >
                    {link.label}
                  </a>
                )
              })}
            </nav>

            {/* KHU VỰC ICON CHỨC NĂNG */}
            <div className="d-flex align-items-center gap-4">
              
              {/* Tìm kiếm */}
              <span onClick={onSearchClick} style={{ fontSize: "20px", cursor: "pointer" }}>🔍</span>
              
              {/* Tài khoản */}
              {user ? (
                <div className="d-none d-md-flex flex-column align-items-end">
                  <span style={{ fontSize: "11px", fontWeight: "bold", color: "#28a745" }}>Hi, {user.email.split('@')[0]}</span>
                  <span onClick={onLogout} style={{ fontSize: "10px", color: "red", textDecoration: "underline", cursor: "pointer" }}>Đăng xuất</span>
                </div>
              ) : (
                <span onClick={openAuthModal} style={{ fontSize: "20px", cursor: "pointer" }}>👤</span>
              )}

              {/* GIỎ HÀNG NÀY ĐÃ ĐƯỢC THÔNG NÒNG */}
              <div onClick={onCartClick} style={{ position: "relative", cursor: "pointer", fontSize: "22px" }}>
                 👜
                <span style={{ position: "absolute", top: "-5px", right: "-10px", backgroundColor: "#000", color: "#fff", fontSize: "10px", width: "18px", height: "18px", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: "bold" }}>
                  {cartCount || 0}
                </span>
              </div>

              {/* ADMIN NÚT */}
              {isAdmin && (
                <button onClick={onAdminClick} style={{ fontSize: "10px", fontWeight: "bold", border: "1px solid #000", backgroundColor: "#fff", padding: "4px 8px" }}>
                  ADMIN
                </button>
              )}
            </div>
          </div>
        </div>

        {/* MENU SỔ XUỐNG DÀNH CHO ĐIỆN THOẠI */}
        {menuOpen && (
          <div className="d-lg-none" style={{ padding: "15px", backgroundColor: "#f8f9fa", borderTop: "1px solid #eee" }}>
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                style={{ display: "block", padding: "10px 0", fontWeight: "bold", color: "#000", textDecoration: "none", textTransform: "uppercase" }}
                onClick={(e) => { e.preventDefault(); handleMenuClick(link.label); }}
              >
                {link.label}
              </a>
            ))}
            {user && (
              <button onClick={onLogout} style={{ background: "none", border: "none", color: "red", fontWeight: "bold", padding: "10px 0", marginTop: "10px", borderTop: "1px solid #eee", width: "100%", textAlign: "left" }}>
                Đăng xuất ({user.email})
              </button>
            )}
          </div>
        )}
      </header>

      {/* MODAL ĐĂNG NHẬP / ĐĂNG KÝ (Giữ nguyên của sếp) */}
      {showAuthModal && (
        <div style={styles.overlay}>
          <div style={styles.modal}>
            <div style={styles.modalHeader}>
              <h3 style={{ margin: 0, fontWeight: "bold" }}>{authMode === "login" ? "ĐĂNG NHẬP" : "ĐĂNG KÝ MỚI"}</h3>
              <button onClick={() => setShowAuthModal(false)} style={styles.closeBtn}>&times;</button>
            </div>
            
            {authMode === "login" ? (
              <form onSubmit={handleLoginSubmit} style={styles.form}>
                <input name="email" type="email" placeholder="Nhập Email của sếp" required style={styles.input} />
                <input name="password" type="password" placeholder="Mật khẩu bí mật" required style={styles.input} />
                <button type="submit" style={styles.submitBtn}>TIẾP TỤC VÀO TRONG</button>
                <p style={styles.toggleText}>Chưa có tài khoản? <span style={styles.toggleLink} onClick={() => setAuthMode("register")}>Đăng ký ngay thôi!</span></p>
              </form>
            ) : (
              <form onSubmit={handleRegisterSubmit} style={styles.form}>
                <input name="fullname" type="text" placeholder="Họ và tên đẹp trai/xinh gái" required style={styles.input} />
                <input name="email" type="email" placeholder="Email xịn xò" required style={styles.input} />
                <input name="password" type="password" placeholder="Mật khẩu chắc chắn" required style={styles.input} />
                <button type="submit" style={styles.submitBtn}>TẠO TÀI KHOẢN NGAY</button>
                <p style={styles.toggleText}>Đã là người nhà? <span style={styles.toggleLink} onClick={() => setAuthMode("login")}>Vào đăng nhập</span></p>
              </form>
            )}
          </div>
        </div>
      )}
    </>
  );
};

const styles = {
  overlay: { position: "fixed", top: 0, left: 0, right: 0, bottom: 0, backgroundColor: "rgba(0, 0, 0, 0.7)", zIndex: 9999, display: "flex", justifyContent: "center", alignItems: "center", backdropFilter: "blur(5px)" },
  modal: { backgroundColor: "#fff", padding: "30px", borderRadius: "8px", width: "90%", maxWidth: "400px", boxShadow: "0 10px 30px rgba(0,0,0,0.2)" },
  modalHeader: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "25px" },
  closeBtn: { background: "none", border: "none", fontSize: "30px", cursor: "pointer", color: "#999" },
  form: { display: "flex", flexDirection: "column", gap: "15px" },
  input: { padding: "12px", fontSize: "14px", border: "1px solid #ddd", borderRadius: "4px", outline: "none" },
  submitBtn: { padding: "15px", fontSize: "14px", fontWeight: "bold", backgroundColor: "#000", color: "#fff", border: "none", borderRadius: "4px", cursor: "pointer", letterSpacing: "1px" },
  toggleText: { textAlign: "center", marginTop: "10px", fontSize: "13px", color: "#666" },
  toggleLink: { color: "#000", fontWeight: "bold", textDecoration: "underline", cursor: "pointer" },
};

export default Header;