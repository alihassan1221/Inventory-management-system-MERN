// routes/variantRoutes.js
const express = require("express");
const { protect } = require("../middlewares/authMiddleware");
const {
  createVariant,
  getAllVariants,
  getVariantsByProduct,
  updateVariant,
  deleteVariant,
} = require("../controllers/variantController");

const router = express.Router();

router.get("/", protect, getAllVariants);
router.post("/:productId", protect, createVariant);
router.get("/:productId", protect, getVariantsByProduct);
router.put("/:id", protect, updateVariant);
router.delete("/:id", protect, deleteVariant);
// router.get("/lowStock", protect, getLowStockVariants)

module.exports = router;
