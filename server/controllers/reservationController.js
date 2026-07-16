const Reservation = require(
  "../models/Reservation"
);
const Restaurant = require(
  "../models/Restaurant"
);
const Table = require(
  "../models/Table"
);

const getAvailableTables = require(
  "../utils/getAvailableTables"
);

const findBestTableCombination = require(
  "../utils/tableAllocator"
);
const {
  createNotification,
} = require(
  "../services/notificationService"
);
const {
  sendEmail,
} = require(
  "../services/emailService"
);

const {
  reservationCreatedTemplate,
  reservationCancelledTemplate,
} = require(
  "../utils/emailTemplates"
);

const {
  generateQRCode,
} = require(
  "../services/qrService"
);


exports.createReservation =
  async (req, res) => {
    try {
      const {
        restaurant,
        guestCount,
        reservationDate,
        reservationTime,
        specialRequest,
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

      const allTables =
        await Table.find({
          restaurant,
          isActive: true,
        });

      if (allTables.length === 0) {
        return res.status(400).json({
          success: false,
          message:
            "No tables configured for this restaurant",
        });
      }

      const availableTables =
        await getAvailableTables(
          restaurant,
          new Date(
            reservationDate
          ),
          reservationTime,
          allTables
        );

      const selectedTables =
        findBestTableCombination(
          availableTables,
          guestCount
        );

      if (
        !selectedTables ||
        selectedTables.length === 0
      ) {
        return res.status(400).json({
          success: false,
          message:
            "No tables available for this reservation",
        });
      }

      const reservation =
        await Reservation.create({
          customer: req.user._id,
          restaurant,
          tables:
            selectedTables.map(
              (table) =>
                table._id
            ),
          guestCount,
          reservationDate,
          reservationTime,
          specialRequest,
        });

const qrCode =
  await generateQRCode(
    reservation._id
  );

reservation.qrCode =
  qrCode;

await reservation.save();


        const customer =
  req.user;

const restaurantData =
  await Restaurant.findById(
    restaurant
  );

await sendEmail({
  to: customer.email,
  subject:
    "Reservation Confirmation",
  html:
    reservationCreatedTemplate(
      {
        name:
          customer.name,
        restaurantName:
          restaurantData.name,
        reservationDate,
        reservationTime,
        guestCount,
      }
    ),
});

      await createNotification({
  recipient:
    req.user._id,
  title:
    "Reservation Created",
  message:
    "Your reservation has been created successfully.",
  type:
    "reservation_created",
});

      res.status(201).json({
        success: true,
        message:
          "Reservation created successfully",
        data: reservation,
      });
    } catch (error) {
      console.error(error);

      res.status(500).json({
        success: false,
        message:
          "Failed to create reservation",
      });
    }
  };

  exports.getMyReservations =
  async (req, res) => {
    try {
      const reservations =
        await Reservation.find({
          customer: req.user._id,
        })
          .populate(
            "restaurant",
            "name location"
          )
          .populate(
            "tables",
            "tableNumber capacity"
          )
          .sort({
            reservationDate: -1,
            reservationTime: -1,
          });

      res.status(200).json({
        success: true,
        count: reservations.length,
        data: reservations,
      });
    } catch (error) {
      console.error(error);

      res.status(500).json({
        success: false,
        message:
          "Failed to fetch reservations",
      });
    }
  };

  exports.cancelReservation =
  async (req, res) => {
    try {
      const reservation =
        await Reservation.findById(
          req.params.id
        );

      if (!reservation) {
        return res.status(404).json({
          success: false,
          message:
            "Reservation not found",
        });
      }

      if (
        reservation.customer.toString() !==
        req.user._id.toString()
      ) {
        return res.status(403).json({
          success: false,
          message:
            "You can cancel only your own reservations",
        });
      }

      reservation.status =
        "cancelled";

      await reservation.save();

      const restaurantData =
  await Restaurant.findById(
    reservation.restaurant
  );

await sendEmail({
  to: req.user.email,
  subject:
    "Reservation Cancelled",
  html:
    reservationCancelledTemplate(
      {
        name:
          req.user.name,
        restaurantName:
          restaurantData.name,
      }
    ),
});

      await createNotification({
  recipient:
    req.user._id,
  title:
    "Reservation Cancelled",
  message:
    "Your reservation has been cancelled.",
  type:
    "reservation_cancelled",
});

      res.status(200).json({
        success: true,
        message:
          "Reservation cancelled successfully",
      });
    } catch (error) {
      console.error(error);

      res.status(500).json({
        success: false,
        message:
          "Failed to cancel reservation",
      });
    }
  };

  exports.getAllReservations =
  async (req, res) => {
    try {
      const reservations =
        await Reservation.find()
          .populate(
            "customer",
            "name email"
          )
          .populate(
            "restaurant",
            "name"
          )
          .populate(
            "tables",
            "tableNumber capacity"
          )
          .sort({
            createdAt: -1,
          });

      res.status(200).json({
        success: true,
        count:
          reservations.length,
        data: reservations,
      });
    } catch (error) {
      console.error(error);

      res.status(500).json({
        success: false,
        message:
          "Failed to fetch reservations",
      });
    }
  };

  exports.getReservationQR =
  async (req, res) => {
    try {
      const reservation =
        await Reservation.findById(
          req.params.id
        );

      if (!reservation) {
        return res.status(404).json({
          success: false,
          message:
            "Reservation not found",
        });
      }

      if (
        reservation.customer.toString() !==
        req.user._id.toString()
      ) {
        return res.status(403).json({
          success: false,
          message:
            "Not authorized",
        });
      }

      res.status(200).json({
        success: true,
        qrCode:
          reservation.qrCode,
      });
    } catch (error) {
      console.error(error);

      res.status(500).json({
        success: false,
        message:
          "Failed to fetch QR code",
      });
    }
  };

  exports.checkInReservation =
  async (req, res) => {
    try {
      const { reservationId } =
        req.body;

      const reservation =
        await Reservation.findById(
          reservationId
        )
          .populate(
            "customer",
            "name email"
          )
          .populate(
            "restaurant",
            "name owner"
          );

      if (!reservation) {
        return res.status(404).json({
          success: false,
          message:
            "Reservation not found",
        });
      }

      if (
        reservation.status ===
        "cancelled"
      ) {
        return res.status(400).json({
          success: false,
          message:
            "Reservation has been cancelled",
        });
      }

      if (
        reservation.status ===
        "completed"
      ) {
        return res.status(400).json({
          success: false,
          message:
            "Customer already checked in",
        });
      }

      reservation.status =
  "completed";

await reservation.save();

await createNotification({
  recipient:
    reservation.customer._id,
  title:
    "Reservation Completed",
  message:
    "You have successfully checked in.",
  type:
    "reservation_confirmed",
});

await sendEmail({
  to:
    reservation.customer.email,
  subject:
    "Reservation Completed",
  html: `
      <h2>Check-In Successful</h2>

      <p>Hello ${reservation.customer.name},</p>

      <p>
        You have successfully checked in at
        <strong>${reservation.restaurant.name}</strong>.
      </p>

      <p>
        Thank you for using DineReserve.
      </p>
    `,
});

res.status(200).json({
  success: true,
  message:
    "Customer checked in successfully",
  data: reservation,
});
    } catch (error) {
      console.error(error);

      res.status(500).json({
        success: false,
        message:
          "Failed to check in customer",
      });
    }
  };
  exports.getReservation =
  async (req, res) => {
    try {
      const reservation =
        await Reservation.findById(
          req.params.id
        ).populate(
          "restaurant"
        );

      if (!reservation) {
        return res.status(404).json({
          success: false,
          message:
            "Reservation not found",
        });
      }

      res.status(200).json({
        success: true,
        data: reservation,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message:
          "Failed to fetch reservation",
      });
    }
  };
  exports.checkInReservation =
  async (req, res) => {
    try {
      const reservation =
        await Reservation.findById(
          req.params.id
        );

      if (!reservation) {
        return res.status(404).json({
          success: false,
          message:
            "Reservation not found",
        });
      }

      if (
        reservation.checkedIn
      ) {
        return res.status(400).json({
          success: false,
          message:
            "Customer already checked in",
        });
      }

      reservation.checkedIn =
        true;

      reservation.checkedInAt =
        new Date();

      reservation.status =
        "completed";

      await reservation.save();

      return res.json({
        success: true,
        message:
          "Customer checked in successfully",
      });
    } catch (error) {
      console.error(
        "CHECKIN ERROR:",
        error
      );

      return res.status(500).json({
        success: false,
        message:
          "Check in failed",
      });
    }
  };