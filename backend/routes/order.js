const express = require("express");
const router = express.Router();
const Order = require("../models/order");

router.post("/submit-order", async (req, res) => {
  try {
    const { cart, deliveryLocation, deliveryTime } = req.body;

    const newOrder = new Order({
      cart,
      deliveryLocation,
      deliveryTime,
      createdAt: new Date()
    });

    await newOrder.save();
    res.status(201).json({ message: "✅ Order placed successfully!" });
  } catch (err) {
    console.error("❌ Order error:", err);
    res.status(500).json({ error: "Failed to place order" });
  }
});

module.exports = router;
