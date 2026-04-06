const express = require('express');
const router = express.Router();
const { body } = require("express-validator");

const { register, login } = require('../controllers/authcontroller');

// REGISTER
router.post(
  '/register',
  [
    body("name").notEmpty().withMessage("Name is required"),
    body("email").isEmail().withMessage("Valid email required"),
    body("password")
      .isLength({ min: 6 })
      .withMessage("Password must be at least 6 characters"),
  ],
  register
);

// LOGIN
router.post(
  '/login',
  [
    body("email").isEmail().withMessage("Valid email required"),
    body("password").notEmpty().withMessage("Password is required"),
  ],
  login
);

module.exports = router;