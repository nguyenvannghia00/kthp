import React, { useState, useEffect } from 'react';
import Home from './pages/Home';
import Admin from './pages/admin';
import { products as initialData } from "./data/products";
import './App.css';

const App = () => {
  // 💾 1. KHỞI TẠO DỮ LIỆU
  const [productList, setProductList] = useState(() => {
    const saved = localStorage.getItem('pro_data');
    return saved ? JSON.parse(saved) : initialData;
  });

  const [orders, setOrders] = useState(() => {
    const saved = localStorage.getItem('order_data');
    return saved ? JSON.parse(saved) : [];
  });

  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem('user_data');
    return savedUser && savedUser !== "null" ? JSON.parse(savedUser) : null;
  });

  const [allUsers, setAllUsers] = useState(() => {
    const saved = localStorage.getItem('all_users_list');
    return saved ? JSON.parse(saved) : [
      { email: "nghia123@gmail.com", role: "admin", date: "11/04/2026" } 
    ];
  });

  const [view, setView] = useState("home"); 
  const [cart, setCart] = useState([]);
  const [favorites, setFavorites] = useState([]);
  
  // Đã xóa state showSuccessModal vì hóa đơn đã tích hợp thẳng vào CartDrawer

  // 🔄 2. TỰ ĐỘNG CẬP NHẬT LOCALSTORAGE
  useEffect(() => {
    localStorage.setItem('pro_data', JSON.stringify(productList));
    localStorage.setItem('order_data', JSON.stringify(orders));
    localStorage.setItem('user_data', JSON.stringify(user));
    localStorage.setItem('all_users_list', JSON.stringify(allUsers));
  }, [productList, orders, user, allUsers]);

  // 🔑 QUẢN LÝ ĐĂNG NHẬP & GHI NHẬN TÀI KHOẢN
  const handleLogin = (email) => {
    const role = email === "nghia123@gmail.com" ? "admin" : "customer";
    const loggedUser = { email, role };
    setUser(loggedUser);

    setAllUsers(prev => {
      if (prev.find(u => u.email === email)) return prev;
      return [...prev, { email, role, date: new Date().toLocaleDateString() }];
    });
  };

  const handleLogout = () => { setUser(null); setView("home"); };

  // 🛒 QUY TRÌNH ĐẶT HÀNG (ĐÃ TỐI ƯU CHO LUỒNG 4 BƯỚC)
  const placeOrder = (shippingInfo) => {
    if (cart.length === 0) return;
    
    const newOrder = {
      // Nhận mã ID từ CartDrawer truyền lên, nếu không có thì tự tạo
      id: shippingInfo?.id || ("DH" + Math.floor(Math.random() * 100000)),
      customer: shippingInfo?.name || (user ? user.email : "Khách vãng lai"),
      address: shippingInfo?.address || "Chưa có địa chỉ",
      phone: shippingInfo?.phone || "",
      items: [...cart],
      total: cart.reduce((sum, item) => sum + item.price * item.qty, 0),
      date: new Date().toLocaleString('vi-VN'),
      status: "Chờ xử lý"
    };
    
    // Chỉ lưu đơn hàng vào hệ thống Admin
    setOrders([newOrder, ...orders]); 
    // KHÔNG xóa giỏ hàng ở đây nữa, để CartDrawer hiển thị hóa đơn xong mới xóa
  };

  // --- 🛠️ HÀM QUẢN LÝ TÀI KHOẢN CHO ADMIN ---
  const deleteUser = (email) => {
    if (email === "nghia123@gmail.com") return alert("Không thể xóa sếp tổng!");
    if (window.confirm(`Xóa tài khoản ${email} chứ quý khách?`)) {
      setAllUsers(prev => prev.filter(u => u.email !== email));
    }
  };

  // --- CÁC HÀM QUẢN LÝ SẢN PHẨM & GIỎ HÀNG ---
  const approveOrder = (id) => setOrders(prev => prev.map(o => o.id === id ? { ...o, status: "Đã duyệt" } : o));
  const cancelOrder = (id) => setOrders(prev => prev.map(o => o.id === id ? { ...o, status: "Đã hủy" } : o));
  const deleteOrder = (id) => setOrders(prev => prev.filter(o => o.id !== id));
  const addProduct = (newP) => setProductList([newP, ...productList]);
  const deleteProduct = (id) => setProductList(productList.filter(p => p.id !== id));
  
  const addToCart = (product) => {
    setCart((prev) => {
      const exist = prev.find((x) => x.id === product.id);
      if (exist) return prev.map((x) => x.id === product.id ? { ...x, qty: x.qty + 1 } : x);
      return [...prev, { ...product, qty: 1 }];
    });
  };

  return (
    <div className="app-container">
      {view === "home" ? (
        <Home
          allProducts={productList} 
          cart={cart} 
          user={user}
          addToCart={addToCart} 
          removeFromCart={(id) => setCart(cart.filter(x => x.id !== id))}
          updateQty={(id, q) => setCart(cart.map(x => x.id === id ? {...x, qty: Math.max(1, q)} : x))}
          favorites={favorites} 
          toggleFavorite={(p) => setFavorites(f => f.includes(p.id) ? f.filter(id => id !== p.id) : [...f, p.id])}
          isFavorite={(id) => favorites.includes(id)}
          onAdminClick={() => setView("admin")} 
          onLogin={handleLogin} 
          onLogout={handleLogout}
          
          // NỐI HÀM ĐẶT HÀNG
          onPlaceOrder={placeOrder} 
          // NỐI HÀM XÓA SẠCH GIỎ HÀNG 
          onClearCart={() => setCart([])}
        />
      ) : (
        <Admin 
          products={productList} 
          orders={orders} 
          users={allUsers} 
          onAdd={addProduct} 
          onDelete={deleteProduct} 
          onApprove={approveOrder}  
          onCancel={cancelOrder}    
          onDeleteOrder={deleteOrder} 
          onDeleteUser={deleteUser} 
          onBack={() => setView("home")} 
        />
      )}
    </div>
  );
};

export default App;