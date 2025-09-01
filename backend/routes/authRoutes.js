const express = require("express");
const {
  registerUser,
  authUser,
  getUserProfile,
  updateUserProfile,
} = require("../controllers/authController");
const { protect } = require("../middlewares/authMiddleware");
const { registerValidation, loginValidation } = require("../validators/userValidators");

const router = express.Router();

router.post("/login", loginValidation, authUser); // Login
router.post("/register", registerValidation, registerUser); // Register
router.get("/profile", protect, getUserProfile); // Get profile
router.put("/profile", protect, updateUserProfile); // Update profile

module.exports = router;
