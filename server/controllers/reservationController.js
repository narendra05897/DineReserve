const Reservation = require("../models/Reservation");
const Restaurant = require("../models/Restaurant");
const Table = require("../models/Table");

const getAvailableTables = require("../utils/getAvailableTables");
const findBestTableCombination = require("../utils/tableAllocator");

const {
  createNotification,
} = require("../services/notificationService");

const {
  sendEmail,
} = require("../services/emailService");

const {
  reservationCreatedTemplate,
  reservationCancelledTemplate,
} = require("../utils/emailTemplates");

const {
  generateQRCode,
} = require("../services/qrService");

exports.createReservation = async (req, res) => {
  try {
    const {
      restaurant,
      guestCount,
      reservationDate,
      reservationTime,
      specialRequest,
    } = req.body;

    const existingRestaurant =
      await Restaurant.findById(restaurant);

    if (!existingRestaurant) {
      return res.status(404).json({
        success: false,
        message: "Restaurant not found",
      });
    }

    const allTables = await Table.find({
      restaurant,
      isActive: true,
    });

    if (!allTables.length) {
      return res.status(400).json({
        success: false,
        message:
          "No tables configured for this restaurant",
      });
    }

    const availableTables =
      await getAvailableTables(
        restaurant,
        new Date(reservationDate),
        reservationTime,
        allTables
      );

    const selectedTables =
      findBestTableCombination(
        availableTables,
        guestCount
      );

    console.log(
      "Restaurant:",
      restaurant
    );
    console.log(
      "Guest Count:",
      guestCount
    );
    console.log(
      "Selected Tables:",
      selectedTables
    );

    if (
      !selectedTables ||
      selectedTables.length === 0
    ) {
      return res.status(400).json({
        success: false,
        message:
          "No suitable tables available",
      });
    }

    const reservation =
      await Reservation.create({
        customer: req.user._id,
        restaurant,
        tables: selectedTables.map(
          (table) => table._id
        ),
        guestCount,
        reservationDate,
        reservationTime,
        specialRequest,
      });

    console.log(
      "Reservation Created:",
      reservation._id
    );

    try {
      const qrCode =
        await generateQRCode(
          reservation._id
        );

      reservation.qrCode = qrCode;

      await reservation.save();
    } catch (err) {
      console.error(
        "QR Generation Error:",
        err
      );
    }

    try {
      await createNotification({
        recipient: req.user._id,
        title: "Reservation Created",
        message:
          "Your reservation has been created successfully.",
        type: "reservation_created",
      });
    } catch (err) {
      console.error(
        "Notification Error:",
        err
      );
    }

    try {
      const restaurantData =
        await Restaurant.findById(
          restaurant
        );

      await sendEmail({
        to: req.user.email,
        subject:
          "Reservation Confirmation",
        html:
          reservationCreatedTemplate({
            name: req.user.name,
            restaurantName:
              restaurantData.name,
            reservationDate,
            reservationTime,
            guestCount,
          }),
      });
    } catch (err) {
      console.error(
        "Email Error:",
        err
      );
      // Reservation still succeeds even if email fails.
    }

    return res.status(201).json({
      success: true,
      message:
        "Reservation created successfully",
      data: reservation,
    });
  } catch (error) {
    console.error(
      "Reservation Error:",
      error
    );

    return res.status(500).json({
      success: false,
      message:
        "Failed to create reservation",
    });
  }
};
exports.getMyReservations = async (req, res) => {
  try {
    const reservations = await Reservation.find({
      customer: req.user._id,
    })
      .populate("restaurant", "name location")
      .populate("tables", "tableNumber capacity")
      .sort({
        reservationDate: -1,
        reservationTime: -1,
      });

    return res.status(200).json({
      success: true,
      count: reservations.length,
      data: reservations,
    });
  } catch (error) {
    console.error("Get My Reservations Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch reservations",
    });
  }
};

