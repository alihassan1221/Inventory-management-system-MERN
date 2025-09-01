const express = require("express");
const { protect } = require("../middlewares/authMiddleware");
const { createOrder, getMyOrders, getOrderById } = require("../controllers/orderController");

const router = express.Router();

// Client APIs
router.post("/createOrders", protect, createOrder);       // Place new order
router.get("/", protect, getMyOrders);        // Get logged-in user's orders
router.get("/:id", protect, getOrderById);    // Get specific order

module.exports = router;
