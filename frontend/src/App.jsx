// App.jsx
import React, { useEffect, useState } from "react";
import { Routes, Route, Navigate, useNavigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import Login from "./components/Login";
import Signup from "./components/Signup";
import ProductList from "./components/ProductList";
import AddProduct from "./components/AddProduct";
import ProtectedRoute from "./components/ProtectedRoute";
import Cart from "./components/Cart";

function App() {
  const [token, setToken] = useState(null);
  const [role, setRole] = useState(null);
  const [cart, setCart] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const navigate = useNavigate();

  // ✅ Load stored data on refresh
  useEffect(() => {
    const storedToken = localStorage.getItem("token");
    const storedRole = localStorage.getItem("role");
    const savedCart = localStorage.getItem("cart");

    if (storedToken) setToken(storedToken);
    if (storedRole) setRole(storedRole);
    if (savedCart) setCart(JSON.parse(savedCart));

    setIsLoading(false);
  }, []);

  // ✅ Save cart to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  // ✅ Logout
  const handleLogout = () => {
    localStorage.clear();
    setToken(null);
    setRole(null);
    setCart([]);
    navigate("/login");
  };

  // ✅ Central login handler for login & signup
  const handleLogin = (newToken, newRole) => {
    setToken(newToken);
    setRole(newRole);
    localStorage.setItem("token", newToken);
    localStorage.setItem("role", newRole);
    navigate("/products"); // redirect after login/signup
  };

  // ✅ Add to cart logic
  const handleAddToCart = (product) => {
    const existingItem = cart.find((item) => item._id === product._id);
    if (existingItem) {
      setCart(
        cart.map((item) =>
          item._id === product._id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      );
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }
  };

  // ✅ Cart total count for Navbar
  const cartCount = cart.reduce(
    (total, item) => total + (item.quantity || 1),
    0
  );

  const isAdmin = role === "admin";

  if (isLoading) return <p>Loading...</p>;

  return (
    <>
      <Navbar
        onLogout={handleLogout}
        token={token}
        role={role}
        cartCount={cartCount}
      />

      <Routes>
        {/* Public Pages */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login onLogin={handleLogin} />} />
        <Route path="/signup" element={<Signup onLogin={handleLogin} />} />

        {/* Products (protected) */}
        <Route
          path="/products"
          element={
            token ? (
              <ProtectedRoute>
                <ProductList onAddToCart={handleAddToCart} />
              </ProtectedRoute>
            ) : (
              <Navigate to="/login" />
            )
          }
        />

        {/* Admin-only Add Product */}
        <Route
          path="/add-product"
          element={
            token && isAdmin ? (
              <ProtectedRoute>
                <AddProduct />
              </ProtectedRoute>
            ) : (
              <Navigate to="/products" />
            )
          }
        />

        {/* Cart Page */}
        <Route
          path="/cart"
          element={
            token ? (
              <ProtectedRoute>
                <Cart cart={cart} setCart={setCart} />
              </ProtectedRoute>
            ) : (
              <Navigate to="/login" />
            )
          }
        />
      </Routes>
    </>
  );
}

export default App;
