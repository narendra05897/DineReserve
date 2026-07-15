const express = require(
  "express"
);

const {
  createMenu,
  getMenusByRestaurant,
  updateMenu,
  deleteMenu,
} = require(
  "../controllers/menuController"
);

const {
  protect,
  authorize,
} = require(
  "../middleware/authMiddleware"
);

const {
  createMenuValidator,
} = require(
  "../validators/menuValidator"
);

const validateMiddleware = require(
  "../middleware/validateMiddleware"
);

const router = express.Router();

router.post(
  "/",
  protect,
  authorize("admin"),
  createMenuValidator,
  validateMiddleware,
  createMenu
);

router.get(
  "/restaurant/:restaurantId",
  getMenusByRestaurant
);

router.put(
  "/:id",
  protect,
  authorize("admin"),
  updateMenu
);

router.delete(
  "/:id",
  protect,
  authorize("admin"),
  deleteMenu
);

module.exports = router;