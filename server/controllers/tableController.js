const Table = require("../models/Table");
const Restaurant = require("../models/Restaurant");

exports.createTable = async (req, res) => {
  try {
    const {
      tableNumber,
      capacity,
      restaurant,
    } = req.body;

    const existingRestaurant =
      await Restaurant.findById(
        restaurant
      );

    if (!existingRestaurant) {
      return res.status(404).json({
        success: false,
        message: "Restaurant not found",
      });
    }

    if (
      existingRestaurant.owner.toString() !==
      req.user._id.toString()
    ) {
      return res.status(403).json({
        success: false,
        message:
          "You can add tables only to your own restaurants",
      });
    }

    const table = await Table.create({
      tableNumber,
      capacity,
      restaurant,
    });

    res.status(201).json({
      success: true,
      message: "Table created successfully",
      data: table,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Failed to create table",
    });
  }
};

exports.getTablesByRestaurant =
  async (req, res) => {
    try {
      const tables =
        await Table.find({
          restaurant:
            req.params.restaurantId,
        })
          .populate(
            "restaurant",
            "name location cuisine"
          )
          .sort({
            tableNumber: 1,
          });

      res.status(200).json({
        success: true,
        count: tables.length,
        data: tables,
      });
    } catch (error) {
      console.error(error);

      res.status(500).json({
        success: false,
        message:
          "Failed to fetch tables",
      });
    }
  };
exports.updateTable = async (
  req,
  res
) => {
  try {
    const table =
      await Table.findById(
        req.params.id
      ).populate(
        "restaurant",
        "owner"
      );

    if (!table) {
      return res.status(404).json({
        success: false,
        message: "Table not found",
      });
    }

    if (
      table.restaurant.owner.toString() !==
      req.user._id.toString()
    ) {
      return res.status(403).json({
        success: false,
        message:
          "You can update only your own tables",
      });
    }

    const updatedTable =
      await Table.findByIdAndUpdate(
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
        "Table updated successfully",
      data: updatedTable,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message:
        "Failed to update table",
    });
  }
};

exports.deleteTable = async (
  req,
  res
) => {
  try {
    const table =
      await Table.findById(
        req.params.id
      ).populate(
        "restaurant",
        "owner"
      );

    if (!table) {
      return res.status(404).json({
        success: false,
        message: "Table not found",
      });
    }

    if (
      table.restaurant.owner.toString() !==
      req.user._id.toString()
    ) {
      return res.status(403).json({
        success: false,
        message:
          "You can delete only your own tables",
      });
    }

    await table.deleteOne();

    res.status(200).json({
      success: true,
      message:
        "Table deleted successfully",
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message:
        "Failed to delete table",
    });
  }
};