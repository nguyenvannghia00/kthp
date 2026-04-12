import React, { useState, useMemo } from "react";
import { formatPrice } from "../data/products";

const CartDrawer = ({ cart, onClose, onRemove, onUpdateQty, isLoggedIn, onRequestLogin, onClearCart, onPlaceOrder }) => {
  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  const [step, setStep] = useState(0); 
  const [shippingInfo, setShippingInfo] = useState({ name: "", phone: "", address: "" });

  const orderId = useMemo(() => "ICD-" + Math.floor(10000 + Math.random() * 90000), [step === 3]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setShippingInfo({ ...shippingInfo, [name]: value });
  };

  const handleClose = () => {
    if (step === 3 && onClearCart) {
      onClearCart(); 
    }
    setStep(0); 
    onClose();
  };

  const handleCheckoutClick = () => {
    // ÉP BUỘC ĐĂNG NHẬP TRƯỚC KHI THANH TOÁN SẾP NHÉ
    if (!isLoggedIn) { 
      onRequestLogin(); // Bật bảng Đăng nhập / Đăng ký
      return;           // Chặn lại, không cho đi tiếp
    }
    
    // Đã đăng nhập thì cho qua Bước 1
    setStep(1); 
  };

  const handleFinalConfirm = () => {
    // Gọi hàm lưu đơn hàng lên Admin
    if (onPlaceOrder) {
      onPlaceOrder({ ...shippingInfo, id: orderId });
    }
    setStep(3); // Chuyển sang màn hình hóa đơn
  }

  return (
    <div style={styles.overlay} onClick={handleClose}>
      <div style={styles.drawer} onClick={(e) => e.stopPropagation()}>
        
        {/* --- HEADER --- */}
        <div style={styles.header}>
          <h4 style={styles.headerTitle}>
            {step === 0 && `GIỎ HÀNG (${cart.reduce((s, i) => s + i.qty, 0)})`}
            {step === 1 && "BƯỚC 1: NHẬP ĐỊA CHỈ"}
            {step === 2 && "BƯỚC 2: XÁC NHẬN ĐƠN"}
            {step === 3 && "ĐẶT HÀNG THÀNH CÔNG"}
          </h4>
          <button style={styles.closeBtn} onClick={handleClose}>&times;</button>
        </div>

        {/* --- BODY --- */}
        <div style={styles.body}>
          {step === 0 && (
            cart.length === 0 ? (
              <div style={styles.empty}>
                <span style={{ fontSize: 60 }}>🛒</span>
                <p className="mt-3 text-muted">Giỏ hàng của quý khách đang trống!</p>
              </div>
            ) : (
              cart.map((item) => (
                <div key={item.id} style={styles.cartItem}>
                  <img src={item.image} alt={item.name} style={styles.itemImg} />
                  <div style={{ flex: 1 }}>
                    <div style={styles.itemName}>{item.name}</div>
                    <div style={{fontSize: "12px", color: "#666", marginBottom: "4px"}}>
                      Size: <strong>{item.size || "Mặc định"}</strong>
                    </div>
                    <div style={styles.itemPrice}>{formatPrice(item.price)}</div>
                    <div className="d-flex align-items-center gap-2 mt-2">
                      <button style={styles.qtyBtn} onClick={() => onUpdateQty(item.id, item.qty - 1)}>-</button>
                      <span style={{ fontWeight: 'bold' }}>{item.qty}</span>
                      <button style={styles.qtyBtn} onClick={() => onUpdateQty(item.id, item.qty + 1)}>+</button>
                      <button style={styles.removeBtn} onClick={() => onRemove(item.id)}>Xóa</button>
                    </div>
                  </div>
                </div>
              ))
            )
          )}

          {step === 1 && (
            <div style={{ padding: "10px" }}>
              <p style={{ fontSize: "13px", color: "#666", marginBottom: "15px" }}>Quý khách vui lòng điền đủ thông tin để shipper giao tới tận tay nhé:</p>
              <input style={styles.input} type="text" name="name" placeholder="Họ và tên người nhận (*)" value={shippingInfo.name} onChange={handleInputChange} />
              <input style={styles.input} type="text" name="phone" placeholder="Số điện thoại liên hệ (*)" value={shippingInfo.phone} onChange={handleInputChange} />
              <textarea style={{ ...styles.input, height: "100px" }} name="address" placeholder="Địa chỉ giao hàng chi tiết (*)" value={shippingInfo.address} onChange={handleInputChange} />
            </div>
          )}

          {step === 2 && (
            <div style={styles.confirmBox}>
              <h6 style={{ fontWeight: "bold", borderBottom: "1px solid #ddd", paddingBottom: "10px", marginBottom: "10px" }}>THÔNG TIN NHẬN HÀNG</h6>
              <p style={styles.confirmLine}><strong>Người nhận:</strong> {shippingInfo.name}</p>
              <p style={styles.confirmLine}><strong>SĐT:</strong> {shippingInfo.phone}</p>
              <p style={styles.confirmLine}><strong>Địa chỉ:</strong> {shippingInfo.address}</p>
              <p style={styles.confirmLine}><strong>Tổng thanh toán:</strong> <span style={{color: "red", fontWeight: "bold"}}>{formatPrice(total)}</span></p>
            </div>
          )}

          {step === 3 && (
            <div style={styles.successBox}>
              <div style={styles.successIcon}>✓</div>
              <h5 style={{ fontWeight: 'bold' }}>CHỐT ĐƠN THÀNH CÔNG!</h5>
              <div id="invoice-area" style={styles.invoice}>
                <h4 style={{ margin: "0 0 15px 0", letterSpacing: "2px", fontWeight: "900" }}>ICON DENIM</h4>
                <p style={{ fontSize: "11px", color: "#666", borderBottom: "1px dashed #ccc", paddingBottom: "10px", marginBottom: "10px" }}>HÓA ĐƠN MUA HÀNG TRỰC TUYẾN</p>
                <p style={styles.invoiceLine}><strong>Mã đơn hàng:</strong> {orderId}</p>
                <p style={styles.invoiceLine}><strong>Khách hàng:</strong> {shippingInfo.name}</p>
                <p style={styles.invoiceLine}><strong>Số điện thoại:</strong> {shippingInfo.phone}</p>
                <p style={styles.invoiceLine}><strong>Giao đến:</strong> {shippingInfo.address}</p>
                <div style={{ margin: "15px 0", borderTop: "1px solid #eee", paddingTop: "10px" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", fontWeight: "bold", fontSize: "16px" }}>
                    <span>TỔNG TIỀN:</span>
                    <span style={{ color: "red" }}>{formatPrice(total)}</span>
                  </div>
                </div>
                <p style={{ fontSize: "11px", fontStyle: "italic", marginTop: "15px" }}>Cảm ơn quý khách đã tin tưởng ủng hộ shop!</p>
              </div>
              <button style={styles.printBtn} onClick={() => window.print()}>🖨️ IN HÓA ĐƠN NÀY</button>
            </div>
          )}
        </div>

        {/* --- FOOTER --- */}
        {cart.length > 0 && step !== 3 && (
          <div style={styles.footer}>
            <div className="d-flex justify-content-between mb-3 fw-bold">
              <span>TỔNG CỘNG:</span>
              <span style={{ color: "red", fontSize: 20 }}>{formatPrice(total)}</span>
            </div>
            <div className="d-flex gap-2">
              {step === 0 && <button style={styles.mainBtn} onClick={handleCheckoutClick}>TIẾP TỤC THANH TOÁN</button>}
              
              {step === 1 && (
                <>
                  <button style={styles.subBtn} onClick={() => setStep(0)}>QUAY LẠI</button>
                  <button style={{...styles.mainBtn, opacity: (!shippingInfo.name || !shippingInfo.phone || !shippingInfo.address) ? 0.5 : 1}} onClick={() => setStep(2)} disabled={!shippingInfo.name || !shippingInfo.phone || !shippingInfo.address}>XÁC NHẬN ĐỊA CHỈ</button>
                </>
              )}
              
              {step === 2 && (
                <>
                  <button style={styles.subBtn} onClick={() => setStep(1)}>SỬA LẠI</button>
                  <button style={styles.mainBtn} onClick={handleFinalConfirm}>CHỐT ĐƠN NGAY</button>
                </>
              )}
            </div>
          </div>
        )}
        
        {step === 3 && (
            <div style={styles.footer}>
                <button style={styles.mainBtn} onClick={handleClose}>TIẾP TỤC MUA SẮM</button>
            </div>
        )}
      </div>
    </div>
  );
};

const styles = {
  overlay: { position: "fixed", inset: 0, background: "rgba(0,0,0,0.6)", zIndex: 12000, display: "flex", justifyContent: "flex-end", backdropFilter: "blur(4px)" },
  drawer: { position: "relative", width: "100%", maxWidth: "450px", background: "#fff", height: "100%", display: "flex", flexDirection: "column", boxShadow: "-5px 0 20px rgba(0,0,0,0.1)" },
  header: { padding: "25px", borderBottom: "1px solid #eee", display: "flex", justifyContent: "space-between", alignItems: "center", backgroundColor: "#f8f9fa" },
  headerTitle: { margin: 0, fontWeight: "bold", fontSize: "16px", textTransform: "uppercase" },
  closeBtn: { border: "none", background: "none", fontSize: "30px", cursor: "pointer", color: "#ccc" },
  body: { flex: 1, overflowY: "auto", padding: "20px" },
  empty: { textAlign: "center", marginTop: "100px", color: "#999" },
  cartItem: { display: "flex", gap: "15px", marginBottom: "20px", paddingBottom: "15px", borderBottom: "1px solid #f9f9f9" },
  itemImg: { width: "80px", height: "100px", objectFit: "cover", borderRadius: "4px" },
  itemName: { fontSize: "14px", fontWeight: "bold", textTransform: "uppercase" },
  itemPrice: { color: "red", fontWeight: "bold", fontSize: "15px", marginTop: "5px" },
  qtyBtn: { width: "28px", height: "28px", border: "1px solid #ddd", background: "#fff", cursor: "pointer" },
  removeBtn: { marginLeft: "auto", border: "none", background: "none", fontSize: "12px", color: "red", textDecoration: "underline", cursor: "pointer" },
  footer: { padding: "25px", borderTop: "1px solid #eee", backgroundColor: "#fff" },
  input: { width: "100%", padding: "14px", marginBottom: "15px", border: "1px solid #ddd", borderRadius: "4px", outline: "none", fontSize: "14px" },
  mainBtn: { flex: 2, padding: "15px", background: "#000", color: "#fff", border: "none", fontWeight: "bold", cursor: "pointer", transition: "0.3s" },
  subBtn: { flex: 1, padding: "15px", background: "#fff", border: "1px solid #000", fontWeight: "bold", cursor: "pointer" },
  confirmBox: { background: "#f8f9fa", padding: "20px", borderRadius: "8px", border: "1px solid #eee" },
  confirmLine: { margin: "0 0 10px 0", fontSize: "14px" },
  successBox: { textAlign: "center", padding: "10px" },
  successIcon: { fontSize: "60px", color: "#28a745", marginBottom: "10px" },
  invoice: { background: "#fff", border: "1px dashed #000", padding: "20px", marginTop: "20px", textAlign: "left", borderRadius: "4px" },
  invoiceLine: { margin: "0 0 8px 0", fontSize: "13px" },
  printBtn: { width: "100%", padding: "12px", marginTop: "20px", backgroundColor: "#eee", border: "none", fontWeight: "bold", cursor: "pointer", borderRadius: "4px" }
};

export default CartDrawer;