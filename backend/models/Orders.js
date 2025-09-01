const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema(
  {
    orderNumber: {
      type: String,
      unique: true,
      required: true,
    },
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    items: [
      {
        variant: { type: mongoose.Schema.Types.ObjectId, ref: "Variant", required: true },
        qty: { type: Number, required: true },
        price: { type: Number, required: true },
      },
    ],
    totalAmount: { type: Number, required: true },
    status: {
      type: String,
      enum: ["pending", "shipped", "delivered", "cancelled"],
      default: "pending",
    },
  },
  { timestamps: true }
);

// Auto-generate order number before saving
orderSchema.pre("save", async function (next) {
  if (!this.orderNumber) {
    const lastOrder = await this.constructor.findOne().sort({ createdAt: -1 });
    let nextNumber = 1001;
    if (lastOrder && lastOrder.orderNumber) {
      const lastNumber = parseInt(lastOrder.orderNumber.replace("ORD-", ""), 10);
      nextNumber = lastNumber + 1;
    }
    this.orderNumber = `ORD-${nextNumber}`;
  }
  next();
});

module.exports = mongoose.model("Order", orderSchema);
