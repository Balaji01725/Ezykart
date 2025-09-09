// components/ProductList.jsx
import React, { useEffect, useState } from "react";
import axios from "axios";
import "./ProductList.css";

function ProductList({ onAddToCart }) {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");

  // Fetch all products on mount
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await axios.get("http://localhost:5000/products");
        setProducts(res.data);
      } catch (err) {
        console.error("❌ Error fetching products:", err);
      }
    };

    fetchProducts();
  }, []);

  // Filter products by name
  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="product-page">
      <h2>🛍️ All Products</h2>

      {/* Search bar */}
      <input
        type="text"
        placeholder="🔍 Search products..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="search-input"
      />

      {/* Product Grid */}
      <div className="product-grid">
        {filteredProducts.length > 0 ? (
          filteredProducts.map((product) => (
            <div className="product-card" key={product._id}>
              <img src={product.image} alt={product.name} />
              <h3>{product.name}</h3>
              <p>₹ {product.price}</p>
              <p>{product.description}</p>

              <button
                onClick={() => onAddToCart(product)}
                className="add-cart-button"
              >
                Add to Cart 🛒
              </button>
            </div>
          ))
        ) : (
          <p>No matching products found.</p>
        )}
      </div>
    </div>
  );
}

export default ProductList;
