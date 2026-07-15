const express = require(
  "express"
);

const {
  createReview,
  getRestaurantReviews,
  deleteReview,
} = require(
  "../controllers/reviewController"
);

const {
  protect,
} = require(
  "../middleware/authMiddleware"
);

const router = express.Router();

router.post(
  "/",
  protect,
  createReview
);

router.get(
  "/restaurant/:restaurantId",
  getRestaurantReviews
);

router.delete(
  "/:id",
  protect,
  deleteReview
);

module.exports = router;