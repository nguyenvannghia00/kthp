import React, { useState } from "react";
import { formatPrice } from "../data/products";

const ProductCard = ({ product, onAddToCart, onQuickView, liked, onToggleFavorite }) => {
  // Thêm State quản lý kích cỡ khách chọn
  const [selectedSize, setSelectedSize] = useState("");
  const sizes = product.sizes || ["S", "M", "L", "XL"];

  // Xử lý thêm vào giỏ hàng có kiểm tra kích cỡ
  const handleAddToCart = (e) => {
    e.stopPropagation();
    if (!selectedSize) {
      alert("Quý khách vui lòng chọn Kích cỡ trước khi thêm vào giỏ nhé!");
      return;
    }
    // Truyền dữ liệu lên kèm theo size đã chọn
    onAddToCart({ ...product, size: selectedSize });
  };

  return (
    <div className="product-card">
      <div className="product-image-wrapper">
        <img src={product.image} alt={product.name} loading="lazy" />

        <div className="product-badge">
          {product.isNew && <span className="badge-new">Mới</span>}
          {product.isSale && <span className="badge-sale">Sale</span>}
        </div>

        <div className="product-actions">
          <button
            className={"action-btn" + (liked ? " liked" : "")}
            onClick={(e) => {
              e.stopPropagation();
              onToggleFavorite();
            }}
            title="Yêu thích"
          >
            {liked ? "❤️" : "🤍"}
          </button>
          
          {/* NÚT XEM CHI TIẾT (Đã style lại giống ảnh sếp gửi) */}
          <button
            className="action-btn"
            onClick={(e) => {
              e.stopPropagation();
              onQuickView();
            }}
            title="Xem nhanh"
            style={{
              width: "40px",
              height: "40px",
              borderRadius: "50%",
              backgroundColor: "#fff",
              border: "2px solid #000", /* Viền đen đậm */
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              cursor: "pointer",
              fontSize: "18px",
              boxShadow: "0 2px 5px rgba(0,0,0,0.2)"
            }}
          >
            👁️
          </button>
        </div>

        <div className="add-to-cart-overlay">
          <button
            className="add-to-cart-btn"
            onClick={handleAddToCart}
            style={{
              backgroundColor: selectedSize ? "#000" : "#888",
              cursor: selectedSize ? "pointer" : "not-allowed"
            }}
          >
            {selectedSize ? `Thêm vào giỏ (Size ${selectedSize})` : "Chọn Size để mua"}
          </button>
        </div>
      </div>

      <div className="color-dots">
        {product.colors && product.colors.map((color, i) => (
          <span key={i} className="color-dot" style={{ backgroundColor: color }} />
        ))}
      </div>

      <div className="product-name">{product.name}</div>

      <div>
        <span className={"product-price" + (product.isSale ? " price-sale" : "")}>
          {formatPrice(product.price)}
        </span>
        {product.originalPrice && (
          <span className="price-original">{formatPrice(product.originalPrice)}</span>
        )}
      </div>

      {/* KHU VỰC CHỌN KÍCH CỠ ĐƯỢC THÊM VÀO */}
      <div style={{ display: 'flex', justifyContent: 'center', gap: '8px', marginTop: '10px' }}>
        {sizes.map((size) => (
          <button
            key={size}
            onClick={(e) => {
              e.stopPropagation();
              setSelectedSize(size);
            }}
            style={{
              width: "30px",
              height: "30px",
              fontSize: "12px",
              fontWeight: "bold",
              border: selectedSize === size ? "2px solid #000" : "1px solid #ccc",
              backgroundColor: selectedSize === size ? "#000" : "#fff",
              color: selectedSize === size ? "#fff" : "#000",
              cursor: "pointer",
              borderRadius: "4px"
            }}
          >
            {size}
          </button>
        ))}
      </div>
    </div>
  );
};

export default ProductCard;