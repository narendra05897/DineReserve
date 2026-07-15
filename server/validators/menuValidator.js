const { body } = require(
  "express-validator"
);

exports.createMenuValidator = [
  body("name")
    .notEmpty()
    .withMessage(
      "Menu name is required"
    ),

  body("description")
    .notEmpty()
    .withMessage(
      "Description is required"
    ),

  body("price")
    .isFloat({ min: 0 })
    .withMessage(
      "Price must be positive"
    ),

  body("category")
    .notEmpty()
    .withMessage(
      "Category is required"
    ),

  body("restaurant")
    .notEmpty()
    .withMessage(
      "Restaurant ID is required"
    ),
];