const { body } = require(
  "express-validator"
);

exports.createTableValidator = [
  body("tableNumber")
    .notEmpty()
    .withMessage(
      "Table number is required"
    ),

  body("capacity")
    .isInt({ min: 1 })
    .withMessage(
      "Capacity must be at least 1"
    ),

  body("restaurant")
    .notEmpty()
    .withMessage(
      "Restaurant ID is required"
    ),
];