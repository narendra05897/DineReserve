const mongoose = require(
  "mongoose"
);

const reviewSchema =
  new mongoose.Schema(
    {
      customer: {
        type:
          mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
      },

      restaurant: {
        type:
          mongoose.Schema.Types.ObjectId,
        ref: "Restaurant",
        required: true,
      },

      rating: {
        type: Number,
        required: true,
        min: 1,
        max: 5,
      },

      comment: {
        type: String,
        required: true,
        trim: true,
      },
    },
    {
      timestamps: true,
    }
  );

reviewSchema.index({
  customer: 1,
  restaurant: 1,
});

const Review = mongoose.model(
  "Review",
  reviewSchema
);

module.exports = Review;