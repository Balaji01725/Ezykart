const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema({
  items: [
    {
      name: String,
      price: Number,
      quantity: Number,
    },
  ],
  total: Number,
  location: String,
  address: String,
  deliveryDate: String,
  deliveryTime: String,
});

module.exports = mongoose.model("Order", orderSchema);
