const Restaurant = require("../models/Restaurant");

exports.createRestaurant = async (
  req,
  res
) => {
  try {
    const {
      name,
      description,
      cuisine,
      location,
      phone,
      openingTime,
      closingTime,
    } = req.body;

    const restaurant =
      await Restaurant.create({
        name,
        description,
        cuisine,
        location,
        phone,
        openingTime,
        closingTime,
        owner: req.user._id,
      });

    res.status(201).json({
      success: true,
      message:
        "Restaurant created successfully",
      data: restaurant,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message:
        "Failed to create restaurant",
    });
  }
};

exports.getRestaurants = async (
  req,
  res
) => {
  try {
    const {
      search,
      cuisine,
      location,
      page = 1,
      limit = 10,
    } = req.query;

    const filter = {};

    if (search) {
      filter.name = {
        $regex: search,
        $options: "i",
      };
    }

    if (cuisine) {
      filter.cuisine = {
        $regex: cuisine,
        $options: "i",
      };
    }

    if (location) {
      filter.location = {
        $regex: location,
        $options: "i",
      };
    }

    const skip =
      (Number(page) - 1) *
      Number(limit);

    const total =
      await Restaurant.countDocuments(
        filter
      );

    const restaurants =
      await Restaurant.find(filter)
        .populate(
          "owner",
          "name email"
        )
        .sort({
          createdAt: -1,
        })
        .skip(skip)
        .limit(Number(limit));

    res.status(200).json({
      success: true,
      total,
      currentPage: Number(page),
      totalPages: Math.ceil(
        total / Number(limit)
      ),
      count: restaurants.length,
      data: restaurants,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message:
        "Failed to fetch restaurants",
    });
  }
};

exports.getRestaurantById =
  async (req, res) => {
    try {
      const restaurant =
        await Restaurant.findById(
          req.params.id
        ).populate(
          "owner",
          "name email"
        );

      if (!restaurant) {
        return res.status(404).json({
          success: false,
          message:
            "Restaurant not found",
        });
      }

      res.status(200).json({
        success: true,
        data: restaurant,
      });
    } catch (error) {
      console.error(error);

      res.status(500).json({
        success: false,
        message:
          "Failed to fetch restaurant",
      });
    }
  };

  exports.updateRestaurant = async (
  req,
  res
) => {
  try {
    const restaurant =
      await Restaurant.findById(
        req.params.id
      );

    if (!restaurant) {
      return res.status(404).json({
        success: false,
        message:
          "Restaurant not found",
      });
    }

    if (
      restaurant.owner.toString() !==
      req.user._id.toString()
    ) {
      return res.status(403).json({
        success: false,
        message:
          "You can update only your own restaurants",
      });
    }

    const updatedRestaurant =
      await Restaurant.findByIdAndUpdate(
        req.params.id,
        req.body,
        {
          new: true,
          runValidators: true,
        }
      );

    res.status(200).json({
      success: true,
      message:
        "Restaurant updated successfully",
      data: updatedRestaurant,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message:
        "Failed to update restaurant",
    });
  }
};

exports.deleteRestaurant = async (
  req,
  res
) => {
  try {
    const restaurant =
      await Restaurant.findById(
        req.params.id
      );

    if (!restaurant) {
      return res.status(404).json({
        success: false,
        message:
          "Restaurant not found",
      });
    }

    if (
      restaurant.owner.toString() !==
      req.user._id.toString()
    ) {
      return res.status(403).json({
        success: false,
        message:
          "You can delete only your own restaurants",
      });
    }

    await restaurant.deleteOne();

    res.status(200).json({
      success: true,
      message:
        "Restaurant deleted successfully",
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message:
        "Failed to delete restaurant",
    });
  }
};

exports.uploadRestaurantImage =
  async (req, res) => {
    try {
      const restaurant =
        await Restaurant.findById(
          req.params.id
        );

      if (!restaurant) {
        return res.status(404).json({
          success: false,
          message:
            "Restaurant not found",
        });
      }

      if (
        restaurant.owner.toString() !==
        req.user._id.toString()
      ) {
        return res.status(403).json({
          success: false,
          message:
            "Not authorized",
        });
      }

      restaurant.images.push({
        public_id:
          req.file.filename,
        url: req.file.path,
      });

      await restaurant.save();

      res.status(200).json({
        success: true,
        message:
          "Image uploaded successfully",
        data: restaurant,
      });
    } catch (error) {
      console.error(error);

      res.status(500).json({
        success: false,
        message:
          "Failed to upload image",
      });
    }
  };