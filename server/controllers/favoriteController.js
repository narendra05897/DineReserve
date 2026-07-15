const Favorite = require(
  "../models/Favorite"
);

const Restaurant = require(
  "../models/Restaurant"
);

exports.addFavorite =
  async (req, res) => {
    try {
      const restaurant =
        await Restaurant.findById(
          req.params.restaurantId
        );

      if (!restaurant) {
        return res.status(404).json({
          success: false,
          message:
            "Restaurant not found",
        });
      }

      const existingFavorite =
        await Favorite.findOne({
          customer:
            req.user._id,
          restaurant:
            req.params
              .restaurantId,
        });

      if (
        existingFavorite
      ) {
        return res.status(400).json({
          success: false,
          message:
            "Restaurant already in favorites",
        });
      }

      const favorite =
        await Favorite.create({
          customer:
            req.user._id,
          restaurant:
            req.params
              .restaurantId,
        });

      res.status(201).json({
        success: true,
        message:
          "Added to favorites",
        data: favorite,
      });
    } catch (error) {
      console.error(error);

      res.status(500).json({
        success: false,
        message:
          "Failed to add favorite",
      });
    }
  };
  exports.getFavorites =
  async (req, res) => {
    try {
      const favorites =
        await Favorite.find({
          customer:
            req.user._id,
        })
          .populate(
            "restaurant"
          )
          .sort({
            createdAt: -1,
          });

      res.status(200).json({
        success: true,
        count:
          favorites.length,
        data: favorites,
      });
    } catch (error) {
      console.error(error);

      res.status(500).json({
        success: false,
        message:
          "Failed to fetch favorites",
      });
    }
  };
  exports.removeFavorite =
  async (req, res) => {
    try {
      const favorite =
        await Favorite.findOne({
          customer:
            req.user._id,
          restaurant:
            req.params
              .restaurantId,
        });

      if (!favorite) {
        return res.status(404).json({
          success: false,
          message:
            "Favorite not found",
        });
      }

      await favorite.deleteOne();

      res.status(200).json({
        success: true,
        message:
          "Removed from favorites",
      });
    } catch (error) {
      console.error(error);

      res.status(500).json({
        success: false,
        message:
          "Failed to remove favorite",
      });
    }
  };