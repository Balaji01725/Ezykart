import React from "react";
import { useNavigate } from "react-router-dom";
import "./Home.css";

function Home() {
  const navigate = useNavigate();

  return (
    <div className="home-container">
      <div className="home-content">
        <h1>Welcome to EzyKart 🛒</h1>
        <p>Your one-stop shop for quality products at amazing prices!</p>
        <button onClick={() => navigate("/products")}>Explore Products</button>
      </div>
    </div>
  );
}

export default Home;