exports.cancelReservation = async (req, res) => {
  try {
    const reservation = await Reservation.findById(
      req.params.id
    );

    if (!reservation) {
      return res.status(404).json({
        success: false,
        message: "Reservation not found",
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

    if (reservation.status === "cancelled") {
      return res.status(400).json({
        success: false,
        message: "Reservation already cancelled",
      });
    }

    reservation.status = "cancelled";

    await reservation.save();

    try {
      const restaurantData =
        await Restaurant.findById(
          reservation.restaurant
        );

      await createNotification({
        recipient: req.user._id,
        title: "Reservation Cancelled",
        message:
          "Your reservation has been cancelled.",
        type: "reservation_cancelled",
      });

      await sendEmail({
        to: req.user.email,
        subject: "Reservation Cancelled",
        html:
          reservationCancelledTemplate({
            name: req.user.name,
            restaurantName:
              restaurantData.name,
          }),
      });
    } catch (err) {
      console.error(
        "Cancel Notification/Email Error:",
        err
      );
      // Don't fail cancellation if email fails
    }

    return res.status(200).json({
      success: true,
      message:
        "Reservation cancelled successfully",
    });
  } catch (error) {
    console.error(
      "Cancel Reservation Error:",
      error
    );

    return res.status(500).json({
      success: false,
      message:
        "Failed to cancel reservation",
    });
  }
};

exports.getAllReservations = async (req, res) => {
  try {
    const reservations = await Reservation.find()
      .populate("customer", "name email")
      .populate("restaurant", "name")
      .populate("tables", "tableNumber capacity")
      .sort({
        createdAt: -1,
      });

    return res.status(200).json({
      success: true,
      count: reservations.length,
      data: reservations,
    });
  } catch (error) {
    console.error(
      "Get All Reservations Error:",
      error
    );

    return res.status(500).json({
      success: false,
      message:
        "Failed to fetch reservations",
    });
  }
};
exports.getReservationQR = async (req, res) => {
  try {
    const reservation = await Reservation.findById(
      req.params.id
    );

    if (!reservation) {
      return res.status(404).json({
        success: false,
        message: "Reservation not found",
      });
    }

    if (
      reservation.customer.toString() !==
      req.user._id.toString()
    ) {
      return res.status(403).json({
        success: false,
        message: "Not authorized",
      });
    }

    return res.status(200).json({
      success: true,
      qrCode: reservation.qrCode,
    });
  } catch (error) {
    console.error("QR Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch QR code",
    });
  }
};

exports.getReservation = async (req, res) => {
  try {
    const reservation =
      await Reservation.findById(req.params.id)
        .populate("restaurant")
        .populate("tables")
        .populate("customer", "name email");

    if (!reservation) {
      return res.status(404).json({
        success: false,
        message: "Reservation not found",
      });
    }

    return res.status(200).json({
      success: true,
      data: reservation,
    });
  } catch (error) {
    console.error(
      "Get Reservation Error:",
      error
    );

    return res.status(500).json({
      success: false,
      message: "Failed to fetch reservation",
    });
  }
};

exports.checkInReservation = async (
  req,
  res
) => {
  try {
    const reservation =
      await Reservation.findById(
        req.params.id
      )
        .populate(
          "customer",
          "name email"
        )
        .populate(
          "restaurant",
          "name"
        );

    if (!reservation) {
      return res.status(404).json({
        success: false,
        message: "Reservation not found",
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
      reservation.checkedIn
    ) {
      return res.status(400).json({
        success: false,
        message:
          "Customer already checked in",
      });
    }

    reservation.checkedIn = true;
    reservation.checkedInAt =
      new Date();
    reservation.status =
      "completed";

    await reservation.save();

    try {
      await createNotification({
        recipient:
          reservation.customer._id,
        title:
          "Reservation Completed",
        message:
          "You have successfully checked in.",
        type:
          "reservation_completed",
      });
    } catch (err) {
      console.error(
        "Notification Error:",
        err
      );
    }

    try {
      await sendEmail({
        to:
          reservation.customer.email,
        subject:
          "Reservation Completed",
        html: `
          <h2>Check-In Successful</h2>

          <p>Hello <strong>${reservation.customer.name}</strong>,</p>

          <p>
            Your check-in at
            <strong>${reservation.restaurant.name}</strong>
            has been completed successfully.
          </p>

          <p>Thank you for using DineReserve.</p>
        `,
      });
    } catch (err) {
      console.error(
        "Email Error:",
        err
      );
    }

    return res.status(200).json({
      success: true,
      message:
        "Customer checked in successfully",
      data: reservation,
    });
  } catch (error) {
    console.error(
      "Check-In Error:",
      error
    );

    return res.status(500).json({
      success: false,
      message:
        "Failed to check in customer",
    });
  }
};