import React from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../Auth/AuthContext";

export default function NavBar() {
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  // Hide NavBar completely on the login screen
  if (location.pathname === "/login") return null;

  // If not logged in, do not show navigation
  if (!user) return null;

  const handleLogout = () => {
    logout();
    navigate("/login", { replace: true });
  };

  return (
    <nav
      style={{
        padding: "12px 20px",
        borderBottom: "1px solid #ccc",
        marginBottom: "20px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        background: "#f7f7f7",
      }}
    >
      <div style={{ fontWeight: "bold", fontSize: "18px" }}>
        EZTech System
      </div>

      <div style={{ display: "flex", gap: "15px", alignItems: "center" }}>
        <Link to="/">Subscriptions</Link>
        <Link to="/cart">Cart</Link>

        <span style={{ fontSize: "14px", color: "#555" }}>
          {user.name}
        </span>

        <button
          onClick={handleLogout}
          style={{
            padding: "6px 10px",
            cursor: "pointer",
          }}
        >
          Logout
        </button>
      </div>
    </nav>
  );
}
