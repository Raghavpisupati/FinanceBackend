const express = require('express');
const router = express.Router();

const authMiddleware = require('../middleware/authmiddleware');
const roleMiddleware = require('../middleware/rolemiddleware');
const { updateUserRole } = require('../controllers/authcontroller');
const { toggleUserStatus } = require('../controllers/usercontroller');
const authorize = require('../middleware/rolemiddleware');


//Profile route
router.get('/profile', authMiddleware, (req, res) => {
  res.json({
    message: 'Protected route accessed',
    user: req.user
  });
});


//Update user role (ADMIN ONLY)
router.put(
  '/role/:id',
  authMiddleware,
  roleMiddleware('admin'),
  updateUserRole
);

module.exports = router;