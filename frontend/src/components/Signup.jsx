// components/Signup.jsx
import React, { useState } from "react";
import axios from "axios";
import "./AuthForm.css";

function Signup({ onLogin }) {
  const [form, setForm] = useState({ name: "", email: "", password: "" });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:5000/register", form);

      // ✅ After signup, auto-login
      onLogin(res.data.token, res.data.role);

      alert("✅ Signup successful");
      setForm({ name: "", email: "", password: "" });
    } catch (err) {
      alert("❌ Signup failed");
      console.error(err);
    }
  };

  return (
    <div className="auth-form">
      <h2>Signup 📝</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Name"
          value={form.name}
          onChange={handleChange}
          required
        />
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          required
        />
        <input
          type="password"
          name="password"
          placeholder="Password"
          value={form.password}
          onChange={handleChange}
          required
        />
        <button type="submit">Signup</button>
      </form>
    </div>
  );
}

export default Signup;
