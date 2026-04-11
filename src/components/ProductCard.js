import React from "react";
import { formatPrice } from "../data/products";

const ProductCard = ({ product, onAddToCart, onQuickView, liked, onToggleFavorite }) => {
  return (
    <div className="product-card">
      <div className="product-image-wrapper">
        <img src={product.image} alt={product.name} loading="lazy" />

        <div className="product-badge">
          {product.isNew && <span className="badge-new">Moi</span>}
          {product.isSale && <span className="badge-sale">Sale</span>}
        </div>

        <div className="product-actions">
          <button
            className={"action-btn" + (liked ? " liked" : "")}
            onClick={(e) => {
              e.stopPropagation();
              onToggleFavorite();
            }}
            title="Yeu thich"
          >
            {liked ? "\u2764" : "\u2661"}
          </button>
          <button
            className="action-btn"
            onClick={(e) => {
              e.stopPropagation();
              onQuickView();
            }}
            title="Xem nhanh"
          >
            &#128065;
          </button>
        </div>

        <div className="add-to-cart-overlay">
          <button
            className="add-to-cart-btn"
            onClick={(e) => {
              e.stopPropagation();
              onAddToCart();
            }}
          >
            Them vao gio hang
          </button>
        </div>
      </div>

      <div className="color-dots">
        {product.colors.map((color, i) => (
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
    </div>
  );
};

export default ProductCard;