// Navbar.jsx
import React from "react";
import { Link } from "react-router-dom";
import "./Navbar.css";

function Navbar({ onLogout, token, role, cart }) {
  // Calculate total cart quantity
  const cartCount = cart?.reduce(
    (total, item) => total + (item.quantity || 1),
    0
  );

  return (
    <nav className="navbar">
      <h1 className="logo">🛒 EzyKart</h1>
      <div className="nav-links">
        <Link to="/">Home</Link>

        {/* Show Products link only if logged in */}
        {token && <Link to="/products">Products</Link>}

        {/* Show Cart only if logged in */}
        {token && (
          <Link to="/cart">
            Cart 🛒 <span className="cart-count">{cartCount}</span>
          </Link>
        )}

        {/* Show Add Product only if admin */}
        {role === "admin" && <Link to="/add-product">Add Product</Link>}

        {/* Auth Links */}
        {!token ? (
          <>
            <Link to="/login">Login</Link>
            <Link to="/signup">Signup</Link>
          </>
        ) : (
          <button onClick={onLogout}>Logout</button>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
