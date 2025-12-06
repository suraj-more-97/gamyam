import React, { useState } from "react";
import { AccountCircle, Logout } from "@mui/icons-material";
import "../styles/Header.css";

export default function Header({ view, setView, onAddProduct }) {
  const [isSignedIn, setIsSignedIn] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);

  function handleSignToggle() {
    setIsSignedIn(!isSignedIn);
    setShowDropdown(false);
  }

  return (
    <header className="header">
      <div className="header-left">
        <h1 className="header-title">Products</h1>
      </div>

      <div className="header-right">
        <button onClick={onAddProduct} className="header-btn primary">
          Add Product
        </button>
        <button
          onClick={() => setView("grid")}
          aria-pressed={view === "grid"}
          className={`header-btn ${view === "grid" ? "active" : ""}`}
        >
          Card View
        </button>
        <button
          onClick={() => setView("list")}
          aria-pressed={view === "list"}
          className={`header-btn ${view === "list" ? "active" : ""}`}
        >
          List View
        </button>
        <div className="header-signin-container">
          <button
            onClick={() => setShowDropdown(!showDropdown)}
            className="signin-btn"
            aria-label="Account menu"
          >
            <AccountCircle className="signin-icon" />
          </button>
          {showDropdown && (
            <div className="signin-dropdown">
              {isSignedIn ? (
                <button onClick={handleSignToggle} className="dropdown-item">
                  <Logout className="dropdown-icon" />
                  Sign Out
                </button>
              ) : (
                <button onClick={handleSignToggle} className="dropdown-item">
                  <AccountCircle className="dropdown-icon" />
                  Sign In
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
