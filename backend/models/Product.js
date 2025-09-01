const mongoose = require("mongoose");
const Variant = require("./Variant"); // make sure the path is correct

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    description: String,
    brand: String,
    category: String,
  },
  { timestamps: true }
);

productSchema.pre('findOneAndDelete', async function (next) {
  const doc = await this.model.findOne(this.getQuery());
  if (doc) {
    await Variant.deleteMany({ productId: doc._id });
  }
  next();
});

module.exports = mongoose.model("Product", productSchema);
