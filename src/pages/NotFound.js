import React from "react";
import { Link } from "react-router-dom";

const NotFound = () => (
  <div className="d-flex flex-column align-items-center justify-content-center" style={{ minHeight: "100vh" }}>
    <h1 className="font-heading fw-bold" style={{ fontSize: 80 }}>404</h1>
    <p className="text-muted mb-4">Trang bạn tìm không tồn tại.</p>
    <Link to="/" className="btn btn-dark text-uppercase" style={{ letterSpacing: 3 }}>
      Về Trang Chủ
    </Link>
  </div>
);

export default NotFound;