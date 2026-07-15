const { body } = require(
  "express-validator"
);

exports.createRestaurantValidator =
  [
    body("name")
      .notEmpty()
      .withMessage(
        "Restaurant name is required"
      ),

    body("description")
      .notEmpty()
      .withMessage(
        "Description is required"
      ),

    body("cuisine")
      .notEmpty()
      .withMessage(
        "Cuisine is required"
      ),

    body("location")
      .notEmpty()
      .withMessage(
        "Location is required"
      ),

    body("phone")
      .notEmpty()
      .withMessage(
        "Phone number is required"
      ),

    body("openingTime")
      .notEmpty()
      .withMessage(
        "Opening time is required"
      ),

    body("closingTime")
      .notEmpty()
      .withMessage(
        "Closing time is required"
      ),
  ];