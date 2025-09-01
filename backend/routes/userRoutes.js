// routes/userRoutes.js
const express = require("express");
const router = express.Router();
const { getUsers, getUserById, updateUser, deleteUser } = require("../controllers/userController");
const { protect, isAdmin } = require("../middlewares/authMiddleware");

router.get("/", protect, isAdmin, getUsers);
router.get("/:id", protect, getUserById);
router.put("/:id", protect, isAdmin, updateUser);
router.delete("/:id", protect, isAdmin, deleteUser);

module.exports = router;
