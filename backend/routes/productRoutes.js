const express = require("express");
const router = express.Router();

const Product = require("../models/Product");
const upload = require("../middleware/upload");

// ➕ POST - Add Product WITH IMAGE
router.post("/", upload.single("image"), async (req, res) => {
  try {
    const product = new Product({
      name: req.body.name,
      price: req.body.price,
      category: req.body.category,
      description: req.body.description,
      image: req.file ? req.file.filename : null
    });

    const savedProduct = await product.save();
    res.status(201).json(savedProduct);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 📦 GET - All Products
router.get("/", async (req, res) => {
  try {
    const products = await Product.find();
    res.json(products);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// � GET - Product by ID
router.get("/:id", async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ error: "Product not found" });
    }
    res.json(product);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// �📂 GET - Products by Category
router.get("/category/:type", async (req, res) => {
  try {
    const products = await Product.find({
      category: req.params.type
    });

    res.json(products);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 🚀 BULK INSERT PRODUCTS
router.post("/bulk", async (req, res) => {
  try {
    const products = req.body; // expecting array

    if (!Array.isArray(products)) {
      return res.status(400).json({ error: "Expected an array of products" });
    }

    const insertedProducts = await Product.insertMany(products);

    res.status(201).json({
      message: "Bulk insert successful",
      count: insertedProducts.length,
      data: insertedProducts
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;