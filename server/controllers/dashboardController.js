const User = require(
  "../models/User"
);

const Reservation = require(
  "../models/Reservation"
);

exports.getCustomerDashboard =
  async (req, res) => {
    try {
      const customer =
        await User.findById(
          req.user._id
        ).select(
          "name email phone role"
        );

      const totalReservations =
        await Reservation.countDocuments({
          customer: req.user._id,
        });

      const cancelledReservations =
        await Reservation.countDocuments({
          customer: req.user._id,
          status: "cancelled",
        });

      const completedReservations =
        await Reservation.countDocuments({
          customer: req.user._id,
          status: "completed",
        });

      const today = new Date();

      today.setHours(
        0,
        0,
        0,
        0
      );

      const upcomingReservations =
        await Reservation.countDocuments({
          customer: req.user._id,
          reservationDate: {
            $gte: today,
          },
          status: "booked",
        });

      const recentReservations =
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
            createdAt: -1,
          })
          .limit(5);

      res.status(200).json({
        success: true,
        data: {
          customer: {
            id: customer._id,
            name: customer.name,
            email: customer.email,
            phone: customer.phone,
          },

          stats: {
            totalReservations,
            upcomingReservations,
            completedReservations,
            cancelledReservations,
            favoriteRestaurants: 0,
          },

          recentReservations,
        },
      });
    } catch (error) {
      console.error(error);

      res.status(500).json({
        success: false,
        message:
          "Failed to load customer dashboard",
      });
    }
  };

  const Restaurant = require(
  "../models/Restaurant"
);

exports.getAdminDashboard =
  async (req, res) => {
    try {
      const [
        totalRestaurants,
        totalReservations,
        totalCustomers,
        cancelledReservations,
        completedReservations,
      ] = await Promise.all([
        Restaurant.countDocuments(),
        Reservation.countDocuments(),
        User.countDocuments({
          role: "customer",
        }),
        Reservation.countDocuments({
          status: "cancelled",
        }),
        Reservation.countDocuments({
          status: "completed",
        }),
      ]);

      const today = new Date();

      today.setHours(
        0,
        0,
        0,
        0
      );

      const tomorrow =
        new Date(today);

      tomorrow.setDate(
        tomorrow.getDate() + 1
      );

      const todayReservations =
        await Reservation.countDocuments(
          {
            createdAt: {
              $gte: today,
              $lt: tomorrow,
            },
          }
        );

      res.status(200).json({
        success: true,
        data: {
          totalRestaurants,
          totalReservations,
          totalCustomers,
          todayReservations,
          cancelledReservations,
          completedReservations,
        },
      });
    } catch (error) {
      console.error(error);

      res.status(500).json({
        success: false,
        message:
          "Failed to load admin dashboard",
      });
    }
  };

  exports.getAnalytics =
  async (req, res) => {
    try {
      const reservationsByStatus =
        await Reservation.aggregate([
          {
            $group: {
              _id: "$status",
              count: {
                $sum: 1,
              },
            },
          },
        ]);

      const peakBookingHours =
        await Reservation.aggregate([
          {
            $group: {
              _id:
                "$reservationTime",
              count: {
                $sum: 1,
              },
            },
          },
          {
            $sort: {
              count: -1,
            },
          },
        ]);

      const reservationsPerDay =
        await Reservation.aggregate([
          {
            $group: {
              _id:
                "$reservationDate",
              count: {
                $sum: 1,
              },
            },
          },
          {
            $sort: {
              _id: 1,
            },
          },
        ]);

      const averageGuests =
        await Reservation.aggregate([
          {
            $group: {
              _id: null,
              averageGuests: {
                $avg:
                  "$guestCount",
              },
            },
          },
        ]);

      res.status(200).json({
        success: true,
        data: {
          reservationsByStatus,
          peakBookingHours,
          reservationsPerDay,
          averageGuests:
            averageGuests[0]
              ?.averageGuests || 0,
        },
      });
    } catch (error) {
      console.error(error);

      res.status(500).json({
        success: false,
        message:
          "Failed to load analytics",
      });
    }
  };

  exports.getPopularRestaurants =
  async (req, res) => {
    try {
      const restaurants =
        await Reservation.aggregate([
          {
            $group: {
              _id:
                "$restaurant",
              reservations: {
                $sum: 1,
              },
            },
          },
          {
            $sort: {
              reservations: -1,
            },
          },
          {
            $limit: 5,
          },
          {
            $lookup: {
              from:
                "restaurants",
              localField:
                "_id",
              foreignField:
                "_id",
              as:
                "restaurant",
            },
          },
          {
            $unwind:
              "$restaurant",
          },
          {
            $project: {
              _id: 1,
              reservations: 1,
              name:
                "$restaurant.name",
              location:
                "$restaurant.location",
              cuisine:
                "$restaurant.cuisine",
            },
          },
        ]);

      res.status(200).json({
        success: true,
        data: restaurants,
      });
    } catch (error) {
      console.error(error);

      res.status(500).json({
        success: false,
        message:
          "Failed to load popular restaurants",
      });
    }
  };

  exports.getReports =
  async (req, res) => {
    try {
      const report =
        await Reservation.aggregate([
          {
            $group: {
              _id:
                "$reservationDate",
              totalReservations:
                {
                  $sum: 1,
                },
              totalGuests: {
                $sum:
                  "$guestCount",
              },
            },
          },
          {
            $sort: {
              _id: 1,
            },
          },
        ]);

      res.status(200).json({
        success: true,
        data: report,
      });
    } catch (error) {
      console.error(error);

      res.status(500).json({
        success: false,
        message:
          "Failed to generate reports",
      });
    }
  };