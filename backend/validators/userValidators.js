const { body } = require("express-validator");

// Register validation
const registerValidation = [
  body("name")
    .notEmpty()
    .withMessage("Name is required")
    .bail()
    .isLength({ min: 3 })
    .withMessage("Name must be at least 3 characters"),

  body("email")
    .notEmpty()
    .withMessage("Email is required")
    .bail()
    .isEmail()
    .withMessage("Must be a valid email"),

  body("password")
  .notEmpty()
  .withMessage("Password is required")
  .bail()
  .isLength({ min: 8 })
  .withMessage("Password must be at least 8 characters")
  .bail()
  .matches(/[A-Z]/)
  .withMessage("Password must contain at least one uppercase letter")
  .bail()
  .matches(/[a-z]/)
  .withMessage("Password must contain at least one lowercase letter")
  .bail()
  .matches(/[0-9]/)
  .withMessage("Password must contain at least one number")
  .bail()
  .matches(/[@$!%*?&]/)
  .withMessage("Password must contain at least one special character (@, $, !, %, *, ?, &)"),

  body("role")
  .optional()
  .notEmpty()
  .withMessage("Role is required")
  .bail()
  .isIn(["admin", "staff", "client"])
  .withMessage("Role must be admin, staff, or client"),

];

// Login validation
const loginValidation = [
  body("email")
    .notEmpty()
    .withMessage("Email is required")
    .bail()
    .isEmail()
    .withMessage("Must be a valid email"),

  body("password")
    .notEmpty()
    .withMessage("Password is required"),
];

module.exports = { registerValidation, loginValidation };
