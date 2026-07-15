const Review = require(
  "../models/Review"
);

const Restaurant = require(
  "../models/Restaurant"
);

exports.createReview =
  async (req, res) => {
    try {
      const {
        restaurant,
        rating,
        comment,
      } = req.body;

      const existingRestaurant =
        await Restaurant.findById(
          restaurant
        );

      if (!existingRestaurant) {
        return res.status(404).json({
          success: false,
          message:
            "Restaurant not found",
        });
      }

      const alreadyReviewed =
        await Review.findOne({
          customer:
            req.user._id,
          restaurant,
        });

      if (alreadyReviewed) {
        return res.status(400).json({
          success: false,
          message:
            "You already reviewed this restaurant",
        });
      }

      const review =
        await Review.create({
          customer:
            req.user._id,
          restaurant,
          rating,
          comment,
        });
        const stats =
  await Review.aggregate([
    {
      $match: {
        restaurant:
          existingRestaurant._id,
      },
    },
    {
      $group: {
        _id: "$restaurant",
        averageRating: {
          $avg: "$rating",
        },
        totalReviews: {
          $sum: 1,
        },
      },
    },
  ]);

existingRestaurant.averageRating =
  stats[0].averageRating;

existingRestaurant.totalReviews =
  stats[0].totalReviews;

await existingRestaurant.save();

      res.status(201).json({
        success: true,
        message:
          "Review added successfully",
        data: review,
      });
    } catch (error) {
      console.error(error);

      res.status(500).json({
        success: false,
        message:
          "Failed to create review",
      });
    }
  };
  exports.getRestaurantReviews =
  async (req, res) => {
    try {
      const reviews =
        await Review.find({
          restaurant:
            req.params.restaurantId,
        })
          .populate(
            "customer",
            "name"
          )
          .sort({
            createdAt: -1,
          });

      res.status(200).json({
        success: true,
        count:
          reviews.length,
        data: reviews,
      });
    } catch (error) {
      console.error(error);

      res.status(500).json({
        success: false,
        message:
          "Failed to fetch reviews",
      });
    }
  };

  exports.deleteReview =
  async (req, res) => {
    try {
      const review =
        await Review.findById(
          req.params.id
        );

      if (!review) {
        return res.status(404).json({
          success: false,
          message:
            "Review not found",
        });
      }

      if (
        review.customer.toString() !==
        req.user._id.toString()
      ) {
        return res.status(403).json({
          success: false,
          message:
            "Not authorized",
        });
      }

      await review.deleteOne();

      res.status(200).json({
        success: true,
        message:
          "Review deleted successfully",
      });
    } catch (error) {
      console.error(error);

      res.status(500).json({
        success: false,
        message:
          "Failed to delete review",
      });
    }
  };