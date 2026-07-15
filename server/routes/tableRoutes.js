const express = require(
  "express"
);
const {
  createTable,
  getTablesByRestaurant,
  updateTable,
  deleteTable,
} = require(
  "../controllers/tableController"
);

const {
  protect,
  authorize,
} = require(
  "../middleware/authMiddleware"
);

const {
  createTableValidator,
} = require(
  "../validators/tableValidator"
);

const validateMiddleware = require(
  "../middleware/validateMiddleware"
);

const router = express.Router();

router.post(
  "/",
  protect,
  authorize("admin"),
  createTableValidator,
  validateMiddleware,
  createTable
);

router.get(
  "/restaurant/:restaurantId",
  getTablesByRestaurant
);

router.put(
  "/:id",
  protect,
  authorize("admin"),
  updateTable
);

router.delete(
  "/:id",
  protect,
  authorize("admin"),
  deleteTable
);

module.exports = router;