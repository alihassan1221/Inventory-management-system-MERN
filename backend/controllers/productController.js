const Product = require("../models/Product");
const cache = require("../cache");

// ✅ Create Product
const createProduct = async (req, res) => {
  try {
    const product = new Product(req.body);
    await product.save();
    cache.del("products"); // invalidate cache
    res.status(201).json(product);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// ✅ Get all Products (with cache)
const getProducts = async (req, res) => {
  const cached = cache.get("products");
  if (cached) return res.json(cached);

  const products = await Product.find();
  cache.set("products", products);
  res.json(products);
};

// ✅ Get single Product
const getProduct = async (req, res) => {
  const product = await Product.findById(req.params.id);
  if (!product) return res.status(404).json({ error: "Product not found" });
  res.json(product);
};

// ✅ Update Product
const updateProduct = async (req, res) => {
  const updated = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true });
  cache.del("products");
  res.json(updated);
};

// ✅ Delete Product (variants & inventory auto-deleted via model middleware)
const deleteProduct = async (req, res) => {
  await Product.findByIdAndDelete(req.params.id);
  cache.del("products");
  res.json({ message: "Product & related variants deleted" });
};

module.exports =  {
  createProduct,
  getProducts,
  getProduct,
  updateProduct,
  deleteProduct,
};