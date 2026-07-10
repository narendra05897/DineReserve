const express = require("express");
const {
  protect,
} = require("../middleware/authMiddleware");
const {
  register,
  login,
  logout,
  refreshToken,
  getProfile,
} = require("../controllers/authController");



const {
  registerValidator,
  loginValidator,
} = require("../validators/authValidator");

const validateMiddleware = require(
  "../middleware/validateMiddleware"
);

const router = express.Router();

router.post(
  "/register",
  registerValidator,
  validateMiddleware,
  register
);

router.post(
  "/login",
  loginValidator,
  validateMiddleware,
  login
);

router.post("/logout", logout);
router.post("/refresh-token", refreshToken);

router.get(
  "/me",
  protect,
  getProfile
);

module.exports = router;