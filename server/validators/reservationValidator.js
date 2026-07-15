const { body } = require(
  "express-validator"
);

exports.createReservationValidator =
  [
    body("restaurant")
      .notEmpty()
      .withMessage(
        "Restaurant ID is required"
      ),

    body("guestCount")
      .isInt({ min: 1 })
      .withMessage(
        "Guest count must be at least 1"
      ),

    body("reservationDate")
      .notEmpty()
      .withMessage(
        "Reservation date is required"
      ),

    body("reservationTime")
      .notEmpty()
      .withMessage(
        "Reservation time is required"
      ),
  ];