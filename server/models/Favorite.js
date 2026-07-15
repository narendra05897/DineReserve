const mongoose = require(
  "mongoose"
);

const favoriteSchema =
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
    },
    {
      timestamps: true,
    }
  );

favoriteSchema.index(
  {
    customer: 1,
    restaurant: 1,
  },
  {
    unique: true,
  }
);

const Favorite =
  mongoose.model(
    "Favorite",
    favoriteSchema
  );

module.exports = Favorite;