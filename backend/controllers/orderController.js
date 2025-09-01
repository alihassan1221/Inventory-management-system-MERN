const Order = require("../models/Orders");
const Variant = require("../models/Variant");

exports.createOrder = async (req, res) => {
  try {
    const { items } = req.body;
    if (!items || items.length === 0) {
      return res.status(400).json({ message: "No items in order" });
    }

    const totalAmount = items.reduce((sum, i) => sum + i.qty * i.price, 0);

    const lastOrder = await Order.findOne().sort({ createdAt: -1 });
    let nextNumber = 1001;
    if (lastOrder && lastOrder.orderNumber) {
      const lastNumber = parseInt(lastOrder.orderNumber.replace("ORD-", ""), 10);
      nextNumber = lastNumber + 1;
    }
    const orderNumber = `ORD-${nextNumber}`;

    for (const item of items) {
      const variant = await Variant.findById(item.variant);
      if (!variant) {
        return res.status(404).json({ message: `Variant not found: ${item.variantId}` });
      }

      if (variant.stock < item.qty) {
        return res.status(400).json({
          message: `Not enough stock for variant ${variant._id}. Available: ${variant.stock}`,
        });
      }

      variant.stock -= item.qty;
      await variant.save();
    }

    const order = await Order.create({
      orderNumber,
      user: req.user._id,
      items: items.map(i => ({
        variant: i.variant,
        qty: i.qty,
        price: i.price,
      })),
      totalAmount,
    });

    res.status(201).json(order);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: err.message });
  }
};

exports.getMyOrders = async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user._id })
      .populate("items.variant")
      .sort({ createdAt: -1 });
    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getOrderById = async (req, res) => {
  try {
    const order = await Order.findOne({ _id: req.params.id, user: req.user._id })
      .populate("items.variant");
    if (!order) return res.status(404).json({ message: "Order not found" });
    res.json(order);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
