const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const bcrypt = require("bcryptjs");

const Product = require("./models/product");
const User = require("./models/User");
const Order = require("./models/order");

const authRoutes = require("./routes/auth");
const orderRoutes = require("./routes/order");

const app = express();
const PORT = 5000;

// ✅ Middleware
app.use(cors());
app.use(express.json());

// ✅ Routes
app.use(authRoutes);    // Handles /login, /register
app.use(orderRoutes);   // Handles /submit-order

// ✅ MongoDB Connection
const mongoURI = "mongodb://localhost:27017/ezykart";

mongoose.connect(mongoURI)
  .then(() => {
    console.log("✅ MongoDB connected locally");

    // 🟢 TEMP: Create admin user only once
    app.get("/create-admin", async (req, res) => {
      try {
        const existing = await User.findOne({ email: "admin@ezykart.com" });
        if (existing) {
          return res.send("⚠️ Admin already exists");
        }

        const hashed = await bcrypt.hash("admin123", 10);

        const adminUser = new User({
          name: "Admin",
          email: "admin@ezykart.com",
          password: hashed,
          role: "admin",
        });

        await adminUser.save();
        res.send("✅ Admin user created");
      } catch (err) {
        console.error(err);
        res.status(500).send("❌ Failed to create admin");
      }
    });

    // 🟢 Home Test Route
    app.get("/", (req, res) => {
      res.send("🟢 Backend server is running...");
    });

    // 🟢 Insert Sample Product (optional)
    app.get("/add-product", async (req, res) => {
      const sample = new Product({
        name: "Cotton T-Shirt",
        price: 399,
        image: "https://via.placeholder.com/150",
        description: "Comfortable cotton t-shirt",
        inStock: true
      });

      await sample.save();
      res.send("✅ Sample product inserted");
    });

    // 🟢 Get All Products
    app.get("/products", async (req, res) => {
      const products = await Product.find();
      res.json(products);
    });

    // 🟢 Add Product from frontend form
    app.post("/add-product", async (req, res) => {
      try {
        const newProduct = new Product(req.body);
        await newProduct.save();
        res.status(201).json({ message: "✅ Product added successfully" });
      } catch (error) {
        console.error("❌ Error adding product:", error);
        res.status(500).json({ error: "Failed to add product" });
      }
    });


  app.post("/orders", async (req, res) => {
  try {
    const newOrder = new Order(req.body);
    await newOrder.save();
    res.status(201).json({ message: "✅ Order placed successfully" });
  } catch (error) {
    console.error("❌ Error saving order:", error);
    res.status(500).json({ error: "Failed to place order" });
  }
});


// ✅ Admin View All Orders
app.get("/orders", async (req, res) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 });
    res.json(orders);
  } catch (error) {
    res.status(500).json({ error: "Unable to fetch orders" });
  }
});


    // ✅ Start server
    app.listen(PORT, () => {
      console.log(`🚀 Server running at http://localhost:${PORT}`);
    });

  })
  .catch((err) => {
    console.error("❌ MongoDB connection error:", err);
  });


