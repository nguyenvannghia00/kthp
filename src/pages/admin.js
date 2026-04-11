import React, { useState } from "react";

const Admin = ({ products, orders, users, onAdd, onDelete, onBack, onApprove, onCancel, onDeleteOrder, onDeleteUser }) => {
  const [activeTab, setActiveTab] = useState("products");
  const [form, setForm] = useState({ name: "", price: "", image: "", mainCategory: "NAM", isSale: false, originalPrice: "" });

  const handleAdd = (e) => {
    e.preventDefault();
    onAdd({ 
        ...form, 
        id: Date.now(), 
        price: Number(form.price), 
        originalPrice: form.isSale ? Number(form.originalPrice) : null,
        isNew: !form.isSale
    });
    alert("Đã thêm thành công sếp ơi!");
    setForm({ name: "", price: "", image: "", mainCategory: "NAM", isSale: false, originalPrice: "" });
  };

  return (
    <div className="container py-5" style={{ fontFamily: 'Arial' }}>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 style={{ fontWeight: "900", letterSpacing: "-1px" }}>QUẢN TRỊ HỆ THỐNG</h2>
        <button onClick={onBack} className="btn btn-dark fw-bold px-4">🏠 VỀ CỬA HÀNG</button>
      </div>

      {/* 3 NÚT ĐIỀU HƯỚNG TAB */}
      <div className="d-flex gap-2 mb-5 border-bottom pb-3">
        <button onClick={() => setActiveTab("products")} style={{ flex: 1, padding: "12px", fontWeight: "bold", border: "1px solid #000", borderRadius: '4px', background: activeTab === "products" ? "#000" : "#fff", color: activeTab === "products" ? "#fff" : "#000" }}>📦 KHO HÀNG ({products.length})</button>
        <button onClick={() => setActiveTab("orders")} style={{ flex: 1, padding: "12px", fontWeight: "bold", border: "1px solid #dc3545", borderRadius: '4px', background: activeTab === "orders" ? "#dc3545" : "#fff", color: activeTab === "orders" ? "#fff" : "#dc3545" }}>🔔 ĐƠN HÀNG ({orders.filter(o => o.status === "Chờ xử lý").length})</button>
        <button onClick={() => setActiveTab("users")} style={{ flex: 1, padding: "12px", fontWeight: "bold", border: "1px solid #0d6efd", borderRadius: '4px', background: activeTab === "users" ? "#0d6efd" : "#fff", color: activeTab === "users" ? "#fff" : "#0d6efd" }}>👥 THÀNH VIÊN ({users.length})</button>
      </div>

      {/* TAB 1: KHO HÀNG */}
      {activeTab === "products" && (
        <div className="animate__animated animate__fadeIn">
          <div style={{ background: "#f8f9fa", padding: "30px", borderRadius: "8px", border: "1px solid #eee" }} className="mb-5">
            <h6 className="fw-bold mb-4 text-muted">THÊM HÀNG MỚI / HÀNG SALE</h6>
            <form onSubmit={handleAdd} className="row g-3">
              <div className="col-md-4"><label className="small fw-bold">Tên sản phẩm</label><input className="form-control" placeholder="Nhập tên..." value={form.name} onChange={e => setForm({...form, name: e.target.value})} required /></div>
              <div className="col-md-2"><label className="small fw-bold text-danger">Giá hiện tại</label><input className="form-control border-danger" type="number" value={form.price} onChange={e => setForm({...form, price: e.target.value})} required /></div>
              <div className="col-md-2"><label className="small fw-bold text-muted">Giá gốc (Sale)</label><input className="form-control" type="number" disabled={!form.isSale} value={form.originalPrice} onChange={e => setForm({...form, originalPrice: e.target.value})} /></div>
              <div className="col-md-2"><label className="small fw-bold">Phân loại</label><select className="form-select" value={form.mainCategory} onChange={e => setForm({...form, mainCategory: e.target.value})}><option value="NAM">NAM</option><option value="NU">NU</option><option value="CONG SO">CONG SO</option></select></div>
              <div className="col-md-2 d-flex align-items-end justify-content-center pb-2"><div className="form-check form-switch"><input className="form-check-input" type="checkbox" checked={form.isSale} onChange={e => setForm({...form, isSale: e.target.checked})} /><label className="form-check-label fw-bold text-danger small ms-2">SALE?</label></div></div>
              <div className="col-12"><label className="small fw-bold text-primary">Gắn Link Ảnh Sản Phẩm</label><input className="form-control border-primary" placeholder="Dán link ảnh tại đây..." value={form.image} onChange={e => setForm({...form, image: e.target.value})} required /></div>
              <div className="col-12 text-end mt-4"><button type="submit" className="btn btn-dark px-5 py-2 fw-bold uppercase">{form.isSale ? "Lưu hàng SALE 🏷️" : "Lưu sản phẩm"}</button></div>
            </form>
          </div>
          <table className="table table-hover bg-white border align-middle">
            <thead className="table-dark"><tr><th className="ps-3">Ảnh</th><th>Tên</th><th>Giá bán</th><th>Thao tác</th></tr></thead>
            <tbody>
              {products.map(p => (
                <tr key={p.id}><td className="ps-3"><img src={p.image} width="40" height="50" style={{objectFit:'cover', borderRadius: '4px'}} alt=""/></td><td className="fw-bold">{p.name} {p.isSale && <span className="badge bg-danger ms-1" style={{fontSize: '9px'}}>SALE</span>}</td><td className="text-danger fw-bold">{p.price.toLocaleString()}₫</td><td><button onClick={() => onDelete(p.id)} className="btn btn-sm btn-outline-danger">Xóa</button></td></tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* TAB 2: ĐƠN HÀNG */}
      {activeTab === "orders" && (
        <div className="row g-4 animate__animated animate__fadeIn">
          {orders.length === 0 ? <div className="text-center py-5 bg-light border rounded">Chưa có đơn hàng nào sếp ơi.</div> : orders.map(order => (
            <div key={order.id} className="card p-3 border-0 shadow-sm mb-2">
              <div className="d-flex justify-content-between border-bottom pb-2">
                <span className="fw-bold text-primary">MÃ ĐƠN: #{order.id}</span>
                <span style={{ fontSize: "11px", padding: "4px 10px", borderRadius: "4px", fontWeight: "bold", background: order.status === "Đã duyệt" ? "#d1fae5" : order.status === "Đã hủy" ? "#fee2e2" : "#fef3c7", color: order.status === "Đã duyệt" ? "#065f46" : order.status === "Đã hủy" ? "#991b1b" : "#92400e" }}>{order.status.toUpperCase()}</span>
              </div>
              <div className="py-3 small">
                <strong>Khách:</strong> {order.customer} - {order.phone}<br/><strong>Địa chỉ:</strong> {order.address}<br/>
                <div className="mt-2 text-muted">{order.items.map((it, i) => <div key={i}>• {it.name} <span className="text-danger">x{it.qty}</span></div>)}</div>
              </div>
              <div className="d-flex justify-content-between align-items-center border-top pt-3">
                <h5 className="text-danger fw-bold m-0">{order.total.toLocaleString()}₫</h5>
                <div className="d-flex gap-2">
                  {order.status === "Chờ xử lý" && <><button onClick={() => onApprove(order.id)} className="btn btn-sm btn-success px-3 fw-bold">DUYỆT</button><button onClick={() => onCancel(order.id)} className="btn btn-sm btn-outline-danger px-3 fw-bold">HỦY</button></>}
                  <button onClick={() => onDeleteOrder(order.id)} className="btn btn-sm btn-light text-muted">🗑</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* TAB 3: THÀNH VIÊN */}
      {activeTab === "users" && (
        <div className="bg-white border p-4 rounded shadow-sm animate__animated animate__fadeIn">
          <h5 className="fw-bold mb-4 text-uppercase">Quản lý khách hàng</h5>
          <table className="table table-hover align-middle">
            <thead><tr><th>Email</th><th>Vai trò</th><th>Ngày tham gia</th><th className="text-end">Thao tác</th></tr></thead>
            <tbody>
              {users.map((u, i) => (
                <tr key={i}>
                  <td className="fw-bold">{u.email}</td>
                  <td><span className={`badge ${u.role === 'admin' ? 'bg-danger' : 'bg-primary'}`}>{u.role.toUpperCase()}</span></td>
                  <td className="text-muted small">{u.date || "Vừa xong"}</td>
                  <td className="text-end">{u.email !== "nghia123@gmail.com" ? <button onClick={() => onDeleteUser(u.email)} className="btn btn-sm btn-outline-warning text-dark fw-bold" style={{fontSize: '11px'}}>XÓA TÀI KHOẢN</button> : <span className="small text-muted fst-italic">Sếp Tổng</span>}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default Admin;