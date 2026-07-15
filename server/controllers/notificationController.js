const Notification = require(
  "../models/Notification"
);

exports.getMyNotifications =
  async (req, res) => {
    try {
      const notifications =
        await Notification.find({
          recipient:
            req.user._id,
        }).sort({
          createdAt: -1,
        });

      res.status(200).json({
        success: true,
        count:
          notifications.length,
        data: notifications,
      });
    } catch (error) {
      console.error(error);

      res.status(500).json({
        success: false,
        message:
          "Failed to fetch notifications",
      });
    }
  };

  exports.markAsRead =
  async (req, res) => {
    try {
      const notification =
        await Notification.findById(
          req.params.id
        );

      if (!notification) {
        return res.status(404).json({
          success: false,
          message:
            "Notification not found",
        });
      }

      if (
        notification.recipient.toString() !==
        req.user._id.toString()
      ) {
        return res.status(403).json({
          success: false,
          message:
            "Not authorized",
        });
      }

      notification.isRead =
        true;

      await notification.save();

      res.status(200).json({
        success: true,
        message:
          "Notification marked as read",
      });
    } catch (error) {
      console.error(error);

      res.status(500).json({
        success: false,
        message:
          "Failed to update notification",
      });
    }
  };