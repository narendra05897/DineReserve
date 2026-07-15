const express = require("express");

const {
  getAdminDashboard,
  getCustomerDashboard,
  getAnalytics,
  getPopularRestaurants,
  getReports,
} = require(
  "../controllers/dashboardController"
);

const {
  protect,
  authorize,
} = require(
  "../middleware/authMiddleware"
);

const router = express.Router();

router.get(
  "/customer",
  protect,
  getCustomerDashboard
);

router.get(
  "/admin",
  protect,
  authorize("admin"),
  getAdminDashboard
);

router.get(
  "/analytics",
  protect,
  authorize("admin"),
  getAnalytics
);

router.get(
  "/analytics",
  protect,
  authorize("admin"),
  getAnalytics
);

router.get(
  "/popular-restaurants",
  protect,
  authorize("admin"),
  getPopularRestaurants
);

router.get(
  "/reports",
  protect,
  authorize("admin"),
  getReports
);

module.exports = router;