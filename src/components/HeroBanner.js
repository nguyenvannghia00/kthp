import React from "react";

const HeroBanner = () => (
  <section className="hero-banner">
    <img
      src="https://images.unsplash.com/photo-1490114538077-0a7f8cb49891?w=1600&h=600&fit=crop"
      alt="Bộ sưu tập đồ công sở nam"
    />
    <div className="hero-overlay">
      <p className="hero-subtitle">Bộ Sưu Tập</p>
      <h2 className="hero-title font-heading">Đồ Công Sở Nam</h2>
      <p className="hero-desc">
        Phong cách lịch lãm, chất liệu cao cấp cho người đàn ông hiện đại
      </p>
    </div>
  </section>
);

export default HeroBanner;