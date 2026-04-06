const express = require("express");
const router = express.Router();

const {
  addExpense,
  getMyExpenses,
  getTotalExpense,
  getCategoryWise,
  updateExpense,
  deleteExpense,
  getNetBalance,
  filterExpenses,
  getRecentExpenses,
} = require("../controllers/expensecontroller");

const protect = require("../middleware/authmiddleware");
const authorize = require("../middleware/rolemiddleware");
const { body } = require("express-validator");

router.post(
  "/add",
  protect,
  authorize("admin", "analyst"),
  [
    body("amount").isNumeric().withMessage("Amount must be a number"),
    body("category").notEmpty().withMessage("Category is required"),
    body("type")
      .isIn(["income", "expense"])
      .withMessage("Type must be income or expense"),
  ],
  addExpense
);
router.put(
  "/:id",
  protect,
  authorize("admin", "analyst"),
  [
    body("amount").optional().isNumeric(),
    body("type").optional().isIn(["income", "expense"]),
  ],
  updateExpense
);
//CREATE (Admin + Analyst)
router.post("/add", protect, authorize("admin", "analyst"), addExpense);


//READ (All roles)
router.get("/my", protect, authorize("admin", "analyst", "viewer"), getMyExpenses);
router.get("/total", protect, authorize("admin", "analyst", "viewer"), getTotalExpense);
router.get("/category", protect, authorize("admin", "analyst", "viewer"), getCategoryWise);
router.get("/balance", protect, authorize("admin", "analyst", "viewer"), getNetBalance);


//UPDATE (Admin + Analyst)
router.put("/:id", protect, authorize("admin", "analyst"), updateExpense);


//DELETE (Admin only)
router.delete("/:id", protect, authorize("admin"), deleteExpense);


//FILTER
router.get("/filter", protect, authorize("admin", "analyst"), filterExpenses);

router.get("/recent", protect, authorize("admin", "analyst", "viewer"), getRecentExpenses);

module.exports = router;