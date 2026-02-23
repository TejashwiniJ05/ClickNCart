import React from "react";
import { NavLink, useLocation } from "react-router-dom";
import { FaHome, FaSyncAlt, FaTag, FaUser } from "react-icons/fa";
import "../styles/bottomnav.css";

function BottomNav() {
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const searchQuery = queryParams.get("q") || "";

  // Determine current section
  const isRent = location.pathname.startsWith("/rent");
  const isSale = location.pathname.startsWith("/sale");

  return (
    <div className="bottom-nav">
      {/* HOME */}
      <NavLink
        to="/"
        className={({ isActive }) => (isActive ? "nav-item active" : "nav-item")}
      >
        <FaHome />
        <span>Home</span>
      </NavLink>

      {/* RENT */}
      <NavLink
        to={`/rent/laptop${searchQuery ? `?q=${encodeURIComponent(searchQuery)}` : ""}`}
        className={() => (isRent ? "nav-item active" : "nav-item")}
      >
        <FaSyncAlt />
        <span>Rent</span>
      </NavLink>

      {/* SALE */}
      <NavLink
        to={`/sale/laptop${searchQuery ? `?q=${encodeURIComponent(searchQuery)}` : ""}`}
        className={() => (isSale ? "nav-item active" : "nav-item")}
      >
        <FaTag />
        <span>Sale</span>
      </NavLink>

      {/* ACCOUNT */}
      <NavLink
        to="/dashboard/user"
        className={({ isActive }) => (isActive ? "nav-item active" : "nav-item")}
      >
        <FaUser />
        <span>Account</span>
      </NavLink>
    </div>
  );
}

export default BottomNav;