const Menu = require("../models/Menu");
const Restaurant = require("../models/Restaurant");

exports.createMenu = async (
  req,
  res
) => {
  try {
    const {
      name,
      description,
      price,
      category,
      restaurant,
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

    if (
      existingRestaurant.owner.toString() !==
      req.user._id.toString()
    ) {
      return res.status(403).json({
        success: false,
        message:
          "You can add menu only to your own restaurant",
      });
    }

    const menu = await Menu.create({
      name,
      description,
      price,
      category,
      restaurant,
    });

    res.status(201).json({
      success: true,
      message:
        "Menu item created successfully",
      data: menu,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message:
        "Failed to create menu item",
    });
  }
};

exports.getMenusByRestaurant =
  async (req, res) => {
    try {
      const menus =
        await Menu.find({
          restaurant:
            req.params.restaurantId,
        })
          .populate(
            "restaurant",
            "name cuisine location"
          )
          .sort({
            createdAt: -1,
          });

      res.status(200).json({
        success: true,
        count: menus.length,
        data: menus,
      });
    } catch (error) {
      console.error(error);

      res.status(500).json({
        success: false,
        message:
          "Failed to fetch menu items",
      });
    }
  };

  exports.updateMenu = async (
  req,
  res
) => {
  try {
    const menu =
      await Menu.findById(
        req.params.id
      ).populate(
        "restaurant",
        "owner"
      );

    if (!menu) {
      return res.status(404).json({
        success: false,
        message:
          "Menu item not found",
      });
    }

    if (
      menu.restaurant.owner.toString() !==
      req.user._id.toString()
    ) {
      return res.status(403).json({
        success: false,
        message:
          "You can update only your own menu items",
      });
    }

    const updatedMenu =
      await Menu.findByIdAndUpdate(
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
        "Menu item updated successfully",
      data: updatedMenu,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message:
        "Failed to update menu item",
    });
  }
};

exports.deleteMenu = async (
  req,
  res
) => {
  try {
    const menu =
      await Menu.findById(
        req.params.id
      ).populate(
        "restaurant",
        "owner"
      );

    if (!menu) {
      return res.status(404).json({
        success: false,
        message:
          "Menu item not found",
      });
    }

    if (
      menu.restaurant.owner.toString() !==
      req.user._id.toString()
    ) {
      return res.status(403).json({
        success: false,
        message:
          "You can delete only your own menu items",
      });
    }

    await menu.deleteOne();

    res.status(200).json({
      success: true,
      message:
        "Menu item deleted successfully",
      });
    } catch (error) {
      console.error(error);

      res.status(500).json({
        success: false,
        message:
          "Failed to delete menu item",
      });
    }
};