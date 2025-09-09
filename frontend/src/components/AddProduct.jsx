import React, { useState } from "react";
import axios from "axios";
import "./AddProduct.css"; // ✅ Make sure this is present

function AddProduct() {
  const [product, setProduct] = useState({
    name: "",
    price: "",
    image: "",
    description: "",
    inStock: true,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setProduct({
      ...product,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:5000/add-product", product);
      alert("✅ Product added successfully");
      setProduct({ name: "", price: "", image: "", description: "", inStock: true });
    } catch (error) {
      console.error("❌ Failed to add product", error);
    }
  };

  return (
    <div className="add-form">
      <h2>Add New Product</h2>
      <form onSubmit={handleSubmit}>
        <input type="text" name="name" placeholder="Product Name" value={product.name} onChange={handleChange} required />
        <input type="number" name="price" placeholder="Price" value={product.price} onChange={handleChange} required />
        <input type="text" name="image" placeholder="Image URL" value={product.image} onChange={handleChange} />
        <textarea name="description" placeholder="Description" value={product.description} onChange={handleChange}></textarea>
        <label>
          <input type="checkbox" name="inStock" checked={product.inStock} onChange={handleChange} /> In Stock
        </label>
        <button type="submit">Add Product</button>
      </form>
    </div>
  );
}

export default AddProduct;
