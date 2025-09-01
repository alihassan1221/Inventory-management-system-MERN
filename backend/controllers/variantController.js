const Variant = require("../models/Variant");
const Product = require("../models/Product");

exports.createVariant = async (req, res) => {
    try {
        const { size, color, sku, price, stock } = req.body;
        const { productId } = req.params;

        // Validate product exists
        const product = await Product.findById(productId);
        if (!product) return res.status(404).json({ message: "Product not found" });

        // Validate required fields
        if (!size || !color || !sku || price == null || stock == null) {
            return res.status(400).json({ message: "All fields are required" });
        }

        // Ensure price is a number
        const numericPrice = Number(price);
        if (isNaN(numericPrice)) {
            return res.status(400).json({ message: "Price must be a number" });
        }
        const numericStock = Number(stock);
        if (isNaN(numericStock)) {
            return res.status(400).json({ message: "Price must be a number" });
        }

        const variant = await Variant.create({
            productId: productId,
            size,
            color,
            sku,
            stock: numericStock,
            price: numericPrice,
        });

        res.status(201).json({ message: "Variant created successfully", variant });
    } catch (err) {
        if (err.code === 11000) {
            // Extract the field name causing duplicate error
            const field = Object.keys(err.keyValue)[0];
            return res.status(400).json({ message: `${field.charAt(0).toUpperCase() + field.slice(1)} must be unique.` });
        }
        console.error(err);
        res.status(400).json({ message: err.message });
    }
};

// ✅ Get All Variants (Admin/Staff Dashboard)
exports.getAllVariants = async (req, res) => {
    try {
        const variants = await Variant.find().populate("productId");
        res.json(variants);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// ✅ Get Variants of a Product
exports.getVariantsByProduct = async (req, res) => {
    try {
        const variants = await Variant.find({ productId: req.params.productId });
        res.json(variants);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

exports.getLowStockVariants = async (req, res) => {
    try {
        const stockThreshold = process.env.STOCK_THRESHHOLD || 5;
        const lowStockVariants = await Variant.find({ stock: { $lt: stockThreshold } })
            .populate("productId");
        res.json(lowStockVariants);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};


// ✅ Update Variant
exports.updateVariant = async (req, res) => {
    try {
        const variant = await Variant.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );
        if (!variant) return res.status(404).json({ message: "Variant not found" });
        res.json(variant);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};

// ✅ Delete Variant
exports.deleteVariant = async (req, res) => {
    try {
        const variant = await Variant.findByIdAndDelete(req.params.id);
        if (!variant) return res.status(404).json({ message: "Variant not found" });
        res.json({ message: "Variant deleted" });
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};
