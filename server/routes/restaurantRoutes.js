const express = require(
  "express"
);


const {
  createRestaurant,
  getRestaurants,
  getRestaurantById,
  updateRestaurant,
  deleteRestaurant,
  uploadRestaurantImage,
} = require(
  "../controllers/restaurantController"
);
const upload = require(
  "../middleware/uploadMiddleware"
);

const {
  protect,
  authorize,
} = require(
  "../middleware/authMiddleware"
);

const {
  createRestaurantValidator,
} = require(
  "../validators/restaurantValidator"
);

const validateMiddleware = require(
  "../middleware/validateMiddleware"
);

const router = express.Router();

router.get("/", getRestaurants);

router.get(
  "/:id",
  getRestaurantById
);

router.post(
  "/",
  protect,
  authorize("admin"),
  createRestaurantValidator,
  validateMiddleware,
  createRestaurant
);

router.put(
  "/:id",
  protect,
  authorize("admin"),
  updateRestaurant
);

router.delete(
  "/:id",
  protect,
  authorize("admin"),
  deleteRestaurant
);

router.post(
  "/:id/upload",
  protect,
  authorize("admin"),
  upload.single("image"),
  uploadRestaurantImage
);

module.exports = router;