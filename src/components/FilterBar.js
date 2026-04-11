import React from "react";
import { categories, sortOptions } from "../data/products";

const FilterBar = ({ activeCategory, setActiveCategory, sortBy, setSortBy, totalProducts }) => (
  <div className="filter-bar">
    <div className="container py-3">
      
      {/* EM ĐÃ CHẶT ĐỨT ĐOẠN BREADCRUMB Ở ĐÂY RỒI SẾP NHÉ! */}

      <div className="d-flex flex-column flex-sm-row align-items-sm-center justify-content-between gap-3">
        {/* KHU VỰC NÚT BẤM (Tất cả, Áo sơ mi, Quần tây...) */}
        <div className="d-flex gap-2 flex-wrap">
          {categories.map((cat) => {
            // Xử lý an toàn cho cả trường hợp data là chuỗi hoặc object
            const catId = cat.id || cat;
            const catLabel = cat.label || cat;
            
            return (
              <button
                key={catId}
                onClick={() => setActiveCategory(catId)}
                className={`category-btn ${activeCategory === catId ? "active" : ""}`}
                style={{ textTransform: "uppercase" }} // Giúp chữ luôn viết hoa đẹp mắt
              >
                {catLabel}
              </button>
            );
          })}
        </div>
        
        {/* KHU VỰC HIỂN THỊ SỐ LƯỢNG VÀ SẮP XẾP */}
        <div className="d-flex align-items-center gap-3">
          <small className="text-muted">{totalProducts} sản phẩm</small>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="sort-select"
          >
            {sortOptions.map((opt) => (
              <option key={opt.value} value={opt.value}>{opt.label}</option>
            ))}
          </select>
        </div>
      </div>
    </div>
  </div>
);

export default FilterBar;