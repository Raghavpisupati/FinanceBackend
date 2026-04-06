const express = require('express');
const router = express.Router();
const protect = require('../middleware/authmiddleware');
const admin = require('../middleware/adminmiddleware');

router.get('/dashboard', protect, admin, (req, res) => {
  res.json({ message: 'Welcome Admin Dashboard' });
});

module.exports = router;