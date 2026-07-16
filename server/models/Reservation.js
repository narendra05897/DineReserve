const mongoose = require("mongoose");

const reservationSchema =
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

      tables: [
        {
          type:
            mongoose.Schema.Types.ObjectId,
          ref: "Table",
        },
      ],

      guestCount: {
        type: Number,
        required: true,
        min: 1,
      },

      reservationDate: {
        type: Date,
        required: true,
      },

      reservationTime: {
        type: String,
        required: true,
      },

      status: {
        type: String,
        enum: [
          "booked",
          "completed",
          "cancelled",
        ],
        default: "booked",
      },

      specialRequest: {
        type: String,
        default: "",
      },

      qrCode: {
  type: String,
  default: "",
},
checkedIn: {
  type: Boolean,
  default: false,
},
checkedInAt: {
  type: Date,
},
    },
    {
      timestamps: true,
    }
  );

const Reservation =
  mongoose.model(
    "Reservation",
    reservationSchema
  );

module.exports = Reservation;