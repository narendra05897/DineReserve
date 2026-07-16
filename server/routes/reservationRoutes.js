const express = require(
  "express"
);
const {
  createReservation,
  getMyReservations,
  cancelReservation,
  getAllReservations,
  getReservationQR,
  checkInReservation,
  getReservation,
} = require(
  "../controllers/reservationController"
);

const {
  protect,
  authorize,
} = require(
  "../middleware/authMiddleware"
);

const {
  createReservationValidator,
} = require(
  "../validators/reservationValidator"
);

const validateMiddleware = require(
  "../middleware/validateMiddleware"
);

const router = express.Router();

router.post(
  "/",
  protect,
  createReservationValidator,
  validateMiddleware,
  createReservation
);


router.get(
  "/my",
  protect,
  getMyReservations
);
router.get(
  "/:id",
  protect,
  getReservation
);
router.get(
  "/:id/qr",
  protect,
  getReservationQR
);
router.patch(
  "/checkin/:id",
  protect,
  authorize("admin"),
  checkInReservation
);

router.put(
  "/:id/cancel",
  protect,
  cancelReservation
);

router.get(
  "/",
  protect,
  authorize("admin"),
  getAllReservations
);

module.exports = router;