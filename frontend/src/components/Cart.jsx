import React, { useState } from "react";
import axios from "axios";
import "./Cart.css";

function Cart({ cart, setCart }) {
  const [location, setLocation] = useState("");
  const [address, setAddress] = useState("");
  const [deliveryDate, setDeliveryDate] = useState("");
  const [deliveryTime, setDeliveryTime] = useState("");

  // ➕➖ Quantity handler
  const handleQuantityChange = (productId, delta) => {
    const updatedCart = cart
      .map((item) =>
        item._id === productId
          ? { ...item, quantity: item.quantity + delta }
          : item
      )
      .filter((item) => item.quantity > 0);
    setCart(updatedCart);
  };

  // ❌ Remove item
  const handleRemove = (productId) => {
    const updatedCart = cart.filter((item) => item._id !== productId);
    setCart(updatedCart);
  };

  // 💰 Calculate total
  const getTotal = () =>
    cart.reduce((total, item) => total + item.price * item.quantity, 0);

  // 🧾 Submit order
  const handleSubmitOrder = async () => {
    if (!location || !address || !deliveryDate || !deliveryTime) {
      return alert("⚠️ Please fill in all delivery details");
    }

    try {
      const orderData = {
        items: cart,
        total: getTotal(),
        location,
        address,
        deliveryDate,
        deliveryTime,
      };

      await axios.post("http://localhost:5000/orders", orderData);

      alert("✅ Order placed successfully!");
      setCart([]);
      setLocation("");
      setAddress("");
      setDeliveryDate("");
      setDeliveryTime("");
    } catch (err) {
      console.error("❌ Order error:", err);
      alert("❌ Something went wrong");
    }
  };

  if (cart.length === 0) {
    return (
      <div className="cart-page">
        <h2>Your Cart is Empty 🛒</h2>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <h2>Your Cart 🛒</h2>
      <ul>
        {cart.map((item) => (
          <li key={item._id}>
            <strong>{item.name}</strong> - ₹{item.price} × {item.quantity}
            <br />
            <button onClick={() => handleQuantityChange(item._id, -1)}>-</button>
            <button onClick={() => handleQuantityChange(item._id, 1)}>+</button>
            <button onClick={() => handleRemove(item._id)}>❌ Remove</button>
          </li>
        ))}
      </ul>

      <h3>Total: ₹{getTotal()}</h3>

      <div className="cart-details">
        <h3>Delivery Details</h3>

        <select value={location} onChange={(e) => setLocation(e.target.value)}>
          <option value="">📍 Select Location</option>
          <option value="Chennai">Chennai</option>
          <option value="Coimbatore">Coimbatore</option>
          <option value="Madurai">Madurai</option>
          <option value="Tiruchirappalli">Tiruchirappalli</option>
        </select>

        <input
          type="text"
          placeholder="🏠 Delivery Address"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
        />

        <input
          type="date"
          value={deliveryDate}
          onChange={(e) => setDeliveryDate(e.target.value)}
        />

        <input
          type="time"
          value={deliveryTime}
          onChange={(e) => setDeliveryTime(e.target.value)}
        />

        <button onClick={handleSubmitOrder}>✅ Submit Order</button>
      </div>
    </div>
  );
}

export default Cart;
