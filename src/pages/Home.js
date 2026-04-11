import React, { useState, useMemo } from "react";
import Header from "../components/Header";
import HeroBanner from "../components/HeroBanner";
import FilterBar from "../components/FilterBar";
import ProductCard from "../components/ProductCard";
import QuickView from "../components/QuickView";
import CartDrawer from "../components/CartDrawer";
import Footer from "../components/Footer";

const Home = ({ 
  allProducts, 
  cart, 
  addToCart, 
  removeFromCart, 
  updateQty, 
  favorites, 
  toggleFavorite, 
  isFavorite,
  onAdminClick,
  user,
  onLogin,
  onLogout,
  onPlaceOrder, 
  // --- MỚI THÊM: Truyền hàm setCart([]) từ App.js vào đây để xóa giỏ hàng ---
  onClearCart 
}) => {
  // 1. STATE QUẢN LÝ GIAO DIỆN
  const [activePage, setActivePage] = useState("TRANG CHU");
  const [activeCategory, setActiveCategory] = useState("Tất cả");
  const [sortBy, setSortBy] = useState("newest");
  const [searchTerm, setSearchTerm] = useState("");
  const [showSearch, setShowSearch] = useState(false);
  const [showCart, setShowCart] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const [showAuthModal, setShowAuthModal] = useState(false);

  // 2. LOGIC LỌC ĐA TẦNG
  const filtered = useMemo(() => {
    let result = [...allProducts];

    if (activePage === "SALE") {
      result = result.filter((p) => p.isSale === true);
    } else if (activePage !== "TRANG CHU") {
      result = result.filter((p) => p.mainCategory && p.mainCategory.toUpperCase() === activePage);
    }

    const isAll = activeCategory.toLowerCase() === "tất cả" || activeCategory.toLowerCase() === "tat ca";
    if (!isAll) {
      result = result.filter((p) => p.category.toLowerCase() === activeCategory.toLowerCase());
    }

    if (searchTerm.trim()) {
      const term = searchTerm.toLowerCase();
      result = result.filter((p) => p.name.toLowerCase().includes(term));
    }

    switch (sortBy) {
      case "price-asc": result.sort((a, b) => a.price - b.price); break;
      case "price-desc": result.sort((a, b) => b.price - a.price); break;
      case "name-asc": result.sort((a, b) => a.name.localeCompare(b.name)); break;
      default: break;
    }
    
    return result;
  }, [allProducts, activePage, activeCategory, sortBy, searchTerm]);

  return (
    <div>
      <Header
        cartCount={cart.reduce((sum, item) => sum + item.qty, 0)}
        onSearchClick={() => setShowSearch(!showSearch)}
        onCartClick={() => setShowCart(true)}
        user={user} 
        onLogin={onLogin}
        onLogout={onLogout}
        showAuthModal={showAuthModal}
        setShowAuthModal={setShowAuthModal}
        activePage={activePage}
        onPageChange={(page) => {
          setActivePage(page);
          setActiveCategory("Tất cả");
        }}
        onAdminClick={onAdminClick} 
      />

      {showSearch && (
        <div className="search-bar shadow-sm">
          <div className="container py-3">
            <div className="d-flex">
              <input type="text" placeholder="Tìm kiếm sản phẩm..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="form-control" autoFocus />
              <button className="btn btn-dark ms-2" onClick={() => { setShowSearch(false); setSearchTerm(""); }}>Đóng</button>
            </div>
          </div>
        </div>
      )}

      {activePage === "TRANG CHU" ? (
        <HeroBanner />
      ) : (
        <div style={{ backgroundColor: "#111", color: "white", padding: "60px 20px", textAlign: "center" }}>
          <h1 style={{ fontSize: "2.8rem", fontWeight: "bold", margin: 0, letterSpacing: "2px" }}>
            {activePage === "CONG SO" ? "OFFICE WEAR" : 
             activePage === "NAM" ? "MEN'S COLLECTION" : 
             activePage === "NU" ? "WOMEN'S COLLECTION" : "BIG SALE"}
          </h1>
        </div>
      )}
      
      <FilterBar
        activeCategory={activeCategory}
        setActiveCategory={setActiveCategory}
        sortBy={sortBy}
        setSortBy={setSortBy}
        totalProducts={filtered.length}
      />

      <main className="container py-5">
        {filtered.length === 0 ? (
          <div className="text-center py-5">
            <h4 style={{ color: "#999" }}>Không tìm thấy sản phẩm nào phù hợp.</h4>
          </div>
        ) : (
          <div className="row g-4">
            {filtered.map((product) => (
              <div key={product.id} className="col-6 col-md-4 col-lg-3">
                <ProductCard
                  product={product}
                  onAddToCart={() => addToCart(product)}
                  onQuickView={() => setQuickViewProduct(product)}
                  liked={isFavorite(product.id)}
                  onToggleFavorite={() => toggleFavorite(product)}
                />
              </div>
            ))}
          </div>
        )}
      </main>

      <Footer />

      {quickViewProduct && (
        <QuickView 
          product={quickViewProduct} 
          onClose={() => setQuickViewProduct(null)} 
          onAddToCart={(p) => { addToCart(p); setQuickViewProduct(null); }} 
          liked={isFavorite(quickViewProduct.id)} 
          onToggleFavorite={() => toggleFavorite(quickViewProduct)} 
        />
      )}
      
      {showCart && (
        <CartDrawer 
          cart={cart} 
          onClose={() => setShowCart(false)} 
          onRemove={removeFromCart} 
          onUpdateQty={updateQty} 
          isLoggedIn={!!user} 
          onRequestLogin={() => setShowAuthModal(true)} 
          onPlaceOrder={onPlaceOrder} 
          // --- KẾT NỐI HÀM DỌN RÁC GIỎ HÀNG Ở ĐÂY SẾP NHÉ ---
          onClearCart={onClearCart} 
        />
      )}
    </div>
  );
};

export default Home;