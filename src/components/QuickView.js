import React, { useState } from "react";
import { formatPrice } from "../data/products";

const QuickView = ({ product, onClose, onAddToCart, liked, onToggleFavorite }) => {
  // 1. Thêm State để lưu size khách chọn
  const [selectedSize, setSelectedSize] = useState(null);
  const sizes = ["S", "M", "L", "XL"];

  // Hàm xử lý khi nhấn "Thêm vào giỏ hàng"
  const handleAddClick = () => {
    if (!selectedSize) {
      alert("Vui lòng chọn Kích thước!");
      return;
    }
    // Gửi thông tin kèm size đã chọn
    onAddToCart({ ...product, size: selectedSize });
  };

  return (
    <div className="quickview-overlay" onClick={onClose}>
      <div className="quickview-modal" onClick={(e) => e.stopPropagation()}>
        <button className="quickview-close" onClick={onClose}>&times;</button>
        <div className="row g-0">
          <div className="col-md-6">
            <img src={product.image} alt={product.name} className="quickview-image" />
          </div>
          <div className="col-md-6 p-4">
            <h2 className="font-heading" style={{ fontSize: 28, fontWeight: 600, marginBottom: 8 }}>
              {product.name}
            </h2>
            <div className="mb-3">
              <span className={"product-price" + (product.isSale ? " price-sale" : "")} style={{ fontSize: 22 }}>
                {formatPrice(product.price)}
              </span>
              {product.originalPrice && (
                <span className="price-original" style={{ fontSize: 16 }}>
                  {formatPrice(product.originalPrice)}
                </span>
              )}
            </div>
            {product.isSale && (
              <span className="badge-sale mb-3 d-inline-block">
                Giam {Math.round((1 - product.price / product.originalPrice) * 100)}%
              </span>
            )}
            <p style={{ color: "var(--color-muted)", fontSize: 14, lineHeight: 1.8 }}>
              San pham chat luong cao, thiet ke hien dai phu hop moi truong cong so.
            </p>

            {/* PHẦN CHỌN MÀU SẮC */}
            <div className="mb-3">
              <strong style={{ fontSize: 13 }}>Mau sac:</strong>
              <div className="color-dots mt-2">
                {product.colors.map((color, i) => (
                  <span key={i} className="color-dot" style={{ backgroundColor: color, width: 24, height: 24 }} />
                ))}
              </div>
            </div>

            {/* PHẦN CHỌN SIZE (MỚI THÊM) */}
            <div className="mb-4">
              <strong style={{ fontSize: 13 }}>Kích thước:</strong>
              <div className="d-flex gap-2 mt-2">
                {sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    style={{
                      width: 40,
                      height: 40,
                      border: selectedSize === size ? "2px solid #000" : "1px solid #ddd",
                      backgroundColor: selectedSize === size ? "#000" : "#fff",
                      color: selectedSize === size ? "#fff" : "#000",
                      fontSize: 12,
                      fontWeight: 600,
                      cursor: "pointer",
                      transition: "0.2s"
                    }}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            <div className="d-flex gap-2 mt-4">
              {/* Cập nhật nút gọi hàm handleAddClick */}
              <button className="quickview-add-btn" onClick={handleAddClick}>
                Them vao gio hang
              </button>
              <button className={"quickview-fav-btn" + (liked ? " liked" : "")} onClick={onToggleFavorite}>
                {liked ? "\u2764 Da thich" : "\u2661 Yeu thich"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default QuickView;