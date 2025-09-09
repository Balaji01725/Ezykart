// backend/models/Product.js

const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  name: { type: String, required: true },
  price: { type: Number, required: true },
  image: { type: String },
  description: { type: String },
  inStock: { type: Boolean, default: true }
});

const Product = mongoose.model('Product', productSchema);
module.exports = Product;
